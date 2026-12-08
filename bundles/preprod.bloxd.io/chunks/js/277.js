export const id = 277;
export const ids = [277];
export const modules = {
  57659: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => pP,
      f: () => GP,
      i: () => SP,
      j: () => wP
    });
    var AP = RP(41084),
      fP = RP(42743),
      sP = RP(42735);

    function SP(PP, JP, RP, AP) {
      const fP = sP.v;
      JP.fill(0), PP.gravity.toArray(JP, fP.gravity), PP.colorDead.toArray(JP, fP.colorDead), RP[fP.ramp] = PP.useRampGradients ? 1 : 0;
      const SP = PP.getColorGradients(),
        GP = jP(PP, SP, "colour", AP);
      RP[fP.colorCount] = GP;
      for (let sP = 0; sP < GP; sP++) {
        var lP;
        const PP = SP[vP(SP, sP)];
        JP[fP.colorPositions + sP] = PP.gradient, PP.color1.toArray(JP, fP.color1 + 4 * sP), (null !== (lP = PP.color2) && void 0 !== lP ? lP : PP.color1).toArray(JP, fP.color2 + 4 * sP)
      }
      const wP = PP.getVelocityGradients(),
        IP = jP(PP, wP, "Yp", AP);
      RP[fP.velocityCount] = IP;
      for (let sP = 0; sP < IP; sP++) LP(JP, fP.Yp + 4 * sP, wP[vP(wP, sP)]);
      const gP = PP.useRampGradients ? PP.getColorRemapGradients() : null,
        yP = jP(PP, gP, "colour remap", AP);
      RP[fP.remapCount] = yP;
      for (let sP = 0; sP < yP; sP++) LP(JP, fP.remap + 4 * sP, gP[vP(gP, sP)])
    }

    function GP() {
      return {
        key: [],
        texels: new Uint8Array(4 * sP.n)
      }
    }
    const lP = [];

    function wP(PP, JP) {
      return IP(PP, lP), !xP(lP, JP.key) && (JP.key.length = 0, JP.key.push(...lP), JP.key.length > 0 && function(PP, JP) {
        for (let RP = 0; RP < sP.n; RP++) fP.k.GetCurrentGradient(RP / sP.n, PP, ((PP, JP, RP) => {
          AP.Color3.LerpToRef(PP.color, JP.color, RP, gP)
        })), JP[4 * RP] = 255 * gP.r, JP[4 * RP + 1] = 255 * gP.g, JP[4 * RP + 2] = 255 * gP.b, JP[4 * RP + 3] = 255
      }(PP.getRampGradients(), JP.texels), !0)
    }

    function IP(PP, JP) {
      JP.length = 0;
      const RP = PP.useRampGradients ? PP.getRampGradients() : null;
      if (null !== RP && void 0 !== RP && RP.length) {
        JP.push(RP.length);
        for (const PP of RP) JP.push(PP.gradient, PP.color.r, PP.color.g, PP.color.b)
      }
    }
    const gP = new AP.Color3;

    function jP(PP, JP, RP, AP) {
      return JP ? JP.length > sP.e ? (AP(`particleStops:${RP}`, `GPU particles use the first 2 and last ${sP.e-2} of more than ${sP.e} ${RP} gradient stops (${PP.name})`), sP.e) : JP.length : 0
    }

    function vP(PP, JP) {
      return JP < 2 || PP.length <= sP.e ? JP : PP.length - sP.e + JP
    }
    const yP = new Float32Array(sP.s),
      zP = new Uint32Array(yP.buffer);

    function pP(PP, JP, RP) {
      return SP(PP, yP, zP, RP), JP && xP(zP, JP) ? null : zP.slice()
    }

    function xP(PP, JP) {
      if (PP.length !== JP.length) return !1;
      for (let RP = 0; RP < PP.length; RP++)
        if (PP[RP] !== JP[RP]) return !1;
      return !0
    }

    function LP(PP, JP, RP) {
      var AP;
      PP[JP] = RP.gradient, PP[JP + 1] = RP.factor1, PP[JP + 2] = null !== (AP = RP.factor2) && void 0 !== AP ? AP : RP.factor1
    }
  },
  45669: (PP, JP, RP) => {
    function AP(PP, JP, RP) {
      const AP = JP * JP * 4,
        fP = PP[0].layers,
        sP = fP * (PP.length - 1) + PP[PP.length - 1].layers,
        SP = new Uint8Array(sP * AP);
      PP.forEach(((JP, RP) => {
        const sP = RP + 1 < PP.length ? Math.min(JP.layers, fP) : JP.layers;
        SP.set(new Uint8Array(JP.pixels.buffer, JP.pixels.byteOffset, sP * AP), RP * fP * AP)
      }));
      const GP = Math.max(1, Math.min(sP, RP || sP));
      if (GP === sP) return [{
        pixels: SP,
        layers: sP
      }];
      const lP = [];
      for (let wP = 0; wP < sP; wP += GP) {
        const PP = Math.min(sP, wP + GP);
        lP.push({
          pixels: SP.slice(wP * AP, PP * AP),
          layers: PP - wP
        })
      }
      return lP
    }
    RP.d(JP, {
      e: () => AP,
      g: () => sP
    });
    const fP = new WeakMap;

    function sP(PP, JP, RP) {
      var AP, sP;
      const SP = null !== (AP = fP.get(PP)) && void 0 !== AP ? AP : new Map;
      fP.set(PP, SP);
      const GP = null !== (sP = SP.get(JP[0])) && void 0 !== sP ? sP : [];
      SP.set(JP[0], GP);
      const lP = GP.find((PP => PP.urls.length === JP.length && PP.urls.every(((PP, RP) => PP === JP[RP]))));
      if (lP) return lP.built;
      const wP = {
        urls: [...JP],
        built: RP()
      };
      return GP.push(wP), wP.built.catch((() => {
        GP.splice(GP.indexOf(wP), 1)
      })), wP.built
    }
  },
  57654: (PP, JP, RP) => {
    function AP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const JP = new Set;
      return (RP, AP) => {
        JP.has(RP) || (JP.add(RP), console.warn(PP + AP))
      }
    }
    RP.d(JP, {
      c: () => AP
    })
  },
  57699: (PP, JP, RP) => {
    RP.d(JP, {
      createLiteRendererAsync: () => bI,
      liteBabylonBackend: () => qP,
      setPipelineFailureHook: () => GJ
    });
    var AP = RP(41084),
      fP = RP(41418),
      sP = RP(41827),
      SP = RP(41137),
      GP = RP(41842);
    class lP extends GP.d {
      constructor() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        super(...JP), this.color = new AP.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: JP[0].YM().getUniqueId(),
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
          needAlphaBlendingForMesh: PP => PP.visibility < 1 || PP.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const wP = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      IP = PP => 1 << wP.indexOf(PP),
      gP = IP("VERTEXCOLOR"),
      jP = IP("INSTANCES"),
      vP = IP("THIN_INSTANCES"),
      yP = IP("INSTANCESCOLOR"),
      zP = IP("FOG"),
      pP = IP("LITE_FRONT_LAYER");

    function xP(PP, JP, RP, AP) {
      let fP = 0;
      return PP.isVerticesDataPresent("color") && (fP |= gP), "none" !== JP && (fP |= jP), "thin" === JP && (fP |= vP, PP.isVerticesDataPresent("instanceColor") && (fP |= yP)), AP.fogEnabled && PP.applyFog && 0 !== AP.fogMode && (fP |= zP), RP >= 1 && (fP |= pP), fP
    }

    function LP(PP, JP) {
      PP.updateColor4("color", JP.color, JP.alpha)
    }
    var HP = RP(41777),
      ZP = RP(41237);
    var nP = RP(41148),
      DP = RP(41104),
      TP = RP(41763),
      hP = RP(41773),
      aP = RP(41131),
      YP = RP(41133),
      iP = RP(41139);
    const WP = DP.d.GLSL;
    class mP {
      constructor(PP, JP) {
        this.name = PP, this.Rp = JP, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.PU = {
          addOnce: PP => {
            this.disposers.push(PP)
          }
        }, this.uniqueId = JP.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      YM() {
        return this.Rp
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
      needAlphaBlendingForMesh(PP) {
        return (0, aP.X)(this.model, PP.visibility, PP.hasVertexAlpha)
      }
      needAlphaTestingForMesh(PP) {
        return (0, aP.Y)(this.model, PP.visibility, PP.hasVertexAlpha)
      }
      dispose() {
        (0, ZP.l)(this);
        for (const PP of this.disposers.splice(0)) PP()
      }
      get model() {
        return (0, aP.eb)(this)
      }
    }
    const OP = new WeakSet;

    function rP(PP) {
      return OP.has(PP)
    }

    function XP(PP) {
      OP.add(PP)
    }
    const oP = {
      create: (PP, JP) => ((0, nP.p)(PP, new mP(PP.name, JP)), YP.d.defines()),
      write: () => {},
      addFeature: (PP, JP) => {
        const RP = PP.mirror;
        JP.feature === hP.g && JP.state.dirLightCount > 0 && (PP.disableLighting = !0, (0, aP.bb)(PP)), "BLOXD_LIGHTING" in JP.defines && (0, ZP.k)(RP), JP.feature === TP.h && ((0, HP.j)(JP.state, WP), function(PP, JP) {
          const RP = PP.YM().Ky();
          setTimeout((() => {
            RP.atlasArrays(JP.sources).then((RP => {
              (0, HP.e)(PP, JP, RP.map((PP => ({
                atlas: PP,
                layers: PP.layers
              }))), RP[0].layerWidth, WP)
            })).catch((PP => {
              console.error("Failed to build the atlas's texture arrays", PP)
            }))
          }))
        }(RP, JP.state))
      },
      texture: (PP, JP, RP) => {
        let {
          data: AP,
          sets: fP
        } = RP;
        var sP;
        (XP(PP), AP) && (PP.uvSet = null !== (sP = null === fP || void 0 === fP ? void 0 : fP.coordinatesIndex) && void 0 !== sP ? sP : 0, (0, nP.W)(PP.matrix, null !== fP && void 0 !== fP ? fP : {}))
      },
      cube: XP,
      canvas: (PP, JP, RP) => {
        let {
          width: AP,
          height: fP,
          mipmaps: sP,
          samplingMode: SP = iP.d.trilinear,
          hasAlpha: GP = !1,
          wrap: lP = iP.b.clamp
        } = RP;
        const wP = function(PP) {
            return PP.getContext("2d", {
              willReadFrequently: !0
            }), PP
          }(PP.Ky().createCanvas(AP, fP)),
          IP = new iP.h("2d", {
            kind: "canvas",
            width: AP,
            height: fP,
            canvas: wP
          }, {
            samplingMode: SP,
            wrapU: lP,
            wrapV: lP,
            noMipmap: !sP,
            invertY: !0
          });
        return IP.hasAlpha = GP, XP(IP), IP
      }
    };
    var NP = RP(41252),
      cP = RP(40997);
    class FP {
      constructor(PP, JP, RP) {
        this.engine = PP, this.clearColor = JP, this.ambientColor = RP, this.onBeforeRenderObservable = new cP.b, this.onBeforeCameraRenderObservable = new cP.b, this.onAfterRenderObservable = new cP.b, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.jW = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      Ky() {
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
      addPendingData(PP) {
        this.pending.push(PP)
      }
      removePendingData(PP) {
        const JP = this.pending.indexOf(PP); - 1 !== JP && this.pending.splice(JP, 1)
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

    function kP() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const qP = {
      ASP: kP,
      eIP: (PP, JP) => {
        const RP = new FP(PP.engine, AP.c.FromArray(JP.clearColor), AP.Color3.FromArray(JP.ambientColor));
        (0, SP.b)(oP, RP), PP.Rp = RP,
          function(PP, JP) {
            const RP = Object.assign((0, NP.j)(PP, "camera"), {
              layerMask: 268435455
            });
            PP.model.nodes.setWorldSource(RP.row, PP.model.view.worldMatrix), PP.camera = JP.activeCamera = RP
          }(PP, RP), (0, fP.k)(PP, ((PP, JP, RP) => (0, sP.j)(PP, JP, RP, GP.d)))
      },
      cIP: () => {},
      setBabylonFog: () => {},
      KIP: kP,
      MIP: () => {},
      linesFromArrays: (PP, JP, RP) => (0, sP.j)(PP, JP, RP, lP),
      Ap: () => {},
      CIP: kP
    };
    var eP = RP(57761),
      dP = RP(57770),
      KP = RP(57777);
    class BP {
      constructor(PP) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const JP = new Promise((PP => {
          this.refused = PP
        }));
        this.deviceLost = Promise.race([PP, JP]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(PP) {
        (function(PP) {
          const {
            name: JP,
            message: RP
          } = null !== PP && void 0 !== PP ? PP : {};
          return "InvalidStateError" === JP && "string" === typeof RP && RP.startsWith("GPUDevice.")
        })(PP) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: PP.message,
          framesRefused: !0
        }))
      }
    }
    var QP = RP(45669),
      CP = RP(42759);

    function MP(PP) {
      return Math.max(4, 4 * Math.ceil(PP / 4))
    }

    function UP(PP, JP, RP, AP) {
      const fP = PP.createBuffer({
        label: AP,
        size: MP(JP.byteLength),
        usage: RP,
        mappedAtCreation: !0
      });
      return new Uint8Array(fP.getMappedRange(), 0, JP.byteLength).set(new Uint8Array(JP.buffer, JP.byteOffset, JP.byteLength)), fP.unmap(), fP
    }

    function tP(PP, JP) {
      return Math.floor(Math.log2(Math.max(PP, JP))) + 1
    }

    function bP(PP, JP, RP, AP, fP, sP) {
      const SP = PP.createTexture({
          label: sP,
          size: {
            width: RP,
            height: AP,
            depthOrArrayLayers: fP
          },
          format: "rgba8unorm",
          mipLevelCount: tP(RP, AP),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        GP = (JP, RP, AP, sP) => {
          PP.queue.writeTexture({
            texture: SP,
            mipLevel: RP
          }, JP, {
            bytesPerRow: 4 * AP,
            rowsPerImage: sP
          }, {
            width: AP,
            height: sP,
            depthOrArrayLayers: fP
          })
        };
      GP(JP, 0, RP, AP);
      let lP = 1;
      for (const wP of function*(PP, JP, RP, AP) {
          let fP = PP,
            sP = JP,
            SP = RP;
          for (; sP > 1 || SP > 1;) {
            const PP = Math.max(1, sP >> 1),
              JP = Math.max(1, SP >> 1),
              RP = new Uint8Array(PP * JP * AP * 4),
              GP = 4 * sP;
            let lP = 0;
            for (let wP = 0; wP < AP; wP++) {
              const AP = wP * GP * SP;
              for (let wP = 0; wP < JP; wP++) {
                const JP = AP + Math.min(2 * wP, SP - 1) * GP,
                  IP = AP + Math.min(2 * wP + 1, SP - 1) * GP;
                for (let AP = 0; AP < PP; AP++) {
                  const PP = 4 * Math.min(2 * AP, sP - 1),
                    SP = 4 * Math.min(2 * AP + 1, sP - 1);
                  for (let AP = 0; AP < 4; AP++) RP[lP++] = fP[JP + PP + AP] + fP[JP + SP + AP] + fP[IP + PP + AP] + fP[IP + SP + AP] + 2 >> 2
                }
              }
            }
            yield {
              data: RP,
              width: PP,
              height: JP
            }, fP = RP, sP = PP, SP = JP
          }
        }(JP, RP, AP, fP)) GP(wP.data, lP++, wP.width, wP.height);
      return SP
    }
    const VP = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function EP(PP) {
      if (PP.startsWith("data:")) {
        const JP = PP.search(/[;,]/);
        return `data:${JP>5?PP.slice(5,JP):""} URL of ${PP.length} characters`
      }
      return PP.length > 80 ? `${PP.slice(0,80)}...` : PP
    }
    async function uP(PP) {
      const JP = await fetch(PP);
      if (!JP.ok) throw new Error(`${EP(PP)}: ${JP.status} ${JP.statusText}`);
      return createImageBitmap(await JP.blob(), VP)
    }
    async function PJ(PP) {
      const JP = await uP(PP),
        RP = new OffscreenCanvas(JP.width, JP.height),
        AP = RP.getContext("2d", {
          willReadFrequently: !0
        });
      if (!AP) throw new Error("No 2D context to decode an image");
      AP.drawImage(JP, 0, 0);
      const {
        data: fP
      } = AP.getImageData(0, 0, JP.width, JP.height);
      return JP.close(), {
        pixels: new Uint8Array(fP.buffer, fP.byteOffset, fP.byteLength),
        width: RP.width,
        height: RP.height
      }
    }

    function JJ(PP, JP) {
      return (0, QP.g)(PP, JP.urls, (async () => {
        const RP = await Promise.all(JP.urls.map((async (PP, RP) => {
            var AP, fP, sP, SP, GP;
            return null !== (SP = null !== (fP = null === (sP = JP.pixels) || void 0 === sP ? void 0 : sP[RP]) && void 0 !== fP ? fP : null, GP = JP.layerWidth, AP = null !== SP && void 0 !== SP && SP.byteLength && GP && SP.byteLength % (GP * GP * 4) === 0 ? {
              pixels: SP,
              layerWidth: GP,
              layers: SP.byteLength / (GP * GP * 4)
            } : null) && void 0 !== AP ? AP : await async function(PP) {
              const {
                pixels: JP,
                width: RP
              } = await PJ(PP);
              return {
                pixels: JP,
                layerWidth: RP,
                layers: JP.byteLength / (RP * RP * 4)
              }
            }(PP)
          }))),
          AP = RP[0].layerWidth;
        return (0, QP.e)(RP, AP, PP.limits.maxTextureArrayLayers).map(((RP, fP) => {
          let {
            pixels: sP,
            layers: SP
          } = RP;
          return {
            texture: bP(PP, sP, AP, AP, SP, `atlas-${fP}-${EP(JP.urls[0])}`),
            layerWidth: AP,
            layers: SP
          }
        }))
      }))
    }
    const RJ = new Map([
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
      AJ = new Map([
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

    function fJ(PP) {
      for (const JP of (0, CP.o)(PP))
        if (!AJ.has((0, CP.k)(JP))) return !1;
      return !0
    }

    function sJ(PP) {
      const JP = AJ.get(PP);
      if (!JP) return null;
      const [RP, AP, fP] = JP;
      return {
        srcFactor: RJ.get(RP),
        dstFactor: RJ.get(AP),
        operation: fP
      }
    }
    let SJ = null;

    function GJ(PP) {
      SJ = PP
    }
    const lJ = new WeakSet;

    function wJ(PP) {
      return lJ.has(PP)
    }

    function IJ(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var sP;
      wJ(PP) || (null === (sP = SJ) || void 0 === sP || sP(JP, RP, AP, fP))
    }
    class gJ {
      constructor(PP) {
        this.resources = PP, this.matrixKey = {
          capacity: 0
        }, this.attributesKey = {
          capacity: 0
        }, this.inputs = Object.create(null);
        for (let JP = 0; JP < 4; JP++) this.inputs[`world${JP}`] = new yJ(this.matrixKey, 16 * JP, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(PP, JP) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, PP, !0), JP && this.resources.vertexBufferCreated(this.attributesKey, JP, !0)
      }
    }
    class jJ extends gJ {
      constructor(PP, JP, RP) {
        super(PP), this.mesh = JP, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const AP = this.inputs;
        let fP = 0;
        for (const {
            size: SP
          }
          of RP) fP += SP;
        for (const {
            name: SP,
            offset: GP,
            size: lP,
            type: wP
          }
          of RP) AP[SP] = new yJ(this.attributesKey, 4 * GP, 4 * fP, lP, !0, wP);
        this.rowStride = fP, PP.TRP.set(JP, this);
        const sP = JP.isVerticesDataPresent;
        JP.isVerticesDataPresent = (PP, RP) => PP in AP || sP.call(JP, PP, RP)
      }
      attach(PP, JP) {
        this.matrices = PP, this.attributes = JP, this.bind(PP, JP), this.mirror(PP, PP.length, PP.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      sAP(PP) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, PP ? 64 * PP : void 0)
      }
      lAP() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(PP, JP) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * PP, 16 * JP)
      }
      attributeRows(PP, JP) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, PP * this.rowStride, JP * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(PP, JP, RP) {
        const AP = this.mesh._thinInstanceDataStorage;
        AP.matrixData = PP, AP.matrixBufferSize = JP, AP.worldMatrices = null, AP.instancesCount = RP
      }
    }
    class vJ extends gJ {
      constructor(PP, JP, RP) {
        var AP, fP, sP, SP;
        super(PP), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (AP = null === RP || void 0 === RP ? void 0 : RP.interleavedKinds) && void 0 !== AP ? AP : null, this.offsets = null !== (fP = null === RP || void 0 === RP ? void 0 : RP.interleavedOffsets) && void 0 !== fP ? fP : [], this.rowStride = null !== (sP = null === RP || void 0 === RP ? void 0 : RP.interleavedRowStride) && void 0 !== sP ? sP : 0, null === (SP = this.layout) || void 0 === SP || SP.forEach(((PP, JP) => {
          this.inputs[PP] = new yJ(this.attributesKey, 4 * this.offsets[JP], 4 * this.rowStride, RP.strides[PP])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), PP.batchUploads.set(JP, this), JP.PU.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(PP) {
        const JP = this.packedBatch;
        return JP.renderSelf ? 0 === PP ? this.packedSource : JP.instances[PP - 1] : JP.instances[PP]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(PP, JP, RP, AP) {
        const fP = (JP.renderSelf ? 1 : 0) + JP.rows.length;
        if (this.frame = AP, this.count = fP, this.packedSource = PP, this.packedBatch = JP, 0 === fP) return;
        if (PP.getWorldMatrix(), 16 * fP > this.matrices.length) {
          let PP = this.matrices.length / 16;
          for (; PP < fP;) PP *= 2;
          this.matrices = new Float32Array(16 * PP), this.attributes &&= new Float32Array(PP * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let sP = 0;
        JP.renderSelf && this.packRow(sP++, PP, JP.row, RP);
        for (let SP = 0; SP < JP.rows.length; SP++) this.packRow(sP++, JP.instances[SP], JP.rows[SP], RP);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * fP), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, fP * this.rowStride)
      }
      packRow(PP, JP, RP, AP) {
        const fP = this.matrices;
        if (RP < 0) fP.set(JP.getWorldMatrix().m, 16 * PP);
        else
          for (let wP = 0; wP < 16; wP++) fP[16 * PP + wP] = AP[16 * RP + wP];
        const sP = this.attributes;
        if (!sP) return;
        const SP = JP.sE,
          GP = this.layout;
        for (let wP = 0; wP < GP.length; wP++) {
          var lP;
          const JP = null !== (lP = SP[GP[wP]]) && void 0 !== lP ? lP : 0,
            RP = PP * this.rowStride + this.offsets[wP];
          JP.toArray ? JP.toArray(sP, RP) : JP.copyToArray ? JP.copyToArray(sP, RP) : sP[RP] = JP
        }
      }
    }
    class yJ {
      constructor(PP, JP, RP, AP) {
        let fP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = PP, this.byteOffset = JP, this.byteStride = RP, this.size = AP, this.instanced = fP, this.type = sP, this.normalized = SP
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
    const zJ = "CANVAS_ALPHA_ONE",
      pJ = `override ${zJ}: bool = false;`,
      xJ = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function LJ(PP, JP, RP) {
      var AP;
      let fP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xJ;
      const SP = null !== (AP = JP._colorFormat) && void 0 !== AP ? AP : "bgra8unorm",
        GP = fP ? 15 : 0;
      return RP ? {
        ...PP,
        targets: [{
          format: SP,
          blend: {
            color: RP,
            alpha: sP
          },
          writeMask: GP
        }]
      } : {
        ...PP,
        constants: {
          ...PP.constants,
          [zJ]: 1
        },
        targets: [{
          format: SP,
          writeMask: GP
        }]
      }
    }

    function HJ(PP, JP) {
      PP._renderables.push(JP)
    }

    function ZJ(PP) {
      return PP._device
    }

    function nJ(PP) {
      var JP, RP;
      return null !== (JP = null === (RP = PP._frameGraph) || void 0 === RP ? void 0 : RP._tasks) && void 0 !== JP ? JP : []
    }

    function DJ(PP) {
      return PP._currentEncoder
    }

    function TJ(PP) {
      return PP.createBindGroupLayout({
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
    const hJ = "greater-equal",
      aJ = 2e5,
      YJ = 1e5,
      iJ = new WeakMap;

    function WJ(PP, JP) {
      let RP = iJ.get(PP);
      if (!RP) {
        RP = {
          module: PP.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, iJ.set(PP, RP)
      }
      const AP = `${JP._colorFormat}|${JP._depthStencilFormat}|${JP._sampleCount}`;
      let fP = RP.pipelines.get(AP);
      if (!fP) {
        var sP;
        const {
          module: SP
        } = RP;
        fP = PP.createRenderPipeline({
          label: `placeholder ${AP}`,
          layout: PP.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: SP,
            entryPoint: "v"
          },
          fragment: {
            module: SP,
            entryPoint: "f",
            targets: [{
              format: null !== (sP = JP._colorFormat) && void 0 !== sP ? sP : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: JP._depthStencilFormat ? {
            format: JP._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: JP._sampleCount
          }
        }), RP.pipelines.set(AP, fP)
      }
      return fP
    }

    function mJ(PP, JP, RP) {
      const AP = JP.eye,
        fP = JP.viewMatrix;
      PP[0] = AP[0] + fP[2] * RP, PP[1] = AP[1] + fP[6] * RP, PP[2] = AP[2] + fP[10] * RP
    }
    var OJ = RP(41899),
      rJ = RP(57654),
      XJ = RP(41113),
      oJ = RP(39813),
      NJ = RP(42799);
    const cJ = Math.PI,
      FJ = cJ / 1.95,
      kJ = [5e-4 / 94, 125e-7, 5e-4 / 18],
      qJ = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((PP => {
        let [JP, RP] = PP;
        return .434 * cJ * Math.pow(2 * cJ / JP, 2) * RP
      }));

    function eJ(PP, JP, RP) {
      const {
        up: AP,
        mieDirectionalG: fP
      } = PP, sP = 1 - BJ(1 - Math.exp(JP[1] / 45e4), 0, 1), SP = PP.rayleigh - (1 - sP), GP = Math.hypot(JP[0], JP[1], JP[2]), lP = GP > 0 ? 1 / GP : 0, wP = RP.sunDir;
      for (let vP = 0; vP < 3; vP++) wP[vP] = JP[vP] * lP;
      const IP = wP[0] * AP[0] + wP[1] * AP[1] + wP[2] * AP[2],
        gP = 1e3 * Math.max(0, 1 - Math.exp(-(FJ - Math.acos(BJ(IP, -1, 1))) / 1.5));
      RP.sunE = gP;
      const jP = .2 * PP.turbidity * 1e-17 * PP.mieCoefficient;
      for (let vP = 0; vP < 3; vP++) {
        const PP = kJ[vP] * SP,
          JP = qJ[vP] * jP,
          AP = gP / (PP + JP);
        RP.inScatterR[vP] = PP * AP, RP.inScatterM[vP] = JP * AP, RP.extinctionBeta[vP] = 8400 * PP + 1250 * JP
      }
      return RP.sunsetMix = BJ(Math.pow(1 - IP, 5), 0, 1), RP.sunDiscE = 19e3 * gP, RP.mieScale = (1 - fP * fP) / (4 * cJ), RP.mieBase = 1 + fP * fP, RP.mieSlope = 2 * fP, RP
    }
    const dJ = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const KJ = 1 / function(PP) {
      const {
        A: JP,
        B: RP,
        C: AP,
        D: fP,
        E: sP,
        F: SP
      } = dJ;
      return (PP * (JP * PP + AP * RP) + fP * sP) / (PP * (JP * PP + RP) + fP * SP) - sP / SP
    }(1e3);

    function BJ(PP, JP, RP) {
      return Math.min(Math.max(PP, JP), RP)
    }
    const QJ = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      CJ = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${QJ};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      MJ = CJ.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function UJ(PP, JP) {
      return JP ? `${JP}${PP[0].toUpperCase()}${PP.slice(1)}` : PP
    }

    function tJ(PP) {
      return CJ.replace(new RegExp(`\\b(${MJ.join("|")})\\b`, "g"), (JP => UJ(JP, PP)))
    }

    function bJ(PP, JP, RP) {
      return {
        position: JP,
        exposure: `${PP}.exposure`,
        turbidity: `${PP}.turbidity`,
        rayleigh: `${PP}.rayleigh`,
        zenithOffset: `${PP}.zenithOffset`,
        tint: RP
      }
    }
    const VJ = [128, 64],
      EJ = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function uJ(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !AP;
      const sP = PP => UJ(PP, AP),
        {
          position: SP,
          exposure: GP,
          turbidity: lP,
          rayleigh: wP,
          zenithOffset: IP,
          tint: gP
        } = JP,
        jP = `let radiance = ${sP("earthSkyRadiance")}(${sP("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${IP}), ${PP}.sun, ${PP}.up, ${lP}, ${wP}, ${PP}.mieStrength, ${PP}.mieFocus));`;
      if (!fP) return `\tlet toSky = ${SP} - ${PP}.viewFrom;\n\t${jP}\n\t${RP} = ${sP("earthSkyColour")}(radiance, ${GP}) * ${gP};\n`;
      const [vP, yP] = VJ, {
        texture: zP,
        sampler: pP
      } = !0 === fP ? EJ : fP;
      return `\tlet toSky = ${SP} - ${PP}.viewFrom;\n\tlet cosTheta = dot(toSky, ${PP}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${IP};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${PP}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${zP}, ${pP}, (uv * vec2f(${vP-1}.0, ${yP-1}.0) + 0.5) / vec2f(${vP}.0, ${yP}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${sP("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${jP}\n\t\tlutColour = ${sP("earthSkyColour")}(radiance, ${GP});\n\t}\n\t${RP} = lutColour * ${gP};\n`
    }

    function PR(PP, JP) {
      return `fn ${PP}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${JP}.y;\n\tlet fogEnd = ${JP}.z;\n\tlet fogDensity = ${JP}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${JP}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${JP}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${JP}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var JR = RP(8741);
    const RR = new Map([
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

    function AR(PP, JP) {
      const RP = new Map;
      let AP = 0;
      const fP = [],
        sP = [],
        SP = [];
      for (const wP of JP) {
        var GP, lP;
        const JP = null !== (GP = wP.type.trim().split(/\s+/).pop()) && void 0 !== GP ? GP : wP.type,
          IP = RR.get(JP);
        if (!IP) throw new Error(`Lite: no uniform layout for ${wP.name}: ${wP.type}`);
        const gP = null !== (lP = wP.arraySize) && void 0 !== lP ? lP : 0,
          jP = gP ? 4 : IP.align;
        AP = Math.ceil(AP / jP) * jP;
        const vP = gP ? 4 * Math.ceil(IP.floats / 4) : IP.floats;
        if (RP.set(wP.name, {
            offset: AP,
            floats: IP.floats,
            arraySize: gP,
            stride: vP
          }), gP && IP.floats <= 2) {
          const JP = `${PP}_${SP.length}_strided`;
          sP.push(`struct ${JP} {\n\t@size(16) el: ${IP.wgsl},\n}`), SP.push(wP.name), fP.push(`\t@align(16) ${wP.name}: array<${JP}, ${gP}>,`)
        } else gP ? fP.push(`\t@align(16) ${wP.name}: array<${IP.wgsl}, ${gP}>,`) : fP.push(`\t${wP.name}: ${IP.wgsl},`);
        AP += gP ? vP * gP : IP.floats
      }
      return {
        slots: RP,
        floats: Math.max(4, 4 * Math.ceil(AP / 4)),
        wgsl: `${sP.join("\n")}\nstruct ${PP} {\n${fP.join("\n")}\n}\n`,
        stridedArrays: SP
      }
    }
    const fR = [{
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
      sR = "BloxdSpSkyUniforms",
      SR = [{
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
      }, ...fR],
      GR = AR(sR, [...SR, {
        name: "sunDir",
        type: "vec3"
      }]),
      lR = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      wR = 0,
      IR = 1,
      gR = 2,
      jR = "bloxdSpSky",
      vR = "bloxdSpScatter",
      yR = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function zR(PP, JP) {
      const RP = `${oJ.g}.lit != 0u`,
        AP = {
          ...JP,
          luminance: `${PP}.exposure`,
          turbidity: `${PP}.turbidity`,
          rayleigh: `${PP}.rayleigh`,
          yCameraOffset: `${PP}.zenithOffset.y`,
          fogColour: `${PP}.fogColour`,
          sunOpacity: `${PP}.sunOpacity`,
          moonOpacity: `${PP}.moonOpacity`,
          starOpacity: `${PP}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${PP}.skyLightColour, ${RP})`,
          ambientLightColour: `select(vec3f(1.0), ${PP}.ambientLightColour, ${RP})`
        };
      return `BloxdSkyIn(${yR.map((PP=>AP[PP])).join(", ")})`
    }

    function pR(PP, JP, RP) {
      const AP = function(PP, JP) {
          return {
            position: `${PP}.position`,
            exposure: `${PP}.luminance`,
            turbidity: `${PP}.turbidity`,
            rayleigh: `${PP}.rayleigh`,
            zenithOffset: `vec3f(${JP}.zenithOffset.x, ${PP}.yCameraOffset, ${JP}.zenithOffset.z)`,
            tint: `${PP}.tint`
          }
        }("bloxdSpIn", PP),
        fP = bJ(PP, AP.position, AP.tint),
        sP = Object.keys(AP).filter((PP => AP[PP] !== fP[PP])).map((PP => `all(vec3f(${AP[PP]}) == vec3f(${fP[PP]}))`)),
        SP = uJ(PP, fP, "let bloxdSpPlain", !0 === RP ? "" : JP, RP);
      return `fn ${JR.i}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${sP.join(" && ")}) {\n${SP.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${uJ(PP,AP,"let bloxdSpColour",JP)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const xR = "bloxdSpSkyPixel";

    function LR(PP, JP) {
      return PP ? `\n\t${xR} = ${JP};\n` : ""
    }
    const HR = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${jR}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${jR}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${jR}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${jR}.cubeLevel;\n`;

    function ZR(PP, JP) {
      if (!PP) return "";
      const RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!JP) return `fn ${JR.i}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${JR.e}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${RP}`;
      const AP = oJ.e,
        fP = oJ.u,
        sP = jR;
      return `${GR.wgsl}@group(${AP}) @binding(${fP.lookup}) var ${lR.texture}: texture_2d<f32>;\n@group(${AP}) @binding(${fP.lookupSampler}) var ${lR.sampler}: sampler;\n@group(${AP}) @binding(${fP.uniform}) var<uniform> ${sP}: ${sR};\n@group(${AP}) @binding(${fP.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${AP}) @binding(${fP.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${xR}: vec2f;\n${tJ(vR)}${PR("bloxdSpSkyFog",`${sP}.fogInfos`)}\n${pR(jR,vR,lR)}${RP}fn ${JR.e}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${sP}.kind == ${IR}.0) {\n${function(PP){return`\t\tlet bloxdSpFrom = ${jR}.viewFrom - ${jR}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${jR}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${jR}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${zR(jR,{position:`${jR}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:xR,tint:`${jR}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${PP}(bloxdSpIn).colour;\n`}(PP)}\t}\n\tif (${sP}.kind == ${gR}.0) {\n${HR}\t}\n\treturn ${sP}.clear;\n}\n`
    }
    const nR = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function DR(PP, JP) {
      const RP = new Map(JP),
        AP = [],
        fP = [],
        sP = () => 0 === fP.length || fP[fP.length - 1].active;
      let SP = null;
      const GP = () => {
        const PP = [...RP].filter((PP => {
            let [, JP] = PP;
            return !0 !== JP
          })),
          JP = PP.map((PP => {
            let [JP] = PP;
            return JP
          })).join("|");
        SP = PP.length ? new RegExp(`\\b(${JP})\\b`, "g") : null
      };
      GP();
      for (const lP of PP.split("\n")) {
        const PP = nR.exec(lP);
        if (!PP) {
          sP() && AP.push(SP ? TR(lP, SP, RP) : lP);
          continue
        }
        const JP = PP[1],
          wP = PP[2].trim();
        if ("ifdef" === JP || "ifndef" === JP || "if" === JP) {
          const PP = sP(),
            AP = "if" === JP ? hR(wP, RP) : RP.has(wP) === ("ifdef" === JP);
          fP.push({
            active: PP && AP,
            parentActive: PP,
            taken: AP
          })
        } else if ("elif" === JP || "else" === JP) {
          const PP = fP[fP.length - 1];
          if (!PP) throw new Error(`#${JP} without #if`);
          const AP = !PP.taken && ("else" === JP || hR(wP, RP));
          PP.active = PP.parentActive && AP, PP.taken = PP.taken || AP
        } else if ("endif" === JP) {
          if (!fP.pop()) throw new Error("#endif without #if")
        } else if (sP()) {
          const [PP, ...AP] = wP.split(/\s+/);
          "undef" === JP ? RP.delete(PP) : RP.set(PP, !AP.length || AP.join(" ")), GP()
        }
      }
      if (fP.length) throw new Error("Unterminated #if");
      return AP.join("\n")
    }

    function TR(PP, JP, RP) {
      return PP.replace(JP, (PP => {
        const JP = RP.get(PP);
        return "string" === typeof JP ? JP : PP
      }))
    }

    function hR(PP, JP) {
      var RP;
      const AP = null !== (RP = PP.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== RP ? RP : [];
      let fP = 0;
      const sP = () => AP[fP],
        SP = () => AP[fP++],
        GP = PP => {
          const RP = /^\d/.test(PP) ? PP : JP.get(PP);
          return "string" === typeof RP ? parseInt(RP) : Number.NaN
        },
        lP = () => {
          const PP = SP();
          if ("!" === PP) return !lP();
          if ("(" === PP) {
            const PP = IP();
            return SP(), PP
          }
          if ("defined" === PP) {
            const PP = "(" === sP();
            PP && SP();
            const RP = SP();
            return PP && SP(), JP.has(RP)
          }
          const RP = sP();
          if ("==" === RP || "!=" === RP || ">" === RP || "<" === RP || ">=" === RP || "<=" === RP) {
            SP();
            const JP = GP(PP),
              AP = GP(SP());
            if (Number.isNaN(JP) || Number.isNaN(AP)) return !1;
            switch (RP) {
              case "==":
                return JP === AP;
              case "!=":
                return JP !== AP;
              case ">":
                return JP > AP;
              case "<":
                return JP < AP;
              case ">=":
                return JP >= AP;
              default:
                return JP <= AP
            }
          }
          return JP.has(PP)
        },
        wP = () => {
          let PP = lP();
          for (;
            "&&" === sP();) {
            SP();
            const JP = lP();
            PP = PP && JP
          }
          return PP
        },
        IP = () => {
          let PP = wP();
          for (;
            "||" === sP();) {
            SP();
            const JP = wP();
            PP = PP || JP
          }
          return PP
        },
        gP = IP();
      if (fP !== AP.length) throw new Error(`Cannot evaluate #if ${PP}`);
      return gP
    }
    var aR = RP(41215),
      YR = RP(41329),
      iR = RP(41337);
    const WR = 32,
      mR = [10, 3, 10],
      OR = [21, 7, 21],
      rR = OR[0] * OR[1] * OR[2],
      XR = 0,
      oR = 1,
      NR = 2,
      cR = 3,
      FR = 64,
      kR = 512,
      qR = 4 * rR,
      eR = 1536,
      dR = qR + rR * eR,
      KR = 1073741824,
      BR = dR + 1;

    function QR(PP, JP) {
      const RP = PP % JP;
      return RP < 0 ? RP + JP : RP
    }

    function CR(PP, JP, RP) {
      return AP = QR(PP, OR[0]), fP = QR(JP, OR[1]), sP = QR(RP, OR[2]), AP + OR[0] * (fP + OR[1] * sP);
      var AP, fP, sP
    }

    function MR(PP, JP, RP) {
      return PP + 8 * (JP + 8 * RP)
    }

    function UR(PP, JP, RP) {
      return PP + 4 * (JP + 4 * RP)
    }
    const tR = 65535,
      bR = 0,
      VR = 1,
      ER = 2,
      uR = 3;

    function PA(PP) {
      return Math.ceil(PP * PP / 32)
    }
    const JA = 8192,
      RA = 1 << 18,
      AA = 65536,
      fA = 294912,
      sA = 128,
      SA = 4096,
      GA = 16,
      lA = 16385,
      wA = 81921,
      IA = 147457,
      gA = 4194304;
    const jA = [0, 0, 0],
      vA = [0, 0, 0];

    function yA(PP, JP, RP, AP) {
      ! function(PP, JP, RP) {
        const [AP, fP, sP] = [PP[0], PP[1], PP[2]];
        let SP, GP, lP;
        Math.abs(fP) < .99 ? (SP = sP, GP = 0, lP = -AP) : (SP = -fP, GP = AP, lP = 0);
        const wP = Math.hypot(SP, GP, lP);
        JP[0] = SP / wP, JP[1] = GP / wP, JP[2] = lP / wP, RP[0] = fP * JP[2] - sP * JP[1], RP[1] = sP * JP[0] - AP * JP[2], RP[2] = AP * JP[1] - fP * JP[0]
      }(AP, jA, vA);
      const fP = 1 / 32;
      for (const [sP, SP] of [
          [0, jA],
          [4, vA]
        ]) {
        for (let RP = 0; RP < 3; RP++) PP[JP + sP + RP] = SP[RP] * fP;
        PP[JP + sP + 3] = -(SP[0] * RP[0] + SP[1] * RP[1] + SP[2] * RP[2]) * fP
      }
    }
    class zA {
      constructor() {
        this.words = new Uint32Array(IA), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      Yg(PP, JP) {
        this.parts = 0, this.refs = 0, this.view = PP, this.viewAt = JP;
        const RP = PP[JP + 1] * PP[JP + 6] - PP[JP + 2] * PP[JP + 5],
          AP = PP[JP + 2] * PP[JP + 4] - PP[JP] * PP[JP + 6],
          fP = PP[JP] * PP[JP + 5] - PP[JP + 1] * PP[JP + 4],
          sP = Math.hypot(RP, AP, fP) || 1;
        this.light[0] = RP / sP, this.light[1] = AP / sP, this.light[2] = fP / sP
      }
      add(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= SA || ! function(PP, JP, RP) {
            const AP = PP[JP],
              fP = PP[JP + 1],
              sP = PP[JP + 2],
              SP = PP[JP + 3],
              GP = PP[JP + 4],
              lP = PP[JP + 5],
              wP = PP[JP + 6],
              IP = PP[JP + 7],
              gP = PP[JP + 8],
              jP = PP[JP + 9],
              vP = PP[JP + 10],
              yP = PP[JP + 11],
              zP = PP[JP + 12],
              pP = PP[JP + 13],
              xP = PP[JP + 14],
              LP = PP[JP + 15],
              HP = AP * lP - fP * GP,
              ZP = AP * wP - sP * GP,
              nP = AP * IP - SP * GP,
              DP = fP * wP - sP * lP,
              TP = fP * IP - SP * lP,
              hP = sP * IP - SP * wP,
              aP = gP * pP - jP * zP,
              YP = gP * xP - vP * zP,
              iP = gP * LP - yP * zP,
              WP = jP * xP - vP * pP,
              mP = jP * LP - yP * pP,
              OP = vP * LP - yP * xP,
              rP = HP * OP - ZP * mP + nP * WP + DP * iP - TP * YP + hP * aP;
            if (!(Math.abs(rP) > 1e-12)) return !1;
            const XP = 1 / rP;
            return RP[0] = (lP * OP - wP * mP + IP * WP) * XP, RP[1] = (sP * mP - fP * OP - SP * WP) * XP, RP[2] = (pP * hP - xP * TP + LP * DP) * XP, RP[3] = (vP * TP - jP * hP - yP * DP) * XP, RP[4] = (wP * iP - GP * OP - IP * YP) * XP, RP[5] = (AP * OP - sP * iP + SP * YP) * XP, RP[6] = (xP * nP - zP * hP - LP * ZP) * XP, RP[7] = (gP * hP - vP * nP + yP * ZP) * XP, RP[8] = (GP * mP - lP * iP + IP * aP) * XP, RP[9] = (fP * iP - AP * mP - SP * aP) * XP, RP[10] = (zP * TP - pP * nP + LP * HP) * XP, RP[11] = (jP * nP - gP * TP - yP * HP) * XP, RP[12] = (lP * YP - GP * WP - wP * aP) * XP, RP[13] = (AP * WP - fP * YP + sP * aP) * XP, RP[14] = (pP * ZP - zP * DP - xP * HP) * XP, RP[15] = (gP * DP - jP * ZP + vP * HP) * XP, !0
          }(JP, RP, this.inverse)) return;
        const {
          view: AP,
          viewAt: fP
        } = this, sP = RP;
        let SP = 1 / 0,
          GP = 1 / 0,
          lP = -1 / 0,
          wP = -1 / 0,
          IP = -1 / 0;
        const [gP, jP, vP] = this.light;
        for (let nP = 0; nP < 8; nP++) {
          const RP = 1 & nP ? PP.hi[0] : PP.lo[0],
            yP = 2 & nP ? PP.hi[1] : PP.lo[1],
            zP = 4 & nP ? PP.hi[2] : PP.lo[2],
            pP = RP * JP[sP] + yP * JP[sP + 4] + zP * JP[sP + 8] + JP[sP + 12],
            xP = RP * JP[sP + 1] + yP * JP[sP + 5] + zP * JP[sP + 9] + JP[sP + 13],
            LP = RP * JP[sP + 2] + yP * JP[sP + 6] + zP * JP[sP + 10] + JP[sP + 14],
            HP = AP[fP] * pP + AP[fP + 1] * xP + AP[fP + 2] * LP + AP[fP + 3],
            ZP = AP[fP + 4] * pP + AP[fP + 5] * xP + AP[fP + 6] * LP + AP[fP + 7];
          SP = Math.min(SP, HP), GP = Math.min(GP, ZP), lP = Math.max(lP, HP), wP = Math.max(wP, ZP), IP = Math.max(IP, gP * pP + jP * xP + vP * LP)
        }
        if (lP < -1 || wP < -1 || SP >= 1 || GP >= 1) return;
        const yP = this.parts++,
          zP = this.rects;
        zP[4 * yP] = pA(SP), zP[4 * yP + 1] = pA(GP), zP[4 * yP + 2] = pA(lP), zP[4 * yP + 3] = pA(wP);
        const pP = this.inverse,
          {
            cell: xP,
            dims: LP,
            lo: HP
          } = PP,
          ZP = wA + yP * GA;
        for (let nP = 0; nP < 3; nP++) this.floats[ZP + 4 * nP] = pP[nP] / xP, this.floats[ZP + 4 * nP + 1] = pP[4 + nP] / xP, this.floats[ZP + 4 * nP + 2] = pP[8 + nP] / xP, this.floats[ZP + 4 * nP + 3] = (pP[12 + nP] - HP[nP]) / xP;
        this.words[ZP + 12] = PP.at, this.floats[ZP + 13] = IP + .001 * (1 + Math.abs(IP)), this.words[ZP + 14] = LP[0] | LP[1] << 8 | LP[2] << 16
      }
      finish() {
        const PP = sA,
          {
            counts: JP,
            rects: RP,
            words: AP
          } = this;
        JP.fill(0);
        let fP = 0,
          sP = 0;
        for (; sP < this.parts; sP++) {
          const AP = 4 * sP,
            SP = (RP[AP + 2] - RP[AP] + 1) * (RP[AP + 3] - RP[AP + 1] + 1);
          if (fP + SP > 65536) break;
          fP += SP;
          for (let fP = RP[AP + 1]; fP <= RP[AP + 3]; fP++)
            for (let sP = RP[AP]; sP <= RP[AP + 2]; sP++) JP[fP * PP + sP]++
        }
        let SP = 0;
        for (let lP = 0; lP < 16384; lP++) AP[lP] = SP, SP += JP[lP], JP[lP] = AP[lP];
        AP[16384] = SP;
        for (let lP = 0; lP < sP; lP++) {
          const fP = 4 * lP;
          for (let sP = RP[fP + 1]; sP <= RP[fP + 3]; sP++)
            for (let SP = RP[fP]; SP <= RP[fP + 2]; SP++) AP[lA + JP[sP * PP + SP]++] = lP
        }
        const GP = this.floats;
        for (let lP = 0; lP < 16384; lP++) {
          const PP = lA + AP[lP],
            JP = PP + Math.min(AP[lP + 1] - AP[lP], 64);
          for (let RP = PP + 1; RP < JP; RP++) {
            const JP = AP[RP],
              fP = GP[81934 + JP * GA];
            let sP = RP - 1;
            for (; sP >= PP && GP[81934 + AP[sP] * GA] < fP; sP--) AP[sP + 1] = AP[sP];
            AP[sP + 1] = JP
          }
        }
        this.refs = fP
      }
    }

    function pA(PP) {
      return Math.min(127, Math.max(0, Math.floor((.5 * PP + .5) * sA)))
    }

    function xA(PP, JP, RP, AP, fP) {
      for (let sP = 0; sP < 4; sP++)
        for (let SP = 0; SP < 4; SP++) fP[4 * sP + SP] = PP[JP + 4 * sP] * RP[AP + SP] + PP[JP + 4 * sP + 1] * RP[AP + 4 + SP] + PP[JP + 4 * sP + 2] * RP[AP + 8 + SP] + PP[JP + 4 * sP + 3] * RP[AP + 12 + SP]
    }

    function LA(PP, JP, RP, AP, fP) {
      const sP = PP[0] - JP,
        SP = PP[1] - RP,
        GP = PP[2] - AP,
        lP = PP[3] - JP,
        wP = PP[4] - RP,
        IP = PP[5] - AP,
        gP = PP[6] - JP,
        jP = PP[7] - RP,
        vP = PP[8] - AP;
      if (Math.min(sP, lP, gP) > fP || Math.max(sP, lP, gP) < -fP) return !1;
      if (Math.min(SP, wP, jP) > fP || Math.max(SP, wP, jP) < -fP) return !1;
      if (Math.min(GP, IP, vP) > fP || Math.max(GP, IP, vP) < -fP) return !1;
      const yP = lP - sP,
        zP = wP - SP,
        pP = IP - GP,
        xP = gP - lP,
        LP = jP - wP,
        HP = vP - IP,
        ZP = zP * HP - pP * LP,
        nP = pP * xP - yP * HP,
        DP = yP * LP - zP * xP;
      if (Math.abs(ZP * sP + nP * SP + DP * GP) > fP * (Math.abs(ZP) + Math.abs(nP) + Math.abs(DP))) return !1;
      const TP = [yP, zP, pP, xP, LP, HP, sP - gP, SP - jP, GP - vP];
      for (let hP = 0; hP < 3; hP++) {
        const PP = TP[3 * hP],
          JP = TP[3 * hP + 1],
          RP = TP[3 * hP + 2];
        for (let AP = 0; AP < 3; AP++) {
          const yP = 0 === AP ? 0 : 1 === AP ? RP : -JP,
            zP = 0 === AP ? -RP : 1 === AP ? 0 : PP,
            pP = 0 === AP ? JP : 1 === AP ? -PP : 0,
            xP = yP * sP + zP * SP + pP * GP,
            LP = yP * lP + zP * wP + pP * IP,
            HP = yP * gP + zP * jP + pP * vP,
            ZP = fP * (Math.abs(yP) + Math.abs(zP) + Math.abs(pP));
          if (Math.min(xP, LP, HP) > ZP || Math.max(xP, LP, HP) < -ZP) return !1
        }
      }
      return !0
    }
    const HA = new Float32Array(1);
    new Uint32Array(HA.buffer);
    var ZA = RP(42812);

    function nA(PP) {
      const [JP, RP, AP] = ZA.n;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${PP.group}) @binding(${PP.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${JP-1}, ${RP-1}, ${AP-1});\n}\n`
    }

    function DA(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [fP, sP, SP] = OR, [GP, lP, wP] = mR, IP = Math.log2(WR), gP = AP ? "var<private> bloxdSpCrossed: bool;\n" : "", jP = AP ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${PP.group}) @binding(${PP.uj}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${PP.group}) @binding(${PP.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${RP?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${gP}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${VR}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${ER}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${RP?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${uR}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${fP}, ${sP}, ${SP});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${fP} * (s.y + ${sP} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${GP}, ${lP}, ${wP}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${IP}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${cR}u) {\n\t\treturn named && state == ${NR}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${qR}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${dR}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${JP?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${JP?`\t\tif (exits && step > 0 && step % ${aA} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${IP}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${XR}u || kind == ${oR}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${NR}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${qR}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${jP}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const TA = {
      group: 0,
      uniform: 0,
      uj: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function hA() {
      const PP = TA;
      return `${nA(PP)}${DA(PP,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${ZA.c}>,\n}\n@group(${PP.group}) @binding(${PP.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${PP.group}) @binding(${PP.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${ZA.k})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${ZA.c}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${ZA.f}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const aA = 2;
    const YA = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function iA(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const AP = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${JP.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        fP = "trace" === RP || "lit" === RP,
        sP = "maskEdge" === RP ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        SP = fP ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${JP.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${JP.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===RP?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${sP};\n`,
        GP = PP.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${fP?function(){const[PP,JP,RP]=ZA.n;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${PP}.0, ${JP}.0, ${RP}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${SP}}\n` : "",
        lP = PP.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${JP.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${JP.renderOffset});\n}\n${function(PP){const[JP,RP,AP]=ZA.n;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${JP}.0, ${RP}.0, ${AP}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${PP.eyePosition} - vec3f(bloxdSpLo - ${PP.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${PP.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(JP)}` : "";
      return `${AP}${GP}${lP}`
    }
    const WA = "bloxdSpOwnTexture";

    function mA(PP) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${PP.texture}) - 1u)))`
    }
    const OA = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((PP => {
        const JP = (PP, JP) => 0 === PP ? `-bloxdSpStep.${JP}` : 1 === PP ? "0.0" : `bloxdSpStep.${JP}`;
        return `vec2f(${JP(PP%3,"x")}, ${JP(Math.floor(PP/3),"y")})`
      })),
      rA = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const XA = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${OJ.c.map((PP=>{let[JP,RP]=PP;return`\tbloxdSpOut.${JP} = (bloxdSpWord & ${RP}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function oA(PP) {
      return `bloxdSpFlags(${PP})`
    }
    const NA = `${oJ.g}.eyePosition`;

    function cA(PP, JP, RP, AP, fP) {
      const sP = PP.indexOf(JP);
      if (sP < 0 || PP.indexOf(JP, sP + 1) >= 0) throw new Error(`Lite's ${fP} program changed at the shader pack ${AP} hook: ${sP<0?"no":"more than one"} anchor (lite/${fP}ShaderPack.ts)`);
      return PP.slice(0, sP) + RP + PP.slice(sP + JP.length)
    }

    function FA(PP) {
      return PP.sunShadow || PP.airShadow
    }

    function kA(PP, JP) {
      return JP && FA(PP)
    }
    const qA = {
      group: oJ.e,
      ...oJ.w
    };

    function eA(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!FA(PP)) return "";
      if (JP) {
        const JP = qA,
          fP = "trace" === RP || "lit" === RP;
        let sP = "";
        PP.sunShadow && (sP = fP ? `${DA(JP,!0,"lit"===RP)}${AP=JP,`@group(${AP.group}) @binding(${AP.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${AP.group}) @binding(${AP.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(PP, JP, RP) {
          const AP = `@group(${PP}) @binding(${JP}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return RP ? `${AP}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${YA}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((PP=>`\t{\n\t\tlet o = vec2i(${PP});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : AP
        }(JP.group, oJ.x, "maskEdge" === RP));
        const SP = {
          shadowDirection: `${oJ.g}.shadowDirection`,
          renderOffset: `${oJ.g}.renderOffset`,
          eyePosition: `${oJ.g}.eyePosition`
        };
        return `${nA(JP)}${sP}${function(PP){const[JP,RP,AP]=ZA.n;return`@group(${PP.group}) @binding(${PP.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${PP.group}) @binding(${PP.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${JP}.0, ${RP}.0, ${AP}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(JP)}${iA(PP,SP,RP)}`
      }
      var AP;
      return `${PP.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${PP.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function dA(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!JP) return "";
      const sP = (SP = "fragmentInputs.vPositionW", GP = PP.sunShadow ? {
        normal: RP,
        flags: AP
      } : null, `\n\tbloxdSpShadowPosition = ${SP};\n${GP?`\tbloxdSpShadowNormal = normalize(${GP.normal});\n\tbloxdSpShadowEmissive = (${GP.flags} & ${OJ.b.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${GP.flags} & ${OJ.f}u) != 0u;\n`:""}`);
      var SP, GP;
      return PP.sunShadow && ("mask" === fP || "maskEdge" === fP) ? `${sP}${lP="fragmentInputs.position",wP="maskEdge"===fP,`\n\tbloxdSpShadowPixel = vec2i(${lP}.xy);\n${wP?`\tbloxdSpShadowZ = ${lP}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${lP}.z), dpdy(${lP}.z));\n`:""}`}` : sP;
      var lP, wP
    }
    const KA = "bloxdSpTextureRotation",
      BA = "bloxdSpTextureLayers",
      QA = "bloxdSpOwnLayer",
      CA = `@group(${oJ.e}) @binding(${oJ.z}) var<storage, read> ${BA}: array<u32>;\n`;

    function MA(PP) {
      const JP = "vertexOutputs.vPackTexture";
      return `\t${JP} = ${BA}[min(u32(${PP}), arrayLength(&${BA}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${JP} |= select(0u, 0x80000000u, (${JP} & 0xffffu) == u32(${PP}) + 1u);\n`:""}`
    }

    function UA(PP) {
      return void 0 !== PP.uv
    }

    function tA(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const RP = function(PP) {
        if (!PP) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (UA(PP)) return function(PP) {
          const {
            texture: JP,
            cells: RP,
            layers: AP
          } = PP, fP = `textureDimensions(${JP}, bloxdSpLevel)`, sP = RP ? `max(vec2u(vec2f(${fP}) / ${RP}), vec2u(1u))` : fP, SP = RP ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${sP};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${RP}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${RP}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${JP}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${fP} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${sP};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${JP}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let GP;
          if (RP)
            if (1 === AP.length) GP = `\treturn bloxdSpOwnTexel(${AP[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const PP = AP.length - 1;
              GP = `\tvar bloxdSpColour = bloxdSpOwnTexel(${AP[PP]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let JP = PP - 1; JP >= 0; JP--) GP += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${AP[JP]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              GP += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else GP = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${PP.id?`var<private> ${WA}: u32;\n`:""}${SP}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${mA(PP)};\n\treturn ${sP};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${PP.id?WA:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${mA(PP)};\n${GP}}\n`
        }(PP);
        const JP = PP,
          RP = PP => {
            const RP = PP > 0 ? `bloxdSpLayer - ${JP.layers*PP}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${PP}, ${JP.sampler}, bloxdSpTurned, ${RP}, round(bloxdSpMipLevel));`
          };
        let AP = "";
        for (let sP = 0; sP < JP.count - 1; sP++) AP += `\tif (bloxdSpLayer < ${JP.layers*(sP+1)}u) {\n\t\t${RP(sP)}\n\t}\n`;
        const fP = JP.ownLayer ? `var<private> ${WA}: u32;\nvar<private> ${QA}: f32;\n` : "";
        return `var<private> ${KA}: u32;\n${fP}${CA}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${KA} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${KA} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${KA} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${bA(JP)}${AP}\t${RP(JP.count-1)}\n}\n`
      }(PP);
      return JP.includes("bloxdTexelNeighbourhood") ? `${RP}${PP&&!UA(PP)?function(PP,JP,RP){const AP=OA.map(((PP,JP)=>`\tlet bloxdSpTurned${JP} = bloxdSpTurn(bloxdSpUv + ${PP});\n`)),fP=(JP,RP)=>{const AP=JP>0?`bloxdSpLayer - ${PP.layers*JP}u`:"bloxdSpLayer",fP=OA.map(((fP,sP)=>`${RP}\ttextureSampleLevel(textureAtlas${JP}, ${PP.sampler}, bloxdSpTurned${sP}, ${AP}, bloxdSpLevel),\n`));return`${RP}return array<vec4f, 9>(\n${fP.join("")}${RP});\n`};let sP="";for(let SP=0;SP<PP.count-1;SP++)sP+=`\
      tif(bloxdSpLayer < $ {
          PP.layers * (SP + 1)
        }
        u) {
        \
        n$ {
          fP(SP, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          RP
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        rA
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        AP.join("")
      }
      $ {
        JP
      }
      $ {
        sP
      }
      $ {
        fP(PP.count - 1, "\t")
      }
    }\
    n`}(PP,bA(PP),KA):function(){const PP=OA.map((PP=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      PP
    }, bloxdSpMipLevel), \n`));return`
    $ {
      rA
    }\
    treturn array < vec4f, 9 > (\n$ {
        PP.join("")
      }\
      t);\
    n
  }\
  n`}()}`: RP
}

function bA(PP) {
  if (!PP.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const JP = PP.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return PP.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${QA}));\n\tif (bloxdSpTextureId != ${WA}) {${JP.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${JP}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function VA(PP, JP, RP) {
  return !!PP.surface && "bloxdDefaultSurface" !== PP.surface && function(PP, JP) {
    return "liquid" === JP || !PP
  }(JP, RP)
}

function EA(PP, JP) {
  return PP.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${JP.vertexLocalPosition}, ${oA(JP.vertexFlags)});\n\t\tlet bloxdSpVertex = ${PP.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function uA(PP, JP, RP, AP, fP) {
  if (!PP.surface) return "";
  const sP = (PP, JP) => `\n\tlet bloxdSpTexelUV = ${PP};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${JP}) - 1u));`;
  let SP = "",
    GP = "0u, 0u, vec2f(0.0), 0.0";
  const lP = AP && UA(AP) ? AP : null,
    wP = AP && !UA(AP) ? AP : null;
  if (lP) {
    SP = `${lP.id?`\n\tlet bloxdSpTexture = ${lP.id};\n\t${WA} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${lP.uv};${sP(function(PP,JP){var RP;return`${null!==(RP=PP.levelUv)&&void 0!==RP?RP:PP.cells?`${JP} / ${PP.cells}`:JP} * vec2f(textureDimensions(${PP.texture}))`}(lP,"bloxdSpUv"),lP.texture)}`, GP = (lP.id ? `${WA}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (wP) {
    SP = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${wP.ownLayer?`\n\t${KA} = (bloxdSpTexture >> 16u) & 3u;\n\t${WA} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${QA} = ${wP.ownLayer};`:`\n\t${KA} = bloxdSpTexture >> 16u;`}${sP(`fragmentInputs.vMainUV1 * ${(0,aR.$)(wP.width)}`,"textureAtlas0")}`, GP = `bloxdSpTexture & 0xffffu, ${KA}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const IP = fP.overlayColour,
    gP = IP ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    jP = "bloxdDefaultSurface" !== PP.surface || IP ? `\n\tbaseColor = vec4f(${gP}, baseColor.a);` : "",
    vP = VA(PP, JP, RP) ? `\n\t${fP.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${SP}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${fP.alpha}, ${fP.enchantTier}, ${fP.enchantColour}, ${fP.enchantSpeed}, ${null!==IP&&void 0!==IP?IP:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${fP.normal}, ${fP.localPosition}, ${oA(fP.flags)}, ${GP});\n\tlet bloxdSpSurface = ${PP.surface}(bloxdSpSurfaceIn);${jP}${vP}\n`
}
const Pf = "bloxdSpLightIn";

function Jf(PP, JP, RP, AP) {
  if (!PP.light) return "";
  const {
    lambert: fP,
    diffuse: sP,
    emissive: SP,
    ambient: GP,
    fogColour: lP,
    fogAlpha: wP,
    normal: IP,
    glow: gP
  } = AP, jP = [`${aR.j}.rgb`, `${aR.j}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", aR.i], vP = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function yP(PP, JP) {
    return null === gP ? PP : `mix(${PP}, ${JP}, ${gP})`
  }
  const zP = (JP ? jP.map(((PP, JP) => yP(PP, vP[JP]))) : vP).join(", "),
    pP = RP ? yP(fP, "0.0") : "0.0";
  return `\tvar ${Pf} = BloxdLightIn(vec3f(0.0), ${pP}, ${sP}, ${yP(SP,"vec3f(1.0)")}, ${GP}, ${zP}, ${lP}, ${wP}, fragmentInputs.vPositionW, ${IP}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${Pf}.litColour = bloxdLitColour(bloxdSpSurface, ${Pf});\n`
}

function Rf(PP) {
  return PP.light ? `\n\t{\n\t\tlet bloxdSpLight = ${PP.light}(bloxdSpSurface, ${Pf});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const Af = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  ff = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  sf = "\treturn color;\n}",
  Sf = {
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
const Gf = Object.freeze({});

function lf(PP) {
  var JP;
  return !(null === (JP = (0, NJ.i)(PP)) || void 0 === JP || !JP.sceneDepth)
}

function wf(PP) {
  const JP = (0, NJ.i)(PP);
  return !!JP && VA(JP.hooks, JP.strict, JP.program)
}

function If(PP) {
  return PP.animated && gf(PP).texel
}

function gf(PP) {
  return (0, NJ.e)(PP.packVariant, PP.liquid ? "liquid" : "terrain")
}

function jf(PP, JP, RP, AP) {
  return cA(PP, JP, RP, AP, "terrain")
}

function vf(PP, JP, RP) {
  let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const sP = gf(PP),
    {
      hooks: SP
    } = sP,
    GP = kA(sP, AP),
    lP = "edge" === fP ? "maskEdge" : "plain" === fP ? "mask" : "trace",
    wP = EA(SP, Sf);
  wP && (JP = jf(JP, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${wP}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const IP = "atlas" === PP.texture ? {
      count: PP.atlasCount,
      layers: PP.atlasLayers,
      width: PP.PRP,
      sampler: "atlasSampler",
      frame: PP.animated ? RP : null,
      ownLayer: If(PP) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    gP = `${LR(sP.sky,"fragmentInputs.position.xy")}${sP.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${dA(sP,GP,Sf.normal,Sf.flags,lP)}${uA(SP,sP.strict,sP.program,IP,Sf)}`;
  gP && (JP = jf(JP, Af, `${Af.slice(0,-1)}${gP}`, "surface"));
  const jP = Rf(SP);
  jP && (JP = jf(JP, ff, `${Jf(SP,PP.lighting,PP.dirLightCount>0,Sf)}${ff}`, "light input"), JP = jf(JP, sf, `${jP.slice(1)}${sf}`, "light"));
  const vP = `${sP.sceneDepth?`@group(${oJ.e}) @binding(${oJ.q}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${NA};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${eA(sP,GP,lP)}${ZR(sP.sky,!0,sP.stars)}${tA(IP,sP.code)}`;
  return `${(0,oJ.F)()}${vP}${XA}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${sP.code}${JP}`
}
const yf = DP.d.WGSL;

function zf(PP) {
  return void 0 !== PP.packVariant
}
const pf = {
    UIP: 0,
    tIP: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  xf = pf.aoLevels + 4,
  Lf = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  Hf = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  Zf = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  nf = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  Df = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  Tf = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  hf = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  af = 0,
  Yf = 3,
  Wf = 4,
  mf = 5,
  Of = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${YR.b}, ${YR.b}, corner == 0u || corner == 3u);\n\tlet dv = select(-${YR.b}, ${YR.b}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  rf = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((PP=>iR.b>>PP&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const Xf = {
  cg: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: PP => `animDataPerTex[${PP}]`
};

function of(PP, JP) {
  let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xf;
  return `\n\tlet atlasIdxIn = ${PP};\n\tlet animTick = ${RP.cg};\n\tlet animTickStride = ${RP.stride};\n\tlet numAnimTextures = ${RP.count};\n\t${(0,TP.g)(DP.d.WGSL,RP.perTexture)}\n\t${JP}animLayer;\n`
}

function Nf(PP) {
  const JP = (JP, RP) => {
    const AP = JP > 0 ? `fragmentInputs.texAtlasIndex - ${PP.atlasLayers.toFixed(1)} * ${JP.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${RP?"textureSampleLevel":"textureSample"}(textureAtlas${JP}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${AP}))${RP?", atlasLod":""})`
  };
  if (1 === PP.atlasCount) return `baseColor = ${JP(0,!1)};`;
  let RP = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,aR.$)(PP.PRP)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let AP = 0; AP < PP.atlasCount; AP++) {
    const fP = PP.atlasLayers * (AP + 1) - .5;
    RP += `${AP>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,aR.$)(fP)}) {\n\t\tbaseColor = ${JP(AP,!0)};\n\t}`
  }
  return RP
}

function Ff(PP) {
  return `terrain-${PP.texture}${"atlas"===PP.texture?PP.atlasCount:""}${PP.animated?"-anim":""}${PP.alphaTest?"-test":""}${PP.lighting?"-lit":""}-dir${PP.dirLightCount}${PP.packed?"-packed":""}${zf(PP)?`-sp${PP.packVariant}`:""}${PP.liquid?"-liquid":""}${PP.resting?"-rest":""}`
}

function kf(PP) {
  let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const AP = function(PP) {
    let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const RP = "none" !== PP.texture,
      AP = "atlas" === PP.texture,
      fP = PP.dirLightCount > 0,
      sP = zf(PP);
    if (PP.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${PP.dirLightCount}`);
    let SP = 1,
      GP = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (AP) {
      PP.animated && (GP += `@group(2) @binding(${SP++}) var<storage, read> animDataPerTex: array<f32>;\n`), GP += `@group(2) @binding(${SP++}) var atlasSampler: sampler;\n`;
      for (let JP = 0; JP < PP.atlasCount; JP++) GP += `@group(2) @binding(${SP++}) var textureAtlas${JP}: texture_2d_array<f32>;\n`
    } else "single" === PP.texture && (GP += `@group(2) @binding(${SP++}) var diffuseSamplerSampler: sampler;\n`, GP += `@group(2) @binding(${SP++}) var diffuseSampler: texture_2d<f32>;\n`);
    const lP = function(PP) {
        const JP = hf,
          RP = "none" !== PP.texture,
          AP = "atlas" === PP.texture,
          fP = zf(PP),
          sP = PP.dirLightCount > 0;
        return PP.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${RP?"uv: vec2f,":""}\n\t${AP?"texAtlasIndices: f32,":""}\n\t${PP.lighting?"aPackedLightLevels: f32,":""}\n\t${fP?"blockFlagWords: vec2u,":""}\n}\n${Of}\n${rf}\n${"single"===PP.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${RP?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===PP.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${AP?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${PP.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${fP?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${sP?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${JP.position}) position: vec3f,\n\t@location(${JP.normal}) normal: vec4f,\n\t@location(${JP.color}) color: vec4f,\n\t${RP?`@location(${JP.uv}) uv: vec2f,`:""}\n\t${PP.lighting?`@location(${JP.packedLight}) aPackedLightLevels: f32,`:""}\n\t${fP?`@location(${JP.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: sP ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(PP),
      wP = `\n${nf}\n${Hf}\n${Zf}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${GP}\n${pJ}\n${lP.declarations}\nstruct Varyings {\n\t${"none"===JP?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${PP.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${fP?"@location(5) vTerrainLambert: f32,":""}\n\t${RP?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${AP?"@location(7) texAtlasIndex: f32,":""}\n\t${PP.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${sP?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${sP&&AP?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${PP.resting?"":(0,aR.s)(yf)}\n${Tf}\n\n@vertex\nfn mainVertex(${lP.parameter}) -> Varyings {\n\t${lP.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${sP?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${OJ.b.placed}u;`:""}\n\t${sP&&AP?function(PP){return MA("vertexInputs.texAtlasIndices",If(PP)).trim()}(PP):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${PP.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${RP?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${AP?function(PP){return PP?of("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(PP.animated):""}\n\t${"single"===PP.texture&&PP.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,aR.Q)(yf)}\n\t${(0,aR.G)(yf,PP.dirLightCount)}\n\t${fP?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${PP.resting?"":Df}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${AP?Nf(PP):""}\n\t${"single"===PP.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${RP?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${PP.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${fP?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${zJ}));\n\t${zf(PP)?(0,aR.Y)(DP.d.WGSL):(0,aR.L)(yf)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      IP = new Set;
    PP.lighting && IP.add("BLOXD_LIGHTING");
    fP && IP.add("BLOXD_TERRAIN_DIRECTIONAL");
    return DR(wP, new Map([...IP].map((PP => [PP, !0]))))
  }(PP, RP);
  if (!zf(PP)) return AP;
  const fP = vf(PP, AP, of, JP, RP);
  return "none" === RP ? fP : `${fP}${function(PP){const JP="none"!==PP.texture&&PP.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${PP.resting?"":Df}\n\t${PP.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${JP&&"atlas"===PP.texture?Nf(PP):""}\n\t${JP&&"single"===PP.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${JP?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${OJ.b.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(PP)}`
}
const qf = [{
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
  ef = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  df = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function Kf(PP, JP) {
  return `#if defined(${PP}) && ${PP}DIRECTUV == 0\nvarying v${JP}UV: vec2f;\n#endif`
}

function Bf(PP, JP, RP) {
  return `#if defined(${PP}) && ${PP}DIRECTUV == 0\nif (uniforms.v${JP}Infos.x==0.)\n{vertexOutputs.v${JP}UV= (uniforms.${RP}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${JP}UV= (uniforms.${RP}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function Qf(PP, JP, RP) {
  return `#ifdef ${PP}\n#if ${PP}DIRECTUV == 1\n#define v${JP}UV vMainUV1\n#elif ${PP}DIRECTUV == 2\n#define v${JP}UV vMainUV2\n#else\nvarying v${JP}UV: vec2f;\n#endif\nvar ${RP}SamplerSampler: sampler;\nvar ${RP}Sampler: texture_2d<f32>;\n#endif`
}
const Cf = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  Mf = 256,
  Uf = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  tf = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  bf = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  Vf = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  Ef = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  uf = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  Ps = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  Rs = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${tf}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${Kf("OPACITY","Opacity")}\n${Kf("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${Ps}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${bf}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${Bf("OPACITY","Opacity","opacity")}\n${Bf("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${Vf}\n#define CUSTOM_VERTEX_MAIN_END\n${Ef}\n}\n`;
const As = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${Qf("OPACITY","Opacity","opacity")}\n${Qf("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${Ps}\n${uf}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((PP,JP)=>function(PP){const JP=`
frame.lights[LITE_LIGHT$ {
    PP
  }
  _SLOT] `;return`
#ifdef LIGHT$ {
  PP
}\
nvar diffuse$ {
  PP
}: vec4f = $ {
  JP
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  PP
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  JP
}.vLightData, diffuse$ {
  PP
}.rgb, $ {
  JP
}.vLightSpecular.rgb, diffuse$ {
  PP
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(JP))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, fs = /^([gimus]+)!/, ss = new Set;

function Ss(PP) {
  ss.has(PP) || (ss.add(PP), console.warn(`Lite: no place for plugin code at ${PP} in the standard shader: it is left out`))
}

function Gs(PP, JP) {
  let RP = PP;
  const AP = new Map;
  for (const [sP, SP] of JP) {
    var fP;
    AP.set(sP, `${null!==(fP=AP.get(sP))&&void 0!==fP?fP:""}${SP}\n`)
  }
  for (const [sP, SP] of AP) {
    if (!sP.startsWith("!")) {
      const PP = `#define ${sP}`;
      if (!RP.includes(PP)) {
        Ss(sP);
        continue
      }
      RP = RP.replace(PP, (() => `\n${SP}\n${PP}`));
      continue
    }
    let PP = sP.substring(1),
      JP = "g";
    if (PP.startsWith("!")) JP = "", PP = PP.substring(1);
    else {
      const RP = fs.exec(PP);
      RP && (JP = RP[1], PP = PP.substring(JP.length + 1))
    }
    const AP = new RegExp(PP, JP.includes("g") ? JP : `${JP}g`);
    let fP = AP.exec(RP);
    for (fP || Ss(sP); fP;) {
      const PP = fP,
        JP = SP.replace(/\$(\d+)/g, ((JP, RP) => Number(RP) < PP.length ? PP[Number(RP)] : ""));
      RP = RP.substring(0, PP.index) + JP + RP.substring(PP.index + PP[0].length), AP.lastIndex = PP.index + JP.length, fP = AP.exec(RP)
    }
  }
  return RP
}
const ls = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  ws = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  Is = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function gs(PP) {
  const JP = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let RP = PP.replace(ls, ((PP, RP, AP, fP, sP, SP) => ("attribute" === RP ? JP.attributes.push({
    name: sP,
    type: SP
  }) : void 0 === RP ? JP.varyings.push({
    name: sP,
    type: SP,
    interpolation: ys(SP, AP, fP)
  }) : JP.uniforms.push({
    name: sP,
    type: vs(SP)
  }), "")));
  return RP = RP.replace(ws, ((PP, RP) => (JP.samplers.add(RP), ""))), RP = RP.replace(Is, ((PP, RP, AP) => (JP.textures.push({
    name: RP,
    type: AP
  }), ""))), JP.body = RP, JP
}

function vs(PP) {
  const JP = PP.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    RP = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(JP);
  if (!RP) throw new Error(`Lite: unsupported uniform type ${PP}`);
  return RP
}

function ys(PP, JP, RP) {
  return void 0 === JP && void 0 === RP ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(PP.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === JP ? "@interpolate(flat) " : `@interpolate(${null!==JP&&void 0!==JP?JP:"perspective"}, ${null!==RP&&void 0!==RP?RP:"center"}) `
}

function zs(PP) {
  return Hs({
    defines: PP.defines,
    vertex: Gs(Rs, PP.vertexCode),
    fragment: Gs(As, PP.fragmentCode),
    members: [...qf, ...PP.defines.has("OPACITY") ? ef : [], ...PP.defines.has("EMISSIVE") ? df : [], ...PP.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function ps(PP) {
  const JP = PP.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (JP === PP) throw new Error("Lite: fragment main has no return");
  return JP
}
const xs = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${tf}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${bf}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${Vf}\n${Ef}\n}\n`,
  Ls = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${uf}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function Hs(PP) {
  const JP = PP.defines,
    RP = gs(DR(PP.vertex, JP)),
    AP = gs(DR(PP.fragment, JP)),
    fP = new Map;
  for (const HP of [...RP.varyings, ...AP.varyings]) fP.has(HP.name) || fP.set(HP.name, HP);
  const sP = [...fP.values()].map(((PP, JP) => `\t@location(${JP}) ${PP.interpolation}${PP.name}: ${PP.type},`)),
    SP = [...PP.members];
  for (const HP of [...RP.uniforms, ...AP.uniforms]) SP.some((PP => PP.name === HP.name)) || SP.push(HP);
  const GP = AR(PP.structName, SP),
    lP = [],
    wP = [];
  let IP = 1;
  const gP = new Set;
  for (const HP of [...RP.textures, ...AP.textures]) {
    if (gP.has(HP.name)) continue;
    gP.add(HP.name);
    const PP = `${HP.name}Sampler`,
      JP = IP++,
      RP = IP++,
      AP = HP.type.startsWith("texture_2d_array") ? "2d-array" : HP.type.startsWith("texture_cube") ? "cube" : "2d";
    lP.push({
      name: HP.name,
      binding: JP,
      samplerBinding: RP,
      dimension: AP
    }), wP.push(`@group(2) @binding(${JP}) var ${HP.name}: ${HP.type};`), wP.push(`@group(2) @binding(${RP}) var ${PP}: sampler;`)
  }
  for (const HP of [...RP.samplers, ...AP.samplers])
    if (!gP.has(HP.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${HP} has no texture`);
  const jP = [nf, Uf, GP.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${PP.structName};`, ...wP].join("\n"),
    vP = RP.attributes,
    yP = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...RP.attributes.map(((PP, JP) => `\t@location(${JP}) ${PP.name}: ${PP.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    zP = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...sP, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    pP = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...AP.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...sP, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", pJ, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${zJ}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    xP = PP => {
      for (const JP of GP.stridedArrays) PP = PP.replace(new RegExp(`\\b${JP}\\s*\\[(.*?)\\]`, "g"), `${JP}[$1].el`);
      return PP
    };
  return {
    vertex: `${jP}\n${yP}\n${zP}\n${xP(RP.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${jP}\n${pP}\n${ps((LP=xP(AP.body),LP.includes("fragmentInputs.position")?LP.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):LP))}`,
    attributes: vP,
    material: GP,
    textures: lP
  };
  var LP
}
const Zs = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  ns = PP => ({
    name: PP,
    type: "vec3"
  }),
  Ds = PP => ({
    name: PP,
    type: "float"
  }),
  Ts = [ns("viewFrom"), Ds("exposureScale"), ns("zenithOffset"), Ds("fogOn"), ns("up"), Ds("ditherOn"), ns("sun"), Ds("turbidity"), ns("tint"), Ds("rayleigh"), ns("sunDir"), Ds("mieStrength"), ns("inScatterR"), Ds("mieFocus"), ns("inScatterM"), Ds("sunE"), ns("extinctionBeta"), Ds("sunsetMix"), Ds("mieScale"), Ds("mieBase"), Ds("mieSlope"), Ds("sunDiscE"), Ds("exposure")],
  hs = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  as = AR("EarthSkyUniforms", [...Ts, Ds("stars")]),
  Ys = AR("EarthSkyUniforms", [...Ts, ...fR]),
  is = "starsCovered",
  Ws = "EARTH_SKY_GATE_OPEN",
  ms = AR("EarthSkyUniforms", [...Ts, Ds(is), ...fR]),
  Os = "cone",
  rs = {
    name: Os,
    type: "vec4",
    arraySize: 2
  },
  Xs = AR("EarthSkyUniforms", [...Ts, Ds(is), ...fR, rs]),
  os = AR("EarthSkyUniforms", [...Ts, Ds("stars"), rs]),
  [Ns, cs, Fs, ks] = ["input.position.x", "input.position.y", `sky.${Os}[0]`, `sky.${Os}[1]`],
  qs = `dot(${ks}.yzw, vec3f(${Ns}, ${cs}, 1.0))`,
  es = `${qs} * abs(${qs}) > ${Ns} * (${Fs}.x * ${Ns} + ${Fs}.y * ${cs} + ${Fs}.w) + ${cs} * (${Fs}.z * ${cs} + ${ks}.x) + 1.0`;

function ds(PP) {
  return `${nf}\n${Uf}\n${PP.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const Ks = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${Zs.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  Bs = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  Qs = Object.entries(dJ).map((PP => {
    let [JP, RP] = PP;
    return `const TONE_${JP}: f32 = ${RP};`
  })).join(" "),
  Cs = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  Ms = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  Us = `@group(2) @binding(${Ms.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${Ms.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function ts(PP, JP) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${QJ};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${PP};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${JP};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function bs() {
  const [PP, JP] = VJ;
  return `${as.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${Bs}\n${Qs}\n${Cs}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${ts("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${PP-1}.0, ${JP-1}.0))) * ${KJ}, 1.0);\n}\n`
}
const Vs = `@group(2) @binding(${hs.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${hs.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  Es = `override ${Ws}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function us(PP, JP) {
  let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${pJ}\n${JP?Vs:""}${Bs}\n${Us}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${Qs}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${Cs}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${ts("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${KJ};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${PR("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${PP}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===JP?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${zJ}) { colour.a = ${RP}; }\n\treturn colour;\n}\n`
}

function PS(PP) {
  return `earthSky-sp${PP}`
}

function JS(PP) {
  let {
    stars: JP = !0,
    cover: RP = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === PP) {
    const PP = ds(as),
      RP = uJ("sky", bJ("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      AP = [Ms, hs];
    return {
      vertex: PP + Ks,
      fragment: PP + us(RP, JP ? "add" : "read"),
      attributes: [],
      material: as,
      textures: AP
    }
  }
  const AP = (0, NJ.e)(PP, "sky"),
    fP = RP ? Xs : AP.stars ? ms : Ys,
    sP = ds(fP),
    SP = zR("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    GP = `\tlet skyColour = ${AP.hooks.light}(${SP}).colour;\n`,
    {
      scattering: lP,
      defaultLight: wP
    } = {
      scattering: tJ(vR),
      defaultLight: pR("sky", vR, !0)
    },
    IP = AP.stars ? Es : "",
    gP = `${Ws} && sky.${is} != 0.0`,
    jP = RP ? `(${gP}) || ${es}` : gP,
    vP = AP.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${jP})` : "1.0";
  return {
    vertex: sP + Ks,
    fragment: `${(0,oJ.F)()}${lP}${wP}${IP}${AP.code}${sP}${us(GP,null,vP)}`,
    attributes: [],
    material: fP,
    textures: [Ms]
  }
}

function RS() {
  let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const JP = PP ? os : as,
    RP = ds(JP);
  return {
    vertex: RP + Ks,
    fragment: RP + `${Vs}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${PP?`select(1.0, 0.0, ${es})`:"1.0"});\n}\n`,
    attributes: [],
    material: JP,
    textures: [hs]
  }
}
const AS = {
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
class fS {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(PP, JP, RP, AP, fP) {
    RP !== this.pipeline && (PP.setPipeline(RP), this.pipeline = RP), PP.setBindGroup(1, AP, [fP]);
    const sP = JP.material.bindGroup;
    sP !== this.materialGroup && (PP.setBindGroup(2, sP), this.materialGroup = sP);
    const SP = JP.program.packGroup;
    SP && SP !== this.packGroup && (PP.setBindGroup(oJ.e, SP), this.packGroup = SP);
    const {
      vertexBuffers: GP,
      vertexOffsets: lP
    } = this;
    for (let wP = 0; wP < JP.vertexBuffers.length; wP++) GP[wP] === JP.vertexBuffers[wP] && lP[wP] === JP.vertexOffsets[wP] || (PP.setVertexBuffer(wP, JP.vertexBuffers[wP], JP.vertexOffsets[wP]), GP[wP] = JP.vertexBuffers[wP], lP[wP] = JP.vertexOffsets[wP]);
    JP.indexBuffer && JP.indexBuffer !== this.indexBuffer && (PP.setIndexBuffer(JP.indexBuffer, JP.indexFormat), this.indexBuffer = JP.indexBuffer)
  }
}
class sS {
  constructor(PP, JP, RP, AP) {
    this.modelMeshes = PP, this.QRP = JP, this.maker = RP, this.warnOnce = AP, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (PP, JP) => {
      (JP < -1 || JP > 1) && this.warnOnce(`group:${JP}`, `rendering group ${JP} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(PP) {
    this.collectGroup(PP, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(PP, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(PP, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.QRP.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(SS), this.transparentDraws.sort(GS)
  }
  collectGroup(PP, JP, RP, AP, fP) {
    const sP = this.modelMeshes.group(JP),
      SP = this.QRP.group(JP),
      GP = 0 === JP ? null === SP || void 0 === SP ? void 0 : SP.opaque : void 0;
    this.collectList(PP, null === sP || void 0 === sP ? void 0 : sP.opaque, GP || null === SP || void 0 === SP ? void 0 : SP.opaque, JP, !1, RP, fP), GP && (this.QRP.drawn += this.maker.bundleDraws(PP, GP, JP)), this.collectList(PP, null === sP || void 0 === sP ? void 0 : sP.alphaTest, void 0, JP, !1, RP, fP), this.collectList(PP, null === sP || void 0 === sP ? void 0 : sP.transparent, null === SP || void 0 === SP ? void 0 : SP.transparent, JP, !0, AP, fP)
  }
  collectList(PP, JP, RP, AP, fP, sP, SP) {
    var GP;
    const lP = sP.length;
    JP && this.maker.pushDraws(PP, JP.units, JP.units.length, AP, fP, sP, JP.rows), RP && (this.QRP.drawn += this.maker.pushDraws(PP, RP, RP.length, AP, fP, sP));
    const wP = fP ? null === (GP = this.modelMeshes.group(AP)) || void 0 === GP ? void 0 : GP.text : void 0;
    wP && this.maker.pushDraws(PP, wP.units, wP.units.length, AP, !0, sP, wP.rows), SP && lS(sP, lP)
  }
}

function SS(PP, JP) {
  return PP.program.id - JP.program.id || PP.material.owner.uniqueId - JP.material.owner.uniqueId
}

function GS(PP, JP) {
  return PP.material.owner.uniqueId - JP.material.owner.uniqueId
}

function lS(PP, JP) {
  for (let RP = JP + 1; RP < PP.length; RP++) {
    const AP = PP[RP];
    let fP = RP - 1;
    for (; fP >= JP && GS(PP[fP], AP) > 0; fP--) PP[fP + 1] = PP[fP];
    PP[fP + 1] = AP
  }
}
const wS = {};

function IS(PP) {
  return PP.hasThinInstances ? "thin" : PP.EIP || PP._userInstancedBuffersStorage ? "instanced" : "none"
}

function gS(PP, JP, RP) {
  return PP ? (RP._needUVs = !0, PP.optimizeUVAllocation && (0, iP.A)(PP.matrix) ? (RP[`${JP}DIRECTUV`] = PP.uvSet + 1, RP[`MAINUV${PP.uvSet+1}`] = !0) : RP[`${JP}DIRECTUV`] = 0, !0) : (RP[`${JP}DIRECTUV`] = 0, !1)
}

function jS(PP) {
  const JP = new Map;
  for (const RP in PP) {
    if (95 === RP.charCodeAt(0)) continue;
    const AP = PP[RP],
      fP = typeof AP;
    "number" === fP || "string" === fP ? JP.set(RP, String(AP)) : AP && "function" !== fP && JP.set(RP, !0)
  }
  return JP
}

function vS(PP) {
  let JP = "";
  for (const [RP, AP] of PP) JP += !0 === AP ? `${RP};` : `${RP}=${AP};`;
  return JP
}

function yS(PP) {
  const JP = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: RP
    }
    of PP.features)
    for (const PP in RP) JP[PP] = RP[PP];
  return JP
}

function zS(PP) {
  const JP = PP.parts.geometry;
  return null !== JP && void 0 !== JP && JP.live ? JP : null
}

function pS(PP) {
  var JP;
  return null !== (JP = zS(PP)) && void 0 !== JP ? JP : wS
}
class xS {
  constructor(PP, JP, RP) {
    let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = PP, this.warnOnce = JP, this.programWithModel = RP, this.packFailed = AP, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(PP, JP, RP, AP, fP) {
    const sP = JP.owner;
    let SP = this.drawStates.get(JP);
    if (!SP) {
      const PP = JP.parts.materials[JP.range];
      if (!PP) return this.warnOnce("model", `${RP.name} on ${sP.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      SP = {
        defines: yS(PP),
        model: PP,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: fP,
        groupId: AP,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(JP, SP)
    }
    if (this.programCurrent(SP, JP, fP, AP)) return SP.program;
    const {
      model: GP
    } = SP, lP = pS(JP), wP = this.instanceLayout(sP, fP), IP = this.definesBits(sP);
    if (!this.prepareModelDefines(PP, sP, GP, SP.defines, AP, fP)) return null;
    SP.instancing = fP, SP.groupId = AP, SP.modelVersion = GP.version, SP.geometry = lP, SP.instanceLayout = wP, SP.definesBits = IP;
    const gP = vS(jS(SP.defines));
    return gP === SP.definesKey && SP.packVariant === this.modelPackVariant && SP.program && !this.packFailed(SP.program) || (SP.definesKey = gP, SP.packVariant = this.modelPackVariant, SP.program = this.programWithModel(GP, SP.defines, gP)), SP.program
  }
  programCurrent(PP, JP, RP, AP) {
    return null !== PP.program && !this.packFailed(PP.program) && PP.instancing === RP && PP.groupId === AP && this.definesHold(PP, JP, RP)
  }
  definesHold(PP, JP, RP) {
    return PP.modelVersion === PP.model.version && PP.geometry === pS(JP) && PP.instanceLayout === this.instanceLayout(JP.owner, RP) && PP.definesBits === this.definesBits(JP.owner) && PP.packVariant === this.modelPackVariant
  }
  modelPackKind(PP) {
    var JP;
    return 0 === this.modelPackVariant ? null : null !== (JP = (0, aP.z)(PP, hP.g.name)) && void 0 !== JP && JP.active ? "placed" : PP.item ? "item" : PP.lifeform ? "lifeform" : PP.box ? "box" : null
  }
  instanceLayout(PP, JP) {
    var RP, AP, fP;
    return "thin" === JP ? null !== (fP = this.resources.TRP.get(PP)) && void 0 !== fP ? fP : null : "instanced" === JP && null !== (RP = null === (AP = PP._userInstancedBuffersStorage) || void 0 === AP ? void 0 : AP.interleavedKinds) && void 0 !== RP ? RP : null
  }
  definesBits(PP) {
    const JP = this.view;
    return (PP.visibility < 1 ? 1 : 0) | (PP.hasVertexAlpha ? 2 : 0) | (PP.applyFog ? 4 : 0) | (PP.useVertexColors ? 8 : 0) | (PP.nonUniformScaling ? 16 : 0) | (JP.fogEnabled && 0 !== JP.fogMode ? 32 : 0) | (JP.lightsEnabled ? 64 : 0) | JP.lightCount << 7
  }
  prepareLightDefines(PP, JP, RP) {
    let AP = 0;
    if (this.view.lightsEnabled && !JP) {
      const JP = Math.min(RP, 4);
      for (; AP < this.view.lightCount && (PP[`LIGHT${AP}`] = !0, PP[`LITE_LIGHT${AP}_SLOT`] = AP, AP++, PP._needNormals = !0, AP !== JP););
    }
    for (let fP = AP; fP < 4; fP++) PP[`LIGHT${fP}`] = !1, PP[`LITE_LIGHT${fP}_SLOT`] = void 0
  }
  prepareModelDefines(PP, JP, RP, AP, fP, sP) {
    const {
      features: SP
    } = RP;
    AP._needNormals = !1, AP._needUVs = !1;
    const GP = this.view;
    this.prepareLightDefines(AP, RP.disableLighting, RP.maxSimultaneousLights), AP.MAINUV1 = !1, AP.MAINUV2 = !1;
    const lP = RP.diffuseTexture;
    lP ? (AP._needUVs = !0, AP.DIFFUSE = !0, lP.optimizeUVAllocation && (0, iP.A)(lP.matrix) ? (AP.DIFFUSEDIRECTUV = lP.uvSet + 1, AP[`MAINUV${lP.uvSet+1}`] = !0) : AP.DIFFUSEDIRECTUV = 0, lP.uvSet > 1 && this.warnOnce(`uvset:${RP.name}`, `${RP.name} samples UV set ${lP.uvSet+1}, which is not supported`)) : (AP.DIFFUSE = !1, AP.DIFFUSEDIRECTUV = 0);
    const wP = RP.opacityTexture,
      IP = RP.emissiveTexture;
    AP.OPACITY = gS(wP, "OPACITY", AP), AP.OPACITYRGB = null !== wP && wP.getAlphaFromRGB, AP.EMISSIVE = gS(IP, "EMISSIVE", AP), (wP && wP.uvSet > 1 || IP && IP.uvSet > 1) && this.warnOnce(`uvset:${RP.name}`, `${RP.name} samples a UV set past 2, which is not supported`);
    const gP = RP.reflectionTexture,
      jP = null !== gP;
    if (jP) {
      if (!this.resources.boundTexture(gP)) return !1;
      AP._needNormals = !0
    }
    AP.REFLECTION = jP, AP.REFLECTIONMAP_3D = jP, AP.REFLECTIONMAP_SKYBOX = jP, AP.REFLECTIONMAP_OPPOSITEZ = jP && (PP.useRightHandedSystem ? !gP.invertZ : gP.invertZ), AP.ROUGHNESS = jP && RP.roughness > 0, AP.REFLECTIONOVERALPHA = jP && RP.useReflectionOverAlpha, AP.LITE_REFLECTION_LUMINANCE = jP && "cube" === gP.source.kind && gP.source.luminance, (JP.skeleton || JP.morphTargetManager) && this.warnOnce(`skin:${JP.name}`, `${JP.name} has bones or morph targets, which are not supported`), AP.FOG = RP.fogEnabled && JP.applyFog && GP.fogEnabled && 0 !== GP.fogMode, AP.NONUNIFORMSCALING = JP.nonUniformScaling;
    const {
      visibility: vP,
      hasVertexAlpha: yP
    } = JP;
    AP.ALPHATEST = (0, aP.Y)(RP, vP, yP), AP.ALPHAFROMDIFFUSE = (0, aP.nb)(RP), AP.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== RP.transparencyMode, AP.ALPHABLEND = null === RP.transparencyMode || (0, aP.X)(RP, vP, yP), AP.PREMULTIPLYALPHA = 7 === RP.alphaMode || 8 === RP.alphaMode, AP.EMISSIVEASILLUMINATION = RP.useEmissiveAsIllumination, AP.LINKEMISSIVEWITHDIFFUSE = RP.linkEmissiveWithDiffuse, AP.TWOSIDEDLIGHTING = !RP.backFaceCulling && RP.twoSidedLighting, AP.INSTANCES = "none" !== sP, AP.THIN_INSTANCES = "thin" === sP, AP.LITE_FRONT_LAYER = fP >= 1;
    for (const {
        feature: TP,
        state: hP,
        active: aP
      }
      of SP) {
      var zP, pP;
      if (aP) null === (zP = (pP = (0, XJ.g)(TP)).prepareDefinesBeforeAttributes) || void 0 === zP || zP.call(pP, hP, AP, PP, JP)
    }
    this.modelPackKind(RP) && (AP._needNormals = !0), AP.NORMAL = AP._needNormals && JP.isVerticesDataPresent("normal"), AP.UV1 = AP._needUVs && JP.isVerticesDataPresent("uv"), AP.UV2 = AP._needUVs && JP.isVerticesDataPresent("uv2");
    const xP = JP.useVertexColors && JP.isVerticesDataPresent("color");
    AP.VERTEXCOLOR = xP, AP.VERTEXALPHA = JP.hasVertexAlpha && xP, AP.INSTANCESCOLOR = "none" !== sP && JP.isVerticesDataPresent("instanceColor");
    for (const {
        feature: TP,
        state: hP,
        active: aP
      }
      of SP) {
      var LP, HP;
      if (aP) null === (LP = (HP = (0, XJ.g)(TP)).prepareDefines) || void 0 === LP || LP.call(HP, hP, AP, PP, JP, RP)
    }
    const ZP = PP.Ky();
    for (const {
        feature: TP,
        state: hP,
        active: aP
      }
      of SP) {
      var nP, DP;
      if (aP && !1 === (null === (nP = (DP = (0, XJ.g)(TP)).isReadyForSubMesh) || void 0 === nP ? void 0 : nP.call(DP, hP, AP, PP, ZP))) return !1
    }
    return !0
  }
}

function LS(PP, JP, RP) {
  return PP.codeVersion !== JP.version && function(PP, JP) {
    const RP = [],
      AP = [];
    for (const {
        feature: jP,
        state: vP,
        active: yP
      }
      of JP.features) {
      var fP, sP, SP, GP;
      if (yP) HS(null === (fP = (sP = (0, XJ.g)(jP)).getCustomCode) || void 0 === fP ? void 0 : fP.call(sP, vP, "vertex", DP.d.WGSL), RP), HS(null === (SP = (GP = (0, XJ.g)(jP)).getCustomCode) || void 0 === SP ? void 0 : SP.call(GP, vP, "fragment", DP.d.WGSL), AP)
    }
    const lP = [];
    for (const {
        feature: jP,
        state: vP
      }
      of JP.features) {
      var wP, IP;
      const PP = null === (wP = (IP = (0, XJ.g)(jP)).getUniforms) || void 0 === wP ? void 0 : wP.call(IP, vP, DP.d.WGSL);
      for (const JP of null !== (gP = null === PP || void 0 === PP ? void 0 : PP.ubo) && void 0 !== gP ? gP : []) {
        var gP;
        JP.size && JP.type && lP.push({
          name: JP.name,
          type: JP.type,
          arraySize: JP.arraySize
        })
      }
    }
    PP.vertexCode = RP, PP.fragmentCode = AP, PP.pluginUniforms = lP, PP.codeKey = JSON.stringify([RP, AP, lP]), PP.codeVersion = JP.version
  }(PP, JP), `${RP}#${PP.codeKey}`
}

function HS(PP, JP) {
  if (PP)
    for (const RP in PP) PP[RP] && JP.push([RP, PP[RP]])
}
const ZS = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class nS {
  constructor(PP) {
    this.warnOnce = PP, this.states = new Map
  }
  renderState(PP, JP, RP, AP) {
    var fP;
    let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      SP = null !== (fP = PP.sideOrientation) && void 0 !== fP ? fP : JP.sideOrientation;
    JP._getWorldMatrixDeterminant() < 0 && (SP = 0 === SP ? 1 : 0);
    const GP = "triangle-list" === sP,
      lP = RP ? PP.alphaMode : 0,
      wP = (!RP || (0 === lP || PP.forceDepthWrite)) && !PP.disableDepthWrite,
      IP = GP && PP.backFaceCulling ? PP.cullBackFaces ? "back" : "front" : "none",
      gP = GP && 0 !== SP ? "ccw" : "cw",
      jP = PP.depthFunction,
      vP = GP ? PP.zOffset : 0,
      yP = GP ? PP.zOffsetUnits : 0,
      zP = !PP.disableColorWrite;
    return AP && AP.alphaMode === lP && AP.depthWrite === wP && AP.depthFunction === jP && AP.cullMode === IP && AP.frontFace === gP && AP.zOffset === vP && AP.zOffsetUnits === yP && AP.colourWrite === zP && AP.topology === sP ? AP : this.stateFor(lP, wP, jP, IP, gP, vP, yP, zP, sP)
  }
  stateFor(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
    const wP = `${PP}|${JP}|${RP}|${AP}|${fP}|${sP}|${SP}|${GP}|${lP}`;
    let IP = this.states.get(wP);
    if (!IP) {
      var gP;
      const jP = PP ? sJ(PP) : null;
      PP && !jP && this.warnOnce(`alpha:${PP}`, `alpha mode ${PP} is not supported`), IP = {
        key: wP,
        alphaMode: PP,
        depthFunction: RP,
        zOffset: sP,
        zOffsetUnits: SP,
        topology: lP,
        blend: jP,
        depthWrite: JP,
        depthCompare: RP && null !== (gP = ZS.get(RP)) && void 0 !== gP ? gP : null,
        cullMode: AP,
        frontFace: fP,
        depthBias: -SP,
        depthBiasSlopeScale: -sP,
        colourWrite: GP
      }, this.states.set(wP, IP)
    }
    return IP
  }
}
var DS = RP(41250);

function TS(PP) {
  if (!PP.frozen) return -1;
  let JP = PP.version;
  for (const {
      feature: RP,
      state: AP,
      active: fP
    }
    of PP.features) {
    if (!fP || !RP.bind) continue;
    const PP = (0, XJ.g)(RP).uniformsVersion;
    if (!PP) return -1;
    JP += PP(AP)
  }
  return JP
}
class hS {
  constructor(PP, JP, RP) {
    this.slots = PP, this.data = JP, this.textures = RP, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(PP, JP) {
    this.write4(PP, JP, 0, 0, 0, 1)
  }
  updateFloat2(PP, JP, RP) {
    this.write4(PP, JP, RP, 0, 0, 2)
  }
  updateFloat3(PP, JP, RP, AP) {
    this.write4(PP, JP, RP, AP, 0, 3)
  }
  updateFloat4(PP, JP, RP, AP, fP) {
    this.write4(PP, JP, RP, AP, fP, 4)
  }
  updateVector3(PP, JP) {
    this.write4(PP, JP.x, JP.y, JP.z, 0, 3)
  }
  updateVector4(PP, JP) {
    this.write4(PP, JP.x, JP.y, JP.z, JP.w, 4)
  }
  updateColor3(PP, JP) {
    this.write4(PP, JP.r, JP.g, JP.b, 0, 3)
  }
  updateColor4(PP, JP, RP) {
    this.write4(PP, JP.r, JP.g, JP.b, RP, 4)
  }
  updateFloatsFrom(PP, JP, RP, AP) {
    const fP = this.slots.get(PP);
    if (!fP) return;
    const sP = this.data,
      SP = fP.offset;
    for (let GP = 0; GP < AP; GP++) sP[SP + GP] = JP[RP + GP]
  }
  updateFloat3TimesFloats(PP, JP, RP, AP) {
    const fP = this.slots.get(PP);
    if (!fP) return;
    const sP = this.data,
      SP = fP.offset;
    sP[SP] = JP[RP] * AP[0], sP[SP + 1] = JP[RP + 1] * AP[1], sP[SP + 2] = JP[RP + 2] * AP[2]
  }
  fAP(PP, JP) {
    const RP = this.slots.get(PP);
    RP && this.data.set(JP.m, RP.offset)
  }
  updateMatrixFloats(PP, JP) {
    const RP = this.slots.get(PP);
    RP && this.data.set(JP, RP.offset)
  }
  updateFloatArray(PP, JP) {
    const RP = this.slots.get(PP);
    if (!RP) return;
    if (!RP.arraySize || RP.stride === RP.floats) return void this.data.set(JP, RP.offset);
    const AP = Math.min(JP.length, RP.floats * RP.arraySize);
    for (let fP = 0; fP < AP; fP++) this.data[RP.offset + Math.floor(fP / RP.floats) * RP.stride + fP % RP.floats] = JP[fP]
  }
  updateArray(PP, JP) {
    this.updateFloatArray(PP, JP)
  }
  setTexture(PP, JP) {
    this.textures.set(PP, JP), this.expected.delete(PP)
  }
  expectTexture(PP) {
    this.textures.set(PP, null), this.expected.add(PP)
  }
  write4(PP, JP, RP, AP, fP, sP) {
    const SP = this.slots.get(PP);
    if (!SP) return;
    const GP = this.data,
      lP = SP.offset;
    GP[lP] = JP, sP > 1 && (GP[lP + 1] = RP), sP > 2 && (GP[lP + 2] = AP), sP > 3 && (GP[lP + 3] = fP)
  }
}

function aS(PP, JP) {
  const RP = Cf,
    AP = DS.j,
    fP = PP.lights,
    sP = Math.min(PP.lightCount, 8);
  for (let SP = 0; SP < sP; SP++) {
    const PP = RP.lights + SP * RP.lightStride,
      sP = SP * DS.d;
    JP[PP] = fP[sP + AP.vector], JP[PP + 1] = fP[sP + AP.vector + 1], JP[PP + 2] = fP[sP + AP.vector + 2], JP[PP + 3] = fP[sP + AP.kind] === DS.h.directional ? 1 : 0, JP[PP + 4] = fP[sP + AP.diffuse], JP[PP + 5] = fP[sP + AP.diffuse + 1], JP[PP + 6] = fP[sP + AP.diffuse + 2], JP[PP + 7] = fP[sP + AP.range], JP[PP + 8] = fP[sP + AP.specular], JP[PP + 9] = fP[sP + AP.specular + 1], JP[PP + 10] = fP[sP + AP.specular + 2], JP[PP + 11] = fP[sP + AP.range]
  }
  JP[RP.fogInfos] = PP.fogMode, JP[RP.fogInfos + 1] = PP.fogStart, JP[RP.fogInfos + 2] = PP.fogEnd, JP[RP.fogInfos + 3] = PP.fogDensity, JP[RP.fogColour] = PP.fogColour[0], JP[RP.fogColour + 1] = PP.fogColour[1], JP[RP.fogColour + 2] = PP.fogColour[2], JP[RP.outputHeight] = PP.renderHeight, JP[RP.animTick] = PP.animTick, JP[RP.timeMs] = PP.timeMs
}
class YS {
  constructor(PP) {
    this.instancesOf = PP
  }
  refreshModelUniforms(PP, JP, RP, AP) {
    const fP = TS(RP);
    if (fP >= 0 && fP === JP.heldVersion && JP.textures.get("diffuseSampler") === RP.diffuseTexture && JP.textures.get("reflectionCubeSampler") === RP.reflectionTexture && JP.textures.get("opacitySampler") === RP.opacityTexture && JP.textures.get("emissiveSampler") === RP.emissiveTexture) return !0;
    if (fP < 0)
      for (const sP of this.instancesOf(RP)) sP.heldVersion = -1;
    return this.writeModelUniforms(PP, JP, RP, AP), JP.heldVersion = fP, !1
  }
  writeModelUniforms(PP, JP, RP, AP) {
    const {
      ubo: fP
    } = JP, sP = RP.diffuseTexture, SP = RP.diffuseColor;
    fP.updateFloat4("vDiffuseColor", SP[0], SP[1], SP[2], RP.alpha), sP && (fP.updateFloat2("vDiffuseInfos", sP.uvSet, sP.level), fP.updateMatrixFloats("diffuseMatrix", sP.matrix)), fP.updateFloat("alphaCutOff", RP.alphaCutOff), fP.updateFloatsFrom("vEmissiveColor", RP.emissiveColor, 0, 3), fP.updateFloat3TimesFloats("vAmbientColor", AP.ambientColour, 0, RP.ambientColor);
    const GP = RP.specularColor;
    fP.updateFloat4("vSpecularColor", GP[0], GP[1], GP[2], RP.specularPower), fP.setTexture("diffuseSampler", sP);
    const lP = RP.opacityTexture;
    lP && (fP.updateFloat2("vOpacityInfos", lP.uvSet, lP.level), fP.updateMatrixFloats("opacityMatrix", lP.matrix)), fP.setTexture("opacitySampler", lP);
    const wP = RP.emissiveTexture;
    wP && (fP.updateFloat2("vEmissiveInfos", wP.uvSet, wP.level), fP.updateMatrixFloats("emissiveMatrix", wP.matrix)), fP.setTexture("emissiveSampler", wP);
    const IP = RP.reflectionTexture;
    IP && fP.updateMatrixFloats("reflectionMatrix", IP.matrix), fP.updateFloat2("vReflectionInfos", IP ? IP.level * PP.iblIntensity : 0, RP.roughness), fP.setTexture("reflectionCubeSampler", IP);
    const gP = PP.Ky();
    for (const {
        feature: yP,
        state: zP,
        active: pP
      }
      of RP.features) {
      var jP, vP;
      if (pP) null === (jP = (vP = (0, XJ.g)(yP)).bind) || void 0 === jP || jP.call(vP, zP, fP, PP, gP)
    }
  }
}

function iS(PP) {
  const JP = PP.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(JP) ? "u32" : /i32|^vec\di$/.test(JP) ? "i32" : "f32"
}

function WS(PP, JP) {
  const RP = PP.getSize(),
    AP = iS(JP),
    fP = PP => 4 === RP ? `${PP}x4` : 2 === RP ? `${PP}x2` : null;
  if ("f32" === AP) {
    if (5126 === PP.type) return 1 === RP ? "float32" : RP >= 2 && RP <= 4 ? `float32x${RP}` : null;
    if (!PP.normalized) return null;
    switch (PP.type) {
      case 5121:
        return fP("unorm8");
      case 5120:
        return fP("snorm8");
      case 5123:
        return fP("unorm16");
      case 5122:
        return fP("snorm16")
    }
    return null
  }
  const sP = "u32" === AP ? "uint" : "sint";
  switch (PP.type) {
    case 5125:
    case 5124:
      return 1 === RP ? `${sP}32` : RP <= 4 ? `${sP}32x${RP}` : null;
    case 5121:
    case 5120:
      return fP(`${sP}8`);
    case 5123:
    case 5122:
      return fP(`${sP}16`)
  }
  return null
}

function mS(PP) {
  var JP;
  const RP = /(8|16|32)(?:x(\d))?$/.exec(PP);
  return RP ? Number(RP[1]) / 8 * Number(null !== (JP = RP[2]) && void 0 !== JP ? JP : 1) : 4
}
class OS {
  constructor(PP, JP, RP) {
    this.resources = PP, this.limits = JP, this.warnOnce = RP, this.layouts = new Map
  }
  resolveInputs(PP, JP, RP, AP) {
    const fP = [],
      sP = RP.program.attributes,
      SP = [];
    for (let IP = 0; IP < sP.length; IP++) {
      const RP = sP[IP],
        GP = RP.optional ? null : this.resources.vertexInput(PP, RP.name, AP);
      if (!GP) {
        const PP = iS(RP.type),
          JP = "u32" === PP ? "uint32x4" : "i32" === PP ? "sint32x4" : "float32x4";
        SP.push(null);
        const AP = fP.find((PP => null === PP.data));
        AP ? AP.attributes.push({
          shaderLocation: IP,
          offset: 0,
          format: JP
        }) : fP.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: IP,
            offset: 0,
            format: JP
          }]
        });
        continue
      }
      const lP = GP.getBuffer();
      SP.push(GP);
      const wP = WS(GP, RP.type);
      if (!wP) return this.warnOnce(`format:${JP}:${RP.name}`, `${JP}'s ${RP.name} (type ${GP.type}, size ${GP.getSize()}) has no WebGPU vertex format`), null;
      const gP = GP.getIsInstanced() ? "instance" : "vertex",
        jP = GP.byteStride,
        vP = mS(wP),
        yP = fP.find((PP => PP.data === lP && PP.stride === jP && PP.step === gP && GP.byteOffset >= PP.base && GP.byteOffset - PP.base + vP <= jP));
      yP ? yP.attributes.push({
        shaderLocation: IP,
        offset: GP.byteOffset - yP.base,
        format: wP
      }) : fP.push({
        data: lP,
        base: GP.byteOffset,
        stride: jP,
        step: gP,
        attributes: [{
          shaderLocation: IP,
          offset: 0,
          format: wP
        }]
      })
    }
    if (fP.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${JP}`, `${JP} needs ${fP.length} vertex buffers`), null;
    let GP = "";
    for (const IP of fP) {
      GP += `${IP.stride}${"instance"===IP.step?"i":"v"}`;
      for (const PP of IP.attributes) GP += `,${PP.shaderLocation}:${PP.offset}:${PP.format}`;
      GP += ";"
    }
    let lP = this.layouts.get(GP);
    lP || (lP = {
      key: GP,
      buffers: fP.map((PP => ({
        arrayStride: PP.stride,
        stepMode: PP.step,
        attributes: PP.attributes
      }))),
      instanceEnds: fP.map((PP => {
        let JP = -1;
        if ("instance" === PP.step)
          for (const RP of PP.attributes) JP = Math.max(JP, RP.offset + mS(RP.format));
        return JP
      }))
    }, this.layouts.set(GP, lP));
    const wP = fP.map((PP => PP.base));
    return {
      program: RP,
      sources: SP,
      layout: lP,
      slotData: fP.map((PP => PP.data)),
      hK: wP,
      buffers: [],
      offsets: wP,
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

function rS(PP, JP, RP, AP) {
  const fP = JP.program.program.attributes;
  for (let sP = 0; sP < fP.length; sP++) {
    if ((fP[sP].optional ? null : RP.vertexInput(PP, fP[sP].name, AP)) !== JP.sources[sP]) return !1
  }
  return !0
}
var XS = RP(40965);
const oS = new XS.Cy,
  NS = new XS.Cy,
  cS = new XS.Quaternion,
  FS = new Float64Array(3),
  kS = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  qS = new WeakMap,
  eS = new Float64Array(16);

function dS(PP, JP, RP) {
  var AP;
  const fP = RP.worldMatrix;
  PP.updateFloat3("viewFrom", fP[12], fP[13], fP[14]), PP.updateFloatsFrom("zenithOffset", JP.cameraOffset, 0, 3), PP.updateFloatsFrom("up", JP.up, 0, 3), JP.luminance > 0 && qS.set(JP, JP.luminance);
  const sP = null !== (AP = qS.get(JP)) && void 0 !== AP ? AP : 0;
  var SP;
  PP.updateFloat("exposure", sP), PP.updateFloat("exposureScale", sP > 0 ? (SP = sP, Math.log2(2 / Math.pow(SP, 4))) : 0), PP.updateFloat("turbidity", JP.turbidity), PP.updateFloat("rayleigh", JP.rayleigh), PP.updateFloat("mieStrength", JP.mieCoefficient), PP.updateFloat("mieFocus", JP.mieDirectionalG), PP.updateFloatsFrom("tint", JP.tint, 0, 3), PP.updateFloat("fogOn", JP.fog && RP.fogEnabled && 0 !== RP.fogMode ? 1 : 0), PP.updateFloat("ditherOn", JP.dithering ? 1 : 0);
  const GP = JP.sunPosition;
  if (oS.set(GP[0], GP[1], GP[2]), !JP.useSunPosition) {
    const PP = Math.PI * (JP.inclination - .5),
      RP = 2 * Math.PI * (JP.azimuth - .5);
    oS.set(JP.distance * Math.cos(RP) * Math.cos(PP), JP.distance * Math.sin(-PP), JP.distance * Math.sin(RP) * Math.cos(PP)), XS.Quaternion.FromUnitVectorsToRef(XS.Cy.UpReadOnly, NS.set(JP.up[0], JP.up[1], JP.up[2]), cS), oS.rotateByQuaternionToRef(cS, oS)
  }
  PP.updateVector3("sun", oS), FS[0] = oS.x, FS[1] = oS.y, FS[2] = oS.z;
  const lP = eJ(JP, FS, kS);
  PP.updateFloatsFrom("sunDir", lP.sunDir, 0, 3), PP.updateFloat("sunE", lP.sunE), PP.updateFloatsFrom("inScatterR", lP.inScatterR, 0, 3), PP.updateFloatsFrom("inScatterM", lP.inScatterM, 0, 3), PP.updateFloatsFrom("extinctionBeta", lP.extinctionBeta, 0, 3), PP.updateFloat("sunsetMix", lP.sunsetMix), PP.updateFloat("sunDiscE", lP.sunDiscE), PP.updateFloat("mieScale", lP.mieScale), PP.updateFloat("mieBase", lP.mieBase), PP.updateFloat("mieSlope", lP.mieSlope)
}

function KS(PP, JP) {
  const RP = JP.fogEnabled && 0 !== JP.fogMode ? 1 : 0,
    AP = JP.fogColour;
  PP.updateFloat3("fogColour", AP[0] * RP, AP[1] * RP, AP[2] * RP), PP.updateFloatsFrom("skyLightColour", JP.skyLightColour, 0, 3), PP.updateFloatsFrom("ambientLightColour", JP.ambientLightColour, 0, 3);
  const fP = JP.csP;
  PP.updateFloat("sunOpacity", fP[0]), PP.updateFloat("moonOpacity", fP[1]), PP.updateFloat("starOpacity", fP[2])
}

function BS(PP, JP) {
  const RP = eS;
  RP[0] = JP.far, RP[5] = JP.far, RP[10] = JP.far, RP[15] = 1;
  const AP = PP.infiniteDistance;
  for (let fP = 0; fP < 3; fP++) RP[12 + fP] = PP.position[fP] + (AP ? JP.worldMatrix[12 + fP] : 0);
  return eS
}
var QS;
const CS = "earth-sky-lut",
  MS = new WeakMap;

function US(PP) {
  let JP = MS.get(PP);
  if (!JP) {
    const RP = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    JP = {
      view: PP.createTexture({
        label: CS,
        size: [...VJ],
        format: "rgba16float",
        usage: RP
      }).createView(),
      sampler: PP.createSampler({
        label: CS,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, MS.set(PP, JP)
  }
  return JP
}

function tS() {
  const {
    lookup: PP,
    lookupSampler: JP
  } = oJ.u, RP = GPUShaderStage.FRAGMENT;
  return [{
    binding: PP,
    visibility: RP,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: JP,
    visibility: RP,
    sampler: {
      type: "filtering"
    }
  }]
}

function bS(PP) {
  const {
    view: JP,
    sampler: RP
  } = US(PP), {
    lookup: AP,
    lookupSampler: fP
  } = oJ.u;
  return [{
    binding: AP,
    resource: JP
  }, {
    binding: fP,
    resource: RP
  }]
}
const VS = [...new Set((null !== (QS = bs().match(/\bsky\.\w+/g)) && void 0 !== QS ? QS : []).map((PP => PP.slice(4))))].map((PP => as.slots.get(PP)));
class ES {
  constructor(PP, JP) {
    this.device = PP, this.handle = {}, this.drawn = new Float32Array(as.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const RP = US(PP);
    this.target = RP.view, JP.bindEngineTexture(this.handle, RP), this.layout = PP.createBindGroupLayout({
      label: CS,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(PP, JP) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: RP
    } = this;
    if (VS.every((JP => {
        let {
          offset: AP,
          floats: fP
        } = JP;
        for (let sP = AP; sP < AP + fP; sP++)
          if (PP[sP] !== RP[sP]) return !1;
        return !0
      }))) return;
    let AP = this.groups.get(JP);
    AP || (AP = this.device.createBindGroup({
      label: CS,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: JP
        }
      }]
    }), this.groups.set(JP, AP)), this.pending = {
      data: PP,
      group: AP
    }
  }
  encode(PP) {
    const {
      pending: JP,
      pipeline: RP
    } = this;
    if (!JP || !RP) return;
    this.pending = null, this.drawn.set(JP.data.subarray(0, this.drawn.length));
    const AP = PP.beginRenderPass({
      label: CS,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    AP.setPipeline(RP), AP.setBindGroup(0, JP.group), AP.draw(3), AP.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const PP = this.device.createShaderModule({
      label: CS,
      code: bs()
    });
    this.device.createRenderPipelineAsync({
      label: CS,
      layout: this.device.createPipelineLayout({
        label: CS,
        bindGroupLayouts: [this.layout]
      }),
      vertex: {
        module: PP,
        entryPoint: "vs"
      },
      fragment: {
        module: PP,
        entryPoint: "fs",
        targets: [{
          format: "rgba16float"
        }]
      }
    }).then((PP => {
      this.pipeline = PP
    }), (PP => {
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", PP), IJ(this.device, "mesh", CS, PP)
    }))
  }
}
var uS = RP(41427),
  PG = RP(41282);
const JG = new Float64Array(9),
  RG = new Float64Array(3),
  AG = new Float64Array(4);

function fG(PP, JP) {
  return JG[3 * PP] * JG[3 * JP] + JG[3 * PP + 1] * JG[3 * JP + 1] + JG[3 * PP + 2] * JG[3 * JP + 2]
}

function sG(PP, JP, RP) {
  return RG[PP] * RG[JP] - fG(PP, JP) / RP
}

function SG(PP, JP, RP, AP, fP) {
  const sP = Math.sqrt(JP * JP - PP * RP),
    SP = Math.floor((JP - sP) / RP) - 2,
    GP = Math.ceil((JP + sP) / RP) + 2,
    lP = RP > 0 && SP <= GP;
  AG[fP] = lP ? Math.min(Math.max(SP, 0), AP) : 0, AG[fP + 1] = lP ? Math.min(Math.max(GP, 0), AP) : AP
}

function GG(PP, JP, RP, AP, fP, sP) {
  PP[4 * JP] = RP, PP[4 * JP + 1] = AP, PP[4 * JP + 2] = fP, PP[4 * JP + 3] = sP
}

function lG(PP, JP, RP, AP, fP) {
  const sP = JP;
  if (sP[1] || sP[3] || sP[4] || sP[7] || sP[12] || sP[13] || sP[15] || !(sP[0] && sP[5] && sP[11] && AP > 0 && fP > 0)) return !1;
  const SP = 1 / sP[11],
    GP = 2 / (sP[0] * AP),
    lP = -2 / (sP[5] * fP),
    wP = -(1 + sP[8] * SP) / sP[0],
    IP = (1 - sP[9] * SP) / sP[5];
  for (let zP = 0; zP < 3; zP++) JG[zP] = RP[zP] * GP, JG[3 + zP] = RP[4 + zP] * lP, JG[6 + zP] = RP[zP] * wP + RP[4 + zP] * IP + RP[8 + zP] * SP;
  const gP = fG(2, 2),
    jP = Math.cos(PP.angle) * Math.sqrt(gP);
  if (!(jP > 0)) return !1;
  const vP = PP.uniform,
    yP = PP.screen;
  yP[0] = fG(0, 0) / gP, yP[1] = 2 * fG(0, 1) / gP, yP[2] = fG(1, 1) / gP, yP[3] = 2 * fG(0, 2) / gP, yP[4] = 2 * fG(1, 2) / gP;
  for (let zP = 0; zP < 3; zP++) RG[zP] = (JG[3 * zP] * vP[0] + JG[3 * zP + 1] * vP[1] + JG[3 * zP + 2] * vP[2]) / jP, yP[5 + zP] = RG[zP];
  return function(PP, JP, RP, AP) {
    const fP = sG(0, 0, PP),
      sP = sG(0, 1, PP),
      SP = sG(1, 1, PP),
      GP = sG(0, 2, PP),
      lP = sG(1, 2, PP),
      wP = sG(2, 2, PP),
      IP = fP * SP - sP ** 2;
    SG(SP * wP - lP ** 2, sP * lP - GP * SP, IP, JP, 0), SG(fP * wP - GP ** 2, sP * GP - fP * lP, IP, RP, 2);
    const gP = AG[0],
      jP = AG[1],
      vP = AG[2],
      yP = AG[3];
    GG(AP, 0, 0, 0, JP, vP), GG(AP, 1, 0, yP, JP, RP - yP), GG(AP, 2, 0, vP, gP, yP - vP), GG(AP, 3, jP, vP, JP - jP, yP - vP), GG(AP, 4, gP, vP, jP - gP, yP - vP)
  }(gP, AP, fP, PP.cut), PP.width = AP, PP.height = fP, !0
}
class wG {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function IG(PP, JP, RP, AP, fP) {
  const sP = PP[JP + 12] - RP[0],
    SP = PP[JP + 13] - RP[1],
    GP = PP[JP + 14] - RP[2],
    lP = Math.hypot(sP, SP, GP),
    wP = Math.hypot(PP[JP], PP[JP + 1], PP[JP + 2]),
    IP = Math.hypot(PP[JP + 4], PP[JP + 5], PP[JP + 6]);
  return lP > 0 && wP > 0 && IP > 0 && (fP.angle = Math.atan(Math.hypot(wP, IP) / (2 * lP)) + AP, fP.pad = AP, fP.ringTan = 1.6 * Math.min(wP, IP) / (2 * lP), fP.uniform[0] = sP / lP, fP.uniform[1] = SP / lP, fP.uniform[2] = GP / lP, fP.uniform[3] = Math.cos(fP.angle), !0)
}

function gG(PP, JP, RP) {
  const AP = Math.min(Math.abs(PP[0]) * JP, Math.abs(PP[5]) * RP) / 2;
  return AP > 0 ? Math.atan(1 / AP) : Math.PI / 2
}

function jG(PP, JP) {
  const RP = PP.angle + JP;
  return JP <= PP.pad && RP < Math.PI / 2 && Math.tan(RP) <= PP.ringTan
}

function vG(PP, JP) {
  const RP = PP.uniform,
    AP = -Math.sin(PP.angle);
  for (let fP = 8; fP < 24; fP += 4)
    if (JP[fP] * RP[0] + JP[fP + 1] * RP[1] + JP[fP + 2] * RP[2] < AP) return !1;
  return !0
}
const yG = (PP, JP) => ({
    srcFactor: PP,
    dstFactor: JP,
    operation: "add"
  }),
  zG = new WeakMap,
  pG = {
    color: AS.color,
    alpha: yG("one", "one-minus-src-alpha")
  };
class xG {
  constructor() {
    this.geometry = (0, PG.n)(function() {
      const PP = (0, uS.h)({
          width: 1,
          height: 1
        }),
        {
          positions: JP,
          normals: RP,
          uvs: AP,
          indices: fP
        } = PP,
        sP = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const SP of [1, 1.6])
        for (let fP = 0; fP < 4; fP++) JP.push(PP.positions[3 * fP] * SP, PP.positions[3 * fP + 1] * SP, 0), RP.push(0, 0, -1), AP.push((PP.uvs[2 * fP] - .5) * SP + .5, (PP.uvs[2 * fP + 1] - .5) * SP + .5), sP.push(1, 1, 1, 0);
      for (let SP = 0; SP < 4; SP++) {
        const PP = (SP + 1) % 4;
        fP.push(4 + SP, 8 + SP, 8 + PP, 4 + SP, 8 + PP, 4 + PP)
      }
      return {
        positions: JP,
        normals: RP,
        uvs: AP,
        indices: fP,
        named: {
          color: sP
        }
      }
    }()), this.cone = new wG, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new wG, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  pv(PP, JP, RP) {
    this.projection.set(RP.projectionMatrix);
    const AP = gG(RP.projectionMatrix, RP.renderWidth, RP.renderHeight),
      fP = this.eye;
    for (let SP = 0; SP < 3; SP++) fP[SP] = RP.worldMatrix[12 + SP];
    this.width = RP.renderWidth, this.height = RP.renderHeight, this.sighted = null;
    let sP = null;
    for (const SP of PP) {
      const PP = SP.material.model,
        GP = SP.slotOffset / 4,
        lP = this.spare;
      if (null !== PP && void 0 !== PP && PP.skyBody && PP.alpha * JP[GP + 16] > 0 && (this.sighted ??= SP, IG(JP, GP, fP, AP, lP) && vG(lP, RP.frustum) && jG(lP, AP))) {
        if (sP) return null;
        sP = SP, this.spare = this.cone, this.cone = lP, this.opaque = PP.alpha * JP[GP + 16] >= 1
      }
    }
    return sP && lG(this.cone, RP.projectionMatrix, RP.worldMatrix, RP.renderWidth, RP.renderHeight) ? sP : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(PP, JP, RP) {
    const AP = this.madeOf;
    return AP[0] === PP && AP[1] === JP && AP[2] === RP.program && AP[3] === RP.state || (AP.splice(0, 4, PP, JP, RP.program, RP.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(PP, JP) {
    (this.building ? JP && this.complete : this.warmOn.has(PP)) ? this.warmOn.add(PP): (this.warmOn.delete(PP), this.cold = !0)
  }
  secondKey(PP) {
    let JP = this.secondKeys.get(PP);
    return JP || (JP = {}, this.secondKeys.set(PP, JP)), JP
  }
  warm(PP) {
    for (const JP of PP) this.warmDraw(JP)
  }
  warmDraw(PP) {
    let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    PP ? JP.push(PP) : this.complete = !1
  }
  set(PP, JP, RP, AP, fP, sP, SP) {
    for (const GP of PP) GP === fP ? this.list.push(sP, SP) : this.list.push(GP === PP[0] ? JP : GP === RP ? AP : GP);
    this.twins.set(JP, PP[0]), this.needs.push(JP, PP[0]), AP && (this.twins.set(AP, RP), this.needs.push(AP, RP)), this.needs.push(sP, SP)
  }
  setNight(PP, JP, RP, AP) {
    this.list.push(PP[0], AP, JP);
    for (const fP of PP) fP !== PP[0] && fP !== JP && fP !== RP && this.list.push(fP);
    this.needs.push(PP[0], JP, AP)
  }
  draw(PP, JP) {
    if (0 === this.twins.size) return JP(this.list);
    const {
      cut: RP,
      width: AP,
      height: fP
    } = this.cone, sP = this.one;
    let SP = 0;
    for (const GP of this.list) {
      const lP = this.twins.get(GP);
      if (sP[0] = GP, lP) {
        for (let AP = 0; AP < RP.length; AP += 4) RP[AP + 2] > 0 && RP[AP + 3] > 0 && (PP.setScissorRect(RP[AP], RP[AP + 1], RP[AP + 2], RP[AP + 3]), sP[0] = AP < 16 ? lP : GP, SP += JP(sP));
        PP.setScissorRect(0, 0, AP, fP)
      } else SP += JP(sP)
    }
    return SP
  }
  fits(PP) {
    const {
      targetWidth: JP,
      targetHeight: RP
    } = PP;
    return JP === this.cone.width && RP === this.cone.height && jG(this.cone, gG(this.projection, JP, RP))
  }
  aheadOn(PP) {
    return this.ahead && PP.targetWidth === this.width && PP.targetHeight === this.height
  }
}
class LG {
  constructor(PP, JP) {
    this.device = PP, this.resources = JP, this.version = 0, this.data = new Float32Array(GR.floats), this.ubo = new hS(GR.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(PP, JP, RP, AP) {
    var fP;
    if (! function(PP) {
        return !!PP && JR.c.some((JP => {
          var RP;
          return !(null === (RP = (0, NJ.i)(PP.defineFor(JP))) || void 0 === RP || !RP.sky)
        }))
      }(AP)) return;
    const sP = this.ubo;
    let SP = wR;
    JP && (dS(sP, JP, PP), KS(sP, PP), sP.updateFloat4("fogInfos", PP.fogMode, PP.fogStart, PP.fogEnd, PP.fogDensity), sP.updateFloatsFrom("boxCentre", BS(JP, PP), 12, 3), sP.updateFloat("boxHalf", PP.far / 2), SP = IR);
    let GP = null;
    !JP && RP && (GP = this.resources.boundTexture(RP), GP && (sP.updateMatrixFloats("cubeMatrix", RP.matrix), sP.updateFloat("cubeLevel", RP.level), sP.updateFloat("cubeOppositeZ", RP.invertZ ? 1 : 0), sP.updateFloat("cubeLuminance", "cube" === RP.source.kind && RP.source.luminance ? 1 : 0), SP = gR)), sP.updateFloatsFrom("clear", PP.clearColour, 0, 3), sP.updateFloat("kind", SP), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (fP = GP) && void 0 !== fP ? fP : this.standInCube())
  }
  entries() {
    var PP;
    const JP = oJ.u,
      RP = null !== (PP = this.cube) && void 0 !== PP ? PP : this.standInCube();
    return [{
      binding: JP.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: JP.cube,
      resource: RP.view
    }, {
      binding: JP.sampler,
      resource: RP.sampler
    }, ...bS(this.device)]
  }
  bindCube(PP) {
    var JP;
    (null === (JP = this.cube) || void 0 === JP ? void 0 : JP.view) === PP.view && this.cube.sampler === PP.sampler || (this.cube = PP, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * GR.floats,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.buffer
  }
  standInCube() {
    if (!this.standIn) {
      const PP = this.device.createTexture({
        label: "shader-pack-sky-stand-in",
        size: [1, 1, 6],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING,
        textureBindingViewDimension: "cube"
      });
      this.standIn = {
        view: PP.createView({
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
var HG = RP(42807);
const ZG = new WeakMap,
  nG = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  DG = new WeakMap;

function TG(PP) {
  let JP = DG.get(PP);
  if (!JP) {
    const RP = oJ.n,
      AP = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      fP = PP.createTexture({
        label: "shader-pack-noise",
        size: [RP, RP],
        format: "rgba8unorm",
        usage: AP
      });
    PP.queue.writeTexture({
      texture: fP
    }, (0, oJ.I)(), {
      bytesPerRow: 4 * RP
    }, [RP, RP]);
    const sP = PP.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    JP = {
      view: fP.createView(),
      sampler: sP
    }, DG.set(PP, JP)
  }
  return JP
}
const hG = {
  tile: new WeakMap,
  reach: new WeakMap
};

function aG(PP, JP) {
  let RP = hG[JP].get(PP);
  if (!RP) {
    const AP = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [fP, sP] = "tile" === JP ? ["sky-cells", "r32float"] : ["sky-cell-reach", HG.k.reach.format];
    RP = PP.createTexture({
      label: fP,
      size: [HG.k.size, HG.k.size],
      format: sP,
      usage: AP
    }).createView(), hG[JP].set(PP, RP)
  }
  return RP
}

function YG(PP) {
  return aG(PP, "tile")
}

function iG(PP) {
  return aG(PP, "reach")
}

function WG(PP) {
  return `${PP.depth?"-depth":""}${PP.sunShadow?"-shadow":""}${PP.shadowMask?"-mask":""}${PP.sky?"-sky":""}${PP.noise?"-noise":""}${PP.cells?"-cells":""}${"reach"===PP.cells?"-reach":""}`
}

function mG(PP) {
  let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${PP.depth||JP&&PP.shadowMask?"terrain-":""}shader-pack-inputs${WG(PP)}`
}

function OG(PP, JP) {
  let RP = ZG.get(PP);
  RP || (RP = new Map, ZG.set(PP, RP));
  const AP = WG(JP);
  let fP = RP.get(AP);
  if (!fP) {
    const sP = [{
      binding: oJ.b,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: oJ.f
      }
    }, {
      binding: oJ.z,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (JP.depth && sP.push({
        binding: oJ.q,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), JP.sunShadow && sP.push(... function() {
        const PP = GPUShaderStage.FRAGMENT,
          JP = oJ.w;
        return [{
          binding: JP.uniform,
          visibility: PP,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: JP.uj,
          visibility: PP,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: JP.special,
          visibility: PP,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: JP.volume,
          visibility: PP,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: JP.sampler,
          visibility: PP,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: JP.entities,
          visibility: PP,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: JP.entityGrids,
          visibility: PP,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), JP.shadowMask && sP.push({
        binding: oJ.x,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), JP.sky && sP.push(... function() {
        const PP = GPUShaderStage.FRAGMENT,
          JP = oJ.u;
        return [{
          binding: JP.uniform,
          visibility: PP,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * GR.floats
          }
        }, {
          binding: JP.cube,
          visibility: PP,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: JP.sampler,
          visibility: PP,
          sampler: {
            type: "filtering"
          }
        }, ...tS()]
      }()), JP.noise && sP.push(... function() {
        const PP = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: oJ.l.texture,
          visibility: PP,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: oJ.l.sampler,
          visibility: PP,
          sampler: {
            type: "filtering"
          }
        }]
      }()), JP.cells) {
      const PP = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      sP.push({
        binding: HG.k.texture,
        visibility: PP,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === JP.cells && sP.push({
        binding: HG.k.reach.texture,
        visibility: PP,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    fP = PP.createBindGroupLayout({
      label: mG(JP),
      entries: sP
    }), RP.set(AP, fP)
  }
  return fP
}

function rG(PP) {
  return OG(PP, nG)
}

function XG(PP, JP) {
  if (!JP) return !1;
  const RP = (0, NJ.i)(PP);
  return !!RP && kA(RP, JP)
}

function oG(PP) {
  var JP;
  return !(null === (JP = (0, NJ.i)(PP)) || void 0 === JP || !JP.sky)
}

function NG(PP) {
  var JP;
  return !(null === (JP = (0, NJ.i)(PP)) || void 0 === JP || !JP.noise)
}

function cG(PP) {
  const JP = (0, NJ.i)(PP);
  return null !== JP && void 0 !== JP && JP.skyCellReach ? "reach" : !(null === JP || void 0 === JP || !JP.skyCells) && "tile"
}

function FG(PP, JP) {
  let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!zf(JP)) return [];
  return [OG(PP, {
    depth: lf(JP.packVariant),
    sunShadow: XG(JP.packVariant, RP),
    shadowMask: AP,
    sky: oG(JP.packVariant),
    noise: NG(JP.packVariant),
    cells: cG(JP.packVariant)
  })]
}
class kG {
  constructor(PP, JP) {
    let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = PP, this.sunShadow = RP, this.sky = AP, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(oJ.f), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = PP.createBuffer({
      label: "shader-pack-inputs",
      size: oJ.f,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const fP = (0, oJ.C)(JP);
    this.textures = PP.createBuffer({
      label: "shader-pack-textures",
      size: fP.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), PP.queue.writeBuffer(this.textures, 0, fP), this.bindGroup = PP.createBindGroup({
      label: "shader-pack-inputs",
      layout: rG(PP),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: oJ.b,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: oJ.z,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(PP, JP, RP) {
    (0, oJ.J)(this.data, {
      seconds: PP.seconds(),
      lit: RP,
      renderOffset: PP.renderOffset(),
      sunDirection: PP.sunDirection(),
      eyePosition: JP,
      shadowDirection: PP.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(PP, JP) {
    var RP;
    let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      sP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      SP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const GP = JP ? this.sunShadow : null;
    if ((JP || AP) && !GP) throw new Error("A shader pack program binds sun shadows on a page without them");
    const lP = fP ? this.sky : null;
    if (fP && !lP) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!PP && !GP && !lP && !sP && !SP) return this.bindGroup;
    PP && this.depthView !== PP && (this.depthView = PP, this.forgetGroups((PP => PP.depth))), AP && this.maskView !== AP && (this.maskView = AP, this.forgetGroups((PP => !!PP.shadowMask))), lP && this.skyVersion !== lP.version && (this.skyVersion = lP.version, this.forgetGroups((PP => !!PP.sky)));
    const wP = (PP ? 1 : 0) | (GP ? 2 : 0) | (AP ? 4 : 0) | (lP ? 8 : 0) | (sP ? 16 : 0) | (SP ? 32 : 0) | ("reach" === SP ? 64 : 0);
    let IP = null === (RP = this.partsBindGroups[wP]) || void 0 === RP ? void 0 : RP.group;
    if (!IP) {
      const JP = {
          depth: !!PP,
          sunShadow: !!GP,
          shadowMask: !!AP,
          sky: fP,
          noise: sP,
          cells: SP
        },
        RP = this.entries();
      if (PP && RP.push({
          binding: oJ.q,
          resource: PP
        }), GP && RP.push(...GP.entries()), AP && RP.push({
          binding: oJ.x,
          resource: AP
        }), lP && RP.push(...lP.entries()), sP) {
        const {
          view: PP,
          sampler: JP
        } = TG(this.device);
        RP.push({
          binding: oJ.l.texture,
          resource: PP
        }, {
          binding: oJ.l.sampler,
          resource: JP
        })
      }
      SP && RP.push({
        binding: HG.k.texture,
        resource: YG(this.device)
      }), "reach" === SP && RP.push({
        binding: HG.k.reach.texture,
        resource: iG(this.device)
      }), IP = this.device.createBindGroup({
        label: mG(JP, !0),
        layout: OG(this.device, JP),
        entries: RP
      }), this.partsBindGroups[wP] = {
        parts: JP,
        group: IP
      }
    }
    return IP
  }
  forgetGroups(PP) {
    for (const [JP, RP] of this.partsBindGroups.entries()) RP && PP(RP.parts) && (this.partsBindGroups[JP] = void 0)
  }
  bind(PP, JP) {
    let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    PP.setBindGroup(oJ.e, this.bindGroupFor(JP, RP, AP, fP, sP, SP))
  }
}
const qG = {
  name: "earthSky",
  uniqueId: -1
};
class eG {
  constructor(PP, JP, RP) {
    this.meshes = PP, this.device = JP, this.resources = RP, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new xG, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0
  }
  packSkyProgram() {
    const PP = this.skyPackVariant,
      JP = PS(PP),
      RP = this.meshes.programOnce(JP, JP, {
        ...nG,
        noise: NG(PP),
        cells: cG(PP)
      }, "the shader pack's sky program, so the sky draws without the pack", (() => JS(PP)));
    return RP && !RP.failed ? RP : this.plainEarthSky(!1)
  }
  plainEarthSky(PP) {
    return PP ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", JS(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", JS(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const PP = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(PS(this.skyPackVariant));
    return PP && !PP.failed ? PP.key : "earthSky"
  }
  pushEarthSky(PP, JP) {
    this.earthSkyLut ??= new ES(this.device, this.resources);
    const RP = this.meshes.lists.skyDraws[0],
      AP = RP && function(PP) {
        var JP;
        const RP = PP.material.model,
          AP = null === RP || void 0 === RP ? void 0 : RP.reflectionTexture,
          fP = null === (JP = PP.unit) || void 0 === JP ? void 0 : JP.owner;
        if (null === RP || void 0 === RP || !RP.stars || !AP || "cube" !== AP.source.kind || !AP.source.luminance || AP.invertZ || !fP) return !1;
        return function(PP) {
          for (let JP = 0; JP < 16; JP++)
            if (PP[JP] !== (JP % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(AP.matrix) && fP.infiniteDistance && function(PP) {
          const JP = PP[0];
          return JP > 0 && PP[5] === JP && PP[10] === JP && 0 === PP[1] && 0 === PP[2] && 0 === PP[4] && 0 === PP[6] && 0 === PP[8] && 0 === PP[9]
        }(fP.getWorldMatrix().m) && !(RP.fogEnabled && fP.applyFog)
      }(RP) ? RP : null;
    let fP = null;
    if (AP) {
      const PP = AP.material.model.reflectionTexture;
      fP = this.starsAt ??= {
        cube: PP,
        brightness: 0
      }, fP.cube = PP, fP.brightness = function(PP, JP) {
        var RP, AP;
        const fP = PP.material.model;
        return fP.reflectionTexture.level * JP * fP.alpha * (null !== (RP = null === (AP = PP.unit) || void 0 === AP ? void 0 : AP.owner.visibility) && void 0 !== RP ? RP : 1)
      }(AP, JP)
    }
    if (0 !== this.skyPackVariant) return void this.pushPackSky(PP, AP, fP);
    const sP = !!fP && fP.brightness > 0,
      SP = this.earthSkyDraw(this.plainEarthSky(sP), PP, fP);
    if (!SP) return;
    this.placeEarthSky(SP, PP);
    const GP = this.meshes.compiling > 0 || !SP.inputs.pipeline;
    !sP && GP ? this.standIn(SP, this.plainEarthSky(!0), PP, fP) : GP && this.earthSkyStarless && this.standIn(SP, this.earthSkyStarless, PP, null), AP && this.meshes.lists.skyDraws.shift(), SP.warms = AP, this.meshes.lists.skyDraws.unshift(SP)
  }
  pushPackSky(PP, JP, RP) {
    const AP = this.packSkyProgram(),
      fP = AP.program.material.slots.has(is),
      sP = JP && RP.brightness > 0 && fP ? this.starsProgram(!1) : null,
      SP = sP && this.earthSkyDraw(sP, PP, RP),
      GP = this.earthSkyDraw(AP, PP, null);
    if (!GP) return;
    this.placeEarthSky(GP, PP);
    const lP = SP && this.earthSkyDraw(AP, PP, null, !0);
    lP && (lP.slotOffset = SP.slotOffset = GP.slotOffset, lP.whileCompiling = GP, lP.needs = SP, SP.whileCompiling = JP, SP.needs = lP, this.meshes.lists.skyDraws[0] = SP), this.meshes.lists.skyDraws.unshift(lP || GP), fP && this.pushSkyBodyCover(PP, AP, lP ? SP : null, RP)
  }
  pushSkyBodyCover(PP, JP, RP, AP) {
    const fP = this.skyBodyCover,
      sP = this.meshes.lists.skyDraws,
      SP = fP.pv(sP, this.meshes.meshSlots.data, this.meshes.view),
      GP = fP.sighted;
    if (!GP && !AP) return;
    if (this.coverProgram(JP), !SP) {
      if (GP && (fP.ahead = !0, fP.warming("ahead", JP, GP))) {
        if (fP.warmDraw(this.bodyCoverDraw(GP, GP.program, 2)), this.ringedProgram(GP)) {
          const sP = this.coverDraws(PP, JP, RP, AP, GP);
          fP.warm(RP ? sP : [sP[0], sP[2], sP[3]]), this.warmCoverGate(PP, JP, RP)
        }
        RP || this.warmDusk(PP, JP)
      }
      return
    }
    const lP = null !== RP && fP.opaque,
      wP = fP.warming(lP ? "once" : RP ? "pass" : "day", JP, SP);
    if (lP) {
      const GP = this.bodyCoverDraw(SP, SP.program, 2);
      return void(GP && (GP.count = 6, fP.setNight(sP, RP, SP, GP), wP && this.ringedProgram(SP) && (fP.warm(this.coverDraws(PP, JP, RP, AP, SP)), this.warmCoverGate(PP, JP, RP))))
    }
    const IP = this.coverDraws(PP, JP, RP, AP, SP),
      gP = IP[0],
      jP = IP[1],
      vP = IP[2],
      yP = IP[3];
    gP && vP && yP && (jP || !RP) && (gP.slotOffset = sP[0].slotOffset, jP && (jP.slotOffset = gP.slotOffset), fP.set(sP, gP, RP, jP, SP, vP, yP), wP && (fP.warmDraw(this.bodyCoverDraw(SP, SP.program, 2)), this.warmCoverGate(PP, JP, RP))), wP && !RP && (fP.ahead ||= !this.ringedProgram(SP), this.warmDusk(PP, JP))
  }
  warmCoverGate(PP, JP, RP) {
    const AP = this.coverProgram(JP);
    this.skyBodyCover.warmDraw(AP && this.earthSkyDraw(AP, PP, null, null === RP, this.skyBodyCover.cone.screen))
  }
  warmDusk(PP, JP) {
    const RP = this.skyBodyCover;
    RP.warmDraw(this.earthSkyDraw(this.starsProgram(!1), PP, null), RP.dusk), RP.warmDraw(this.earthSkyDraw(this.starsProgram(!0), PP, null, !1, RP.cone.screen), RP.dusk), RP.warmDraw(this.earthSkyDraw(JP, PP, null, !0), RP.dusk)
  }
  coverDraws(PP, JP, RP, AP, fP) {
    const sP = this.coverProgram(JP),
      SP = this.skyBodyCover.cone.screen,
      GP = this.coverMade;
    GP[0] = sP && this.earthSkyDraw(sP, PP, null, null !== RP, SP), GP[1] = RP && this.earthSkyDraw(this.starsProgram(!0), PP, AP, !1, SP);
    const lP = this.ringedProgram(fP);
    return GP[2] = lP && this.bodyCoverDraw(fP, lP, 0), GP[3] = lP && GP[2] && this.bodyCoverDraw(fP, lP, 1), GP
  }
  coverProgram(PP) {
    var JP;
    if ((null === (JP = this.covered) || void 0 === JP ? void 0 : JP[0]) !== PP) {
      const JP = this.meshes.programOnce(`${PP.key}-cover`, `${PP.key}-cover`, PP.packParts, "the sky's cover of the sun and moon", (() => JS(this.skyPackVariant, {
        cover: !0
      })));
      this.covered = [PP, JP], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(PP) {
    return PP ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", RS(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", RS(), "earthSky")
  }
  ringedProgram(PP) {
    const JP = this.ringedPrograms.get(PP.program);
    if (void 0 !== JP) return JP;
    const RP = this.meshes.drawDefines.drawStates.get(PP.unit);
    if (!RP) return null;
    const AP = RP.defines,
      fP = {
        ...AP,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      sP = AP.ALPHABLEND && !(AP.ALPHATEST || AP.VERTEXCOLOR || AP.INSTANCES || AP.PREMULTIPLYALPHA) ? this.meshes.programWithModel(RP.model, fP, vS(jS(fP))) : null;
    return this.ringedPrograms.set(PP.program, sP), sP
  }
  bodyCoverDraw(PP, JP, RP) {
    const AP = this.skyBodyCover.geometry,
      fP = PP.material.model,
      sP = this.meshes.modelInstance(fP, JP),
      SP = sP.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(PP.unit.owner.YM(), sP, fP, this.meshes.view),
      GP = 1 === RP ? this.skyBodyCover.secondKey(sP) : sP,
      lP = this.meshes.bindMaterial(sP, SP) && this.meshes.vertexInputs(GP, AP, "skyBodyCover", JP, AP),
      wP = this.resources.modelIndex(AP),
      IP = this.resources.gpuBuffer(wP);
    if (!lP || !IP) return null;
    const gP = this.meshes.makeDraw(JP, lP, function(PP) {
      let JP = zG.get(PP);
      if (!JP) {
        const RP = yG("dst-alpha", "one-minus-dst-alpha");
        JP = [{
          ...PP,
          key: `${PP.key}|cover-body1`,
          blend: yG("zero", "one"),
          blendAlpha: yG("zero", "src-alpha")
        }, {
          ...PP,
          key: `${PP.key}|cover-body2`,
          blend: RP,
          blendAlpha: yG("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...PP,
          key: `${PP.key}|cover-night`,
          blend: RP,
          blendAlpha: yG("zero", "zero"),
          canvasAlphaOne: !0
        }], zG.set(PP, JP)
      }
      return JP
    }(PP.state)[RP], sP, 1);
    return gP.indexBuffer = IP, gP.indexFormat = this.resources.indexFormat(wP), gP.count = 30, gP.slotOffset = PP.slotOffset, gP
  }
  placeEarthSky(PP, JP) {
    this.earthSkyLut.update(PP.material.data, PP.material.buffer);
    const RP = BS(JP, this.meshes.view);
    PP.slotOffset = this.meshes.writeMeshSlot(RP, 1), PP.whileCompiling = null, PP.warms = null
  }
  standIn(PP, JP, RP, AP) {
    const fP = JP === PP.program ? null : this.earthSkyDraw(JP, RP, AP);
    fP && (fP.slotOffset = PP.slotOffset, fP.whileCompiling = fP.needs = fP.warms = null, PP.whileCompiling = fP)
  }
  earthSkyDraw(PP, JP, RP) {
    let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const sP = AP ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let SP = sP.get(PP);
    SP || (SP = this.meshes.newMaterialInstance(qG, null, PP), SP.ubo.setTexture(Ms.name, this.earthSkyLut.handle), sP.set(PP, SP)), dS(SP.ubo, JP, this.meshes.view), fP && SP.ubo.updateFloatsFrom(Os, fP, 0, 8), "earthSky" === PP.kind ? (SP.ubo.updateFloat("stars", RP ? RP.brightness : 0), SP.ubo.setTexture(hs.name, RP ? RP.cube : this.noStarsCube())) : (KS(SP.ubo, this.meshes.view), SP.ubo.updateFloat(is, AP ? 1 : 0));
    const GP = this.meshes.vertexInputs(SP, qG, "earthSky", PP, null);
    if (PP.failed || !GP || !this.meshes.bindMaterial(SP, !1)) return null;
    let lP = GP.state;
    if (!lP)
      if (lP = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), PP === this.earthSkyStarsOnly || PP === this.earthSkyStarsCover) {
        const {
          color: JP,
          alpha: RP
        } = PP === this.earthSkyStarsOnly ? AS : pG;
        lP = {
          ...lP,
          key: `${lP.key}|stars`,
          blend: JP,
          blendAlpha: RP
        }
      } else AP && (lP = {
        ...lP,
        key: `${lP.key}|open`,
        gateOpen: !0
      });
    const wP = this.meshes.makeDraw(PP, GP, lP, SP, 1);
    return wP.count = Zs.length, wP
  }
  noStarsCube() {
    if (!this.noStars) {
      const PP = "earth-sky-no-stars",
        JP = this.device.createTexture({
          label: PP,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: JP.createView({
          dimension: "cube"
        }),
        sampler: this.device.createSampler({
          label: PP
        })
      })
    }
    return this.noStars
  }
}
const dG = "sky-cells",
  KG = new WeakMap;

function BG(PP, JP) {
  return PP.createBindGroupLayout({
    label: dG,
    entries: JP
  })
}
class QG {
  constructor(PP) {
    this.device = PP, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const JP = GPUShaderStage.COMPUTE,
      {
        out: RP
      } = HG.k.bindings,
      AP = BG(PP, [{
        binding: RP,
        visibility: JP,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      fP = BG(PP, [{
        binding: oJ.b,
        visibility: JP,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: oJ.l.texture,
        visibility: JP,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: oJ.l.sampler,
        visibility: JP,
        sampler: {
          type: "filtering"
        }
      }]),
      sP = BG(PP, []);
    this.layout = PP.createPipelineLayout({
      label: dG,
      bindGroupLayouts: [AP, sP, sP, fP]
    });
    const SP = PP.createBuffer({
        label: dG,
        size: oJ.f,
        usage: GPUBufferUsage.UNIFORM
      }),
      GP = TG(PP);
    this.groups = {
      own: PP.createBindGroup({
        label: dG,
        layout: AP,
        entries: [{
          binding: RP,
          resource: YG(PP)
        }]
      }),
      empty: PP.createBindGroup({
        label: dG,
        layout: sP,
        entries: []
      }),
      pack: PP.createBindGroup({
        label: dG,
        layout: fP,
        entries: [{
          binding: oJ.b,
          resource: {
            buffer: SP
          }
        }, {
          binding: oJ.l.texture,
          resource: GP.view
        }, {
          binding: oJ.l.sampler,
          resource: GP.sampler
        }]
      })
    }
  }
  update(PP) {
    var JP, RP;
    const AP = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.skyCellsCodeId()) && void 0 !== JP ? JP : 0;
    this.readsReach = 0 !== AP && !0 === (null === PP || void 0 === PP ? void 0 : PP.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), AP !== this.codeId && (this.codeId = AP, this.pipeline = null, this.failed = !1, 0 === AP || this.baked || this.build(AP));
    const fP = this.baked ? null : this.pipeline;
    (fP || (this.baked || this.failed) && this.reachDue && null !== (RP = this.reach) && void 0 !== RP && RP.pipeline) && this.submit(fP), KG.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
  }
  get baked() {
    return this.tile === this.codeId
  }
  get reachDue() {
    var PP;
    return this.readsReach && this.reached !== this.tile && !(null !== (PP = this.reach) && void 0 !== PP && PP.failed)
  }
  get reachCompiling() {
    return this.readsReach && !!this.reach && !this.reach.pipeline && !this.reach.failed
  }
  get compiling() {
    return 0 !== this.codeId && !this.baked && !this.pipeline && !this.failed || this.reachCompiling
  }
  submit(PP) {
    var JP;
    const {
      own: RP,
      empty: AP,
      pack: fP
    } = this.groups, sP = this.device.createCommandEncoder({
      label: dG
    }), SP = sP.beginComputePass({
      label: dG
    });
    PP && (SP.setPipeline(PP), SP.setBindGroup(0, RP), SP.setBindGroup(1, AP), SP.setBindGroup(2, AP), SP.setBindGroup(oJ.e, fP), SP.dispatchWorkgroups(HG.k.workgroups, HG.k.workgroups), this.tile = this.codeId);
    const GP = this.reachDue ? null === (JP = this.reach) || void 0 === JP ? void 0 : JP.pipeline : null;
    GP && (SP.setPipeline(GP), SP.setBindGroup(0, this.reach.group), SP.dispatchWorkgroups(HG.k.reach.workgroups, HG.k.reach.workgroups), this.reached = this.tile), SP.end(), this.device.queue.submit([sP.finish()])
  }
  build(PP) {
    const JP = (0, NJ.i)(PP).code,
      RP = this.device.createShaderModule({
        label: dG,
        code: (0, oJ.F)() + JP + HG.e
      }),
      AP = HG.k.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${dG}-${AP}`,
      layout: this.layout,
      compute: {
        module: RP,
        entryPoint: AP
      }
    }).then((JP => {
      this.codeId === PP && (this.pipeline = JP)
    }), (JP => {
      this.codeId === PP && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", JP), IJ(this.device, "mesh", dG, JP))
    }))
  }
  buildReach() {
    const {
      bindings: PP,
      entry: JP
    } = HG.k.reach, RP = GPUShaderStage.COMPUTE, AP = BG(this.device, [{
      binding: PP.values,
      visibility: RP,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: PP.out,
      visibility: RP,
      storageTexture: {
        access: "write-only",
        format: HG.k.reach.format
      }
    }]), fP = [{
      binding: PP.values,
      resource: YG(this.device)
    }, {
      binding: PP.out,
      resource: iG(this.device)
    }], sP = {
      group: this.device.createBindGroup({
        label: dG,
        layout: AP,
        entries: fP
      }),
      pipeline: null,
      failed: !1
    }, SP = this.device.createShaderModule({
      label: `${dG}-reach`,
      code: HG.h
    }), GP = this.device.createPipelineLayout({
      label: `${dG}-reach`,
      bindGroupLayouts: [AP]
    });
    return this.device.createComputePipelineAsync({
      label: `${dG}-${JP}`,
      layout: GP,
      compute: {
        module: SP,
        entryPoint: JP
      }
    }).then((PP => {
      sP.pipeline = PP
    }), (PP => {
      sP.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", PP), IJ(this.device, "mesh", `${dG}-reach`, PP)
    })), sP
  }
}
const CG = 64;
class MG {
  constructor(PP, JP, RP, AP) {
    this.device = PP, this.layout = JP, this.frameBuffer = RP, this.label = AP, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(PP) {
    if (PP * CG <= this.data.length) return !1;
    let JP = 2 * this.data.length;
    for (; PP * CG > JP;) JP *= 2;
    const RP = new Float32Array(JP);
    return RP.set(this.data), this.data = RP, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(PP, JP, RP) {
    let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const fP = this.data,
      sP = PP * CG;
    let SP = fP[sP + 16] !== RP;
    for (let GP = 0; GP < 16 && !SP; GP++) SP = fP[sP + GP] !== JP[AP + GP];
    if (SP) {
      for (let PP = 0; PP < 16; PP++) fP[sP + PP] = JP[AP + PP];
      fP[sP + 16] = RP
    }
    return SP
  }
  upload(PP, JP) {
    this.device.queue.writeBuffer(this.buffer, PP * Mf, this.data, PP * CG, (JP - PP) * CG)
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

function UG(PP) {
  return PP.gpu[iP.c.lite] ??= PP.materials.map(((JP, RP) => ({
    parts: PP,
    range: RP,
    owner: PP.owner
  })))
}

function tG(PP) {
  var JP, RP, AP;
  return null !== (JP = null !== (RP = null === (AP = PP.parts.materials[PP.range]) || void 0 === AP ? void 0 : AP.mirror) && void 0 !== RP ? RP : PP.owner.material) && void 0 !== JP ? JP : null
}
const bG = ["opaque", "alphaTest", "transparent", "text"];

function VG(PP) {
  for (const JP of bG) PP[JP].units.length = 0, PP[JP].rows.length = 0
}
class EG {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, rJ.c)("Lite: ")
  }
  attach(PP, JP) {
    this.model = PP, this.mirror = JP
  }
  get worlds() {
    return this.model.nodes.dg
  }
  get visibility() {
    return this.model.meshes.visibility
  }
  group(PP) {
    return this.groups.get(PP)
  }
  forEachGroup(PP) {
    this.groups.forEach(PP)
  }
  forEachSelected(PP) {
    for (const [JP, RP] of this.groups)
      for (const AP of bG)
        for (const fP of RP[AP].units) PP(fP.owner, "text" === AP ? "transparent" : AP, JP)
  }
  select(PP, JP) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(VG);
    const {
      model: RP,
      mirror: AP
    } = this;
    if (!RP || !AP || !PP) return;
    this.rows.length < RP.nodes.capacity && (this.rows = new Int32Array(RP.nodes.capacity));
    const fP = this.rows,
      sP = RP.meshes;
    for (let GP = 0; GP < sP.looseCount; GP++) {
      const PP = sP.loose[GP],
        RP = AP.nodes[PP];
      RP && !RP.isBlocked && RP.isEnabled() && !RP.rg.hasAZeroComponent && sP.selects(PP, JP.frustum) && (this.activate(RP, PP), this.selectedCount++)
    }
    const SP = sP.selectTextPlanes(JP.frustum, fP);
    for (let GP = 0; GP < SP; GP++) {
      const JP = fP[GP],
        sP = AP.nodes[JP],
        SP = RP.meshes.parts[JP];
      if (!sP.isVisible || !(sP.visibility > 0) || 0 === (sP.layerMask & PP.layerMask) || !SP) continue;
      const lP = this.groupOf(RP.meshes.layer[JP]).text;
      for (const PP of UG(SP)) lP.units.push(PP), lP.rows.push(JP);
      this.selectedCount++
    }
  }
  instanceBatch(PP) {
    const JP = this.batchOf(PP);
    return JP.dispatched || (JP.dispatched = JP.renderSelf = !0, JP.row = this.rowOf(PP)), JP
  }
  rowOf(PP) {
    return PP.row
  }
  activate(PP, JP) {
    if (!PP.jU) {
      const RP = PP;
      if (RP.EIP) {
        const PP = this.batchOf(RP);
        PP.dispatched = !0, PP.renderSelf = !0, PP.row = JP
      }
      return void this.dispatch(RP, JP, JP)
    }
    const RP = PP,
      AP = RP.uIP;
    if (AP._getWorldMatrixDeterminant() >= 0 !== RP._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${AP.name}`, `A mirrored InstancedMesh of ${AP.name} is not drawn yet`);
    const fP = this.batchOf(AP);
    fP.instances.push(RP), fP.rows.push(JP), fP.dispatched || (fP.dispatched = !0, this.dispatch(AP, JP, this.rowOf(AP)))
  }
  batchOf(PP) {
    let JP = this.batches.get(PP);
    return JP || (JP = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(PP, JP)), JP.frame !== this.frame && (JP.frame = this.frame, JP.dispatched = !1, JP.renderSelf = !1, JP.instances.length = 0, JP.rows.length = 0), JP
  }
  dispatch(PP, JP, RP) {
    const {
      layer: AP,
      parts: fP
    } = this.model.meshes;
    if (!fP[JP]) return;
    const sP = this.groupOf(AP[JP]),
      SP = PP;
    for (const GP of UG(fP[JP])) {
      const PP = tG(GP);
      if (!PP) continue;
      const JP = PP.needAlphaBlendingForMesh(SP) ? sP.transparent : PP.needAlphaTestingForMesh(SP) ? sP.alphaTest : sP.opaque;
      JP.units.push(GP), JP.rows.push(RP)
    }
  }
  groupOf(PP) {
    let JP = this.groups.get(PP);
    return JP || (JP = {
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
    }, this.groups.set(PP, JP)), JP
  }
}

function uG(PP) {
  PP.opaque.length = 0, PP.transparent.length = 0
}
class Pl {
  constructor() {
    this.held = new Map, this.enabled = [], this.groups = new Map, this.jg = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(PP) {
    if (this.held.has(PP)) return;
    const JP = {
      mesh: PP,
      observer: PP.onEffectiveEnabledStateChangedObservable.add((PP => {
        this.lD(JP, PP)
      })),
      index: -1,
      steady: null
    };
    this.held.set(PP, JP), this.lD(JP, PP.isEnabled())
  }
  remove(PP) {
    const JP = this.held.get(PP);
    JP && (JP.observer.remove(!0), this.lD(JP, !1), this.held.delete(PP))
  }
  dropSteady() {
    for (const PP of this.held.values()) PP.steady = null
  }
  base(PP) {
    return this.held.get(PP)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      held: this.held.size
    }
  }
  forEachSelected(PP) {
    for (const [JP, RP] of this.groups) {
      for (const AP of RP.opaque) PP(AP.owner, "opaque", JP);
      for (const AP of RP.transparent) PP(AP.owner, "transparent", JP)
    }
    for (const JP of this.jg) PP(JP.mesh, "opaque", 0)
  }
  group(PP) {
    return this.groups.get(PP)
  }
  forEachGroup(PP) {
    this.groups.forEach(PP)
  }
  select(PP, JP) {
    if (this.drawn = 0, this.selected = 0, this.jg.length = 0, this.groups.forEach(uG), !PP) return;
    const RP = this.enabled;
    for (let AP = 0; AP < RP.length; AP++) {
      const fP = RP[AP];
      if (fP.steady && JP(fP, PP)) {
        this.selected++, this.jg.push(fP);
        continue
      }
      const sP = fP.mesh;
      if (sP.isBlocked || sP.rg.hasAZeroComponent) continue;
      if (!sP.isVisible || sP.visibility <= 0 || 0 === (sP.layerMask & PP.layerMask)) continue;
      if (sP.EIP) {
        this.warned.has(sP.name) || (this.warned.add(sP.name), console.warn(`Lite: thin instance base ${sP.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: SP
      } = sP;
      if (!SP) continue;
      sP.computeWorldMatrix(), this.selected++;
      const GP = this.listsFor(sP.renderingGroupId);
      for (const PP of UG(SP)) {
        const JP = tG(PP);
        JP && (JP.needAlphaBlendingForMesh(sP) ? GP.transparent.push(PP) : GP.opaque.push(PP))
      }
    }
  }
  lD(PP, JP) {
    if (JP === PP.index >= 0) return;
    PP.steady = null;
    const RP = this.enabled;
    if (JP) PP.index = RP.length, RP.push(PP);
    else {
      const JP = RP.pop();
      JP !== PP && (RP[PP.index] = JP, JP.index = PP.index), PP.index = -1
    }
  }
  listsFor(PP) {
    let JP = this.groups.get(PP);
    return JP || (JP = {
      opaque: [],
      transparent: []
    }, this.groups.set(PP, JP)), JP
  }
}
var Jl = RP(43861);
class Rl {
  constructor() {
    this.bundle = null, this.stale = !0, this.held = new Set
  }
}
class Al {
  constructor(PP, JP, RP) {
    this.device = PP, this.slots = JP, this.host = RP, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new Rl, this.NK = new Rl, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new fS, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = PP => {
      PP.seen !== this.frame && (PP.draw && (PP.draw = null, this.args[5 * PP.slot + 1] = 0, this.argsDirty = !0, this.NK.stale ||= PP.NK), this.frame - PP.seen > 120 && (this.records.delete(PP.unit), this.freeSlots.push(PP.slot), PP.recorded && (this.bundleOf(PP).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(PP) {
      var JP, RP;
      let AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (JP = null === (RP = globalThis.navigator) || void 0 === RP ? void 0 : RP.userAgent) && void 0 !== JP ? JP : "";
      const fP = PP.adapterInfo;
      return "intel" === (null === fP || void 0 === fP ? void 0 : fP.vendor) && "gen-12lp" === fP.architecture && AP.includes("Windows")
    }(PP), (0, Jl.H)(this.direct)
  }
  mY() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, Jl.H)(this.directThisFrame)
  }
  add(PP, JP, RP, AP) {
    let fP = this.records.get(PP);
    return fP || (fP = this.createRecord(PP), this.records.set(PP, fP)), fP.recorded && sl(fP, JP) || (this.bundleOf(fP).stale = !0), this.place(fP, JP, RP, AP), fP
  }
  bundleOf(PP) {
    return PP.NK ? this.NK : this.main
  }
  addAgain(PP, JP, RP, AP) {
    PP.recorded || (this.bundleOf(PP).stale = !0), this.place(PP, JP, RP, AP)
  }
  place(PP, JP, RP, AP) {
    PP.seen = this.frame, PP.NK && null === PP.draw && (this.NK.stale = !0), PP.draw = JP, this.drawn++, RP && this.slots.write(PP.slot, RP, AP) && (this.slotsFrom = Math.min(this.slotsFrom, PP.slot), this.slotsTo = Math.max(this.slotsTo, PP.slot));
    const fP = this.args,
      sP = 5 * PP.slot;
    fP[sP] === JP.count && fP[sP + 1] === JP.instances && fP[sP + 2] === JP.first || (fP[sP] = JP.count, fP[sP + 1] = JP.instances, fP[sP + 2] = JP.first, this.argsDirty = !0, this.NK.stale ||= PP.NK)
  }
  Og() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(PP) {
    for (const JP of this.records.values()) JP.draw && JP.seen === this.frame && !JP.NK && PP(JP.draw, this.slots.data, JP.slot * Mf / 4)
  }
  resourceDestroyed(PP) {
    this.main.stale ||= this.main.held.has(PP), this.NK.stale ||= this.NK.held.has(PP)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.NK.stale = !0
  }
  execute(PP, JP, RP) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(PP, JP, RP, "direct"), this.drawn;
    const AP = this.host.sceneGroup(JP);
    if (!AP) return this.main.bundle = null, this.NK.bundle = null, this.recordedSceneGroup = null, this.encode(PP, JP, RP, "direct"), this.drawn;
    this.recordedTarget === RP && this.recordedSceneGroup === AP || (this.recordedTarget = RP, this.recordedSceneGroup = AP, this.main.stale = !0, this.NK.stale = !0);
    const fP = this.main,
      sP = this.NK;
    let SP = !1;
    !fP.stale && fP.bundle || (fP.bundle = this.record(JP, RP, AP, "indirect"), SP = !0);
    const GP = (0, Jl.l)();
    return (sP.stale || this.rangedEpoch !== GP) && (this.rangedEpoch = GP, sP.bundle = this.drawsRanged() ? this.record(JP, RP, AP, "NK") : this.noRangedBundle(), SP = !0), SP && (this.bundles = sP.bundle ? [fP.bundle, sP.bundle] : [fP.bundle]), PP.executeBundles(this.bundles), PP.setBindGroup(0, AP), this.drawn
  }
  record(PP, JP, RP, AP) {
    const fP = this.device.createRenderBundleEncoder({
      label: "NK" === AP ? "thin-bases-ranged" : "thin-bases",
      colorFormats: PP._colorFormat ? [PP._colorFormat] : [],
      depthStencilFormat: PP._depthStencilFormat,
      sampleCount: PP._sampleCount
    });
    return fP.setBindGroup(0, RP), this.encode(fP, PP, JP, AP), fP.finish()
  }
  noRangedBundle() {
    for (const PP of this.records.values()) PP.NK && (PP.recorded = !1);
    return this.NK.held.clear(), this.NK.stale = !1, null
  }
  drawsRanged() {
    for (const PP of this.records.values())
      if (PP.NK && PP.draw) return !0;
    return !1
  }
  encode(PP, JP, RP, AP) {
    const fP = [];
    for (const lP of this.records.values()) "direct" !== AP && lP.NK !== ("NK" === AP) || (lP.recorded = !1, lP.draw && fP.push(lP));
    fP.sort(Sl);
    const sP = "direct" === AP ? null : "NK" === AP ? this.NK : this.main;
    null === sP || void 0 === sP || sP.held.clear(), this.binder.reset();
    let SP = !1;
    for (const lP of fP) {
      var GP;
      const fP = lP.draw,
        wP = this.host.pipelineFor(fP, JP, RP);
      if (!wP) {
        this.host.pipelineCompiling(fP, RP) ? SP = !0 : sP && this.keep(lP, fP, sP.held);
        continue
      }
      let IP;
      if (lP.NK && "indirect" !== AP) {
        const PP = lP.unit.owner;
        IP = "direct" === AP && (0, Jl.t)(PP) || (0, Jl.n)(PP) || void 0
      }
      if (sP && this.keep(lP, fP, sP.held), 0 === (null === (GP = IP) || void 0 === GP ? void 0 : GP.count)) continue;
      this.binder.bind(PP, fP, wP, this.slots.bindGroup, lP.slot * Mf);
      const gP = 5 * lP.slot;
      if ("indirect" === AP) {
        fP.indexBuffer ? PP.drawIndexedIndirect(this.argsBuffer, 4 * gP) : PP.drawIndirect(this.argsBuffer, 4 * gP);
        continue
      }
      const jP = this.args;
      IP ? fl(PP, null !== fP.indexBuffer, jP, gP, IP) : fP.indexBuffer ? PP.drawIndexed(jP[gP], jP[gP + 1], jP[gP + 2], 0, 0) : PP.draw(jP[gP], jP[gP + 1], jP[gP + 2], 0)
    }
    sP && (sP.stale = SP)
  }
  keep(PP, JP, RP) {
    PP.recorded = !0, PP.pipelineKey = JP.pipelineKey, PP.materialGroup = JP.material.bindGroup, PP.vertexBuffers.length = 0, PP.vertexBuffers.push(...JP.vertexBuffers), PP.vertexOffsets = JP.vertexOffsets, PP.indexBuffer = JP.indexBuffer, PP.indexFormat = JP.indexFormat;
    for (const AP of JP.vertexBuffers) RP.add(AP);
    JP.indexBuffer && RP.add(JP.indexBuffer), RP.add(JP.material.buffer);
    for (const AP of JP.material.bound) AP && RP.add(AP)
  }
  createRecord(PP) {
    let JP = this.freeSlots.pop();
    return void 0 === JP && (JP = this.slotCount++, this.grow()), {
      unit: PP,
      slot: JP,
      NK: void 0 !== (0, Jl.n)(PP.owner),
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
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.NK.stale = !0), 5 * this.slotCount > this.args.length) {
      const PP = new Uint32Array(2 * this.args.length);
      PP.set(this.args), this.args = PP, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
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

function fl(PP, JP, RP, AP, fP) {
  const sP = RP[AP + 1],
    SP = fP.data;
  for (let GP = 0; GP < fP.count; GP++) {
    const fP = Math.min(SP[2 * GP], sP),
      lP = Math.min(SP[2 * GP + 1], sP - fP);
    0 !== lP && (JP ? PP.drawIndexed(RP[AP], lP, RP[AP + 2], 0, fP) : PP.draw(RP[AP], lP, RP[AP + 2], fP))
  }
}

function sl(PP, JP) {
  if (PP.pipelineKey !== JP.pipelineKey || PP.materialGroup !== JP.material.bindGroup || PP.indexBuffer !== JP.indexBuffer || PP.indexFormat !== JP.indexFormat || PP.vertexOffsets !== JP.vertexOffsets || PP.vertexBuffers.length !== JP.vertexBuffers.length) return !1;
  for (let RP = 0; RP < PP.vertexBuffers.length; RP++)
    if (PP.vertexBuffers[RP] !== JP.vertexBuffers[RP]) return !1;
  return !0
}

function Sl(PP, JP) {
  return SS(PP.draw, JP.draw)
}

function Gl(PP, JP, RP) {
  if (PP.gpuVersion === JP.gpuBuffersVersion) return !0;
  let AP;
  do {
    if (AP = JP.gpuBuffersVersion, !ll(PP, JP, RP)) return !1
  } while (JP.gpuBuffersVersion !== AP);
  return PP.gpuVersion = AP, PP.fitInstances = 0, !0
}

function ll(PP, JP, RP) {
  let AP = null;
  for (let sP = 0; sP < PP.slotData.length; sP++) {
    var fP;
    const SP = PP.slotData[sP],
      GP = SP ? JP.gpuBuffer(SP) : RP;
    if (!GP) return !1;
    SP && PP.layout.instanceEnds[sP] < 0 && JP.cover(SP, Number.POSITIVE_INFINITY), PP.buffers[sP] = GP;
    const lP = PP.hK[sP] + (SP ? JP.gpuOffset(SP) : 0);
    lP !== (null !== (fP = AP) && void 0 !== fP ? fP : PP.offsets)[sP] && (AP ??= PP.offsets.slice(), AP[sP] = lP), PP.ends[sP] = SP ? JP.gpuEnd(SP) : GP.size
  }
  return AP && (PP.offsets = AP), !0
}

function wl(PP, JP, RP, AP) {
  if (JP <= PP.fitInstances) return null;
  const {
    layout: fP,
    ends: sP,
    offsets: SP,
    slotData: GP,
    hK: lP
  } = PP;
  let wP = !1;
  for (let IP = 0; IP < fP.buffers.length; IP++) {
    const PP = fP.instanceEnds[IP];
    if (PP < 0) continue;
    const AP = (JP - 1) * fP.buffers[IP].arrayStride + PP;
    if (sP[IP] - SP[IP] < AP) return {
      index: IP,
      needed: AP
    };
    const gP = GP[IP];
    gP && RP.cover(gP, lP[IP] + AP) && (wP = !0)
  }
  return wP && Gl(PP, RP, AP), PP.fitInstances = JP, null
}
var Il = RP(41761),
  gl = RP(41785);
const jl = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  vl = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  yl = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  zl = "atlasIdxIn",
  pl = `((vertexInputs.aPackedLightLevels >> 16u) | ${OJ.b.placed}u)`,
  xl = "u32(vertexInputs.aShaderPackItem.x)",
  Ll = `${OJ.b.lifeform}u`;

function Hl(PP) {
  return "item" === PP.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const Zl = "bloxdSpEnchant",
  nl = "floor(finalWorld[3].xyz)";

function Dl(PP, JP, RP) {
  return "placed" === JP.kind && PP.reads[RP].includes("bloxdFragmentBlockPosition")
}

function Tl(PP, JP) {
  let [RP, AP] = PP;
  return RP === JP.point && AP === JP.code
}

function hl(PP, JP) {
  var RP;
  return null === (RP = PP.find((PP => PP[JP]))) || void 0 === RP ? void 0 : RP[JP]
}

function al(PP, JP) {
  const RP = hl(PP, "texture"),
    AP = hl(PP, "enchantTier"),
    fP = hl(PP, "glow"),
    sP = hl(PP, "overlay"),
    SP = sP ? JP.filter((PP => Tl(PP, sP))).length : 0;
  return sP && 1 === SP ? {
    texture: RP,
    overlay: sP,
    enchantTier: AP,
    glow: fP
  } : {
    texture: RP,
    enchantTier: AP,
    glow: fP
  }
}

function Yl(PP) {
  if ("item" === PP.kind) {
    return {
      vertexFlags: `(${xl} & 0xffffu)`,
      varying: "vPackItem",
      value: xl,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return PP.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: pl,
    varying: "vPackFlags",
    value: pl,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function il(PP) {
  return "lifeform" === PP.kind ? Ll : "0u"
}

function Wl(PP) {
  return !!PP.BLOXD_PLUGIN_ENCHANTMENT
}

function ml(PP, JP) {
  const {
    enchantTier: RP
  } = JP;
  return RP && Wl(JP.defines) && "lifeform" === JP.kind && cl(PP, "enchantTier") ? RP : null
}

function Ol(PP, JP) {
  return Wl(JP.defines) && cl(PP, "enchantSpeed")
}

function rl(PP) {
  const {
    overlay: JP,
    defines: RP
  } = PP;
  if (!JP || !RP.DIFFUSE) return null;
  const AP = RP.VERTEXCOLOR || RP.INSTANCESCOLOR && RP.INSTANCES;
  return `vec4f(${JP.colour}.rgb * uniforms.vDiffuseInfos.y${AP?" * fragmentInputs.vColor.rgb":""}, ${JP.colour}.a)`
}
const Xl = "fragmentInputs.vPackTexture";

function ol(PP) {
  const {
    atlas: JP,
    defines: RP,
    texture: AP
  } = PP;
  if (JP || !RP.DIFFUSE) return null;
  if (AP) return {
    texture: "diffuseSampler",
    ...AP
  };
  const fP = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===RP.DIFFUSEDIRECTUV?"vMainUV1":2===RP.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== PP.kind) return fP;
  if (!RP.BLOXD_PLUGIN_ANIMATED) return {
    ...fP,
    id: Xl
  };
  const sP = DP.d.WGSL,
    SP = (0, DP.Nb)(sP, "uAnimStatesNum"),
    GP = (0, DP.lb)(sP, (0, Il.h)(sP), SP),
    lP = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${SP})`,
    layers: [GP],
    uv: `vec2f(${lP}.x, ${lP}.y * ${SP} - ${GP})`,
    levelUv: lP,
    id: Xl
  }
}

function Nl(PP, JP) {
  return "box" === JP.kind && !!PP.hooks.surface && null !== ol(JP)
}

function cl(PP, JP) {
  return PP.reads.fragment.includes(JP)
}

function Fl(PP) {
  return !!PP.BLOXD_LIGHTING && !PP.BLOXD_UNLIT
}

function kl(PP, JP, RP, AP) {
  const fP = PP.filter((PP => {
    let [RP, AP] = PP;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === RP && AP === JP
  }));
  if (1 !== fP.length) throw new Error(`A model program for shader packs has ${0===fP.length?"no":"more than one"} ${AP} code before fog (lite/modelShaderPack.ts)`);
  return PP.map((PP => PP === fP[0] ? [PP[0], RP] : PP))
}

function ql(PP, JP, RP, AP) {
  const {
    hooks: fP
  } = PP, {
    kind: sP,
    defines: SP
  } = JP, GP = [...RP];
  var lP;
  JP.atlas && fP.surface && GP.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", MA(zl)]), "item" === sP && GP.push(["CUSTOM_VERTEX_DEFINITIONS", (0, DP.g)(DP.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), Nl(PP, JP) && GP.push(["CUSTOM_VERTEX_DEFINITIONS", (0, DP.g)(DP.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (lP = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${BA}[min(u32(${lP}) - 1u, arrayLength(&${BA}) - 1u)], ${lP} > 0.5);\n`)]);
  const wP = Yl(JP);
  wP && (fP.surface || fP.light) && GP.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${wP.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${wP.varying} = ${wP.value};`]);
  let IP = AP;
  if (Dl(PP, JP, "fragment") && (GP.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${nl});`]), IP = [...IP, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), cl(PP, "localPosition") && GP.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${Hl(JP)};`]), Wl(SP) && fP.surface) {
    Ol(PP, JP) && GP.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const RP = ml(PP, JP);
    RP && GP.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${RP});`]);
    const AP = (0, DP.Bb)(DP.d.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    IP = [...kl(IP, (0, gl.f)(DP.d.WGSL), AP, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, gl.c)(Zl)]]
  }
  const {
    overlay: gP
  } = JP;
  gP && rl(JP) && fP.surface && (IP = IP.filter((PP => !Tl(PP, gP))));
  const jP = fP.light ? function(PP) {
    return "placed" === PP.kind ? {
      name: "terrain",
      engine: (0, aR.L)(DP.d.WGSL),
      pack: (0, aR.Y)(DP.d.WGSL)
    } : PP.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, aR.I)(DP.d.WGSL),
      pack: (0, aR.S)(DP.d.WGSL)
    } : null
  }(JP) : null;
  if (jP && (IP = kl(IP, jP.engine, jP.pack, `${jP.name} light`), "placed" !== sP && Fl(SP))) {
    const PP = SP.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, DP.Nb)(DP.d.WGSL, "uEntityLightLevels") : (0, DP.Yb)(DP.d.WGSL, "aLightLevels");
    GP.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${aR.e}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, aR.U)(DP.d.WGSL, PP)])
  }
  return {
    vertexCode: GP,
    fragmentCode: IP
  }
}

function el(PP, JP, RP, AP) {
  return cA(PP, JP, RP, AP, "model")
}
const dl = "\t@builtin(position) position: vec4f,\n";

function Kl(PP, JP) {
  const RP = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(PP)[0];
  return `${RP}${JP}${PP.slice(RP.length)}`
}

function Bl(PP, JP, RP) {
  let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: fP
  } = JP, sP = kA(JP, AP), {
    kind: SP,
    defines: GP
  } = RP, lP = function(PP, JP) {
    var RP, AP, fP, sP;
    const {
      defines: SP
    } = JP, GP = Yl(JP), lP = !!SP.FOG, wP = Wl(SP), IP = null !== (RP = null === GP || void 0 === GP ? void 0 : GP.enchantTier) && void 0 !== RP ? RP : ml(PP, JP) ? "fragmentInputs.vPackEnchantTier" : "0u", gP = "lifeform" === JP.kind && !SP.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (AP = null === GP || void 0 === GP ? void 0 : GP.vertexFlags) && void 0 !== AP ? AP : il(JP),
      vertexLocalPosition: Hl(JP),
      flags: null !== (fP = null === GP || void 0 === GP ? void 0 : GP.flags) && void 0 !== fP ? fP : il(JP),
      normal: "normalW",
      alpha: gP ? "alpha * baseColor.a" : "alpha",
      alphaOut: gP ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: lP ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: lP ? "1.0 - fog" : "0.0",
      enchantTier: IP,
      enchantColour: wP ? `${Zl}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: Ol(PP, JP) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: cl(PP, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: rl(JP),
      glow: null !== (sP = JP.glow) && void 0 !== sP ? sP : null
    }
  }(JP, RP), wP = PP.material.slots.has("uAnimDataPerTex"), IP = PP.textures.filter((PP => /^textureAtlas\d+$/.test(PP.name))).length, gP = RP.atlas && IP > 0 ? {
    count: IP,
    layers: RP.atlas.layers,
    width: RP.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: wP ? (JP, RP) => of(JP, RP, function(PP) {
      const JP = PP.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        cg: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: PP => `uniforms.uAnimDataPerTex[${PP}]${JP}`
      }
    }(PP)) : null,
    ownLayer: wP && JP.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, jP = "placed" === SP ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", vP = null !== gP && void 0 !== gP ? gP : ol(RP), yP = function(PP, RP, AP) {
    let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const sP = `${eA(JP,RP)}${ZR(JP.sky,AP,JP.stars)}${fP}${tA(PP,JP.code)}`;
    return `${(0,oJ.F)()}${sP}${XA}${jP}${JP.code}`
  };
  let {
    vertex: zP,
    fragment: pP
  } = PP;
  null !== gP && void 0 !== gP && gP.ownLayer && (zP = el(zP, MA(zl).trim(), MA(zl, !0).trim(), "texture word"));
  const xP = EA(fP, lP);
  if (xP) {
    const PP = Dl(JP, RP, "vertex") ? `\tbloxdSpCell = ${nl};\n` : "";
    zP = el(zP, jl, `${PP}${xP.slice(1)}${jl}`, "vertex")
  }
  const LP = `${LR(JP.sky,"input.position.xy")}${dA(JP,sP,function(PP,JP){return JP.TWOSIDEDLIGHTING?PP:`select(-(${PP}), ${PP}, fragmentInputs.frontFacing)`}(lP.normal,GP),lP.flags)}${uA(fP,JP.strict,JP.program,vP,lP)}`;
  LP && (pP = el(pP, vl, `${LP.slice(1)}${vl}`, "surface")), sP && JP.sunShadow && !GP.TWOSIDEDLIGHTING && (pP = el(pP, dl, `${dl}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const HP = Rf(fP);
  if (HP) {
    const PP = Jf(fP, Fl(GP), !0, lP);
    pP = el(pP, yl, `${PP}${HP.slice(1)}${yl}`, "light")
  }
  const ZP = Nl(JP, RP) ? CA : "";
  return {
    ...PP,
    vertex: Kl(zP, yP(gP, !1, !1, ZP)),
    fragment: Kl(pP, yP(vP, sP, !0))
  }
}
class Ql {
  constructor(PP, JP) {
    this.resources = PP, this.epoch = JP, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const PP of this.instances.values()) PP.released = !0, this.resources.destroyBuffer(PP.buffer);
    this.instances.clear()
  }
}

function Cl(PP) {
  return PP.failed && null !== PP.packGroup
}
class Ml {
  constructor(PP, JP, RP) {
    let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Pl,
      fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new EG;
    this.device = PP, this.resources = JP, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.QRP = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new fS, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new YS((PP => this.modelSlot(PP).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, rJ.c)("Lite: "), this.renderStates = new nS(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (PP, JP) => this.keepSteady(PP, JP), this.lists = void 0, this.slotCount = 0, this.QRP = AP, this.modelMeshes = fP, this.lists = new sS(fP, AP, this, this.warnOnce), this.earthSkyDraws = new eG(this, PP, JP), this.drawDefines = new xS(JP, this.warnOnce, ((PP, JP, RP) => this.programWithModel(PP, JP, RP)), Cl), this.vertexLayouts = new OS(JP, PP.limits, this.warnOnce), this.sceneLayout = TJ(PP), this.frameLayout = PP.createBindGroupLayout({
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
    }), this.frameBuffer = PP.createBuffer({
      label: "meshes-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.meshSlots = new MG(PP, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = PP.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new Al(PP, new MG(PP, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (PP, JP, RP) => this.pipelineFor(PP, JP, RP),
      pipelineCompiling: (PP, JP) => !PP.program.failed && !1 !== this.pipelines.get(`${PP.pipelineKey}|${JP}`),
      sceneGroup: PP => {
        const JP = RP(PP);
        return JP || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), JP
      }
    }), JP.onDestroy = PP => {
      this.thinBundle.resourceDestroyed(PP)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(PP, JP, RP) {
    let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const fP = {
      order: PP,
      isTransparent: JP,
      _direct: !JP,
      bind: (PP, JP) => this.createBinding(fP, JP, RP, AP)
    };
    return fP
  }
  get pipelinesCompiling() {
    var PP;
    return this.compiling + (null !== (PP = this.skyCells) && void 0 !== PP && PP.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(PP) {
    var JP;
    null === (JP = this.earthSkyDraws.earthSkyLut) || void 0 === JP || JP.encode(PP)
  }
  prepare(PP, JP, RP) {
    var AP, fP, sP;
    let SP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = JP, this.drawDefines.view = JP, this.thinBundle.mY(), this.writeFrameUniforms();
    const GP = null !== (AP = null === SP || void 0 === SP ? void 0 : SP.defineFor("model")) && void 0 !== AP ? AP : 0;
    this.drawDefines.modelPackVariant = GP, this.earthSkyDraws.skyPackVariant = null !== (fP = null === SP || void 0 === SP ? void 0 : SP.defineFor("sky")) && void 0 !== fP ? fP : 0, !SP || 0 === GP && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new kG(this.device, SP.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(SP, JP.eye, SP.bz()), this.refreshSkyPackGroups()), (0 !== (null !== (sP = null === SP || void 0 === SP ? void 0 : SP.skyCellsCodeId()) && void 0 !== sP ? sP : 0) || this.skyCells) && (this.skyCells ??= new QG(this.device), this.skyCells.update(SP)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const lP = PP.activeCamera;
    this.QRP.select(lP, this.keepSteadyBase), this.modelMeshes.select(lP, JP), this.lists.collect(PP), RP && this.earthSkyDraws.pushEarthSky(RP, PP.iblIntensity), this.thinBundle.Og(), this.uploadMeshSlots()
  }
  pushDraws(PP, JP, RP, AP, fP, sP) {
    let SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const GP = sP.length;
    for (let lP = 0; lP < RP; lP++) {
      const RP = JP[lP];
      let GP = this.retainedDraw(PP, RP, AP, fP);
      if (void 0 === GP && (GP = this.drawFor(PP, RP, AP, fP), this.retain(RP, GP)), GP) {
        const PP = RP.owner,
          JP = SP ? SP[lP] : -1;
        GP.slotOffset = JP < 0 ? this.writeMeshSlot(PP.getWorldMatrix().m, PP.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[JP], 16 * JP), sP.push(GP)
      }
    }
    return sP.length - GP
  }
  bundleDraws(PP, JP, RP) {
    let AP = 0;
    for (const fP of JP) {
      let JP = this.retainedDraw(PP, fP, RP, !1);
      const sP = void 0 !== JP;
      if (void 0 === JP && (JP = this.drawFor(PP, fP, RP, !1), this.retain(fP, JP)), JP) {
        const PP = fP.owner,
          RP = this.thinBundle.add(fP, JP, PP.getWorldMatrix().m, PP.visibility);
        sP && this.steadyFrom(fP, JP, RP), AP++
      }
    }
    return AP
  }
  steadyFrom(PP, JP, RP) {
    const AP = PP.owner,
      fP = this.QRP.base(AP),
      sP = AP.material,
      {
        drawState: SP,
        instance: GP
      } = JP.inputs.retained;
    if (!fP || !sP || 1 !== PP.parts.materials.length || tG(PP) !== sP) return;
    const lP = fP.steady ??= {
      unit: PP,
      material: sP,
      visibility: 1,
      draw: JP,
      record: RP,
      drawState: SP,
      instance: GP,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    lP.unit = PP, lP.material = sP, lP.visibility = AP.visibility, lP.draw = JP, lP.record = RP, lP.drawState = SP, lP.instance = GP, lP.bindGroup = GP.bindGroup, lP.gpuVersion = this.resources.gpuBuffersVersion, lP.fitInstances = JP.inputs.fitInstances, lP.worldFlag = AP.getWorldMatrix().updateFlag, lP.handedFrame = this.frame
  }
  keepSteady(PP, JP) {
    const RP = PP.steady;
    if (RP.handedFrame !== this.frame - 1 || (this.frame + RP.phase) % 8 === 0) return !1;
    const AP = PP.mesh,
      {
        unit: fP,
        draw: sP,
        instance: SP,
        drawState: GP
      } = RP,
      lP = AP.forcedInstanceCount || AP.bRP;
    if (!AP.isVisible || AP.EIP || AP.visibility !== RP.visibility || 0 === (AP.layerMask & JP.layerMask) || AP.material !== RP.material || 0 !== AP.renderingGroupId || AP.hasVertexAlpha || !this.drawDefines.definesHold(GP, fP, GP.instancing) || RP.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(sP.inputs, fP, GP.instancing, sP.program) || sP.program.failed || SP.released || lP <= 0 || lP > RP.fitInstances) return !1;
    if (SP.frame !== this.frame && this.bindMaterial(SP, this.modelUniforms.refreshModelUniforms(AP.YM(), SP, SP.model, this.view)), !SP.bindable || SP.bindGroup !== RP.bindGroup) return !1;
    const wP = AP.computeWorldMatrix(),
      IP = wP.updateFlag !== RP.worldFlag;
    return RP.worldFlag = wP.updateFlag, sP.instances = lP, this.thinBundle.addAgain(RP.record, sP, IP ? wP.m : null, RP.visibility), RP.handedFrame = this.frame, this.QRP.drawn++, !0
  }
  retainedDraw(PP, JP, RP, AP) {
    const fP = this.inputs.get(JP),
      sP = null === fP || void 0 === fP ? void 0 : fP.retained;
    if (!fP || !sP) return;
    const {
      drawState: SP,
      program: GP,
      instance: lP,
      instancing: wP
    } = sP, IP = JP.owner;
    if (IS(IP) !== wP) return;
    const gP = this.instanceCount(IP, wP);
    if (gP <= 0) return null;
    if (lP.released || GP.failed || SP.program !== GP || !this.drawDefines.programCurrent(SP, JP, wP, RP) || !this.inputsStamped(fP, JP, wP, GP) || IP.isUnIndexed !== sP.unIndexed || this.indexKey(JP) !== sP.indexData) return;
    if (sP.indexBuffer && sP.gpuVersion !== this.resources.gpuBuffersVersion) {
      const PP = this.resources.gpuBuffer(sP.indexData);
      if (!PP) return;
      sP.indexBuffer = PP, sP.gpuVersion = this.resources.gpuBuffersVersion
    }
    let jP = !1;
    if (lP.frame !== this.frame && (jP = this.modelUniforms.refreshModelUniforms(PP, lP, lP.model, this.view)), !this.bindMaterial(lP, jP) || !this.withGpuBuffers(fP) || !this.instanceBuffersFit(IP.name, fP, gP)) return null;
    const vP = this.makeDraw(GP, fP, this.renderStates.renderState(SP.model, IP, AP, fP.state), lP, gP);
    return this.setRange(vP, JP, sP.indexBuffer, sP.indexData), vP
  }
  retain(PP, JP) {
    const RP = this.drawDefines.drawStates.get(PP);
    if (!JP || !RP || RP.program !== JP.program) {
      const JP = this.inputs.get(PP);
      return void(JP && (JP.retained = null))
    }
    const AP = PP.owner,
      fP = RP.instancing,
      sP = this.indexKey(PP),
      SP = JP.inputs.retained;
    SP ? (SP.drawState = RP, SP.instancing = fP, SP.program = JP.program, SP.instance = JP.material, SP.indexData = sP, SP.unIndexed = AP.isUnIndexed, SP.indexBuffer = JP.indexBuffer, SP.gpuVersion = this.resources.gpuBuffersVersion) : JP.inputs.retained = {
      drawState: RP,
      instancing: fP,
      program: JP.program,
      instance: JP.material,
      indexData: sP,
      unIndexed: AP.isUnIndexed,
      indexBuffer: JP.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(PP, JP, RP, AP) {
    const fP = JP.owner,
      sP = tG(JP);
    if (!sP) return null;
    const SP = sP.getClassName();
    let GP = null;
    if (function(PP) {
        return "LinesMesh" === PP.getClassName()
      }(fP)) {
      if (! function(PP) {
          return "ShaderMaterial" === PP.getClassName() && "color" === PP.shaderPath
        }(sP)) return this.warnOnce(`lines:${SP}`, `A LinesMesh with a ${SP} is not drawn yet (${sP.name})`), null;
      GP = fP
    } else if ("StandardMaterial" !== SP && "LiteMaterial" !== SP) return this.warnOnce(`class:${SP}`, `${SP} is not drawn yet (${sP.name})`), null;
    const lP = IS(fP),
      wP = this.instanceCount(fP, lP);
    if (wP <= 0) return null;
    const IP = GP ? this.lineProgramFor(fP, RP, lP) : this.drawDefines.programFor(PP, JP, sP, RP, lP);
    if (!IP || IP.failed) return null;
    const gP = GP ? null : this.drawDefines.drawStates.get(JP).model,
      jP = gP ? this.modelInstance(gP, IP) : this.materialInstance(fP, IP);
    let vP = !1;
    if (jP.frame !== this.frame && (GP ? LP(jP.ubo, GP) : vP = this.modelUniforms.refreshModelUniforms(PP, jP, jP.model, this.view)), !this.bindMaterial(jP, vP)) return null;
    const yP = this.meshInputs(JP, IP, lP);
    if (!yP || !this.instanceBuffersFit(fP.name, yP, wP)) return null;
    const zP = this.indexKey(JP);
    let pP = null;
    if (zP && !fP.isUnIndexed && (pP = this.resources.gpuBuffer(zP), !pP)) return null;
    const xP = this.renderStates.renderState(null !== gP && void 0 !== gP ? gP : sP, fP, AP, yP.state, GP ? "line-list" : "triangle-list"),
      HP = this.makeDraw(IP, yP, xP, jP, wP);
    return this.setRange(HP, JP, pP, zP), HP
  }
  indexKey(PP) {
    const JP = zS(PP);
    return JP ? this.resources.modelIndex(JP) : null
  }
  setRange(PP, JP, RP, AP) {
    RP && (PP.indexBuffer = RP, PP.indexFormat = this.resources.indexFormat(AP));
    const fP = 4 * JP.range + (RP ? 0 : 2);
    PP.unit = JP, PP.first = JP.parts.Dp[fP], PP.count = JP.parts.Dp[fP + 1]
  }
  makeDraw(PP, JP, RP, AP, fP) {
    JP.state !== RP && (JP.state = RP, JP.pipelineKey = `${PP.id}|${JP.layout.key}|${RP.key}`, JP.pipeline = null);
    const sP = JP.draw ??= {
      program: PP,
      inputs: JP,
      pipelineKey: "",
      layout: JP.layout,
      state: RP,
      material: AP,
      slotOffset: 0,
      vertexBuffers: JP.buffers,
      vertexOffsets: JP.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: fP,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return sP.program = PP, sP.pipelineKey = JP.pipelineKey, sP.state = RP, sP.material = AP, sP.vertexOffsets = JP.offsets, sP.indexBuffer = null, sP.instances = fP, sP
  }
  instanceCount(PP, JP) {
    switch (JP) {
      case "thin":
        return PP.forcedInstanceCount || PP.bRP;
      case "instanced":
        return this.prepareInstances(PP);
      case "none":
        return 1
    }
  }
  prepareInstances(PP) {
    const JP = function(PP, JP) {
      const RP = JP._userInstancedBuffersStorage,
        AP = PP.batchUploads.get(JP);
      if (AP) {
        var fP;
        if (AP.layout === (null !== (fP = null === RP || void 0 === RP ? void 0 : RP.interleavedKinds) && void 0 !== fP ? fP : null)) return AP;
        AP.release()
      }
      return new vJ(PP, JP, RP)
    }(this.resources, PP);
    return JP.frame !== this.frame && JP.pack(PP, this.modelMeshes.instanceBatch(PP), this.modelMeshes.worlds, this.frame), JP.count
  }
  programWithModel(PP, JP, RP) {
    const AP = this.modelSlot(PP),
      fP = LS(AP, PP, RP),
      sP = this.drawDefines.modelPackKind(PP),
      SP = sP ? function(PP, JP, RP, AP) {
        const fP = (0, aP.z)(PP, TP.h.name),
          sP = [];
        for (const {
            feature: lP,
            state: wP,
            active: IP
          }
          of PP.features) {
          var SP, GP;
          const PP = IP ? null === (SP = (GP = (0, XJ.g)(lP)).xy) || void 0 === SP ? void 0 : SP.call(GP, wP) : void 0;
          PP && sP.push(PP)
        }
        return {
          kind: JP,
          atlas: null !== fP && void 0 !== fP && fP.active ? (0, TP.e)(fP.state) : null,
          defines: RP,
          ...al(sP, AP)
        }
      }(PP, sP, JP, AP.fragmentCode) : null;
    if (SP && function(PP) {
        const JP = PP.defines;
        return (null === PP.atlas || !!JP.DIFFUSE && 1 === JP.DIFFUSEDIRECTUV) && !!JP.NORMAL && !JP.REFLECTION && !JP.EMISSIVEASILLUMINATION && !JP.LINKEMISSIVEWITHDIFFUSE
      }(SP)) {
      const RP = this.modelPackProgram(PP, JP, `${fP}#${sP}#sp${this.drawDefines.modelPackVariant}`, AP, SP);
      if (RP && !RP.failed) return RP
    }
    return this.programOnce(fP, "standard", null, `a program for ${PP.name}`, (() => zs({
      defines: jS(JP),
      vertexCode: AP.vertexCode,
      fragmentCode: AP.fragmentCode,
      pluginUniforms: AP.pluginUniforms
    })))
  }
  programOnce(PP, JP, RP, AP, fP) {
    const sP = this.programs.get(PP);
    if (sP || this.unbuildable.has(PP)) return null !== sP && void 0 !== sP ? sP : null;
    let SP;
    try {
      SP = fP()
    } catch (GP) {
      return this.unbuildable.add(PP), this.warnOnce(`build:${PP}`, `could not build ${AP}: ${String(GP)}`), null
    }
    return this.createProgram(PP, SP, JP, RP)
  }
  refreshSkyPackGroups() {
    const PP = this.shaderPackSky;
    if (!PP || PP.version === this.packSkyVersion) return;
    this.packSkyVersion = PP.version;
    let JP = !1;
    for (const RP of this.programs.values()) {
      const PP = RP.packParts;
      null !== PP && void 0 !== PP && PP.sky && (RP.packGroup = this.packInputs.bindGroupFor(null, PP.sunShadow, null, PP.sky, PP.noise, PP.cells), JP = !0)
    }
    JP && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(PP, JP, RP, AP, fP) {
    const sP = this.drawDefines.modelPackVariant,
      SP = {
        depth: !1,
        sunShadow: XG(sP, !!this.sunShadow),
        sky: oG(sP),
        noise: NG(sP),
        cells: cG(sP)
      };
    return this.programOnce(RP, `standard-sp${sP}`, SP, `a shader pack program for ${PP.name}, which draws without the pack`, (() => {
      const PP = function(PP) {
          return (0, NJ.e)(PP, "model")
        }(sP),
        RP = ql(PP, fP, AP.vertexCode, AP.fragmentCode);
      return Bl(zs({
        defines: jS(JP),
        ...RP,
        pluginUniforms: AP.pluginUniforms
      }), PP, fP, !!this.sunShadow)
    }))
  }
  lineProgramFor(PP, JP, RP) {
    const AP = xP(PP, RP, JP, this.view);
    let fP = this.linePrograms.get(AP);
    var sP;
    return fP || (fP = this.createProgram(`lines#${AP}`, (sP = function(PP) {
      const JP = new Map;
      for (let RP = 0; RP < wP.length; RP++) PP & 1 << RP && JP.set(wP[RP], !0);
      return JP
    }(AP), Hs({
      defines: sP,
      vertex: xs,
      fragment: Ls,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(AP, fP)), fP
  }
  createProgram(PP, JP, RP) {
    let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const fP = this.nextProgramId++,
      sP = `${RP}-${fP}`,
      SP = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      GP = [{
        binding: 0,
        visibility: SP,
        buffer: {
          type: "uniform"
        }
      }];
    for (const IP of JP.textures) GP.push({
      binding: IP.binding,
      visibility: SP,
      texture: {
        viewDimension: IP.dimension
      }
    }), GP.push({
      binding: IP.samplerBinding,
      visibility: SP,
      sampler: {}
    });
    const lP = this.device.createBindGroupLayout({
        label: sP,
        entries: GP
      }),
      wP = {
        key: PP,
        id: fP,
        kind: RP,
        program: JP,
        vertex: this.device.createShaderModule({
          label: `${sP}-vertex`,
          code: JP.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${sP}-fragment`,
          code: JP.fragment
        }),
        materialLayout: lP,
        pipelineLayout: this.device.createPipelineLayout({
          label: sP,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, lP, ...AP ? [OG(this.device, AP)] : []]
        }),
        packGroup: AP ? this.packInputs.bindGroupFor(null, AP.sunShadow, null, AP.sky, AP.noise, AP.cells) : null,
        packParts: AP,
        failed: !1
      };
    return this.programs.set(PP, wP), wP
  }
  writeFrameUniforms() {
    const PP = this.frameUniforms;
    aS(this.view, PP), this.device.queue.writeBuffer(this.frameBuffer, 0, PP)
  }
  materialInstance(PP, JP) {
    let RP = this.materials.get(PP);
    if (!RP) {
      const JP = new Map;
      this.materials.set(PP, JP);
      const {
        resources: AP,
        materials: fP
      } = this;
      PP.PU.addOnce((() => {
        for (const PP of JP.values()) PP.released = !0, AP.destroyBuffer(PP.buffer);
        fP.delete(PP)
      })), RP = JP
    }
    let AP = RP.get(JP.key);
    return AP || (AP = this.newMaterialInstance(PP, null, JP), RP.set(JP.key, AP)), AP
  }
  modelInstance(PP, JP) {
    const RP = this.modelSlot(PP);
    let AP = RP.instances.get(JP.key);
    return AP || (AP = this.newMaterialInstance(PP, PP, JP), RP.instances.set(JP.key, AP)), AP
  }
  modelSlot(PP) {
    var JP;
    let RP = PP.gpu[iP.c.lite];
    return (null === (JP = RP) || void 0 === JP ? void 0 : JP.epoch) !== this.resources.epoch && (RP = new Ql(this.resources, this.resources.epoch), PP.gpu[iP.c.lite] = RP), RP
  }
  newMaterialInstance(PP, JP, RP) {
    const AP = RP.program.material.floats,
      fP = new Float32Array(AP),
      sP = new Map;
    return {
      owner: PP,
      model: JP,
      program: RP,
      data: fP,
      uploaded: new Float32Array(AP).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${PP.name}-uniforms`,
        size: Math.max(16, 4 * AP),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: sP,
      ubo: new hS(RP.program.material.slots, fP, sP),
      bindGroup: null,
      bound: new Array(2 * RP.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(PP) {
    const {
      data: JP,
      uploaded: RP
    } = PP;
    for (let AP = 0; AP < JP.length; AP++)
      if (JP[AP] !== RP[AP]) return RP.set(JP), void this.device.queue.writeBuffer(PP.buffer, 0, JP)
  }
  bindMaterial(PP, JP) {
    return PP.frame !== this.frame && (PP.frame = this.frame, JP || this.uploadIfChanged(PP), PP.bindable = this.bindTextures(PP)), PP.bindable
  }
  bindTextures(PP) {
    const {
      program: JP,
      bound: RP
    } = PP, AP = JP.program.textures;
    let fP = !PP.bindGroup,
      sP = !0;
    for (let SP = 0; SP < AP.length; SP++) {
      const JP = PP.textures.get(AP[SP].name),
        GP = JP ? this.resources.boundTexture(JP) : null;
      GP ? RP[2 * SP] === GP.view && RP[2 * SP + 1] === GP.sampler || (RP[2 * SP] = GP.view, RP[2 * SP + 1] = GP.sampler, fP = !0) : (JP || PP.ubo.expected.has(AP[SP].name) || this.warnOnce(`texture:${PP.owner.name}:${AP[SP].name}`, `${PP.owner.name} has no ${AP[SP].name}`), sP = !1)
    }
    if (!sP) return fP && (PP.bindGroup = null), !1;
    if (fP) {
      const fP = [{
        binding: 0,
        resource: {
          buffer: PP.buffer
        }
      }];
      for (let PP = 0; PP < AP.length; PP++) fP.push({
        binding: AP[PP].binding,
        resource: RP[2 * PP]
      }), fP.push({
        binding: AP[PP].samplerBinding,
        resource: RP[2 * PP + 1]
      });
      PP.bindGroup = this.device.createBindGroup({
        label: `${PP.owner.name}-material`,
        layout: JP.materialLayout,
        entries: fP
      })
    }
    return !0
  }
  writeMeshSlot(PP, JP) {
    let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, PP, JP, RP), this.slotCount++ * Mf
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(PP, JP, RP, AP, fP) {
    let sP = this.inputs.get(PP);
    if (!sP || sP.program !== AP || !rS(JP, sP, this.resources, fP)) {
      var SP;
      if (sP = null !== (SP = this.vertexLayouts.resolveInputs(JP, RP, AP, fP)) && void 0 !== SP ? SP : void 0, !sP) return null;
      this.inputs.set(PP, sP)
    }
    return this.withGpuBuffers(sP)
  }
  meshInputs(PP, JP, RP) {
    const AP = this.inputs.get(PP);
    if (AP && this.inputsStamped(AP, PP, RP, JP)) return this.withGpuBuffers(AP);
    const fP = PP.owner,
      sP = zS(PP),
      SP = this.vertexInputs(PP, fP, fP.name, JP, sP);
    return SP && (SP.geometry = pS(PP), SP.instanceLayout = this.drawDefines.instanceLayout(fP, RP)), SP
  }
  inputsStamped(PP, JP, RP, AP) {
    return function(PP, JP, RP, AP) {
      return PP.program === RP && PP.geometry === pS(JP) && PP.instanceLayout === AP
    }(PP, JP, AP, this.drawDefines.instanceLayout(JP.owner, RP))
  }
  withGpuBuffers(PP) {
    return Gl(PP, this.resources, this.zeroBuffer) ? PP : null
  }
  instanceBuffersFit(PP, JP, RP) {
    const AP = wl(JP, RP, this.resources, this.zeroBuffer);
    if (AP) {
      const fP = JP.ends[AP.index] - JP.offsets[AP.index] + JP.hK[AP.index];
      return this.warnOnce(`overrun:${PP}`, `${PP} draws ${RP} instances from a ${fP}-byte buffer (${AP.needed} needed)`), !1
    }
    return !0
  }
  createBinding(PP, JP, RP, AP) {
    const fP = `${JP._colorFormat}|${JP._depthStencilFormat}|${JP._depthCompare}|${JP._sampleCount}`,
      sP = WJ(this.device, JP);
    if (PP === this.skyLastRenderable) {
      let RP = null;
      return {
        renderable: PP,
        pipeline: sP,
        draw: PP => RP ? this.drawSky(PP, JP, fP, RP) : 0,
        update: PP => {
          RP = PP
        }
      }
    }
    return {
      renderable: PP,
      pipeline: sP,
      draw: PP => (AP ? AP.execute(PP, JP, fP) : 0) + this.drawList(PP, JP, fP, RP)
    }
  }
  drawSky(PP, JP, RP, AP) {
    const fP = this.skyCovered(JP, RP, AP),
      sP = fP ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      SP = sP.length > 0;
    if (SP) {
      var GP;
      const RP = (null !== (GP = JP._depthCompare) && void 0 !== GP ? GP : hJ).startsWith("greater") ? 0 : 1;
      PP.setViewport(0, 0, AP.targetWidth, AP.targetHeight, RP, RP)
    }
    const lP = fP ? this.earthSkyDraws.skyBodyCover.draw(PP, (AP => this.drawList(PP, JP, RP, AP))) : this.drawList(PP, JP, RP, sP);
    return SP && PP.setViewport(0, 0, AP.targetWidth, AP.targetHeight, 0, 1), lP
  }
  skyCovered(PP, JP, RP) {
    const AP = this.earthSkyDraws.skyBodyCover,
      fP = AP.needs.length > 0 && AP.fits(RP);
    if (!fP && !AP.aheadOn(RP)) return !1;
    for (const GP of this.lists.skyDraws) this.readyDraw(GP, PP, JP);
    let sP = fP;
    for (const GP of AP.needs) sP = null !== this.pipelineFor(GP, PP, JP) && sP;
    let SP = !0;
    for (const GP of AP.warms) SP = this.settledOn(GP, PP, JP) && SP;
    for (const GP of AP.dusk) SP = this.settledOn(GP, PP, JP) && SP;
    return AP.warmedOn(JP, SP), sP
  }
  settledOn(PP, JP, RP) {
    return null !== this.pipelineFor(PP, JP, RP) || PP.program.failed || !1 === this.pipelines.get(`${PP.pipelineKey}|${RP}`)
  }
  drawList(PP, JP, RP, AP) {
    let fP = 0;
    const sP = this.binder;
    sP.reset();
    for (const SP of AP) {
      const AP = this.readyDraw(SP, JP, RP);
      AP && (sP.bind(PP, AP, AP.inputs.pipeline, this.meshSlots.bindGroup, AP.slotOffset), AP.indexBuffer ? PP.drawIndexed(AP.count, AP.instances, AP.first, 0, 0) : PP.draw(AP.count, AP.instances, AP.first, 0), fP++)
    }
    return fP
  }
  awaitsCells(PP) {
    var JP;
    return !(null === (JP = PP.packParts) || void 0 === JP || !JP.cells) && ! function(PP) {
      var JP;
      return null !== (JP = KG.get(PP)) && void 0 !== JP && JP
    }(this.device)
  }
  readyDraw(PP, JP, RP) {
    const AP = PP.whileCompiling && this.readyDraw(PP.whileCompiling, JP, RP),
      fP = !!this.pipelineFor(PP, JP, RP) && (!PP.needs || !!this.pipelineFor(PP.needs, JP, RP));
    return PP.warms && this.pipelineFor(PP.warms, JP, RP), fP ? PP : AP
  }
  pipelineFor(PP, JP, RP) {
    var AP, fP;
    if (PP.program.failed) return null;
    const sP = this.awaitsCells(PP.program),
      SP = PP.inputs;
    if (SP.pipeline && SP.pipelineTarget === RP) return sP ? null : SP.pipeline;
    const GP = `${PP.pipelineKey}|${RP}`,
      lP = this.pipelines.get(GP);
    if (void 0 !== lP) return lP && (SP.pipeline = lP, SP.pipelineTarget = RP), sP ? null : lP || null;
    this.pipelines.set(GP, null);
    const {
      program: wP,
      layout: IP,
      state: gP
    } = PP;
    let jP;
    gP.canvasAlphaOne && (jP = {
      [zJ]: 1
    }), gP.gateOpen && (jP = {
      ...jP,
      [Ws]: 1
    });
    const vP = {
      label: `standard-${wP.id}`,
      layout: wP.pipelineLayout,
      vertex: {
        module: wP.vertex,
        entryPoint: "main",
        buffers: IP.buffers
      },
      fragment: LJ({
        module: wP.fragment,
        entryPoint: "main",
        constants: jP
      }, JP, gP.blend, gP.colourWrite, gP.blendAlpha),
      depthStencil: JP._depthStencilFormat ? {
        format: JP._depthStencilFormat,
        depthCompare: null !== (AP = null !== (fP = gP.depthCompare) && void 0 !== fP ? fP : JP._depthCompare) && void 0 !== AP ? AP : hJ,
        depthWriteEnabled: gP.depthWrite,
        depthBias: gP.depthBias,
        depthBiasSlopeScale: gP.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: JP._sampleCount
      },
      primitive: {
        topology: gP.topology,
        frontFace: gP.frontFace,
        cullMode: gP.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(vP).then((PP => {
      this.compiling--, this.pipelines.set(GP, PP)
    }), (PP => {
      this.compiling--, this.reportFailure(wP, GP, PP)
    })), null
  }
  forEachSunShadowCaster(PP) {
    const JP = this.caster,
      RP = (RP, AP, fP) => {
        const sP = RP.unit && function(PP) {
          const JP = PP.material.model;
          return null !== JP && (JP.lifeform || JP.item) && JP.castsSunShadow && "triangle-list" === PP.state.topology
        }(RP) ? zS(RP.unit) : null;
        if (!sP) return;
        const SP = RP.unit.owner;
        switch (JP.geometry = sP, JP.skip = SP.noSunShadowVertices, JP.indexed = null !== RP.indexBuffer, JP.first = RP.first, JP.count = RP.count, JP.dg = AP, JP.worldAt = fP, JP.instances = null, JP.instanceCount = 1, JP.thin = !1, IS(SP)) {
          case "thin": {
            const PP = SP._thinInstanceDataStorage.matrixData;
            if (!PP) return;
            JP.instances = PP, JP.instanceCount = Math.min(RP.instances, PP.length / 16), JP.thin = !0;
            break
          }
          case "instanced": {
            const PP = this.resources.batchUploads.get(SP);
            if (!PP || PP.frame !== this.frame || !this.writeBatchCasters(PP)) return;
            break
          }
        }
        PP(JP)
      };
    for (const AP of this.lists.opaqueDraws) RP(AP, this.meshSlots.data, AP.slotOffset / 4);
    this.thinBundle.forEachDrawn(RP)
  }
  writeBatchCasters(PP) {
    const {
      caster: JP
    } = this, RP = PP.packedMatrices, AP = PP.count;
    JP.instances = RP, JP.instanceCount = AP;
    let fP = -1;
    for (let sP = 0; sP < AP; sP++) {
      const JP = Ul(PP.packedRowMesh(sP));
      JP && fP < 0 ? (this.casterWorlds.length < 16 * AP && (this.casterWorlds = new Float32Array(RP.length)), this.casterWorlds.set(RP.subarray(0, 16 * sP)), fP = sP) : !JP && fP >= 0 && (this.casterWorlds.set(RP.subarray(16 * sP, 16 * sP + 16), 16 * fP), fP++)
    }
    return fP >= 0 && (JP.instances = this.casterWorlds, JP.instanceCount = fP), JP.instanceCount > 0
  }
  async reportFailure(PP, JP, RP) {
    const AP = [];
    let fP = !0;
    for (const [sP, SP] of [
        ["vertex", PP.vertex],
        ["fragment", PP.fragment]
      ]) {
      const PP = await SP.getCompilationInfo();
      for (const JP of PP.messages) fP &&= "error" !== JP.type, AP.push(`${sP}:${JP.lineNum}:${JP.linePos} ${JP.type}: ${JP.message}`)
    }
    if (fP && !PP.packGroup) return this.pipelines.set(JP, !1), console.error(`Lite: pipeline ${JP} failed`, RP), void IJ(this.device, "mesh", PP.kind, RP);
    PP.failed || (PP.failed = !0, console.error(`Lite: program ${PP.id} failed`, RP, AP.join("\n"), {
      program: PP.program,
      key: PP.key
    }), IJ(this.device, "mesh", PP.kind, RP, fP ? null : AP[0]))
  }
}

function Ul(PP) {
  var JP, RP;
  const AP = null === (JP = PP.sE) || void 0 === JP || null === (RP = JP.aShaderPackItem) || void 0 === RP ? void 0 : RP.x;
  return void 0 !== AP && 0 !== (AP & OJ.f)
}
var tl = RP(57742),
  bl = RP(57744),
  Vl = RP(57752),
  El = RP(57707);
const ul = [0, 3, 1, 4, 2, 5];

function Pw(PP, JP, RP, AP, fP) {
  const sP = RP[0].width;
  try {
    return fP ? function(PP, JP, RP) {
      const AP = (0, El.e)(PP, RP, RP, 6);
      for (let fP = 0; fP < 6; fP++)(0, El.i)(PP, AP, fP, JP[ul[fP]], {
        invertY: !1
      });
      return AP.texture
    }(PP, RP, sP) : function(PP, JP, RP, AP) {
      const fP = PP.createTexture({
        label: "sink-cube",
        size: {
          width: RP,
          height: RP,
          depthOrArrayLayers: 6
        },
        format: AP,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let sP = 0; sP < 6; sP++) PP.queue.copyExternalImageToTexture({
        source: JP[ul[sP]]
      }, {
        texture: fP,
        origin: {
          x: 0,
          y: 0,
          z: sP
        }
      }, {
        width: RP,
        height: RP
      });
      return fP
    }(JP, RP, sP, 1 === AP ? "r8unorm" : "rgba8unorm")
  } finally {
    Jw(RP)
  }
}

function Jw(PP) {
  for (const JP of null !== PP && void 0 !== PP ? PP : []) null === JP || void 0 === JP || JP.close()
}
async function Rw(PP) {
  const JP = [],
    RP = [];
  if (await Promise.all(PP.map(((PP, AP) => (JP[AP] = null, PP.then((PP => {
      JP[AP] = PP
    }), (PP => {
      RP.push(PP)
    })))))), RP.length > 0) throw Jw(JP), RP[0];
  return JP
}
class Aw {
  constructor(PP) {
    this.capacity = PP, this.starts = [], this.lengths = [], this.used = 0, PP > 0 && (this.starts.push(0), this.lengths.push(PP))
  }
  allocate(PP) {
    let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.capacity;
    const {
      starts: RP,
      lengths: AP
    } = this;
    for (let fP = 0; fP < RP.length && RP[fP] + PP <= JP; fP++) {
      if (AP[fP] < PP) continue;
      const JP = RP[fP];
      return AP[fP] === PP ? (RP.splice(fP, 1), AP.splice(fP, 1)) : (RP[fP] += PP, AP[fP] -= PP), this.used += PP, JP
    }
    return -1
  }
  free(PP, JP) {
    this.used -= JP;
    const RP = Math.min(PP + JP, this.capacity);
    RP > PP && this.release(PP, RP - PP)
  }
  take(PP, JP) {
    const {
      starts: RP,
      lengths: AP
    } = this;
    let fP = RP.length - 1;
    for (; fP >= 0 && RP[fP] > PP;) fP--;
    if (fP < 0 || PP + JP > RP[fP] + AP[fP]) throw new Error(`RangeAllocator: [${PP}, ${PP+JP}) is not free`);
    const sP = RP[fP] + AP[fP];
    RP[fP] === PP ? sP === PP + JP ? (RP.splice(fP, 1), AP.splice(fP, 1)) : (RP[fP] = PP + JP, AP[fP] = sP - PP - JP) : (AP[fP] = PP - RP[fP], sP > PP + JP && (RP.splice(fP + 1, 0, PP + JP), AP.splice(fP + 1, 0, sP - PP - JP))), this.used += JP
  }
  grow(PP) {
    const JP = this.capacity;
    this.capacity = PP, this.release(JP, PP - JP)
  }
  truncate(PP) {
    const {
      starts: JP,
      lengths: RP
    } = this;
    for (let AP = JP.length - 1; AP >= 0 && JP[AP] + RP[AP] > PP; AP--) JP[AP] >= PP ? (JP.splice(AP, 1), RP.splice(AP, 1)) : RP[AP] = PP - JP[AP];
    this.capacity = PP
  }
  release(PP, JP) {
    const {
      starts: RP,
      lengths: AP
    } = this;
    let fP = 0,
      sP = RP.length;
    for (; fP < sP;) {
      const JP = fP + sP >> 1;
      RP[JP] < PP ? fP = JP + 1 : sP = JP
    }
    const SP = fP,
      GP = SP > 0 && RP[SP - 1] + AP[SP - 1] === PP,
      lP = SP < RP.length && PP + JP === RP[SP];
    GP && lP ? (AP[SP - 1] += JP + AP[SP], RP.splice(SP, 1), AP.splice(SP, 1)) : GP ? AP[SP - 1] += JP : lP ? (RP[SP] = PP, AP[SP] += JP) : (RP.splice(SP, 0, PP), AP.splice(SP, 0, JP))
  }
}
const fw = 256;
class sw {
  constructor(PP, JP) {
    let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = PP, this.onReplaced = JP, this.mergeGap = RP, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.Dp = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const fP = Math.max(fw, Math.ceil(AP / fw) * fw);
    this.bytes = new Uint8Array(fP), this.words = new Uint32Array(this.bytes.buffer), this.Dp = new Aw(fP / fw)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(PP) {
    return Math.max(1, Math.ceil(PP / fw)) * fw
  }
  allocate(PP) {
    let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PP;
    const AP = sw.slotBytes(PP),
      fP = AP / fw;
    let sP = this.Dp.allocate(fP);
    sP < 0 && (this.grow(this.Dp.capacity + fP), sP = this.Dp.allocate(fP));
    const SP = sP * fw;
    return this.growTo(SP + Math.max(RP, AP)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, SP, SP + AP), JP && this.bytes.set(new Uint8Array(JP.buffer, JP.byteOffset, Math.min(JP.byteLength, AP)), SP), this.markDirty(SP, SP + AP), SP
  }
  growTo(PP) {
    const JP = Math.ceil(PP / fw);
    JP > this.Dp.capacity && this.grow(JP)
  }
  free(PP, JP) {
    this.freed.push(PP, JP)
  }
  write(PP, JP, RP, AP) {
    let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (AP <= 0) return;
    AP <= 1024 && 0 === (3 & (PP | RP | AP)) ? this.copyWords(PP >> 2, JP.buffer, RP >> 2, AP >> 2) : this.bytes.set(new Uint8Array(JP.buffer, RP, AP), PP);
    let sP = PP + AP;
    if (fP) {
      const JP = PP + 4 * Math.ceil(AP / 4);
      this.bytes.fill(0, sP, JP), sP = JP
    }
    this.markDirty(PP, sP)
  }
  copyWords(PP, JP, RP, AP) {
    let fP = this.sourceWords.get(JP);
    fP || (fP = new Uint32Array(JP, 0, JP.byteLength >> 2), this.sourceWords.set(JP, fP));
    const sP = this.words;
    for (let SP = 0; SP < AP; SP++) sP[PP + SP] = fP[RP + SP]
  }
  move(PP, JP, RP) {
    this.bytes.copyWithin(JP, PP, PP + RP), this.markDirty(JP, JP + RP)
  }
  flush() {
    for (const JP of this.retired) this.onReplaced(JP), JP.destroy();
    this.retired.length = 0;
    const PP = this.dirtyStarts.length;
    if (PP > 0) {
      const {
        dirtyStarts: JP,
        dirtyEnds: RP,
        order: AP
      } = this;
      AP.length = PP;
      for (let GP = 0; GP < PP; GP++) AP[GP] = GP;
      PP > 1 && AP.sort(((PP, RP) => JP[PP] - JP[RP]));
      const fP = this.mergeGap;
      let sP = JP[AP[0]],
        SP = RP[AP[0]];
      for (let GP = 1; GP < PP; GP++) {
        const PP = AP[GP];
        JP[PP] - SP <= fP ? SP = Math.max(SP, RP[PP]) : (this.send(sP, SP), sP = JP[PP], SP = RP[PP])
      }
      this.send(sP, SP), JP.length = 0, RP.length = 0
    }
    this.holding = !1
  }
  Og() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const PP = this.freed;
    for (let JP = 0; JP < PP.length; JP += 2) this.Dp.free(PP[JP] / fw, PP[JP + 1] / fw);
    PP.length = 0
  }
  send(PP, JP) {
    this.device.queue.writeBuffer(this.gpu, PP, this.bytes.buffer, PP, JP - PP);
    for (const RP of this.replaced) {
      const AP = Math.min(JP, RP.size);
      AP > PP && this.device.queue.writeBuffer(RP, PP, this.bytes.buffer, PP, AP - PP)
    }
  }
  markDirty(PP, JP) {
    PP &= -4, JP = JP + 3 & -4, this.holding ? (this.dirtyStarts.push(PP), this.dirtyEnds.push(JP)) : this.send(PP, JP)
  }
  grow(PP) {
    const JP = this.Dp.capacity,
      RP = Math.max(2 * JP, PP),
      AP = new Uint8Array(RP * fw);
    AP.set(this.bytes);
    const fP = this.gpu;
    this.gpu = this.createGpu(AP.byteLength), this.bytes = AP, this.words = new Uint32Array(AP.buffer), this.Dp.grow(RP), fP && (this.replaced.push(fP), this.onReplaced(fP)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, JP * fw)
  }
  createGpu(PP) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: PP,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function Sw(PP) {
  return Array.isArray(PP) ? new Float32Array(PP) : PP
}

function Gw(PP, JP, RP, AP, fP) {
  const sP = MP(fP),
    SP = Math.min(fP, AP.byteLength);
  if (sP === SP && AP.byteOffset % 4 === 0) return void PP.queue.writeBuffer(JP, RP, AP.buffer, AP.byteOffset, sP);
  const GP = new Uint8Array(sP);
  GP.set(new Uint8Array(AP.buffer, AP.byteOffset, SP)), PP.queue.writeBuffer(JP, RP, GP)
}

function lw(PP, JP, RP) {
  const AP = "linear",
    fP = "nearest";
  let sP = fP,
    SP = fP,
    GP = "nearest",
    lP = !JP;
  switch (PP) {
    case 11:
      sP = AP, SP = AP;
      break;
    case 3:
      sP = AP, SP = AP, GP = JP ? "linear" : "nearest";
      break;
    case 8:
      GP = JP ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      SP = AP;
      break;
    case 6:
      SP = AP, GP = JP ? "linear" : "nearest";
      break;
    case 7:
      SP = AP, lP = !0;
      break;
    case 9:
      sP = AP;
      break;
    case 10:
      sP = AP, GP = JP ? "linear" : "nearest";
      break;
    case 2:
      sP = AP, SP = AP, RP > 1 ? (GP = "linear", lP = !1) : lP = !0;
      break;
    case 12:
      sP = AP, lP = !0;
      break;
    default:
      lP = !0
  }
  return RP > 1 && !lP ? {
    magFilter: AP,
    minFilter: AP,
    mipmapFilter: "linear",
    maxAnisotropy: RP
  } : {
    magFilter: sP,
    minFilter: SP,
    mipmapFilter: GP,
    ...lP ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function ww(PP) {
  return 0 === PP ? "clamp-to-edge" : 2 === PP ? "mirror-repeat" : "repeat"
}
class Iw {
  constructor(PP, JP) {
    let {
      vertexArena: RP = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = PP, this.device = JP, this.buffers = new WeakMap, this.TRP = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = RP ? this.createArena() : null
  }
  createArena() {
    return new sw(this.device, (PP => {
      var JP;
      null === (JP = this.onDestroy) || void 0 === JP || JP.call(this, PP), this.gpuBuffersVersion++
    }))
  }
  rebind(PP, JP) {
    this.engine = PP, this.device = JP, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const RP of this.liveUploads) RP.rebind();
    for (const RP of this.rebindWaiters.splice(0)) RP()
  }
  flushUploads() {
    var PP;
    null === (PP = this.arena) || void 0 === PP || PP.flush()
  }
  endUploadFrame() {
    var PP;
    null === (PP = this.arena) || void 0 === PP || PP.Og()
  }
  vertexBufferCreated(PP, JP, RP) {
    let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RP ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(PP);
    const fP = Sw(JP);
    PP.capacity = fP.byteLength, this.buffers.set(PP, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: RP && null !== this.arena,
      pending: fP,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: AP
    })
  }
  vertexBufferUpdated(PP, JP) {
    let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      AP = arguments.length > 3 ? arguments[3] : void 0;
    const fP = this.buffers.get(PP);
    if (!fP) return;
    const sP = Sw(JP),
      SP = void 0 === AP ? sP.byteLength : Math.min(AP, sP.byteLength);
    this.update(fP, sP, RP, SP)
  }
  vertexBufferFloatsUpdated(PP, JP, RP, AP) {
    const fP = this.buffers.get(PP);
    if (!fP) return;
    const sP = RP * Float32Array.BYTES_PER_ELEMENT,
      SP = (AP - RP) * Float32Array.BYTES_PER_ELEMENT;
    fP.slot >= 0 && SP > 0 && sP + SP <= fP.size ? this.writeSlot(fP, sP, JP, JP.byteOffset + sP, SP, !1) : fP.gpu && SP > 0 && sP + SP <= fP.gpu.size ? this.device.queue.writeBuffer(fP.gpu, sP, JP.buffer, JP.byteOffset + sP, SP) : this.update(fP, JP.subarray(RP, AP), sP, SP)
  }
  indexBufferCreated(PP, JP) {
    let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(PP);
    const AP = function(PP) {
      if (PP instanceof Uint16Array || PP instanceof Uint32Array) return PP;
      for (let JP = 0; JP < PP.length; JP++)
        if (PP[JP] >= 65535) return new Uint32Array(PP);
      return new Uint16Array(PP)
    }(JP);
    PP.is32Bits = 4 === AP.BYTES_PER_ELEMENT, PP.capacity = AP.byteLength, this.buffers.set(PP, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: AP,
      ownsPending: AP !== JP,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: RP
    })
  }
  bufferDeleted(PP) {
    const JP = this.buffers.get(PP);
    null !== JP && void 0 !== JP && JP.gpu ? (this.destroyBuffer(JP.gpu), this.gpuBuffersVersion++) : JP && JP.slot >= 0 && (this.arena.free(JP.slot, JP.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(PP)
  }
  update(PP, JP, RP, AP) {
    if (PP.slot >= 0) this.updateSlot(PP, JP, RP, AP);
    else if (PP.gpu) {
      if (RP + MP(AP) > PP.gpu.size) {
        const JP = this.device.createBuffer({
            label: PP.label,
            size: MP(Math.max(2 * PP.gpu.size, RP + AP)),
            usage: PP.usage | GPUBufferUsage.COPY_SRC
          }),
          fP = this.device.createCommandEncoder();
        fP.copyBufferToBuffer(PP.gpu, 0, JP, 0, PP.gpu.size), this.device.queue.submit([fP.finish()]), this.destroyBuffer(PP.gpu), this.gpuBuffersVersion++, PP.gpu = JP
      }
      Gw(this.device, PP.gpu, RP, JP, AP)
    } else {
      const sP = new Uint8Array(JP.buffer, JP.byteOffset, AP),
        SP = PP.pending;
      if (SP && PP.ownsPending && RP + AP <= SP.byteLength) new Uint8Array(SP.buffer, SP.byteOffset, SP.byteLength).set(sP, RP);
      else if (SP && 0 === RP && AP === SP.byteLength && JP.byteLength === AP) PP.pending = JP, PP.ownsPending = !1;
      else {
        var fP;
        const JP = new Uint8Array(Math.max(null !== (fP = null === SP || void 0 === SP ? void 0 : SP.byteLength) && void 0 !== fP ? fP : 0, RP + AP));
        SP && JP.set(new Uint8Array(SP.buffer, SP.byteOffset, SP.byteLength)), JP.set(sP, RP), PP.pending = JP, PP.ownsPending = !0
      }
    }
  }
  updateSlot(PP, JP, RP, AP) {
    const fP = this.arena;
    RP + MP(AP) > PP.size && (PP.size = MP(Math.max(2 * PP.size, RP + AP)), fP.growTo(PP.slot + PP.size), this.gpuBuffersVersion++), 0 === AP ? this.writeSlot(PP, RP, jw, 0, 4, !1) : this.writeSlot(PP, RP, JP, JP.byteOffset, AP, !0)
  }
  writeSlot(PP, JP, RP, AP, fP, sP) {
    const SP = JP + (sP ? MP(fP) : fP);
    SP > PP.slotBytes && this.moveSlot(PP, SP), this.arena.write(PP.slot + JP, RP, AP, fP, sP)
  }
  moveSlot(PP, JP) {
    const RP = this.arena,
      AP = sw.slotBytes(Math.max(JP, Math.min(2 * PP.slotBytes, PP.size))),
      fP = RP.allocate(AP, null, PP.size);
    RP.move(PP.slot, fP, PP.slotBytes), RP.free(PP.slot, PP.slotBytes), PP.slot = fP, PP.slotBytes = AP, this.gpuBuffersVersion++
  }
  cover(PP, JP) {
    const RP = this.buffers.get(PP);
    if (!RP || RP.slot < 0) return !1;
    const AP = Math.min(JP, RP.size);
    return !(AP <= RP.slotBytes) && (this.moveSlot(RP, AP), !0)
  }
  destroyBuffer(PP) {
    var JP;
    null === (JP = this.onDestroy) || void 0 === JP || JP.call(this, PP), PP.destroy()
  }
  gpuBuffer(PP) {
    const JP = this.buffers.get(PP);
    if (!JP) return null;
    if (JP.slot >= 0) return this.arena.buffer;
    if (JP.arena && JP.pending) {
      const PP = JP.pending,
        RP = this.arena;
      return JP.size = MP(PP.byteLength), JP.slotBytes = sw.slotBytes(function(PP) {
        const JP = new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength);
        let RP = JP.length;
        if (PP.byteOffset % 4 === 0) {
          for (; RP % 4 !== 0 && 0 === JP[RP - 1];) RP--;
          if (RP % 4 === 0) {
            const JP = new Uint32Array(PP.buffer, PP.byteOffset, RP / 4);
            let AP = JP.length;
            for (; AP > 0 && 0 === JP[AP - 1];) AP--;
            RP = 4 * AP
          }
        }
        for (; RP > 0 && 0 === JP[RP - 1];) RP--;
        return RP
      }(PP)), JP.slot = RP.allocate(JP.slotBytes, PP, JP.size), JP.pending = null, RP.buffer
    }
    if (!JP.gpu && JP.pending) {
      const PP = JP.pending;
      JP.gpu = this.device.createBuffer({
        label: JP.label,
        size: MP(PP.byteLength),
        usage: JP.usage
      }), Gw(this.device, JP.gpu, 0, PP, PP.byteLength), JP.pending = null
    }
    return JP.gpu
  }
  gpuOffset(PP) {
    var JP, RP;
    const AP = null !== (JP = null === (RP = this.buffers.get(PP)) || void 0 === RP ? void 0 : RP.slot) && void 0 !== JP ? JP : -1;
    return AP < 0 ? 0 : AP
  }
  gpuEnd(PP) {
    var JP, RP;
    const AP = this.buffers.get(PP);
    return AP ? AP.slot >= 0 ? AP.slot + AP.size : null !== (JP = null === (RP = AP.gpu) || void 0 === RP ? void 0 : RP.size) && void 0 !== JP ? JP : 0 : 0
  }
  vertexInput(PP, JP, RP) {
    var AP, fP, sP, SP;
    return null !== (AP = null !== (fP = RP && this.modelInput(RP, JP)) && void 0 !== fP ? fP : null === (sP = null !== (SP = this.TRP.get(PP)) && void 0 !== SP ? SP : this.batchUploads.get(PP)) || void 0 === sP ? void 0 : sP.inputs[JP]) && void 0 !== AP ? AP : null
  }
  modelInput(PP, JP) {
    const RP = this.geometrySlot(PP);
    let AP = RP.inputs.get(JP);
    if (void 0 === AP) {
      const fP = PP.vertexAttributes.find((PP => PP.kind === JP));
      AP = fP ? new yJ(this.modelKey(RP, fP.data, !1), fP.offset, fP.stride, fP.components, !1, fP.glType, fP.isNormalized) : null, RP.inputs.set(JP, AP)
    }
    return AP
  }
  modelIndex(PP) {
    return PP.indexData && this.modelKey(this.geometrySlot(PP), PP.indexData, !0)
  }
  geometrySlot(PP) {
    var JP;
    let RP = PP.gpu[iP.c.lite];
    if ((null === (JP = RP) || void 0 === JP ? void 0 : JP.epoch) !== this.epoch) {
      const JP = new Map,
        AP = () => {
          for (const PP of JP.values()) this.bufferDeleted(PP)
        },
        fP = PP => {
          const RP = JP.get(PP);
          RP && this.vertexBufferUpdated(RP, PP)
        };
      RP = {
        keys: JP,
        inputs: new Map,
        release: AP,
        updated: fP,
        epoch: this.epoch
      }, PP.gpu[iP.c.lite] = RP
    }
    return RP
  }
  modelKey(PP, JP, RP) {
    let AP = PP.keys.get(JP);
    if (!AP) {
      if (RP) {
        const PP = {
          capacity: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(PP, JP, "model-indices"), AP = PP
      } else AP = {
        capacity: 0
      }, this.vertexBufferCreated(AP, JP, !1, "model-vertices");
      PP.keys.set(JP, AP)
    }
    return AP
  }
  indexFormat(PP) {
    return PP.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(PP, JP) {
    --PP.refs > 0 || (this.releaseTexture(PP), Jw(PP.images), null !== JP && this.textures.delete(JP))
  }
  load(PP, JP) {
    const {
      epoch: RP
    } = this, AP = JP.decoded = async function(PP) {
      if ("cube" === PP.kind) return async function(PP) {
        if (6 !== PP.length) throw new Error(`${PP.length} files where six faces were expected`);
        const JP = await Rw(PP.map((PP => uP(PP)))),
          RP = JP[0].width;
        return Rw(JP.map((async PP => {
          if (PP.width === RP && PP.height === RP) return PP;
          try {
            return await createImageBitmap(PP, {
              ...VP,
              resizeWidth: RP,
              resizeHeight: RP
            })
          } finally {
            PP.close()
          }
        })))
      }(PP.files);
      if ("data" === PP.kind && PP.data) return [await createImageBitmap(new Blob([PP.data]), VP)];
      return [await uP(gw(PP))]
    }(PP.source).then((PP => {
      0 === JP.refs || RP !== this.epoch ? Jw(PP) : JP.images = PP
    }));
    this.track(JP, gw(PP.source), AP, (() => {
      JP.wanted && !JP.failed && JP.refs > 0 && this.upload(PP, JP)
    }))
  }
  canvasUpdated(PP, JP, RP) {
    const {
      state: AP
    } = this.textureSlot(PP);
    AP.dynamicSource = {
      invertY: JP,
      premultiplied: RP
    }, AP.dynamic && this.pushDynamic(PP.source, AP)
  }
  bindEngineTexture(PP, JP) {
    this.handleBindings.set(PP, JP)
  }
  async atlasArrays(PP) {
    const {
      device: JP,
      epoch: RP
    } = this;
    let AP;
    try {
      AP = await JJ(JP, PP)
    } catch (sP) {
      if (RP === this.epoch) {
        if (!wJ(JP)) throw sP;
        await new Promise((PP => {
          this.rebindWaiters.push(PP)
        }))
      }
      return this.atlasArrays(PP)
    }
    if (AP.forEach(((JP, RP) => {
        this.atlasSources.has(JP) || this.atlasSources.set(JP, {
          sources: PP,
          index: RP,
          stride: AP[0].layers
        })
      })), RP !== this.epoch) return AP;
    const fP = (0, tl.b)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const SP of AP) this.handleBindings.has(SP) || this.handleBindings.set(SP, {
      view: SP.texture.createView({
        dimension: "2d-array"
      }),
      sampler: fP
    });
    return AP
  }
  boundTexture(PP) {
    const JP = this.handleBindings.get(PP);
    if (JP) return JP;
    const RP = this.atlasSources.get(PP);
    if (RP) return this.rebuildAtlas(PP, RP), null;
    const AP = PP;
    if (AP.released) return null;
    const fP = this.textureSlot(AP, !0),
      {
        state: sP
      } = fP;
    if (!sP.view && (sP.wanted = !0, sP.loading || sP.failed || this.upload(AP, sP), !sP.view)) return null;
    const SP = this.chosenSampler(AP, fP),
      GP = fP.bound;
    return GP && GP.view === sP.view && GP.sampler === SP ? GP : (fP.bound = {
      view: sP.view,
      sampler: SP
    }, fP.bound)
  }
  rebuildAtlas(PP, JP) {
    let {
      sources: RP,
      index: AP,
      stride: fP
    } = JP;
    if (this.atlasRebuilds.has(PP)) return;
    this.atlasRebuilds.add(PP);
    const {
      epoch: sP
    } = this;
    this.atlasArrays(RP).then((JP => {
      JP[0].layers === fP && JP[AP] ? sP === this.epoch && this.handleBindings.set(PP, this.handleBindings.get(JP[AP])) : console.error(`Lite: the new device splits the atlas ${EP(RP.urls[0])} into other arrays than its materials read`)
    }), (PP => {
      console.error(`Lite: could not build the atlas ${EP(RP.urls[0])} again on a new device`, PP)
    }))
  }
  textureLoaded(PP) {
    var JP, RP;
    return null !== (JP = null === (RP = this.heldSlot(PP)) || void 0 === RP ? void 0 : RP.state.decoded) && void 0 !== JP ? JP : null
  }
  textureFailed(PP) {
    var JP;
    return !0 === (null === (JP = this.heldSlot(PP)) || void 0 === JP ? void 0 : JP.state.failed)
  }
  heldSlot(PP) {
    const JP = PP.gpu[iP.c.lite];
    return (null === JP || void 0 === JP ? void 0 : JP.epoch) === this.epoch ? JP : void 0
  }
  chosenSampler(PP, JP) {
    const {
      samplingMode: RP,
      wrapU: AP,
      wrapV: fP
    } = PP.sampler, sP = JP.state.hasMips, SP = function(PP, JP) {
      const {
        bilinear: RP,
        trilinear: AP
      } = iP.d;
      return !JP && PP !== RP || 11 !== PP && PP !== AP && PP !== RP ? 1 : 4
    }(RP, sP), GP = JP.sampler;
    if (GP && GP.samplingMode === RP && GP.hasMips === sP && GP.anisotropy === SP && GP.wrapU === AP && GP.wrapV === fP) return GP.sampler;
    const lP = this.samplerFor(RP, sP, SP, AP, fP);
    return JP.sampler = {
      samplingMode: RP,
      hasMips: sP,
      anisotropy: SP,
      wrapU: AP,
      wrapV: fP,
      sampler: lP
    }, lP
  }
  releaseTexture(PP) {
    var JP, RP;
    PP.view && (null === (RP = this.onDestroy) || void 0 === RP || RP.call(this, PP.view));
    null === (JP = PP.destroy) || void 0 === JP || JP.call(PP)
  }
  textureSlot(PP) {
    let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const RP = PP.gpu[iP.c.lite];
    if ((null === RP || void 0 === RP ? void 0 : RP.epoch) === this.epoch) return RP;
    const AP = function(PP) {
      let {
        source: JP,
        sampler: RP
      } = PP;
      return "canvas" === JP.kind ? null : `${JP.kind}|${gw(JP)}|${RP.noMipmap}|${RP.samplingMode}|${RP.invertY}`
    }(PP);
    let fP = null === AP ? void 0 : this.textures.get(AP);
    var sP;
    fP || (fP = {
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
      dynamicSource: null !== (sP = null === RP || void 0 === RP ? void 0 : RP.state.dynamicSource) && void 0 !== sP ? sP : null
    }, null !== AP && (this.textures.set(AP, fP), this.load(PP, fP), JP && !RP && this.firstBindDecodes++));
    fP.refs++;
    const SP = fP,
      {
        epoch: GP
      } = this,
      lP = {
        state: fP,
        bound: null,
        sampler: null,
        release: () => {
          GP === this.epoch && this.releaseSlot(SP, AP)
        },
        epoch: GP
      };
    return PP.gpu[iP.c.lite] = lP, lP
  }
  samplerFor(PP, JP, RP, AP, fP) {
    const sP = `${PP}|${JP}|${RP}|${AP}|${fP}`;
    let SP = this.samplers.get(sP);
    if (!SP) {
      const GP = {
        ...lw(PP, JP, RP),
        addressModeU: ww(AP),
        addressModeV: ww(fP)
      };
      SP = (0, tl.b)(this.engine, GP), this.samplers.set(sP, SP)
    }
    return SP
  }
  upload(PP, JP) {
    const {
      source: RP,
      sampler: AP
    } = PP;
    JP.hasMips = !AP.noMipmap, "canvas" === RP.kind ? this.createDynamic(RP, JP) : "cube" === RP.kind ? this.uploadCube(JP, RP.luminance) : this.uploadImage(JP, !0 === AP.invertY, RP.url)
  }
  uploadImage(PP, JP, RP) {
    const [AP] = PP.images;
    PP.images = null;
    const {
      epoch: fP
    } = this, sP = (0, bl.b)(this.engine, AP, {
      mipMaps: PP.hasMips,
      invertY: JP,
      srgb: !1
    }).then((JP => {
      AP.close(), 0 !== PP.refs && fP === this.epoch ? (PP.view = JP.view, PP.destroy = JP.texture.destroy.bind(JP.texture)) : JP.texture.destroy()
    }));
    this.track(PP, RP, sP)
  }
  track(PP, JP, RP, AP) {
    const {
      epoch: fP
    } = this;
    PP.loading = !0, this.pending++, RP.catch((RP => {
      fP === this.epoch && (PP.failed = !0, console.warn(`Lite: could not load texture ${EP(JP)}`, RP), (0, iP.M)(JP, RP))
    })).finally((() => {
      fP === this.epoch && (PP.loading = !1, this.pending--, null === AP || void 0 === AP || AP())
    }))
  }
  uploadCube(PP, JP) {
    const RP = PP.images;
    PP.images = null;
    const AP = Pw(this.engine, this.device, RP, (0, iP.q)(JP), PP.hasMips);
    PP.view = AP.createView({
      dimension: "cube"
    }), PP.destroy = () => {
      AP.destroy()
    }
  }
  createDynamic(PP, JP) {
    const {
      canvas: RP
    } = PP, AP = (0, Vl.e)(this.engine, Math.max(1, RP.width), Math.max(1, RP.height), {
      mipMaps: JP.hasMips,
      srgb: !1
    });
    JP.dynamic = AP, JP.view = AP.view, JP.destroy = () => {
      AP.texture.destroy()
    }, this.pushDynamic(PP, JP)
  }
  pushDynamic(PP, JP) {
    const RP = JP.dynamicSource,
      AP = JP.dynamic,
      {
        canvas: fP
      } = PP;
    if (RP && AP && 0 !== fP.width && 0 !== fP.height) return fP.width !== AP.width || fP.height !== AP.height ? (this.releaseTexture(JP), JP.dynamic = null, JP.view = null, void this.createDynamic(PP, JP)) : void(0, Vl.h)(this.engine, AP, fP, {
      invertY: RP.invertY,
      premultiplyAlpha: RP.premultiplied
    })
  }
}

function gw(PP) {
  return "cube" === PP.kind ? PP.rootUrl : "canvas" === PP.kind ? "canvas" : PP.url
}
const jw = new Uint8Array(4);
var vw = RP(42790);

function yw(PP) {
  const JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  PP._colorAttachment.storeOp = PP._targetSignature._sampleCount > 1 ? JP : "store";
  const RP = PP._renderPassDescriptor.depthStencilAttachment;
  RP && (RP.depthStoreOp = JP, RP.stencilStoreOp && (RP.stencilStoreOp = JP))
}
var zw = RP(41688),
  pw = RP(41192),
  xw = RP(41243),
  Lw = RP(41273),
  Hw = RP(43869);
const Zw = new Float64Array([1, 1, 1]),
  nw = new Float64Array([0, 1, 0]),
  Dw = new Float64Array(4),
  Tw = new Float32Array(16),
  hw = new Float64Array(3),
  aw = new Float64Array(4);

function Yw(PP, JP, RP) {
  PP.fov = JP.fov, PP.near = JP.near, PP.far = JP.far, PP.renderWidth = RP.renderWidth, PP.renderHeight = RP.renderHeight, (0, Lw.v)(JP.holderRotation, 0, Dw, 0), (0, Lw.e)(Zw, 0, Dw, 0, JP.holderPosition, 0, Tw);
  const AP = JP.WJP;
  hw[0] = AP[0], hw[1] = AP[1], hw[2] = AP[2] + 1;
  const fP = PP.viewMatrix;
  (0, Lw.j)(AP, hw, nw, fP), (0, Lw.i)(fP, 0, fP), (0, Lw.n)(fP, Tw, 0, fP), (0, Lw.i)(fP, 0, fP);
  const sP = PP.worldMatrix;
  (0, Lw.i)(fP, 0, sP), PP.eye[0] = sP[12], PP.eye[1] = sP[13], PP.eye[2] = sP[14], aw[0] = PP.fov, aw[1] = PP.renderWidth / PP.renderHeight, aw[2] = PP.near, aw[3] = PP.far, (0, Lw.r)(aw, PP.projectionMatrix), (0, Lw.n)(fP, PP.projectionMatrix, 0, PP.viewProjectionMatrix), (0, Hw.g)(PP.viewProjectionMatrix, PP.frustum)
}

function iw(PP, JP) {
  let RP = PP.frustumPlanes;
  RP || (RP = PP.frustumPlanes = Array.from({
    length: 6
  }, (() => new zw.b(0, 0, 0, 0))));
  for (let AP = 0; AP < 6; AP++) {
    const PP = RP[AP].normal;
    PP._x = JP[4 * AP], PP._y = JP[4 * AP + 1], PP._z = JP[4 * AP + 2], PP._isDirty = !0, RP[AP].d = JP[4 * AP + 3]
  }
}

function Ww(PP, JP) {
  const RP = JP.clearColor;
  PP.clearColour[0] = RP.r, PP.clearColour[1] = RP.g, PP.clearColour[2] = RP.b, PP.clearColour[3] = RP.a;
  const AP = JP.ambientColor;
  PP.ambientColour[0] = AP.r, PP.ambientColour[1] = AP.g, PP.ambientColour[2] = AP.b, PP.animationRatio = JP.animationRatio, PP.frameId = JP.frameId, PP.version++
}

function mw(PP, JP) {
  (0, xw.F)(JP, PP.skyLightColour, 0, PP.ambientLightColour, 0), PP.csP.set(JP.csP)
}

function Ow(PP) {
  const JP = PP.model.view;
  return JP.animTick = (0, pw.e)(), JP.timeMs = performance.now(), Ww(JP, PP.Rp), PP.mj.xy && mw(JP, PP), PP.model.update(JP.frameId), JP
}

function rw(PP) {
  const JP = PP.Rp,
    {
      view: RP,
      iJP: AP
    } = PP.model;
  return Yw(RP, AP, JP.Ky()), JP.onBeforeRenderObservable.notifyObservers(JP), iw(JP, RP.frustum), JP.onBeforeCameraRenderObservable.notifyObservers(JP.activeCamera), Ow(PP)
}
var Xw = RP(41348),
  ow = RP(41755);

function Nw(PP) {
  var JP, RP;
  const AP = (0, aP.eb)(PP);
  if (!AP || AP.diffuseTexture && (0, ow.k)(PP)) return null;
  const fP = null === (JP = (0, aP.z)(AP, TP.h.name)) || void 0 === JP ? void 0 : JP.state,
    sP = null === (RP = (0, aP.z)(AP, Il.e.name)) || void 0 === RP ? void 0 : RP.state,
    SP = new Float32Array(16);
  return function(PP, JP, RP, AP, fP) {
    var sP, SP;
    const GP = Lf;
    fP.set(PP.diffuseColor, GP.diffuse), fP[GP.diffuse + 3] = PP.alpha, fP.set(PP.ambientColor, GP.ambientAndCutoff), fP[GP.ambientAndCutoff + 3] = PP.alphaCutOff, fP.set(PP.emissiveColor, GP.emissiveAndLevel), fP[GP.emissiveAndLevel + 3] = null !== (sP = null === (SP = PP.diffuseTexture) || void 0 === SP ? void 0 : SP.level) && void 0 !== sP ? sP : 1, fP[GP.anim + 3] = AP ? 1 : 0, null !== JP && void 0 !== JP && JP.animDataPerTex ? (fP[GP.anim + 1] = pw.d, fP[GP.anim + 2] = JP.animDataPerTex.length / 3 - 1) : RP && (fP[GP.anim + 1] = RP.numAnimStates, fP[GP.anim + 2] = RP.ticksPerAnimState)
  }(AP, fP, sP, (0, ow.q)(PP), SP), {
    model: AP,
    atlas: fP,
    texture: fP ? "atlas" : AP.diffuseTexture ? "single" : "none",
    animated: fP ? !!fP.animDataPerTex : !!sP,
    liquid: (0, ow.o)(PP),
    customRenderMat: (0, ow.k)(PP),
    uniformData: SP
  }
}
var Fw = RP(5102);
class kw {
  constructor(PP) {
    this.units = PP, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
  }
  get ready() {
    return this.bufferReady && (!this.twin || this.twinReady)
  }
  destroy() {
    var PP;
    this.buffer.destroy(), null === (PP = this.twin) || void 0 === PP || PP.destroy()
  }
}
class qw {
  constructor(PP, JP) {
    this.arena = PP, this.Dp = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.Dp = new Aw(JP);
    const RP = new kw(JP);
    RP.buffer = this.createBuffer(RP, !1), this.backings.push(RP), this.refresh()
  }
  get capacity() {
    return this.Dp.capacity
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
    let PP = 0;
    for (const JP of this.backings) PP += JP.units * (this.arena.unitBytes + (JP.twin ? this.arena.twinUnitBytes : 0));
    return PP
  }
  holds(PP) {
    return PP.start + PP.length <= this.usable
  }
  bindable(PP) {
    return !PP || !!this.twin
  }
  draws(PP, JP) {
    return this.holds(PP) && this.bindable(JP)
  }
  lost(PP) {
    return this.dropped || PP.start + PP.length > this.capacity
  }
  write(PP, JP) {
    const {
      device: RP,
      unitBytes: AP
    } = this.arena;
    for (const fP of this.backings) {
      const sP = (fP.units - PP.start) * AP;
      sP > 0 && RP.queue.writeBuffer(fP.buffer, PP.start * AP, JP, 0, Math.min(JP.byteLength, sP))
    }
  }
  writeLight(PP, JP) {
    const {
      device: RP,
      twinUnitBytes: AP,
      verticesPerUnit: fP
    } = this.arena, {
      light: sP,
      count: SP
    } = this.arena.twinLight(JP, Math.min(JP.length, PP.length * fP));
    for (const GP of this.backings) {
      GP.twin || (GP.twin = this.createBuffer(GP, !0));
      const JP = (GP.units - PP.start) * fP;
      JP > 0 && RP.queue.writeBuffer(GP.twin, PP.start * AP, sP, 0, Math.min(SP, JP))
    }
  }
  grow(PP) {
    this.arena.assertNotDrawing();
    const {
      device: JP,
      unitBytes: RP,
      label: AP
    } = this.arena, fP = this.backings[this.backings.length - 1], sP = new kw(PP), SP = JP.createCommandEncoder({
      label: `${AP}-grow`
    });
    sP.buffer = this.createBuffer(sP, !1), SP.copyBufferToBuffer(fP.buffer, 0, sP.buffer, 0, fP.units * RP), fP.twin && (sP.twin = this.createBuffer(sP, !0), SP.copyBufferToBuffer(fP.twin, 0, sP.twin, 0, fP.units * this.arena.twinUnitBytes)), JP.queue.submit([SP.finish()]), this.backings.push(sP), this.Dp.grow(PP)
  }
  retire() {
    this.dropped = !0, this.refresh()
  }
  drop() {
    if (!this.dropped) {
      this.dropped = !0;
      for (const PP of this.backings) PP.destroy();
      this.refresh(), this.arena.remove(this)
    }
  }
  createBuffer(PP, JP) {
    const {
      device: RP,
      unitBytes: AP,
      twinUnitBytes: fP,
      usage: sP,
      label: SP
    } = this.arena;
    RP.pushErrorScope("out-of-memory");
    const GP = RP.createBuffer({
      label: JP ? `${SP}-light` : SP,
      size: PP.units * (JP ? fP : AP),
      usage: (JP ? this.arena.twinUsage : sP) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, RP.popErrorScope().then((RP => {
      this.arena.awaitingVerdict--, this.settle(PP, JP, !RP, !0)
    }), (RP => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${SP} buffer, taken as failed: ${String(RP)}`), this.settle(PP, JP, !1, !1)
    })), GP
  }
  settle(PP, JP, RP, AP) {
    const fP = this.backings.indexOf(PP);
    if (!(this.dropped || fP < 0)) {
      if (!RP) {
        if (AP && this.arena.ranOutOfMemory(PP.units, PP.units * (JP ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === fP) return void this.drop();
        for (const PP of this.backings.splice(fP)) PP.destroy();
        return this.Dp.truncate(this.backings[fP - 1].units), this.growable = !1, void this.promote()
      }
      JP ? PP.twinReady = !0 : (PP.bufferReady = !0, this.arena.allocatedBuffer(PP.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: PP
    } = this;
    let JP = 0;
    for (; JP + 1 < PP.length && PP[JP].ready && PP[JP + 1].ready;) JP++;
    for (const RP of PP.splice(0, JP)) RP.destroy();
    this.refresh()
  }
  refresh() {
    const PP = this.backings[0];
    this.buffer = PP.buffer, this.twin = PP.twinReady ? PP.twin : null, this.usable = !this.dropped && PP.bufferReady ? PP.units : 0
  }
}
class ew {
  constructor(PP, JP, RP, AP) {
    let {
      verticesPerUnit: fP = 1,
      twinUsage: sP = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = PP, this.unitBytes = JP, this.usage = RP, this.label = AP, this.pages = [], this.mg = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, rJ.c)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), JP % 4 !== 0) throw new Error(`${AP}: ${JP}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = fP, this.twinUsage = sP, this.twinValueBytes = fP > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * fP
  }
  twinLight(PP, JP) {
    if (4 === this.twinValueBytes) return this.widened.length < JP && (this.widened = new Float32Array(Math.max(JP, 2 * this.widened.length))), this.widened.set(PP.subarray(0, JP)), {
      light: this.widened,
      count: JP
    };
    const RP = JP % this.verticesPerUnit;
    if (0 === RP) return {
      light: PP,
      count: JP
    };
    const AP = JP - RP + this.verticesPerUnit;
    return this.padded.length < AP && (this.padded = new Uint16Array(Math.max(AP, 2 * this.padded.length))), this.padded.set(PP.subarray(0, JP)), this.padded.fill(0, JP, AP), {
      light: this.padded,
      count: AP
    }
  }
  allocate(PP) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), PP > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const fP of this.pages) {
      const JP = fP.Dp.allocate(PP);
      if (JP >= 0) return {
        page: fP,
        start: JP,
        length: PP
      }
    }
    const JP = this.pages[this.pages.length - 1];
    if (null !== JP && void 0 !== JP && JP.canGrow) {
      const RP = Math.min(this.ceiling, Math.max(2 * JP.capacity, JP.capacity + PP));
      if (RP - JP.capacity >= PP) return JP.grow(RP), {
        page: JP,
        start: JP.Dp.allocate(PP),
        length: PP
      }
    }
    JP && JP !== this.pages[0] && 0 === JP.Dp.used && JP.drop();
    const RP = Math.floor(1048576 / this.unitBytes),
      AP = new qw(this, Math.max(PP, Math.min(this.ceiling, RP)));
    return this.pages.push(AP), {
      page: AP,
      start: AP.Dp.allocate(PP),
      length: PP
    }
  }
  free(PP) {
    this.assertNotDrawing(), PP.page.Dp.free(PP.start, PP.length), this.dropIfEmpty(PP.page)
  }
  reallocate(PP, JP, RP) {
    if (this.assertNotDrawing(), !PP.page.draws(PP, RP)) {
      this.free(PP);
      const RP = this.allocate(JP);
      return RP && {
        range: RP,
        jg: !1
      }
    }
    if (PP.page.Dp.free(PP.start, PP.length), JP <= this.limit)
      for (const fP of this.pages) {
        const AP = fP.bindable(RP) ? fP.Dp.allocate(JP, fP.usable) : -1;
        if (AP >= 0) return this.dropIfEmpty(PP.page), {
          range: {
            page: fP,
            start: AP,
            length: JP
          },
          jg: !1
        }
      }
    PP.page.Dp.take(PP.start, PP.length);
    const AP = this.allocate(JP);
    return !AP || AP.page.draws(AP, RP) ? (this.free(PP), AP && {
      range: AP,
      jg: !1
    }) : {
      range: AP,
      jg: !0
    }
  }
  dropIfEmpty(PP) {
    0 === PP.Dp.used && PP !== this.pages[0] && PP !== this.pages[this.pages.length - 1] && PP.drop()
  }
  retire() {
    for (const PP of this.pages) PP.retire()
  }
  remove(PP) {
    const JP = this.pages.indexOf(PP);
    JP >= 0 && this.pages.splice(JP, 1)
  }
  ranOutOfMemory(PP, JP) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${JP}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, PP), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, PP) / 2));
    const RP = performance.now();
    RP >= this.shortageUntil && (this.forgetFailedAt = RP + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = RP + 1e3)
  }
  allocatedBuffer(PP) {
    PP >= this.failed && (this.failed = 1 / 0);
    const JP = Math.min(2 * PP, Math.floor((PP + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, JP))
  }
  stats() {
    let PP = 0,
      JP = 0,
      RP = 0,
      AP = 0;
    for (const fP of this.pages) PP += fP.capacity, JP += fP.Dp.used, RP += fP.hasTwin ? fP.capacity * this.twinUnitBytes : 0, AP += fP.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: PP * this.unitBytes,
      usedBytes: JP * this.unitBytes,
      twinBytes: RP,
      allocatedBytes: AP
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: PP,
      maxStorageBufferBindingSize: JP
    } = this.device.limits;
    let RP = Math.floor(Math.min(67108864, PP) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (RP = Math.min(RP, Math.floor(JP / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (RP = Math.min(RP, Math.floor(JP / this.twinUnitBytes))), RP
  }
}
const dw = 16383;

function Kw(PP, JP, RP, AP, fP) {
  let sP = 0;
  for (let SP = RP; SP < AP; SP += dw) PP.drawIndexed(6 * Math.min(dw, AP - SP), 1, 0, JP + 4 * SP, fP), sP++;
  return sP
}
class Bw {
  constructor(PP, JP) {
    this.recordsGroup = JP, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const RP = YR.d.strideWithoutAtlas;
    this.vertexArena = new ew(PP, RP, GPUBufferUsage.VERTEX, `terrain-vertices-${RP}`), this.quadArena = new ew(PP, Xw.d, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const AP = (0, iR.c)(new Uint16Array(98298), dw);
    this.quadPattern = PP.createBuffer({
      label: "terrain-quad-pattern",
      size: AP.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), PP.queue.writeBuffer(this.quadPattern, 0, AP)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  replace(PP, JP, RP, AP, fP) {
    const sP = JP.packedVertices,
      SP = sP ? this.quadArena : this.vertexArena,
      GP = sP ? RP : AP,
      lP = PP.vertices;
    let wP;
    if (lP && lP.page.arena === SP) wP = SP.reallocate(lP, GP, fP);
    else {
      const PP = SP.allocate(GP),
        JP = !!PP && !!lP && lP.page.draws(lP, fP) && !PP.page.draws(PP, fP);
      !JP && lP && lP.page.arena.free(lP), wP = PP && {
        range: PP,
        jg: JP
      }
    }
    if (!wP) return PP.vertices = null, PP.lit = !1, "tooBig";
    const {
      range: IP
    } = wP, gP = sP ? new Uint8Array(sP.buffer, sP.byteOffset, sP.byteLength) : new Uint8Array(JP.vertices);
    return IP.page.write(IP, gP), wP.jg ? IP : (PP.vertices = IP, PP.lit = !1, "placed")
  }
  setLight(PP, JP) {
    const {
      vertices: RP
    } = PP;
    RP && 0 !== JP.length && RP.page.live && (JP.length < PP.vertexCount ? RP.page.arena.warnOnce("shortLight", `a part's ${JP.length} light values are fewer than its ${PP.vertexCount} vertices, so its light is left as it was`) : (RP.page.writeLight(RP, JP), PP.lit = !0))
  }
  lightFullSky(PP, JP) {
    this.fullSky.length < JP && (this.fullSky = new Uint16Array(Math.max(JP, 4096)).fill(Fw.h));
    for (const RP of PP) {
      const PP = RP.vertices;
      PP.page.live && (PP.page.writeLight(PP, this.fullSky), RP.lit = !0)
    }
  }
  backed(PP) {
    const {
      vertices: JP
    } = PP;
    return !!JP && JP.page.holds(JP)
  }
  lost(PP) {
    const {
      vertices: JP
    } = PP;
    return !!JP && JP.page.lost(JP)
  }
  release(PP) {
    PP.vertices && PP.vertices.page.arena.free(PP.vertices), PP.vertices = null, PP.lit = !1
  }
  setDrawing(PP) {
    this.forgetBound()
  }
  draw(PP, JP, RP) {
    let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : JP.faceCount;
    const sP = JP.vertices,
      SP = sP.page,
      GP = RP ? SP.twin : null;
    if (!SP.holds(sP) || RP && !GP) return 0;
    const {
      verticesPerUnit: lP
    } = SP.arena;
    let wP = sP.start * lP;
    this.boundPattern || (PP.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const IP = AP + fP;
    if (lP > 1) return SP.buffer === this.boundRecords && GP === this.boundRecordsLight || (PP.setBindGroup(1, this.recordsGroup(SP.buffer, GP)), this.boundRecords = SP.buffer, this.boundRecordsLight = GP), Kw(PP, wP, AP, IP, JP.slot);
    SP.buffer !== this.boundVertices && (PP.setVertexBuffer(0, SP.buffer), this.boundVertices = SP.buffer), GP && GP !== this.boundLight && (PP.setVertexBuffer(1, GP), this.boundLight = GP);
    const gP = JP.faceCount;
    return IP <= gP ? Kw(PP, wP, AP, IP, JP.slot) : Kw(PP, wP, AP, gP, JP.slot) + Kw(PP, wP, Math.max(AP, gP) - gP, IP - gP, JP.slot)
  }
  get buffersAwaitingVerdict() {
    let PP = 0;
    for (const JP of this.arenas()) PP += JP.awaitingVerdict;
    return PP
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class Qw {
  constructor(PP, JP, RP, AP) {
    this.device = PP, this.splitBefore = JP, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = PP.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const fP = PP.createShaderModule({
      label: "scene-depth-copy",
      code: (sP = RP._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${sP?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var sP;
    PP.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: fP,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: fP,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((PP => {
      this.pipeline = PP, this.building = !1
    }), (PP => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", PP)
    })), RP._executeWithTransmission = () => this.execute(RP, AP)
  }
  get compiling() {
    return this.building
  }
  setWanted(PP) {
    this.wanted = PP
  }
  setPlanes(PP, JP) {
    PP === this.near && JP === this.far || (this.near = PP, this.far = JP, this.unproject[0] = PP / (JP - PP), this.unproject[1] = JP * PP / (JP - PP), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var PP, JP;
    return null !== (PP = null === (JP = this.copy) || void 0 === JP ? void 0 : JP.view) && void 0 !== PP ? PP : null
  }
  execute(PP, JP) {
    var RP;
    null === (RP = this.retired) || void 0 === RP || RP.destroy(), this.retired = null;
    const AP = DJ(JP),
      fP = PP._transparentBindings,
      sP = this.wanted && this.pipeline ? this.splitIndex(fP) : -1,
      SP = PP._colorAttachment,
      GP = SP.resolveTarget;
    sP >= 0 && (SP.resolveTarget = void 0, yw(PP, !0));
    let lP = AP.beginRenderPass(PP._renderPassDescriptor);
    lP.setBindGroup(0, PP._sceneBG);
    let wP = this.drawList(lP, JP, PP._opaqueBindings, 0, PP._opaqueBindings.length);
    if (wP += this.drawList(lP, JP, PP._directBindings, 0, PP._directBindings.length), wP += this.drawList(lP, JP, fP, 0, sP >= 0 ? sP : fP.length), lP.end(), sP < 0) return wP;
    yw(PP);
    const IP = PP._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: gP,
        stencilLoadOp: jP
      } = IP,
      vP = SP.loadOp;
    SP.resolveTarget = GP;
    try {
      this.copyDepth(AP, PP), SP.loadOp = "load", IP.depthLoadOp = "load", jP && (IP.stencilLoadOp = "load"), lP = AP.beginRenderPass(PP._renderPassDescriptor), lP.setBindGroup(0, PP._sceneBG), wP += this.drawList(lP, JP, fP, sP, fP.length), lP.end()
    } finally {
      SP.loadOp = vP, IP.depthLoadOp = gP, IP.stencilLoadOp = jP
    }
    return wP
  }
  splitIndex(PP) {
    for (let JP = 0; JP < PP.length; JP++)
      if (PP[JP].renderable === this.splitBefore) return JP;
    return -1
  }
  drawList(PP, JP, RP, AP, fP) {
    let sP = null,
      SP = 0;
    for (let GP = AP; GP < fP; GP++) {
      const AP = RP[GP],
        fP = AP.renderable.mesh;
      fP && !1 === fP.visible || (AP.pipeline !== sP && (PP.setPipeline(AP.pipeline), sP = AP.pipeline), SP += AP.draw(PP, JP))
    }
    return SP
  }
  copyDepth(PP, JP) {
    var RP, AP;
    const fP = (null !== (RP = JP._config.depth) && void 0 !== RP ? RP : JP._config.rt)._depthTexture,
      sP = (null === (AP = this.copy) || void 0 === AP ? void 0 : AP.source) === fP ? this.copy : this.remakeCopy(fP),
      SP = PP.beginRenderPass(sP.pass);
    SP.setPipeline(this.pipeline), SP.setBindGroup(0, sP.bindGroup), SP.draw(3), SP.end()
  }
  remakeCopy(PP) {
    var JP, RP;
    this.retired = null !== (JP = null === (RP = this.copy) || void 0 === RP ? void 0 : RP.texture) && void 0 !== JP ? JP : null;
    const AP = this.device.createTexture({
        label: "scene-depth",
        size: [PP.width, PP.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      fP = AP.createView(),
      sP = this.device.createBindGroup({
        label: "scene-depth-copy",
        layout: this.pipeline.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: PP.createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.unprojectBuffer
          }
        }]
      }),
      SP = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: fP,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: PP,
      texture: AP,
      view: fP,
      bindGroup: sP,
      pass: SP
    }, this.copy
  }
}
const Cw = "rgba8unorm";

function Mw(PP) {
  return PP ? 15 : 1
}
class Uw {
  constructor(PP, JP, RP, AP) {
    this.device = PP, this.terrain = AP, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = JP._targetSignature._sampleCount > 1, this.cameraBuffer = PP.createBuffer({
      label: "sun-shadow-mask-camera",
      size: 64,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.layout = PP.createBindGroupLayout({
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
    const fP = PP.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = PP.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: fP,
      entries: []
    });
    const sP = PP.createShaderModule({
      label: "sun-shadow-mask",
      code: (SP = this.edge, `${(0,oJ.F)()}${eA({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${SP?YA:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${Mw(SP)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${SP?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var SP;
    PP.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: PP.createPipelineLayout({
        bindGroupLayouts: [this.layout, fP, fP, OG(PP, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: sP,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: sP,
        entryPoint: "maskFragment",
        targets: [{
          format: this.maskFormat
        }]
      }
    }).then((PP => {
      this.pipeline = PP, this.building = !1
    }), (PP => {
      this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", PP)
    }));
    const GP = JP._executeWithTransmission;
    JP._executeWithTransmission = PP => this.execute(JP, RP, (() => GP ? GP(PP) : function(PP, JP) {
      const RP = DJ(JP).beginRenderPass(PP._renderPassDescriptor);
      RP.setBindGroup(0, PP._sceneBG);
      let AP = tw(RP, JP, PP._opaqueBindings);
      return AP += tw(RP, JP, PP._directBindings), AP += tw(RP, JP, PP._transparentBindings), RP.end(), AP
    }(JP, RP)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var PP, JP;
    return null !== (PP = null === (JP = this.targets) || void 0 === JP ? void 0 : JP.maskView) && void 0 !== PP ? PP : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(PP) {
    ! function(PP, JP) {
      const RP = PP.worldMatrix,
        AP = PP.projectionMatrix,
        fP = 1 / AP[0],
        sP = 1 / AP[5],
        SP = PP.far * PP.near / (PP.far - PP.near);
      JP[0] = PP.eye[0], JP[1] = PP.eye[1], JP[2] = PP.eye[2], JP[3] = 2 ** -23 / SP, JP[4] = RP[0] * fP, JP[5] = RP[1] * fP, JP[6] = RP[2] * fP, JP[7] = SP, JP[8] = RP[4] * sP, JP[9] = RP[5] * sP, JP[10] = RP[6] * sP, JP[11] = PP.near / (PP.far - PP.near), JP[12] = RP[8], JP[13] = RP[9], JP[14] = RP[10], JP[15] = 0
    }(PP, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(PP, JP, RP) {
    if (this.retire(), !this.terrain.readsMask) return RP();
    const AP = this.targetsFor(PP),
      fP = DJ(JP),
      sP = PP._renderPassDescriptor.depthStencilAttachment;
    this.edge || (AP.prepass.depthStencilAttachment.view = sP.view);
    const SP = this.terrain.drawPrepass(fP, AP.prepass, PP._sceneBG);
    if (0 === SP) return RP();
    if (this.trace(fP, AP), this.edge) return SP + 1 + RP();
    const {
      depthLoadOp: GP,
      stencilLoadOp: lP
    } = sP;
    sP.depthLoadOp = "load", lP && (sP.stencilLoadOp = "load");
    try {
      return SP + 1 + RP()
    } finally {
      sP.depthLoadOp = GP, sP.stencilLoadOp = lP
    }
  }
  trace(PP, JP) {
    const RP = this.terrain.sunShadowGroup(),
      AP = PP.beginRenderPass(JP.trace);
    this.pipeline && RP && (AP.setPipeline(this.pipeline), AP.setBindGroup(0, JP.bindGroup), AP.setBindGroup(1, this.empty), AP.setBindGroup(2, this.empty), AP.setBindGroup(3, RP), AP.draw(3)), AP.end()
  }
  retire() {
    const PP = this.retired;
    var JP;
    PP && (PP.mask.destroy(), PP.normals.destroy(), null === (JP = PP.depth) || void 0 === JP || JP.destroy(), this.retired = null)
  }
  targetsFor(PP) {
    var JP, RP;
    const AP = (null !== (JP = PP._config.depth) && void 0 !== JP ? JP : PP._config.rt)._depthTexture;
    return (null === (RP = this.targets) || void 0 === RP ? void 0 : RP.source) === AP ? this.targets : this.remake(PP, AP)
  }
  remake(PP, JP) {
    var RP;
    this.retired = this.targets;
    const AP = [JP.width, JP.height],
      fP = this.device.createTexture({
        label: "sun-shadow-mask",
        size: AP,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      sP = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: AP,
        format: Cw,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      SP = null !== (RP = PP._targetSignature._depthStencilFormat) && void 0 !== RP ? RP : JP.format,
      GP = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: AP,
        format: SP,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      lP = PP._renderPassDescriptor.depthStencilAttachment,
      wP = SP.includes("stencil"),
      IP = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: sP.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: GP ? GP.createView() : lP.view,
          depthClearValue: lP.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...wP ? {
            stencilClearValue: lP.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      gP = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== GP && void 0 !== GP ? GP : JP).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: sP.createView()
        }]
      }),
      jP = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: fP.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [Mw(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: JP,
      mask: fP,
      maskView: fP.createView(),
      normals: sP,
      depth: GP,
      bindGroup: gP,
      prepass: IP,
      trace: jP
    }, this.targets
  }
}

function tw(PP, JP, RP) {
  let AP = null,
    fP = 0;
  for (const sP of RP) {
    const RP = sP.renderable.mesh;
    RP && !1 === RP.visible || (sP.pipeline !== AP && (PP.setPipeline(sP.pipeline), AP = sP.pipeline), fP += sP.draw(PP, JP))
  }
  return fP
}
const bw = 6e4,
  Vw = {
    status: "ok"
  },
  Ew = {
    status: "skipped"
  };
async function uw(PP, JP) {
  const {
    isCancelled: RP
  } = PP;
  if (RP()) return {
    status: "NR"
  };
  const {
    target: AP
  } = JP;
  if (!AP) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const fP = [],
    sP = Promise.all(Array.from(new Set(PP.materials), (async RP => {
      fP.push(await async function(PP, JP, RP, AP) {
        const fP = {
          lighting: PP.lighting,
          dirLightCount: Math.min(PP.dirLightCount, 4),
          xy: PP.runtime
        };
        try {
          const sP = JP.material(AP);
          return sP && zf(JP.programKey(sP, !1, fP)) ? (await sP.ready, PP.isCancelled() ? Vw : sP.bindGroupLayout ? await async function(PP, JP, RP, AP) {
            const {
              device: fP
            } = PP;
            let sP, SP;
            fP.pushErrorScope("validation");
            try {
              sP = PP.pipelineBuild(JP, RP, AP)
            } finally {
              SP = fP.popErrorScope().catch((() => null))
            }
            const [GP, lP] = await Promise.all([SP, sP.built.then((() => null), (PP => null !== PP && void 0 !== PP ? PP : new Error("pipeline failed")))]);
            if (!GP && !lP) return Vw;
            const wP = await PI(sP.module),
              IP = wP.length > 0 ? wP.map((PP => `${sP.name} ${PP.lineNum}:${PP.linePos}: ${PP.message}`)).join("\n") : `${sP.name}: ${JI(null!==lP&&void 0!==lP?lP:GP)}`;
            return {
              status: "failed",
              material: JP.model.name,
              message: IP
            }
          }(JP, sP, JP.programKey(sP, "none" !== sP.texture, fP), RP): (console.warn(`Shader pack: skipped the compile check for "${AP.name}", whose textures failed to load`), Ew)) : Vw
        } catch (sP) {
          return {
            status: "failed",
            material: AP.name,
            message: JI(sP)
          }
        }
      }(PP, JP, AP, RP))
    }))),
    SP = function(PP, JP) {
      let RP, AP, fP = !1;
      const sP = new Promise((sP => {
        var SP;
        RP = setTimeout((() => {
          sP("timeout")
        }), null !== (SP = JP.timeoutMs) && void 0 !== SP ? SP : bw), AP = setInterval((() => {
          JP.isCancelled() && sP("NR")
        }), 50), PP.lost.then((() => {
          fP = !0, sP("lost")
        }))
      }));
      return {
        signal: sP,
        lost: () => fP,
        dispose: () => {
          clearTimeout(RP), clearInterval(AP)
        }
      }
    }(JP.device, PP);
  let GP;
  try {
    GP = await Promise.race([sP.then((() => "done")), SP.signal])
  } finally {
    SP.dispose()
  }
  if ("NR" === GP || RP()) return {
    status: "NR"
  };
  const lP = fP.find((PP => "failed" === PP.status));
  return lP && "lost" !== GP && !SP.lost() && await new Promise((PP => {
    setTimeout(PP, 0)
  })), "lost" === GP || SP.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : lP ? {
    status: "failed",
    failure: {
      material: lP.material,
      message: lP.message
    }
  } : "timeout" === GP ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(wP=PP.timeoutMs)&&void 0!==wP?wP:bw)/1e3} s`), {
    status: "skipped"
  }) : fP.some((PP => "skipped" === PP.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var wP
}
async function PI(PP) {
  if (!PP) return [];
  try {
    return (await PP.getCompilationInfo()).messages.filter((PP => "error" === PP.type))
  } catch {
    return []
  }
}

function JI(PP) {
  var JP;
  return null !== (JP = null === PP || void 0 === PP ? void 0 : PP.message) && void 0 !== JP ? JP : String(PP)
}

function RI(PP, JP, RP, AP, fP) {
  zf(JP) ? PI(AP).then((JP => {
    const [AP] = JP;
    IJ(PP, "terrain", RP, fP, AP ? `${AP.lineNum}:${AP.linePos} error: ${AP.message}` : null)
  })) : IJ(PP, "terrain", RP, fP)
}
var AI = RP(41350),
  fI = RP(41361),
  sI = RP(41378),
  SI = RP(5093);

function GI(PP, JP, RP, AP, fP) {
  const sP = Math.hypot(RP[0], RP[1], RP[2]);
  if (!(sP > 0)) return;
  const SP = [RP[0] / sP, RP[1] / sP, RP[2] / sP],
    GP = [Math.floor(JP[0]), Math.floor(JP[1]), Math.floor(JP[2])],
    lP = [0, 0, 0],
    wP = [1 / 0, 1 / 0, 1 / 0],
    IP = [1 / 0, 1 / 0, 1 / 0];
  for (let vP = 0; vP < 3; vP++) SP[vP] > 0 ? (lP[vP] = 1, wP[vP] = (GP[vP] + 1 - JP[vP]) / SP[vP], IP[vP] = 1 / SP[vP]) : SP[vP] < 0 && (lP[vP] = -1, wP[vP] = (GP[vP] - JP[vP]) / SP[vP], IP[vP] = -1 / SP[vP]);
  const {
    hg: gP
  } = PP;
  let jP = PP.vPP(GP[0], GP[1], GP[2]);
  for (;;) {
    const JP = wP[0] < wP[1] ? wP[0] < wP[2] ? 0 : 2 : wP[1] < wP[2] ? 1 : 2;
    if (wP[JP] > AP) return;
    const RP = lP[JP] > 0 ? GP[JP] + 1 : GP[JP];
    GP[JP] += lP[JP], wP[JP] += IP[JP];
    const sP = PP.vPP(GP[0], GP[1], GP[2]),
      SP = sP !== jP && !(PP.opaque[jP] && PP.opaque[sP]);
    if (SP) {
      const AP = [GP[0], GP[1], GP[2]];
      AP[JP] = RP;
      const sP = Math.floor(AP[0] / gP),
        SP = Math.floor(AP[1] / gP),
        lP = Math.floor(AP[2] / gP);
      !PP.isDrawn(sP, SP, lP) && PP.hasParts(sP, SP, lP) && fP.add(`${sP},${SP},${lP}`)
    }
    if (SP && PP.occluders[sP]) return;
    jP = sP
  }
}

function lI(PP, JP) {
  return PP.group - JP.group || PP.nearest - JP.nearest
}
class wI {
  constructor(PP, JP) {
    this.device = PP, this.ZH = JP, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
  }
  createBuffer() {
    return this.device.createBuffer({
      label: "terrain-chunk-slots",
      size: this.data.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  allocate() {
    var PP;
    const JP = null !== (PP = this.free.pop()) && void 0 !== PP ? PP : this.next++;
    if (8 * JP >= this.data.length) {
      const PP = new Float32Array(2 * this.data.length);
      PP.set(this.data), this.data = PP, this.words = new Uint32Array(PP.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.ZH()
    }
    return JP
  }
  release(PP) {
    this.free.push(PP)
  }
  set(PP, JP, RP, AP, fP) {
    const sP = 8 * PP + af;
    this.data[sP] = JP, this.data[sP + 1] = RP, this.data[sP + 2] = AP, this.setVisibility(PP, fP)
  }
  setVisibility(PP, JP) {
    this.data[8 * PP + Yf] = JP, this.markDirty(PP, PP)
  }
  setFaces(PP, JP, RP) {
    const AP = 8 * PP;
    this.words[AP + Wf] = JP, this.words[AP + mf] = RP, this.markDirty(PP, PP)
  }
  markDirty(PP, JP) {
    this.dirtyMin = Math.min(this.dirtyMin, PP), this.dirtyMax = Math.max(this.dirtyMax, JP)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const II = hf,
  gI = !0;
const jI = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: II.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  vI = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class yI {
  constructor(PP) {
    this.device = PP, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(xf), this.dirLightUniforms = this.frameUniforms.subarray(pf.dirLights, pf.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, rJ.c)(), this.faceGroups = !0, this.visibilityGraph = gI, this.visCull = gI, this.visCheck = !1, this.visCullMinDistance = sI.f, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new LI, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.xy = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new Bw(PP, ((PP, JP) => this.recordsGroup(PP, JP))), this.slots = new wI(PP, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = TJ(PP), this.frameLayout = PP.createBindGroupLayout({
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
    }), this.frameBuffer = PP.createBuffer({
      label: "terrain-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = PP.createSampler({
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
      bind: (PP, JP) => this.createBinding(this.opaqueRenderable, JP, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (PP, JP) => this.createBinding(this.transparentRenderable, JP, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(PP, JP) {
    this.sceneDepth = new Qw(this.device, this.transparentRenderable, PP, JP)
  }
  createFrameBindGroup() {
    let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
          buffer: null !== PP && void 0 !== PP ? PP : this.slots.buffer
        }
      }, {
        binding: 3,
        resource: {
          buffer: null !== JP && void 0 !== JP ? JP : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(PP, JP) {
    const RP = null !== JP && void 0 !== JP ? JP : PP;
    let AP = this.recordsGroups.get(RP);
    return AP || (AP = this.createFrameBindGroup(PP, JP), this.recordsGroups.set(RP, AP)), AP
  }
  setChunkMesh(PP, JP, RP) {
    var AP;
    let fP = this.chunks.get(PP);
    fP ? (this.dropPending(fP), this.remeshOwed.delete(fP)) : (fP = {
      mesh: PP,
      slot: this.slots.allocate(),
      origin: [RP[0], RP[1], RP[2]],
      material: null,
      vertices: null,
      lit: !1,
      faceCount: 0,
      vertexCount: 0,
      packed: !1,
      lostRemeshes: 0,
      pendingLosses: 0,
      lostRetryAt: 0,
      visibility: PP.visibility,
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
    }, this.chunks.set(PP, fP), this.writeSlot(fP));
    const sP = (0, Xw.h)(JP),
      SP = {
        material: PP.material ? this.materialFor(PP.material) : null,
        packed: !!JP.packedVertices,
        vertexCount: sP,
        faceCount: sP / 4,
        faceGroups: null !== (AP = JP.faceGroups) && void 0 !== AP ? AP : null
      };
    if (0 === SP.faceCount) return this.geometry.release(fP), void this.setShape(fP, SP);
    const GP = this.geometry.replace(fP, JP, SP.faceCount, sP, this.lighting);
    if ("tooBig" === GP) return this.setShape(fP, SP), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${fP.vertexCount} vertices is more than a buffer may hold, and is left out.`);
    "placed" === GP ? (fP.pendingLosses = 0, this.setShape(fP, SP), this.setFaces(fP)) : this.pending.set(fP, {
      ...SP,
      slot: fP.slot,
      vertices: GP,
      lit: !1
    }), JP.Zy && this.setChunkMeshLight(PP, JP.Zy)
  }
  setChunkMeshLight(PP, JP) {
    const RP = this.chunks.get(PP);
    var AP;
    RP && this.geometry.setLight(null !== (AP = this.pending.get(RP)) && void 0 !== AP ? AP : RP, JP)
  }
  setShape(PP, JP) {
    PP.material = JP.material, PP.packed = JP.packed, PP.vertexCount = JP.vertexCount, PP.faceCount = JP.faceCount;
    const {
      faceGroups: RP
    } = JP;
    if (PP.faceGroups = RP, RP) {
      const JP = AI.k;
      PP.planePX = RP[JP], PP.planeNX = RP[JP + 1], PP.planePY = RP[JP + 2], PP.planeNY = RP[JP + 3], PP.planePZ = RP[JP + 4], PP.planeNZ = RP[JP + 5]
    }
    this.drawWhole(PP)
  }
  setFaces(PP) {
    PP.packed && this.slots.setFaces(PP.slot, PP.vertices.start + PP.faceCount, PP.faceCount)
  }
  dropPending(PP) {
    const JP = this.pending.get(PP);
    JP && (this.geometry.release(JP), this.pending.delete(PP))
  }
  settlePending(PP, JP) {
    const RP = JP.vertices,
      {
        page: AP
      } = RP;
    AP.lost(RP) ? (this.dropPending(PP), this.remeshOwed.add(PP)) : AP.draws(RP, this.lighting) ? (PP.pendingLosses = 0, this.geometry.release(PP), this.pending.delete(PP), this.setShape(PP, JP), PP.vertices = RP, PP.lit = JP.lit, this.setFaces(PP)) : this.lighting && !JP.lit && this.geometry.lightFullSky([JP], JP.vertexCount)
  }
  drawStats() {
    let PP = this.transparent.length;
    for (const JP of this.opaqueBatches) PP += JP.meshes.length;
    return {
      drawn: PP,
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
  removeChunkMesh(PP) {
    const JP = this.chunks.get(PP);
    JP && (this.dropPending(JP), this.remeshOwed.delete(JP), this.geometry.release(JP), this.slots.release(JP.slot), this.chunks.delete(PP))
  }
  remeshLost(PP, JP) {
    this.geometry.release(JP), this.remesh(PP, JP, JP.lostRemeshes++)
  }
  remesh(PP, JP, RP) {
    JP.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** RP);
    const AP = PP.dg,
      [fP, sP, SP] = AP.oSP(JP.origin[0], JP.origin[1], JP.origin[2]),
      GP = AP.Oz.rz(fP, sP, SP);
    GP && (GP.Wz = !0, GP.Nz = !0, AP.mz(GP, !1))
  }
  chooseFaceRanges(PP, JP, RP) {
    const AP = this.faceRanges;
    PP.faceMask = RP, PP.rangeCount = (0, fI.m)(JP, RP, AP), PP.first0 = AP[0], PP.count0 = AP[1], PP.first1 = AP[2], PP.count1 = AP[3]
  }
  drawWhole(PP) {
    PP.faceMask = -1, PP.faceEpoch = -1, PP.rangeCount = 1, PP.first0 = 0, PP.count0 = PP.faceCount
  }
  writeSlot(PP) {
    const [JP, RP, AP] = this.originOffset;
    this.slots.set(PP.slot, PP.origin[0] - JP, PP.origin[1] - RP, PP.origin[2] - AP, PP.visibility)
  }
  materialFor(PP) {
    const JP = this.materials.get(PP);
    if (JP) return JP;
    const RP = Nw(PP);
    if (!RP) return this.warnOnce(`material:${PP.name}`, `Lite terrain cannot draw material "${PP.name}"; its chunks are skipped.`), null;
    const {
      model: AP,
      atlas: fP,
      texture: sP,
      animated: SP,
      uniformData: GP
    } = RP, lP = {
      id: this.materials.size,
      model: AP,
      texture: sP,
      animated: SP,
      uniformData: GP,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${PP.name}`,
        size: GP.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: RP.liquid,
      customRenderMat: RP.customRenderMat,
      atlasCount: 0,
      PRP: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(PP, lP), this.device.queue.writeBuffer(lP.uniformBuffer, 0, GP), lP.ready = this.createMaterialBindGroup(lP, fP).catch((JP => {
      console.error(`Lite terrain failed to load the textures of material "${PP.name}"`, JP)
    })), lP
  }
  materialLayout(PP) {
    const JP = function(PP) {
        const JP = ["uniforms"];
        if ("atlas" === PP.texture) {
          PP.animated && JP.push("animData"), JP.push("sampler");
          for (let RP = 0; RP < PP.atlasCount; RP++) JP.push("textureArray")
        } else "single" === PP.texture && JP.push("sampler", "texture");
        return JP
      }(PP),
      RP = JP.join(",");
    let AP = this.materialLayouts.get(RP);
    if (!AP) {
      const PP = GPUShaderStage.FRAGMENT;
      AP = this.device.createBindGroupLayout({
        label: `terrain-material-${RP}`,
        entries: JP.map(((JP, RP) => {
          switch (JP) {
            case "uniforms":
              return {
                binding: RP, visibility: GPUShaderStage.VERTEX | PP, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: RP, visibility: GPUShaderStage.VERTEX | PP, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: RP, visibility: PP, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: RP, visibility: PP, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: RP, visibility: PP, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(RP, AP)
    }
    return AP
  }
  async createMaterialBindGroup(PP, JP) {
    const RP = [{
      buffer: PP.uniformBuffer
    }];
    if (JP) {
      const AP = await JJ(this.device, JP.sources);
      PP.atlasCount = AP.length, PP.PRP = AP[0].layerWidth, PP.atlasLayers = AP[0].layers, JP.animDataPerTex && RP.push({
        buffer: UP(this.device, Float32Array.from(JP.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), RP.push(this.sampler);
      for (const PP of AP) RP.push(PP.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === PP.texture) {
      const {
        url: JP
      } = PP.model.diffuseTexture.source, {
        pixels: AP,
        width: fP,
        height: sP
      } = await PJ(JP);
      RP.push(this.sampler), RP.push(bP(this.device, AP, fP, sP, 1, `terrain-${JP}`).createView({
        dimension: "2d"
      }))
    }
    const AP = this.materialLayout(this.programKey(PP, !1));
    PP.bindGroupLayout = AP, PP.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${PP.model.name}`,
      layout: AP,
      entries: RP.map(((PP, JP) => ({
        binding: JP,
        resource: PP
      })))
    })
  }
  programKey(PP, JP) {
    let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const AP = RP ? RP.lighting : this.lighting,
      fP = RP ? RP.xy : this.xy,
      sP = {
        texture: PP.texture,
        atlasCount: PP.atlasCount,
        PRP: PP.PRP,
        atlasLayers: PP.atlasLayers,
        animated: PP.animated,
        alphaTest: PP.model.transparencyMode === aP.q.alphaTest,
        lighting: AP,
        dirLightCount: RP ? RP.dirLightCount : this.dirLightCount,
        packed: JP
      };
    if (!fP) return sP;
    const SP = this.shaderPackFields(PP, fP),
      GP = "atlas" === PP.texture && PP.model.transparencyMode === aP.q.opaque && wf(SP.packVariant);
    return {
      ...sP,
      ...SP,
      alphaTest: sP.alphaTest || GP
    }
  }
  shaderPackFields(PP, JP) {
    const RP = this.packVariant(PP, JP);
    return void 0 === RP ? Gf : {
      packVariant: RP,
      liquid: PP.liquid
    }
  }
  packVariant(PP, JP) {
    return PP.customRenderMat ? void 0 : function(PP, JP) {
      const RP = PP ? PP.defineFor(JP ? "liquid" : "terrain") : 0;
      return 0 === RP ? void 0 : RP
    }(JP, PP.liquid)
  }
  isBlended(PP) {
    return PP.model.transparencyMode === aP.q.alphaBlend
  }
  shaderModule(PP, JP) {
    let RP = this.modules.get(PP);
    return RP || (RP = this.device.createShaderModule({
      label: JP,
      code: PP
    }), this.modules.set(PP, RP)), RP
  }
  pipelineFor(PP, JP, RP) {
    let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!PP.bindGroupLayout) return null;
    if (!AP) return this.pipelineOf(PP, JP, RP);
    const fP = this.pipelineIdNow(PP, JP, !0, RP),
      sP = this.pipelines.get(fP);
    if (sP) return sP;
    const SP = this.pipelineOf(PP, JP, RP);
    return SP && void 0 === sP && this.startPipeline(fP, PP, {
      ...this.programKey(PP, JP),
      resting: AP
    }, RP), SP
  }
  pipelineOf(PP, JP, RP) {
    const AP = this.pipelineIdNow(PP, JP, !1, RP),
      fP = this.pipelines.get(AP);
    return void 0 !== fP ? fP : (this.startPipeline(AP, PP, this.programKey(PP, JP), RP), null)
  }
  pipelineIdNow(PP, JP, RP, AP) {
    const {
      lighting: fP,
      dirLightCount: sP
    } = this, {
      transparencyMode: SP,
      backFaceCulling: GP
    } = PP.model, lP = this.packVariant(PP, this.xy), wP = (JP ? 2 : 0) + (RP ? 1 : 0), IP = PP.pipelineIds[wP];
    if (null !== IP && IP.lighting === fP && IP.dirLightCount === sP && IP.packVariant === lP && IP.transparencyMode === SP && IP.cull === GP && IP.atlasCount === PP.atlasCount && IP.PRP === PP.PRP && IP.atlasLayers === PP.atlasLayers && IP.colorFormat === AP._colorFormat && IP.depthStencilFormat === AP._depthStencilFormat && IP.sampleCount === AP._sampleCount) return IP.id;
    const gP = this.programKey(PP, JP),
      jP = this.pipelineId(PP, RP ? {
        ...gP,
        resting: RP
      } : gP, AP);
    return PP.pipelineIds[wP] = {
      id: jP,
      lighting: fP,
      dirLightCount: sP,
      packVariant: lP,
      transparencyMode: SP,
      cull: GP,
      atlasCount: PP.atlasCount,
      PRP: PP.PRP,
      atlasLayers: PP.atlasLayers,
      colorFormat: AP._colorFormat,
      depthStencilFormat: AP._depthStencilFormat,
      sampleCount: AP._sampleCount
    }, jP
  }
  pipelineId(PP, JP, RP) {
    return zI(JP, this.isBlended(PP), PP.model.backFaceCulling, RP)
  }
  pipelineBuild(PP, JP, RP) {
    var AP;
    const fP = this.pipelineId(PP, JP, RP);
    return null !== (AP = this.builds.get(fP)) && void 0 !== AP ? AP : this.startPipeline(fP, PP, JP, RP)
  }
  startPipeline(PP, JP, RP, AP) {
    var fP;
    this.pipelines.set(PP, null);
    const sP = Ff(RP),
      SP = this.isBlended(JP),
      GP = this.shadowMask && AP._depthStencilFormat ? function(PP, JP, RP, AP) {
        if (void 0 === PP.packVariant || PP.liquid || JP) return "none";
        const fP = (0, NJ.i)(PP.packVariant);
        return null === fP || void 0 === fP || !fP.sunShadow || !kA(fP, RP) || fP.discards || PP.alphaTest && wf(PP.packVariant) ? "none" : AP ? "edge" : "plain"
      }(RP, SP, !!this.sunShadow, AP._sampleCount > 1) : "none";
    let lP;
    try {
      lP = kf(RP, !!this.sunShadow, GP)
    } catch (pP) {
      if (!zf(RP)) throw pP;
      return this.failedPackBuild(PP, RP, sP, pP)
    }
    const wP = this.shaderModule(lP, sP),
      IP = [];
    RP.packed || (IP.push(function(PP, JP) {
      const RP = [{
        shaderLocation: II.position,
        offset: YR.d.Ps,
        format: "float32x3"
      }, {
        shaderLocation: II.normal,
        offset: YR.d.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: II.color,
        offset: YR.d.colorOffset,
        format: "unorm8x4"
      }];
      return PP && RP.push({
        shaderLocation: II.uv,
        offset: YR.d.uvOffset,
        format: "float32x2"
      }), JP && RP.push({
        shaderLocation: II.blockFlagWords,
        offset: YR.d.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: YR.d.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: RP
      }
    }("none" !== RP.texture, zf(RP))), RP.lighting && IP.push(jI));
    const gP = JP.model.backFaceCulling,
      jP = {
        label: sP,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, JP.bindGroupLayout, ...FG(this.device, RP, !!this.sunShadow, "none" !== GP)]
        }),
        vertex: {
          module: wP,
          entryPoint: "mainVertex",
          buffers: IP
        },
        fragment: LJ({
          module: wP,
          entryPoint: "mainFragment"
        }, AP, SP ? vI : null),
        depthStencil: AP._depthStencilFormat ? {
          format: AP._depthStencilFormat,
          depthCompare: null !== (fP = AP._depthCompare) && void 0 !== fP ? fP : hJ,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: AP._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: gP ? "back" : "none"
        }
      },
      vP = RP.resting ? 0 : 1;
    this.compiling += vP;
    const yP = "none" === GP ? this.device.createRenderPipelineAsync(jP) : this.startMaskPipelines(wP, jP, "edge" === GP);
    yP.then((JP => {
      this.compiling -= vP, this.pipelines.set(PP, JP)
    }), (PP => {
      this.compiling -= vP, console.error(`Lite terrain pipeline ${sP} failed`, PP), RI(this.device, RP, sP, wP, PP)
    }));
    const zP = {
      name: sP,
      module: wP,
      built: yP
    };
    return this.builds.set(PP, zP), zP
  }
  startMaskPipelines(PP, JP, RP) {
    const AP = JP.depthStencil,
      fP = this.device.createRenderPipelineAsync(RP ? JP : {
        ...JP,
        depthStencil: {
          ...AP,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      sP = this.device.createRenderPipelineAsync({
        ...JP,
        label: `${JP.label}-prepass`,
        fragment: {
          module: PP,
          entryPoint: "prepassFragment",
          targets: [{
            format: Cw
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([fP, sP]).then((PP => {
      let [JP, RP] = PP;
      return this.prepassOf.set(JP, RP), this.maskPipelines++, JP
    }))
  }
  failedPackBuild(PP, JP, RP, AP) {
    console.error(`Lite terrain pipeline ${RP} failed`, AP), RI(this.device, JP, RP, null, AP);
    const fP = Promise.reject(AP);
    fP.catch((() => {}));
    const sP = {
      name: RP,
      module: null,
      built: fP
    };
    return this.builds.set(PP, sP), sP
  }
  checkShaderPack(PP) {
    return uw(PP, {
      device: this.device,
      target: this.target,
      material: PP => this.materialFor(PP),
      programKey: (PP, JP, RP) => this.programKey(PP, JP, RP),
      pipelineBuild: (PP, JP, RP) => this.pipelineBuild(PP, JP, RP)
    })
  }
  createBinding(PP, JP, RP) {
    return this.target = JP, {
      renderable: PP,
      pipeline: WJ(this.device, JP),
      draw: PP => {
        this.geometry.setDrawing(!0);
        try {
          return RP ? this.drawTransparent(PP, JP) : this.drawOpaque(PP, JP)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(PP, JP) {
    var RP, AP, fP, sP;
    const {
      mj: SP
    } = PP;
    this.lighting = PP.bz;
    const GP = (0, xw.y)(JP);
    this.dirLightCount = Math.min(GP, 4), this.xy = null !== (RP = SP.xy) && void 0 !== RP ? RP : null, GP > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(PP, JP), this.animateMaterials(JP.animTick);
    const lP = SP.tj,
      wP = lP[0] !== this.originOffset[0] || lP[1] !== this.originOffset[1] || lP[2] !== this.originOffset[2];
    wP && (this.originOffset[0] = lP[0], this.originOffset[1] = lP[1], this.originOffset[2] = lP[2]);
    const IP = JP.eye;
    this.eye[0] = IP[0], this.eye[1] = IP[1], this.eye[2] = IP[2], this.writeShaderPackInputs();
    const gP = JP.projectionMatrix,
      jP = 0 === gP[15];
    let vP = 0;
    (wP || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: yP
    } = this;
    mJ(this.transparentRenderable._worldCenter, JP, YJ), this.resetBatches(jP), this.transparent.length = 0, this.unlit.length = 0;
    const zP = SP.dg.ag,
      pP = zP / 2 * Math.sqrt(3);
    let xP = 0;
    const LP = !!this.xy && lf(this.xy.defineFor("liquid"));
    let HP = !1;
    const ZP = null !== (AP = null === (fP = SP.FY) || void 0 === fP ? void 0 : fP.visibility) && void 0 !== AP ? AP : null,
      nP = this.visCull && jP && 0 === this.compiling && null !== ZP && SP.dg.fIP[0] >= this.visCullMinDistance ? this.target : null,
      DP = this.visPassable,
      TP = this.visCandidates,
      hP = this.visCandidateBatches;
    DP.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let aP = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let YP = 0;
    const iP = (PP, RP) => {
      if (!RP) return this.transparent.push(PP), void(YP += 2 * PP.faceCount);
      if (null !== PP.faceGroups && RP.faceCull) {
        if (0 === vP && (vP = (0, fI.e)(gP, JP.renderWidth, JP.renderHeight), vP !== this.faceFocalPx && (this.faceFocalPx = vP, yP = ++this.faceEpoch)), PP.faceEpoch !== yP) {
          PP.faceEpoch = yP;
          const JP = Math.sqrt(PP.distance) + pP,
            RP = (0, fI.i)(PP.planePX, PP.planeNX, PP.planePY, PP.planeNY, PP.planePZ, PP.planeNZ, this.eye[0] - (PP.origin[0] - this.originOffset[0]), this.eye[1] - (PP.origin[1] - this.originOffset[1]), this.eye[2] - (PP.origin[2] - this.originOffset[2]), (0, fI.f)(JP, vP));
          RP !== PP.faceMask && this.chooseFaceRanges(PP, PP.faceGroups, RP)
        }
        if (0 === PP.rangeCount) return
      } else - 1 !== PP.faceMask && this.drawWhole(PP);
      RP.meshes.push(PP), YP += 2 * ((PP.rangeCount > 0 ? PP.count0 : 0) + (PP.rangeCount > 1 ? PP.count1 : 0))
    };
    for (const [mP, OP] of this.pending) this.settlePending(mP, OP);
    for (const mP of this.remeshOwed) performance.now() >= mP.lostRetryAt && (this.remeshOwed.delete(mP), this.remesh(SP, mP, mP.pendingLosses++));
    for (const mP of this.chunks.values()) {
      wP && this.writeSlot(mP);
      const PP = mP.mesh.visibility;
      PP !== mP.visibility && (mP.visibility = PP, this.slots.setVisibility(mP.slot, PP));
      const {
        material: RP
      } = mP;
      this.geometry.lost(mP) && performance.now() >= mP.lostRetryAt && this.remeshLost(SP, mP);
      const AP = !(null === RP || void 0 === RP || !RP.bindGroup) && this.geometry.backed(mP),
        fP = AP && this.lighting && !mP.vertices.page.twin;
      if (nP && (Number.isNaN(mP.key) && (mP.ci = Math.floor(mP.origin[0] / zP), mP.cj = Math.floor(mP.origin[1] / zP), mP.ck = Math.floor(mP.origin[2] / zP), mP.key = (0, SI.i)(mP.ci, mP.cj, mP.ck)), (!AP || PP < 1 || fP || !this.batchDraws(RP, mP.packed, nP)) && this.visSeeThrough(mP, nP) && DP.add(mP.key)), !AP) continue;
      fP || (mP.lostRemeshes = 0);
      const sP = mP.origin[0] - this.originOffset[0],
        GP = mP.origin[1] - this.originOffset[1],
        lP = mP.origin[2] - this.originOffset[2];
      if (!(0, Hw.d)(JP.frustum, sP, GP, lP, zP)) continue;
      const IP = sP + zP / 2 - this.eye[0],
        gP = GP + zP / 2 - this.eye[1],
        vP = lP + zP / 2 - this.eye[2];
      if (mP.distance = IP * IP + gP * gP + vP * vP, this.lighting && !mP.lit && (xP = Math.max(xP, mP.vertexCount), this.unlit.push(mP)), fP) continue;
      const yP = this.isBlended(RP) ? null : this.batchFor(RP, mP.packed, mP.vertices.page, 1 === PP, jP);
      nP ? (TP[aP] = mP, hP[aP++] = yP) : iP(mP, yP)
    }
    const WP = nP ? this.sweepVisibility(PP, JP, ZP) : null;
    null === (sP = (0, Jl.w)(SP)) || void 0 === sP || sP.update(JP.frustum, this.originOffset, zP, WP);
    for (let mP = 0; mP < aP; mP++) {
      const PP = TP[mP];
      !WP || WP.isDrawn(PP.ci, PP.cj, PP.ck) ? iP(PP, hP[mP]) : (this.visCulledParts++, this.visCulledTriangles += 2 * PP.faceCount)
    }
    for (const mP of this.transparent) HP ||= LP && mP.material.liquid && !mP.material.customRenderMat;
    this.submittedTriangles = YP, WP && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(PP, JP, WP)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(HP) : HP && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && xP > 0 && this.geometry.lightFullSky(this.unlit, xP);
    for (const mP of this.opaqueBatches) this.chunkSorter.sort(mP.meshes, 1) || mP.meshes.sort(pI);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(xI)
  }
  sweepVisibility(PP, JP, RP) {
    const {
      dg: AP
    } = PP.mj, fP = AP.ag, sP = this.visPassable, SP = this.eye[0] + this.originOffset[0], GP = this.eye[1] + this.originOffset[1], lP = this.eye[2] + this.originOffset[2];
    if (!RP.eyeClear(SP, GP, lP, JP.near, JP.projectionMatrix, AP)) return null;
    const [wP, IP] = AP.fIP, gP = RP.update(SP, GP, lP, fP, wP, IP, sP);
    return this.visSweeps = RP.sweeps, gP ? RP : null
  }
  visSeeThrough(PP, JP) {
    const {
      material: RP
    } = PP;
    return (!RP || !this.isBlended(RP)) && (PP.mesh.visibility < 1 || !(null !== RP && void 0 !== RP && RP.bindGroup) || PP.faceCount > 0 && (!this.geometry.backed(PP) || this.lighting && !PP.vertices.page.twin) || !this.batchDraws(RP, PP.packed, JP))
  }
  batchDraws(PP, JP, RP) {
    var AP;
    const fP = JP ? 2 : 0;
    if (PP === this.visDrawsMaterial && function(PP, JP) {
        return 0 !== (PP & 1 << JP)
      }(this.visDrawsBits, fP)) return 0 !== (this.visDrawsBits & 2 << fP);
    let sP = null !== (AP = this.visBatchDraws.get(PP)) && void 0 !== AP ? AP : 0;
    if (!(sP & 1 << fP)) {
      sP |= 1 << fP | (!!PP.bindGroupLayout && this.canDraw(PP, JP) && !!this.pipelines.get(this.pipelineIdNow(PP, JP, !1, RP)) ? 2 << fP : 0), this.visBatchDraws.set(PP, sP)
    }
    return this.visDrawsMaterial = PP, this.visDrawsBits = sP, 0 !== (sP & 2 << fP)
  }
  runVisCheck(PP, JP, RP) {
    const {
      mj: AP
    } = PP, {
      dg: fP
    } = AP, sP = fP.ag, SP = new Set;
    for (const vP of this.chunks.values()) SP.add(vP.key);
    const GP = XS.Matrix.FromArray(JP.viewProjectionMatrix).invert(),
      [lP, wP, IP] = this.originOffset,
      gP = new XS.Cy,
      jP = function(PP, JP, RP, AP) {
        const fP = new Set;
        for (let sP = 0; sP < 27; sP++)
          for (let SP = 0; SP < 48; SP++) {
            const GP = RP((SP + .5) / 48 * 2 - 1, (sP + .5) / 27 * 2 - 1);
            GI(PP, JP, [GP[0] - JP[0], GP[1] - JP[1], GP[2] - JP[2]], AP, fP)
          }
        return fP
      }({
        vPP: (PP, JP, RP) => fP.vPP(PP, JP, RP),
        occluders: RP.occluders,
        opaque: RP.opaque,
        hg: sP,
        isDrawn: (PP, JP, AP) => RP.isDrawn(PP, JP, AP),
        hasParts: (PP, JP, RP) => SP.has((0, SI.i)(PP, JP, RP))
      }, [this.eye[0] + lP, this.eye[1] + wP, this.eye[2] + IP], ((PP, JP) => (XS.Cy.TransformCoordinatesFromFloatsToRef(PP, JP, .5, GP, gP), [gP.x + lP, gP.y + wP, gP.z + IP])), (fP.fIP[0] + 1) * sP);
    this.visViolations = jP.size;
    for (const vP of jP) this.warnOnce(`vis:${vP}`, `Lite terrain cave culling skipped chunk ${vP}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const PP = this.xy;
    !PP || 0 === PP.defineFor("terrain") && 0 === PP.defineFor("liquid") || (this.shaderPackInputs ??= new kG(this.device, PP.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(PP, this.eye, this.lighting))
  }
  bindShaderPackInputs(PP, JP, RP) {
    var AP, fP, sP, SP;
    let GP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const lP = this.packVariant(JP, RP);
    if (void 0 === lP) return;
    this.shaderPackInputs || (this.shaderPackInputs = new kG(this.device, RP.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(RP, this.eye, this.lighting));
    const wP = lf(lP) ? null !== (AP = null === (fP = this.sceneDepth) || void 0 === fP ? void 0 : fP.view) && void 0 !== AP ? AP : this.standIn() : null,
      IP = GP ? null !== (sP = null === (SP = this.shadowMask) || void 0 === SP ? void 0 : SP.view) && void 0 !== sP ? sP : this.standIn() : null;
    this.shaderPackInputs.bind(PP, wP, XG(lP, !!this.sunShadow), IP, oG(lP), NG(lP), cG(lP))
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
    var PP, JP;
    return null !== (PP = null === (JP = this.shaderPackInputs) || void 0 === JP ? void 0 : JP.bindGroupFor(null, !0)) && void 0 !== PP ? PP : null
  }
  resetBatches(PP) {
    const JP = this.opaqueBatches;
    let RP = 0;
    for (const AP of JP) AP.meshes.length > 0 && (AP.meshes.length = 0, AP.faceCull = this.batchFaceCull(AP.material, PP), JP[RP++] = AP);
    JP.length = RP
  }
  orderBatches() {
    const PP = this.opaqueBatches;
    for (let JP = 0; JP < PP.length; JP++) {
      const RP = PP[JP];
      RP.group = JP;
      for (let AP = 0; AP < JP; AP++) {
        const JP = PP[AP];
        if (JP.material === RP.material && JP.packed === RP.packed) {
          RP.group = JP.group;
          break
        }
      }
      RP.nearest = RP.meshes.length > 0 ? RP.meshes[0].distance : 1 / 0
    }
    PP.sort(lI)
  }
  batchFor(PP, JP, RP, AP, fP) {
    for (const SP of this.opaqueBatches)
      if (SP.material === PP && SP.packed === JP && SP.page === RP && SP.resting === AP) return SP;
    const sP = {
      material: PP,
      packed: JP,
      page: RP,
      resting: AP,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(PP, fP)
    };
    return this.opaqueBatches.push(sP), sP
  }
  batchFaceCull(PP, JP) {
    return !(!JP || !(0, AI.n)(PP.model)) && (!this.xy || ! function(PP) {
      var JP;
      return !(null === (JP = (0, NJ.i)(PP)) || void 0 === JP || !JP.movesVertices)
    }(this.packVariant(PP, this.xy)))
  }
  writeFrameUniforms(PP, JP) {
    const RP = this.frameUniforms,
      AP = pf;
    if ((0, xw.B)(PP, RP), RP[AP.fogInfos] = JP.fogEnabled ? JP.fogMode : 0, RP[AP.fogInfos + 1] = JP.fogStart, RP[AP.fogInfos + 2] = JP.fogEnd, RP[AP.fogInfos + 3] = JP.fogDensity, RP.set(JP.fogColour, AP.fogColour), RP[AP.outputHeight] = JP.renderHeight, RP.set(JP.ambientColour, AP.sceneAmbient), (0, xw.u)(JP, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const JP = (0, Xw.j)(PP.vz, PP.Fy, PP.ky);
      for (let PP = 0; PP < 4; PP++) RP[AP.aoLevels + PP] = JP[PP] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, RP)
  }
  animateMaterials(PP) {
    const JP = Lf.anim;
    for (const RP of this.materials.values()) RP.animated && (RP.uniformData[JP] = PP, this.device.queue.writeBuffer(RP.uniformBuffer, 4 * JP, RP.uniformData, JP, 1))
  }
  canDraw(PP, JP) {
    return !("atlas" === PP.texture && !JP) || (this.warnOnce(`stride:${PP.id}`, `Lite terrain: material "${PP.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(PP, JP) {
    let RP = 0;
    PP.setBindGroup(1, this.frameBindGroup);
    for (const AP of this.opaqueBatches) {
      if (!AP.meshes.length || !this.canDraw(AP.material, AP.packed)) continue;
      const fP = this.pipelineFor(AP.material, AP.packed, JP, AP.resting);
      fP && (PP.setPipeline(fP), PP.setBindGroup(2, AP.material.bindGroup), this.xy && this.bindShaderPackInputs(PP, AP.material, this.xy, this.prepassOf.has(fP)), RP += this.drawBatch(PP, AP))
    }
    return RP
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(PP, JP, RP) {
    const AP = this.target,
      fP = this.xy;
    if (!AP || !fP || 0 === this.maskPipelines) return 0;
    let sP = 0,
      SP = null;
    this.geometry.setDrawing(!0);
    try {
      for (const GP of this.opaqueBatches) {
        if (!GP.meshes.length || !this.canDraw(GP.material, GP.packed)) continue;
        const lP = this.pipelineFor(GP.material, GP.packed, AP, GP.resting),
          wP = lP && this.prepassOf.get(lP);
        wP && (SP || (SP = PP.beginRenderPass(JP), SP.setBindGroup(0, RP), SP.setBindGroup(1, this.frameBindGroup)), SP.setPipeline(wP), SP.setBindGroup(2, GP.material.bindGroup), this.bindShaderPackInputs(SP, GP.material, fP, !0), sP += this.drawBatch(SP, GP))
      }
    } finally {
      var GP;
      null === (GP = SP) || void 0 === GP || GP.end(), this.geometry.setDrawing(!1)
    }
    return sP
  }
  drawBatch(PP, JP) {
    let RP = 0;
    for (const AP of JP.meshes) {
      const {
        rangeCount: JP
      } = AP;
      JP > 0 && (RP += this.geometry.draw(PP, AP, this.lighting, AP.first0, AP.count0), JP > 1 && (RP += this.geometry.draw(PP, AP, this.lighting, AP.first1, AP.count1)))
    }
    return RP
  }
  drawTransparent(PP, JP) {
    let RP = 0,
      AP = null,
      fP = null;
    PP.setBindGroup(1, this.frameBindGroup);
    for (const sP of this.transparent) {
      const SP = sP.material;
      if (!this.canDraw(SP, sP.packed)) continue;
      const GP = this.pipelineFor(SP, sP.packed, JP);
      GP && (GP !== AP && (PP.setPipeline(GP), AP = GP, this.xy && this.bindShaderPackInputs(PP, SP, this.xy)), SP !== fP && (PP.setBindGroup(2, SP.bindGroup), fP = SP), RP += this.geometry.draw(PP, sP, this.lighting))
    }
    return RP
  }
}

function zI(PP, JP, RP, AP) {
  return `${Ff(PP)}|${PP.atlasLayers}|${PP.PRP}|${JP}|${RP}|${AP._colorFormat}|${AP._depthStencilFormat}|${AP._sampleCount}`
}

function pI(PP, JP) {
  return PP.distance - JP.distance
}

function xI(PP, JP) {
  return JP.distance - PP.distance
}
class LI {
  constructor() {
    this.left = []
  }
  sort(PP, JP) {
    for (let RP = 0; RP < PP.length; RP++) {
      const JP = PP[RP].distance;
      if (JP - JP !== 0) return !1
    }
    return this.sortRange(PP, 0, PP.length, JP), !0
  }
  sortRange(PP, JP, RP, AP) {
    if (RP - JP <= 16) {
      for (let fP = JP + 1; fP < RP; fP++) {
        const RP = PP[fP],
          sP = AP * RP.distance;
        let SP = fP - 1;
        for (; SP >= JP && AP * PP[SP].distance > sP; SP--) PP[SP + 1] = PP[SP];
        PP[SP + 1] = RP
      }
      return
    }
    const fP = JP + RP >>> 1;
    if (this.sortRange(PP, JP, fP, AP), this.sortRange(PP, fP, RP, AP), AP * PP[fP - 1].distance <= AP * PP[fP].distance) return;
    const {
      left: sP
    } = this, SP = fP - JP;
    for (let IP = 0; IP < SP; IP++) sP[IP] = PP[JP + IP];
    let GP = 0,
      lP = fP,
      wP = JP;
    for (; GP < SP && lP < RP;) PP[wP++] = AP * PP[lP].distance < AP * sP[GP].distance ? PP[lP++] : sP[GP++];
    for (; GP < SP;) PP[wP++] = sP[GP++]
  }
}
const HI = Math.ceil(102);

function ZI(PP, JP, RP, AP) {
  let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : JP;
  const sP = Math.min(JP, RP),
    SP = new Uint32Array(PA(AP));
  for (let GP = 0; GP < AP; GP++) {
    const JP = Math.floor(GP * sP / AP),
      RP = Math.max(JP + 1, Math.floor((GP + 1) * sP / AP));
    for (let lP = 0; lP < AP; lP++) {
      const wP = Math.floor(lP * sP / AP),
        IP = Math.max(wP + 1, Math.floor((lP + 1) * sP / AP));
      let gP = 0;
      for (let AP = JP; AP < RP; AP++)
        for (let JP = wP; JP < IP; JP++) PP[AP * fP + JP] >= HI && gP++;
      if (2 * gP >= (RP - JP) * (IP - wP)) {
        const PP = lP + AP * GP;
        SP[PP >>> 5] |= 1 << (31 & PP)
      }
    }
  }
  return SP
}

function nI(PP) {
  return Math.max(1, Math.min(16, PP))
}
class DI {
  constructor(PP, JP) {
    let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = PP, this.loadTexture = JP, this.warn = RP, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(PP, JP) {
    return (PP.U_ !== this.builtVersion || this.blockCaster.length !== JP) && (this.build(PP, JP), !0)
  }
  build(PP, JP) {
    this.builtVersion = PP.U_;
    const RP = new Uint16Array(JP),
      AP = new Map;
    for (let fP = 1; fP < JP; fP++) {
      const JP = this.classify(PP, fP, AP);
      if (null === JP || JP === tR) {
        RP[fP] = null === JP ? 0 : tR;
        continue
      }
      let sP = this.byKey.get(JP.key);
      void 0 === sP && (sP = this.allocate(JP), this.byKey.set(JP.key, sP)), RP[fP] = sP
    }
    this.blockCaster = RP, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(PP, JP) {
    const RP = PP.zRP[JP];
    if ("function" !== typeof RP) return RP;
    try {
      return RP()
    } catch (AP) {
      return this.warnOnce(`Sun shadows: no caster option for block ${JP}: ${AP instanceof Error?AP.message:String(AP)}`), null
    }
  }
  classify(PP, JP, RP) {
    const AP = this.option(PP, JP);
    if ("none" === AP) return null;
    if (AP && AP.planes.length > 0) {
      const PP = AP.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(PP)}`,
        planes: PP
      }
    }
    if (PP.Wv[JP]) return null;
    const fP = PP.mv[JP] ? PP.E_(JP) : null;
    if (fP && fP.length >= 6) {
      const PP = function(PP) {
        const JP = new Uint32Array(16);
        for (let RP = 0; RP + 6 <= PP.length; RP += 6) {
          const AP = [0, 1, 2].map((JP => Math.max(0, Math.ceil(8 * PP[RP + JP] - .5)))),
            fP = [0, 1, 2].map((JP => Math.min(7, Math.floor(8 * PP[RP + JP + 3] - .5))));
          for (let PP = AP[2]; PP <= fP[2]; PP++)
            for (let RP = AP[1]; RP <= fP[1]; RP++)
              for (let sP = AP[0]; sP <= fP[0]; sP++) {
                const AP = sP + 8 * (RP + 8 * PP);
                JP[AP >>> 5] |= 1 << (31 & AP)
              }
        }
        return JP
      }(fP);
      return function(PP) {
        return PP.every((PP => 4294967295 === PP))
      }(PP) ? tR : PP.every((PP => 0 === PP)) ? null : {
        kind: "shape",
        key: `shape:${PP.join(",")}`,
        mask: PP
      }
    }
    if (PP.vN[JP] || !PP.yz[JP]) return null;
    const sP = [0, 1, 2, 3, 4, 5].map((AP => {
      const fP = PP.zz[6 * JP + AP];
      let sP = RP.get(fP);
      return void 0 === sP && (sP = function(PP) {
        if (!PP || PP.Yz) return null;
        const {
          uJP: JP,
          PRP: RP,
          EJP: AP
        } = PP;
        if (!JP || !RP || !(RP > 0) || void 0 === AP || !(AP >= 0)) return null;
        const fP = JP[0],
          sP = RP * RP * 4;
        if (!fP || fP.byteLength < sP) return null;
        const SP = Math.floor(fP.byteLength / sP),
          GP = JP[Math.floor(AP / SP)];
        if (!GP) return null;
        const lP = new Uint8Array(GP.buffer, GP.byteOffset, GP.byteLength),
          wP = AP % SP * sP;
        if (wP + sP > lP.length) return null;
        const IP = new Uint8Array(RP * RP);
        let gP = !1;
        for (let jP = 0; jP < IP.length; jP++) IP[jP] = lP[wP + 4 * jP + 3], gP ||= IP[jP] < HI;
        return gP ? {
          alpha: IP,
          width: RP
        } : null
      }(PP.az(fP)), RP.set(fP, sP)), sP
    }));
    if (sP.every((PP => null === PP))) return tR;
    const SP = nI(Math.max(...sP.map((PP => {
        var JP;
        return null !== (JP = null === PP || void 0 === PP ? void 0 : PP.width) && void 0 !== JP ? JP : 1
      })))),
      GP = new Uint32Array(PA(SP)).fill(4294967295),
      lP = sP.map((PP => null === PP ? GP : ZI(PP.alpha, PP.width, PP.width, SP)));
    return {
      kind: "cutout",
      key: `cutout:${SP}:${lP.map((PP=>PP.join(","))).join("|")}`,
      size: SP,
      faces: lP
    }
  }
  allocate(PP) {
    if (this.nextCaster >= JA) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const JP = this.nextCaster++;
    if (this.writeCaster(JP, bR, 0, 0, 0), "shape" === PP.kind) {
      const RP = this.allocateMask(PP.mask.length);
      RP >= 0 && (this.sink(RP, PP.mask), this.writeCaster(JP, VR, RP, 0, 8))
    } else if ("cutout" === PP.kind) {
      const RP = PA(PP.size),
        AP = this.allocateMask(6 * RP);
      if (AP >= 0) {
        const fP = new Uint32Array(6 * RP);
        PP.faces.forEach(((PP, JP) => {
          fP.set(PP, JP * RP)
        })), this.sink(AP, fP), this.writeCaster(JP, uR, AP, 0, PP.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(JP, PP.planes).finally((() => {
      this.planesLoading--
    })));
    return JP
  }
  async loadPlanes(PP, JP) {
    const RP = await Promise.all(JP.map((PP => this.texture(PP.texture))));
    if (RP.some((PP => null === PP))) return;
    const AP = RP,
      fP = nI(Math.max(...AP.map((PP => Math.min(PP.width, PP.height))))),
      sP = PA(fP),
      SP = this.allocateMask(JP.length * (4 + sP));
    if (SP < 0) return;
    const GP = new Uint32Array(JP.length * (4 + sP)),
      lP = 4 * JP.length;
    JP.forEach(((PP, JP) => {
      const RP = SP + lP + JP * sP;
      GP.set(function(PP, JP) {
        const [RP, AP] = PP.tangent, fP = Math.hypot(RP, AP) || 1, sP = RP / fP, SP = AP / fP, GP = PP.centre[0] * SP - PP.centre[1] * sP, lP = new Uint32Array(4);
        return new Float32Array(lP.buffer, 0, 3).set([sP, SP, GP]), lP[3] = JP, lP
      }(PP, RP), 4 * JP), GP.set(ZI(AP[JP].alpha, AP[JP].width, AP[JP].height, fP), lP + JP * sP)
    })), this.sink(SP, GP), this.writeCaster(PP, ER, SP, JP.length, fP)
  }
  texture(PP) {
    let JP = this.textures.get(PP);
    return JP || (JP = this.loadTexture(PP).catch((JP => (this.warn(`Sun shadows: no mask for ${PP}: ${JP instanceof Error?JP.message:String(JP)}`), null))), this.textures.set(PP, JP)), JP
  }
  allocateMask(PP) {
    if (this.nextMaskWord + PP > RA) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const JP = 32768 + this.nextMaskWord;
    return this.nextMaskWord += PP, JP
  }
  writeCaster(PP, JP, RP, AP, fP) {
    this.sink(0 + 4 * PP, Uint32Array.of(JP, RP, AP, fP))
  }
  warnOnce(PP) {
    this.warned.has(PP) || (this.warned.add(PP), this.warn(PP))
  }
}
var TI = RP(5082);

function hI(PP) {
  return !PP.Wz && !PP.Qm && !PP.sz
}

function aI() {
  return {
    bricks: new Uint32Array(eR),
    cells: new Uint16Array(32768),
    special: new Uint8Array(kR)
  }
}
class YI {
  constructor(PP, JP, RP) {
    let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = PP, this.writeVoxels = JP, this.writePool = RP, this.warn = AP, this.eyeChunk = null, this.slotChunk = new Array(rR).fill(null), this.slotVersion = new Float64Array(rR).fill(-1), this.slotPool = new Array(rR).fill(null), this.starved = new Uint8Array(rR), this.queue = [], this.queued = new Uint8Array(rR), this.queueSorted = !0, this.freePool = new Uint32Array(AA), this.freeCount = AA, this.casterTable = null, this.warnedPool = !1, this.scratch = aI(), this.victimScratch = aI(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * rR), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let fP = 0; fP < AA; fP++) this.freePool[fP] = 65535 - fP
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return AA - this.freeCount
  }
  chunkAdded(PP) {
    if (null === this.eyeChunk || !this.inRadius(PP.i, PP.j, PP.k)) return;
    const JP = CR(PP.i, PP.j, PP.k);
    this.slotChunk[JP] = PP, this.slotVersion[JP] = -1, this.enqueue(JP)
  }
  update(PP, JP, RP) {
    const AP = this.casters.blockCaster;
    if (AP !== this.casterTable) {
      this.casterTable = AP;
      for (let PP = 0; PP < rR; PP++) this.slotVersion[PP] = -1, this.slotChunk[PP] && this.enqueue(PP)
    }
    const fP = Math.floor(PP[0] / 32),
      sP = Math.floor(PP[1] / 32),
      SP = Math.floor(PP[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== fP || this.eyeChunk[1] !== sP || this.eyeChunk[2] !== SP) && (this.eyeChunk = [fP, sP, SP], this.follow(JP), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let GP = 0; GP < rR; GP++) {
      const PP = this.slotChunk[GP];
      PP && (PP.qm || PP.lz !== this.slotVersion[GP]) && this.enqueue(GP)
    }
    this.drain(RP), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(PP, JP) {
    this.records.set(JP, 4 * PP), this.windowTopStale = !0, this.writeVoxels(4 * PP, JP)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const PP = this.records;
    let JP = -1 / 0;
    for (let AP = 0; AP < PP.length; AP += 4) {
      const RP = 255 & PP[AP + 3];
      RP !== NR && RP !== cR || !this.inRadius(PP[AP], PP[AP + 1], PP[AP + 2]) || (JP = Math.max(JP, PP[AP + 1] * WR + (PP[AP + 3] >>> 8)))
    }
    const RP = JP === -1 / 0 ? 1 : JP + KR;
    RP !== this.windowTop[0] && (this.windowTop[0] = RP, this.writeVoxels(dR, this.windowTop))
  }
  follow(PP) {
    const JP = this.eyeChunk,
      [RP, AP, fP] = mR;
    for (let SP = -fP; SP <= fP; SP++)
      for (let fP = -AP; fP <= AP; fP++)
        for (let AP = -RP; AP <= RP; AP++) {
          var sP;
          const RP = JP[0] + AP,
            GP = JP[1] + fP,
            lP = JP[2] + SP,
            wP = CR(RP, GP, lP),
            IP = this.slotChunk[wP];
          if (IP && !IP.qm && IP.i === RP && IP.j === GP && IP.k === lP) continue;
          const gP = null !== (sP = PP(RP, GP, lP)) && void 0 !== sP ? sP : null;
          IP && (IP.i !== RP || IP.j !== GP || IP.k !== lP) && this.slotPool[wP] && (this.release(wP), this.record.fill(0), this.writeRecord(wP, this.record)), this.slotChunk[wP] = gP, this.slotVersion[wP] = -1, (gP || IP) && this.enqueue(wP)
        }
  }
  requeueStarved() {
    for (let PP = 0; PP < rR; PP++) this.starved[PP] && this.slotChunk[PP] && this.enqueue(PP)
  }
  enqueue(PP) {
    this.queued[PP] || (this.queued[PP] = 1, this.queue.push(PP), this.queueSorted = !1)
  }
  drain(PP) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const PP = new Map;
      for (const JP of this.queue) PP.set(JP, this.slotDistance(JP));
      this.queue.sort(((JP, RP) => PP.get(RP) - PP.get(JP))), this.queueSorted = !0
    }
    const JP = performance.now();
    let RP = 0;
    const AP = [];
    for (; this.queue.length > 0 && (0 === RP || performance.now() - JP < PP);) {
      const PP = this.queue.pop(),
        JP = this.slotChunk[PP];
      !JP || JP.qm || hI(JP) ? (this.queued[PP] = 0, this.encodeSlot(PP), RP++) : AP.push(PP)
    }
    for (let fP = AP.length - 1; fP >= 0; fP--) this.queue.push(AP[fP])
  }
  slotDistance(PP) {
    const JP = this.slotChunk[PP],
      RP = this.eyeChunk;
    return JP ? Math.max(Math.abs(JP.i - RP[0]), Math.abs(JP.j - RP[1]), Math.abs(JP.k - RP[2])) : 0
  }
  inRadius(PP, JP, RP) {
    const AP = this.eyeChunk,
      [fP, sP, SP] = mR;
    return Math.abs(PP - AP[0]) <= fP && Math.abs(JP - AP[1]) <= sP && Math.abs(RP - AP[2]) <= SP
  }
  release(PP) {
    const JP = this.slotPool[PP];
    if (JP) {
      for (let PP = JP.length - 1; PP >= 0; PP--) this.freePool[this.freeCount++] = JP[PP];
      this.slotPool[PP] = null
    }
  }
  encodeSlot(PP) {
    var JP, RP, AP, fP, sP;
    let SP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      GP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const lP = null !== (JP = null === (RP = this.slotPool[PP]) || void 0 === RP ? void 0 : RP.length) && void 0 !== JP ? JP : 0;
    this.release(PP), this.starved[PP] = 0;
    const wP = this.slotChunk[PP],
      IP = this.record;
    if (!wP || wP.qm || !wP.uj) return this.slotChunk[PP] = null, this.slotVersion[PP] = -1, IP.fill(0), this.writeRecord(PP, IP), void(lP > 0 && this.requeueStarved());
    this.slotVersion[PP] = wP.lz;
    const gP = this.encodeBricks(wP, PP, SP, GP);
    IP[0] = wP.i, IP[1] = wP.j, IP[2] = wP.k, IP[3] = gP, this.writeRecord(PP, IP), null === (AP = this.encoded) || void 0 === AP || AP.call(this, wP), GP && (null !== (fP = null === (sP = this.slotPool[PP]) || void 0 === sP ? void 0 : sP.length) && void 0 !== fP ? fP : 0) < lP && this.requeueStarved()
  }
  encodeBricks(PP, JP, RP, AP) {
    if (PP.Dy) return oR;
    const fP = this.casters.blockCaster,
      {
        data: sP,
        stride: SP,
        offset: GP
      } = PP.uj,
      [lP, wP, IP] = SP,
      gP = WR,
      {
        bricks: jP,
        cells: vP,
        special: yP
      } = RP;
    jP.fill(0), yP.fill(0);
    let zP = 0,
      pP = 0,
      xP = 0;
    for (let LP = 0; LP < gP; LP++) {
      const JP = LP >> 2,
        RP = 3 & LP,
        AP = PP.Uv[LP],
        SP = AP === TI.i ? -1 : AP < fP.length ? fP[AP] : 0;
      if (0 !== SP)
        for (let PP = 0; PP < gP; PP++) {
          const AP = PP >> 2,
            HP = 3 & PP;
          let ZP = GP + PP * lP + LP * wP;
          for (let PP = 0; PP < gP; PP++, ZP += IP) {
            let GP = SP;
            if (GP < 0) {
              const PP = sP[ZP];
              if (GP = PP < fP.length ? fP[PP] : 0, 0 === GP) continue
            }
            const lP = MR(AP, JP, PP >> 2),
              wP = UR(HP, RP, 3 & PP);
            jP[3 * lP + (wP >>> 5)] |= 1 << (31 & wP), vP[lP * FR + wP] = GP, zP++, xP = LP, GP === tR ? pP++ : yP[lP] = 1
          }
        }
    }
    return 0 === zP ? oR : 32768 === pP ? NR | xP << 8 : (this.writePoolEntries(JP, RP, AP), this.writeVoxels(qR + JP * eR, jP), cR | xP << 8)
  }
  writePoolEntries(PP, JP, RP) {
    const {
      bricks: AP,
      cells: fP,
      special: sP
    } = JP, SP = this.entry;
    let GP = 0;
    for (let IP = 0; IP < kR; IP++) GP += sP[IP];
    if (0 === GP) return;
    RP && this.freeCount < GP && this.evictBeyond(PP, GP);
    const lP = new Uint32Array(RP ? Math.min(GP, this.freeCount) : 0);
    let wP = 0;
    for (let IP = 0; IP < kR; IP++) {
      if (!sP[IP]) continue;
      const RP = 3 * IP;
      if (wP === lP.length) {
        this.dropSpecials(JP, IP), this.starved[PP] = 1;
        continue
      }
      const GP = this.freePool[--this.freeCount];
      lP[wP++] = GP;
      for (let PP = 0; PP < FR; PP++) {
        const JP = AP[RP + (PP >>> 5)] >>> (31 & PP) & 1 ? fP[IP * FR + PP] : 0;
        1 & PP ? SP[PP >> 1] |= JP << 16 : SP[PP >> 1] = JP
      }
      AP[RP + 2] = GP + 1, this.writePool(fA + 32 * GP, SP)
    }
    lP.length > 0 && (this.slotPool[PP] = lP)
  }
  evictBeyond(PP, JP) {
    const RP = this.slotDistance(PP),
      AP = [];
    for (let fP = 0; fP < rR; fP++) fP !== PP && this.slotPool[fP] && this.slotDistance(fP) > RP && AP.push(fP);
    AP.sort(((PP, JP) => this.slotDistance(JP) - this.slotDistance(PP)));
    for (const fP of AP) {
      if (this.freeCount >= JP) return;
      const PP = this.slotChunk[fP];
      PP && !PP.qm && PP.uj && (PP.lz === this.slotVersion[fP] || hI(PP)) && this.encodeSlot(fP, this.victimScratch, !1)
    }
  }
  dropSpecials(PP, JP) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const RP = 3 * JP;
    for (let AP = 0; AP < FR; AP++) PP.cells[JP * FR + AP] !== tR && (PP.bricks[RP + (AP >>> 5)] &= ~(1 << (31 & AP)))
  }
}
class iI {
  constructor(PP) {
    this.device = PP, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new zA, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.dg = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = PP.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = PP.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(PP, JP, RP) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: AP
    } = this;
    AP.Yg(PP, JP), RP.forEachSunShadowCaster((PP => {
      this.add(PP)
    })), AP.finish();
    const fP = 0 === AP.parts;
    if (fP && this.uploadedEmpty) return;
    this.uploadedEmpty = fP;
    const {
      queue: sP
    } = this.device, {
      words: SP
    } = AP;
    sP.writeBuffer(this.frameBuffer, 0, SP, 0, 16385), AP.refs > 0 && sP.writeBuffer(this.frameBuffer, 65540, SP, lA, AP.refs), fP || sP.writeBuffer(this.frameBuffer, 327684, SP, wA, AP.parts * GA)
  }
  add(PP) {
    const JP = this.gridFor(PP);
    if (!JP) return;
    const {
      frame: RP
    } = this, {
      dg: AP,
      worldAt: fP,
      instances: sP,
      instanceCount: SP,
      thin: GP
    } = PP;
    if (sP)
      for (let lP = 0; lP < SP; lP++) GP ? (xA(sP, 16 * lP, AP, fP, this.dg), RP.add(JP, this.dg)) : RP.add(JP, sP, 16 * lP);
    else RP.add(JP, AP, fP)
  }
  gridFor(PP) {
    let {
      geometry: JP,
      indexed: RP,
      first: AP,
      count: fP,
      skip: sP
    } = PP, SP = this.grids.get(JP);
    SP || (SP = new Map, this.grids.set(JP, SP));
    const GP = `${RP?AP:-1-AP}:${fP}:${null!==sP&&void 0!==sP?sP:""}`;
    let lP = SP.get(GP);
    if (void 0 !== lP || this.gridsFull) return lP;
    const wP = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = wP + 2;
    else if (wP > this.bakeDeadline) return;
    return lP = this.bake(JP, RP, AP, fP, sP), void 0 !== lP && SP.set(GP, lP), lP
  }
  bake(PP, JP, RP, AP, fP) {
    const sP = PP.vertexAttributes.find((PP => "position" === PP.kind)),
      SP = sP ? function(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const sP = PP => JP ? JP[RP + PP] : RP + PP,
          SP = PP => null !== fP && [0, 1, 2].some((JP => {
            const RP = sP(PP + JP);
            return RP >= fP[0] && RP < fP[1]
          })),
          GP = [1 / 0, 1 / 0, 1 / 0],
          lP = [-1 / 0, -1 / 0, -1 / 0];
        for (let LP = 0; LP + 2 < AP; LP += 3)
          if (!SP(LP))
            for (let JP = 0; JP < 3; JP++) {
              const RP = sP(LP + JP);
              for (let JP = 0; JP < 3; JP++) GP[JP] = Math.min(GP[JP], PP[3 * RP + JP]), lP[JP] = Math.max(lP[JP], PP[3 * RP + JP])
            }
        const wP = Math.max(lP[0] - GP[0], lP[1] - GP[1], lP[2] - GP[2]);
        if (!(wP > 0)) return null;
        const IP = wP / 64,
          gP = [0, 0, 0],
          jP = [0, 0, 0],
          vP = [0, 0, 0];
        for (let LP = 0; LP < 3; LP++) gP[LP] = Math.min(65, Math.ceil((lP[LP] - GP[LP]) / IP) + 1), jP[LP] = GP[LP] - IP / 2, vP[LP] = jP[LP] + gP[LP] * IP;
        const yP = new Uint32Array(Math.ceil(gP[0] * gP[1] * gP[2] / 32)),
          zP = new Float64Array(9),
          pP = [0, 0, 0],
          xP = [0, 0, 0];
        for (let LP = 0; LP + 2 < AP; LP += 3)
          if (!SP(LP)) {
            for (let JP = 0; JP < 3; JP++) {
              const RP = sP(LP + JP);
              for (let AP = 0; AP < 3; AP++) zP[3 * JP + AP] = PP[3 * RP + AP]
            }
            for (let PP = 0; PP < 3; PP++) {
              const JP = Math.min(zP[PP], zP[3 + PP], zP[6 + PP]),
                RP = Math.max(zP[PP], zP[3 + PP], zP[6 + PP]);
              pP[PP] = Math.max(0, Math.floor((JP - jP[PP]) / IP - 1e-6)), xP[PP] = Math.min(gP[PP] - 1, Math.floor((RP - jP[PP]) / IP + 1e-6))
            }
            for (let PP = pP[2]; PP <= xP[2]; PP++)
              for (let JP = pP[1]; JP <= xP[1]; JP++)
                for (let RP = pP[0]; RP <= xP[0]; RP++)
                  if (LA(zP, jP[0] + (RP + .5) * IP, jP[1] + (JP + .5) * IP, jP[2] + (PP + .5) * IP, IP / 2)) {
                    const AP = RP + gP[0] * (JP + gP[1] * PP);
                    yP[AP >>> 5] |= 1 << (31 & AP)
                  }
          } return {
          words: yP,
          lo: jP,
          hi: vP,
          cell: IP,
          dims: gP
        }
      }((0, PG.k)(sP, PP.vertexCount), JP ? PP.indexData : null, RP, AP, fP) : null;
    if (!SP) return null;
    const {
      words: GP,
      ...lP
    } = SP;
    if (this.gridTop + GP.length > gA) return void(this.gridsFull = !0);
    const wP = this.gridTop;
    return this.gridTop += GP.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * wP, GP), {
      ...lP,
      at: wP
    }
  }
}
const WI = Math.cos(1 * Math.PI / 180);

function mI(PP, JP) {
  return PP[0] * JP[0] + PP[1] * JP[1] + PP[2] * JP[2] < WI
}
async function OI(PP) {
  const {
    pixels: JP,
    width: RP,
    height: AP
  } = await PJ(PP), fP = new Uint8Array(RP * AP);
  for (let sP = 0; sP < fP.length; sP++) fP[sP] = JP[4 * sP + 3];
  return {
    width: RP,
    height: AP,
    alpha: fP
  }
}
class rI {
  constructor(PP, JP) {
    this.device = PP, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(ZA.m), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = PP.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = PP.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * BR,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = PP.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [RP, AP, fP] = ZA.n;
    this.volume = PP.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: RP,
        height: AP,
        depthOrArrayLayers: fP
      },
      dimension: "3d",
      format: "rgba8unorm",
      usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
    }), this.volumeView = this.volume.createView({
      label: "sun-shadow-volume"
    }), this.volumeSampler = PP.createSampler({
      label: "sun-shadow-volume",
      magFilter: "linear",
      minFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat",
      addressModeW: "repeat"
    }), this.work = PP.createBuffer({
      label: "sun-shadow-volume-work",
      size: ZA.m,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = JP ? new iI(PP) : null, this.entityStandIn = JP ? null : PP.createBuffer({
      label: "sun-shadow-entities-stand-in",
      size: 16,
      usage: GPUBufferUsage.STORAGE
    })
  }
  dispose() {
    var PP;
    null === (PP = this.stopWindow) || void 0 === PP || PP.call(this)
  }
  get tracesEntities() {
    return null !== this.entities
  }
  describePendingWork() {
    var PP, JP;
    const RP = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || RP.push("Lite sun shadow volume pipeline compiling");
    const AP = null !== (PP = null === (JP = this.casters) || void 0 === JP ? void 0 : JP.planesLoading) && void 0 !== PP ? PP : 0;
    return AP > 0 && RP.push(`${AP} Lite sun shadow plane casters loading their textures`), RP
  }
  entries() {
    var PP, JP, RP, AP;
    const fP = oJ.w;
    return [{
      binding: fP.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: fP.uj,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: fP.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: fP.volume,
      resource: this.volumeView
    }, {
      binding: fP.sampler,
      resource: this.volumeSampler
    }, {
      binding: fP.entities,
      resource: {
        buffer: null !== (PP = null === (JP = this.entities) || void 0 === JP ? void 0 : JP.frameBuffer) && void 0 !== PP ? PP : this.entityStandIn
      }
    }, {
      binding: fP.entityGrids,
      resource: {
        buffer: null !== (RP = null === (AP = this.entities) || void 0 === AP ? void 0 : AP.gridBuffer) && void 0 !== RP ? RP : this.entityStandIn
      }
    }]
  }
  prepare(PP, JP, RP) {
    var AP;
    this.entitiesThisFrame = !1;
    const fP = null !== (AP = null === RP || void 0 === RP ? void 0 : RP.sunShadowReach()) && void 0 !== AP ? AP : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!RP || !fP.sunShadow && !fP.airShadow) return void(this.volumeHolds = null);
    if (PP.dg.ag !== WR) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${PP.dg.ag}; everything is lit.`)));
    const sP = this.start(PP);
    this.casters.update(PP.Hg, PP.Hg.mv.length);
    const SP = PP.tj;
    for (let jP = 0; jP < 3; jP++) this.eye[jP] = JP[jP] + SP[jP];
    const GP = (0, ZA.w)(this.eye);
    this.staleNear = GP;
    const lP = PP.dg.Oz;
    sP.update(this.eye, ((PP, JP, RP) => lP.rz(PP, JP, RP)), 1);
    const wP = (0, ZA.q)(RP.sunDirection()),
      IP = sP.eyeChunk,
      gP = this.uniformInts;
    for (let jP = 0; jP < 3; jP++) gP[jP] = IP[jP], gP[4 + jP] = GP[jP];
    this.entitiesThisFrame = null !== this.entities && fP.sunShadow, this.entitiesThisFrame && yA(this.uniformFloats, 8, JP, wP), null !== this.volumeHolds && (this.castersWritten || mI(wP, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(GP, wP, IP)
  }
  markStale(PP) {
    const JP = this.staleNear,
      RP = WR,
      AP = [PP.i * RP, PP.j * RP, PP.k * RP];
    for (let sP = 0; sP < 3; sP++)
      if (AP[sP] + RP <= JP[sP] - RP || AP[sP] >= JP[sP] + ZA.n[sP] + RP) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const fP = this.stale;
    for (let sP = 0; sP < fP.length; sP += 4)
      if (fP[sP] === PP.i && fP[sP + 1] === PP.j && fP[sP + 2] === PP.k) return void(fP[sP + 3] = this.swept);
    if (16 === fP.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    fP.push(PP.i, PP.j, PP.k, this.swept)
  }
  writeStale() {
    const PP = this.swept,
      JP = this.stale;
    this.staleAll && PP - this.staleAllSwept >= ZA.i && (this.staleAll = !1, JP.length = 0);
    let RP = 0;
    for (let fP = 0; fP < JP.length; fP += 4)
      if (PP - JP[fP + 3] < ZA.i) {
        for (let PP = 0; PP < 4; PP++) JP[RP + PP] = JP[fP + PP];
        RP += 4
      } JP.length = RP;
    const AP = this.uniformInts;
    AP[3] = this.staleAll ? 5 : RP / 4;
    for (let fP = 0; fP < 4; fP++)
      for (let PP = 0; PP < 3; PP++) AP[16 + 4 * fP + PP] = 4 * fP < RP ? JP[4 * fP + PP] * WR : 0
  }
  writeUniform() {
    const PP = this.uniformInts;
    let JP = this.uniformWritten;
    if (JP) {
      let RP = !0;
      for (let AP = 0; AP < PP.length && RP; AP++) RP = PP[AP] === JP[AP];
      if (RP) return
    }
    JP ??= this.uniformWritten = new Int32Array(PP.length), JP.set(PP), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(PP) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, PP)
  }
  computeVolume(PP, JP, RP) {
    const AP = this.buildVolumePass();
    if (!AP) return void(this.volumeHolds = null);
    const fP = (0, ZA.s)(this.volumeHolds, PP);
    this.volumeHolds = PP;
    const sP = 1 === fP.length && fP[0].size.every(((PP, JP) => PP === ZA.n[JP])),
      SP = this.sweptChunk,
      GP = this.sweptLight,
      lP = JP[0] !== GP[0] || JP[1] !== GP[1] || JP[2] !== GP[2],
      wP = RP[0] !== SP[0] || RP[1] !== SP[1] || RP[2] !== SP[2],
      IP = lP && mI(JP, GP);
    if ((sP || this.written || wP || IP) && (this.fastLeft = ZA.i), sP || this.written || lP || wP) {
      this.written = !1;
      for (let PP = 0; PP < 3; PP++) SP[PP] = RP[PP], GP[PP] = JP[PP];
      this.sweepLeft = sP ? 0 : ZA.i
    }
    if (sP ? this.swept += ZA.i : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, fP.push(...(0, ZA.y)(PP, this.slice)), this.slice = (this.slice + 1) % ZA.i, this.swept++), 0 === fP.length) return;
    const gP = (0, ZA.A)(this.workData, JP, fP);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const jP = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      vP = jP.beginComputePass({
        label: "sun-shadow-volume"
      });
    vP.setPipeline(AP.pipeline), vP.setBindGroup(TA.group, AP.bindGroup), vP.dispatchWorkgroups(Math.ceil(gP / ZA.k)), vP.end(), this.device.queue.submit([jP.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const PP = TA,
      JP = GPUShaderStage.COMPUTE,
      RP = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: PP.uniform,
          visibility: JP,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: PP.uj,
          visibility: JP,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: PP.special,
          visibility: JP,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: PP.work,
          visibility: JP,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: PP.volume,
          visibility: JP,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      AP = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: RP,
        entries: [{
          binding: PP.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: PP.uj,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: PP.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: PP.work,
          resource: {
            buffer: this.work
          }
        }, {
          binding: PP.volume,
          resource: this.volumeView
        }]
      });
    return this.device.createComputePipelineAsync({
      label: "sun-shadow-volume",
      layout: this.device.createPipelineLayout({
        label: "sun-shadow-volume",
        bindGroupLayouts: [RP]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: hA()
        }),
        entryPoint: "main"
      }
    }).then((PP => {
      this.volumePass = {
        pipeline: PP,
        bindGroup: AP
      }
    }), (PP => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(PP)}`)
    })), null
  }
  start(PP) {
    if (this.window) return this.window;
    const JP = (PP, JP) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * PP, JP)
    };
    this.casters = new DI(((PP, RP) => {
      this.castersWritten = !0, JP(PP, RP)
    }), OI);
    const RP = new YI(this.casters, ((PP, JP) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * PP, JP)
    }), JP);
    RP.encoded = PP => {
      this.markStale(PP)
    };
    const AP = PP => {
      RP.chunkAdded(PP)
    };
    return PP.dg.on("chunkAdded", AP), this.stopWindow = () => {
      PP.dg.removeListener("chunkAdded", AP)
    }, this.window = RP, RP
  }
}
var XI = RP(42727),
  oI = RP(42735);
const NI = 0,
  cI = 3,
  FI = 4,
  kI = 5;

function qI(PP, JP, RP, AP) {
  PP.drawOffset(JP, AP + NI), JP[AP + cI] = PP.drawTime(), RP[AP + FI] = PP.ring.drawStart(), RP[AP + kI] = PP.ring.drawCount()
}
const eI = `\n${nf}\n\nconst MAX_STOPS = ${oI.e}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${oI.e/4}>,\n\tcolor1: array<vec4f, ${oI.e}>,\n\tcolor2: array<vec4f, ${oI.e}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${oI.e}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${oI.e}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var dI = RP(57659);
class KI {
  constructor(PP, JP, RP, AP) {
    this.device = PP, this.system = JP, this.frameIndex = RP, this.bindings = AP, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, dI.f)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (PP, JP) => {
      this.device.queue.writeBuffer(this.ring, PP * oI.i * 4, this.system.ring.records, PP * oI.i, (JP - PP) * oI.i)
    };
    const {
      name: fP
    } = JP;
    this.ring = PP.createBuffer({
      label: `particles-${fP}`,
      size: JP.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = PP.createBuffer({
      label: `particles-uniforms-${fP}`,
      size: 4 * oI.s,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(PP) {
    const JP = (0, dI.b)(this.system, this.uniformBits, PP);
    JP && (this.uniformBits = JP, this.device.queue.writeBuffer(this.uniforms, 0, JP))
  }
  bind() {
    const {
      system: PP
    } = this, JP = this.texture;
    (0, dI.j)(PP, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${PP.name}`,
      size: [oI.n, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * oI.n
    }, [oI.n, 1]));
    const RP = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === JP.view && this.boundSampler === JP.sampler && this.boundRamp === RP || (this.boundView = JP.view, this.boundSampler = JP.sampler, this.boundRamp = RP, this.bindGroup = this.device.createBindGroup({
      label: `particles-${PP.name}`,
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
        resource: JP.sampler
      }, {
        binding: 3,
        resource: JP.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: RP
      }]
    }))
  }
  destroy() {
    var PP;
    this.ring.destroy(), this.uniforms.destroy(), null === (PP = this.ramp) || void 0 === PP || PP.destroy()
  }
}
class BI {
  constructor(PP, JP) {
    this.device = PP, this.resources = JP, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, rJ.c)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (PP, JP) => (this.bindTarget(JP), {
        renderable: this.renderable,
        pipeline: WJ(this.device, JP),
        draw: PP => JP === this.preparedTarget ? this.draw(PP) : 0
      })
    }
  }
  rebind(PP) {
    this.device = PP, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [JP, RP] of this.systems) {
      const AP = new KI(PP, JP, RP.frameIndex, this.bindings),
        fP = JP.ring.drawCount();
      fP > 0 && AP.upload(0, fP), this.systems.set(JP, AP)
    }
  }
  build() {
    const {
      device: PP
    } = this, JP = PP.createBindGroupLayout({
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
    this.frameLayout = PP.createBindGroupLayout({
      label: "particles-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "uniform",
          hasDynamicOffset: !0
        }
      }]
    }), this.pipelineLayout = PP.createPipelineLayout({
      bindGroupLayouts: [TJ(PP), JP, this.frameLayout]
    }), this.module = PP.createShaderModule({
      label: "particles",
      code: eI
    });
    const RP = PP.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    PP.queue.writeTexture({
      texture: RP
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: JP,
      rampSampler: PP.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: RP.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get RgP() {
    return this.systems.size
  }
  reset() {
    for (const PP of this.systems.keys()) PP.reset()
  }
  describePendingWork() {
    return (0, XI.h)(this.systems.keys(), "Lite")
  }
  QV(PP, JP) {
    const RP = new XI.e(PP, JP, this);
    return this.systems.set(RP, new KI(this.device, RP, this.allocateFrameIndex(), this.bindings)), RP
  }
  ZAP(PP, JP) {
    for (const RP of this.systems.keys()) RP.ZAP(PP, JP)
  }
  canDraw(PP) {
    const JP = this.systems.get(PP),
      RP = PP.texture ? this.resources.boundTexture(PP.texture) : null;
    if (!JP || !RP || !this.targetPipelines) return !1;
    if (JP.texture = RP, JP.pipelines.length = 0, !fJ(PP.blendMode)) return this.warnOnce(`blend:${PP.blendMode}`, `particle blend mode ${PP.blendMode} is not drawn (${PP.name})`), !0;
    const AP = (0, CP.o)(PP.blendMode);
    for (const fP of AP) {
      const PP = this.pipelineFor(fP);
      if (!1 === PP) return JP.pipelines.length = 0, !0;
      PP && JP.pipelines.push(PP)
    }
    return JP.pipelines.length === AP.length
  }
  disposeStopped(PP) {
    PP.dispose()
  }
  remove(PP) {
    const JP = this.systems.get(PP);
    JP && (this.systems.delete(PP), JP.destroy(), this.freeFrameIndices.push(JP.frameIndex))
  }
  prepare(PP) {
    const JP = PP.animationRatio || 1;
    mJ(this.renderable._worldCenter, PP, aJ), this.preparedTarget = this.target, this.draws.length = 0;
    let RP = 0;
    for (const AP of this.systems.values()) {
      const PP = AP.system;
      if (!PP.animateIfActive(JP)) continue;
      if (PP.ring.takeUploads(AP.upload), !PP.hasLiveParticles() || 0 === AP.pipelines.length) continue;
      AP.writeUniforms(this.warnOnce), AP.bind();
      const fP = 64 * AP.frameIndex;
      AP.count = PP.ring.drawCount(), qI(PP, this.frameData, this.frameBits, fP), RP = Math.max(RP, fP + 64), this.draws.push(AP)
    }
    RP > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, RP)
  }
  draw(PP) {
    let JP = 0,
      RP = null;
    for (const AP of this.draws) {
      PP.setBindGroup(1, AP.bindGroup), PP.setBindGroup(2, this.frameBindGroup, [256 * AP.frameIndex]);
      for (const fP of AP.pipelines) fP !== RP && (PP.setPipeline(fP), RP = fP), PP.draw(4, AP.count), JP++
    }
    return JP
  }
  bindTarget(PP) {
    this.target = PP;
    const JP = `${PP._colorFormat}|${PP._depthStencilFormat}|${PP._depthCompare}|${PP._sampleCount}`;
    let RP = this.pipelines.get(JP);
    RP || (RP = new Map, this.pipelines.set(JP, RP)), this.targetPipelines = RP
  }
  pipelineFor(PP) {
    var JP;
    const RP = this.targetPipelines,
      AP = RP.get(PP);
    if (void 0 !== AP) return AP;
    RP.set(PP, null);
    const fP = this.target,
      sP = PP === CP.e,
      SP = null !== (JP = fP._depthCompare) && void 0 !== JP ? JP : hJ,
      {
        device: GP
      } = this;
    return GP.createRenderPipelineAsync({
      label: `particles-${PP}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: LJ({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: sP ? 1 : 0
        }
      }, fP, sJ((0, CP.k)(PP))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: fP._depthStencilFormat ? {
        format: fP._depthStencilFormat,
        depthCompare: SP,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: fP._sampleCount
      }
    }).then((JP => {
      RP.set(PP, JP)
    }), (JP => {
      RP.set(PP, !1), console.error("Lite particle pipeline failed", JP), IJ(GP, "particles", `blend-${PP}`, JP)
    })), null
  }
  allocateFrameIndex() {
    const PP = this.freeFrameIndices.pop();
    if (void 0 !== PP) return PP;
    const JP = this.nextFrameIndex++;
    if (64 * (JP + 1) > this.frameData.length) {
      const PP = new Float32Array(2 * this.frameData.length);
      PP.set(this.frameData), this.frameData = PP, this.frameBits = new Uint32Array(PP.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return JP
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
class QI {
  constructor(PP, JP, RP, AP, fP) {
    this.lite = PP, this.canvas = JP, this.info = RP, this.resources = fP, this.RGP = !1, this.needPOTTextures = !1, this.HRP = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = JP.width, this.renderHeight = JP.height, this.caps = {
      maxTextureSize: AP.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: AP.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(PP) {
    this.lite = PP, (0, eP.t)(PP, this.renderWidth, this.renderHeight)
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
  setSize(PP, JP) {
    if (this.renderWidth === PP && this.renderHeight === JP) return !1;
    const RP = this.renderWidth,
      AP = this.renderHeight;
    this.renderWidth = PP, this.renderHeight = JP;
    const fP = this.lite;
    if (null === fP) return !0;
    try {
      (0, eP.t)(fP, PP, JP)
    } catch (sP) {
      if (sP instanceof DOMException && "InvalidStateError" === sP.name) {
        this.renderWidth = RP, this.renderHeight = AP;
        try {
          (0, eP.t)(fP, RP, AP)
        } catch {
          this.canvas.width = RP, this.canvas.height = AP
        }
        return console.warn("WebGPU could not allocate render targets for resize", PP, JP, sP.message), !1
      }
      throw sP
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
  mY() {
    const PP = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : PP - this.lastFrameTime, this.lastFrameTime = PP
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(PP, JP) {
    const RP = document.createElement("canvas");
    return RP.width = PP, RP.height = JP, RP
  }
  TRP(PP, JP) {
    var RP;
    return null !== (RP = this.resources.TRP.get(PP)) && void 0 !== RP ? RP : new jJ(this.resources, PP, JP)
  }
  atlasArrays(PP) {
    return this.resources.atlasArrays(PP)
  }
}
class CI {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(PP) {
    this.fov = PP.fov, this.nearPlane = PP.near, this.farPlane = PP.far;
    const JP = PP.worldMatrix;
    for (let RP = 0; RP < 16; RP++)
      if (this.worldMatrix[RP] !== JP[RP]) return this.worldMatrix.set(JP), void this.worldMatrixVersion++
  }
}
class MI {
  constructor(PP, JP, RP, AP) {
    this.canvas = JP, this.options = RP, this.ZsP = void 0, this.backendName = "WebGPU (Lite)", this.QRP = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new CI, this.lastFrameTime = 0, this.engine = void 0, this.Rp = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.og = null, this.firstTerrain = null, this.trialFrames = 0, this.install(PP);
    const {
      resources: fP,
      meshes: sP
    } = PP;
    this.resources = fP, this.particles = PP.particles, this.ZsP = new QI(PP.engine, JP, AP, PP.device.limits, fP), (0, iP.y)({
      held: PP => {
        rP(PP) && fP.textureSlot(PP)
      },
      loaded: PP => rP(PP) ? fP.textureLoaded(PP) : null,
      canvasUpdated: (PP, JP, RP) => {
        rP(PP) && fP.canvasUpdated(PP, JP, RP)
      }
    }), this.QRP = sP.QRP, this.modelMeshes = sP.modelMeshes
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
  install(PP) {
    this.engine = PP.engine, this.Rp = PP.Rp, this.sceneTask = PP.sceneTask, this.device = PP.device, this.liteTerrain = PP.terrain, this.meshes = PP.meshes, this.sunShadow = PP.sunShadow, this.shaderPackSky = PP.shaderPackSky;
    const JP = new BP(PP.device.lost);
    this.refusals = JP, JP.deviceLost.then((() => {
      var JP;
      JP = PP.device, lJ.add(JP)
    })), PP.Rp.camera = this.camera
  }
  async rebuild() {
    var PP, JP, RP, AP, fP;
    const sP = await VI();
    this.halted = !0, this.liteTerrain.retire(), null === (PP = this.sunShadow) || void 0 === PP || PP.dispose(), this.ZsP.detach();
    try {
      (0, dP.e)(this.engine)
    } catch (IP) {
      console.warn("Lite: disposing the lost device's engine threw", IP)
    }
    const SP = {
        width: this.ZsP.renderWidth,
        height: this.ZsP.renderHeight
      },
      GP = await EI(this.canvas, this.options, SP, sP),
      lP = ZJ(GP),
      wP = uI(lP);
    try {
      this.resources.rebind(GP, lP), this.particles.rebind(lP), this.QRP.dropSteady();
      const PP = {
          resources: this.resources,
          particles: this.particles,
          QRP: this.QRP,
          modelMeshes: this.modelMeshes
        },
        JP = await Pg(GP, lP, this.options, PP),
        RP = wP();
      if (null !== RP) throw new Error(`WebGPU device lost while Lite was rebuilding (${RP.reason}): ${RP.message}`);
      const {
        r: AP,
        g: fP,
        b: sP
      } = this.Rp.clearColor;
      this.install(JP), this.setClearColour(AP, fP, sP), this.ZsP.rebind(GP)
    } catch (IP) {
      throw lP.destroy(), IP
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (JP = this.og) || void 0 === JP || JP.resize(), null === (RP = this.og) || void 0 === RP || null === (AP = RP.mj) || void 0 === AP || null === (fP = AP.FY) || void 0 === fP || fP.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((PP, JP) => {
      this.firstTerrain = {
        drawn: PP,
        failed: JP
      }
    }))
  }
  get castsEntitySunShadows() {
    var PP, JP;
    return null !== (PP = null === (JP = this.sunShadow) || void 0 === JP ? void 0 : JP.tracesEntities) && void 0 !== PP && PP
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(PP) {
    this.og = PP, this.modelMeshes.attach(PP.model, PP.sceneMirror);
    const JP = PP.Rp;
    this.setClearColour(JP.clearColor.r, JP.clearColor.g, JP.clearColor.b), JP.draw = () => {
      this.drawFrame(PP, JP)
    }
  }
  get mg() {
    return !this.refusals.lost && !this.halted
  }
  render(PP) {
    if (this.mg) {
      try {
        this.ZsP.mY(), PP.Rp.render()
      } catch (JP) {
        throw this.refusals.frameFailed(JP), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(JP), this.firstTerrain = null), JP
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
    var PP, JP, RP, AP;
    const fP = [...this.particles.describePendingWork(), ...null !== (PP = null === (JP = this.sunShadow) || void 0 === JP ? void 0 : JP.describePendingWork()) && void 0 !== PP ? PP : []],
      sP = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (RP = this.terrain.sceneDepth) && void 0 !== RP && RP.compiling ? 1 : 0) + (null !== (AP = this.terrain.shadowMask) && void 0 !== AP && AP.compiling ? 1 : 0);
    sP > 0 && fP.push(`${sP} Lite pipelines compiling`);
    const SP = this.terrain.buffersAwaitingVerdict;
    SP > 0 && fP.push(`${SP} Lite terrain buffers awaiting their out-of-memory verdict`);
    const GP = this.resources.texturesLoading;
    return GP > 0 && fP.push(`${GP} Lite textures loading`), fP
  }
  prepareTexture(PP) {
    return null !== this.resources.boundTexture(PP) || this.resources.textureFailed(PP)
  }
  drawFrame(PP, JP) {
    var RP, AP, fP, sP, SP, GP, lP;
    const wP = rw(PP);
    this.camera.copyFromView(wP), this.setClearColour(wP.clearColour[0], wP.clearColour[1], wP.clearColour[2]), null === (RP = this.sunShadow) || void 0 === RP || RP.prepare(PP.mj, wP.eye, null !== (AP = PP.mj.xy) && void 0 !== AP ? AP : null), this.shaderPackSky.prepare(wP, PP.model.earthSky, PP.model.skyCube, null !== (fP = PP.mj.xy) && void 0 !== fP ? fP : null), this.terrain.prepare(PP, wP), null === (sP = this.terrain.sceneDepth) || void 0 === sP || sP.setPlanes(wP.near, wP.far), null === (SP = this.terrain.shadowMask) || void 0 === SP || SP.prepare(wP), yw(this.sceneTask), this.meshes.prepare(JP, wP, PP.model.earthSky, null !== (GP = PP.mj.xy) && void 0 !== GP ? GP : null), this.particles.prepare(wP);
    const IP = performance.now();
    this.resources.flushUploads(), null === (lP = this.sunShadow) || void 0 === lP || lP.traceEntities(this.meshes);
    try {
      (0, eP.p)(this.engine, this.lastFrameTime > 0 ? IP - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = IP, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(IP), this.firstTerrain = null)
  }
  setClearColour(PP, JP, RP) {
    const AP = this.Rp.clearColor;
    AP.r = PP, AP.g = JP, AP.b = RP, AP.a = 1
  }
}

function UI(PP) {
  const JP = {};
  for (const RP in PP.limits) {
    const AP = PP.limits[RP];
    "number" === typeof AP && (JP[RP] = AP)
  }
  return JP
}
const tI = "WebGPU device lost while Lite was starting";
async function bI(PP, JP) {
  const RP = await VI(),
    AP = RP.info,
    fP = {
      vendor: (null === AP || void 0 === AP ? void 0 : AP.vendor) || "unknown vendor",
      renderer: (null === AP || void 0 === AP ? void 0 : AP.architecture) || "unknown renderer",
      version: (null === AP || void 0 === AP ? void 0 : AP.description) || "unknown version"
    };
  PP.style.background = "black";
  const sP = await EI(PP, JP, JP.bufferSize, RP),
    SP = ZJ(sP),
    GP = uI(SP);
  try {
    const RP = new MI(await Pg(sP, SP, JP, null), PP, JP, fP),
      AP = GP();
    if (null !== AP) {
      const {
        reason: PP,
        message: JP
      } = AP;
      throw Object.assign(new Error(`${tI} (${PP}): ${JP}`), {
        fallbackReason: tI
      })
    }
    return RP
  } catch (lP) {
    throw SP.destroy(), null === GP() ? lP : (0, vw.e)(lP, "device")
  }
}
async function VI() {
  const PP = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!PP) throw (0, vw.e)(new Error("No WebGPU adapter"), "no_adapter");
  return PP
}
async function EI(PP, JP, RP, AP) {
  let fP;
  try {
    fP = await (0, eP.f)(PP, {
      msaaSamples: JP.zC ? 4 : 1,
      requiredLimits: UI(AP),
      alphaMode: "premultiplied"
    })
  } catch (SP) {
    throw (0, vw.e)(SP, "#47" === (null === (sP = SP) || void 0 === sP ? void 0 : sP.message) ? "no_adapter" : "device")
  }
  var sP;
  return null !== RP && (0, eP.t)(fP, RP.width, RP.height), fP
}

function uI(PP) {
  let JP = null;
  return PP.lost.then((PP => {
    JP = PP, console.error(`WebGPU device lost (${PP.reason}): ${PP.message}`)
  })), () => JP
}
async function Pg(PP, JP, RP, AP) {
  var fP, sP;
  let {
    sceneDepth: SP,
    sunShadow: GP
  } = RP;
  const lP = (0, KP.e)(PP),
    wP = null !== (fP = null === AP || void 0 === AP ? void 0 : AP.resources) && void 0 !== fP ? fP : new Iw(PP, JP),
    IP = new yI(JP),
    gP = new Ml(JP, wP, (PP => function(PP, JP) {
      for (const AP of nJ(PP)) {
        var RP;
        if (AP._targetSignature === JP) return null !== (RP = AP._sceneBG) && void 0 !== RP ? RP : null
      }
      return null
    }(lP, PP)), null === AP || void 0 === AP ? void 0 : AP.QRP, null === AP || void 0 === AP ? void 0 : AP.modelMeshes),
    jP = null !== (sP = null === AP || void 0 === AP ? void 0 : AP.particles) && void 0 !== sP ? sP : new BI(JP, wP);
  for (const pP of function(PP, JP, RP) {
      return [JP.opaqueRenderable, PP.opaqueRenderable, PP.skyLastRenderable, RP.renderable, JP.transparentRenderable, PP.transparentRenderable, PP.frontRenderable]
    }(gP, IP, jP)) HJ(lP, pP);
  ! function(PP, JP) {
    PP._prePasses.push({
      execute: PP => (JP(PP), 0)
    })
  }(lP, (PP => {
    gP.encodeEarthSkyLut(PP)
  }));
  const vP = function(PP) {
    for (const JP of nJ(PP))
      if ("Rp" === JP.name) return JP;
    throw new Error("Lite: the scene has no render task named scene")
  }(lP);
  SP && IP.installSceneDepth(vP, PP);
  const yP = GP ? new rI(JP, GP.entities) : null;
  IP.sunShadow = yP, yP && null !== GP && void 0 !== GP && GP.entities && (IP.shadowMask = new Uw(JP, vP, PP, IP)), gP.sunShadow = yP;
  const zP = new LG(JP, wP);
  return IP.shaderPackSky = zP, gP.shaderPackSky = zP, await (0, KP.i)(lP), {
    engine: PP,
    Rp: lP,
    sceneTask: vP,
    device: JP,
    terrain: IP,
    meshes: gP,
    sunShadow: yP,
    shaderPackSky: zP,
    resources: wP,
    particles: jP
  }
}
}, 39813: (PP, JP, RP) => {
  RP.d(JP, {
    C: () => HP,
    F: () => pP,
    I: () => xP,
    J: () => LP,
    b: () => fP,
    e: () => AP,
    f: () => zP,
    g: () => vP,
    k: () => ZP,
    l: () => IP,
    n: () => gP,
    q: () => sP,
    u: () => wP,
    w: () => GP,
    x: () => lP,
    z: () => SP
  });
  const AP = 3,
    fP = 0,
    sP = 1,
    SP = 2,
    GP = {
      uniform: 3,
      uj: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    lP = 10,
    wP = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    IP = {
      texture: 14,
      sampler: 15
    },
    gP = 256,
    jP = "BloxdPackInputs",
    vP = "bloxdPackInputs",
    yP = [{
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
    zP = 80;

  function pP() {
    const PP = yP.map((PP => {
        let {
          name: JP,
          type: RP
        } = PP;
        return `    ${JP}: ${RP},\n`
      })).join(""),
      JP = `@group(${AP})`,
      RP = IP;
    return `struct ${jP} {\n${PP}}\n${JP} @binding(${fP}) var<uniform> ${vP}: ${jP};\n${JP} @binding(${RP.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${JP} @binding(${RP.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function xP() {
    const PP = new Uint8Array(gP * gP * 4);
    for (let JP = 0; JP < PP.length; JP++) {
      let RP = JP ^ JP >>> 16;
      RP = Math.imul(RP, 2146121005), RP ^= RP >>> 15, RP = Math.imul(RP, 2221713035), PP[JP] = (RP ^ RP >>> 16) >>> 24
    }
    return PP
  }

  function LP(PP, JP) {
    const RP = new DataView(PP, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, zP),
      [AP, fP, sP, SP, GP, lP] = yP;
    RP.setFloat32(AP.offset, JP.seconds, !0), RP.setUint32(fP.offset, JP.lit ? 1 : 0, !0);
    for (let wP = 0; wP < 3; wP++) RP.setInt32(sP.offset + 4 * wP, JP.renderOffset[wP], !0), RP.setFloat32(SP.offset + 4 * wP, JP.sunDirection[wP], !0), RP.setFloat32(GP.offset + 4 * wP, JP.eyePosition[wP], !0), RP.setFloat32(lP.offset + 4 * wP, JP.shadowDirection[wP], !0)
  }

  function HP(PP) {
    const JP = new Uint32Array(Math.max(1, PP.length));
    return PP.forEach(((PP, RP) => {
      let {
        id: AP,
        rotation: fP
      } = PP;
      JP[RP] = 65535 & AP | (3 & fP) << 16
    })), JP
  }
  const ZP = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);