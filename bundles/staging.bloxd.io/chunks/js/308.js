export const id = 308;
export const ids = [308];
export const modules = {
  53987: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => eX,
      g: () => oX,
      i: () => AX,
      k: () => LX
    });
    var fX = CX(38657),
      aX = CX(40311),
      nX = CX(40308);

    function AX(XX, RX, CX, fX) {
      const aX = nX.r;
      RX.fill(0), XX.gravity.toArray(RX, aX.gravity), XX.colorDead.toArray(RX, aX.colorDead), CX[aX.ramp] = XX.useRampGradients ? 1 : 0;
      const AX = XX.getColorGradients(),
        oX = hX(XX, AX, "colour", fX);
      CX[aX.colorCount] = oX;
      for (let nX = 0; nX < oX; nX++) {
        var iX;
        const XX = AX[PX(AX, nX)];
        RX[aX.colorPositions + nX] = XX.gradient, XX.color1.toArray(RX, aX.color1 + 4 * nX), (null !== (iX = XX.color2) && void 0 !== iX ? iX : XX.color1).toArray(RX, aX.color2 + 4 * nX)
      }
      const LX = XX.getVelocityGradients(),
        cX = hX(XX, LX, "Ue", fX);
      CX[aX.velocityCount] = cX;
      for (let nX = 0; nX < cX; nX++) QX(RX, aX.Ue + 4 * nX, LX[PX(LX, nX)]);
      const dX = XX.useRampGradients ? XX.getColorRemapGradients() : null,
        GX = hX(XX, dX, "colour remap", fX);
      CX[aX.remapCount] = GX;
      for (let nX = 0; nX < GX; nX++) QX(RX, aX.remap + 4 * nX, dX[PX(dX, nX)])
    }

    function oX() {
      return {
        key: [],
        texels: new Uint8Array(4 * nX.h)
      }
    }
    const iX = [];

    function LX(XX, RX) {
      return cX(XX, iX), !bX(iX, RX.key) && (RX.key.length = 0, RX.key.push(...iX), RX.key.length > 0 && function(XX, RX) {
        for (let CX = 0; CX < nX.h; CX++) aX.j.GetCurrentGradient(CX / nX.h, XX, ((XX, RX, CX) => {
          fX.Color3.LerpToRef(XX.color, RX.color, CX, dX)
        })), RX[4 * CX] = 255 * dX.r, RX[4 * CX + 1] = 255 * dX.g, RX[4 * CX + 2] = 255 * dX.b, RX[4 * CX + 3] = 255
      }(XX.getRampGradients(), RX.texels), !0)
    }

    function cX(XX, RX) {
      RX.length = 0;
      const CX = XX.useRampGradients ? XX.getRampGradients() : null;
      if (null !== CX && void 0 !== CX && CX.length) {
        RX.push(CX.length);
        for (const XX of CX) RX.push(XX.gradient, XX.color.r, XX.color.g, XX.color.b)
      }
    }
    const dX = new fX.Color3;

    function hX(XX, RX, CX, fX) {
      return RX ? RX.length > nX.c ? (fX(`particleStops:${CX}`, `GPU particles use the first 2 and last ${nX.c-2} of more than ${nX.c} ${CX} gradient stops (${XX.name})`), nX.c) : RX.length : 0
    }

    function PX(XX, RX) {
      return RX < 2 || XX.length <= nX.c ? RX : XX.length - nX.c + RX
    }
    const GX = new Float32Array(nX.m),
      NX = new Uint32Array(GX.buffer);

    function eX(XX, RX, CX) {
      return AX(XX, GX, NX, CX), RX && bX(NX, RX) ? null : NX.slice()
    }

    function bX(XX, RX) {
      if (XX.length !== RX.length) return !1;
      for (let CX = 0; CX < XX.length; CX++)
        if (XX[CX] !== RX[CX]) return !1;
      return !0
    }

    function QX(XX, RX, CX) {
      var fX;
      XX[RX] = CX.gradient, XX[RX + 1] = CX.factor1, XX[RX + 2] = null !== (fX = CX.factor2) && void 0 !== fX ? fX : CX.factor1
    }
  },
  43171: (XX, RX, CX) => {
    function fX(XX, RX, CX) {
      const fX = RX * RX * 4,
        aX = XX[0].layers,
        nX = aX * (XX.length - 1) + XX[XX.length - 1].layers,
        AX = new Uint8Array(nX * fX);
      XX.forEach(((RX, CX) => {
        const nX = CX + 1 < XX.length ? Math.min(RX.layers, aX) : RX.layers;
        AX.set(new Uint8Array(RX.pixels.buffer, RX.pixels.byteOffset, nX * fX), CX * aX * fX)
      }));
      const oX = Math.max(1, Math.min(nX, CX || nX));
      if (oX === nX) return [{
        pixels: AX,
        layers: nX
      }];
      const iX = [];
      for (let LX = 0; LX < nX; LX += oX) {
        const XX = Math.min(nX, LX + oX);
        iX.push({
          pixels: AX.slice(LX * fX, XX * fX),
          layers: XX - LX
        })
      }
      return iX
    }
    CX.d(RX, {
      e: () => fX,
      g: () => nX
    });
    const aX = new WeakMap;

    function nX(XX, RX, CX) {
      var fX, nX;
      const AX = null !== (fX = aX.get(XX)) && void 0 !== fX ? fX : new Map;
      aX.set(XX, AX);
      const oX = null !== (nX = AX.get(RX[0])) && void 0 !== nX ? nX : [];
      AX.set(RX[0], oX);
      const iX = oX.find((XX => XX.urls.length === RX.length && XX.urls.every(((XX, CX) => XX === RX[CX]))));
      if (iX) return iX.built;
      const LX = {
        urls: [...RX],
        built: CX()
      };
      return oX.push(LX), LX.built.catch((() => {
        oX.splice(oX.indexOf(LX), 1)
      })), LX.built
    }
  },
  53980: (XX, RX, CX) => {
    function fX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const RX = new Set;
      return (CX, fX) => {
        RX.has(CX) || (RX.add(CX), console.warn(XX + fX))
      }
    }
    CX.d(RX, {
      b: () => fX
    })
  },
  54033: (XX, RX, CX) => {
    CX.d(RX, {
      createLiteRendererAsync: () => wi,
      liteBabylonBackend: () => KX,
      setPipelineFailureHook: () => oR
    });
    var fX = CX(38657),
      aX = CX(39011),
      nX = CX(39419),
      AX = CX(38715),
      oX = CX(39433);
    class iX extends oX.d {
      constructor() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        super(...RX), this.color = new fX.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: RX[0].Bx().getUniqueId(),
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
          needAlphaBlendingForMesh: XX => XX.visibility < 1 || XX.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const LX = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      cX = XX => 1 << LX.indexOf(XX),
      dX = cX("VERTEXCOLOR"),
      hX = cX("INSTANCES"),
      PX = cX("THIN_INSTANCES"),
      GX = cX("INSTANCESCOLOR"),
      NX = cX("FOG"),
      eX = cX("LITE_FRONT_LAYER");

    function bX(XX, RX, CX, fX) {
      let aX = 0;
      return XX.isVerticesDataPresent("color") && (aX |= dX), "none" !== RX && (aX |= hX), "thin" === RX && (aX |= PX, XX.isVerticesDataPresent("instanceColor") && (aX |= GX)), fX.fogEnabled && XX.applyFog && 0 !== fX.fogMode && (aX |= NX), CX >= 1 && (aX |= eX), aX
    }

    function QX(XX, RX) {
      XX.updateColor4("color", RX.color, RX.alpha)
    }
    var TX = CX(39343),
      uX = CX(38801),
      jX = CX(38724),
      SX = CX(38676),
      zX = CX(39327),
      WX = CX(39337),
      ZX = CX(38707),
      JX = CX(38713),
      pX = CX(38717);
    const BX = SX.b.GLSL;
    class VX {
      constructor(XX, RX) {
        this.name = XX, this.fe = RX, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.vx = {
          addOnce: XX => {
            this.disposers.push(XX)
          }
        }, this.uniqueId = RX.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      Bx() {
        return this.fe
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
      needAlphaBlendingForMesh(XX) {
        return (0, ZX.U)(this.model, XX.visibility, XX.hasVertexAlpha)
      }
      needAlphaTestingForMesh(XX) {
        return (0, ZX.X)(this.model, XX.visibility, XX.hasVertexAlpha)
      }
      dispose() {
        (0, uX.k)(this);
        for (const XX of this.disposers.splice(0)) XX()
      }
      get model() {
        return (0, ZX.cb)(this)
      }
    }
    const MX = new WeakSet;

    function UX(XX) {
      return MX.has(XX)
    }

    function FX(XX) {
      MX.add(XX)
    }
    const xX = {
      create: (XX, RX) => ((0, jX.r)(XX, new VX(XX.name, RX)), JX.b.defines()),
      write: () => {},
      addFeature: (XX, RX) => {
        const CX = XX.mirror;
        RX.feature === WX.g && RX.state.dirLightCount > 0 && (XX.disableLighting = !0, (0, ZX.bb)(XX)), "BLOXD_LIGHTING" in RX.defines && (0, uX.j)(CX), RX.feature === zX.k && ((0, TX.k)(RX.state, BX), function(XX, RX) {
          const CX = XX.Bx().gG();
          setTimeout((() => {
            CX.atlasArrays(RX.sources).then((CX => {
              (0, TX.c)(XX, RX, CX.map((XX => ({
                atlas: XX,
                layers: XX.layers
              }))), CX[0].layerWidth, BX)
            })).catch((XX => {
              console.error("Failed to build the atlas's texture arrays", XX)
            }))
          }))
        }(CX, RX.state))
      },
      texture: (XX, RX, CX) => {
        let {
          data: fX,
          sets: aX
        } = CX;
        var nX;
        (FX(XX), fX) && (XX.uvSet = null !== (nX = null === aX || void 0 === aX ? void 0 : aX.coordinatesIndex) && void 0 !== nX ? nX : 0, (0, jX.db)(XX.matrix, null !== aX && void 0 !== aX ? aX : {}))
      },
      cube: FX,
      canvas: (XX, RX, CX) => {
        let {
          width: fX,
          height: aX,
          mipmaps: nX,
          samplingMode: AX = pX.e.trilinear,
          hasAlpha: oX = !1,
          wrap: iX = pX.b.clamp
        } = CX;
        const LX = XX.gG().createCanvas(fX, aX),
          cX = new pX.f("2d", {
            kind: "canvas",
            width: fX,
            height: aX,
            canvas: LX
          }, {
            samplingMode: AX,
            wrapU: iX,
            wrapV: iX,
            noMipmap: !nX,
            invertY: !0
          });
        return cX.hasAlpha = oX, FX(cX), cX
      }
    };
    var yX = CX(38821),
      kX = CX(38580);
    class mX {
      constructor(XX, RX, CX) {
        this.engine = XX, this.clearColor = RX, this.ambientColor = CX, this.onBeforeRenderObservable = new kX.d, this.onBeforeCameraRenderObservable = new kX.d, this.onAfterRenderObservable = new kX.d, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.mJ = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      gG() {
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
      addPendingData(XX) {
        this.pending.push(XX)
      }
      removePendingData(XX) {
        const RX = this.pending.indexOf(XX); - 1 !== RX && this.pending.splice(RX, 1)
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

    function vX() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const KX = {
      mCX: vX,
      FaX: (XX, RX) => {
        const CX = new mX(XX.engine, fX.d.FromArray(RX.clearColor), fX.Color3.FromArray(RX.ambientColor));
        (0, AX.c)(xX, CX), XX.fe = CX,
          function(XX, RX) {
            const CX = Object.assign((0, yX.i)(XX, "camera"), {
              layerMask: 268435455
            });
            XX.model.nodes.setWorldSource(CX.row, XX.model.view.worldMatrix), XX.camera = RX.activeCamera = CX
          }(XX, CX), (0, aX.h)(XX, ((XX, RX, CX) => (0, nX.i)(XX, RX, CX, oX.d)))
      },
      BaX: () => {},
      setBabylonFog: () => {},
      yaX: vX,
      KaX: () => {},
      linesFromArrays: (XX, RX, CX) => (0, nX.i)(XX, RX, CX, iX),
      ae: () => {},
      vaX: vX
    };
    var qX = CX(54090),
      lX = CX(54102),
      YX = CX(54110);
    class DX {
      constructor(XX) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const RX = new Promise((XX => {
          this.refused = XX
        }));
        this.deviceLost = Promise.race([XX, RX]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(XX) {
        (function(XX) {
          const {
            name: RX,
            message: CX
          } = null !== XX && void 0 !== XX ? XX : {};
          return "InvalidStateError" === RX && "string" === typeof CX && CX.startsWith("GPUDevice.")
        })(XX) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: XX.message,
          framesRefused: !0
        }))
      }
    }
    var IX = CX(43171),
      wX = CX(40319);

    function HX(XX) {
      return Math.max(4, 4 * Math.ceil(XX / 4))
    }

    function sX(XX, RX, CX, fX) {
      const aX = XX.createBuffer({
        label: fX,
        size: HX(RX.byteLength),
        usage: CX,
        mappedAtCreation: !0
      });
      return new Uint8Array(aX.getMappedRange(), 0, RX.byteLength).set(new Uint8Array(RX.buffer, RX.byteOffset, RX.byteLength)), aX.unmap(), aX
    }

    function OX(XX, RX) {
      return Math.floor(Math.log2(Math.max(XX, RX))) + 1
    }

    function gX(XX, RX, CX, fX, aX, nX) {
      const AX = XX.createTexture({
          label: nX,
          size: {
            width: CX,
            height: fX,
            depthOrArrayLayers: aX
          },
          format: "rgba8unorm",
          mipLevelCount: OX(CX, fX),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        oX = (RX, CX, fX, nX) => {
          XX.queue.writeTexture({
            texture: AX,
            mipLevel: CX
          }, RX, {
            bytesPerRow: 4 * fX,
            rowsPerImage: nX
          }, {
            width: fX,
            height: nX,
            depthOrArrayLayers: aX
          })
        };
      oX(RX, 0, CX, fX);
      let iX = 1;
      for (const LX of function*(XX, RX, CX, fX) {
          let aX = XX,
            nX = RX,
            AX = CX;
          for (; nX > 1 || AX > 1;) {
            const XX = Math.max(1, nX >> 1),
              RX = Math.max(1, AX >> 1),
              CX = new Uint8Array(XX * RX * fX * 4),
              oX = 4 * nX;
            let iX = 0;
            for (let LX = 0; LX < fX; LX++) {
              const fX = LX * oX * AX;
              for (let LX = 0; LX < RX; LX++) {
                const RX = fX + Math.min(2 * LX, AX - 1) * oX,
                  cX = fX + Math.min(2 * LX + 1, AX - 1) * oX;
                for (let fX = 0; fX < XX; fX++) {
                  const XX = 4 * Math.min(2 * fX, nX - 1),
                    AX = 4 * Math.min(2 * fX + 1, nX - 1);
                  for (let fX = 0; fX < 4; fX++) CX[iX++] = aX[RX + XX + fX] + aX[RX + AX + fX] + aX[cX + XX + fX] + aX[cX + AX + fX] + 2 >> 2
                }
              }
            }
            yield {
              data: CX,
              width: XX,
              height: RX
            }, aX = CX, nX = XX, AX = RX
          }
        }(RX, CX, fX, aX)) oX(LX.data, iX++, LX.width, LX.height);
      return AX
    }
    const EX = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function tX(XX) {
      if (XX.startsWith("data:")) {
        const RX = XX.search(/[;,]/);
        return `data:${RX>5?XX.slice(5,RX):""} URL of ${XX.length} characters`
      }
      return XX.length > 80 ? `${XX.slice(0,80)}...` : XX
    }
    async function rX(XX) {
      const RX = await fetch(XX);
      if (!RX.ok) throw new Error(`${tX(XX)}: ${RX.status} ${RX.statusText}`);
      return createImageBitmap(await RX.blob(), EX)
    }
    async function XR(XX) {
      const RX = await rX(XX),
        CX = new OffscreenCanvas(RX.width, RX.height),
        fX = CX.getContext("2d", {
          willReadFrequently: !0
        });
      if (!fX) throw new Error("No 2D context to decode an image");
      fX.drawImage(RX, 0, 0);
      const {
        data: aX
      } = fX.getImageData(0, 0, RX.width, RX.height);
      return RX.close(), {
        pixels: new Uint8Array(aX.buffer, aX.byteOffset, aX.byteLength),
        width: CX.width,
        height: CX.height
      }
    }

    function RR(XX, RX) {
      return (0, IX.g)(XX, RX.urls, (async () => {
        const CX = await Promise.all(RX.urls.map((async (XX, CX) => {
            var fX, aX, nX, AX, oX;
            return null !== (AX = null !== (aX = null === (nX = RX.pixels) || void 0 === nX ? void 0 : nX[CX]) && void 0 !== aX ? aX : null, oX = RX.layerWidth, fX = null !== AX && void 0 !== AX && AX.byteLength && oX && AX.byteLength % (oX * oX * 4) === 0 ? {
              pixels: AX,
              layerWidth: oX,
              layers: AX.byteLength / (oX * oX * 4)
            } : null) && void 0 !== fX ? fX : await async function(XX) {
              const {
                pixels: RX,
                width: CX
              } = await XR(XX);
              return {
                pixels: RX,
                layerWidth: CX,
                layers: RX.byteLength / (CX * CX * 4)
              }
            }(XX)
          }))),
          fX = CX[0].layerWidth;
        return (0, IX.e)(CX, fX, XX.limits.maxTextureArrayLayers).map(((CX, aX) => {
          let {
            pixels: nX,
            layers: AX
          } = CX;
          return {
            texture: gX(XX, nX, fX, fX, AX, `atlas-${aX}-${tX(RX.urls[0])}`),
            layerWidth: fX,
            layers: AX
          }
        }))
      }))
    }
    const CR = new Map([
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
      fR = new Map([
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

    function aR(XX) {
      for (const RX of (0, wX.l)(XX))
        if (!fR.has((0, wX.h)(RX))) return !1;
      return !0
    }

    function nR(XX) {
      const RX = fR.get(XX);
      if (!RX) return null;
      const [CX, fX, aX] = RX;
      return {
        srcFactor: CR.get(CX),
        dstFactor: CR.get(fX),
        operation: aX
      }
    }
    let AR = null;

    function oR(XX) {
      AR = XX
    }
    const iR = new WeakSet;

    function LR(XX) {
      return iR.has(XX)
    }

    function cR(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var nX;
      LR(XX) || (null === (nX = AR) || void 0 === nX || nX(RX, CX, fX, aX))
    }
    class dR {
      constructor(XX) {
        this.resources = XX, this.matrixKey = {
          dh: 0
        }, this.attributesKey = {
          dh: 0
        }, this.inputs = Object.create(null);
        for (let RX = 0; RX < 4; RX++) this.inputs[`world${RX}`] = new GR(this.matrixKey, 16 * RX, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(XX, RX) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, XX, !0), RX && this.resources.vertexBufferCreated(this.attributesKey, RX, !0)
      }
    }
    class hR extends dR {
      constructor(XX, RX, CX) {
        super(XX), this.mesh = RX, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const fX = this.inputs;
        let aX = 0;
        for (const {
            size: AX
          }
          of CX) aX += AX;
        for (const {
            name: AX,
            offset: oX,
            size: iX,
            type: LX
          }
          of CX) fX[AX] = new GR(this.attributesKey, 4 * oX, 4 * aX, iX, !0, LX);
        this.rowStride = aX, XX.e_.set(RX, this);
        const nX = RX.isVerticesDataPresent;
        RX.isVerticesDataPresent = (XX, CX) => XX in fX || nX.call(RX, XX, CX)
      }
      attach(XX, RX) {
        this.matrices = XX, this.attributes = RX, this.bind(XX, RX), this.mirror(XX, XX.length, XX.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      R6(XX) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, XX ? 64 * XX : void 0)
      }
      f6() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(XX, RX) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * XX, 16 * RX)
      }
      attributeRows(XX, RX) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, XX * this.rowStride, RX * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(XX, RX, CX) {
        const fX = this.mesh._thinInstanceDataStorage;
        fX.matrixData = XX, fX.matrixBufferSize = RX, fX.worldMatrices = null, fX.instancesCount = CX
      }
    }
    class PR extends dR {
      constructor(XX, RX, CX) {
        var fX, aX, nX, AX;
        super(XX), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (fX = null === CX || void 0 === CX ? void 0 : CX.interleavedKinds) && void 0 !== fX ? fX : null, this.offsets = null !== (aX = null === CX || void 0 === CX ? void 0 : CX.interleavedOffsets) && void 0 !== aX ? aX : [], this.rowStride = null !== (nX = null === CX || void 0 === CX ? void 0 : CX.interleavedRowStride) && void 0 !== nX ? nX : 0, null === (AX = this.layout) || void 0 === AX || AX.forEach(((XX, RX) => {
          this.inputs[XX] = new GR(this.attributesKey, 4 * this.offsets[RX], 4 * this.rowStride, CX.strides[XX])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), XX.batchUploads.set(RX, this), RX.vx.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(XX) {
        const RX = this.packedBatch;
        return RX.renderSelf ? 0 === XX ? this.packedSource : RX.instances[XX - 1] : RX.instances[XX]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(XX, RX, CX, fX) {
        const aX = (RX.renderSelf ? 1 : 0) + RX.rows.length;
        if (this.frame = fX, this.count = aX, this.packedSource = XX, this.packedBatch = RX, 0 === aX) return;
        if (XX.getWorldMatrix(), 16 * aX > this.matrices.length) {
          let XX = this.matrices.length / 16;
          for (; XX < aX;) XX *= 2;
          this.matrices = new Float32Array(16 * XX), this.attributes &&= new Float32Array(XX * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let nX = 0;
        RX.renderSelf && this.packRow(nX++, XX, RX.row, CX);
        for (let AX = 0; AX < RX.rows.length; AX++) this.packRow(nX++, RX.instances[AX], RX.rows[AX], CX);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * aX), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, aX * this.rowStride)
      }
      packRow(XX, RX, CX, fX) {
        const aX = this.matrices;
        if (CX < 0) aX.set(RX.getWorldMatrix().m, 16 * XX);
        else
          for (let LX = 0; LX < 16; LX++) aX[16 * XX + LX] = fX[16 * CX + LX];
        const nX = this.attributes;
        if (!nX) return;
        const AX = RX.zk,
          oX = this.layout;
        for (let LX = 0; LX < oX.length; LX++) {
          var iX;
          const RX = null !== (iX = AX[oX[LX]]) && void 0 !== iX ? iX : 0,
            CX = XX * this.rowStride + this.offsets[LX];
          RX.toArray ? RX.toArray(nX, CX) : RX.copyToArray ? RX.copyToArray(nX, CX) : nX[CX] = RX
        }
      }
    }
    class GR {
      constructor(XX, RX, CX, fX) {
        let aX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = XX, this.byteOffset = RX, this.byteStride = CX, this.size = fX, this.instanced = aX, this.type = nX, this.normalized = AX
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
    const NR = "CANVAS_ALPHA_ONE",
      eR = `override ${NR}: bool = false;`,
      bR = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function QR(XX, RX, CX) {
      var fX;
      let aX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const nX = null !== (fX = RX._colorFormat) && void 0 !== fX ? fX : "bgra8unorm",
        AX = aX ? 15 : 0;
      return CX ? {
        ...XX,
        targets: [{
          format: nX,
          blend: {
            color: CX,
            alpha: bR
          },
          writeMask: AX
        }]
      } : {
        ...XX,
        constants: {
          ...XX.constants,
          [NR]: 1
        },
        targets: [{
          format: nX,
          writeMask: AX
        }]
      }
    }

    function TR(XX, RX) {
      XX._renderables.push(RX)
    }

    function uR(XX) {
      return XX._device
    }

    function jR(XX) {
      var RX, CX;
      return null !== (RX = null === (CX = XX._frameGraph) || void 0 === CX ? void 0 : CX._tasks) && void 0 !== RX ? RX : []
    }

    function SR(XX) {
      return XX._currentEncoder
    }

    function zR(XX) {
      return XX.createBindGroupLayout({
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
    const WR = "greater-equal",
      ZR = 2e5,
      JR = 1e5,
      pR = new WeakMap;

    function BR(XX, RX) {
      let CX = pR.get(XX);
      if (!CX) {
        CX = {
          module: XX.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, pR.set(XX, CX)
      }
      const fX = `${RX._colorFormat}|${RX._depthStencilFormat}|${RX._sampleCount}`;
      let aX = CX.pipelines.get(fX);
      if (!aX) {
        var nX;
        const {
          module: AX
        } = CX;
        aX = XX.createRenderPipeline({
          label: `placeholder ${fX}`,
          layout: XX.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: AX,
            entryPoint: "v"
          },
          fragment: {
            module: AX,
            entryPoint: "f",
            targets: [{
              format: null !== (nX = RX._colorFormat) && void 0 !== nX ? nX : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: RX._depthStencilFormat ? {
            format: RX._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: RX._sampleCount
          }
        }), CX.pipelines.set(fX, aX)
      }
      return aX
    }

    function VR(XX, RX, CX) {
      const fX = RX.eye,
        aX = RX.viewMatrix;
      XX[0] = fX[0] + aX[2] * CX, XX[1] = fX[1] + aX[6] * CX, XX[2] = fX[2] + aX[10] * CX
    }
    var MR = CX(39483),
      UR = CX(53980),
      FR = CX(38684);
    const xR = Math.PI,
      yR = xR / 1.95,
      kR = [5e-4 / 94, 125e-7, 5e-4 / 18],
      mR = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((XX => {
        let [RX, CX] = XX;
        return .434 * xR * Math.pow(2 * xR / RX, 2) * CX
      }));

    function vR(XX, RX, CX) {
      const {
        up: fX,
        mieDirectionalG: aX
      } = XX, nX = 1 - lR(1 - Math.exp(RX[1] / 45e4), 0, 1), AX = XX.rayleigh - (1 - nX), oX = Math.hypot(RX[0], RX[1], RX[2]), iX = oX > 0 ? 1 / oX : 0, LX = CX.sunDir;
      for (let PX = 0; PX < 3; PX++) LX[PX] = RX[PX] * iX;
      const cX = LX[0] * fX[0] + LX[1] * fX[1] + LX[2] * fX[2],
        dX = 1e3 * Math.max(0, 1 - Math.exp(-(yR - Math.acos(lR(cX, -1, 1))) / 1.5));
      CX.sunE = dX;
      const hX = .2 * XX.turbidity * 1e-17 * XX.mieCoefficient;
      for (let PX = 0; PX < 3; PX++) {
        const XX = kR[PX] * AX,
          RX = mR[PX] * hX,
          fX = dX / (XX + RX);
        CX.inScatterR[PX] = XX * fX, CX.inScatterM[PX] = RX * fX, CX.extinctionBeta[PX] = 8400 * XX + 1250 * RX
      }
      return CX.sunsetMix = lR(Math.pow(1 - cX, 5), 0, 1), CX.sunDiscE = 19e3 * dX, CX.mieScale = (1 - aX * aX) / (4 * xR), CX.mieBase = 1 + aX * aX, CX.mieSlope = 2 * aX, CX
    }
    const KR = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const qR = 1 / function(XX) {
      const {
        A: RX,
        B: CX,
        C: fX,
        D: aX,
        E: nX,
        F: AX
      } = KR;
      return (XX * (RX * XX + fX * CX) + aX * nX) / (XX * (RX * XX + CX) + aX * AX) - nX / AX
    }(1e3);

    function lR(XX, RX, CX) {
      return Math.min(Math.max(XX, RX), CX)
    }
    const YR = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function DR(XX, RX) {
      const CX = new Map(RX),
        fX = [],
        aX = [],
        nX = () => 0 === aX.length || aX[aX.length - 1].active;
      let AX = null;
      const oX = () => {
        const XX = [...CX].filter((XX => {
            let [, RX] = XX;
            return !0 !== RX
          })),
          RX = XX.map((XX => {
            let [RX] = XX;
            return RX
          })).join("|");
        AX = XX.length ? new RegExp(`\\b(${RX})\\b`, "g") : null
      };
      oX();
      for (const iX of XX.split("\n")) {
        const XX = YR.exec(iX);
        if (!XX) {
          nX() && fX.push(AX ? IR(iX, AX, CX) : iX);
          continue
        }
        const RX = XX[1],
          LX = XX[2].trim();
        if ("ifdef" === RX || "ifndef" === RX || "if" === RX) {
          const XX = nX(),
            fX = "if" === RX ? wR(LX, CX) : CX.has(LX) === ("ifdef" === RX);
          aX.push({
            active: XX && fX,
            parentActive: XX,
            taken: fX
          })
        } else if ("elif" === RX || "else" === RX) {
          const XX = aX[aX.length - 1];
          if (!XX) throw new Error(`#${RX} without #if`);
          const fX = !XX.taken && ("else" === RX || wR(LX, CX));
          XX.active = XX.parentActive && fX, XX.taken = XX.taken || fX
        } else if ("endif" === RX) {
          if (!aX.pop()) throw new Error("#endif without #if")
        } else if (nX()) {
          const [XX, ...fX] = LX.split(/\s+/);
          "undef" === RX ? CX.delete(XX) : CX.set(XX, !fX.length || fX.join(" ")), oX()
        }
      }
      if (aX.length) throw new Error("Unterminated #if");
      return fX.join("\n")
    }

    function IR(XX, RX, CX) {
      return XX.replace(RX, (XX => {
        const RX = CX.get(XX);
        return "string" === typeof RX ? RX : XX
      }))
    }

    function wR(XX, RX) {
      var CX;
      const fX = null !== (CX = XX.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== CX ? CX : [];
      let aX = 0;
      const nX = () => fX[aX],
        AX = () => fX[aX++],
        oX = XX => {
          const CX = /^\d/.test(XX) ? XX : RX.get(XX);
          return "string" === typeof CX ? parseInt(CX) : Number.NaN
        },
        iX = () => {
          const XX = AX();
          if ("!" === XX) return !iX();
          if ("(" === XX) {
            const XX = cX();
            return AX(), XX
          }
          if ("defined" === XX) {
            const XX = "(" === nX();
            XX && AX();
            const CX = AX();
            return XX && AX(), RX.has(CX)
          }
          const CX = nX();
          if ("==" === CX || "!=" === CX || ">" === CX || "<" === CX || ">=" === CX || "<=" === CX) {
            AX();
            const RX = oX(XX),
              fX = oX(AX());
            if (Number.isNaN(RX) || Number.isNaN(fX)) return !1;
            switch (CX) {
              case "==":
                return RX === fX;
              case "!=":
                return RX !== fX;
              case ">":
                return RX > fX;
              case "<":
                return RX < fX;
              case ">=":
                return RX >= fX;
              default:
                return RX <= fX
            }
          }
          return RX.has(XX)
        },
        LX = () => {
          let XX = iX();
          for (;
            "&&" === nX();) {
            AX();
            const RX = iX();
            XX = XX && RX
          }
          return XX
        },
        cX = () => {
          let XX = LX();
          for (;
            "||" === nX();) {
            AX();
            const RX = LX();
            XX = XX || RX
          }
          return XX
        },
        dX = cX();
      if (aX !== fX.length) throw new Error(`Cannot evaluate #if ${XX}`);
      return dX
    }
    var HR = CX(38784),
      sR = CX(38906),
      OR = CX(38911),
      gR = CX(42815),
      ER = CX(40369);
    const tR = 32,
      rR = [10, 3, 10],
      XC = [21, 7, 21],
      RC = XC[0] * XC[1] * XC[2],
      CC = 0,
      fC = 1,
      aC = 2,
      nC = 3,
      AC = 64,
      oC = 512,
      iC = 4 * RC,
      LC = 1536,
      cC = iC + RC * LC,
      dC = 1073741824,
      hC = cC + 1;

    function PC(XX, RX) {
      const CX = XX % RX;
      return CX < 0 ? CX + RX : CX
    }

    function GC(XX, RX, CX) {
      return fX = PC(XX, XC[0]), aX = PC(RX, XC[1]), nX = PC(CX, XC[2]), fX + XC[0] * (aX + XC[1] * nX);
      var fX, aX, nX
    }

    function NC(XX, RX, CX) {
      return XX + 8 * (RX + 8 * CX)
    }

    function eC(XX, RX, CX) {
      return XX + 4 * (RX + 4 * CX)
    }
    const bC = 65535,
      QC = 0,
      TC = 1,
      uC = 2,
      jC = 3;

    function SC(XX) {
      return Math.ceil(XX * XX / 32)
    }
    const zC = 8192,
      WC = 1 << 18,
      ZC = 65536,
      JC = 294912,
      pC = 128,
      BC = 4096,
      VC = 16,
      MC = 16385,
      UC = 81921,
      FC = 147457,
      xC = 4194304;
    const yC = [0, 0, 0],
      kC = [0, 0, 0];

    function mC(XX, RX, CX, fX) {
      ! function(XX, RX, CX) {
        const [fX, aX, nX] = [XX[0], XX[1], XX[2]];
        let AX, oX, iX;
        Math.abs(aX) < .99 ? (AX = nX, oX = 0, iX = -fX) : (AX = -aX, oX = fX, iX = 0);
        const LX = Math.hypot(AX, oX, iX);
        RX[0] = AX / LX, RX[1] = oX / LX, RX[2] = iX / LX, CX[0] = aX * RX[2] - nX * RX[1], CX[1] = nX * RX[0] - fX * RX[2], CX[2] = fX * RX[1] - aX * RX[0]
      }(fX, yC, kC);
      const aX = 1 / 32;
      for (const [nX, AX] of [
          [0, yC],
          [4, kC]
        ]) {
        for (let CX = 0; CX < 3; CX++) XX[RX + nX + CX] = AX[CX] * aX;
        XX[RX + nX + 3] = -(AX[0] * CX[0] + AX[1] * CX[1] + AX[2] * CX[2]) * aX
      }
    }
    class vC {
      constructor() {
        this.words = new Uint32Array(FC), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      xd(XX, RX) {
        this.parts = 0, this.refs = 0, this.view = XX, this.viewAt = RX;
        const CX = XX[RX + 1] * XX[RX + 6] - XX[RX + 2] * XX[RX + 5],
          fX = XX[RX + 2] * XX[RX + 4] - XX[RX] * XX[RX + 6],
          aX = XX[RX] * XX[RX + 5] - XX[RX + 1] * XX[RX + 4],
          nX = Math.hypot(CX, fX, aX) || 1;
        this.light[0] = CX / nX, this.light[1] = fX / nX, this.light[2] = aX / nX
      }
      add(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= BC || ! function(XX, RX, CX) {
            const fX = XX[RX],
              aX = XX[RX + 1],
              nX = XX[RX + 2],
              AX = XX[RX + 3],
              oX = XX[RX + 4],
              iX = XX[RX + 5],
              LX = XX[RX + 6],
              cX = XX[RX + 7],
              dX = XX[RX + 8],
              hX = XX[RX + 9],
              PX = XX[RX + 10],
              GX = XX[RX + 11],
              NX = XX[RX + 12],
              eX = XX[RX + 13],
              bX = XX[RX + 14],
              QX = XX[RX + 15],
              TX = fX * iX - aX * oX,
              uX = fX * LX - nX * oX,
              jX = fX * cX - AX * oX,
              SX = aX * LX - nX * iX,
              zX = aX * cX - AX * iX,
              WX = nX * cX - AX * LX,
              ZX = dX * eX - hX * NX,
              JX = dX * bX - PX * NX,
              pX = dX * QX - GX * NX,
              BX = hX * bX - PX * eX,
              VX = hX * QX - GX * eX,
              MX = PX * QX - GX * bX,
              UX = TX * MX - uX * VX + jX * BX + SX * pX - zX * JX + WX * ZX;
            if (!(Math.abs(UX) > 1e-12)) return !1;
            const FX = 1 / UX;
            return CX[0] = (iX * MX - LX * VX + cX * BX) * FX, CX[1] = (nX * VX - aX * MX - AX * BX) * FX, CX[2] = (eX * WX - bX * zX + QX * SX) * FX, CX[3] = (PX * zX - hX * WX - GX * SX) * FX, CX[4] = (LX * pX - oX * MX - cX * JX) * FX, CX[5] = (fX * MX - nX * pX + AX * JX) * FX, CX[6] = (bX * jX - NX * WX - QX * uX) * FX, CX[7] = (dX * WX - PX * jX + GX * uX) * FX, CX[8] = (oX * VX - iX * pX + cX * ZX) * FX, CX[9] = (aX * pX - fX * VX - AX * ZX) * FX, CX[10] = (NX * zX - eX * jX + QX * TX) * FX, CX[11] = (hX * jX - dX * zX - GX * TX) * FX, CX[12] = (iX * JX - oX * BX - LX * ZX) * FX, CX[13] = (fX * BX - aX * JX + nX * ZX) * FX, CX[14] = (eX * uX - NX * SX - bX * TX) * FX, CX[15] = (dX * SX - hX * uX + PX * TX) * FX, !0
          }(RX, CX, this.inverse)) return;
        const {
          view: fX,
          viewAt: aX
        } = this, nX = CX;
        let AX = 1 / 0,
          oX = 1 / 0,
          iX = -1 / 0,
          LX = -1 / 0,
          cX = -1 / 0;
        const [dX, hX, PX] = this.light;
        for (let jX = 0; jX < 8; jX++) {
          const CX = 1 & jX ? XX.hi[0] : XX.lo[0],
            GX = 2 & jX ? XX.hi[1] : XX.lo[1],
            NX = 4 & jX ? XX.hi[2] : XX.lo[2],
            eX = CX * RX[nX] + GX * RX[nX + 4] + NX * RX[nX + 8] + RX[nX + 12],
            bX = CX * RX[nX + 1] + GX * RX[nX + 5] + NX * RX[nX + 9] + RX[nX + 13],
            QX = CX * RX[nX + 2] + GX * RX[nX + 6] + NX * RX[nX + 10] + RX[nX + 14],
            TX = fX[aX] * eX + fX[aX + 1] * bX + fX[aX + 2] * QX + fX[aX + 3],
            uX = fX[aX + 4] * eX + fX[aX + 5] * bX + fX[aX + 6] * QX + fX[aX + 7];
          AX = Math.min(AX, TX), oX = Math.min(oX, uX), iX = Math.max(iX, TX), LX = Math.max(LX, uX), cX = Math.max(cX, dX * eX + hX * bX + PX * QX)
        }
        if (iX < -1 || LX < -1 || AX >= 1 || oX >= 1) return;
        const GX = this.parts++,
          NX = this.rects;
        NX[4 * GX] = KC(AX), NX[4 * GX + 1] = KC(oX), NX[4 * GX + 2] = KC(iX), NX[4 * GX + 3] = KC(LX);
        const eX = this.inverse,
          {
            cell: bX,
            dims: QX,
            lo: TX
          } = XX,
          uX = UC + GX * VC;
        for (let jX = 0; jX < 3; jX++) this.floats[uX + 4 * jX] = eX[jX] / bX, this.floats[uX + 4 * jX + 1] = eX[4 + jX] / bX, this.floats[uX + 4 * jX + 2] = eX[8 + jX] / bX, this.floats[uX + 4 * jX + 3] = (eX[12 + jX] - TX[jX]) / bX;
        this.words[uX + 12] = XX.at, this.floats[uX + 13] = cX + .001 * (1 + Math.abs(cX)), this.words[uX + 14] = QX[0] | QX[1] << 8 | QX[2] << 16
      }
      finish() {
        const XX = pC,
          {
            counts: RX,
            rects: CX,
            words: fX
          } = this;
        RX.fill(0);
        let aX = 0,
          nX = 0;
        for (; nX < this.parts; nX++) {
          const fX = 4 * nX,
            AX = (CX[fX + 2] - CX[fX] + 1) * (CX[fX + 3] - CX[fX + 1] + 1);
          if (aX + AX > 65536) break;
          aX += AX;
          for (let aX = CX[fX + 1]; aX <= CX[fX + 3]; aX++)
            for (let nX = CX[fX]; nX <= CX[fX + 2]; nX++) RX[aX * XX + nX]++
        }
        let AX = 0;
        for (let iX = 0; iX < 16384; iX++) fX[iX] = AX, AX += RX[iX], RX[iX] = fX[iX];
        fX[16384] = AX;
        for (let iX = 0; iX < nX; iX++) {
          const aX = 4 * iX;
          for (let nX = CX[aX + 1]; nX <= CX[aX + 3]; nX++)
            for (let AX = CX[aX]; AX <= CX[aX + 2]; AX++) fX[MC + RX[nX * XX + AX]++] = iX
        }
        const oX = this.floats;
        for (let iX = 0; iX < 16384; iX++) {
          const XX = MC + fX[iX],
            RX = XX + Math.min(fX[iX + 1] - fX[iX], 64);
          for (let CX = XX + 1; CX < RX; CX++) {
            const RX = fX[CX],
              aX = oX[81934 + RX * VC];
            let nX = CX - 1;
            for (; nX >= XX && oX[81934 + fX[nX] * VC] < aX; nX--) fX[nX + 1] = fX[nX];
            fX[nX + 1] = RX
          }
        }
        this.refs = aX
      }
    }

    function KC(XX) {
      return Math.min(127, Math.max(0, Math.floor((.5 * XX + .5) * pC)))
    }

    function qC(XX, RX, CX, fX, aX) {
      for (let nX = 0; nX < 4; nX++)
        for (let AX = 0; AX < 4; AX++) aX[4 * nX + AX] = XX[RX + 4 * nX] * CX[fX + AX] + XX[RX + 4 * nX + 1] * CX[fX + 4 + AX] + XX[RX + 4 * nX + 2] * CX[fX + 8 + AX] + XX[RX + 4 * nX + 3] * CX[fX + 12 + AX]
    }

    function lC(XX, RX, CX, fX, aX) {
      const nX = XX[0] - RX,
        AX = XX[1] - CX,
        oX = XX[2] - fX,
        iX = XX[3] - RX,
        LX = XX[4] - CX,
        cX = XX[5] - fX,
        dX = XX[6] - RX,
        hX = XX[7] - CX,
        PX = XX[8] - fX;
      if (Math.min(nX, iX, dX) > aX || Math.max(nX, iX, dX) < -aX) return !1;
      if (Math.min(AX, LX, hX) > aX || Math.max(AX, LX, hX) < -aX) return !1;
      if (Math.min(oX, cX, PX) > aX || Math.max(oX, cX, PX) < -aX) return !1;
      const GX = iX - nX,
        NX = LX - AX,
        eX = cX - oX,
        bX = dX - iX,
        QX = hX - LX,
        TX = PX - cX,
        uX = NX * TX - eX * QX,
        jX = eX * bX - GX * TX,
        SX = GX * QX - NX * bX;
      if (Math.abs(uX * nX + jX * AX + SX * oX) > aX * (Math.abs(uX) + Math.abs(jX) + Math.abs(SX))) return !1;
      const zX = [GX, NX, eX, bX, QX, TX, nX - dX, AX - hX, oX - PX];
      for (let WX = 0; WX < 3; WX++) {
        const XX = zX[3 * WX],
          RX = zX[3 * WX + 1],
          CX = zX[3 * WX + 2];
        for (let fX = 0; fX < 3; fX++) {
          const GX = 0 === fX ? 0 : 1 === fX ? CX : -RX,
            NX = 0 === fX ? -CX : 1 === fX ? 0 : XX,
            eX = 0 === fX ? RX : 1 === fX ? -XX : 0,
            bX = GX * nX + NX * AX + eX * oX,
            QX = GX * iX + NX * LX + eX * cX,
            TX = GX * dX + NX * hX + eX * PX,
            uX = aX * (Math.abs(GX) + Math.abs(NX) + Math.abs(eX));
          if (Math.min(bX, QX, TX) > uX || Math.max(bX, QX, TX) < -uX) return !1
        }
      }
      return !0
    }
    const YC = new Float32Array(1);
    new Uint32Array(YC.buffer);
    var DC = CX(40373);

    function IC(XX) {
      const [RX, CX, fX] = DC.p;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${XX.group}) @binding(${XX.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${RX-1}, ${CX-1}, ${fX-1});\n}\n`
    }

    function wC(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [aX, nX, AX] = XC, [oX, iX, LX] = rR, cX = Math.log2(tR), dX = fX ? "var<private> bloxdSpCrossed: bool;\n" : "", hX = fX ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${XX.group}) @binding(${XX.GP}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${XX.group}) @binding(${XX.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${CX?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${dX}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${TC}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${uC}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${CX?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${jC}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${aX}, ${nX}, ${AX});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${aX} * (s.y + ${nX} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${oX}, ${iX}, ${LX}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${cX}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${nC}u) {\n\t\treturn named && state == ${aC}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${iC}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${cC}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${RX?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${RX?`\t\tif (exits && step > 0 && step % ${OC} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${cX}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${CC}u || kind == ${fC}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${aC}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${iC}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${hX}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const HC = {
      group: 0,
      uniform: 0,
      GP: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function sC() {
      const XX = HC;
      return `${IC(XX)}${wC(XX,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${DC.d}>,\n}\n@group(${XX.group}) @binding(${XX.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${XX.group}) @binding(${XX.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${DC.l})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${DC.d}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${DC.g}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const OC = 2;
    const gC = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function EC(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const fX = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${RX.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        aX = "trace" === CX || "lit" === CX,
        nX = "maskEdge" === CX ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        AX = aX ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${RX.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${RX.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===CX?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${nX};\n`;
      return `${fX}${XX.sunShadow?`var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${aX?function(){const[XX,RX,CX]=DC.p;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${XX}.0, ${RX}.0, ${CX}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${AX}}\n`:""}${XX.airShadow?`fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${RX.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${RX.renderOffset});\n}\n`:""}`
    }
    const tC = "bloxdSpOwnTexture";

    function rC(XX) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${XX.texture}) - 1u)))`
    }
    const Xf = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${MR.g.map((XX=>{let[RX,CX]=XX;return`\tbloxdSpOut.${RX} = (bloxdSpWord & ${CX}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function Rf(XX) {
      return `bloxdSpFlags(${XX})`
    }
    const Cf = `${gR.j}.eyePosition`;

    function ff(XX, RX, CX, fX, aX) {
      const nX = XX.indexOf(RX);
      if (nX < 0 || XX.indexOf(RX, nX + 1) >= 0) throw new Error(`Lite's ${aX} program changed at the shader pack ${fX} hook: ${nX<0?"no":"more than one"} anchor (lite/${aX}ShaderPack.ts)`);
      return XX.slice(0, nX) + CX + XX.slice(nX + RX.length)
    }

    function af(XX) {
      return XX.sunShadow || XX.airShadow
    }

    function nf(XX, RX) {
      return RX && af(XX)
    }
    const Af = {
      group: gR.f,
      ...gR.q
    };

    function of(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!af(XX)) return "";
      if (RX) {
        const RX = Af,
          aX = "trace" === CX || "lit" === CX;
        let nX = "";
        XX.sunShadow && (nX = aX ? `${wC(RX,!0,"lit"===CX)}${fX=RX,`@group(${fX.group}) @binding(${fX.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${fX.group}) @binding(${fX.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(XX, RX, CX) {
          const fX = `@group(${XX}) @binding(${RX}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return CX ? `${fX}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${gC}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((XX=>`\t{\n\t\tlet o = vec2i(${XX});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : fX
        }(RX.group, gR.t, "maskEdge" === CX));
        const AX = {
          shadowDirection: `${gR.j}.shadowDirection`,
          renderOffset: `${gR.j}.renderOffset`,
          eyePosition: `${gR.j}.eyePosition`
        };
        return `${IC(RX)}${nX}${function(XX){const[RX,CX,fX]=DC.p;return`@group(${XX.group}) @binding(${XX.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${XX.group}) @binding(${XX.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${RX}.0, ${CX}.0, ${fX}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(RX)}${EC(XX,AX,CX)}`
      }
      var fX;
      return `${XX.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${XX.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function Lf(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!RX) return "";
      const nX = (AX = "fragmentInputs.vPositionW", oX = XX.sunShadow ? {
        normal: CX,
        flags: fX
      } : null, `\n\tbloxdSpShadowPosition = ${AX};\n${oX?`\tbloxdSpShadowNormal = normalize(${oX.normal});\n\tbloxdSpShadowEmissive = (${oX.flags} & ${MR.d.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${oX.flags} & ${MR.j}u) != 0u;\n`:""}`);
      var AX, oX;
      return XX.sunShadow && ("mask" === aX || "maskEdge" === aX) ? `${nX}${iX="fragmentInputs.position",LX="maskEdge"===aX,`\n\tbloxdSpShadowPixel = vec2i(${iX}.xy);\n${LX?`\tbloxdSpShadowZ = ${iX}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${iX}.z), dpdy(${iX}.z));\n`:""}`}` : nX;
      var iX, LX
    }
    const df = "bloxdSpTextureRotation",
      hf = "bloxdSpTextureLayers",
      Pf = `@group(${gR.f}) @binding(${gR.v}) var<storage, read> ${hf}: array<u32>;\n`;

    function Gf(XX) {
      return `\tvertexOutputs.vPackTexture = ${hf}[min(u32(${XX}), arrayLength(&${hf}) - 1u)];\n`
    }

    function Nf(XX) {
      return void 0 !== XX.uv
    }

    function ef(XX) {
      if (!XX) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
      if (Nf(XX)) return function(XX) {
        const {
          texture: RX,
          cells: CX,
          layers: fX
        } = XX, aX = `textureDimensions(${RX}, bloxdSpLevel)`, nX = CX ? `max(vec2u(vec2f(${aX}) / ${CX}), vec2u(1u))` : aX, AX = CX ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${nX};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${CX}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${CX}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${RX}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${aX} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${nX};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${RX}, bloxdSpAt, bloxdSpLevel);\n}\n`;
        let oX;
        if (CX)
          if (1 === fX.length) oX = `\treturn bloxdSpOwnTexel(${fX[0]}, bloxdSpUv, bloxdSpLevel);\n`;
          else {
            const XX = fX.length - 1;
            oX = `\tvar bloxdSpColour = bloxdSpOwnTexel(${fX[XX]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
            for (let RX = XX - 1; RX >= 0; RX--) oX += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${fX[RX]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
            oX += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
          }
        else oX = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
        return `${XX.id?`var<private> ${tC}: u32;\n`:""}${AX}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${rC(XX)};\n\treturn ${nX};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${XX.id?tC:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${rC(XX)};\n${oX}}\n`
      }(XX);
      const RX = XX,
        CX = XX => {
          const CX = XX > 0 ? `bloxdSpLayer - ${RX.layers*XX}u` : "bloxdSpLayer";
          return `return textureSampleLevel(textureAtlas${XX}, ${RX.sampler}, bloxdSpTurned, ${CX}, round(bloxdSpMipLevel));`
        };
      let fX = "";
      for (let nX = 0; nX < RX.count - 1; nX++) fX += `\tif (bloxdSpLayer < ${RX.layers*(nX+1)}u) {\n\t\t${CX(nX)}\n\t}\n`;
      const aX = RX.frame ? `${RX.frame("f32(bloxdSpTextureId - 1u)","let bloxdSpFrame = ")}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n` : "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
      return `var<private> ${df}: u32;\n${Pf}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${df} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${df} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${df} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${aX}${fX}\t${CX(RX.count-1)}\n}\n`
    }

    function bf(XX, RX, CX) {
      return !!XX.surface && "bloxdDefaultSurface" !== XX.surface && function(XX, RX) {
        return "liquid" === RX || !XX
      }(RX, CX)
    }

    function Qf(XX, RX) {
      return XX.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${RX.vertexLocalPosition}, ${Rf(RX.vertexFlags)});\n\t\tlet bloxdSpVertex = ${XX.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
    }

    function Tf(XX, RX, CX, fX, aX) {
      if (!XX.surface) return "";
      const nX = (XX, RX) => `\n\tlet bloxdSpTexelUV = ${XX};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${RX}) - 1u));`;
      let AX = "",
        oX = "0u, 0u, vec2f(0.0), 0.0";
      const iX = fX && Nf(fX) ? fX : null,
        LX = fX && !Nf(fX) ? fX : null;
      if (iX) {
        AX = `${iX.id?`\n\tlet bloxdSpTexture = ${iX.id};\n\t${tC} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${iX.uv};${nX(function(XX,RX){var CX;return`${null!==(CX=XX.levelUv)&&void 0!==CX?CX:XX.cells?`${RX} / ${XX.cells}`:RX} * vec2f(textureDimensions(${XX.texture}))`}(iX,"bloxdSpUv"),iX.texture)}`, oX = (iX.id ? `${tC}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
      } else LX && (AX = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;\n\t${df} = bloxdSpTexture >> 16u;${nX(`fragmentInputs.vMainUV1 * ${(0,HR.qb)(LX.width)}`,"textureAtlas0")}`, oX = `bloxdSpTexture & 0xffffu, ${df}, fragmentInputs.vMainUV1, bloxdSpMipLevel`);
      const cX = aX.overlayColour,
        dX = cX ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
        hX = "bloxdDefaultSurface" !== XX.surface || cX ? `\n\tbaseColor = vec4f(${dX}, baseColor.a);` : "",
        PX = bf(XX, RX, CX) ? `\n\t${aX.alphaOut} = bloxdSpSurface.alpha;` : "";
      return `${AX}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${aX.alpha}, ${aX.enchantTier}, ${aX.enchantColour}, ${aX.enchantSpeed}, ${null!==cX&&void 0!==cX?cX:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${aX.normal}, ${aX.localPosition}, ${Rf(aX.flags)}, ${oX});\n\tlet bloxdSpSurface = ${XX.surface}(bloxdSpSurfaceIn);${hX}${PX}\n`
    }
    const uf = "bloxdSpLightIn";

    function jf(XX, RX, CX, fX) {
      if (!XX.light) return "";
      const {
        lambert: aX,
        diffuse: nX,
        emissive: AX,
        ambient: oX,
        fogColour: iX,
        fogAlpha: LX,
        normal: cX,
        glow: dX
      } = fX, hX = [`${HR.l}.rgb`, `${HR.l}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", HR.i], PX = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

      function GX(XX, RX) {
        return null === dX ? XX : `mix(${XX}, ${RX}, ${dX})`
      }
      const NX = (RX ? hX.map(((XX, RX) => GX(XX, PX[RX]))) : PX).join(", "),
        eX = CX ? GX(aX, "0.0") : "0.0";
      return `\tvar ${uf} = BloxdLightIn(vec3f(0.0), ${eX}, ${nX}, ${GX(AX,"vec3f(1.0)")}, ${oX}, ${NX}, ${iX}, ${LX}, fragmentInputs.vPositionW, ${cX}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${uf}.litColour = bloxdLitColour(bloxdSpSurface, ${uf});\n`
    }

    function Sf(XX) {
      return XX.light ? `\n\t{\n\t\tlet bloxdSpLight = ${XX.light}(bloxdSpSurface, ${uf});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
    }
    const zf = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
      Wf = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
      Zf = "\treturn color;\n}",
      Jf = {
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
    const pf = Object.freeze({});

    function Bf(XX) {
      var RX;
      return !(null === (RX = (0, ER.h)(XX)) || void 0 === RX || !RX.sceneDepth)
    }

    function Vf(XX) {
      const RX = (0, ER.h)(XX);
      return !!RX && bf(RX.hooks, RX.strict, RX.program)
    }

    function Mf(XX, RX, CX, fX) {
      return ff(XX, RX, CX, fX, "terrain")
    }

    function Uf(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
      const nX = function(XX) {
          return (0, ER.d)(XX.packVariant, XX.liquid ? "liquid" : "terrain")
        }(XX),
        {
          hooks: AX
        } = nX,
        oX = nf(nX, fX),
        iX = "edge" === aX ? "maskEdge" : "plain" === aX ? "mask" : "trace",
        LX = Qf(AX, Jf);
      LX && (RX = Mf(RX, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${LX}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
      const cX = "atlas" === XX.texture ? {
          count: XX.atlasCount,
          layers: XX.atlasLayers,
          width: XX.Z5,
          sampler: "atlasSampler",
          frame: XX.animated ? CX : null
        } : null,
        dX = `${nX.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${Lf(nX,oX,Jf.normal,Jf.flags,iX)}${Tf(AX,nX.strict,nX.program,cX,Jf)}`;
      dX && (RX = Mf(RX, zf, `${zf.slice(0,-1)}${dX}`, "surface"));
      const hX = Sf(AX);
      return hX && (RX = Mf(RX, Wf, `${jf(AX,XX.lighting,XX.dirLightCount>0,Jf)}${Wf}`, "light input"), RX = Mf(RX, Zf, `${hX.slice(1)}${Zf}`, "light")), `${(0,gR.z)()}${nX.sceneDepth?`@group(${gR.f}) @binding(${gR.n}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${Cf};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${of(nX,oX,iX)}${ef(cX)}${Xf}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${nX.code}${RX}`
    }
    const Ff = SX.b.WGSL;

    function xf(XX) {
      return void 0 !== XX.packVariant
    }
    const yf = {
        YaX: 0,
        DaX: 4,
        IaX: 8,
        waX: 12,
        fogInfos: 16,
        fogColour: 20,
        outputHeight: 23,
        sceneAmbient: 24,
        dirLights: 28,
        aoLevels: 44
      },
      kf = yf.aoLevels + 4,
      mf = {
        diffuse: 0,
        ambientAndCutoff: 4,
        emissiveAndLevel: 8,
        anim: 12
      },
      vf = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
      Kf = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
      qf = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
      lf = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
      Yf = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
      Df = {
        position: 0,
        normal: 1,
        color: 2,
        uv: 3,
        packedLight: 5,
        blockFlagWords: 7
      },
      If = 0,
      wf = 3,
      Hf = 4,
      sf = 5,
      Of = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${sR.c}, ${sR.c}, corner == 0u || corner == 3u);\n\tlet dv = select(-${sR.c}, ${sR.c}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
      gf = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((XX=>OR.c>>XX&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
    const Ef = {
      Id: "material.anim.x",
      stride: "material.anim.y",
      count: "material.anim.z",
      perTexture: XX => `animDataPerTex[${XX}]`
    };

    function tf(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ef;
      return `\n\tlet atlasIdxIn = ${XX};\n\tlet animTick = ${CX.Id};\n\tlet animTickStride = ${CX.stride};\n\tlet numAnimTextures = ${CX.count};\n\t${(0,zX.g)(SX.b.WGSL,CX.perTexture)}\n\t${RX}animLayer;\n`
    }

    function rf(XX) {
      const RX = (RX, CX) => {
        const fX = RX > 0 ? `fragmentInputs.texAtlasIndex - ${XX.atlasLayers.toFixed(1)} * ${RX.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
        return `${CX?"textureSampleLevel":"textureSample"}(textureAtlas${RX}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${fX}))${CX?", atlasLod":""})`
      };
      if (1 === XX.atlasCount) return `baseColor = ${RX(0,!1)};`;
      let CX = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,HR.qb)(XX.Z5)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
      for (let fX = 0; fX < XX.atlasCount; fX++) {
        const aX = XX.atlasLayers * (fX + 1) - .5;
        CX += `${fX>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,HR.qb)(aX)}) {\n\t\tbaseColor = ${RX(fX,!0)};\n\t}`
      }
      return CX
    }

    function Xa(XX) {
      return `terrain-${XX.texture}${"atlas"===XX.texture?XX.atlasCount:""}${XX.animated?"-anim":""}${XX.alphaTest?"-test":""}${XX.lighting?"-lit":""}-dir${XX.dirLightCount}${XX.packed?"-packed":""}${xf(XX)?`-sp${XX.packVariant}`:""}${XX.liquid?"-liquid":""}${XX.resting?"-rest":""}`
    }

    function Ra(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      const fX = function(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
        const CX = "none" !== XX.texture,
          fX = "atlas" === XX.texture,
          aX = XX.dirLightCount > 0,
          nX = xf(XX);
        if (XX.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${XX.dirLightCount}`);
        let AX = 1,
          oX = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
        if (fX) {
          XX.animated && (oX += `@group(2) @binding(${AX++}) var<storage, read> animDataPerTex: array<f32>;\n`), oX += `@group(2) @binding(${AX++}) var atlasSampler: sampler;\n`;
          for (let RX = 0; RX < XX.atlasCount; RX++) oX += `@group(2) @binding(${AX++}) var textureAtlas${RX}: texture_2d_array<f32>;\n`
        } else "single" === XX.texture && (oX += `@group(2) @binding(${AX++}) var diffuseSamplerSampler: sampler;\n`, oX += `@group(2) @binding(${AX++}) var diffuseSampler: texture_2d<f32>;\n`);
        const iX = function(XX) {
            const RX = Df,
              CX = "none" !== XX.texture,
              fX = "atlas" === XX.texture,
              aX = xf(XX);
            return XX.packed ? {
              declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${CX?"uv: vec2f,":""}\n\t${fX?"texAtlasIndices: f32,":""}\n\t${XX.lighting?"aPackedLightLevels: f32,":""}\n\t${aX?"blockFlagWords: vec2u,":""}\n}\n${Of}\n${gf}\n${"single"===XX.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
              parameter: "packedInputs: PackedVertexInputs",
              decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${CX?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===XX.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${fX?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${XX.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${aX?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n`
            } : {
              declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${RX.position}) position: vec3f,\n\t@location(${RX.normal}) normal: vec4f,\n\t@location(${RX.color}) color: vec4f,\n\t${CX?`@location(${RX.uv}) uv: vec2f,`:""}\n\t${XX.lighting?`@location(${RX.packedLight}) aPackedLightLevels: f32,`:""}\n\t${aX?`@location(${RX.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
              parameter: "vertexInputs: VertexInputs",
              decode: ""
            }
          }(XX),
          LX = `\n${qf}\n${vf}\n${Kf}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${oX}\n${eR}\n${iX.declarations}\nstruct Varyings {\n\t${"none"===RX?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${XX.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${aX?"@location(5) vTerrainLambert: f32,":""}\n\t${CX?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${fX?"@location(7) texAtlasIndex: f32,":""}\n\t${XX.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${nX?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${nX&&fX?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${XX.resting?"":(0,HR.v)(Ff)}\n${Yf}\n\n@vertex\nfn mainVertex(${iX.parameter}) -> Varyings {\n\t${iX.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${nX?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${MR.d.placed}u;`:""}\n\t${nX&&fX?Gf("vertexInputs.texAtlasIndices").trim():""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${XX.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${CX?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${fX?function(XX){return XX?tf("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(XX.animated):""}\n\t${"single"===XX.texture&&XX.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,HR.ib)(Ff)}\n\t${(0,HR.M)(Ff,XX.dirLightCount)}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${XX.resting?"":lf}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${fX?rf(XX):""}\n\t${"single"===XX.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${CX?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${XX.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${aX?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${NR}));\n\t${xf(XX)?(0,HR.ob)(SX.b.WGSL):(0,HR.Z)(Ff)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
          cX = new Set;
        XX.lighting && cX.add("BLOXD_LIGHTING");
        aX && cX.add("BLOXD_TERRAIN_DIRECTIONAL");
        return DR(LX, new Map([...cX].map((XX => [XX, !0]))))
      }(XX, CX);
      if (!xf(XX)) return fX;
      const aX = Uf(XX, fX, tf, RX, CX);
      return "none" === CX ? aX : `${aX}${function(XX){const RX="none"!==XX.texture&&XX.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${XX.resting?"":lf}\n\t${XX.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${RX&&"atlas"===XX.texture?rf(XX):""}\n\t${RX&&"single"===XX.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${RX?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${MR.d.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(XX)}`
    }
    const Ca = new Map([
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

    function fa(XX, RX) {
      const CX = new Map;
      let fX = 0;
      const aX = [],
        nX = [],
        AX = [];
      for (const LX of RX) {
        var oX, iX;
        const RX = null !== (oX = LX.type.trim().split(/\s+/).pop()) && void 0 !== oX ? oX : LX.type,
          cX = Ca.get(RX);
        if (!cX) throw new Error(`Lite: no uniform layout for ${LX.name}: ${LX.type}`);
        const dX = null !== (iX = LX.arraySize) && void 0 !== iX ? iX : 0,
          hX = dX ? 4 : cX.align;
        fX = Math.ceil(fX / hX) * hX;
        const PX = dX ? 4 * Math.ceil(cX.floats / 4) : cX.floats;
        if (CX.set(LX.name, {
            offset: fX,
            floats: cX.floats,
            arraySize: dX,
            stride: PX
          }), dX && cX.floats <= 2) {
          const RX = `${XX}_${AX.length}_strided`;
          nX.push(`struct ${RX} {\n\t@size(16) el: ${cX.wgsl},\n}`), AX.push(LX.name), aX.push(`\t@align(16) ${LX.name}: array<${RX}, ${dX}>,`)
        } else dX ? aX.push(`\t@align(16) ${LX.name}: array<${cX.wgsl}, ${dX}>,`) : aX.push(`\t${LX.name}: ${cX.wgsl},`);
        fX += dX ? PX * dX : cX.floats
      }
      return {
        slots: CX,
        floats: Math.max(4, 4 * Math.ceil(fX / 4)),
        wgsl: `${nX.join("\n")}\nstruct ${XX} {\n${aX.join("\n")}\n}\n`,
        stridedArrays: AX
      }
    }
    const aa = [{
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
      na = [{
        name: "vOpacityInfos",
        type: "vec2"
      }, {
        name: "opacityMatrix",
        type: "mat4"
      }],
      Aa = [{
        name: "vEmissiveInfos",
        type: "vec2"
      }, {
        name: "emissiveMatrix",
        type: "mat4"
      }];

    function oa(XX, RX) {
      return `#if defined(${XX}) && ${XX}DIRECTUV == 0\nvarying v${RX}UV: vec2f;\n#endif`
    }

    function ia(XX, RX, CX) {
      return `#if defined(${XX}) && ${XX}DIRECTUV == 0\nif (uniforms.v${RX}Infos.x==0.)\n{vertexOutputs.v${RX}UV= (uniforms.${CX}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${RX}UV= (uniforms.${CX}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
    }

    function La(XX, RX, CX) {
      return `#ifdef ${XX}\n#if ${XX}DIRECTUV == 1\n#define v${RX}UV vMainUV1\n#elif ${XX}DIRECTUV == 2\n#define v${RX}UV vMainUV2\n#else\nvarying v${RX}UV: vec2f;\n#endif\nvar ${CX}SamplerSampler: sampler;\nvar ${CX}Sampler: texture_2d<f32>;\n#endif`
    }
    const ca = {
        lights: 0,
        lightStride: 12,
        fogInfos: 96,
        fogColour: 100,
        outputHeight: 103,
        animTick: 104,
        timeMs: 105
      },
      da = 256,
      ha = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
      Pa = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
      Ga = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
      Na = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
      ea = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
      ba = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
      Qa = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
      Ta = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Pa}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${oa("OPACITY","Opacity")}\n${oa("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${Qa}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${Ga}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${ia("OPACITY","Opacity","opacity")}\n${ia("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${Na}\n#define CUSTOM_VERTEX_MAIN_END\n${ea}\n}\n`;
    const ua = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${La("OPACITY","Opacity","opacity")}\n${La("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${Qa}\n${ba}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((XX,RX)=>function(XX){const RX=`
    frame.lights[LITE_LIGHT$ {
        XX
      }
      _SLOT] `;return`
    #ifdef LIGHT$ {
      XX
    }\
    nvar diffuse$ {
      XX
    }: vec4f = $ {
      RX
    }.vLightDiffuse;\
    n #define CUSTOM_LIGHT$ {
      XX
    }
    _COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
      RX
    }.vLightData, diffuse$ {
      XX
    }.rgb, $ {
      RX
    }.vLightSpecular.rgb, diffuse$ {
      XX
    }.a, glossiness);\
    nshadow = 1.;\
    naggShadow += shadow;\
    nnumLights += 1.0;\
    ndiffuseBase += info.diffuse * shadow;\
    n #endif`}(RX))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, ja = /^([gimus]+)!/, Sa = new Set;

    function za(XX) {
      Sa.has(XX) || (Sa.add(XX), console.warn(`Lite: no place for plugin code at ${XX} in the standard shader: it is left out`))
    }

    function Wa(XX, RX) {
      let CX = XX;
      const fX = new Map;
      for (const [nX, AX] of RX) {
        var aX;
        fX.set(nX, `${null!==(aX=fX.get(nX))&&void 0!==aX?aX:""}${AX}\n`)
      }
      for (const [nX, AX] of fX) {
        if (!nX.startsWith("!")) {
          const XX = `#define ${nX}`;
          if (!CX.includes(XX)) {
            za(nX);
            continue
          }
          CX = CX.replace(XX, (() => `\n${AX}\n${XX}`));
          continue
        }
        let XX = nX.substring(1),
          RX = "g";
        if (XX.startsWith("!")) RX = "", XX = XX.substring(1);
        else {
          const CX = ja.exec(XX);
          CX && (RX = CX[1], XX = XX.substring(RX.length + 1))
        }
        const fX = new RegExp(XX, RX.includes("g") ? RX : `${RX}g`);
        let aX = fX.exec(CX);
        for (aX || za(nX); aX;) {
          const XX = aX,
            RX = AX.replace(/\$(\d+)/g, ((RX, CX) => Number(CX) < XX.length ? XX[Number(CX)] : ""));
          CX = CX.substring(0, XX.index) + RX + CX.substring(XX.index + XX[0].length), fX.lastIndex = XX.index + RX.length, aX = fX.exec(CX)
        }
      }
      return CX
    }
    const Za = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
      Ja = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
      pa = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

    function Ba(XX) {
      const RX = {
        attributes: [],
        varyings: [],
        uniforms: [],
        textures: [],
        samplers: new Set,
        body: ""
      };
      let CX = XX.replace(Za, ((XX, CX, fX, aX, nX, AX) => ("attribute" === CX ? RX.attributes.push({
        name: nX,
        type: AX
      }) : void 0 === CX ? RX.varyings.push({
        name: nX,
        type: AX,
        interpolation: Ma(AX, fX, aX)
      }) : RX.uniforms.push({
        name: nX,
        type: Va(AX)
      }), "")));
      return CX = CX.replace(Ja, ((XX, CX) => (RX.samplers.add(CX), ""))), CX = CX.replace(pa, ((XX, CX, fX) => (RX.textures.push({
        name: CX,
        type: fX
      }), ""))), RX.body = CX, RX
    }

    function Va(XX) {
      const RX = XX.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
        CX = new Map([
          ["f32", "float"],
          ["vec2f", "vec2"],
          ["vec3f", "vec3"],
          ["vec4f", "vec4"],
          ["mat4x4f", "mat4"]
        ]).get(RX);
      if (!CX) throw new Error(`Lite: unsupported uniform type ${XX}`);
      return CX
    }

    function Ma(XX, RX, CX) {
      return void 0 === RX && void 0 === CX ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(XX.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === RX ? "@interpolate(flat) " : `@interpolate(${null!==RX&&void 0!==RX?RX:"perspective"}, ${null!==CX&&void 0!==CX?CX:"center"}) `
    }

    function Ua(XX) {
      return ka({
        defines: XX.defines,
        vertex: Wa(Ta, XX.vertexCode),
        fragment: Wa(ua, XX.fragmentCode),
        members: [...aa, ...XX.defines.has("OPACITY") ? na : [], ...XX.defines.has("EMISSIVE") ? Aa : [], ...XX.pluginUniforms],
        structName: "StandardUniforms"
      })
    }

    function Fa(XX) {
      const RX = XX.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
      if (RX === XX) throw new Error("Lite: fragment main has no return");
      return RX
    }
    const xa = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Pa}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${Ga}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${Na}\n${ea}\n}\n`,
      ya = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${ba}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

    function ka(XX) {
      const RX = XX.defines,
        CX = Ba(DR(XX.vertex, RX)),
        fX = Ba(DR(XX.fragment, RX)),
        aX = new Map;
      for (const TX of [...CX.varyings, ...fX.varyings]) aX.has(TX.name) || aX.set(TX.name, TX);
      const nX = [...aX.values()].map(((XX, RX) => `\t@location(${RX}) ${XX.interpolation}${XX.name}: ${XX.type},`)),
        AX = [...XX.members];
      for (const TX of [...CX.uniforms, ...fX.uniforms]) AX.some((XX => XX.name === TX.name)) || AX.push(TX);
      const oX = fa(XX.structName, AX),
        iX = [],
        LX = [];
      let cX = 1;
      const dX = new Set;
      for (const TX of [...CX.textures, ...fX.textures]) {
        if (dX.has(TX.name)) continue;
        dX.add(TX.name);
        const XX = `${TX.name}Sampler`,
          RX = cX++,
          CX = cX++,
          fX = TX.type.startsWith("texture_2d_array") ? "2d-array" : TX.type.startsWith("texture_cube") ? "cube" : "2d";
        iX.push({
          name: TX.name,
          binding: RX,
          samplerBinding: CX,
          dimension: fX
        }), LX.push(`@group(2) @binding(${RX}) var ${TX.name}: ${TX.type};`), LX.push(`@group(2) @binding(${CX}) var ${XX}: sampler;`)
      }
      for (const TX of [...CX.samplers, ...fX.samplers])
        if (!dX.has(TX.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${TX} has no texture`);
      const hX = [qf, ha, oX.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${XX.structName};`, ...LX].join("\n"),
        PX = CX.attributes,
        GX = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...CX.attributes.map(((XX, RX) => `\t@location(${RX}) ${XX.name}: ${XX.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
        NX = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...nX, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
        eX = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...fX.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...nX, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", eR, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${NR}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
        bX = XX => {
          for (const RX of oX.stridedArrays) XX = XX.replace(new RegExp(`\\b${RX}\\s*\\[(.*?)\\]`, "g"), `${RX}[$1].el`);
          return XX
        };
      return {
        vertex: `${hX}\n${GX}\n${NX}\n${bX(CX.body)}`,
        fragment: `diagnostic(off, derivative_uniformity);\n${hX}\n${eX}\n${Fa((QX=bX(fX.body),QX.includes("fragmentInputs.position")?QX.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):QX))}`,
        attributes: PX,
        material: oX,
        textures: iX
      };
      var QX
    }
    const ma = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
      va = XX => ({
        name: XX,
        type: "vec3"
      }),
      Ka = XX => ({
        name: XX,
        type: "float"
      }),
      qa = fa("EarthSkyUniforms", [va("viewFrom"), Ka("exposureScale"), va("zenithOffset"), Ka("fogOn"), va("up"), Ka("ditherOn"), va("sun"), Ka("turbidity"), va("tint"), Ka("rayleigh"), va("sunDir"), Ka("mieStrength"), va("inScatterR"), Ka("mieFocus"), va("inScatterM"), Ka("sunE"), va("extinctionBeta"), Ka("sunsetMix"), Ka("mieScale"), Ka("mieBase"), Ka("mieSlope"), Ka("sunDiscE"), Ka("exposure")]),
      la = `${qf}\n${ha}\n${qa.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`,
      Ya = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${ma.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
      Da = `\n${eR}\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${Object.entries(KR).map((XX=>{let[RX,CX]=XX;return`const TONE_${RX}: f32 = ${CX};`})).join(" ")}\n\n// The rest of main's prelude, as it was, for sky pack overrides that use it; the default calls none of it\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_WHITE: f32 = 1000.0;\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\n// A sky shader pack can replace earthSkyRadiance (the scattering, over EarthSkyInput) or earthSkyColour (the tonemap) by\n// name. The prelude, EarthSkyInput and both signatures are main's, so a pack written against main compiles unchanged.\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\n// The default reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\t// cos(acos(x)) is x: the Rayleigh and Mie optical lengths share this denominator\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n\tlet zenithAngle = acos(cosZenith);\n\tlet opticalLength = 1.0 / (cosZenith + 0.15 * pow(93.885 - ((zenithAngle * 180.0) / PI), -1.253));\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = dot(input.view, sky.sunDir);\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\n// The contract for overrides: exposure is SkyMaterial's luminance (main passes sky.exposure), as Babylon's tonemap reads it.\n// The default tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with it.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${qR};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\nfn fogFactor(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = frame.vFogInfos.y;\n\tlet fogEnd = frame.vFogInfos.z;\n\tlet fogDensity = frame.vFogInfos.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\tlet toSky = input.worldPosition - sky.viewFrom;\n\tlet radiance = earthSkyRadiance(EarthSkyInput(normalize(toSky), normalize(toSky + sky.zenithOffset), sky.sun, sky.up, sky.turbidity, sky.rayleigh, sky.mieStrength, sky.mieFocus));\n\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(earthSkyColour(radiance, sky.exposure) * input.tint + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${NR}) { colour.a = 1.0; }\n\treturn colour;\n}\n`;
    var Ia = CX(38542);
    const wa = new Ia.tG,
      Ha = new Ia.tG,
      sa = new Ia.Quaternion,
      Oa = new Float64Array(3),
      ga = new class {
        constructor() {
          this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
        }
      },
      Ea = new Float64Array(16);

    function ta(XX, RX, CX) {
      const fX = CX.worldMatrix;
      var aX;
      XX.updateFloat3("viewFrom", fX[12], fX[13], fX[14]), XX.updateFloatsFrom("zenithOffset", RX.cameraOffset, 0, 3), XX.updateFloatsFrom("up", RX.up, 0, 3), RX.luminance > 0 && (XX.updateFloat("exposure", RX.luminance), XX.updateFloat("exposureScale", (aX = RX.luminance, Math.log2(2 / Math.pow(aX, 4))))), XX.updateFloat("turbidity", RX.turbidity), XX.updateFloat("rayleigh", RX.rayleigh), XX.updateFloat("mieStrength", RX.mieCoefficient), XX.updateFloat("mieFocus", RX.mieDirectionalG), XX.updateFloatsFrom("tint", RX.tint, 0, 3), XX.updateFloat("fogOn", RX.fog && CX.fogEnabled && 0 !== CX.fogMode ? 1 : 0), XX.updateFloat("ditherOn", RX.dithering ? 1 : 0);
      const nX = RX.sunPosition;
      if (wa.set(nX[0], nX[1], nX[2]), !RX.useSunPosition) {
        const XX = Math.PI * (RX.inclination - .5),
          CX = 2 * Math.PI * (RX.azimuth - .5);
        wa.set(RX.distance * Math.cos(CX) * Math.cos(XX), RX.distance * Math.sin(-XX), RX.distance * Math.sin(CX) * Math.cos(XX)), Ia.Quaternion.FromUnitVectorsToRef(Ia.tG.UpReadOnly, Ha.set(RX.up[0], RX.up[1], RX.up[2]), sa), wa.rotateByQuaternionToRef(sa, wa)
      }
      XX.updateVector3("sun", wa), Oa[0] = wa.x, Oa[1] = wa.y, Oa[2] = wa.z;
      const AX = vR(RX, Oa, ga);
      XX.updateFloatsFrom("sunDir", AX.sunDir, 0, 3), XX.updateFloat("sunE", AX.sunE), XX.updateFloatsFrom("inScatterR", AX.inScatterR, 0, 3), XX.updateFloatsFrom("inScatterM", AX.inScatterM, 0, 3), XX.updateFloatsFrom("extinctionBeta", AX.extinctionBeta, 0, 3), XX.updateFloat("sunsetMix", AX.sunsetMix), XX.updateFloat("sunDiscE", AX.sunDiscE), XX.updateFloat("mieScale", AX.mieScale), XX.updateFloat("mieBase", AX.mieBase), XX.updateFloat("mieSlope", AX.mieSlope)
    }

    function ra(XX, RX) {
      const CX = Ea;
      CX[0] = RX.far, CX[5] = RX.far, CX[10] = RX.far, CX[15] = 1;
      const fX = XX.infiniteDistance;
      for (let aX = 0; aX < 3; aX++) CX[12 + aX] = XX.position[aX] + (fX ? RX.worldMatrix[12 + aX] : 0);
      return Ea
    }
    class Xn {
      constructor() {
        this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
      }
      reset() {
        this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
      }
      bind(XX, RX, CX, fX, aX) {
        CX !== this.pipeline && (XX.setPipeline(CX), this.pipeline = CX), XX.setBindGroup(1, fX, [aX]);
        const nX = RX.material.bindGroup;
        nX !== this.materialGroup && (XX.setBindGroup(2, nX), this.materialGroup = nX);
        const AX = RX.program.packGroup;
        AX && AX !== this.packGroup && (XX.setBindGroup(gR.f, AX), this.packGroup = AX);
        const {
          vertexBuffers: oX,
          vertexOffsets: iX
        } = this;
        for (let LX = 0; LX < RX.vertexBuffers.length; LX++) oX[LX] === RX.vertexBuffers[LX] && iX[LX] === RX.vertexOffsets[LX] || (XX.setVertexBuffer(LX, RX.vertexBuffers[LX], RX.vertexOffsets[LX]), oX[LX] = RX.vertexBuffers[LX], iX[LX] = RX.vertexOffsets[LX]);
        RX.indexBuffer && RX.indexBuffer !== this.indexBuffer && (XX.setIndexBuffer(RX.indexBuffer, RX.indexFormat), this.indexBuffer = RX.indexBuffer)
      }
    }
    class Rn {
      constructor(XX, RX, CX, fX) {
        this.modelMeshes = XX, this.q_ = RX, this.maker = CX, this.warnOnce = fX, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (XX, RX) => {
          (RX < -1 || RX > 1) && this.warnOnce(`group:${RX}`, `rendering group ${RX} is not drawn`)
        }
      }
      clear() {
        this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
      }
      collect(XX) {
        this.collectGroup(XX, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(XX, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(XX, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.q_.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(Cn), this.transparentDraws.sort(fn)
      }
      collectGroup(XX, RX, CX, fX, aX) {
        const nX = this.modelMeshes.group(RX),
          AX = this.q_.group(RX),
          oX = 0 === RX ? null === AX || void 0 === AX ? void 0 : AX.opaque : void 0;
        this.collectList(XX, null === nX || void 0 === nX ? void 0 : nX.opaque, oX || null === AX || void 0 === AX ? void 0 : AX.opaque, RX, !1, CX, aX), oX && (this.q_.drawn += this.maker.bundleDraws(XX, oX, RX)), this.collectList(XX, null === nX || void 0 === nX ? void 0 : nX.alphaTest, void 0, RX, !1, CX, aX), this.collectList(XX, null === nX || void 0 === nX ? void 0 : nX.transparent, null === AX || void 0 === AX ? void 0 : AX.transparent, RX, !0, fX, aX)
      }
      collectList(XX, RX, CX, fX, aX, nX, AX) {
        var oX;
        const iX = nX.length;
        RX && this.maker.pushDraws(XX, RX.units, RX.units.length, fX, aX, nX, RX.rows), CX && (this.q_.drawn += this.maker.pushDraws(XX, CX, CX.length, fX, aX, nX));
        const LX = aX ? null === (oX = this.modelMeshes.group(fX)) || void 0 === oX ? void 0 : oX.text : void 0;
        LX && this.maker.pushDraws(XX, LX.units, LX.units.length, fX, !0, nX, LX.rows), AX && an(nX, iX)
      }
    }

    function Cn(XX, RX) {
      return XX.program.id - RX.program.id || XX.material.owner.uniqueId - RX.material.owner.uniqueId
    }

    function fn(XX, RX) {
      return XX.material.owner.uniqueId - RX.material.owner.uniqueId
    }

    function an(XX, RX) {
      for (let CX = RX + 1; CX < XX.length; CX++) {
        const fX = XX[CX];
        let aX = CX - 1;
        for (; aX >= RX && fn(XX[aX], fX) > 0; aX--) XX[aX + 1] = XX[aX];
        XX[aX + 1] = fX
      }
    }
    const nn = {};

    function An(XX) {
      return XX.hasThinInstances ? "thin" : XX.HaX || XX._userInstancedBuffersStorage ? "instanced" : "none"
    }

    function Ln(XX, RX, CX) {
      return XX ? (CX._needUVs = !0, XX.optimizeUVAllocation && (0, pX.w)(XX.matrix) ? (CX[`${RX}DIRECTUV`] = XX.uvSet + 1, CX[`MAINUV${XX.uvSet+1}`] = !0) : CX[`${RX}DIRECTUV`] = 0, !0) : (CX[`${RX}DIRECTUV`] = 0, !1)
    }

    function cn(XX) {
      const RX = new Map;
      for (const CX in XX) {
        if (95 === CX.charCodeAt(0)) continue;
        const fX = XX[CX],
          aX = typeof fX;
        "number" === aX || "string" === aX ? RX.set(CX, String(fX)) : fX && "function" !== aX && RX.set(CX, !0)
      }
      return RX
    }

    function dn(XX) {
      const RX = {
        markAllAsDirty: () => {}
      };
      for (const {
          defines: CX
        }
        of XX.features)
        for (const XX in CX) RX[XX] = CX[XX];
      return RX
    }

    function hn(XX) {
      const RX = XX.parts.geometry;
      return null !== RX && void 0 !== RX && RX.live ? RX : null
    }

    function Pn(XX) {
      var RX;
      return null !== (RX = hn(XX)) && void 0 !== RX ? RX : nn
    }
    class Gn {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
        this.resources = XX, this.warnOnce = RX, this.programWithModel = CX, this.packFailed = fX, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
      }
      programFor(XX, RX, CX, fX, aX) {
        const nX = RX.owner;
        let AX = this.drawStates.get(RX);
        if (!AX) {
          const XX = RX.parts.materials[RX.range];
          if (!XX) return this.warnOnce("model", `${CX.name} on ${nX.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
          AX = {
            defines: dn(XX),
            model: XX,
            modelVersion: -1,
            definesKey: "",
            program: null,
            instancing: aX,
            groupId: fX,
            geometry: null,
            instanceLayout: null,
            definesBits: 0,
            packVariant: 0
          }, this.drawStates.set(RX, AX)
        }
        if (this.programCurrent(AX, RX, aX, fX)) return AX.program;
        const {
          model: oX
        } = AX, iX = Pn(RX), LX = this.instanceLayout(nX, aX), cX = this.definesBits(nX);
        if (!this.prepareModelDefines(XX, nX, oX, AX.defines, fX, aX)) return null;
        AX.instancing = aX, AX.groupId = fX, AX.modelVersion = oX.version, AX.geometry = iX, AX.instanceLayout = LX, AX.definesBits = cX;
        const dX = function(XX) {
          let RX = "";
          for (const [CX, fX] of XX) RX += !0 === fX ? `${CX};` : `${CX}=${fX};`;
          return RX
        }(cn(AX.defines));
        return dX === AX.definesKey && AX.packVariant === this.modelPackVariant && AX.program && !this.packFailed(AX.program) || (AX.definesKey = dX, AX.packVariant = this.modelPackVariant, AX.program = this.programWithModel(oX, AX.defines, dX)), AX.program
      }
      programCurrent(XX, RX, CX, fX) {
        return null !== XX.program && !this.packFailed(XX.program) && XX.instancing === CX && XX.groupId === fX && this.definesHold(XX, RX, CX)
      }
      definesHold(XX, RX, CX) {
        return XX.modelVersion === XX.model.version && XX.geometry === Pn(RX) && XX.instanceLayout === this.instanceLayout(RX.owner, CX) && XX.definesBits === this.definesBits(RX.owner) && XX.packVariant === this.modelPackVariant
      }
      modelPackKind(XX) {
        var RX;
        return 0 === this.modelPackVariant ? null : null !== (RX = (0, ZX.A)(XX, WX.g.name)) && void 0 !== RX && RX.active ? "placed" : XX.item ? "item" : XX.lifeform ? "lifeform" : XX.box ? "box" : null
      }
      instanceLayout(XX, RX) {
        var CX, fX, aX;
        return "thin" === RX ? null !== (aX = this.resources.e_.get(XX)) && void 0 !== aX ? aX : null : "instanced" === RX && null !== (CX = null === (fX = XX._userInstancedBuffersStorage) || void 0 === fX ? void 0 : fX.interleavedKinds) && void 0 !== CX ? CX : null
      }
      definesBits(XX) {
        const RX = this.view;
        return (XX.visibility < 1 ? 1 : 0) | (XX.hasVertexAlpha ? 2 : 0) | (XX.applyFog ? 4 : 0) | (XX.useVertexColors ? 8 : 0) | (XX.nonUniformScaling ? 16 : 0) | (RX.fogEnabled && 0 !== RX.fogMode ? 32 : 0) | (RX.lightsEnabled ? 64 : 0) | RX.lightCount << 7
      }
      prepareLightDefines(XX, RX, CX) {
        let fX = 0;
        if (this.view.lightsEnabled && !RX) {
          const RX = Math.min(CX, 4);
          for (; fX < this.view.lightCount && (XX[`LIGHT${fX}`] = !0, XX[`LITE_LIGHT${fX}_SLOT`] = fX, fX++, XX._needNormals = !0, fX !== RX););
        }
        for (let aX = fX; aX < 4; aX++) XX[`LIGHT${aX}`] = !1, XX[`LITE_LIGHT${aX}_SLOT`] = void 0
      }
      prepareModelDefines(XX, RX, CX, fX, aX, nX) {
        const {
          features: AX
        } = CX;
        fX._needNormals = !1, fX._needUVs = !1;
        const oX = this.view;
        this.prepareLightDefines(fX, CX.disableLighting, CX.maxSimultaneousLights), fX.MAINUV1 = !1, fX.MAINUV2 = !1;
        const iX = CX.diffuseTexture;
        iX ? (fX._needUVs = !0, fX.DIFFUSE = !0, iX.optimizeUVAllocation && (0, pX.w)(iX.matrix) ? (fX.DIFFUSEDIRECTUV = iX.uvSet + 1, fX[`MAINUV${iX.uvSet+1}`] = !0) : fX.DIFFUSEDIRECTUV = 0, iX.uvSet > 1 && this.warnOnce(`uvset:${CX.name}`, `${CX.name} samples UV set ${iX.uvSet+1}, which is not supported`)) : (fX.DIFFUSE = !1, fX.DIFFUSEDIRECTUV = 0);
        const LX = CX.opacityTexture,
          cX = CX.emissiveTexture;
        fX.OPACITY = Ln(LX, "OPACITY", fX), fX.OPACITYRGB = null !== LX && LX.getAlphaFromRGB, fX.EMISSIVE = Ln(cX, "EMISSIVE", fX), (LX && LX.uvSet > 1 || cX && cX.uvSet > 1) && this.warnOnce(`uvset:${CX.name}`, `${CX.name} samples a UV set past 2, which is not supported`);
        const dX = CX.reflectionTexture,
          hX = null !== dX;
        if (hX) {
          if (!this.resources.boundTexture(dX)) return !1;
          fX._needNormals = !0
        }
        fX.REFLECTION = hX, fX.REFLECTIONMAP_3D = hX, fX.REFLECTIONMAP_SKYBOX = hX, fX.REFLECTIONMAP_OPPOSITEZ = hX && (XX.useRightHandedSystem ? !dX.invertZ : dX.invertZ), fX.ROUGHNESS = hX && CX.roughness > 0, fX.REFLECTIONOVERALPHA = hX && CX.useReflectionOverAlpha, fX.LITE_REFLECTION_LUMINANCE = hX && "cube" === dX.source.kind && dX.source.luminance, (RX.skeleton || RX.morphTargetManager) && this.warnOnce(`skin:${RX.name}`, `${RX.name} has bones or morph targets, which are not supported`), fX.FOG = CX.fogEnabled && RX.applyFog && oX.fogEnabled && 0 !== oX.fogMode, fX.NONUNIFORMSCALING = RX.nonUniformScaling;
        const {
          visibility: PX,
          hasVertexAlpha: GX
        } = RX;
        fX.ALPHATEST = (0, ZX.X)(CX, PX, GX), fX.ALPHAFROMDIFFUSE = (0, ZX.kb)(CX), fX.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== CX.transparencyMode, fX.ALPHABLEND = null === CX.transparencyMode || (0, ZX.U)(CX, PX, GX), fX.PREMULTIPLYALPHA = 7 === CX.alphaMode || 8 === CX.alphaMode, fX.EMISSIVEASILLUMINATION = CX.useEmissiveAsIllumination, fX.LINKEMISSIVEWITHDIFFUSE = CX.linkEmissiveWithDiffuse, fX.TWOSIDEDLIGHTING = !CX.backFaceCulling && CX.twoSidedLighting, fX.INSTANCES = "none" !== nX, fX.THIN_INSTANCES = "thin" === nX, fX.LITE_FRONT_LAYER = aX >= 1;
        for (const {
            feature: zX,
            state: WX,
            active: ZX
          }
          of AX) {
          var NX, eX;
          if (ZX) null === (NX = (eX = (0, FR.h)(zX)).prepareDefinesBeforeAttributes) || void 0 === NX || NX.call(eX, WX, fX, XX, RX)
        }
        this.modelPackKind(CX) && (fX._needNormals = !0), fX.NORMAL = fX._needNormals && RX.isVerticesDataPresent("normal"), fX.UV1 = fX._needUVs && RX.isVerticesDataPresent("uv"), fX.UV2 = fX._needUVs && RX.isVerticesDataPresent("uv2");
        const bX = RX.useVertexColors && RX.isVerticesDataPresent("color");
        fX.VERTEXCOLOR = bX, fX.VERTEXALPHA = RX.hasVertexAlpha && bX, fX.INSTANCESCOLOR = "none" !== nX && RX.isVerticesDataPresent("instanceColor");
        for (const {
            feature: zX,
            state: WX,
            active: ZX
          }
          of AX) {
          var QX, TX;
          if (ZX) null === (QX = (TX = (0, FR.h)(zX)).prepareDefines) || void 0 === QX || QX.call(TX, WX, fX, XX, RX, CX)
        }
        const uX = XX.gG();
        for (const {
            feature: zX,
            state: WX,
            active: ZX
          }
          of AX) {
          var jX, SX;
          if (ZX && !1 === (null === (jX = (SX = (0, FR.h)(zX)).isReadyForSubMesh) || void 0 === jX ? void 0 : jX.call(SX, WX, fX, XX, uX))) return !1
        }
        return !0
      }
    }

    function Nn(XX, RX, CX) {
      return XX.codeVersion !== RX.version && function(XX, RX) {
        const CX = [],
          fX = [];
        for (const {
            feature: hX,
            state: PX,
            active: GX
          }
          of RX.features) {
          var aX, nX, AX, oX;
          if (GX) en(null === (aX = (nX = (0, FR.h)(hX)).getCustomCode) || void 0 === aX ? void 0 : aX.call(nX, PX, "vertex", SX.b.WGSL), CX), en(null === (AX = (oX = (0, FR.h)(hX)).getCustomCode) || void 0 === AX ? void 0 : AX.call(oX, PX, "fragment", SX.b.WGSL), fX)
        }
        const iX = [];
        for (const {
            feature: hX,
            state: PX
          }
          of RX.features) {
          var LX, cX;
          const XX = null === (LX = (cX = (0, FR.h)(hX)).getUniforms) || void 0 === LX ? void 0 : LX.call(cX, PX, SX.b.WGSL);
          for (const RX of null !== (dX = null === XX || void 0 === XX ? void 0 : XX.ubo) && void 0 !== dX ? dX : []) {
            var dX;
            RX.size && RX.type && iX.push({
              name: RX.name,
              type: RX.type,
              arraySize: RX.arraySize
            })
          }
        }
        XX.vertexCode = CX, XX.fragmentCode = fX, XX.pluginUniforms = iX, XX.codeKey = JSON.stringify([CX, fX, iX]), XX.codeVersion = RX.version
      }(XX, RX), `${CX}#${XX.codeKey}`
    }

    function en(XX, RX) {
      if (XX)
        for (const CX in XX) XX[CX] && RX.push([CX, XX[CX]])
    }
    const bn = new Map([
      [512, "never"],
      [513, "greater"],
      [514, "equal"],
      [515, "greater-equal"],
      [516, "less"],
      [517, "not-equal"],
      [518, "less-equal"],
      [519, "always"]
    ]);
    class Qn {
      constructor(XX) {
        this.warnOnce = XX, this.states = new Map
      }
      renderState(XX, RX, CX, fX) {
        var aX;
        let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
          AX = null !== (aX = XX.sideOrientation) && void 0 !== aX ? aX : RX.sideOrientation;
        RX._getWorldMatrixDeterminant() < 0 && (AX = 0 === AX ? 1 : 0);
        const oX = "triangle-list" === nX,
          iX = CX ? XX.alphaMode : 0,
          LX = (!CX || (0 === iX || XX.forceDepthWrite)) && !XX.disableDepthWrite,
          cX = oX && XX.backFaceCulling ? XX.cullBackFaces ? "back" : "front" : "none",
          dX = oX && 0 !== AX ? "ccw" : "cw",
          hX = XX.depthFunction,
          PX = oX ? XX.zOffset : 0,
          GX = oX ? XX.zOffsetUnits : 0,
          NX = !XX.disableColorWrite;
        return fX && fX.alphaMode === iX && fX.depthWrite === LX && fX.depthFunction === hX && fX.cullMode === cX && fX.frontFace === dX && fX.zOffset === PX && fX.zOffsetUnits === GX && fX.colourWrite === NX && fX.topology === nX ? fX : this.stateFor(iX, LX, hX, cX, dX, PX, GX, NX, nX)
      }
      stateFor(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
        const LX = `${XX}|${RX}|${CX}|${fX}|${aX}|${nX}|${AX}|${oX}|${iX}`;
        let cX = this.states.get(LX);
        if (!cX) {
          var dX;
          const hX = XX ? nR(XX) : null;
          XX && !hX && this.warnOnce(`alpha:${XX}`, `alpha mode ${XX} is not supported`), cX = {
            key: LX,
            alphaMode: XX,
            depthFunction: CX,
            zOffset: nX,
            zOffsetUnits: AX,
            topology: iX,
            blend: hX,
            depthWrite: RX,
            depthCompare: CX && null !== (dX = bn.get(CX)) && void 0 !== dX ? dX : null,
            cullMode: fX,
            frontFace: aX,
            depthBias: -AX,
            depthBiasSlopeScale: -nX,
            colourWrite: oX
          }, this.states.set(LX, cX)
        }
        return cX
      }
    }
    var Tn = CX(38815);

    function un(XX) {
      if (!XX.frozen) return -1;
      let RX = XX.version;
      for (const {
          feature: CX,
          state: fX,
          active: aX
        }
        of XX.features) {
        if (!aX || !CX.bind) continue;
        const XX = (0, FR.h)(CX).uniformsVersion;
        if (!XX) return -1;
        RX += XX(fX)
      }
      return RX
    }
    class jn {
      constructor(XX, RX, CX) {
        this.slots = XX, this.data = RX, this.textures = CX, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
      }
      updateFloat(XX, RX) {
        this.write4(XX, RX, 0, 0, 0, 1)
      }
      updateFloat2(XX, RX, CX) {
        this.write4(XX, RX, CX, 0, 0, 2)
      }
      updateFloat3(XX, RX, CX, fX) {
        this.write4(XX, RX, CX, fX, 0, 3)
      }
      updateFloat4(XX, RX, CX, fX, aX) {
        this.write4(XX, RX, CX, fX, aX, 4)
      }
      updateVector3(XX, RX) {
        this.write4(XX, RX.x, RX.y, RX.z, 0, 3)
      }
      updateVector4(XX, RX) {
        this.write4(XX, RX.x, RX.y, RX.z, RX.w, 4)
      }
      updateColor3(XX, RX) {
        this.write4(XX, RX.r, RX.g, RX.b, 0, 3)
      }
      updateColor4(XX, RX, CX) {
        this.write4(XX, RX.r, RX.g, RX.b, CX, 4)
      }
      updateFloatsFrom(XX, RX, CX, fX) {
        const aX = this.slots.get(XX);
        if (!aX) return;
        const nX = this.data,
          AX = aX.offset;
        for (let oX = 0; oX < fX; oX++) nX[AX + oX] = RX[CX + oX]
      }
      updateFloat3TimesFloats(XX, RX, CX, fX) {
        const aX = this.slots.get(XX);
        if (!aX) return;
        const nX = this.data,
          AX = aX.offset;
        nX[AX] = RX[CX] * fX[0], nX[AX + 1] = RX[CX + 1] * fX[1], nX[AX + 2] = RX[CX + 2] * fX[2]
      }
      I9(XX, RX) {
        const CX = this.slots.get(XX);
        CX && this.data.set(RX.m, CX.offset)
      }
      updateMatrixFloats(XX, RX) {
        const CX = this.slots.get(XX);
        CX && this.data.set(RX, CX.offset)
      }
      updateFloatArray(XX, RX) {
        const CX = this.slots.get(XX);
        if (!CX) return;
        if (!CX.arraySize || CX.stride === CX.floats) return void this.data.set(RX, CX.offset);
        const fX = Math.min(RX.length, CX.floats * CX.arraySize);
        for (let aX = 0; aX < fX; aX++) this.data[CX.offset + Math.floor(aX / CX.floats) * CX.stride + aX % CX.floats] = RX[aX]
      }
      updateArray(XX, RX) {
        this.updateFloatArray(XX, RX)
      }
      setTexture(XX, RX) {
        this.textures.set(XX, RX), this.expected.delete(XX)
      }
      expectTexture(XX) {
        this.textures.set(XX, null), this.expected.add(XX)
      }
      write4(XX, RX, CX, fX, aX, nX) {
        const AX = this.slots.get(XX);
        if (!AX) return;
        const oX = this.data,
          iX = AX.offset;
        oX[iX] = RX, nX > 1 && (oX[iX + 1] = CX), nX > 2 && (oX[iX + 2] = fX), nX > 3 && (oX[iX + 3] = aX)
      }
    }

    function Sn(XX, RX) {
      const CX = ca,
        fX = Tn.h,
        aX = XX.lights,
        nX = Math.min(XX.lightCount, 8);
      for (let AX = 0; AX < nX; AX++) {
        const XX = CX.lights + AX * CX.lightStride,
          nX = AX * Tn.b;
        RX[XX] = aX[nX + fX.vector], RX[XX + 1] = aX[nX + fX.vector + 1], RX[XX + 2] = aX[nX + fX.vector + 2], RX[XX + 3] = aX[nX + fX.kind] === Tn.e.directional ? 1 : 0, RX[XX + 4] = aX[nX + fX.diffuse], RX[XX + 5] = aX[nX + fX.diffuse + 1], RX[XX + 6] = aX[nX + fX.diffuse + 2], RX[XX + 7] = aX[nX + fX.range], RX[XX + 8] = aX[nX + fX.specular], RX[XX + 9] = aX[nX + fX.specular + 1], RX[XX + 10] = aX[nX + fX.specular + 2], RX[XX + 11] = aX[nX + fX.range]
      }
      RX[CX.fogInfos] = XX.fogMode, RX[CX.fogInfos + 1] = XX.fogStart, RX[CX.fogInfos + 2] = XX.fogEnd, RX[CX.fogInfos + 3] = XX.fogDensity, RX[CX.fogColour] = XX.fogColour[0], RX[CX.fogColour + 1] = XX.fogColour[1], RX[CX.fogColour + 2] = XX.fogColour[2], RX[CX.outputHeight] = XX.renderHeight, RX[CX.animTick] = XX.animTick, RX[CX.timeMs] = XX.timeMs
    }
    class zn {
      constructor(XX) {
        this.instancesOf = XX
      }
      refreshModelUniforms(XX, RX, CX, fX) {
        const aX = un(CX);
        if (aX >= 0 && aX === RX.heldVersion && RX.textures.get("diffuseSampler") === CX.diffuseTexture && RX.textures.get("reflectionCubeSampler") === CX.reflectionTexture && RX.textures.get("opacitySampler") === CX.opacityTexture && RX.textures.get("emissiveSampler") === CX.emissiveTexture) return !0;
        if (aX < 0)
          for (const nX of this.instancesOf(CX)) nX.heldVersion = -1;
        return this.writeModelUniforms(XX, RX, CX, fX), RX.heldVersion = aX, !1
      }
      writeModelUniforms(XX, RX, CX, fX) {
        const {
          ubo: aX
        } = RX, nX = CX.diffuseTexture, AX = CX.diffuseColor;
        aX.updateFloat4("vDiffuseColor", AX[0], AX[1], AX[2], CX.alpha), nX && (aX.updateFloat2("vDiffuseInfos", nX.uvSet, nX.level), aX.updateMatrixFloats("diffuseMatrix", nX.matrix)), aX.updateFloat("alphaCutOff", CX.alphaCutOff), aX.updateFloatsFrom("vEmissiveColor", CX.emissiveColor, 0, 3), aX.updateFloat3TimesFloats("vAmbientColor", fX.ambientColour, 0, CX.ambientColor);
        const oX = CX.specularColor;
        aX.updateFloat4("vSpecularColor", oX[0], oX[1], oX[2], CX.specularPower), aX.setTexture("diffuseSampler", nX);
        const iX = CX.opacityTexture;
        iX && (aX.updateFloat2("vOpacityInfos", iX.uvSet, iX.level), aX.updateMatrixFloats("opacityMatrix", iX.matrix)), aX.setTexture("opacitySampler", iX);
        const LX = CX.emissiveTexture;
        LX && (aX.updateFloat2("vEmissiveInfos", LX.uvSet, LX.level), aX.updateMatrixFloats("emissiveMatrix", LX.matrix)), aX.setTexture("emissiveSampler", LX);
        const cX = CX.reflectionTexture;
        cX && aX.updateMatrixFloats("reflectionMatrix", cX.matrix), aX.updateFloat2("vReflectionInfos", cX ? cX.level * XX.iblIntensity : 0, CX.roughness), aX.setTexture("reflectionCubeSampler", cX);
        const dX = XX.gG();
        for (const {
            feature: GX,
            state: NX,
            active: eX
          }
          of CX.features) {
          var hX, PX;
          if (eX) null === (hX = (PX = (0, FR.h)(GX)).bind) || void 0 === hX || hX.call(PX, NX, aX, XX, dX)
        }
      }
    }

    function Wn(XX) {
      const RX = XX.replace(/\s+/g, "");
      return /u32|^vec\du$/.test(RX) ? "u32" : /i32|^vec\di$/.test(RX) ? "i32" : "f32"
    }

    function Zn(XX, RX) {
      const CX = XX.getSize(),
        fX = Wn(RX),
        aX = XX => 4 === CX ? `${XX}x4` : 2 === CX ? `${XX}x2` : null;
      if ("f32" === fX) {
        if (5126 === XX.type) return 1 === CX ? "float32" : CX >= 2 && CX <= 4 ? `float32x${CX}` : null;
        if (!XX.normalized) return null;
        switch (XX.type) {
          case 5121:
            return aX("unorm8");
          case 5120:
            return aX("snorm8");
          case 5123:
            return aX("unorm16");
          case 5122:
            return aX("snorm16")
        }
        return null
      }
      const nX = "u32" === fX ? "uint" : "sint";
      switch (XX.type) {
        case 5125:
        case 5124:
          return 1 === CX ? `${nX}32` : CX <= 4 ? `${nX}32x${CX}` : null;
        case 5121:
        case 5120:
          return aX(`${nX}8`);
        case 5123:
        case 5122:
          return aX(`${nX}16`)
      }
      return null
    }

    function Jn(XX) {
      var RX;
      const CX = /(8|16|32)(?:x(\d))?$/.exec(XX);
      return CX ? Number(CX[1]) / 8 * Number(null !== (RX = CX[2]) && void 0 !== RX ? RX : 1) : 4
    }
    class pn {
      constructor(XX, RX, CX) {
        this.resources = XX, this.limits = RX, this.warnOnce = CX, this.layouts = new Map
      }
      resolveInputs(XX, RX, CX, fX) {
        const aX = [],
          nX = CX.program.attributes,
          AX = [];
        for (let cX = 0; cX < nX.length; cX++) {
          const CX = nX[cX],
            oX = CX.optional ? null : this.resources.vertexInput(XX, CX.name, fX);
          if (!oX) {
            const XX = Wn(CX.type),
              RX = "u32" === XX ? "uint32x4" : "i32" === XX ? "sint32x4" : "float32x4";
            AX.push(null);
            const fX = aX.find((XX => null === XX.data));
            fX ? fX.attributes.push({
              shaderLocation: cX,
              offset: 0,
              format: RX
            }) : aX.push({
              data: null,
              base: 0,
              stride: 0,
              step: "vertex",
              attributes: [{
                shaderLocation: cX,
                offset: 0,
                format: RX
              }]
            });
            continue
          }
          const iX = oX.getBuffer();
          AX.push(oX);
          const LX = Zn(oX, CX.type);
          if (!LX) return this.warnOnce(`format:${RX}:${CX.name}`, `${RX}'s ${CX.name} (type ${oX.type}, size ${oX.getSize()}) has no WebGPU vertex format`), null;
          const dX = oX.getIsInstanced() ? "instance" : "vertex",
            hX = oX.byteStride,
            PX = Jn(LX),
            GX = aX.find((XX => XX.data === iX && XX.stride === hX && XX.step === dX && oX.byteOffset >= XX.base && oX.byteOffset - XX.base + PX <= hX));
          GX ? GX.attributes.push({
            shaderLocation: cX,
            offset: oX.byteOffset - GX.base,
            format: LX
          }) : aX.push({
            data: iX,
            base: oX.byteOffset,
            stride: hX,
            step: dX,
            attributes: [{
              shaderLocation: cX,
              offset: 0,
              format: LX
            }]
          })
        }
        if (aX.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${RX}`, `${RX} needs ${aX.length} vertex buffers`), null;
        let oX = "";
        for (const cX of aX) {
          oX += `${cX.stride}${"instance"===cX.step?"i":"v"}`;
          for (const XX of cX.attributes) oX += `,${XX.shaderLocation}:${XX.offset}:${XX.format}`;
          oX += ";"
        }
        let iX = this.layouts.get(oX);
        iX || (iX = {
          key: oX,
          buffers: aX.map((XX => ({
            arrayStride: XX.stride,
            stepMode: XX.step,
            attributes: XX.attributes
          }))),
          instanceEnds: aX.map((XX => {
            let RX = -1;
            if ("instance" === XX.step)
              for (const CX of XX.attributes) RX = Math.max(RX, CX.offset + Jn(CX.format));
            return RX
          }))
        }, this.layouts.set(oX, iX));
        const LX = aX.map((XX => XX.base));
        return {
          program: CX,
          sources: AX,
          layout: iX,
          slotData: aX.map((XX => XX.data)),
          E_: LX,
          buffers: [],
          offsets: LX,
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

    function Bn(XX, RX, CX, fX) {
      const aX = RX.program.program.attributes;
      for (let nX = 0; nX < aX.length; nX++) {
        if ((aX[nX].optional ? null : CX.vertexInput(XX, aX[nX].name, fX)) !== RX.sources[nX]) return !1
      }
      return !0
    }
    const Vn = 64;
    class Mn {
      constructor(XX, RX, CX, fX) {
        this.device = XX, this.layout = RX, this.frameBuffer = CX, this.label = fX, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
      }
      ensure(XX) {
        if (XX * Vn <= this.data.length) return !1;
        let RX = 2 * this.data.length;
        for (; XX * Vn > RX;) RX *= 2;
        const CX = new Float32Array(RX);
        return CX.set(this.data), this.data = CX, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
      }
      write(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aX = this.data,
          nX = XX * Vn;
        let AX = aX[nX + 16] !== CX;
        for (let oX = 0; oX < 16 && !AX; oX++) AX = aX[nX + oX] !== RX[fX + oX];
        if (AX) {
          for (let XX = 0; XX < 16; XX++) aX[nX + XX] = RX[fX + XX];
          aX[nX + 16] = CX
        }
        return AX
      }
      upload(XX, RX) {
        this.device.queue.writeBuffer(this.buffer, XX * da, this.data, XX * Vn, (RX - XX) * Vn)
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

    function Un(XX) {
      return XX.gpu[pX.d.lite] ??= XX.materials.map(((RX, CX) => ({
        parts: XX,
        range: CX,
        owner: XX.owner
      })))
    }

    function Fn(XX) {
      var RX, CX, fX;
      return null !== (RX = null !== (CX = null === (fX = XX.parts.materials[XX.range]) || void 0 === fX ? void 0 : fX.mirror) && void 0 !== CX ? CX : XX.owner.material) && void 0 !== RX ? RX : null
    }
    const xn = ["opaque", "alphaTest", "transparent", "text"];

    function yn(XX) {
      for (const RX of xn) XX[RX].units.length = 0, XX[RX].rows.length = 0
    }
    class kn {
      constructor() {
        this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, UR.b)("Lite: ")
      }
      attach(XX, RX) {
        this.model = XX, this.mirror = RX
      }
      get worlds() {
        return this.model.nodes.Od
      }
      get visibility() {
        return this.model.meshes.visibility
      }
      group(XX) {
        return this.groups.get(XX)
      }
      forEachGroup(XX) {
        this.groups.forEach(XX)
      }
      forEachSelected(XX) {
        for (const [RX, CX] of this.groups)
          for (const fX of xn)
            for (const aX of CX[fX].units) XX(aX.owner, "text" === fX ? "transparent" : fX, RX)
      }
      select(XX, RX) {
        this.frame++, this.selectedCount = 0, this.groups.forEach(yn);
        const {
          model: CX,
          mirror: fX
        } = this;
        if (!CX || !fX || !XX) return;
        this.rows.length < CX.nodes.dh && (this.rows = new Int32Array(CX.nodes.dh));
        const aX = this.rows,
          nX = CX.meshes;
        for (let oX = 0; oX < nX.looseCount; oX++) {
          const XX = nX.loose[oX],
            CX = fX.nodes[XX];
          CX && !CX.isBlocked && CX.isEnabled() && !CX.qd.hasAZeroComponent && nX.selects(XX, RX.frustum) && (this.activate(CX, XX), this.selectedCount++)
        }
        const AX = nX.selectTextPlanes(RX.frustum, aX);
        for (let oX = 0; oX < AX; oX++) {
          const RX = aX[oX],
            nX = fX.nodes[RX],
            AX = CX.meshes.parts[RX];
          if (!nX.isVisible || !(nX.visibility > 0) || 0 === (nX.layerMask & XX.layerMask) || !AX) continue;
          const iX = this.groupOf(CX.meshes.layer[RX]).text;
          for (const XX of Un(AX)) iX.units.push(XX), iX.rows.push(RX);
          this.selectedCount++
        }
      }
      instanceBatch(XX) {
        const RX = this.batchOf(XX);
        return RX.dispatched || (RX.dispatched = RX.renderSelf = !0, RX.row = this.rowOf(XX)), RX
      }
      rowOf(XX) {
        return XX.row
      }
      activate(XX, RX) {
        if (!XX.Ix) {
          const CX = XX;
          if (CX.HaX) {
            const XX = this.batchOf(CX);
            XX.dispatched = !0, XX.renderSelf = !0, XX.row = RX
          }
          return void this.dispatch(CX, RX, RX)
        }
        const CX = XX,
          fX = CX.saX;
        if (fX._getWorldMatrixDeterminant() >= 0 !== CX._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${fX.name}`, `A mirrored InstancedMesh of ${fX.name} is not drawn yet`);
        const aX = this.batchOf(fX);
        aX.instances.push(CX), aX.rows.push(RX), aX.dispatched || (aX.dispatched = !0, this.dispatch(fX, RX, this.rowOf(fX)))
      }
      batchOf(XX) {
        let RX = this.batches.get(XX);
        return RX || (RX = {
          frame: 0,
          dispatched: !1,
          renderSelf: !1,
          row: -1,
          instances: [],
          rows: []
        }, this.batches.set(XX, RX)), RX.frame !== this.frame && (RX.frame = this.frame, RX.dispatched = !1, RX.renderSelf = !1, RX.instances.length = 0, RX.rows.length = 0), RX
      }
      dispatch(XX, RX, CX) {
        const {
          layer: fX,
          parts: aX
        } = this.model.meshes;
        if (!aX[RX]) return;
        const nX = this.groupOf(fX[RX]),
          AX = XX;
        for (const oX of Un(aX[RX])) {
          const XX = Fn(oX);
          if (!XX) continue;
          const RX = XX.needAlphaBlendingForMesh(AX) ? nX.transparent : XX.needAlphaTestingForMesh(AX) ? nX.alphaTest : nX.opaque;
          RX.units.push(oX), RX.rows.push(CX)
        }
      }
      groupOf(XX) {
        let RX = this.groups.get(XX);
        return RX || (RX = {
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
        }, this.groups.set(XX, RX)), RX
      }
    }

    function mn(XX) {
      XX.opaque.length = 0, XX.transparent.length = 0
    }
    class vn {
      constructor() {
        this.ii = new Map, this.enabled = [], this.groups = new Map, this.Td = [], this.warned = new Set, this.selected = 0, this.drawn = 0
      }
      add(XX) {
        if (this.ii.has(XX)) return;
        const RX = {
          mesh: XX,
          observer: XX.onEffectiveEnabledStateChangedObservable.add((XX => {
            this.OW(RX, XX)
          })),
          index: -1,
          steady: null
        };
        this.ii.set(XX, RX), this.OW(RX, XX.isEnabled())
      }
      remove(XX) {
        const RX = this.ii.get(XX);
        RX && (RX.observer.remove(!0), this.OW(RX, !1), this.ii.delete(XX))
      }
      dropSteady() {
        for (const XX of this.ii.values()) XX.steady = null
      }
      base(XX) {
        return this.ii.get(XX)
      }
      drawStats() {
        return {
          drawn: this.drawn,
          selected: this.selected,
          ii: this.ii.size
        }
      }
      forEachSelected(XX) {
        for (const [RX, CX] of this.groups) {
          for (const fX of CX.opaque) XX(fX.owner, "opaque", RX);
          for (const fX of CX.transparent) XX(fX.owner, "transparent", RX)
        }
        for (const RX of this.Td) XX(RX.mesh, "opaque", 0)
      }
      group(XX) {
        return this.groups.get(XX)
      }
      forEachGroup(XX) {
        this.groups.forEach(XX)
      }
      select(XX, RX) {
        if (this.drawn = 0, this.selected = 0, this.Td.length = 0, this.groups.forEach(mn), !XX) return;
        const CX = this.enabled;
        for (let fX = 0; fX < CX.length; fX++) {
          const aX = CX[fX];
          if (aX.steady && RX(aX, XX)) {
            this.selected++, this.Td.push(aX);
            continue
          }
          const nX = aX.mesh;
          if (nX.isBlocked || nX.qd.hasAZeroComponent) continue;
          if (!nX.isVisible || nX.visibility <= 0 || 0 === (nX.layerMask & XX.layerMask)) continue;
          if (nX.HaX) {
            this.warned.has(nX.name) || (this.warned.add(nX.name), console.warn(`Lite: thin instance base ${nX.name} has InstancedMeshes and is not drawn`));
            continue
          }
          const {
            parts: AX
          } = nX;
          if (!AX) continue;
          nX.computeWorldMatrix(), this.selected++;
          const oX = this.listsFor(nX.renderingGroupId);
          for (const XX of Un(AX)) {
            const RX = Fn(XX);
            RX && (RX.needAlphaBlendingForMesh(nX) ? oX.transparent.push(XX) : oX.opaque.push(XX))
          }
        }
      }
      OW(XX, RX) {
        if (RX === XX.index >= 0) return;
        XX.steady = null;
        const CX = this.enabled;
        if (RX) XX.index = CX.length, CX.push(XX);
        else {
          const RX = CX.pop();
          RX !== XX && (CX[XX.index] = RX, RX.index = XX.index), XX.index = -1
        }
      }
      listsFor(XX) {
        let RX = this.groups.get(XX);
        return RX || (RX = {
          opaque: [],
          transparent: []
        }, this.groups.set(XX, RX)), RX
      }
    }
    var Kn = CX(41344);
    class qn {
      constructor() {
        this.bundle = null, this.stale = !0, this.ii = new Set
      }
    }
    class Yn {
      constructor(XX, RX, CX) {
        this.device = XX, this.slots = RX, this.host = CX, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new qn, this.PU = new qn, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new Xn, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = XX => {
          XX.seen !== this.frame && (XX.draw && (XX.draw = null, this.args[5 * XX.slot + 1] = 0, this.argsDirty = !0, this.PU.stale ||= XX.PU), this.frame - XX.seen > 120 && (this.records.delete(XX.unit), this.freeSlots.push(XX.slot), XX.recorded && (this.bundleOf(XX).stale = !0)))
        }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(XX) {
          var RX, CX;
          let fX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (RX = null === (CX = globalThis.navigator) || void 0 === CX ? void 0 : CX.userAgent) && void 0 !== RX ? RX : "";
          const aX = XX.adapterInfo;
          return "intel" === (null === aX || void 0 === aX ? void 0 : aX.vendor) && "gen-12lp" === aX.architecture && fX.includes("Windows")
        }(XX), (0, Kn.E)(this.direct)
      }
      bJ() {
        this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, Kn.E)(this.directThisFrame)
      }
      add(XX, RX, CX, fX) {
        let aX = this.records.get(XX);
        return aX || (aX = this.createRecord(XX), this.records.set(XX, aX)), aX.recorded && In(aX, RX) || (this.bundleOf(aX).stale = !0), this.place(aX, RX, CX, fX), aX
      }
      bundleOf(XX) {
        return XX.PU ? this.PU : this.main
      }
      addAgain(XX, RX, CX, fX) {
        XX.recorded || (this.bundleOf(XX).stale = !0), this.place(XX, RX, CX, fX)
      }
      place(XX, RX, CX, fX) {
        XX.seen = this.frame, XX.PU && null === XX.draw && (this.PU.stale = !0), XX.draw = RX, this.drawn++, CX && this.slots.write(XX.slot, CX, fX) && (this.slotsFrom = Math.min(this.slotsFrom, XX.slot), this.slotsTo = Math.max(this.slotsTo, XX.slot));
        const aX = this.args,
          nX = 5 * XX.slot;
        aX[nX] === RX.count && aX[nX + 1] === RX.instances && aX[nX + 2] === RX.first || (aX[nX] = RX.count, aX[nX + 1] = RX.instances, aX[nX + 2] = RX.first, this.argsDirty = !0, this.PU.stale ||= XX.PU)
      }
      Kd() {
        this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
      }
      forEachDrawn(XX) {
        for (const RX of this.records.values()) RX.draw && RX.seen === this.frame && !RX.PU && XX(RX.draw, this.slots.data, RX.slot * da / 4)
      }
      resourceDestroyed(XX) {
        this.main.stale ||= this.main.ii.has(XX), this.PU.stale ||= this.PU.ii.has(XX)
      }
      execute(XX, RX, CX) {
        if (0 === this.drawn) return 0;
        if (this.directThisFrame) return this.encode(XX, RX, CX, "direct"), this.drawn;
        const fX = this.host.sceneGroup(RX);
        if (!fX) return this.main.bundle = null, this.PU.bundle = null, this.recordedSceneGroup = null, this.encode(XX, RX, CX, "direct"), this.drawn;
        this.recordedTarget === CX && this.recordedSceneGroup === fX || (this.recordedTarget = CX, this.recordedSceneGroup = fX, this.main.stale = !0, this.PU.stale = !0);
        const aX = this.main,
          nX = this.PU;
        let AX = !1;
        !aX.stale && aX.bundle || (aX.bundle = this.record(RX, CX, fX, "indirect"), AX = !0);
        const oX = (0, Kn.j)();
        return (nX.stale || this.rangedEpoch !== oX) && (this.rangedEpoch = oX, nX.bundle = this.drawsRanged() ? this.record(RX, CX, fX, "PU") : this.noRangedBundle(), AX = !0), AX && (this.bundles = nX.bundle ? [aX.bundle, nX.bundle] : [aX.bundle]), XX.executeBundles(this.bundles), XX.setBindGroup(0, fX), this.drawn
      }
      record(XX, RX, CX, fX) {
        const aX = this.device.createRenderBundleEncoder({
          label: "PU" === fX ? "thin-bases-ranged" : "thin-bases",
          colorFormats: XX._colorFormat ? [XX._colorFormat] : [],
          depthStencilFormat: XX._depthStencilFormat,
          sampleCount: XX._sampleCount
        });
        return aX.setBindGroup(0, CX), this.encode(aX, XX, RX, fX), aX.finish()
      }
      noRangedBundle() {
        for (const XX of this.records.values()) XX.PU && (XX.recorded = !1);
        return this.PU.ii.clear(), this.PU.stale = !1, null
      }
      drawsRanged() {
        for (const XX of this.records.values())
          if (XX.PU && XX.draw) return !0;
        return !1
      }
      encode(XX, RX, CX, fX) {
        const aX = [];
        for (const iX of this.records.values()) "direct" !== fX && iX.PU !== ("PU" === fX) || (iX.recorded = !1, iX.draw && aX.push(iX));
        aX.sort(wn);
        const nX = "direct" === fX ? null : "PU" === fX ? this.PU : this.main;
        null === nX || void 0 === nX || nX.ii.clear(), this.binder.reset();
        let AX = !1;
        for (const iX of aX) {
          var oX;
          const aX = iX.draw,
            LX = this.host.pipelineFor(aX, RX, CX);
          if (!LX) {
            this.host.pipelineCompiling(aX, CX) ? AX = !0 : nX && this.keep(iX, aX, nX.ii);
            continue
          }
          let cX;
          if (iX.PU && "indirect" !== fX) {
            const XX = iX.unit.owner;
            cX = "direct" === fX && (0, Kn.s)(XX) || (0, Kn.m)(XX) || void 0
          }
          if (nX && this.keep(iX, aX, nX.ii), 0 === (null === (oX = cX) || void 0 === oX ? void 0 : oX.count)) continue;
          this.binder.bind(XX, aX, LX, this.slots.bindGroup, iX.slot * da);
          const dX = 5 * iX.slot;
          if ("indirect" === fX) {
            aX.indexBuffer ? XX.drawIndexedIndirect(this.argsBuffer, 4 * dX) : XX.drawIndirect(this.argsBuffer, 4 * dX);
            continue
          }
          const hX = this.args;
          cX ? Dn(XX, null !== aX.indexBuffer, hX, dX, cX) : aX.indexBuffer ? XX.drawIndexed(hX[dX], hX[dX + 1], hX[dX + 2], 0, 0) : XX.draw(hX[dX], hX[dX + 1], hX[dX + 2], 0)
        }
        nX && (nX.stale = AX)
      }
      keep(XX, RX, CX) {
        XX.recorded = !0, XX.pipelineKey = RX.pipelineKey, XX.materialGroup = RX.material.bindGroup, XX.vertexBuffers.length = 0, XX.vertexBuffers.push(...RX.vertexBuffers), XX.vertexOffsets = RX.vertexOffsets, XX.indexBuffer = RX.indexBuffer, XX.indexFormat = RX.indexFormat;
        for (const fX of RX.vertexBuffers) CX.add(fX);
        RX.indexBuffer && CX.add(RX.indexBuffer), CX.add(RX.material.buffer);
        for (const fX of RX.material.bound) fX && CX.add(fX)
      }
      createRecord(XX) {
        let RX = this.freeSlots.pop();
        return void 0 === RX && (RX = this.slotCount++, this.grow()), {
          unit: XX,
          slot: RX,
          PU: void 0 !== (0, Kn.m)(XX.owner),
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
        if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.PU.stale = !0), 5 * this.slotCount > this.args.length) {
          const XX = new Uint32Array(2 * this.args.length);
          XX.set(this.args), this.args = XX, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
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

    function Dn(XX, RX, CX, fX, aX) {
      const nX = CX[fX + 1],
        AX = aX.data;
      for (let oX = 0; oX < aX.count; oX++) {
        const aX = Math.min(AX[2 * oX], nX),
          iX = Math.min(AX[2 * oX + 1], nX - aX);
        0 !== iX && (RX ? XX.drawIndexed(CX[fX], iX, CX[fX + 2], 0, aX) : XX.draw(CX[fX], iX, CX[fX + 2], aX))
      }
    }

    function In(XX, RX) {
      if (XX.pipelineKey !== RX.pipelineKey || XX.materialGroup !== RX.material.bindGroup || XX.indexBuffer !== RX.indexBuffer || XX.indexFormat !== RX.indexFormat || XX.vertexOffsets !== RX.vertexOffsets || XX.vertexBuffers.length !== RX.vertexBuffers.length) return !1;
      for (let CX = 0; CX < XX.vertexBuffers.length; CX++)
        if (XX.vertexBuffers[CX] !== RX.vertexBuffers[CX]) return !1;
      return !0
    }

    function wn(XX, RX) {
      return Cn(XX.draw, RX.draw)
    }
    const Hn = new WeakMap,
      sn = {
        depth: !1,
        sunShadow: !1
      };

    function On(XX, RX) {
      let CX = Hn.get(XX);
      CX || (CX = new Map, Hn.set(XX, CX));
      const fX = `${RX.depth?"-depth":""}${RX.sunShadow?"-shadow":""}${RX.shadowMask?"-mask":""}`;
      let aX = CX.get(fX);
      if (!aX) {
        const nX = [{
          binding: gR.d,
          visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          buffer: {
            type: "uniform",
            minBindingSize: gR.i
          }
        }, {
          binding: gR.v,
          visibility: GPUShaderStage.VERTEX,
          buffer: {
            type: "read-only-storage"
          }
        }];
        RX.depth && nX.push({
          binding: gR.n,
          visibility: GPUShaderStage.FRAGMENT,
          texture: {
            sampleType: "unfilterable-float"
          }
        }), RX.sunShadow && nX.push(... function() {
          const XX = GPUShaderStage.FRAGMENT,
            RX = gR.q;
          return [{
            binding: RX.uniform,
            visibility: XX,
            buffer: {
              type: "uniform"
            }
          }, {
            binding: RX.GP,
            visibility: XX,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: RX.special,
            visibility: XX,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: RX.volume,
            visibility: XX,
            texture: {
              sampleType: "float",
              viewDimension: "3d"
            }
          }, {
            binding: RX.sampler,
            visibility: XX,
            sampler: {
              type: "filtering"
            }
          }, {
            binding: RX.entities,
            visibility: XX,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: RX.entityGrids,
            visibility: XX,
            buffer: {
              type: "read-only-storage"
            }
          }]
        }()), RX.shadowMask && nX.push({
          binding: gR.t,
          visibility: GPUShaderStage.FRAGMENT,
          texture: {
            sampleType: "unfilterable-float"
          }
        }), aX = XX.createBindGroupLayout({
          label: `${RX.depth?"terrain-":""}shader-pack-inputs${fX}`,
          entries: nX
        }), CX.set(fX, aX)
      }
      return aX
    }

    function gn(XX) {
      return On(XX, sn)
    }

    function En(XX, RX) {
      if (!RX) return !1;
      const CX = (0, ER.h)(XX);
      return !!CX && nf(CX, RX)
    }

    function tn(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!xf(RX)) return [];
      return [On(XX, {
        depth: Bf(RX.packVariant),
        sunShadow: En(RX.packVariant, CX),
        shadowMask: fX
      })]
    }
    class rn {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.device = XX, this.sunShadow = CX, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(gR.i), this.groups = new Map, this.depthView = null, this.maskView = null, this.buffer = XX.createBuffer({
          label: "shader-pack-inputs",
          size: gR.i,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        const fX = (0, gR.w)(RX);
        this.textures = XX.createBuffer({
          label: "shader-pack-textures",
          size: fX.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), XX.queue.writeBuffer(this.textures, 0, fX), this.bindGroup = XX.createBindGroup({
          label: "shader-pack-inputs",
          layout: gn(XX),
          entries: this.entries()
        })
      }
      entries() {
        return [{
          binding: gR.d,
          resource: {
            buffer: this.buffer
          }
        }, {
          binding: gR.v,
          resource: {
            buffer: this.textures
          }
        }]
      }
      write(XX, RX, CX) {
        (0, gR.C)(this.data, {
          seconds: XX.seconds(),
          lit: CX,
          renderOffset: XX.renderOffset(),
          TXX: XX.TXX(),
          eyePosition: RX,
          shadowDirection: XX.shadowDirection()
        }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
      }
      bindGroupFor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const fX = RX ? this.sunShadow : null;
        if ((RX || CX) && !fX) throw new Error("A shader pack program binds sun shadows on a page without them");
        if (!XX && !fX) return this.bindGroup;
        (XX && XX !== this.depthView || CX && CX !== this.maskView) && (this.depthView = null !== XX && void 0 !== XX ? XX : this.depthView, this.maskView = null !== CX && void 0 !== CX ? CX : this.maskView, this.groups.clear());
        const aX = (XX ? 1 : 0) | (fX ? 2 : 0) | (CX ? 4 : 0);
        let nX = this.groups.get(aX);
        if (!nX) {
          const RX = this.entries();
          XX && RX.push({
            binding: gR.n,
            resource: XX
          }), fX && RX.push(...fX.entries()), CX && RX.push({
            binding: gR.t,
            resource: CX
          }), nX = this.device.createBindGroup({
            label: `${XX||CX?"terrain-":""}shader-pack-inputs${XX?"-depth":""}${fX?"-shadow":""}${CX?"-mask":""}`,
            layout: On(this.device, {
              depth: !!XX,
              sunShadow: !!fX,
              shadowMask: !!CX
            }),
            entries: RX
          }), this.groups.set(aX, nX)
        }
        return nX
      }
      bind(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        XX.setBindGroup(gR.f, this.bindGroupFor(RX, CX, fX))
      }
    }

    function XA(XX, RX, CX) {
      if (XX.gpuVersion === RX.gpuBuffersVersion) return !0;
      let fX;
      do {
        if (fX = RX.gpuBuffersVersion, !RA(XX, RX, CX)) return !1
      } while (RX.gpuBuffersVersion !== fX);
      return XX.gpuVersion = fX, XX.fitInstances = 0, !0
    }

    function RA(XX, RX, CX) {
      let fX = null;
      for (let nX = 0; nX < XX.slotData.length; nX++) {
        var aX;
        const AX = XX.slotData[nX],
          oX = AX ? RX.gpuBuffer(AX) : CX;
        if (!oX) return !1;
        AX && XX.layout.instanceEnds[nX] < 0 && RX.cover(AX, Number.POSITIVE_INFINITY), XX.buffers[nX] = oX;
        const iX = XX.E_[nX] + (AX ? RX.gpuOffset(AX) : 0);
        iX !== (null !== (aX = fX) && void 0 !== aX ? aX : XX.offsets)[nX] && (fX ??= XX.offsets.slice(), fX[nX] = iX), XX.ends[nX] = AX ? RX.gpuEnd(AX) : oX.size
      }
      return fX && (XX.offsets = fX), !0
    }

    function CA(XX, RX, CX, fX) {
      if (RX <= XX.fitInstances) return null;
      const {
        layout: aX,
        ends: nX,
        offsets: AX,
        slotData: oX,
        E_: iX
      } = XX;
      let LX = !1;
      for (let cX = 0; cX < aX.buffers.length; cX++) {
        const XX = aX.instanceEnds[cX];
        if (XX < 0) continue;
        const fX = (RX - 1) * aX.buffers[cX].arrayStride + XX;
        if (nX[cX] - AX[cX] < fX) return {
          index: cX,
          needed: fX
        };
        const dX = oX[cX];
        dX && CX.cover(dX, iX[cX] + fX) && (LX = !0)
      }
      return LX && XA(XX, CX, fX), XX.fitInstances = RX, null
    }
    var fA = CX(39325),
      aA = CX(39352);
    const nA = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
      AA = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
      oA = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
      iA = `((vertexInputs.aPackedLightLevels >> 16u) | ${MR.d.placed}u)`,
      LA = "u32(vertexInputs.aShaderPackItem.x)",
      cA = `${MR.d.lifeform}u`;

    function dA(XX) {
      return "item" === XX.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
    }
    const hA = "bloxdSpEnchant",
      PA = "floor(finalWorld[3].xyz)";

    function GA(XX, RX, CX) {
      return "placed" === RX.kind && XX.reads[CX].includes("bloxdFragmentBlockPosition")
    }

    function NA(XX, RX) {
      let [CX, fX] = XX;
      return CX === RX.point && fX === RX.code
    }

    function eA(XX, RX) {
      var CX;
      return null === (CX = XX.find((XX => XX[RX]))) || void 0 === CX ? void 0 : CX[RX]
    }

    function bA(XX, RX) {
      const CX = eA(XX, "texture"),
        fX = eA(XX, "enchantTier"),
        aX = eA(XX, "glow"),
        nX = eA(XX, "overlay"),
        AX = nX ? RX.filter((XX => NA(XX, nX))).length : 0;
      return nX && 1 === AX ? {
        texture: CX,
        overlay: nX,
        enchantTier: fX,
        glow: aX
      } : {
        texture: CX,
        enchantTier: fX,
        glow: aX
      }
    }

    function QA(XX) {
      if ("item" === XX.kind) {
        return {
          vertexFlags: `(${LA} & 0xffffu)`,
          varying: "vPackItem",
          value: LA,
          flags: "(fragmentInputs.vPackItem & 0xffffu)",
          enchantTier: "(fragmentInputs.vPackItem >> 16u)"
        }
      }
      return XX.defines.BLOXD_LIGHT_WORD ? {
        vertexFlags: iA,
        varying: "vPackFlags",
        value: iA,
        flags: "fragmentInputs.vPackFlags",
        enchantTier: "0u"
      } : null
    }

    function TA(XX) {
      return "lifeform" === XX.kind ? cA : "0u"
    }

    function uA(XX) {
      return !!XX.BLOXD_PLUGIN_ENCHANTMENT
    }

    function jA(XX, RX) {
      const {
        enchantTier: CX
      } = RX;
      return CX && uA(RX.defines) && "lifeform" === RX.kind && pA(XX, "enchantTier") ? CX : null
    }

    function SA(XX, RX) {
      return uA(RX.defines) && pA(XX, "enchantSpeed")
    }

    function zA(XX) {
      const {
        overlay: RX,
        defines: CX
      } = XX;
      if (!RX || !CX.DIFFUSE) return null;
      const fX = CX.VERTEXCOLOR || CX.INSTANCESCOLOR && CX.INSTANCES;
      return `vec4f(${RX.colour}.rgb * uniforms.vDiffuseInfos.y${fX?" * fragmentInputs.vColor.rgb":""}, ${RX.colour}.a)`
    }
    const WA = "fragmentInputs.vPackTexture";

    function ZA(XX) {
      const {
        atlas: RX,
        defines: CX,
        texture: fX
      } = XX;
      if (RX || !CX.DIFFUSE) return null;
      if (fX) return {
        texture: "diffuseSampler",
        ...fX
      };
      const aX = {
        texture: "diffuseSampler",
        cells: null,
        layers: [],
        uv: `fragmentInputs.${1===CX.DIFFUSEDIRECTUV?"vMainUV1":2===CX.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
      };
      if ("box" !== XX.kind) return aX;
      if (!CX.BLOXD_PLUGIN_ANIMATED) return {
        ...aX,
        id: WA
      };
      const nX = SX.b.WGSL,
        AX = (0, SX.wb)(nX, "uAnimStatesNum"),
        oX = (0, SX.bb)(nX, (0, fA.f)(nX), AX),
        iX = "fragmentInputs.vMainUV1";
      return {
        texture: "diffuseSampler",
        cells: `vec2f(1.0, ${AX})`,
        layers: [oX],
        uv: `vec2f(${iX}.x, ${iX}.y * ${AX} - ${oX})`,
        levelUv: iX,
        id: WA
      }
    }

    function JA(XX, RX) {
      return "box" === RX.kind && !!XX.hooks.surface && null !== ZA(RX)
    }

    function pA(XX, RX) {
      return XX.reads.fragment.includes(RX)
    }

    function BA(XX) {
      return !!XX.BLOXD_LIGHTING && !XX.BLOXD_UNLIT
    }

    function VA(XX, RX, CX, fX) {
      const aX = XX.filter((XX => {
        let [CX, fX] = XX;
        return "CUSTOM_FRAGMENT_BEFORE_FOG" === CX && fX === RX
      }));
      if (1 !== aX.length) throw new Error(`A model program for shader packs has ${0===aX.length?"no":"more than one"} ${fX} code before fog (lite/modelShaderPack.ts)`);
      return XX.map((XX => XX === aX[0] ? [XX[0], CX] : XX))
    }

    function MA(XX, RX, CX, fX) {
      const {
        hooks: aX
      } = XX, {
        kind: nX,
        defines: AX
      } = RX, oX = [...CX];
      var iX;
      RX.atlas && aX.surface && oX.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", Gf("atlasIdxIn")]), "item" === nX && oX.push(["CUSTOM_VERTEX_DEFINITIONS", (0, SX.f)(SX.b.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), JA(XX, RX) && oX.push(["CUSTOM_VERTEX_DEFINITIONS", (0, SX.f)(SX.b.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (iX = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${hf}[min(u32(${iX}) - 1u, arrayLength(&${hf}) - 1u)], ${iX} > 0.5);\n`)]);
      const LX = QA(RX);
      LX && (aX.surface || aX.light) && oX.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${LX.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${LX.varying} = ${LX.value};`]);
      let cX = fX;
      if (GA(XX, RX, "fragment") && (oX.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${PA});`]), cX = [...cX, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), pA(XX, "localPosition") && oX.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${dA(RX)};`]), uA(AX) && aX.surface) {
        SA(XX, RX) && oX.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
        const CX = jA(XX, RX);
        CX && oX.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${CX});`]);
        const fX = (0, SX.lb)(SX.b.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
        cX = [...VA(cX, (0, aA.h)(SX.b.WGSL), fX, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, aA.b)(hA)]]
      }
      const {
        overlay: dX
      } = RX;
      dX && zA(RX) && aX.surface && (cX = cX.filter((XX => !NA(XX, dX))));
      const hX = aX.light ? function(XX) {
        return "placed" === XX.kind ? {
          name: "terrain",
          engine: (0, HR.Z)(SX.b.WGSL),
          pack: (0, HR.ob)(SX.b.WGSL)
        } : XX.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
          name: "entity",
          engine: (0, HR.Q)(SX.b.WGSL),
          pack: (0, HR.lb)(SX.b.WGSL)
        } : null
      }(RX) : null;
      if (hX && (cX = VA(cX, hX.engine, hX.pack, `${hX.name} light`), "placed" !== nX && BA(AX))) {
        const XX = AX.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, SX.wb)(SX.b.WGSL, "uEntityLightLevels") : (0, SX.Cb)(SX.b.WGSL, "aLightLevels");
        oX.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${HR.e}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, HR.nb)(SX.b.WGSL, XX)])
      }
      return {
        vertexCode: oX,
        fragmentCode: cX
      }
    }

    function UA(XX, RX, CX, fX) {
      return ff(XX, RX, CX, fX, "model")
    }
    const FA = "\t@builtin(position) position: vec4f,\n";

    function xA(XX, RX) {
      const CX = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(XX)[0];
      return `${CX}${RX}${XX.slice(CX.length)}`
    }

    function yA(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const {
        hooks: aX
      } = RX, nX = nf(RX, fX), {
        kind: AX,
        defines: oX
      } = CX, iX = function(XX, RX) {
        var CX, fX, aX, nX;
        const {
          defines: AX
        } = RX, oX = QA(RX), iX = !!AX.FOG, LX = uA(AX), cX = null !== (CX = null === oX || void 0 === oX ? void 0 : oX.enchantTier) && void 0 !== CX ? CX : jA(XX, RX) ? "fragmentInputs.vPackEnchantTier" : "0u", dX = "lifeform" === RX.kind && !AX.ALPHAFROMDIFFUSE;
        return {
          vertexFlags: null !== (fX = null === oX || void 0 === oX ? void 0 : oX.vertexFlags) && void 0 !== fX ? fX : TA(RX),
          vertexLocalPosition: dA(RX),
          flags: null !== (aX = null === oX || void 0 === oX ? void 0 : oX.flags) && void 0 !== aX ? aX : TA(RX),
          normal: "normalW",
          alpha: dX ? "alpha * baseColor.a" : "alpha",
          alphaOut: dX ? "baseColor.a" : "alpha",
          lambert: "diffuseBase.r",
          diffuse: "diffuseColor",
          emissive: "emissiveColor",
          ambient: "uniforms.vAmbientColor",
          fogColour: iX ? "frame.vFogColor" : "vec3f(0.0)",
          fogAlpha: iX ? "1.0 - fog" : "0.0",
          enchantTier: cX,
          enchantColour: LX ? `${hA}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
          enchantSpeed: SA(XX, RX) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
          localPosition: pA(XX, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
          overlayColour: zA(RX),
          glow: null !== (nX = RX.glow) && void 0 !== nX ? nX : null
        }
      }(RX, CX), LX = XX.textures.filter((XX => /^textureAtlas\d+$/.test(XX.name))).length, cX = CX.atlas && LX > 0 ? {
        count: LX,
        layers: CX.atlas.layers,
        width: CX.atlas.width,
        sampler: "textureAtlas0Sampler",
        frame: XX.material.slots.has("uAnimDataPerTex") ? (RX, CX) => tf(RX, CX, function(XX) {
          const RX = XX.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
          return {
            Id: "frame.animTick",
            stride: "uniforms.uAnimData.y",
            count: "uniforms.uAnimData.z",
            perTexture: XX => `uniforms.uAnimDataPerTex[${XX}]${RX}`
          }
        }(XX)) : null
      } : null, dX = "placed" === AX ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", hX = null !== cX && void 0 !== cX ? cX : ZA(CX), PX = function(XX, CX) {
        let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        return `${(0,gR.z)()}${of(RX,CX)}${fX}${ef(XX)}${Xf}${dX}${RX.code}`
      };
      let {
        vertex: GX,
        fragment: NX
      } = XX;
      const eX = Qf(aX, iX);
      if (eX) {
        const XX = GA(RX, CX, "vertex") ? `\tbloxdSpCell = ${PA};\n` : "";
        GX = UA(GX, nA, `${XX}${eX.slice(1)}${nA}`, "vertex")
      }
      const bX = `${Lf(RX,nX,function(XX,RX){return RX.TWOSIDEDLIGHTING?XX:`select(-(${XX}), ${XX}, fragmentInputs.frontFacing)`}(iX.normal,oX),iX.flags)}${Tf(aX,RX.strict,RX.program,hX,iX)}`;
      bX && (NX = UA(NX, AA, `${bX.slice(1)}${AA}`, "surface")), nX && RX.sunShadow && !oX.TWOSIDEDLIGHTING && (NX = UA(NX, FA, `${FA}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
      const QX = Sf(aX);
      if (QX) {
        const XX = jf(aX, BA(oX), !0, iX);
        NX = UA(NX, oA, `${XX}${QX.slice(1)}${oA}`, "light")
      }
      const TX = JA(RX, CX) ? Pf : "";
      return {
        ...XX,
        vertex: xA(GX, PX(cX, !1, TX)),
        fragment: xA(NX, PX(hX, nX))
      }
    }
    const kA = {
      name: "earthSky",
      uniqueId: -1
    };
    class mA {
      constructor(XX, RX) {
        this.resources = XX, this.epoch = RX, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
      }
      release() {
        for (const XX of this.instances.values()) XX.released = !0, this.resources.destroyBuffer(XX.buffer);
        this.instances.clear()
      }
    }

    function vA(XX) {
      return XX.failed && null !== XX.packGroup
    }
    class KA {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vn,
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new kn;
        this.device = XX, this.resources = RX, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.q_ = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new Xn, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyProgram = null, this.earthSkyUniforms = null, this.earthSkyFrom = null, this.drawDefines = void 0, this.modelUniforms = new zn((XX => this.modelSlot(XX).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, UR.b)("Lite: "), this.renderStates = new Qn(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (XX, RX) => this.keepSteady(XX, RX), this.lists = void 0, this.slotCount = 0, this.q_ = fX, this.modelMeshes = aX, this.lists = new Rn(aX, fX, this, this.warnOnce), this.drawDefines = new Gn(RX, this.warnOnce, ((XX, RX, CX) => this.programWithModel(XX, RX, CX)), vA), this.vertexLayouts = new pn(RX, XX.limits, this.warnOnce), this.sceneLayout = zR(XX), this.frameLayout = XX.createBindGroupLayout({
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
        }), this.frameBuffer = XX.createBuffer({
          label: "meshes-frame",
          size: this.frameUniforms.byteLength,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.meshSlots = new Mn(XX, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = XX.createBuffer({
          label: "meshes-zero-attribute",
          size: 16,
          usage: GPUBufferUsage.VERTEX
        }), this.thinBundle = new Yn(XX, new Mn(XX, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
          pipelineFor: (XX, RX, CX) => this.pipelineFor(XX, RX, CX),
          pipelineCompiling: (XX, RX) => !XX.program.failed && !1 !== this.pipelines.get(`${XX.pipelineKey}|${RX}`),
          sceneGroup: XX => {
            const RX = CX(XX);
            return RX || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), RX
          }
        }), RX.onDestroy = XX => {
          this.thinBundle.resourceDestroyed(XX)
        }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
      }
      renderable(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const aX = {
          order: XX,
          isTransparent: RX,
          _direct: !RX,
          bind: (XX, RX) => this.createBinding(aX, RX, CX, fX)
        };
        return aX
      }
      get pipelinesCompiling() {
        return this.compiling
      }
      prepare(XX, RX, CX) {
        var fX;
        let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this.frame++, this.view = RX, this.drawDefines.view = RX, this.thinBundle.bJ(), this.writeFrameUniforms();
        const nX = null !== (fX = null === aX || void 0 === aX ? void 0 : aX.defineFor("model")) && void 0 !== fX ? fX : 0;
        this.drawDefines.modelPackVariant = nX, aX && 0 !== nX && (this.packInputs ??= new rn(this.device, aX.textureLayers(), this.sunShadow), this.packInputs.write(aX, RX.eye, aX.EN())), this.lists.clear(), this.slotCount = 0;
        const AX = XX.activeCamera;
        this.q_.select(AX, this.keepSteadyBase), this.modelMeshes.select(AX, RX), CX && this.pushEarthSky(CX), this.lists.collect(XX), this.thinBundle.Kd(), this.uploadMeshSlots()
      }
      pushDraws(XX, RX, CX, fX, aX, nX) {
        let AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const oX = nX.length;
        for (let iX = 0; iX < CX; iX++) {
          const CX = RX[iX];
          let oX = this.retainedDraw(XX, CX, fX, aX);
          if (void 0 === oX && (oX = this.drawFor(XX, CX, fX, aX), this.retain(CX, oX)), oX) {
            const XX = CX.owner,
              RX = AX ? AX[iX] : -1;
            oX.slotOffset = RX < 0 ? this.writeMeshSlot(XX.getWorldMatrix().m, XX.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[RX], 16 * RX), nX.push(oX)
          }
        }
        return nX.length - oX
      }
      bundleDraws(XX, RX, CX) {
        let fX = 0;
        for (const aX of RX) {
          let RX = this.retainedDraw(XX, aX, CX, !1);
          const nX = void 0 !== RX;
          if (void 0 === RX && (RX = this.drawFor(XX, aX, CX, !1), this.retain(aX, RX)), RX) {
            const XX = aX.owner,
              CX = this.thinBundle.add(aX, RX, XX.getWorldMatrix().m, XX.visibility);
            nX && this.steadyFrom(aX, RX, CX), fX++
          }
        }
        return fX
      }
      steadyFrom(XX, RX, CX) {
        const fX = XX.owner,
          aX = this.q_.base(fX),
          nX = fX.material,
          {
            drawState: AX,
            instance: oX
          } = RX.inputs.retained;
        if (!aX || !nX || 1 !== XX.parts.materials.length || Fn(XX) !== nX) return;
        const iX = aX.steady ??= {
          unit: XX,
          material: nX,
          visibility: 1,
          draw: RX,
          record: CX,
          drawState: AX,
          instance: oX,
          bindGroup: null,
          gpuVersion: -1,
          fitInstances: 0,
          worldFlag: -1,
          handedFrame: -1,
          phase: this.steadyPhase++ % 8
        };
        iX.unit = XX, iX.material = nX, iX.visibility = fX.visibility, iX.draw = RX, iX.record = CX, iX.drawState = AX, iX.instance = oX, iX.bindGroup = oX.bindGroup, iX.gpuVersion = this.resources.gpuBuffersVersion, iX.fitInstances = RX.inputs.fitInstances, iX.worldFlag = fX.getWorldMatrix().updateFlag, iX.handedFrame = this.frame
      }
      keepSteady(XX, RX) {
        const CX = XX.steady;
        if (CX.handedFrame !== this.frame - 1 || (this.frame + CX.phase) % 8 === 0) return !1;
        const fX = XX.mesh,
          {
            unit: aX,
            draw: nX,
            instance: AX,
            drawState: oX
          } = CX,
          iX = fX.forcedInstanceCount || fX.Z8;
        if (!fX.isVisible || fX.HaX || fX.visibility !== CX.visibility || 0 === (fX.layerMask & RX.layerMask) || fX.material !== CX.material || 0 !== fX.renderingGroupId || fX.hasVertexAlpha || !this.drawDefines.definesHold(oX, aX, oX.instancing) || CX.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(nX.inputs, aX, oX.instancing, nX.program) || nX.program.failed || AX.released || iX <= 0 || iX > CX.fitInstances) return !1;
        if (AX.frame !== this.frame && this.bindMaterial(AX, this.modelUniforms.refreshModelUniforms(fX.Bx(), AX, AX.model, this.view)), !AX.bindable || AX.bindGroup !== CX.bindGroup) return !1;
        const LX = fX.computeWorldMatrix(),
          cX = LX.updateFlag !== CX.worldFlag;
        return CX.worldFlag = LX.updateFlag, nX.instances = iX, this.thinBundle.addAgain(CX.record, nX, cX ? LX.m : null, CX.visibility), CX.handedFrame = this.frame, this.q_.drawn++, !0
      }
      retainedDraw(XX, RX, CX, fX) {
        const aX = this.inputs.get(RX),
          nX = null === aX || void 0 === aX ? void 0 : aX.retained;
        if (!aX || !nX) return;
        const {
          drawState: AX,
          program: oX,
          instance: iX,
          instancing: LX
        } = nX, cX = RX.owner;
        if (An(cX) !== LX) return;
        const dX = this.instanceCount(cX, LX);
        if (dX <= 0) return null;
        if (iX.released || oX.failed || AX.program !== oX || !this.drawDefines.programCurrent(AX, RX, LX, CX) || !this.inputsStamped(aX, RX, LX, oX) || cX.isUnIndexed !== nX.unIndexed || this.indexKey(RX) !== nX.indexData) return;
        if (nX.indexBuffer && nX.gpuVersion !== this.resources.gpuBuffersVersion) {
          const XX = this.resources.gpuBuffer(nX.indexData);
          if (!XX) return;
          nX.indexBuffer = XX, nX.gpuVersion = this.resources.gpuBuffersVersion
        }
        let hX = !1;
        if (iX.frame !== this.frame && (hX = this.modelUniforms.refreshModelUniforms(XX, iX, iX.model, this.view)), !this.bindMaterial(iX, hX) || !this.withGpuBuffers(aX) || !this.instanceBuffersFit(cX.name, aX, dX)) return null;
        const PX = this.makeDraw(oX, aX, this.renderStates.renderState(AX.model, cX, fX, aX.state), iX, dX);
        return this.setRange(PX, RX, nX.indexBuffer, nX.indexData), PX
      }
      retain(XX, RX) {
        const CX = this.drawDefines.drawStates.get(XX);
        if (!RX || !CX || CX.program !== RX.program) {
          const RX = this.inputs.get(XX);
          return void(RX && (RX.retained = null))
        }
        const fX = XX.owner,
          aX = CX.instancing,
          nX = this.indexKey(XX),
          AX = RX.inputs.retained;
        AX ? (AX.drawState = CX, AX.instancing = aX, AX.program = RX.program, AX.instance = RX.material, AX.indexData = nX, AX.unIndexed = fX.isUnIndexed, AX.indexBuffer = RX.indexBuffer, AX.gpuVersion = this.resources.gpuBuffersVersion) : RX.inputs.retained = {
          drawState: CX,
          instancing: aX,
          program: RX.program,
          instance: RX.material,
          indexData: nX,
          unIndexed: fX.isUnIndexed,
          indexBuffer: RX.indexBuffer,
          gpuVersion: this.resources.gpuBuffersVersion
        }
      }
      drawFor(XX, RX, CX, fX) {
        const aX = RX.owner,
          nX = Fn(RX);
        if (!nX) return null;
        const AX = nX.getClassName();
        let oX = null;
        if (function(XX) {
            return "LinesMesh" === XX.getClassName()
          }(aX)) {
          if (! function(XX) {
              return "ShaderMaterial" === XX.getClassName() && "color" === XX.shaderPath
            }(nX)) return this.warnOnce(`lines:${AX}`, `A LinesMesh with a ${AX} is not drawn yet (${nX.name})`), null;
          oX = aX
        } else if ("StandardMaterial" !== AX && "LiteMaterial" !== AX) return this.warnOnce(`class:${AX}`, `${AX} is not drawn yet (${nX.name})`), null;
        const iX = An(aX),
          LX = this.instanceCount(aX, iX);
        if (LX <= 0) return null;
        const cX = oX ? this.lineProgramFor(aX, CX, iX) : this.drawDefines.programFor(XX, RX, nX, CX, iX);
        if (!cX || cX.failed) return null;
        const dX = oX ? null : this.drawDefines.drawStates.get(RX).model,
          hX = dX ? this.modelInstance(dX, cX) : this.materialInstance(aX, cX);
        let PX = !1;
        if (hX.frame !== this.frame && (oX ? QX(hX.ubo, oX) : PX = this.modelUniforms.refreshModelUniforms(XX, hX, hX.model, this.view)), !this.bindMaterial(hX, PX)) return null;
        const GX = this.meshInputs(RX, cX, iX);
        if (!GX || !this.instanceBuffersFit(aX.name, GX, LX)) return null;
        const NX = this.indexKey(RX);
        let eX = null;
        if (NX && !aX.isUnIndexed && (eX = this.resources.gpuBuffer(NX), !eX)) return null;
        const bX = this.renderStates.renderState(null !== dX && void 0 !== dX ? dX : nX, aX, fX, GX.state, oX ? "line-list" : "triangle-list"),
          TX = this.makeDraw(cX, GX, bX, hX, LX);
        return this.setRange(TX, RX, eX, NX), TX
      }
      indexKey(XX) {
        const RX = hn(XX);
        return RX ? this.resources.modelIndex(RX) : null
      }
      setRange(XX, RX, CX, fX) {
        CX && (XX.indexBuffer = CX, XX.indexFormat = this.resources.indexFormat(fX));
        const aX = 4 * RX.range + (CX ? 0 : 2);
        XX.unit = RX, XX.first = RX.parts.Je[aX], XX.count = RX.parts.Je[aX + 1]
      }
      makeDraw(XX, RX, CX, fX, aX) {
        RX.state !== CX && (RX.state = CX, RX.pipelineKey = `${XX.id}|${RX.layout.key}|${CX.key}`, RX.pipeline = null);
        const nX = RX.draw ??= {
          program: XX,
          inputs: RX,
          pipelineKey: "",
          layout: RX.layout,
          state: CX,
          material: fX,
          slotOffset: 0,
          vertexBuffers: RX.buffers,
          vertexOffsets: RX.offsets,
          indexBuffer: null,
          indexFormat: "uint16",
          first: 0,
          count: 0,
          instances: aX,
          unit: null
        };
        return nX.program = XX, nX.pipelineKey = RX.pipelineKey, nX.state = CX, nX.material = fX, nX.vertexOffsets = RX.offsets, nX.indexBuffer = null, nX.instances = aX, nX
      }
      instanceCount(XX, RX) {
        switch (RX) {
          case "thin":
            return XX.forcedInstanceCount || XX.Z8;
          case "instanced":
            return this.prepareInstances(XX);
          case "none":
            return 1
        }
      }
      prepareInstances(XX) {
        const RX = function(XX, RX) {
          const CX = RX._userInstancedBuffersStorage,
            fX = XX.batchUploads.get(RX);
          if (fX) {
            var aX;
            if (fX.layout === (null !== (aX = null === CX || void 0 === CX ? void 0 : CX.interleavedKinds) && void 0 !== aX ? aX : null)) return fX;
            fX.release()
          }
          return new PR(XX, RX, CX)
        }(this.resources, XX);
        return RX.frame !== this.frame && RX.pack(XX, this.modelMeshes.instanceBatch(XX), this.modelMeshes.worlds, this.frame), RX.count
      }
      programWithModel(XX, RX, CX) {
        const fX = this.modelSlot(XX),
          aX = Nn(fX, XX, CX),
          nX = this.drawDefines.modelPackKind(XX),
          AX = nX ? function(XX, RX, CX, fX) {
            const aX = (0, ZX.A)(XX, zX.k.name),
              nX = [];
            for (const {
                feature: iX,
                state: LX,
                active: cX
              }
              of XX.features) {
              var AX, oX;
              const XX = cX ? null === (AX = (oX = (0, FR.h)(iX)).VG) || void 0 === AX ? void 0 : AX.call(oX, LX) : void 0;
              XX && nX.push(XX)
            }
            return {
              kind: RX,
              atlas: null !== aX && void 0 !== aX && aX.active ? (0, zX.d)(aX.state) : null,
              defines: CX,
              ...bA(nX, fX)
            }
          }(XX, nX, RX, fX.fragmentCode) : null;
        if (AX && function(XX) {
            const RX = XX.defines;
            return (null === XX.atlas || !!RX.DIFFUSE && 1 === RX.DIFFUSEDIRECTUV) && !!RX.NORMAL && !RX.REFLECTION && !RX.EMISSIVEASILLUMINATION && !RX.LINKEMISSIVEWITHDIFFUSE
          }(AX)) {
          const CX = this.modelPackProgram(XX, RX, `${aX}#${nX}#sp${this.drawDefines.modelPackVariant}`, fX, AX);
          if (CX && !CX.failed) return CX
        }
        const oX = this.programs.get(aX);
        if (oX || this.unbuildable.has(aX)) return null !== oX && void 0 !== oX ? oX : null;
        let iX;
        try {
          iX = Ua({
            defines: cn(RX),
            vertexCode: fX.vertexCode,
            fragmentCode: fX.fragmentCode,
            pluginUniforms: fX.pluginUniforms
          })
        } catch (LX) {
          return this.unbuildable.add(aX), this.warnOnce(`build:${aX}`, `could not build a program for ${XX.name}: ${String(LX)}`), null
        }
        return this.createProgram(aX, iX, "standard")
      }
      modelPackProgram(XX, RX, CX, fX, aX) {
        const nX = this.programs.get(CX);
        if (nX || this.unbuildable.has(CX)) return null !== nX && void 0 !== nX ? nX : null;
        const AX = this.drawDefines.modelPackVariant;
        let oX;
        try {
          const XX = function(XX) {
              return (0, ER.d)(XX, "model")
            }(AX),
            CX = MA(XX, aX, fX.vertexCode, fX.fragmentCode);
          oX = yA(Ua({
            defines: cn(RX),
            ...CX,
            pluginUniforms: fX.pluginUniforms
          }), XX, aX, !!this.sunShadow)
        } catch (cX) {
          return this.unbuildable.add(CX), this.warnOnce(`build:${CX}`, `could not build a shader pack program for ${XX.name}, which draws without the pack: ${String(cX)}`), null
        }
        const iX = En(AX, !!this.sunShadow),
          LX = {
            group: this.packInputs.bindGroupFor(null, iX),
            layout: On(this.device, {
              depth: !1,
              sunShadow: iX
            })
          };
        return this.createProgram(CX, oX, function(XX) {
          return `standard-sp${XX}`
        }(AX), LX)
      }
      lineProgramFor(XX, RX, CX) {
        const fX = bX(XX, CX, RX, this.view);
        let aX = this.linePrograms.get(fX);
        var nX;
        return aX || (aX = this.createProgram(`lines#${fX}`, (nX = function(XX) {
          const RX = new Map;
          for (let CX = 0; CX < LX.length; CX++) XX & 1 << CX && RX.set(LX[CX], !0);
          return RX
        }(fX), ka({
          defines: nX,
          vertex: xa,
          fragment: ya,
          members: [],
          structName: "MaterialUniforms"
        })), "color"), this.linePrograms.set(fX, aX)), aX
      }
      createProgram(XX, RX, CX) {
        var fX;
        let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const nX = this.nextProgramId++,
          AX = `${CX}-${nX}`,
          oX = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          iX = [{
            binding: 0,
            visibility: oX,
            buffer: {
              type: "uniform"
            }
          }];
        for (const dX of RX.textures) iX.push({
          binding: dX.binding,
          visibility: oX,
          texture: {
            viewDimension: dX.dimension
          }
        }), iX.push({
          binding: dX.samplerBinding,
          visibility: oX,
          sampler: {}
        });
        const LX = this.device.createBindGroupLayout({
            label: AX,
            entries: iX
          }),
          cX = {
            key: XX,
            id: nX,
            kind: CX,
            program: RX,
            vertex: this.device.createShaderModule({
              label: `${AX}-vertex`,
              code: RX.vertex
            }),
            fragment: this.device.createShaderModule({
              label: `${AX}-fragment`,
              code: RX.fragment
            }),
            materialLayout: LX,
            pipelineLayout: this.device.createPipelineLayout({
              label: AX,
              bindGroupLayouts: [this.sceneLayout, this.frameLayout, LX, ...aX ? [aX.layout] : []]
            }),
            packGroup: null !== (fX = null === aX || void 0 === aX ? void 0 : aX.group) && void 0 !== fX ? fX : null,
            failed: !1
          };
        return this.programs.set(XX, cX), cX
      }
      writeFrameUniforms() {
        const XX = this.frameUniforms;
        Sn(this.view, XX), this.device.queue.writeBuffer(this.frameBuffer, 0, XX)
      }
      materialInstance(XX, RX) {
        let CX = this.materials.get(XX);
        if (!CX) {
          const RX = new Map;
          this.materials.set(XX, RX);
          const {
            resources: fX,
            materials: aX
          } = this;
          XX.vx.addOnce((() => {
            for (const XX of RX.values()) XX.released = !0, fX.destroyBuffer(XX.buffer);
            aX.delete(XX)
          })), CX = RX
        }
        let fX = CX.get(RX.key);
        return fX || (fX = this.newMaterialInstance(XX, null, RX), CX.set(RX.key, fX)), fX
      }
      modelInstance(XX, RX) {
        const CX = this.modelSlot(XX);
        let fX = CX.instances.get(RX.key);
        return fX || (fX = this.newMaterialInstance(XX, XX, RX), CX.instances.set(RX.key, fX)), fX
      }
      modelSlot(XX) {
        var RX;
        let CX = XX.gpu[pX.d.lite];
        return (null === (RX = CX) || void 0 === RX ? void 0 : RX.epoch) !== this.resources.epoch && (CX = new mA(this.resources, this.resources.epoch), XX.gpu[pX.d.lite] = CX), CX
      }
      newMaterialInstance(XX, RX, CX) {
        const fX = CX.program.material.floats,
          aX = new Float32Array(fX),
          nX = new Map;
        return {
          owner: XX,
          model: RX,
          program: CX,
          data: aX,
          uploaded: new Float32Array(fX).fill(Number.NaN),
          buffer: this.device.createBuffer({
            label: `${XX.name}-uniforms`,
            size: Math.max(16, 4 * fX),
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          }),
          textures: nX,
          ubo: new jn(CX.program.material.slots, aX, nX),
          bindGroup: null,
          bound: new Array(2 * CX.program.textures.length).fill(null),
          frame: -1,
          bindable: !1,
          released: !1,
          heldVersion: -1
        }
      }
      pushEarthSky(XX) {
        var RX;
        const CX = this.earthSkyProgram ??= this.createProgram("earthSky", {
            vertex: la + Ya,
            fragment: la + Da,
            attributes: [],
            material: qa,
            textures: []
          }, "earthSky"),
          fX = this.earthSkyUniforms ??= this.newMaterialInstance(kA, null, CX);
        this.earthSkyFrom !== XX && (this.earthSkyFrom = XX, fX.data.fill(0)), ta(fX.ubo, XX, this.view);
        const aX = this.vertexInputs(CX, kA, "earthSky", CX, null);
        if (CX.failed || !aX || !this.bindMaterial(fX, !1)) return;
        const nX = null !== (RX = aX.state) && void 0 !== RX ? RX : this.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"),
          AX = this.makeDraw(CX, aX, nX, fX, 1);
        AX.count = ma.length;
        const oX = ra(XX, this.view);
        AX.slotOffset = this.writeMeshSlot(oX, 1), this.lists.skyDraws.push(AX)
      }
      uploadIfChanged(XX) {
        const {
          data: RX,
          uploaded: CX
        } = XX;
        for (let fX = 0; fX < RX.length; fX++)
          if (RX[fX] !== CX[fX]) return CX.set(RX), void this.device.queue.writeBuffer(XX.buffer, 0, RX)
      }
      bindMaterial(XX, RX) {
        return XX.frame !== this.frame && (XX.frame = this.frame, RX || this.uploadIfChanged(XX), XX.bindable = this.bindTextures(XX)), XX.bindable
      }
      bindTextures(XX) {
        const {
          program: RX,
          bound: CX
        } = XX, fX = RX.program.textures;
        let aX = !XX.bindGroup,
          nX = !0;
        for (let AX = 0; AX < fX.length; AX++) {
          const RX = XX.textures.get(fX[AX].name),
            oX = RX ? this.resources.boundTexture(RX) : null;
          oX ? CX[2 * AX] === oX.view && CX[2 * AX + 1] === oX.sampler || (CX[2 * AX] = oX.view, CX[2 * AX + 1] = oX.sampler, aX = !0) : (RX || XX.ubo.expected.has(fX[AX].name) || this.warnOnce(`texture:${XX.owner.name}:${fX[AX].name}`, `${XX.owner.name} has no ${fX[AX].name}`), nX = !1)
        }
        if (!nX) return aX && (XX.bindGroup = null), !1;
        if (aX) {
          const aX = [{
            binding: 0,
            resource: {
              buffer: XX.buffer
            }
          }];
          for (let XX = 0; XX < fX.length; XX++) aX.push({
            binding: fX[XX].binding,
            resource: CX[2 * XX]
          }), aX.push({
            binding: fX[XX].samplerBinding,
            resource: CX[2 * XX + 1]
          });
          XX.bindGroup = this.device.createBindGroup({
            label: `${XX.owner.name}-material`,
            layout: RX.materialLayout,
            entries: aX
          })
        }
        return !0
      }
      writeMeshSlot(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, XX, RX, CX), this.slotCount++ * da
      }
      uploadMeshSlots() {
        this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
      }
      vertexInputs(XX, RX, CX, fX, aX) {
        let nX = this.inputs.get(XX);
        if (!nX || nX.program !== fX || !Bn(RX, nX, this.resources, aX)) {
          var AX;
          if (nX = null !== (AX = this.vertexLayouts.resolveInputs(RX, CX, fX, aX)) && void 0 !== AX ? AX : void 0, !nX) return null;
          this.inputs.set(XX, nX)
        }
        return this.withGpuBuffers(nX)
      }
      meshInputs(XX, RX, CX) {
        const fX = this.inputs.get(XX);
        if (fX && this.inputsStamped(fX, XX, CX, RX)) return this.withGpuBuffers(fX);
        const aX = XX.owner,
          nX = hn(XX),
          AX = this.vertexInputs(XX, aX, aX.name, RX, nX);
        return AX && (AX.geometry = Pn(XX), AX.instanceLayout = this.drawDefines.instanceLayout(aX, CX)), AX
      }
      inputsStamped(XX, RX, CX, fX) {
        return function(XX, RX, CX, fX) {
          return XX.program === CX && XX.geometry === Pn(RX) && XX.instanceLayout === fX
        }(XX, RX, fX, this.drawDefines.instanceLayout(RX.owner, CX))
      }
      withGpuBuffers(XX) {
        return XA(XX, this.resources, this.zeroBuffer) ? XX : null
      }
      instanceBuffersFit(XX, RX, CX) {
        const fX = CA(RX, CX, this.resources, this.zeroBuffer);
        if (fX) {
          const aX = RX.ends[fX.index] - RX.offsets[fX.index] + RX.E_[fX.index];
          return this.warnOnce(`overrun:${XX}`, `${XX} draws ${CX} instances from a ${aX}-byte buffer (${fX.needed} needed)`), !1
        }
        return !0
      }
      createBinding(XX, RX, CX, fX) {
        const aX = `${RX._colorFormat}|${RX._depthStencilFormat}|${RX._depthCompare}|${RX._sampleCount}`,
          nX = BR(this.device, RX);
        if (XX === this.skyLastRenderable) {
          let CX = null;
          return {
            renderable: XX,
            pipeline: nX,
            draw: XX => CX ? this.drawSky(XX, RX, aX, CX) : 0,
            update: XX => {
              CX = XX
            }
          }
        }
        return {
          renderable: XX,
          pipeline: nX,
          draw: XX => (fX ? fX.execute(XX, RX, aX) : 0) + this.drawList(XX, RX, aX, CX)
        }
      }
      drawSky(XX, RX, CX, fX) {
        const aX = this.lists.skyDraws,
          nX = aX.length > 0;
        if (nX) {
          var AX;
          const CX = (null !== (AX = RX._depthCompare) && void 0 !== AX ? AX : WR).startsWith("greater") ? 0 : 1;
          XX.setViewport(0, 0, fX.targetWidth, fX.targetHeight, CX, CX)
        }
        const oX = this.drawList(XX, RX, CX, aX);
        return nX && XX.setViewport(0, 0, fX.targetWidth, fX.targetHeight, 0, 1), oX
      }
      drawList(XX, RX, CX, fX) {
        let aX = 0;
        const nX = this.binder;
        nX.reset();
        for (const AX of fX) {
          const fX = this.pipelineFor(AX, RX, CX);
          fX && (nX.bind(XX, AX, fX, this.meshSlots.bindGroup, AX.slotOffset), AX.indexBuffer ? XX.drawIndexed(AX.count, AX.instances, AX.first, 0, 0) : XX.draw(AX.count, AX.instances, AX.first, 0), aX++)
        }
        return aX
      }
      pipelineFor(XX, RX, CX) {
        var fX, aX;
        if (XX.program.failed) return null;
        const nX = XX.inputs;
        if (nX.pipeline && nX.pipelineTarget === CX) return nX.pipeline;
        const AX = `${XX.pipelineKey}|${CX}`,
          oX = this.pipelines.get(AX);
        if (void 0 !== oX) return oX && (nX.pipeline = oX, nX.pipelineTarget = CX), oX || null;
        this.pipelines.set(AX, null);
        const {
          program: iX,
          layout: LX,
          state: cX
        } = XX, dX = {
          label: `standard-${iX.id}`,
          layout: iX.pipelineLayout,
          vertex: {
            module: iX.vertex,
            entryPoint: "main",
            buffers: LX.buffers
          },
          fragment: QR({
            module: iX.fragment,
            entryPoint: "main"
          }, RX, cX.blend, cX.colourWrite),
          depthStencil: RX._depthStencilFormat ? {
            format: RX._depthStencilFormat,
            depthCompare: null !== (fX = null !== (aX = cX.depthCompare) && void 0 !== aX ? aX : RX._depthCompare) && void 0 !== fX ? fX : WR,
            depthWriteEnabled: cX.depthWrite,
            depthBias: cX.depthBias,
            depthBiasSlopeScale: cX.depthBiasSlopeScale
          } : void 0,
          multisample: {
            count: RX._sampleCount
          },
          primitive: {
            topology: cX.topology,
            frontFace: cX.frontFace,
            cullMode: cX.cullMode
          }
        };
        return this.compiling++, this.device.createRenderPipelineAsync(dX).then((XX => {
          this.compiling--, this.pipelines.set(AX, XX)
        }), (XX => {
          this.compiling--, this.reportFailure(iX, AX, XX)
        })), null
      }
      forEachSunShadowCaster(XX) {
        const RX = this.caster,
          CX = (CX, fX, aX) => {
            const nX = CX.unit && function(XX) {
              const RX = XX.material.model;
              return null !== RX && (RX.lifeform || RX.item) && RX.castsSunShadow && "triangle-list" === XX.state.topology
            }(CX) ? hn(CX.unit) : null;
            if (!nX) return;
            const AX = CX.unit.owner;
            switch (RX.geometry = nX, RX.skip = AX.noSunShadowVertices, RX.indexed = null !== CX.indexBuffer, RX.first = CX.first, RX.count = CX.count, RX.Od = fX, RX.worldAt = aX, RX.instances = null, RX.instanceCount = 1, RX.thin = !1, An(AX)) {
              case "thin": {
                const XX = AX._thinInstanceDataStorage.matrixData;
                if (!XX) return;
                RX.instances = XX, RX.instanceCount = Math.min(CX.instances, XX.length / 16), RX.thin = !0;
                break
              }
              case "instanced": {
                const XX = this.resources.batchUploads.get(AX);
                if (!XX || XX.frame !== this.frame || !this.writeBatchCasters(XX)) return;
                break
              }
            }
            XX(RX)
          };
        for (const fX of this.lists.opaqueDraws) CX(fX, this.meshSlots.data, fX.slotOffset / 4);
        this.thinBundle.forEachDrawn(CX)
      }
      writeBatchCasters(XX) {
        const {
          caster: RX
        } = this, CX = XX.packedMatrices, fX = XX.count;
        RX.instances = CX, RX.instanceCount = fX;
        let aX = -1;
        for (let nX = 0; nX < fX; nX++) {
          const RX = qA(XX.packedRowMesh(nX));
          RX && aX < 0 ? (this.casterWorlds.length < 16 * fX && (this.casterWorlds = new Float32Array(CX.length)), this.casterWorlds.set(CX.subarray(0, 16 * nX)), aX = nX) : !RX && aX >= 0 && (this.casterWorlds.set(CX.subarray(16 * nX, 16 * nX + 16), 16 * aX), aX++)
        }
        return aX >= 0 && (RX.instances = this.casterWorlds, RX.instanceCount = aX), RX.instanceCount > 0
      }
      async reportFailure(XX, RX, CX) {
        const fX = [];
        let aX = !0;
        for (const [nX, AX] of [
            ["vertex", XX.vertex],
            ["fragment", XX.fragment]
          ]) {
          const XX = await AX.getCompilationInfo();
          for (const RX of XX.messages) aX &&= "error" !== RX.type, fX.push(`${nX}:${RX.lineNum}:${RX.linePos} ${RX.type}: ${RX.message}`)
        }
        if (aX && !XX.packGroup) return this.pipelines.set(RX, !1), console.error(`Lite: pipeline ${RX} failed`, CX), void cR(this.device, "mesh", XX.kind, CX);
        XX.failed || (XX.failed = !0, console.error(`Lite: program ${XX.id} failed`, CX, fX.join("\n"), {
          program: XX.program,
          key: XX.key
        }), cR(this.device, "mesh", XX.kind, CX, aX ? null : fX[0]))
      }
    }

    function qA(XX) {
      var RX, CX;
      const fX = null === (RX = XX.zk) || void 0 === RX || null === (CX = RX.aShaderPackItem) || void 0 === CX ? void 0 : CX.x;
      return void 0 !== fX && 0 !== (fX & MR.j)
    }
    var lA = CX(54072),
      YA = CX(54078),
      DA = CX(54085),
      IA = CX(54036);
    const wA = [0, 3, 1, 4, 2, 5];

    function HA(XX, RX, CX, fX, aX) {
      const nX = CX[0].width;
      try {
        return aX ? function(XX, RX, CX) {
          const fX = (0, IA.d)(XX, CX, CX, 6);
          for (let aX = 0; aX < 6; aX++)(0, IA.e)(XX, fX, aX, RX[wA[aX]], {
            invertY: !1
          });
          return fX.texture
        }(XX, CX, nX) : function(XX, RX, CX, fX) {
          const aX = XX.createTexture({
            label: "sink-cube",
            size: {
              width: CX,
              height: CX,
              depthOrArrayLayers: 6
            },
            format: fX,
            usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
          });
          for (let nX = 0; nX < 6; nX++) XX.queue.copyExternalImageToTexture({
            source: RX[wA[nX]]
          }, {
            texture: aX,
            origin: {
              x: 0,
              y: 0,
              z: nX
            }
          }, {
            width: CX,
            height: CX
          });
          return aX
        }(RX, CX, nX, 1 === fX ? "r8unorm" : "rgba8unorm")
      } finally {
        sA(CX)
      }
    }

    function sA(XX) {
      for (const RX of null !== XX && void 0 !== XX ? XX : []) null === RX || void 0 === RX || RX.close()
    }
    async function OA(XX) {
      const RX = [],
        CX = [];
      if (await Promise.all(XX.map(((XX, fX) => (RX[fX] = null, XX.then((XX => {
          RX[fX] = XX
        }), (XX => {
          CX.push(XX)
        })))))), CX.length > 0) throw sA(RX), CX[0];
      return RX
    }
    class gA {
      constructor(XX) {
        this.dh = XX, this.starts = [], this.lengths = [], this.used = 0, XX > 0 && (this.starts.push(0), this.lengths.push(XX))
      }
      allocate(XX) {
        const {
          starts: RX,
          lengths: CX
        } = this;
        for (let fX = 0; fX < RX.length; fX++) {
          if (CX[fX] < XX) continue;
          const aX = RX[fX];
          return CX[fX] === XX ? (RX.splice(fX, 1), CX.splice(fX, 1)) : (RX[fX] += XX, CX[fX] -= XX), this.used += XX, aX
        }
        return -1
      }
      free(XX, RX) {
        this.used -= RX;
        const CX = Math.min(XX + RX, this.dh);
        CX > XX && this.release(XX, CX - XX)
      }
      grow(XX) {
        const RX = this.dh;
        this.dh = XX, this.release(RX, XX - RX)
      }
      truncate(XX) {
        const {
          starts: RX,
          lengths: CX
        } = this;
        for (let fX = RX.length - 1; fX >= 0 && RX[fX] + CX[fX] > XX; fX--) RX[fX] >= XX ? (RX.splice(fX, 1), CX.splice(fX, 1)) : CX[fX] = XX - RX[fX];
        this.dh = XX
      }
      release(XX, RX) {
        const {
          starts: CX,
          lengths: fX
        } = this;
        let aX = 0,
          nX = CX.length;
        for (; aX < nX;) {
          const RX = aX + nX >> 1;
          CX[RX] < XX ? aX = RX + 1 : nX = RX
        }
        const AX = aX,
          oX = AX > 0 && CX[AX - 1] + fX[AX - 1] === XX,
          iX = AX < CX.length && XX + RX === CX[AX];
        oX && iX ? (fX[AX - 1] += RX + fX[AX], CX.splice(AX, 1), fX.splice(AX, 1)) : oX ? fX[AX - 1] += RX : iX ? (CX[AX] = XX, fX[AX] += RX) : (CX.splice(AX, 0, XX), fX.splice(AX, 0, RX))
      }
    }
    const EA = 256;
    class tA {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
        this.device = XX, this.onReplaced = RX, this.mergeGap = CX, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.Je = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
        const aX = Math.max(EA, Math.ceil(fX / EA) * EA);
        this.bytes = new Uint8Array(aX), this.words = new Uint32Array(this.bytes.buffer), this.Je = new gA(aX / EA)
      }
      get buffer() {
        return this.gpu ??= this.createGpu(this.bytes.byteLength)
      }
      static slotBytes(XX) {
        return Math.max(1, Math.ceil(XX / EA)) * EA
      }
      allocate(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XX;
        const fX = tA.slotBytes(XX),
          aX = fX / EA;
        let nX = this.Je.allocate(aX);
        nX < 0 && (this.grow(this.Je.dh + aX), nX = this.Je.allocate(aX));
        const AX = nX * EA;
        return this.growTo(AX + Math.max(CX, fX)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, AX, AX + fX), RX && this.bytes.set(new Uint8Array(RX.buffer, RX.byteOffset, Math.min(RX.byteLength, fX)), AX), this.markDirty(AX, AX + fX), AX
      }
      growTo(XX) {
        const RX = Math.ceil(XX / EA);
        RX > this.Je.dh && this.grow(RX)
      }
      free(XX, RX) {
        this.freed.push(XX, RX)
      }
      write(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (fX <= 0) return;
        fX <= 1024 && 0 === (3 & (XX | CX | fX)) ? this.copyWords(XX >> 2, RX.buffer, CX >> 2, fX >> 2) : this.bytes.set(new Uint8Array(RX.buffer, CX, fX), XX);
        let nX = XX + fX;
        if (aX) {
          const RX = XX + 4 * Math.ceil(fX / 4);
          this.bytes.fill(0, nX, RX), nX = RX
        }
        this.markDirty(XX, nX)
      }
      copyWords(XX, RX, CX, fX) {
        let aX = this.sourceWords.get(RX);
        aX || (aX = new Uint32Array(RX, 0, RX.byteLength >> 2), this.sourceWords.set(RX, aX));
        const nX = this.words;
        for (let AX = 0; AX < fX; AX++) nX[XX + AX] = aX[CX + AX]
      }
      move(XX, RX, CX) {
        this.bytes.copyWithin(RX, XX, XX + CX), this.markDirty(RX, RX + CX)
      }
      flush() {
        for (const RX of this.retired) this.onReplaced(RX), RX.destroy();
        this.retired.length = 0;
        const XX = this.dirtyStarts.length;
        if (XX > 0) {
          const {
            dirtyStarts: RX,
            dirtyEnds: CX,
            order: fX
          } = this;
          fX.length = XX;
          for (let oX = 0; oX < XX; oX++) fX[oX] = oX;
          XX > 1 && fX.sort(((XX, CX) => RX[XX] - RX[CX]));
          const aX = this.mergeGap;
          let nX = RX[fX[0]],
            AX = CX[fX[0]];
          for (let oX = 1; oX < XX; oX++) {
            const XX = fX[oX];
            RX[XX] - AX <= aX ? AX = Math.max(AX, CX[XX]) : (this.send(nX, AX), nX = RX[XX], AX = CX[XX])
          }
          this.send(nX, AX), RX.length = 0, CX.length = 0
        }
        this.holding = !1
      }
      Kd() {
        this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
        const XX = this.freed;
        for (let RX = 0; RX < XX.length; RX += 2) this.Je.free(XX[RX] / EA, XX[RX + 1] / EA);
        XX.length = 0
      }
      send(XX, RX) {
        this.device.queue.writeBuffer(this.gpu, XX, this.bytes.buffer, XX, RX - XX);
        for (const CX of this.replaced) {
          const fX = Math.min(RX, CX.size);
          fX > XX && this.device.queue.writeBuffer(CX, XX, this.bytes.buffer, XX, fX - XX)
        }
      }
      markDirty(XX, RX) {
        XX &= -4, RX = RX + 3 & -4, this.holding ? (this.dirtyStarts.push(XX), this.dirtyEnds.push(RX)) : this.send(XX, RX)
      }
      grow(XX) {
        const RX = this.Je.dh,
          CX = Math.max(2 * RX, XX),
          fX = new Uint8Array(CX * EA);
        fX.set(this.bytes);
        const aX = this.gpu;
        this.gpu = this.createGpu(fX.byteLength), this.bytes = fX, this.words = new Uint32Array(fX.buffer), this.Je.grow(CX), aX && (this.replaced.push(aX), this.onReplaced(aX)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, RX * EA)
      }
      createGpu(XX) {
        return this.device.createBuffer({
          label: "sink-dynamic-arena",
          size: XX,
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
        })
      }
    }

    function rA(XX) {
      return Array.isArray(XX) ? new Float32Array(XX) : XX
    }

    function Xo(XX, RX, CX, fX, aX) {
      const nX = HX(aX),
        AX = Math.min(aX, fX.byteLength);
      if (nX === AX && fX.byteOffset % 4 === 0) return void XX.queue.writeBuffer(RX, CX, fX.buffer, fX.byteOffset, nX);
      const oX = new Uint8Array(nX);
      oX.set(new Uint8Array(fX.buffer, fX.byteOffset, AX)), XX.queue.writeBuffer(RX, CX, oX)
    }

    function Ro(XX, RX, CX) {
      const fX = "linear",
        aX = "nearest";
      let nX = aX,
        AX = aX,
        oX = "nearest",
        iX = !RX;
      switch (XX) {
        case 11:
          nX = fX, AX = fX;
          break;
        case 3:
          nX = fX, AX = fX, oX = RX ? "linear" : "nearest";
          break;
        case 8:
          oX = RX ? "linear" : "nearest";
          break;
        case 4:
          break;
        case 5:
          AX = fX;
          break;
        case 6:
          AX = fX, oX = RX ? "linear" : "nearest";
          break;
        case 7:
          AX = fX, iX = !0;
          break;
        case 9:
          nX = fX;
          break;
        case 10:
          nX = fX, oX = RX ? "linear" : "nearest";
          break;
        case 2:
          nX = fX, AX = fX, CX > 1 ? (oX = "linear", iX = !1) : iX = !0;
          break;
        case 12:
          nX = fX, iX = !0;
          break;
        default:
          iX = !0
      }
      return CX > 1 && !iX ? {
        magFilter: fX,
        minFilter: fX,
        mipmapFilter: "linear",
        maxAnisotropy: CX
      } : {
        magFilter: nX,
        minFilter: AX,
        mipmapFilter: oX,
        ...iX ? {
          lodMinClamp: 0,
          lodMaxClamp: 0
        } : {}
      }
    }

    function Co(XX) {
      return 0 === XX ? "clamp-to-edge" : 2 === XX ? "mirror-repeat" : "repeat"
    }
    class fo {
      constructor(XX, RX) {
        let {
          vertexArena: CX = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.engine = XX, this.device = RX, this.buffers = new WeakMap, this.e_ = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.atlasBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = CX ? this.createArena() : null
      }
      createArena() {
        return new tA(this.device, (XX => {
          var RX;
          null === (RX = this.onDestroy) || void 0 === RX || RX.call(this, XX), this.gpuBuffersVersion++
        }))
      }
      rebind(XX, RX) {
        this.engine = XX, this.device = RX, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.atlasBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
        for (const CX of this.liveUploads) CX.rebind();
        for (const CX of this.rebindWaiters.splice(0)) CX()
      }
      flushUploads() {
        var XX;
        null === (XX = this.arena) || void 0 === XX || XX.flush()
      }
      endUploadFrame() {
        var XX;
        null === (XX = this.arena) || void 0 === XX || XX.Kd()
      }
      vertexBufferCreated(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CX ? "sink-dynamic-vertices" : "sink-vertices";
        this.bufferDeleted(XX);
        const aX = rA(RX);
        XX.dh = aX.byteLength, this.buffers.set(XX, {
          gpu: null,
          slot: -1,
          slotBytes: 0,
          size: 0,
          arena: CX && null !== this.arena,
          pending: aX,
          ownsPending: !1,
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
          label: fX
        })
      }
      vertexBufferUpdated(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 ? arguments[3] : void 0;
        const aX = this.buffers.get(XX);
        if (!aX) return;
        const nX = rA(RX),
          AX = void 0 === fX ? nX.byteLength : Math.min(fX, nX.byteLength);
        this.update(aX, nX, CX, AX)
      }
      vertexBufferFloatsUpdated(XX, RX, CX, fX) {
        const aX = this.buffers.get(XX);
        if (!aX) return;
        const nX = CX * Float32Array.BYTES_PER_ELEMENT,
          AX = (fX - CX) * Float32Array.BYTES_PER_ELEMENT;
        aX.slot >= 0 && AX > 0 && nX + AX <= aX.size ? this.writeSlot(aX, nX, RX, RX.byteOffset + nX, AX, !1) : aX.gpu && AX > 0 && nX + AX <= aX.gpu.size ? this.device.queue.writeBuffer(aX.gpu, nX, RX.buffer, RX.byteOffset + nX, AX) : this.update(aX, RX.subarray(CX, fX), nX, AX)
      }
      indexBufferCreated(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
        this.bufferDeleted(XX);
        const fX = function(XX) {
          if (XX instanceof Uint16Array || XX instanceof Uint32Array) return XX;
          for (let RX = 0; RX < XX.length; RX++)
            if (XX[RX] >= 65535) return new Uint32Array(XX);
          return new Uint16Array(XX)
        }(RX);
        XX.is32Bits = 4 === fX.BYTES_PER_ELEMENT, XX.dh = fX.byteLength, this.buffers.set(XX, {
          gpu: null,
          slot: -1,
          slotBytes: 0,
          size: 0,
          arena: !1,
          pending: fX,
          ownsPending: fX !== RX,
          usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
          label: CX
        })
      }
      bufferDeleted(XX) {
        const RX = this.buffers.get(XX);
        null !== RX && void 0 !== RX && RX.gpu ? (this.destroyBuffer(RX.gpu), this.gpuBuffersVersion++) : RX && RX.slot >= 0 && (this.arena.free(RX.slot, RX.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(XX)
      }
      update(XX, RX, CX, fX) {
        if (XX.slot >= 0) this.updateSlot(XX, RX, CX, fX);
        else if (XX.gpu) {
          if (CX + HX(fX) > XX.gpu.size) {
            const RX = this.device.createBuffer({
                label: XX.label,
                size: HX(Math.max(2 * XX.gpu.size, CX + fX)),
                usage: XX.usage | GPUBufferUsage.COPY_SRC
              }),
              aX = this.device.createCommandEncoder();
            aX.copyBufferToBuffer(XX.gpu, 0, RX, 0, XX.gpu.size), this.device.queue.submit([aX.finish()]), this.destroyBuffer(XX.gpu), this.gpuBuffersVersion++, XX.gpu = RX
          }
          Xo(this.device, XX.gpu, CX, RX, fX)
        } else {
          const nX = new Uint8Array(RX.buffer, RX.byteOffset, fX),
            AX = XX.pending;
          if (AX && XX.ownsPending && CX + fX <= AX.byteLength) new Uint8Array(AX.buffer, AX.byteOffset, AX.byteLength).set(nX, CX);
          else if (AX && 0 === CX && fX === AX.byteLength && RX.byteLength === fX) XX.pending = RX, XX.ownsPending = !1;
          else {
            var aX;
            const RX = new Uint8Array(Math.max(null !== (aX = null === AX || void 0 === AX ? void 0 : AX.byteLength) && void 0 !== aX ? aX : 0, CX + fX));
            AX && RX.set(new Uint8Array(AX.buffer, AX.byteOffset, AX.byteLength)), RX.set(nX, CX), XX.pending = RX, XX.ownsPending = !0
          }
        }
      }
      updateSlot(XX, RX, CX, fX) {
        const aX = this.arena;
        CX + HX(fX) > XX.size && (XX.size = HX(Math.max(2 * XX.size, CX + fX)), aX.growTo(XX.slot + XX.size), this.gpuBuffersVersion++), 0 === fX ? this.writeSlot(XX, CX, no, 0, 4, !1) : this.writeSlot(XX, CX, RX, RX.byteOffset, fX, !0)
      }
      writeSlot(XX, RX, CX, fX, aX, nX) {
        const AX = RX + (nX ? HX(aX) : aX);
        AX > XX.slotBytes && this.moveSlot(XX, AX), this.arena.write(XX.slot + RX, CX, fX, aX, nX)
      }
      moveSlot(XX, RX) {
        const CX = this.arena,
          fX = tA.slotBytes(Math.max(RX, Math.min(2 * XX.slotBytes, XX.size))),
          aX = CX.allocate(fX, null, XX.size);
        CX.move(XX.slot, aX, XX.slotBytes), CX.free(XX.slot, XX.slotBytes), XX.slot = aX, XX.slotBytes = fX, this.gpuBuffersVersion++
      }
      cover(XX, RX) {
        const CX = this.buffers.get(XX);
        if (!CX || CX.slot < 0) return !1;
        const fX = Math.min(RX, CX.size);
        return !(fX <= CX.slotBytes) && (this.moveSlot(CX, fX), !0)
      }
      destroyBuffer(XX) {
        var RX;
        null === (RX = this.onDestroy) || void 0 === RX || RX.call(this, XX), XX.destroy()
      }
      gpuBuffer(XX) {
        const RX = this.buffers.get(XX);
        if (!RX) return null;
        if (RX.slot >= 0) return this.arena.buffer;
        if (RX.arena && RX.pending) {
          const XX = RX.pending,
            CX = this.arena;
          return RX.size = HX(XX.byteLength), RX.slotBytes = tA.slotBytes(function(XX) {
            const RX = new Uint8Array(XX.buffer, XX.byteOffset, XX.byteLength);
            let CX = RX.length;
            if (XX.byteOffset % 4 === 0) {
              for (; CX % 4 !== 0 && 0 === RX[CX - 1];) CX--;
              if (CX % 4 === 0) {
                const RX = new Uint32Array(XX.buffer, XX.byteOffset, CX / 4);
                let fX = RX.length;
                for (; fX > 0 && 0 === RX[fX - 1];) fX--;
                CX = 4 * fX
              }
            }
            for (; CX > 0 && 0 === RX[CX - 1];) CX--;
            return CX
          }(XX)), RX.slot = CX.allocate(RX.slotBytes, XX, RX.size), RX.pending = null, CX.buffer
        }
        if (!RX.gpu && RX.pending) {
          const XX = RX.pending;
          RX.gpu = this.device.createBuffer({
            label: RX.label,
            size: HX(XX.byteLength),
            usage: RX.usage
          }), Xo(this.device, RX.gpu, 0, XX, XX.byteLength), RX.pending = null
        }
        return RX.gpu
      }
      gpuOffset(XX) {
        var RX, CX;
        const fX = null !== (RX = null === (CX = this.buffers.get(XX)) || void 0 === CX ? void 0 : CX.slot) && void 0 !== RX ? RX : -1;
        return fX < 0 ? 0 : fX
      }
      gpuEnd(XX) {
        var RX, CX;
        const fX = this.buffers.get(XX);
        return fX ? fX.slot >= 0 ? fX.slot + fX.size : null !== (RX = null === (CX = fX.gpu) || void 0 === CX ? void 0 : CX.size) && void 0 !== RX ? RX : 0 : 0
      }
      vertexInput(XX, RX, CX) {
        var fX, aX, nX, AX;
        return null !== (fX = null !== (aX = CX && this.modelInput(CX, RX)) && void 0 !== aX ? aX : null === (nX = null !== (AX = this.e_.get(XX)) && void 0 !== AX ? AX : this.batchUploads.get(XX)) || void 0 === nX ? void 0 : nX.inputs[RX]) && void 0 !== fX ? fX : null
      }
      modelInput(XX, RX) {
        const CX = this.geometrySlot(XX);
        let fX = CX.inputs.get(RX);
        if (void 0 === fX) {
          const aX = XX.vertexAttributes.find((XX => XX.kind === RX));
          fX = aX ? new GR(this.modelKey(CX, aX.data, !1), aX.offset, aX.stride, aX.components, !1, aX.glType, aX.isNormalized) : null, CX.inputs.set(RX, fX)
        }
        return fX
      }
      modelIndex(XX) {
        return XX.indexData && this.modelKey(this.geometrySlot(XX), XX.indexData, !0)
      }
      geometrySlot(XX) {
        var RX;
        let CX = XX.gpu[pX.d.lite];
        if ((null === (RX = CX) || void 0 === RX ? void 0 : RX.epoch) !== this.epoch) {
          const RX = new Map,
            fX = () => {
              for (const XX of RX.values()) this.bufferDeleted(XX)
            },
            aX = XX => {
              const CX = RX.get(XX);
              CX && this.vertexBufferUpdated(CX, XX)
            };
          CX = {
            keys: RX,
            inputs: new Map,
            release: fX,
            updated: aX,
            epoch: this.epoch
          }, XX.gpu[pX.d.lite] = CX
        }
        return CX
      }
      modelKey(XX, RX, CX) {
        let fX = XX.keys.get(RX);
        if (!fX) {
          if (CX) {
            const XX = {
              dh: 0,
              is32Bits: !1
            };
            this.indexBufferCreated(XX, RX, "model-indices"), fX = XX
          } else fX = {
            dh: 0
          }, this.vertexBufferCreated(fX, RX, !1, "model-vertices");
          XX.keys.set(RX, fX)
        }
        return fX
      }
      indexFormat(XX) {
        return XX.is32Bits ? "uint32" : "uint16"
      }
      get texturesLoading() {
        return this.pending
      }
      releaseSlot(XX, RX) {
        --XX.refs > 0 || (this.releaseTexture(XX), sA(XX.images), null !== RX && this.textures.delete(RX))
      }
      load(XX, RX) {
        const {
          epoch: CX
        } = this, fX = RX.decoded = async function(XX) {
          if ("cube" === XX.kind) return async function(XX) {
            if (6 !== XX.length) throw new Error(`${XX.length} files where six faces were expected`);
            const RX = await OA(XX.map((XX => rX(XX)))),
              CX = RX[0].width;
            return OA(RX.map((async XX => {
              if (XX.width === CX && XX.height === CX) return XX;
              try {
                return await createImageBitmap(XX, {
                  ...EX,
                  resizeWidth: CX,
                  resizeHeight: CX
                })
              } finally {
                XX.close()
              }
            })))
          }(XX.files);
          if ("data" === XX.kind && XX.data) return [await createImageBitmap(new Blob([XX.data]), EX)];
          return [await rX(ao(XX))]
        }(XX.source).then((XX => {
          0 === RX.refs || CX !== this.epoch ? sA(XX) : RX.images = XX
        }));
        this.track(RX, ao(XX.source), fX, (() => {
          RX.wanted && !RX.failed && RX.refs > 0 && this.upload(XX, RX)
        }))
      }
      canvasUpdated(XX, RX, CX) {
        const {
          state: fX
        } = this.textureSlot(XX);
        fX.dynamicSource = {
          invertY: RX,
          premultiplied: CX
        }, fX.dynamic && this.pushDynamic(XX.source, fX)
      }
      async atlasArrays(XX) {
        const {
          device: RX,
          epoch: CX
        } = this;
        let fX;
        try {
          fX = await RR(RX, XX)
        } catch (nX) {
          if (CX === this.epoch) {
            if (!LR(RX)) throw nX;
            await new Promise((XX => {
              this.rebindWaiters.push(XX)
            }))
          }
          return this.atlasArrays(XX)
        }
        if (fX.forEach(((RX, CX) => {
            this.atlasSources.has(RX) || this.atlasSources.set(RX, {
              sources: XX,
              index: CX,
              stride: fX[0].layers
            })
          })), CX !== this.epoch) return fX;
        const aX = (0, lA.e)(this.engine, {
          magFilter: "nearest",
          minFilter: "nearest",
          mipmapFilter: "linear",
          addressModeU: "repeat",
          addressModeV: "repeat"
        });
        for (const AX of fX) this.atlasBindings.has(AX) || this.atlasBindings.set(AX, {
          view: AX.texture.createView({
            dimension: "2d-array"
          }),
          sampler: aX
        });
        return fX
      }
      boundTexture(XX) {
        const RX = this.atlasBindings.get(XX);
        if (RX) return RX;
        const CX = this.atlasSources.get(XX);
        if (CX) return this.rebuildAtlas(XX, CX), null;
        const fX = XX;
        if (fX.released) return null;
        const aX = this.textureSlot(fX, !0),
          {
            state: nX
          } = aX;
        if (!nX.view && (nX.wanted = !0, nX.loading || nX.failed || this.upload(fX, nX), !nX.view)) return null;
        const AX = this.chosenSampler(fX, aX),
          oX = aX.bound;
        return oX && oX.view === nX.view && oX.sampler === AX ? oX : (aX.bound = {
          view: nX.view,
          sampler: AX
        }, aX.bound)
      }
      rebuildAtlas(XX, RX) {
        let {
          sources: CX,
          index: fX,
          stride: aX
        } = RX;
        if (this.atlasRebuilds.has(XX)) return;
        this.atlasRebuilds.add(XX);
        const {
          epoch: nX
        } = this;
        this.atlasArrays(CX).then((RX => {
          RX[0].layers === aX && RX[fX] ? nX === this.epoch && this.atlasBindings.set(XX, this.atlasBindings.get(RX[fX])) : console.error(`Lite: the new device splits the atlas ${tX(CX.urls[0])} into other arrays than its materials read`)
        }), (XX => {
          console.error(`Lite: could not build the atlas ${tX(CX.urls[0])} again on a new device`, XX)
        }))
      }
      textureLoaded(XX) {
        var RX, CX;
        return null !== (RX = null === (CX = this.heldSlot(XX)) || void 0 === CX ? void 0 : CX.state.decoded) && void 0 !== RX ? RX : null
      }
      textureFailed(XX) {
        var RX;
        return !0 === (null === (RX = this.heldSlot(XX)) || void 0 === RX ? void 0 : RX.state.failed)
      }
      heldSlot(XX) {
        const RX = XX.gpu[pX.d.lite];
        return (null === RX || void 0 === RX ? void 0 : RX.epoch) === this.epoch ? RX : void 0
      }
      chosenSampler(XX, RX) {
        const {
          samplingMode: CX,
          wrapU: fX,
          wrapV: aX
        } = XX.sampler, nX = RX.state.hasMips, AX = function(XX, RX) {
          const {
            bilinear: CX,
            trilinear: fX
          } = pX.e;
          return !RX && XX !== CX || 11 !== XX && XX !== fX && XX !== CX ? 1 : 4
        }(CX, nX), oX = RX.sampler;
        if (oX && oX.samplingMode === CX && oX.hasMips === nX && oX.anisotropy === AX && oX.wrapU === fX && oX.wrapV === aX) return oX.sampler;
        const iX = this.samplerFor(CX, nX, AX, fX, aX);
        return RX.sampler = {
          samplingMode: CX,
          hasMips: nX,
          anisotropy: AX,
          wrapU: fX,
          wrapV: aX,
          sampler: iX
        }, iX
      }
      releaseTexture(XX) {
        var RX, CX;
        XX.view && (null === (CX = this.onDestroy) || void 0 === CX || CX.call(this, XX.view));
        null === (RX = XX.destroy) || void 0 === RX || RX.call(XX)
      }
      textureSlot(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const CX = XX.gpu[pX.d.lite];
        if ((null === CX || void 0 === CX ? void 0 : CX.epoch) === this.epoch) return CX;
        const fX = function(XX) {
          let {
            source: RX,
            sampler: CX
          } = XX;
          return "canvas" === RX.kind ? null : `${RX.kind}|${ao(RX)}|${CX.noMipmap}|${CX.samplingMode}|${CX.invertY}`
        }(XX);
        let aX = null === fX ? void 0 : this.textures.get(fX);
        var nX;
        aX || (aX = {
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
          dynamicSource: null !== (nX = null === CX || void 0 === CX ? void 0 : CX.state.dynamicSource) && void 0 !== nX ? nX : null
        }, null !== fX && (this.textures.set(fX, aX), this.load(XX, aX), RX && !CX && this.firstBindDecodes++));
        aX.refs++;
        const AX = aX,
          {
            epoch: oX
          } = this,
          iX = {
            state: aX,
            bound: null,
            sampler: null,
            release: () => {
              oX === this.epoch && this.releaseSlot(AX, fX)
            },
            epoch: oX
          };
        return XX.gpu[pX.d.lite] = iX, iX
      }
      samplerFor(XX, RX, CX, fX, aX) {
        const nX = `${XX}|${RX}|${CX}|${fX}|${aX}`;
        let AX = this.samplers.get(nX);
        if (!AX) {
          const oX = {
            ...Ro(XX, RX, CX),
            addressModeU: Co(fX),
            addressModeV: Co(aX)
          };
          AX = (0, lA.e)(this.engine, oX), this.samplers.set(nX, AX)
        }
        return AX
      }
      upload(XX, RX) {
        const {
          source: CX,
          sampler: fX
        } = XX;
        RX.hasMips = !fX.noMipmap, "canvas" === CX.kind ? this.createDynamic(CX, RX) : "cube" === CX.kind ? this.uploadCube(RX, CX.luminance) : this.uploadImage(RX, !0 === fX.invertY, CX.url)
      }
      uploadImage(XX, RX, CX) {
        const [fX] = XX.images;
        XX.images = null;
        const {
          epoch: aX
        } = this, nX = (0, YA.d)(this.engine, fX, {
          mipMaps: XX.hasMips,
          invertY: RX,
          srgb: !1
        }).then((RX => {
          fX.close(), 0 !== XX.refs && aX === this.epoch ? (XX.view = RX.view, XX.destroy = RX.texture.destroy.bind(RX.texture)) : RX.texture.destroy()
        }));
        this.track(XX, CX, nX)
      }
      track(XX, RX, CX, fX) {
        const {
          epoch: aX
        } = this;
        XX.loading = !0, this.pending++, CX.catch((CX => {
          aX === this.epoch && (XX.failed = !0, console.warn(`Lite: could not load texture ${tX(RX)}`, CX))
        })).finally((() => {
          aX === this.epoch && (XX.loading = !1, this.pending--, null === fX || void 0 === fX || fX())
        }))
      }
      uploadCube(XX, RX) {
        const CX = XX.images;
        XX.images = null;
        const fX = HA(this.engine, this.device, CX, (0, pX.s)(RX), XX.hasMips);
        XX.view = fX.createView({
          dimension: "cube"
        }), XX.destroy = () => {
          fX.destroy()
        }
      }
      createDynamic(XX, RX) {
        const {
          canvas: CX
        } = XX, fX = (0, DA.d)(this.engine, Math.max(1, CX.width), Math.max(1, CX.height), {
          mipMaps: RX.hasMips,
          srgb: !1
        });
        RX.dynamic = fX, RX.view = fX.view, RX.destroy = () => {
          fX.texture.destroy()
        }, this.pushDynamic(XX, RX)
      }
      pushDynamic(XX, RX) {
        const CX = RX.dynamicSource,
          fX = RX.dynamic,
          {
            canvas: aX
          } = XX;
        if (CX && fX && 0 !== aX.width && 0 !== aX.height) return aX.width !== fX.width || aX.height !== fX.height ? (this.releaseTexture(RX), RX.dynamic = null, RX.view = null, void this.createDynamic(XX, RX)) : void(0, DA.g)(this.engine, fX, aX, {
          invertY: CX.invertY,
          premultiplyAlpha: CX.premultiplied
        })
      }
    }

    function ao(XX) {
      return "cube" === XX.kind ? XX.rootUrl : "canvas" === XX.kind ? "canvas" : XX.url
    }
    const no = new Uint8Array(4);
    var Ao = CX(40362);

    function oo(XX) {
      const RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
      XX._colorAttachment.storeOp = XX._targetSignature._sampleCount > 1 ? RX : "store";
      const CX = XX._renderPassDescriptor.depthStencilAttachment;
      CX && (CX.depthStoreOp = RX, CX.stencilStoreOp && (CX.stencilStoreOp = RX))
    }
    var io = CX(39263),
      Lo = CX(38761),
      co = CX(38851),
      ho = CX(41346);
    const Po = new Float64Array([1, 1, 1]),
      Go = new Float64Array([0, 1, 0]),
      No = new Float64Array(4),
      eo = new Float32Array(16),
      bo = new Float64Array(3),
      Qo = new Float64Array(4);

    function To(XX, RX, CX) {
      XX.fov = RX.fov, XX.near = RX.near, XX.far = RX.far, XX.renderWidth = CX.renderWidth, XX.renderHeight = CX.renderHeight, (0, co.r)(RX.holderRotation, 0, No, 0), (0, co.d)(Po, 0, No, 0, RX.holderPosition, 0, eo);
      const fX = RX.pE;
      bo[0] = fX[0], bo[1] = fX[1], bo[2] = fX[2] + 1;
      const aX = XX.viewMatrix;
      (0, co.k)(fX, bo, Go, aX), (0, co.g)(aX, 0, aX), (0, co.o)(aX, eo, 0, aX), (0, co.g)(aX, 0, aX);
      const nX = XX.worldMatrix;
      (0, co.g)(aX, 0, nX), XX.eye[0] = nX[12], XX.eye[1] = nX[13], XX.eye[2] = nX[14], Qo[0] = XX.fov, Qo[1] = XX.renderWidth / XX.renderHeight, Qo[2] = XX.near, Qo[3] = XX.far, (0, co.p)(Qo, XX.projectionMatrix), (0, co.o)(aX, XX.projectionMatrix, 0, XX.viewProjectionMatrix), (0, ho.g)(XX.viewProjectionMatrix, XX.frustum)
    }

    function uo(XX, RX) {
      let CX = XX.frustumPlanes;
      CX || (CX = XX.frustumPlanes = Array.from({
        length: 6
      }, (() => new io.b(0, 0, 0, 0))));
      for (let fX = 0; fX < 6; fX++) {
        const XX = CX[fX].normal;
        XX._x = RX[4 * fX], XX._y = RX[4 * fX + 1], XX._z = RX[4 * fX + 2], XX._isDirty = !0, CX[fX].d = RX[4 * fX + 3]
      }
    }

    function jo(XX, RX) {
      const CX = RX.clearColor;
      XX.clearColour[0] = CX.r, XX.clearColour[1] = CX.g, XX.clearColour[2] = CX.b, XX.clearColour[3] = CX.a;
      const fX = RX.ambientColor;
      XX.ambientColour[0] = fX.r, XX.ambientColour[1] = fX.g, XX.ambientColour[2] = fX.b, XX.animationRatio = RX.animationRatio, XX.frameId = RX.frameId, XX.version++
    }

    function So(XX) {
      const RX = XX.model.view;
      return RX.animTick = (0, Lo.f)(), RX.timeMs = performance.now(), jo(RX, XX.fe), XX.model.update(RX.frameId), RX
    }

    function zo(XX) {
      const RX = XX.fe,
        {
          view: CX,
          ZE: fX
        } = XX.model;
      return To(CX, fX, RX.gG()), RX.onBeforeRenderObservable.notifyObservers(RX), uo(RX, CX.frustum), RX.onBeforeCameraRenderObservable.notifyObservers(RX.activeCamera), So(XX)
    }
    var Wo = CX(38807),
      Zo = CX(38926),
      Jo = CX(39319);

    function po(XX) {
      var RX, CX;
      const fX = (0, ZX.cb)(XX);
      if (!fX || fX.diffuseTexture && (0, Jo.h)(XX)) return null;
      const aX = null === (RX = (0, ZX.A)(fX, zX.k.name)) || void 0 === RX ? void 0 : RX.state,
        nX = null === (CX = (0, ZX.A)(fX, fA.d.name)) || void 0 === CX ? void 0 : CX.state,
        AX = new Float32Array(16);
      return function(XX, RX, CX, fX) {
        var aX, nX;
        const AX = mf;
        fX.set(XX.diffuseColor, AX.diffuse), fX[AX.diffuse + 3] = XX.alpha, fX.set(XX.ambientColor, AX.ambientAndCutoff), fX[AX.ambientAndCutoff + 3] = XX.alphaCutOff, fX.set(XX.emissiveColor, AX.emissiveAndLevel), fX[AX.emissiveAndLevel + 3] = null !== (aX = null === (nX = XX.diffuseTexture) || void 0 === nX ? void 0 : nX.level) && void 0 !== aX ? aX : 1, null !== RX && void 0 !== RX && RX.animDataPerTex ? (fX[AX.anim + 1] = Lo.b, fX[AX.anim + 2] = RX.animDataPerTex.length / 3 - 1) : CX && (fX[AX.anim + 1] = CX.numAnimStates, fX[AX.anim + 2] = CX.ticksPerAnimState)
      }(fX, aX, nX, AX), {
        model: fX,
        atlas: aX,
        texture: aX ? "atlas" : fX.diffuseTexture ? "single" : "none",
        animated: aX ? !!aX.animDataPerTex : !!nX,
        liquid: (0, Jo.j)(XX),
        customRenderMat: (0, Jo.h)(XX),
        uniformData: AX
      }
    }
    var Bo = CX(4009);
    class Vo {
      constructor(XX) {
        this.units = XX, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
      }
      get ready() {
        return this.bufferReady && (!this.twin || this.twinReady)
      }
      destroy() {
        var XX;
        this.buffer.destroy(), null === (XX = this.twin) || void 0 === XX || XX.destroy()
      }
    }
    class Mo {
      constructor(XX, RX) {
        this.arena = XX, this.Je = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.Je = new gA(RX);
        const CX = new Vo(RX);
        CX.buffer = this.createBuffer(CX, !1), this.backings.push(CX), this.refresh()
      }
      get dh() {
        return this.Je.dh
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
        let XX = 0;
        for (const RX of this.backings) XX += RX.units * (this.arena.unitBytes + (RX.twin ? this.arena.twinUnitBytes : 0));
        return XX
      }
      holds(XX) {
        return XX.start + XX.length <= this.usable
      }
      lost(XX) {
        return this.dropped || XX.start + XX.length > this.dh
      }
      write(XX, RX) {
        const {
          device: CX,
          unitBytes: fX
        } = this.arena;
        for (const aX of this.backings) {
          const nX = (aX.units - XX.start) * fX;
          nX > 0 && CX.queue.writeBuffer(aX.buffer, XX.start * fX, RX, 0, Math.min(RX.byteLength, nX))
        }
      }
      writeLight(XX, RX) {
        const {
          device: CX,
          twinUnitBytes: fX,
          verticesPerUnit: aX
        } = this.arena, {
          light: nX,
          count: AX
        } = this.arena.twinLight(RX, Math.min(RX.length, XX.length * aX));
        for (const oX of this.backings) {
          oX.twin || (oX.twin = this.createBuffer(oX, !0));
          const RX = (oX.units - XX.start) * aX;
          RX > 0 && CX.queue.writeBuffer(oX.twin, XX.start * fX, nX, 0, Math.min(AX, RX))
        }
      }
      grow(XX) {
        this.arena.assertNotDrawing();
        const {
          device: RX,
          unitBytes: CX,
          label: fX
        } = this.arena, aX = this.backings[this.backings.length - 1], nX = new Vo(XX), AX = RX.createCommandEncoder({
          label: `${fX}-grow`
        });
        nX.buffer = this.createBuffer(nX, !1), AX.copyBufferToBuffer(aX.buffer, 0, nX.buffer, 0, aX.units * CX), aX.twin && (nX.twin = this.createBuffer(nX, !0), AX.copyBufferToBuffer(aX.twin, 0, nX.twin, 0, aX.units * this.arena.twinUnitBytes)), RX.queue.submit([AX.finish()]), this.backings.push(nX), this.Je.grow(XX)
      }
      retire() {
        this.dropped = !0, this.refresh()
      }
      drop() {
        if (!this.dropped) {
          this.dropped = !0;
          for (const XX of this.backings) XX.destroy();
          this.refresh(), this.arena.remove(this)
        }
      }
      createBuffer(XX, RX) {
        const {
          device: CX,
          unitBytes: fX,
          twinUnitBytes: aX,
          usage: nX,
          label: AX
        } = this.arena;
        CX.pushErrorScope("out-of-memory");
        const oX = CX.createBuffer({
          label: RX ? `${AX}-light` : AX,
          size: XX.units * (RX ? aX : fX),
          usage: (RX ? this.arena.twinUsage : nX) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
        });
        return this.arena.awaitingVerdict++, CX.popErrorScope().then((CX => {
          this.arena.awaitingVerdict--, this.settle(XX, RX, !CX, !0)
        }), (CX => {
          this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${AX} buffer, taken as failed: ${String(CX)}`), this.settle(XX, RX, !1, !1)
        })), oX
      }
      settle(XX, RX, CX, fX) {
        const aX = this.backings.indexOf(XX);
        if (!(this.dropped || aX < 0)) {
          if (!CX) {
            if (fX && this.arena.ranOutOfMemory(XX.units, XX.units * (RX ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === aX) return void this.drop();
            for (const XX of this.backings.splice(aX)) XX.destroy();
            return this.Je.truncate(this.backings[aX - 1].units), this.growable = !1, void this.promote()
          }
          RX ? XX.twinReady = !0 : (XX.bufferReady = !0, this.arena.allocatedBuffer(XX.units)), this.promote()
        }
      }
      promote() {
        const {
          backings: XX
        } = this;
        let RX = 0;
        for (; RX + 1 < XX.length && XX[RX].ready && XX[RX + 1].ready;) RX++;
        for (const CX of XX.splice(0, RX)) CX.destroy();
        this.refresh()
      }
      refresh() {
        const XX = this.backings[0];
        this.buffer = XX.buffer, this.twin = XX.twinReady ? XX.twin : null, this.usable = !this.dropped && XX.bufferReady ? XX.units : 0
      }
    }
    class Uo {
      constructor(XX, RX, CX, fX) {
        let {
          verticesPerUnit: aX = 1,
          twinUsage: nX = GPUBufferUsage.VERTEX
        } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.device = XX, this.unitBytes = RX, this.usage = CX, this.label = fX, this.pages = [], this.vd = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, UR.b)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), RX % 4 !== 0) throw new Error(`${fX}: ${RX}-byte units cannot keep every range four-byte aligned`);
        this.verticesPerUnit = aX, this.twinUsage = nX, this.twinValueBytes = aX > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * aX
      }
      twinLight(XX, RX) {
        if (4 === this.twinValueBytes) return this.widened.length < RX && (this.widened = new Float32Array(Math.max(RX, 2 * this.widened.length))), this.widened.set(XX.subarray(0, RX)), {
          light: this.widened,
          count: RX
        };
        const CX = RX % this.verticesPerUnit;
        if (0 === CX) return {
          light: XX,
          count: RX
        };
        const fX = RX - CX + this.verticesPerUnit;
        return this.padded.length < fX && (this.padded = new Uint16Array(Math.max(fX, 2 * this.padded.length))), this.padded.set(XX.subarray(0, RX)), this.padded.fill(0, RX, fX), {
          light: this.padded,
          count: fX
        }
      }
      allocate(XX) {
        if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), XX > this.limit) return null;
        this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
        for (const aX of this.pages) {
          const RX = aX.Je.allocate(XX);
          if (RX >= 0) return {
            page: aX,
            start: RX,
            length: XX
          }
        }
        const RX = this.pages[this.pages.length - 1];
        if (null !== RX && void 0 !== RX && RX.canGrow) {
          const CX = Math.min(this.ceiling, Math.max(2 * RX.dh, RX.dh + XX));
          if (CX - RX.dh >= XX) return RX.grow(CX), {
            page: RX,
            start: RX.Je.allocate(XX),
            length: XX
          }
        }
        RX && RX !== this.pages[0] && 0 === RX.Je.used && RX.drop();
        const CX = Math.floor(1048576 / this.unitBytes),
          fX = new Mo(this, Math.max(XX, Math.min(this.ceiling, CX)));
        return this.pages.push(fX), {
          page: fX,
          start: fX.Je.allocate(XX),
          length: XX
        }
      }
      free(XX) {
        this.assertNotDrawing();
        const {
          page: RX
        } = XX;
        RX.Je.free(XX.start, XX.length), 0 === RX.Je.used && RX !== this.pages[0] && RX !== this.pages[this.pages.length - 1] && RX.drop()
      }
      retire() {
        for (const XX of this.pages) XX.retire()
      }
      remove(XX) {
        const RX = this.pages.indexOf(XX);
        RX >= 0 && this.pages.splice(RX, 1)
      }
      ranOutOfMemory(XX, RX) {
        this.warnOnce("outOfMemory", `out of GPU memory for a ${RX}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, XX), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, XX) / 2));
        const CX = performance.now();
        CX >= this.shortageUntil && (this.forgetFailedAt = CX + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = CX + 1e3)
      }
      allocatedBuffer(XX) {
        XX >= this.failed && (this.failed = 1 / 0);
        const RX = Math.min(2 * XX, Math.floor((XX + this.failed) / 2));
        this.ceiling = Math.min(this.limit, Math.max(this.ceiling, RX))
      }
      stats() {
        let XX = 0,
          RX = 0,
          CX = 0,
          fX = 0;
        for (const aX of this.pages) XX += aX.dh, RX += aX.Je.used, CX += aX.hasTwin ? aX.dh * this.twinUnitBytes : 0, fX += aX.allocatedBytes;
        return {
          pages: this.pages.length,
          capacityBytes: XX * this.unitBytes,
          usedBytes: RX * this.unitBytes,
          twinBytes: CX,
          allocatedBytes: fX
        }
      }
      assertNotDrawing() {}
      pageLimit() {
        const {
          maxBufferSize: XX,
          maxStorageBufferBindingSize: RX
        } = this.device.limits;
        let CX = Math.floor(Math.min(67108864, XX) / this.unitBytes);
        return this.usage & GPUBufferUsage.STORAGE && (CX = Math.min(CX, Math.floor(RX / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (CX = Math.min(CX, Math.floor(RX / this.twinUnitBytes))), CX
      }
    }
    const Fo = 16383;

    function xo(XX, RX, CX, fX, aX) {
      let nX = 0;
      for (let AX = CX; AX < fX; AX += Fo) XX.drawIndexed(6 * Math.min(Fo, fX - AX), 1, 0, RX + 4 * AX, aX), nX++;
      return nX
    }
    class yo {
      constructor(XX, RX) {
        this.recordsGroup = RX, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
        const CX = sR.g.strideWithoutAtlas;
        this.vertexArena = new Uo(XX, CX, GPUBufferUsage.VERTEX, `terrain-vertices-${CX}`), this.quadArena = new Uo(XX, Zo.c, GPUBufferUsage.STORAGE, "terrain-quads", {
          verticesPerUnit: 4,
          twinUsage: GPUBufferUsage.STORAGE
        });
        const fX = (0, OR.e)(new Uint16Array(98298), Fo);
        this.quadPattern = XX.createBuffer({
          label: "terrain-quad-pattern",
          size: fX.byteLength,
          usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
        }), XX.queue.writeBuffer(this.quadPattern, 0, fX)
      }
      retire() {
        this.vertexArena.retire(), this.quadArena.retire()
      }
      set(XX, RX) {
        const CX = RX.packedVertices,
          fX = CX ? this.quadArena.allocate(XX.faceCount) : this.vertexArena.allocate(XX.vertexCount);
        if (!fX) return !1;
        XX.vertices = fX;
        const aX = CX ? new Uint8Array(CX.buffer, CX.byteOffset, CX.byteLength) : new Uint8Array(RX.vertices);
        return fX.page.write(fX, aX), !0
      }
      setLight(XX, RX) {
        const {
          vertices: CX
        } = XX;
        CX && 0 !== RX.length && CX.page.live && (RX.length < XX.vertexCount ? CX.page.arena.warnOnce("shortLight", `a part's ${RX.length} light values are fewer than its ${XX.vertexCount} vertices, so its light is left as it was`) : (CX.page.writeLight(CX, RX), XX.lit = !0))
      }
      lightFullSky(XX, RX) {
        this.fullSky.length < RX && (this.fullSky = new Uint16Array(Math.max(RX, 4096)).fill(Bo.k));
        for (const CX of XX) {
          const XX = CX.vertices;
          XX.page.live && (XX.page.writeLight(XX, this.fullSky), CX.lit = !0)
        }
      }
      backed(XX) {
        const {
          vertices: RX
        } = XX;
        return !!RX && RX.page.holds(RX)
      }
      lost(XX) {
        const {
          vertices: RX
        } = XX;
        return !!RX && RX.page.lost(RX)
      }
      release(XX) {
        XX.vertices && XX.vertices.page.arena.free(XX.vertices), XX.vertices = null, XX.lit = !1
      }
      setDrawing(XX) {
        this.forgetBound()
      }
      draw(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : RX.faceCount;
        const nX = RX.vertices,
          AX = nX.page,
          oX = CX ? AX.twin : null;
        if (!AX.holds(nX) || CX && !oX) return 0;
        const {
          verticesPerUnit: iX
        } = AX.arena;
        let LX = nX.start * iX;
        this.boundPattern || (XX.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
        const cX = fX + aX;
        if (iX > 1) return AX.buffer === this.boundRecords && oX === this.boundRecordsLight || (XX.setBindGroup(1, this.recordsGroup(AX.buffer, oX)), this.boundRecords = AX.buffer, this.boundRecordsLight = oX), xo(XX, LX, fX, cX, RX.slot);
        AX.buffer !== this.boundVertices && (XX.setVertexBuffer(0, AX.buffer), this.boundVertices = AX.buffer), oX && oX !== this.boundLight && (XX.setVertexBuffer(1, oX), this.boundLight = oX);
        const dX = RX.faceCount;
        return cX <= dX ? xo(XX, LX, fX, cX, RX.slot) : xo(XX, LX, fX, dX, RX.slot) + xo(XX, LX, Math.max(fX, dX) - dX, cX - dX, RX.slot)
      }
      get buffersAwaitingVerdict() {
        let XX = 0;
        for (const RX of this.arenas()) XX += RX.awaitingVerdict;
        return XX
      }* arenas() {
        yield this.vertexArena, yield this.quadArena
      }
      forgetBound() {
        this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
      }
    }
    class ko {
      constructor(XX, RX, CX, fX) {
        this.device = XX, this.splitBefore = RX, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = XX.createBuffer({
          label: "scene-depth-unproject",
          size: 8,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        const aX = XX.createShaderModule({
          label: "scene-depth-copy",
          code: (nX = CX._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${nX?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
        });
        var nX;
        XX.createRenderPipelineAsync({
          label: "scene-depth-copy",
          layout: "auto",
          vertex: {
            module: aX,
            entryPoint: "copyVertex"
          },
          fragment: {
            module: aX,
            entryPoint: "copyFragment",
            targets: [{
              format: "r32float"
            }]
          }
        }).then((XX => {
          this.pipeline = XX, this.building = !1
        }), (XX => {
          this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", XX)
        })), CX._executeWithTransmission = () => this.execute(CX, fX)
      }
      get compiling() {
        return this.building
      }
      setWanted(XX) {
        this.wanted = XX
      }
      setPlanes(XX, RX) {
        XX === this.near && RX === this.far || (this.near = XX, this.far = RX, this.unproject[0] = XX / (RX - XX), this.unproject[1] = RX * XX / (RX - XX), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
      }
      get view() {
        var XX, RX;
        return null !== (XX = null === (RX = this.copy) || void 0 === RX ? void 0 : RX.view) && void 0 !== XX ? XX : null
      }
      execute(XX, RX) {
        var CX;
        null === (CX = this.retired) || void 0 === CX || CX.destroy(), this.retired = null;
        const fX = SR(RX),
          aX = XX._transparentBindings,
          nX = this.wanted && this.pipeline ? this.splitIndex(aX) : -1,
          AX = XX._colorAttachment,
          oX = AX.resolveTarget;
        nX >= 0 && (AX.resolveTarget = void 0, oo(XX, !0));
        let iX = fX.beginRenderPass(XX._renderPassDescriptor);
        iX.setBindGroup(0, XX._sceneBG);
        let LX = this.drawList(iX, RX, XX._opaqueBindings, 0, XX._opaqueBindings.length);
        if (LX += this.drawList(iX, RX, XX._directBindings, 0, XX._directBindings.length), LX += this.drawList(iX, RX, aX, 0, nX >= 0 ? nX : aX.length), iX.end(), nX < 0) return LX;
        oo(XX);
        const cX = XX._renderPassDescriptor.depthStencilAttachment,
          {
            depthLoadOp: dX,
            stencilLoadOp: hX
          } = cX,
          PX = AX.loadOp;
        AX.resolveTarget = oX;
        try {
          this.copyDepth(fX, XX), AX.loadOp = "load", cX.depthLoadOp = "load", hX && (cX.stencilLoadOp = "load"), iX = fX.beginRenderPass(XX._renderPassDescriptor), iX.setBindGroup(0, XX._sceneBG), LX += this.drawList(iX, RX, aX, nX, aX.length), iX.end()
        } finally {
          AX.loadOp = PX, cX.depthLoadOp = dX, cX.stencilLoadOp = hX
        }
        return LX
      }
      splitIndex(XX) {
        for (let RX = 0; RX < XX.length; RX++)
          if (XX[RX].renderable === this.splitBefore) return RX;
        return -1
      }
      drawList(XX, RX, CX, fX, aX) {
        let nX = null,
          AX = 0;
        for (let oX = fX; oX < aX; oX++) {
          const fX = CX[oX],
            aX = fX.renderable.mesh;
          aX && !1 === aX.visible || (fX.pipeline !== nX && (XX.setPipeline(fX.pipeline), nX = fX.pipeline), AX += fX.draw(XX, RX))
        }
        return AX
      }
      copyDepth(XX, RX) {
        var CX, fX;
        const aX = (null !== (CX = RX._config.depth) && void 0 !== CX ? CX : RX._config.rt)._depthTexture,
          nX = (null === (fX = this.copy) || void 0 === fX ? void 0 : fX.source) === aX ? this.copy : this.remakeCopy(aX),
          AX = XX.beginRenderPass(nX.pass);
        AX.setPipeline(this.pipeline), AX.setBindGroup(0, nX.bindGroup), AX.draw(3), AX.end()
      }
      remakeCopy(XX) {
        var RX, CX;
        this.retired = null !== (RX = null === (CX = this.copy) || void 0 === CX ? void 0 : CX.texture) && void 0 !== RX ? RX : null;
        const fX = this.device.createTexture({
            label: "scene-depth",
            size: [XX.width, XX.height],
            format: "r32float",
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          aX = fX.createView(),
          nX = this.device.createBindGroup({
            label: "scene-depth-copy",
            layout: this.pipeline.getBindGroupLayout(0),
            entries: [{
              binding: 0,
              resource: XX.createView({
                aspect: "depth-only"
              })
            }, {
              binding: 1,
              resource: {
                buffer: this.unprojectBuffer
              }
            }]
          }),
          AX = {
            label: "scene-depth-copy",
            colorAttachments: [{
              view: aX,
              loadOp: "clear",
              storeOp: "store",
              clearValue: [0, 0, 0, 0]
            }]
          };
        return this.copy = {
          source: XX,
          texture: fX,
          view: aX,
          bindGroup: nX,
          pass: AX
        }, this.copy
      }
    }
    const mo = "rgba8unorm";

    function vo(XX) {
      return XX ? 15 : 1
    }
    class Ko {
      constructor(XX, RX, CX, fX) {
        this.device = XX, this.terrain = fX, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = RX._targetSignature._sampleCount > 1, this.cameraBuffer = XX.createBuffer({
          label: "sun-shadow-mask-camera",
          size: 64,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.layout = XX.createBindGroupLayout({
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
        const aX = XX.createBindGroupLayout({
          label: "sun-shadow-mask-empty",
          entries: []
        });
        this.empty = XX.createBindGroup({
          label: "sun-shadow-mask-empty",
          layout: aX,
          entries: []
        });
        const nX = XX.createShaderModule({
          label: "sun-shadow-mask",
          code: (AX = this.edge, `${(0,gR.z)()}${of({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${AX?gC:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${vo(AX)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${AX?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
        });
        var AX;
        XX.createRenderPipelineAsync({
          label: "sun-shadow-mask",
          layout: XX.createPipelineLayout({
            bindGroupLayouts: [this.layout, aX, aX, On(XX, {
              depth: !1,
              sunShadow: !0
            })]
          }),
          vertex: {
            module: nX,
            entryPoint: "maskVertex"
          },
          fragment: {
            module: nX,
            entryPoint: "maskFragment",
            targets: [{
              format: this.maskFormat
            }]
          }
        }).then((XX => {
          this.pipeline = XX, this.building = !1
        }), (XX => {
          this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", XX)
        }));
        const oX = RX._executeWithTransmission;
        RX._executeWithTransmission = XX => this.execute(RX, CX, (() => oX ? oX(XX) : function(XX, RX) {
          const CX = SR(RX).beginRenderPass(XX._renderPassDescriptor);
          CX.setBindGroup(0, XX._sceneBG);
          let fX = qo(CX, RX, XX._opaqueBindings);
          return fX += qo(CX, RX, XX._directBindings), fX += qo(CX, RX, XX._transparentBindings), CX.end(), fX
        }(RX, CX)))
      }
      get compiling() {
        return this.building
      }
      get view() {
        var XX, RX;
        return null !== (XX = null === (RX = this.targets) || void 0 === RX ? void 0 : RX.maskView) && void 0 !== XX ? XX : null
      }
      get maskFormat() {
        return this.edge ? "rg32float" : "r8unorm"
      }
      prepare(XX) {
        ! function(XX, RX) {
          const CX = XX.worldMatrix,
            fX = XX.projectionMatrix,
            aX = 1 / fX[0],
            nX = 1 / fX[5],
            AX = XX.far * XX.near / (XX.far - XX.near);
          RX[0] = XX.eye[0], RX[1] = XX.eye[1], RX[2] = XX.eye[2], RX[3] = 2 ** -23 / AX, RX[4] = CX[0] * aX, RX[5] = CX[1] * aX, RX[6] = CX[2] * aX, RX[7] = AX, RX[8] = CX[4] * nX, RX[9] = CX[5] * nX, RX[10] = CX[6] * nX, RX[11] = XX.near / (XX.far - XX.near), RX[12] = CX[8], RX[13] = CX[9], RX[14] = CX[10], RX[15] = 0
        }(XX, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
      }
      execute(XX, RX, CX) {
        if (this.retire(), !this.terrain.readsMask) return CX();
        const fX = this.targetsFor(XX),
          aX = SR(RX),
          nX = XX._renderPassDescriptor.depthStencilAttachment;
        this.edge || (fX.prepass.depthStencilAttachment.view = nX.view);
        const AX = this.terrain.drawPrepass(aX, fX.prepass, XX._sceneBG);
        if (0 === AX) return CX();
        if (this.trace(aX, fX), this.edge) return AX + 1 + CX();
        const {
          depthLoadOp: oX,
          stencilLoadOp: iX
        } = nX;
        nX.depthLoadOp = "load", iX && (nX.stencilLoadOp = "load");
        try {
          return AX + 1 + CX()
        } finally {
          nX.depthLoadOp = oX, nX.stencilLoadOp = iX
        }
      }
      trace(XX, RX) {
        const CX = this.terrain.sunShadowGroup(),
          fX = XX.beginRenderPass(RX.trace);
        this.pipeline && CX && (fX.setPipeline(this.pipeline), fX.setBindGroup(0, RX.bindGroup), fX.setBindGroup(1, this.empty), fX.setBindGroup(2, this.empty), fX.setBindGroup(3, CX), fX.draw(3)), fX.end()
      }
      retire() {
        const XX = this.retired;
        var RX;
        XX && (XX.mask.destroy(), XX.normals.destroy(), null === (RX = XX.depth) || void 0 === RX || RX.destroy(), this.retired = null)
      }
      targetsFor(XX) {
        var RX, CX;
        const fX = (null !== (RX = XX._config.depth) && void 0 !== RX ? RX : XX._config.rt)._depthTexture;
        return (null === (CX = this.targets) || void 0 === CX ? void 0 : CX.source) === fX ? this.targets : this.remake(XX, fX)
      }
      remake(XX, RX) {
        var CX;
        this.retired = this.targets;
        const fX = [RX.width, RX.height],
          aX = this.device.createTexture({
            label: "sun-shadow-mask",
            size: fX,
            format: this.maskFormat,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          nX = this.device.createTexture({
            label: "sun-shadow-prepass-normals",
            size: fX,
            format: mo,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          AX = null !== (CX = XX._targetSignature._depthStencilFormat) && void 0 !== CX ? CX : RX.format,
          oX = this.edge ? this.device.createTexture({
            label: "sun-shadow-prepass-depth",
            size: fX,
            format: AX,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }) : null,
          iX = XX._renderPassDescriptor.depthStencilAttachment,
          LX = AX.includes("stencil"),
          cX = {
            label: "sun-shadow-prepass",
            colorAttachments: [{
              view: nX.createView(),
              loadOp: "clear",
              storeOp: "store",
              clearValue: [.5, 1, .5, 0]
            }],
            depthStencilAttachment: {
              view: oX ? oX.createView() : iX.view,
              depthClearValue: iX.depthClearValue,
              depthLoadOp: "clear",
              depthStoreOp: "store",
              ...LX ? {
                stencilClearValue: iX.stencilClearValue,
                stencilLoadOp: "clear",
                stencilStoreOp: "store"
              } : {}
            }
          },
          dX = this.device.createBindGroup({
            label: "sun-shadow-mask",
            layout: this.layout,
            entries: [{
              binding: 0,
              resource: (null !== oX && void 0 !== oX ? oX : RX).createView({
                aspect: "depth-only"
              })
            }, {
              binding: 1,
              resource: {
                buffer: this.cameraBuffer
              }
            }, {
              binding: 2,
              resource: nX.createView()
            }]
          }),
          hX = {
            label: "sun-shadow-mask",
            colorAttachments: [{
              view: aX.createView(),
              loadOp: "clear",
              storeOp: "store",
              clearValue: [vo(this.edge), 0, 0, 0]
            }]
          };
        return this.targets = {
          source: RX,
          mask: aX,
          maskView: aX.createView(),
          normals: nX,
          depth: oX,
          bindGroup: dX,
          prepass: cX,
          trace: hX
        }, this.targets
      }
    }

    function qo(XX, RX, CX) {
      let fX = null,
        aX = 0;
      for (const nX of CX) {
        const CX = nX.renderable.mesh;
        CX && !1 === CX.visible || (nX.pipeline !== fX && (XX.setPipeline(nX.pipeline), fX = nX.pipeline), aX += nX.draw(XX, RX))
      }
      return aX
    }
    const Yo = 6e4,
      Do = {
        status: "ok"
      },
      Io = {
        status: "skipped"
      };
    async function wo(XX, RX) {
      const {
        isCancelled: CX
      } = XX;
      if (CX()) return {
        status: "MX"
      };
      const {
        target: fX
      } = RX;
      if (!fX) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
        status: "skipped"
      };
      const aX = [],
        nX = Promise.all(Array.from(new Set(XX.materials), (async CX => {
          aX.push(await async function(XX, RX, CX, fX) {
            const aX = {
              lighting: XX.lighting,
              dirLightCount: Math.min(XX.dirLightCount, 4),
              VG: XX.runtime
            };
            try {
              const nX = RX.material(fX);
              return nX && xf(RX.programKey(nX, !1, aX)) ? (await nX.ready, XX.isCancelled() ? Do : nX.bindGroupLayout ? await async function(XX, RX, CX, fX) {
                const {
                  device: aX
                } = XX;
                let nX, AX;
                aX.pushErrorScope("validation");
                try {
                  nX = XX.pipelineBuild(RX, CX, fX)
                } finally {
                  AX = aX.popErrorScope().catch((() => null))
                }
                const [oX, iX] = await Promise.all([AX, nX.built.then((() => null), (XX => null !== XX && void 0 !== XX ? XX : new Error("pipeline failed")))]);
                if (!oX && !iX) return Do;
                const LX = await Ho(nX.module),
                  cX = LX.length > 0 ? LX.map((XX => `${nX.name} ${XX.lineNum}:${XX.linePos}: ${XX.message}`)).join("\n") : `${nX.name}: ${so(null!==iX&&void 0!==iX?iX:oX)}`;
                return {
                  status: "failed",
                  material: RX.model.name,
                  message: cX
                }
              }(RX, nX, RX.programKey(nX, "none" !== nX.texture, aX), CX): (console.warn(`Shader pack: skipped the compile check for "${fX.name}", whose textures failed to load`), Io)) : Do
            } catch (nX) {
              return {
                status: "failed",
                material: fX.name,
                message: so(nX)
              }
            }
          }(XX, RX, fX, CX))
        }))),
        AX = function(XX, RX) {
          let CX, fX, aX = !1;
          const nX = new Promise((nX => {
            var AX;
            CX = setTimeout((() => {
              nX("timeout")
            }), null !== (AX = RX.timeoutMs) && void 0 !== AX ? AX : Yo), fX = setInterval((() => {
              RX.isCancelled() && nX("MX")
            }), 50), XX.lost.then((() => {
              aX = !0, nX("lost")
            }))
          }));
          return {
            signal: nX,
            lost: () => aX,
            dispose: () => {
              clearTimeout(CX), clearInterval(fX)
            }
          }
        }(RX.device, XX);
      let oX;
      try {
        oX = await Promise.race([nX.then((() => "done")), AX.signal])
      } finally {
        AX.dispose()
      }
      if ("MX" === oX || CX()) return {
        status: "MX"
      };
      const iX = aX.find((XX => "failed" === XX.status));
      return iX && "lost" !== oX && !AX.lost() && await new Promise((XX => {
        setTimeout(XX, 0)
      })), "lost" === oX || AX.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
        status: "skipped"
      }) : iX ? {
        status: "failed",
        failure: {
          material: iX.material,
          message: iX.message
        }
      } : "timeout" === oX ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(LX=XX.timeoutMs)&&void 0!==LX?LX:Yo)/1e3} s`), {
        status: "skipped"
      }) : aX.some((XX => "skipped" === XX.status)) ? {
        status: "skipped"
      } : {
        status: "ok"
      };
      var LX
    }
    async function Ho(XX) {
      if (!XX) return [];
      try {
        return (await XX.getCompilationInfo()).messages.filter((XX => "error" === XX.type))
      } catch {
        return []
      }
    }

    function so(XX) {
      var RX;
      return null !== (RX = null === XX || void 0 === XX ? void 0 : XX.message) && void 0 !== RX ? RX : String(XX)
    }

    function Oo(XX, RX, CX, fX, aX) {
      xf(RX) ? Ho(fX).then((RX => {
        const [fX] = RX;
        cR(XX, "terrain", CX, aX, fX ? `${fX.lineNum}:${fX.linePos} error: ${fX.message}` : null)
      })) : cR(XX, "terrain", CX, aX)
    }
    var go = CX(38930),
      Eo = CX(38941),
      to = CX(38953),
      ro = CX(3996);

    function Xi(XX, RX, CX, fX, aX) {
      const nX = Math.hypot(CX[0], CX[1], CX[2]);
      if (!(nX > 0)) return;
      const AX = [CX[0] / nX, CX[1] / nX, CX[2] / nX],
        oX = [Math.floor(RX[0]), Math.floor(RX[1]), Math.floor(RX[2])],
        iX = [0, 0, 0],
        LX = [1 / 0, 1 / 0, 1 / 0],
        cX = [1 / 0, 1 / 0, 1 / 0];
      for (let PX = 0; PX < 3; PX++) AX[PX] > 0 ? (iX[PX] = 1, LX[PX] = (oX[PX] + 1 - RX[PX]) / AX[PX], cX[PX] = 1 / AX[PX]) : AX[PX] < 0 && (iX[PX] = -1, LX[PX] = (oX[PX] - RX[PX]) / AX[PX], cX[PX] = -1 / AX[PX]);
      const {
        Ud: dX
      } = XX;
      let hX = XX.dD(oX[0], oX[1], oX[2]);
      for (;;) {
        const RX = LX[0] < LX[1] ? LX[0] < LX[2] ? 0 : 2 : LX[1] < LX[2] ? 1 : 2;
        if (LX[RX] > fX) return;
        const CX = iX[RX] > 0 ? oX[RX] + 1 : oX[RX];
        oX[RX] += iX[RX], LX[RX] += cX[RX];
        const nX = XX.dD(oX[0], oX[1], oX[2]),
          AX = nX !== hX && !(XX.opaque[hX] && XX.opaque[nX]);
        if (AX) {
          const fX = [oX[0], oX[1], oX[2]];
          fX[RX] = CX;
          const nX = Math.floor(fX[0] / dX),
            AX = Math.floor(fX[1] / dX),
            iX = Math.floor(fX[2] / dX);
          !XX.isDrawn(nX, AX, iX) && XX.hasParts(nX, AX, iX) && aX.add(`${nX},${AX},${iX}`)
        }
        if (AX && XX.occluders[nX]) return;
        hX = nX
      }
    }

    function Ri(XX, RX) {
      return XX.group - RX.group || XX.nearest - RX.nearest
    }
    class Ci {
      constructor(XX, RX) {
        this.device = XX, this.kS = RX, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
      }
      createBuffer() {
        return this.device.createBuffer({
          label: "terrain-chunk-slots",
          size: this.data.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        })
      }
      allocate() {
        var XX;
        const RX = null !== (XX = this.free.pop()) && void 0 !== XX ? XX : this.next++;
        if (8 * RX >= this.data.length) {
          const XX = new Float32Array(2 * this.data.length);
          XX.set(this.data), this.data = XX, this.words = new Uint32Array(XX.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.kS()
        }
        return RX
      }
      release(XX) {
        this.free.push(XX)
      }
      set(XX, RX, CX, fX, aX) {
        const nX = 8 * XX + If;
        this.data[nX] = RX, this.data[nX + 1] = CX, this.data[nX + 2] = fX, this.setVisibility(XX, aX)
      }
      setVisibility(XX, RX) {
        this.data[8 * XX + wf] = RX, this.markDirty(XX, XX)
      }
      setFaces(XX, RX, CX) {
        const fX = 8 * XX;
        this.words[fX + Hf] = RX, this.words[fX + sf] = CX, this.markDirty(XX, XX)
      }
      markDirty(XX, RX) {
        this.dirtyMin = Math.min(this.dirtyMin, XX), this.dirtyMax = Math.max(this.dirtyMax, RX)
      }
      flush() {
        if (this.dirtyMax < this.dirtyMin) return;
        this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
      }
    }
    const fi = Df,
      ai = !0;
    const ni = {
        arrayStride: 4,
        stepMode: "vertex",
        attributes: [{
          shaderLocation: fi.packedLight,
          offset: 0,
          format: "float32"
        }]
      },
      Ai = {
        srcFactor: "src-alpha",
        dstFactor: "one-minus-src-alpha",
        operation: "add"
      };
    class oi {
      constructor(XX) {
        this.device = XX, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.chunks = new Map, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(kf), this.dirLightUniforms = this.frameUniforms.subarray(yf.dirLights, yf.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, UR.b)(), this.faceGroups = !0, this.visibilityGraph = ai, this.visCull = ai, this.visCheck = !1, this.visCullMinDistance = to.f, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new di, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.VG = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new yo(XX, ((XX, RX) => this.recordsGroup(XX, RX))), this.slots = new Ci(XX, (() => {
          this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
        })), this.sceneLayout = zR(XX), this.frameLayout = XX.createBindGroupLayout({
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
        }), this.frameBuffer = XX.createBuffer({
          label: "terrain-frame",
          size: this.frameUniforms.byteLength,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = XX.createSampler({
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
          bind: (XX, RX) => this.createBinding(this.opaqueRenderable, RX, !1)
        }, this.transparentRenderable = {
          order: 200,
          isTransparent: !0,
          _worldCenter: [0, 0, 0],
          bind: (XX, RX) => this.createBinding(this.transparentRenderable, RX, !0)
        }
      }
      retire() {
        this.geometry.retire()
      }
      installSceneDepth(XX, RX) {
        this.sceneDepth = new ko(this.device, this.transparentRenderable, XX, RX)
      }
      createFrameBindGroup() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
              buffer: null !== XX && void 0 !== XX ? XX : this.slots.buffer
            }
          }, {
            binding: 3,
            resource: {
              buffer: null !== RX && void 0 !== RX ? RX : this.slots.buffer
            }
          }]
        })
      }
      recordsGroup(XX, RX) {
        const CX = null !== RX && void 0 !== RX ? RX : XX;
        let fX = this.recordsGroups.get(CX);
        return fX || (fX = this.createFrameBindGroup(XX, RX), this.recordsGroups.set(CX, fX)), fX
      }
      setChunkMesh(XX, RX, CX) {
        var fX;
        let aX = this.chunks.get(XX);
        aX ? this.geometry.release(aX) : (aX = {
          mesh: XX,
          slot: this.slots.allocate(),
          origin: [CX[0], CX[1], CX[2]],
          material: null,
          vertices: null,
          lit: !1,
          faceCount: 0,
          vertexCount: 0,
          packed: !1,
          lostRemeshes: 0,
          lostRetryAt: 0,
          visibility: XX.visibility,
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
        }, this.chunks.set(XX, aX), this.writeSlot(aX)), aX.material = XX.material ? this.materialFor(XX.material) : null, aX.packed = !!RX.packedVertices, aX.vertexCount = (0, Zo.d)(RX), aX.faceCount = aX.vertexCount / 4;
        const nX = null !== (fX = RX.faceGroups) && void 0 !== fX ? fX : null;
        if (aX.faceGroups = nX, nX) {
          const XX = go.q;
          aX.planePX = nX[XX], aX.planeNX = nX[XX + 1], aX.planePY = nX[XX + 2], aX.planeNY = nX[XX + 3], aX.planePZ = nX[XX + 4], aX.planeNZ = nX[XX + 5]
        }
        this.drawWhole(aX), 0 !== aX.faceCount && (this.geometry.set(aX, RX) ? (aX.packed && this.slots.setFaces(aX.slot, aX.vertices.start + aX.faceCount, aX.faceCount), RX.FG && this.setChunkMeshLight(XX, RX.FG)) : this.warnOnce("tooBig", `Lite terrain: a chunk of ${aX.vertexCount} vertices is more than a buffer may hold, and is left out.`))
      }
      setChunkMeshLight(XX, RX) {
        const CX = this.chunks.get(XX);
        CX && this.geometry.setLight(CX, RX)
      }
      drawStats() {
        let XX = this.transparent.length;
        for (const RX of this.opaqueBatches) XX += RX.meshes.length;
        return {
          drawn: XX,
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
      removeChunkMesh(XX) {
        const RX = this.chunks.get(XX);
        RX && (this.geometry.release(RX), this.slots.release(RX.slot), this.chunks.delete(XX))
      }
      remeshLost(XX, RX) {
        this.geometry.release(RX), RX.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** RX.lostRemeshes++);
        const CX = XX.Od,
          [fX, aX, nX] = CX.LfX(RX.origin[0], RX.origin[1], RX.origin[2]),
          AX = CX.xN.yN(fX, aX, nX);
        AX && (AX.UN = !0, AX.mN = !0, CX.FN(AX, !1))
      }
      chooseFaceRanges(XX, RX, CX) {
        const fX = this.faceRanges;
        XX.faceMask = CX, XX.rangeCount = (0, Eo.o)(RX, CX, fX), XX.first0 = fX[0], XX.count0 = fX[1], XX.first1 = fX[2], XX.count1 = fX[3]
      }
      drawWhole(XX) {
        XX.faceMask = -1, XX.faceEpoch = -1, XX.rangeCount = 1, XX.first0 = 0, XX.count0 = XX.faceCount
      }
      writeSlot(XX) {
        const [RX, CX, fX] = this.originOffset;
        this.slots.set(XX.slot, XX.origin[0] - RX, XX.origin[1] - CX, XX.origin[2] - fX, XX.visibility)
      }
      materialFor(XX) {
        const RX = this.materials.get(XX);
        if (RX) return RX;
        const CX = po(XX);
        if (!CX) return this.warnOnce(`material:${XX.name}`, `Lite terrain cannot draw material "${XX.name}"; its chunks are skipped.`), null;
        const {
          model: fX,
          atlas: aX,
          texture: nX,
          animated: AX,
          uniformData: oX
        } = CX, iX = {
          id: this.materials.size,
          model: fX,
          texture: nX,
          animated: AX,
          uniformData: oX,
          uniformBuffer: this.device.createBuffer({
            label: `terrain-material-${XX.name}`,
            size: oX.byteLength,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          }),
          liquid: CX.liquid,
          customRenderMat: CX.customRenderMat,
          atlasCount: 0,
          Z5: 0,
          atlasLayers: 0,
          bindGroup: null,
          bindGroupLayout: null,
          ready: Promise.resolve(),
          pipelineIds: [null, null, null, null]
        };
        return this.materials.set(XX, iX), this.device.queue.writeBuffer(iX.uniformBuffer, 0, oX), iX.ready = this.createMaterialBindGroup(iX, aX).catch((RX => {
          console.error(`Lite terrain failed to load the textures of material "${XX.name}"`, RX)
        })), iX
      }
      materialLayout(XX) {
        const RX = function(XX) {
            const RX = ["uniforms"];
            if ("atlas" === XX.texture) {
              XX.animated && RX.push("animData"), RX.push("sampler");
              for (let CX = 0; CX < XX.atlasCount; CX++) RX.push("textureArray")
            } else "single" === XX.texture && RX.push("sampler", "texture");
            return RX
          }(XX),
          CX = RX.join(",");
        let fX = this.materialLayouts.get(CX);
        if (!fX) {
          const XX = GPUShaderStage.FRAGMENT;
          fX = this.device.createBindGroupLayout({
            label: `terrain-material-${CX}`,
            entries: RX.map(((RX, CX) => {
              switch (RX) {
                case "uniforms":
                  return {
                    binding: CX, visibility: GPUShaderStage.VERTEX | XX, buffer: {
                      type: "uniform"
                    }
                  };
                case "animData":
                  return {
                    binding: CX, visibility: GPUShaderStage.VERTEX | XX, buffer: {
                      type: "read-only-storage"
                    }
                  };
                case "sampler":
                  return {
                    binding: CX, visibility: XX, sampler: {
                      type: "filtering"
                    }
                  };
                case "texture":
                  return {
                    binding: CX, visibility: XX, texture: {
                      sampleType: "float",
                      viewDimension: "2d"
                    }
                  };
                case "textureArray":
                  return {
                    binding: CX, visibility: XX, texture: {
                      sampleType: "float",
                      viewDimension: "2d-array"
                    }
                  }
              }
            }))
          }), this.materialLayouts.set(CX, fX)
        }
        return fX
      }
      async createMaterialBindGroup(XX, RX) {
        const CX = [{
          buffer: XX.uniformBuffer
        }];
        if (RX) {
          const fX = await RR(this.device, RX.sources);
          XX.atlasCount = fX.length, XX.Z5 = fX[0].layerWidth, XX.atlasLayers = fX[0].layers, RX.animDataPerTex && CX.push({
            buffer: sX(this.device, Float32Array.from(RX.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
          }), CX.push(this.sampler);
          for (const XX of fX) CX.push(XX.texture.createView({
            dimension: "2d-array"
          }))
        } else if ("single" === XX.texture) {
          const {
            url: RX
          } = XX.model.diffuseTexture.source, {
            pixels: fX,
            width: aX,
            height: nX
          } = await XR(RX);
          CX.push(this.sampler), CX.push(gX(this.device, fX, aX, nX, 1, `terrain-${RX}`).createView({
            dimension: "2d"
          }))
        }
        const fX = this.materialLayout(this.programKey(XX, !1));
        XX.bindGroupLayout = fX, XX.bindGroup = this.device.createBindGroup({
          label: `terrain-material-${XX.model.name}`,
          layout: fX,
          entries: CX.map(((XX, RX) => ({
            binding: RX,
            resource: XX
          })))
        })
      }
      programKey(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const fX = CX ? CX.lighting : this.lighting,
          aX = CX ? CX.VG : this.VG,
          nX = {
            texture: XX.texture,
            atlasCount: XX.atlasCount,
            Z5: XX.Z5,
            atlasLayers: XX.atlasLayers,
            animated: XX.animated,
            alphaTest: XX.model.transparencyMode === ZX.q.alphaTest,
            lighting: fX,
            dirLightCount: CX ? CX.dirLightCount : this.dirLightCount,
            packed: RX
          };
        if (!aX) return nX;
        const AX = this.shaderPackFields(XX, aX),
          oX = "atlas" === XX.texture && XX.model.transparencyMode === ZX.q.opaque && Vf(AX.packVariant);
        return {
          ...nX,
          ...AX,
          alphaTest: nX.alphaTest || oX
        }
      }
      shaderPackFields(XX, RX) {
        const CX = this.packVariant(XX, RX);
        return void 0 === CX ? pf : {
          packVariant: CX,
          liquid: XX.liquid
        }
      }
      packVariant(XX, RX) {
        return XX.customRenderMat ? void 0 : function(XX, RX) {
          const CX = XX ? XX.defineFor(RX ? "liquid" : "terrain") : 0;
          return 0 === CX ? void 0 : CX
        }(RX, XX.liquid)
      }
      isBlended(XX) {
        return XX.model.transparencyMode === ZX.q.alphaBlend
      }
      shaderModule(XX, RX) {
        let CX = this.modules.get(XX);
        return CX || (CX = this.device.createShaderModule({
          label: RX,
          code: XX
        }), this.modules.set(XX, CX)), CX
      }
      pipelineFor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!XX.bindGroupLayout) return null;
        if (!fX) return this.pipelineOf(XX, RX, CX);
        const aX = this.pipelineIdNow(XX, RX, !0, CX),
          nX = this.pipelines.get(aX);
        if (nX) return nX;
        const AX = this.pipelineOf(XX, RX, CX);
        return AX && void 0 === nX && this.startPipeline(aX, XX, {
          ...this.programKey(XX, RX),
          resting: fX
        }, CX), AX
      }
      pipelineOf(XX, RX, CX) {
        const fX = this.pipelineIdNow(XX, RX, !1, CX),
          aX = this.pipelines.get(fX);
        return void 0 !== aX ? aX : (this.startPipeline(fX, XX, this.programKey(XX, RX), CX), null)
      }
      pipelineIdNow(XX, RX, CX, fX) {
        const {
          lighting: aX,
          dirLightCount: nX
        } = this, {
          transparencyMode: AX,
          backFaceCulling: oX
        } = XX.model, iX = this.packVariant(XX, this.VG), LX = (RX ? 2 : 0) + (CX ? 1 : 0), cX = XX.pipelineIds[LX];
        if (null !== cX && cX.lighting === aX && cX.dirLightCount === nX && cX.packVariant === iX && cX.transparencyMode === AX && cX.cull === oX && cX.atlasCount === XX.atlasCount && cX.Z5 === XX.Z5 && cX.atlasLayers === XX.atlasLayers && cX.colorFormat === fX._colorFormat && cX.depthStencilFormat === fX._depthStencilFormat && cX.sampleCount === fX._sampleCount) return cX.id;
        const dX = this.programKey(XX, RX),
          hX = this.pipelineId(XX, CX ? {
            ...dX,
            resting: CX
          } : dX, fX);
        return XX.pipelineIds[LX] = {
          id: hX,
          lighting: aX,
          dirLightCount: nX,
          packVariant: iX,
          transparencyMode: AX,
          cull: oX,
          atlasCount: XX.atlasCount,
          Z5: XX.Z5,
          atlasLayers: XX.atlasLayers,
          colorFormat: fX._colorFormat,
          depthStencilFormat: fX._depthStencilFormat,
          sampleCount: fX._sampleCount
        }, hX
      }
      pipelineId(XX, RX, CX) {
        return ii(RX, this.isBlended(XX), XX.model.backFaceCulling, CX)
      }
      pipelineBuild(XX, RX, CX) {
        var fX;
        const aX = this.pipelineId(XX, RX, CX);
        return null !== (fX = this.builds.get(aX)) && void 0 !== fX ? fX : this.startPipeline(aX, XX, RX, CX)
      }
      startPipeline(XX, RX, CX, fX) {
        var aX;
        this.pipelines.set(XX, null);
        const nX = Xa(CX),
          AX = this.isBlended(RX),
          oX = this.shadowMask && fX._depthStencilFormat ? function(XX, RX, CX, fX) {
            if (void 0 === XX.packVariant || XX.liquid || RX) return "none";
            const aX = (0, ER.h)(XX.packVariant);
            return null === aX || void 0 === aX || !aX.sunShadow || !nf(aX, CX) || aX.discards || XX.alphaTest && Vf(XX.packVariant) ? "none" : fX ? "edge" : "plain"
          }(CX, AX, !!this.sunShadow, fX._sampleCount > 1) : "none";
        let iX;
        try {
          iX = Ra(CX, !!this.sunShadow, oX)
        } catch (eX) {
          if (!xf(CX)) throw eX;
          return this.failedPackBuild(XX, CX, nX, eX)
        }
        const LX = this.shaderModule(iX, nX),
          cX = [];
        CX.packed || (cX.push(function(XX, RX) {
          const CX = [{
            shaderLocation: fi.position,
            offset: sR.g.aa,
            format: "float32x3"
          }, {
            shaderLocation: fi.normal,
            offset: sR.g.normalOffset,
            format: "snorm8x4"
          }, {
            shaderLocation: fi.color,
            offset: sR.g.colorOffset,
            format: "unorm8x4"
          }];
          return XX && CX.push({
            shaderLocation: fi.uv,
            offset: sR.g.uvOffset,
            format: "float32x2"
          }), RX && CX.push({
            shaderLocation: fi.blockFlagWords,
            offset: sR.g.normalOffset,
            format: "uint32x2"
          }), {
            arrayStride: sR.g.strideWithoutAtlas,
            stepMode: "vertex",
            attributes: CX
          }
        }("none" !== CX.texture, xf(CX))), CX.lighting && cX.push(ni));
        const dX = RX.model.backFaceCulling,
          hX = {
            label: nX,
            layout: this.device.createPipelineLayout({
              bindGroupLayouts: [this.sceneLayout, this.frameLayout, RX.bindGroupLayout, ...tn(this.device, CX, !!this.sunShadow, "none" !== oX)]
            }),
            vertex: {
              module: LX,
              entryPoint: "mainVertex",
              buffers: cX
            },
            fragment: QR({
              module: LX,
              entryPoint: "mainFragment"
            }, fX, AX ? Ai : null),
            depthStencil: fX._depthStencilFormat ? {
              format: fX._depthStencilFormat,
              depthCompare: null !== (aX = fX._depthCompare) && void 0 !== aX ? aX : WR,
              depthWriteEnabled: !0
            } : void 0,
            multisample: {
              count: fX._sampleCount
            },
            primitive: {
              topology: "triangle-list",
              frontFace: "ccw",
              cullMode: dX ? "back" : "none"
            }
          },
          PX = CX.resting ? 0 : 1;
        this.compiling += PX;
        const GX = "none" === oX ? this.device.createRenderPipelineAsync(hX) : this.startMaskPipelines(LX, hX, "edge" === oX);
        GX.then((RX => {
          this.compiling -= PX, this.pipelines.set(XX, RX)
        }), (XX => {
          this.compiling -= PX, console.error(`Lite terrain pipeline ${nX} failed`, XX), Oo(this.device, CX, nX, LX, XX)
        }));
        const NX = {
          name: nX,
          module: LX,
          built: GX
        };
        return this.builds.set(XX, NX), NX
      }
      startMaskPipelines(XX, RX, CX) {
        const fX = RX.depthStencil,
          aX = this.device.createRenderPipelineAsync(CX ? RX : {
            ...RX,
            depthStencil: {
              ...fX,
              depthCompare: "equal",
              depthWriteEnabled: !1
            }
          }),
          nX = this.device.createRenderPipelineAsync({
            ...RX,
            label: `${RX.label}-prepass`,
            fragment: {
              module: XX,
              entryPoint: "prepassFragment",
              targets: [{
                format: mo
              }]
            },
            multisample: {
              count: 1
            }
          });
        return Promise.all([aX, nX]).then((XX => {
          let [RX, CX] = XX;
          return this.prepassOf.set(RX, CX), this.maskPipelines++, RX
        }))
      }
      failedPackBuild(XX, RX, CX, fX) {
        console.error(`Lite terrain pipeline ${CX} failed`, fX), Oo(this.device, RX, CX, null, fX);
        const aX = Promise.reject(fX);
        aX.catch((() => {}));
        const nX = {
          name: CX,
          module: null,
          built: aX
        };
        return this.builds.set(XX, nX), nX
      }
      checkShaderPack(XX) {
        return wo(XX, {
          device: this.device,
          target: this.target,
          material: XX => this.materialFor(XX),
          programKey: (XX, RX, CX) => this.programKey(XX, RX, CX),
          pipelineBuild: (XX, RX, CX) => this.pipelineBuild(XX, RX, CX)
        })
      }
      createBinding(XX, RX, CX) {
        return this.target = RX, {
          renderable: XX,
          pipeline: BR(this.device, RX),
          draw: XX => {
            this.geometry.setDrawing(!0);
            try {
              return CX ? this.drawTransparent(XX, RX) : this.drawOpaque(XX, RX)
            } finally {
              this.geometry.setDrawing(!1)
            }
          }
        }
      }
      prepare(XX, RX) {
        var CX, fX, aX, nX;
        const {
          Hh: AX
        } = XX;
        this.lighting = XX.EN;
        const oX = (0, Wo.u)(RX);
        this.dirLightCount = Math.min(oX, 4), this.VG = null !== (CX = AX.VG) && void 0 !== CX ? CX : null, oX > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(XX, RX), this.animateMaterials(RX.animTick);
        const iX = AX.cP,
          LX = iX[0] !== this.originOffset[0] || iX[1] !== this.originOffset[1] || iX[2] !== this.originOffset[2];
        LX && (this.originOffset[0] = iX[0], this.originOffset[1] = iX[1], this.originOffset[2] = iX[2]);
        const cX = RX.eye;
        this.eye[0] = cX[0], this.eye[1] = cX[1], this.eye[2] = cX[2], this.writeShaderPackInputs();
        const dX = RX.projectionMatrix,
          hX = 0 === dX[15];
        let PX = 0;
        (LX || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
        let {
          faceEpoch: GX
        } = this;
        VR(this.transparentRenderable._worldCenter, RX, JR), this.resetBatches(hX), this.transparent.length = 0, this.unlit.length = 0;
        const NX = AX.Od.Fd,
          eX = NX / 2 * Math.sqrt(3);
        let bX = 0;
        const QX = !!this.VG && Bf(this.VG.defineFor("liquid"));
        let TX = !1;
        const uX = null !== (fX = null === (aX = AX.QJ) || void 0 === aX ? void 0 : aX.visibility) && void 0 !== fX ? fX : null,
          jX = this.visCull && hX && 0 === this.compiling && null !== uX && AX.Od.oaX[0] >= this.visCullMinDistance ? this.target : null,
          SX = this.visPassable,
          zX = this.visCandidates,
          WX = this.visCandidateBatches;
        SX.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
        let ZX = 0;
        this.visCulledParts = 0, this.visCulledTriangles = 0;
        let JX = 0;
        const pX = (XX, CX) => {
          if (!CX) return this.transparent.push(XX), void(JX += 2 * XX.faceCount);
          if (null !== XX.faceGroups && CX.faceCull) {
            if (0 === PX && (PX = (0, Eo.b)(dX, RX.renderWidth, RX.renderHeight), PX !== this.faceFocalPx && (this.faceFocalPx = PX, GX = ++this.faceEpoch)), XX.faceEpoch !== GX) {
              XX.faceEpoch = GX;
              const RX = Math.sqrt(XX.distance) + eX,
                CX = (0, Eo.h)(XX.planePX, XX.planeNX, XX.planePY, XX.planeNY, XX.planePZ, XX.planeNZ, this.eye[0] - (XX.origin[0] - this.originOffset[0]), this.eye[1] - (XX.origin[1] - this.originOffset[1]), this.eye[2] - (XX.origin[2] - this.originOffset[2]), (0, Eo.f)(RX, PX));
              CX !== XX.faceMask && this.chooseFaceRanges(XX, XX.faceGroups, CX)
            }
            if (0 === XX.rangeCount) return
          } else - 1 !== XX.faceMask && this.drawWhole(XX);
          CX.meshes.push(XX), JX += 2 * ((XX.rangeCount > 0 ? XX.count0 : 0) + (XX.rangeCount > 1 ? XX.count1 : 0))
        };
        for (const VX of this.chunks.values()) {
          LX && this.writeSlot(VX);
          const XX = VX.mesh.visibility;
          XX !== VX.visibility && (VX.visibility = XX, this.slots.setVisibility(VX.slot, XX));
          const {
            material: CX
          } = VX;
          this.geometry.lost(VX) && performance.now() >= VX.lostRetryAt && this.remeshLost(AX, VX);
          const fX = !(null === CX || void 0 === CX || !CX.bindGroup) && this.geometry.backed(VX),
            aX = fX && this.lighting && !VX.vertices.page.twin;
          if (jX && (Number.isNaN(VX.key) && (VX.ci = Math.floor(VX.origin[0] / NX), VX.cj = Math.floor(VX.origin[1] / NX), VX.ck = Math.floor(VX.origin[2] / NX), VX.key = (0, ro.l)(VX.ci, VX.cj, VX.ck)), (!fX || XX < 1 || aX || !this.batchDraws(CX, VX.packed, jX)) && this.visSeeThrough(VX, jX) && SX.add(VX.key)), !fX) continue;
          aX || (VX.lostRemeshes = 0);
          const nX = VX.origin[0] - this.originOffset[0],
            oX = VX.origin[1] - this.originOffset[1],
            iX = VX.origin[2] - this.originOffset[2];
          if (!(0, ho.c)(RX.frustum, nX, oX, iX, NX)) continue;
          const cX = nX + NX / 2 - this.eye[0],
            dX = oX + NX / 2 - this.eye[1],
            PX = iX + NX / 2 - this.eye[2];
          if (VX.distance = cX * cX + dX * dX + PX * PX, this.lighting && !VX.lit && (bX = Math.max(bX, VX.vertexCount), this.unlit.push(VX)), aX) continue;
          const GX = this.isBlended(CX) ? null : this.batchFor(CX, VX.packed, VX.vertices.page, 1 === XX, hX);
          jX ? (zX[ZX] = VX, WX[ZX++] = GX) : pX(VX, GX)
        }
        const BX = jX ? this.sweepVisibility(XX, RX, uX) : null;
        null === (nX = (0, Kn.u)(AX)) || void 0 === nX || nX.update(RX.frustum, this.originOffset, NX, BX);
        for (let VX = 0; VX < ZX; VX++) {
          const XX = zX[VX];
          !BX || BX.isDrawn(XX.ci, XX.cj, XX.ck) ? pX(XX, WX[VX]) : (this.visCulledParts++, this.visCulledTriangles += 2 * XX.faceCount)
        }
        for (const VX of this.transparent) TX ||= QX && VX.material.liquid && !VX.material.customRenderMat;
        this.submittedTriangles = JX, BX && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(XX, RX, BX)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(TX) : TX && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && bX > 0 && this.geometry.lightFullSky(this.unlit, bX);
        for (const VX of this.opaqueBatches) this.chunkSorter.sort(VX.meshes, 1) || VX.meshes.sort(Li);
        this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(ci)
      }
      sweepVisibility(XX, RX, CX) {
        const {
          Od: fX
        } = XX.Hh, aX = fX.Fd, nX = this.visPassable, AX = this.eye[0] + this.originOffset[0], oX = this.eye[1] + this.originOffset[1], iX = this.eye[2] + this.originOffset[2];
        if (!CX.eyeClear(AX, oX, iX, RX.near, RX.projectionMatrix, fX)) return null;
        const [LX, cX] = fX.oaX, dX = CX.update(AX, oX, iX, aX, LX, cX, nX);
        return this.visSweeps = CX.sweeps, dX ? CX : null
      }
      visSeeThrough(XX, RX) {
        const {
          material: CX
        } = XX;
        return (!CX || !this.isBlended(CX)) && (XX.mesh.visibility < 1 || !(null !== CX && void 0 !== CX && CX.bindGroup) || XX.faceCount > 0 && (!this.geometry.backed(XX) || this.lighting && !XX.vertices.page.twin) || !this.batchDraws(CX, XX.packed, RX))
      }
      batchDraws(XX, RX, CX) {
        var fX;
        const aX = RX ? 2 : 0;
        if (XX === this.visDrawsMaterial && function(XX, RX) {
            return 0 !== (XX & 1 << RX)
          }(this.visDrawsBits, aX)) return 0 !== (this.visDrawsBits & 2 << aX);
        let nX = null !== (fX = this.visBatchDraws.get(XX)) && void 0 !== fX ? fX : 0;
        if (!(nX & 1 << aX)) {
          nX |= 1 << aX | (!!XX.bindGroupLayout && this.canDraw(XX, RX) && !!this.pipelines.get(this.pipelineIdNow(XX, RX, !1, CX)) ? 2 << aX : 0), this.visBatchDraws.set(XX, nX)
        }
        return this.visDrawsMaterial = XX, this.visDrawsBits = nX, 0 !== (nX & 2 << aX)
      }
      runVisCheck(XX, RX, CX) {
        const {
          Hh: fX
        } = XX, {
          Od: aX
        } = fX, nX = aX.Fd, AX = new Set;
        for (const PX of this.chunks.values()) AX.add(PX.key);
        const oX = Ia.Matrix.FromArray(RX.viewProjectionMatrix).invert(),
          [iX, LX, cX] = this.originOffset,
          dX = new Ia.tG,
          hX = function(XX, RX, CX, fX) {
            const aX = new Set;
            for (let nX = 0; nX < 27; nX++)
              for (let AX = 0; AX < 48; AX++) {
                const oX = CX((AX + .5) / 48 * 2 - 1, (nX + .5) / 27 * 2 - 1);
                Xi(XX, RX, [oX[0] - RX[0], oX[1] - RX[1], oX[2] - RX[2]], fX, aX)
              }
            return aX
          }({
            dD: (XX, RX, CX) => aX.dD(XX, RX, CX),
            occluders: CX.occluders,
            opaque: CX.opaque,
            Ud: nX,
            isDrawn: (XX, RX, fX) => CX.isDrawn(XX, RX, fX),
            hasParts: (XX, RX, CX) => AX.has((0, ro.l)(XX, RX, CX))
          }, [this.eye[0] + iX, this.eye[1] + LX, this.eye[2] + cX], ((XX, RX) => (Ia.tG.TransformCoordinatesFromFloatsToRef(XX, RX, .5, oX, dX), [dX.x + iX, dX.y + LX, dX.z + cX])), (aX.oaX[0] + 1) * nX);
        this.visViolations = hX.size;
        for (const PX of hX) this.warnOnce(`vis:${PX}`, `Lite terrain cave culling skipped chunk ${PX}, which a ray from the eye reaches.`)
      }
      writeShaderPackInputs() {
        var XX;
        null !== (XX = this.VG) && void 0 !== XX && XX.isRunning() && (this.shaderPackInputs ??= new rn(this.device, this.VG.textureLayers(), this.sunShadow), this.shaderPackInputs.write(this.VG, this.eye, this.lighting))
      }
      bindShaderPackInputs(XX, RX, CX) {
        var fX, aX, nX, AX;
        let oX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const iX = this.packVariant(RX, CX);
        if (void 0 === iX) return;
        this.shaderPackInputs || (this.shaderPackInputs = new rn(this.device, CX.textureLayers(), this.sunShadow), this.shaderPackInputs.write(CX, this.eye, this.lighting));
        const LX = Bf(iX) ? null !== (fX = null === (aX = this.sceneDepth) || void 0 === aX ? void 0 : aX.view) && void 0 !== fX ? fX : this.standIn() : null,
          cX = oX ? null !== (nX = null === (AX = this.shadowMask) || void 0 === AX ? void 0 : AX.view) && void 0 !== nX ? nX : this.standIn() : null;
        this.shaderPackInputs.bind(XX, LX, En(iX, !!this.sunShadow), cX)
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
        var XX, RX;
        return null !== (XX = null === (RX = this.shaderPackInputs) || void 0 === RX ? void 0 : RX.bindGroupFor(null, !0)) && void 0 !== XX ? XX : null
      }
      resetBatches(XX) {
        const RX = this.opaqueBatches;
        let CX = 0;
        for (const fX of RX) fX.meshes.length > 0 && (fX.meshes.length = 0, fX.faceCull = this.batchFaceCull(fX.material, XX), RX[CX++] = fX);
        RX.length = CX
      }
      orderBatches() {
        const XX = this.opaqueBatches;
        for (let RX = 0; RX < XX.length; RX++) {
          const CX = XX[RX];
          CX.group = RX;
          for (let fX = 0; fX < RX; fX++) {
            const RX = XX[fX];
            if (RX.material === CX.material && RX.packed === CX.packed) {
              CX.group = RX.group;
              break
            }
          }
          CX.nearest = CX.meshes.length > 0 ? CX.meshes[0].distance : 1 / 0
        }
        XX.sort(Ri)
      }
      batchFor(XX, RX, CX, fX, aX) {
        for (const AX of this.opaqueBatches)
          if (AX.material === XX && AX.packed === RX && AX.page === CX && AX.resting === fX) return AX;
        const nX = {
          material: XX,
          packed: RX,
          page: CX,
          resting: fX,
          meshes: [],
          group: 0,
          nearest: 0,
          faceCull: this.batchFaceCull(XX, aX)
        };
        return this.opaqueBatches.push(nX), nX
      }
      batchFaceCull(XX, RX) {
        return !(!RX || !(0, go.v)(XX.model)) && (!this.VG || ! function(XX) {
          var RX;
          return !(null === (RX = (0, ER.h)(XX)) || void 0 === RX || !RX.movesVertices)
        }(this.packVariant(XX, this.VG)))
      }
      writeFrameUniforms(XX, RX) {
        const CX = this.frameUniforms,
          fX = yf;
        if ((0, Wo.v)(XX, CX), CX[fX.fogInfos] = RX.fogEnabled ? RX.fogMode : 0, CX[fX.fogInfos + 1] = RX.fogStart, CX[fX.fogInfos + 2] = RX.fogEnd, CX[fX.fogInfos + 3] = RX.fogDensity, CX.set(RX.fogColour, fX.fogColour), CX[fX.outputHeight] = RX.renderHeight, CX.set(RX.ambientColour, fX.sceneAmbient), (0, Wo.q)(RX, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
          const RX = (0, Zo.h)(XX.bN, XX.wG, XX.HG);
          for (let XX = 0; XX < 4; XX++) CX[fX.aoLevels + XX] = RX[XX] / 255;
          this.aoLevelsWritten = !0
        }
        this.device.queue.writeBuffer(this.frameBuffer, 0, CX)
      }
      animateMaterials(XX) {
        const RX = mf.anim;
        for (const CX of this.materials.values()) CX.animated && (CX.uniformData[RX] = XX, this.device.queue.writeBuffer(CX.uniformBuffer, 4 * RX, CX.uniformData, RX, 1))
      }
      canDraw(XX, RX) {
        return !("atlas" === XX.texture && !RX) || (this.warnOnce(`stride:${XX.id}`, `Lite terrain: material "${XX.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
      }
      drawOpaque(XX, RX) {
        let CX = 0;
        XX.setBindGroup(1, this.frameBindGroup);
        for (const fX of this.opaqueBatches) {
          if (!fX.meshes.length || !this.canDraw(fX.material, fX.packed)) continue;
          const aX = this.pipelineFor(fX.material, fX.packed, RX, fX.resting);
          aX && (XX.setPipeline(aX), XX.setBindGroup(2, fX.material.bindGroup), this.VG && this.bindShaderPackInputs(XX, fX.material, this.VG, this.prepassOf.has(aX)), CX += this.drawBatch(XX, fX))
        }
        return CX
      }
      get readsMask() {
        return this.maskPipelines > 0
      }
      drawPrepass(XX, RX, CX) {
        const fX = this.target,
          aX = this.VG;
        if (!fX || !aX || 0 === this.maskPipelines) return 0;
        let nX = 0,
          AX = null;
        this.geometry.setDrawing(!0);
        try {
          for (const oX of this.opaqueBatches) {
            if (!oX.meshes.length || !this.canDraw(oX.material, oX.packed)) continue;
            const iX = this.pipelineFor(oX.material, oX.packed, fX, oX.resting),
              LX = iX && this.prepassOf.get(iX);
            LX && (AX || (AX = XX.beginRenderPass(RX), AX.setBindGroup(0, CX), AX.setBindGroup(1, this.frameBindGroup)), AX.setPipeline(LX), AX.setBindGroup(2, oX.material.bindGroup), this.bindShaderPackInputs(AX, oX.material, aX, !0), nX += this.drawBatch(AX, oX))
          }
        } finally {
          var oX;
          null === (oX = AX) || void 0 === oX || oX.end(), this.geometry.setDrawing(!1)
        }
        return nX
      }
      drawBatch(XX, RX) {
        let CX = 0;
        for (const fX of RX.meshes) {
          const {
            rangeCount: RX
          } = fX;
          RX > 0 && (CX += this.geometry.draw(XX, fX, this.lighting, fX.first0, fX.count0), RX > 1 && (CX += this.geometry.draw(XX, fX, this.lighting, fX.first1, fX.count1)))
        }
        return CX
      }
      drawTransparent(XX, RX) {
        let CX = 0,
          fX = null,
          aX = null;
        XX.setBindGroup(1, this.frameBindGroup);
        for (const nX of this.transparent) {
          const AX = nX.material;
          if (!this.canDraw(AX, nX.packed)) continue;
          const oX = this.pipelineFor(AX, nX.packed, RX);
          oX && (oX !== fX && (XX.setPipeline(oX), fX = oX, this.VG && this.bindShaderPackInputs(XX, AX, this.VG)), AX !== aX && (XX.setBindGroup(2, AX.bindGroup), aX = AX), CX += this.geometry.draw(XX, nX, this.lighting))
        }
        return CX
      }
    }

    function ii(XX, RX, CX, fX) {
      return `${Xa(XX)}|${XX.atlasLayers}|${XX.Z5}|${RX}|${CX}|${fX._colorFormat}|${fX._depthStencilFormat}|${fX._sampleCount}`
    }

    function Li(XX, RX) {
      return XX.distance - RX.distance
    }

    function ci(XX, RX) {
      return RX.distance - XX.distance
    }
    class di {
      constructor() {
        this.left = []
      }
      sort(XX, RX) {
        for (let CX = 0; CX < XX.length; CX++) {
          const RX = XX[CX].distance;
          if (RX - RX !== 0) return !1
        }
        return this.sortRange(XX, 0, XX.length, RX), !0
      }
      sortRange(XX, RX, CX, fX) {
        if (CX - RX <= 16) {
          for (let aX = RX + 1; aX < CX; aX++) {
            const CX = XX[aX],
              nX = fX * CX.distance;
            let AX = aX - 1;
            for (; AX >= RX && fX * XX[AX].distance > nX; AX--) XX[AX + 1] = XX[AX];
            XX[AX + 1] = CX
          }
          return
        }
        const aX = RX + CX >>> 1;
        if (this.sortRange(XX, RX, aX, fX), this.sortRange(XX, aX, CX, fX), fX * XX[aX - 1].distance <= fX * XX[aX].distance) return;
        const {
          left: nX
        } = this, AX = aX - RX;
        for (let cX = 0; cX < AX; cX++) nX[cX] = XX[RX + cX];
        let oX = 0,
          iX = aX,
          LX = RX;
        for (; oX < AX && iX < CX;) XX[LX++] = fX * XX[iX].distance < fX * nX[oX].distance ? XX[iX++] : nX[oX++];
        for (; oX < AX;) XX[LX++] = nX[oX++]
      }
    }
    const Pi = Math.ceil(102);

    function Gi(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : RX;
      const nX = Math.min(RX, CX),
        AX = new Uint32Array(SC(fX));
      for (let oX = 0; oX < fX; oX++) {
        const RX = Math.floor(oX * nX / fX),
          CX = Math.max(RX + 1, Math.floor((oX + 1) * nX / fX));
        for (let iX = 0; iX < fX; iX++) {
          const LX = Math.floor(iX * nX / fX),
            cX = Math.max(LX + 1, Math.floor((iX + 1) * nX / fX));
          let dX = 0;
          for (let fX = RX; fX < CX; fX++)
            for (let RX = LX; RX < cX; RX++) XX[fX * aX + RX] >= Pi && dX++;
          if (2 * dX >= (CX - RX) * (cX - LX)) {
            const XX = iX + fX * oX;
            AX[XX >>> 5] |= 1 << (31 & XX)
          }
        }
      }
      return AX
    }

    function Ni(XX) {
      return Math.max(1, Math.min(16, XX))
    }
    class ei {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
        this.sink = XX, this.loadTexture = RX, this.warn = CX, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
      }
      update(XX, RX) {
        return (XX.bq !== this.builtVersion || this.blockCaster.length !== RX) && (this.build(XX, RX), !0)
      }
      build(XX, RX) {
        this.builtVersion = XX.bq;
        const CX = new Uint16Array(RX),
          fX = new Map;
        for (let aX = 1; aX < RX; aX++) {
          const RX = this.classify(XX, aX, fX);
          if (null === RX || RX === bC) {
            CX[aX] = null === RX ? 0 : bC;
            continue
          }
          let nX = this.byKey.get(RX.key);
          void 0 === nX && (nX = this.allocate(RX), this.byKey.set(RX.key, nX)), CX[aX] = nX
        }
        this.blockCaster = CX, this.pending = Promise.all(this.loads).then((() => {}))
      }
      option(XX, RX) {
        const CX = XX.A_[RX];
        if ("function" !== typeof CX) return CX;
        try {
          return CX()
        } catch (fX) {
          return this.warnOnce(`Sun shadows: no caster option for block ${RX}: ${fX instanceof Error?fX.message:String(fX)}`), null
        }
      }
      classify(XX, RX, CX) {
        const fX = this.option(XX, RX);
        if ("none" === fX) return null;
        if (fX && fX.planes.length > 0) {
          const XX = fX.planes.slice(0, 4);
          return {
            kind: "planes",
            key: `planes:${JSON.stringify(XX)}`,
            planes: XX
          }
        }
        if (XX.YP[RX]) return null;
        const aX = XX.IP[RX] ? XX.zq(RX) : null;
        if (aX && aX.length >= 6) {
          const XX = function(XX) {
            const RX = new Uint32Array(16);
            for (let CX = 0; CX + 6 <= XX.length; CX += 6) {
              const fX = [0, 1, 2].map((RX => Math.max(0, Math.ceil(8 * XX[CX + RX] - .5)))),
                aX = [0, 1, 2].map((RX => Math.min(7, Math.floor(8 * XX[CX + RX + 3] - .5))));
              for (let XX = fX[2]; XX <= aX[2]; XX++)
                for (let CX = fX[1]; CX <= aX[1]; CX++)
                  for (let nX = fX[0]; nX <= aX[0]; nX++) {
                    const fX = nX + 8 * (CX + 8 * XX);
                    RX[fX >>> 5] |= 1 << (31 & fX)
                  }
            }
            return RX
          }(aX);
          return function(XX) {
            return XX.every((XX => 4294967295 === XX))
          }(XX) ? bC : XX.every((XX => 0 === XX)) ? null : {
            kind: "shape",
            key: `shape:${XX.join(",")}`,
            mask: XX
          }
        }
        if (XX.qB[RX] || !XX.QN[RX]) return null;
        const nX = [0, 1, 2, 3, 4, 5].map((fX => {
          const aX = XX.TN[6 * RX + fX];
          let nX = CX.get(aX);
          return void 0 === nX && (nX = function(XX) {
            if (!XX || XX.VN) return null;
            const {
              i5: RX,
              Z5: CX,
              o5: fX
            } = XX;
            if (!RX || !CX || !(CX > 0) || void 0 === fX || !(fX >= 0)) return null;
            const aX = RX[0],
              nX = CX * CX * 4;
            if (!aX || aX.byteLength < nX) return null;
            const AX = Math.floor(aX.byteLength / nX),
              oX = RX[Math.floor(fX / AX)];
            if (!oX) return null;
            const iX = new Uint8Array(oX.buffer, oX.byteOffset, oX.byteLength),
              LX = fX % AX * nX;
            if (LX + nX > iX.length) return null;
            const cX = new Uint8Array(CX * CX);
            let dX = !1;
            for (let hX = 0; hX < cX.length; hX++) cX[hX] = iX[LX + 4 * hX + 3], dX ||= cX[hX] < Pi;
            return dX ? {
              alpha: cX,
              width: CX
            } : null
          }(XX.BN(aX)), CX.set(aX, nX)), nX
        }));
        if (nX.every((XX => null === XX))) return bC;
        const AX = Ni(Math.max(...nX.map((XX => {
            var RX;
            return null !== (RX = null === XX || void 0 === XX ? void 0 : XX.width) && void 0 !== RX ? RX : 1
          })))),
          oX = new Uint32Array(SC(AX)).fill(4294967295),
          iX = nX.map((XX => null === XX ? oX : Gi(XX.alpha, XX.width, XX.width, AX)));
        return {
          kind: "cutout",
          key: `cutout:${AX}:${iX.map((XX=>XX.join(","))).join("|")}`,
          size: AX,
          faces: iX
        }
      }
      allocate(XX) {
        if (this.nextCaster >= zC) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
        const RX = this.nextCaster++;
        if (this.writeCaster(RX, QC, 0, 0, 0), "shape" === XX.kind) {
          const CX = this.allocateMask(XX.mask.length);
          CX >= 0 && (this.sink(CX, XX.mask), this.writeCaster(RX, TC, CX, 0, 8))
        } else if ("cutout" === XX.kind) {
          const CX = SC(XX.size),
            fX = this.allocateMask(6 * CX);
          if (fX >= 0) {
            const aX = new Uint32Array(6 * CX);
            XX.faces.forEach(((XX, RX) => {
              aX.set(XX, RX * CX)
            })), this.sink(fX, aX), this.writeCaster(RX, jC, fX, 0, XX.size)
          }
        } else this.planesLoading++, this.loads.push(this.loadPlanes(RX, XX.planes).finally((() => {
          this.planesLoading--
        })));
        return RX
      }
      async loadPlanes(XX, RX) {
        const CX = await Promise.all(RX.map((XX => this.texture(XX.texture))));
        if (CX.some((XX => null === XX))) return;
        const fX = CX,
          aX = Ni(Math.max(...fX.map((XX => Math.min(XX.width, XX.height))))),
          nX = SC(aX),
          AX = this.allocateMask(RX.length * (4 + nX));
        if (AX < 0) return;
        const oX = new Uint32Array(RX.length * (4 + nX)),
          iX = 4 * RX.length;
        RX.forEach(((XX, RX) => {
          const CX = AX + iX + RX * nX;
          oX.set(function(XX, RX) {
            const [CX, fX] = XX.tangent, aX = Math.hypot(CX, fX) || 1, nX = CX / aX, AX = fX / aX, oX = XX.centre[0] * AX - XX.centre[1] * nX, iX = new Uint32Array(4);
            return new Float32Array(iX.buffer, 0, 3).set([nX, AX, oX]), iX[3] = RX, iX
          }(XX, CX), 4 * RX), oX.set(Gi(fX[RX].alpha, fX[RX].width, fX[RX].height, aX), iX + RX * nX)
        })), this.sink(AX, oX), this.writeCaster(XX, uC, AX, RX.length, aX)
      }
      texture(XX) {
        let RX = this.textures.get(XX);
        return RX || (RX = this.loadTexture(XX).catch((RX => (this.warn(`Sun shadows: no mask for ${XX}: ${RX instanceof Error?RX.message:String(RX)}`), null))), this.textures.set(XX, RX)), RX
      }
      allocateMask(XX) {
        if (this.nextMaskWord + XX > WC) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
        const RX = 32768 + this.nextMaskWord;
        return this.nextMaskWord += XX, RX
      }
      writeCaster(XX, RX, CX, fX, aX) {
        this.sink(0 + 4 * XX, Uint32Array.of(RX, CX, fX, aX))
      }
      warnOnce(XX) {
        this.warned.has(XX) || (this.warned.add(XX), this.warn(XX))
      }
    }
    var bi = CX(3973);

    function Qi(XX) {
      return !XX.UN && !XX.Ip && !XX.LN
    }

    function Ti() {
      return {
        bricks: new Uint32Array(LC),
        cells: new Uint16Array(32768),
        special: new Uint8Array(oC)
      }
    }
    class ui {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
        this.casters = XX, this.writeVoxels = RX, this.writePool = CX, this.warn = fX, this.eyeChunk = null, this.slotChunk = new Array(RC).fill(null), this.slotVersion = new Float64Array(RC).fill(-1), this.slotPool = new Array(RC).fill(null), this.starved = new Uint8Array(RC), this.queue = [], this.queued = new Uint8Array(RC), this.queueSorted = !0, this.freePool = new Uint32Array(ZC), this.freeCount = ZC, this.casterTable = null, this.warnedPool = !1, this.scratch = Ti(), this.victimScratch = Ti(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * RC), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
        for (let aX = 0; aX < ZC; aX++) this.freePool[aX] = 65535 - aX
      }
      get queuedCount() {
        return this.queue.length
      }
      get poolInUse() {
        return ZC - this.freeCount
      }
      chunkAdded(XX) {
        if (null === this.eyeChunk || !this.inRadius(XX.i, XX.j, XX.k)) return;
        const RX = GC(XX.i, XX.j, XX.k);
        this.slotChunk[RX] = XX, this.slotVersion[RX] = -1, this.enqueue(RX)
      }
      update(XX, RX, CX) {
        const fX = this.casters.blockCaster;
        if (fX !== this.casterTable) {
          this.casterTable = fX;
          for (let XX = 0; XX < RC; XX++) this.slotVersion[XX] = -1, this.slotChunk[XX] && this.enqueue(XX)
        }
        const aX = Math.floor(XX[0] / 32),
          nX = Math.floor(XX[1] / 32),
          AX = Math.floor(XX[2] / 32);
        (null === this.eyeChunk || this.eyeChunk[0] !== aX || this.eyeChunk[1] !== nX || this.eyeChunk[2] !== AX) && (this.eyeChunk = [aX, nX, AX], this.follow(RX), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
        for (let oX = 0; oX < RC; oX++) {
          const XX = this.slotChunk[oX];
          XX && (XX.mp || XX.hN !== this.slotVersion[oX]) && this.enqueue(oX)
        }
        this.drain(CX), this.windowTopStale && this.writeWindowTop()
      }
      writeRecord(XX, RX) {
        this.records.set(RX, 4 * XX), this.windowTopStale = !0, this.writeVoxels(4 * XX, RX)
      }
      writeWindowTop() {
        this.windowTopStale = !1;
        const XX = this.records;
        let RX = -1 / 0;
        for (let fX = 0; fX < XX.length; fX += 4) {
          const CX = 255 & XX[fX + 3];
          CX !== aC && CX !== nC || !this.inRadius(XX[fX], XX[fX + 1], XX[fX + 2]) || (RX = Math.max(RX, XX[fX + 1] * tR + (XX[fX + 3] >>> 8)))
        }
        const CX = RX === -1 / 0 ? 1 : RX + dC;
        CX !== this.windowTop[0] && (this.windowTop[0] = CX, this.writeVoxels(cC, this.windowTop))
      }
      follow(XX) {
        const RX = this.eyeChunk,
          [CX, fX, aX] = rR;
        for (let AX = -aX; AX <= aX; AX++)
          for (let aX = -fX; aX <= fX; aX++)
            for (let fX = -CX; fX <= CX; fX++) {
              var nX;
              const CX = RX[0] + fX,
                oX = RX[1] + aX,
                iX = RX[2] + AX,
                LX = GC(CX, oX, iX),
                cX = this.slotChunk[LX];
              if (cX && !cX.mp && cX.i === CX && cX.j === oX && cX.k === iX) continue;
              const dX = null !== (nX = XX(CX, oX, iX)) && void 0 !== nX ? nX : null;
              cX && (cX.i !== CX || cX.j !== oX || cX.k !== iX) && this.slotPool[LX] && (this.release(LX), this.record.fill(0), this.writeRecord(LX, this.record)), this.slotChunk[LX] = dX, this.slotVersion[LX] = -1, (dX || cX) && this.enqueue(LX)
            }
      }
      requeueStarved() {
        for (let XX = 0; XX < RC; XX++) this.starved[XX] && this.slotChunk[XX] && this.enqueue(XX)
      }
      enqueue(XX) {
        this.queued[XX] || (this.queued[XX] = 1, this.queue.push(XX), this.queueSorted = !1)
      }
      drain(XX) {
        if (0 === this.queue.length) return;
        if (!this.queueSorted) {
          const XX = new Map;
          for (const RX of this.queue) XX.set(RX, this.slotDistance(RX));
          this.queue.sort(((RX, CX) => XX.get(CX) - XX.get(RX))), this.queueSorted = !0
        }
        const RX = performance.now();
        let CX = 0;
        const fX = [];
        for (; this.queue.length > 0 && (0 === CX || performance.now() - RX < XX);) {
          const XX = this.queue.pop(),
            RX = this.slotChunk[XX];
          !RX || RX.mp || Qi(RX) ? (this.queued[XX] = 0, this.encodeSlot(XX), CX++) : fX.push(XX)
        }
        for (let aX = fX.length - 1; aX >= 0; aX--) this.queue.push(fX[aX])
      }
      slotDistance(XX) {
        const RX = this.slotChunk[XX],
          CX = this.eyeChunk;
        return RX ? Math.max(Math.abs(RX.i - CX[0]), Math.abs(RX.j - CX[1]), Math.abs(RX.k - CX[2])) : 0
      }
      inRadius(XX, RX, CX) {
        const fX = this.eyeChunk,
          [aX, nX, AX] = rR;
        return Math.abs(XX - fX[0]) <= aX && Math.abs(RX - fX[1]) <= nX && Math.abs(CX - fX[2]) <= AX
      }
      release(XX) {
        const RX = this.slotPool[XX];
        if (RX) {
          for (let XX = RX.length - 1; XX >= 0; XX--) this.freePool[this.freeCount++] = RX[XX];
          this.slotPool[XX] = null
        }
      }
      encodeSlot(XX) {
        var RX, CX, fX, aX, nX;
        let AX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
          oX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const iX = null !== (RX = null === (CX = this.slotPool[XX]) || void 0 === CX ? void 0 : CX.length) && void 0 !== RX ? RX : 0;
        this.release(XX), this.starved[XX] = 0;
        const LX = this.slotChunk[XX],
          cX = this.record;
        if (!LX || LX.mp || !LX.GP) return this.slotChunk[XX] = null, this.slotVersion[XX] = -1, cX.fill(0), this.writeRecord(XX, cX), void(iX > 0 && this.requeueStarved());
        this.slotVersion[XX] = LX.hN;
        const dX = this.encodeBricks(LX, XX, AX, oX);
        cX[0] = LX.i, cX[1] = LX.j, cX[2] = LX.k, cX[3] = dX, this.writeRecord(XX, cX), null === (fX = this.encoded) || void 0 === fX || fX.call(this, LX), oX && (null !== (aX = null === (nX = this.slotPool[XX]) || void 0 === nX ? void 0 : nX.length) && void 0 !== aX ? aX : 0) < iX && this.requeueStarved()
      }
      encodeBricks(XX, RX, CX, fX) {
        if (XX.yG) return fC;
        const aX = this.casters.blockCaster,
          {
            data: nX,
            stride: AX,
            offset: oX
          } = XX.GP,
          [iX, LX, cX] = AX,
          dX = tR,
          {
            bricks: hX,
            cells: PX,
            special: GX
          } = CX;
        hX.fill(0), GX.fill(0);
        let NX = 0,
          eX = 0,
          bX = 0;
        for (let QX = 0; QX < dX; QX++) {
          const RX = QX >> 2,
            CX = 3 & QX,
            fX = XX.iG[QX],
            AX = fX === bi.g ? -1 : fX < aX.length ? aX[fX] : 0;
          if (0 !== AX)
            for (let XX = 0; XX < dX; XX++) {
              const fX = XX >> 2,
                TX = 3 & XX;
              let uX = oX + XX * iX + QX * LX;
              for (let XX = 0; XX < dX; XX++, uX += cX) {
                let oX = AX;
                if (oX < 0) {
                  const XX = nX[uX];
                  if (oX = XX < aX.length ? aX[XX] : 0, 0 === oX) continue
                }
                const iX = NC(fX, RX, XX >> 2),
                  LX = eC(TX, CX, 3 & XX);
                hX[3 * iX + (LX >>> 5)] |= 1 << (31 & LX), PX[iX * AC + LX] = oX, NX++, bX = QX, oX === bC ? eX++ : GX[iX] = 1
              }
            }
        }
        return 0 === NX ? fC : 32768 === eX ? aC | bX << 8 : (this.writePoolEntries(RX, CX, fX), this.writeVoxels(iC + RX * LC, hX), nC | bX << 8)
      }
      writePoolEntries(XX, RX, CX) {
        const {
          bricks: fX,
          cells: aX,
          special: nX
        } = RX, AX = this.entry;
        let oX = 0;
        for (let cX = 0; cX < oC; cX++) oX += nX[cX];
        if (0 === oX) return;
        CX && this.freeCount < oX && this.evictBeyond(XX, oX);
        const iX = new Uint32Array(CX ? Math.min(oX, this.freeCount) : 0);
        let LX = 0;
        for (let cX = 0; cX < oC; cX++) {
          if (!nX[cX]) continue;
          const CX = 3 * cX;
          if (LX === iX.length) {
            this.dropSpecials(RX, cX), this.starved[XX] = 1;
            continue
          }
          const oX = this.freePool[--this.freeCount];
          iX[LX++] = oX;
          for (let XX = 0; XX < AC; XX++) {
            const RX = fX[CX + (XX >>> 5)] >>> (31 & XX) & 1 ? aX[cX * AC + XX] : 0;
            1 & XX ? AX[XX >> 1] |= RX << 16 : AX[XX >> 1] = RX
          }
          fX[CX + 2] = oX + 1, this.writePool(JC + 32 * oX, AX)
        }
        iX.length > 0 && (this.slotPool[XX] = iX)
      }
      evictBeyond(XX, RX) {
        const CX = this.slotDistance(XX),
          fX = [];
        for (let aX = 0; aX < RC; aX++) aX !== XX && this.slotPool[aX] && this.slotDistance(aX) > CX && fX.push(aX);
        fX.sort(((XX, RX) => this.slotDistance(RX) - this.slotDistance(XX)));
        for (const aX of fX) {
          if (this.freeCount >= RX) return;
          const XX = this.slotChunk[aX];
          XX && !XX.mp && XX.GP && (XX.hN === this.slotVersion[aX] || Qi(XX)) && this.encodeSlot(aX, this.victimScratch, !1)
        }
      }
      dropSpecials(XX, RX) {
        this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
        const CX = 3 * RX;
        for (let fX = 0; fX < AC; fX++) XX.cells[RX * AC + fX] !== bC && (XX.bricks[CX + (fX >>> 5)] &= ~(1 << (31 & fX)))
      }
    }
    var ji = CX(38864);
    class Si {
      constructor(XX) {
        this.device = XX, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new vC, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.Od = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = XX.createBuffer({
          label: "sun-shadow-entities",
          size: 589828,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.gridBuffer = XX.createBuffer({
          label: "sun-shadow-entity-grids",
          size: 16777216,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        })
      }
      update(XX, RX, CX) {
        this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
        const {
          frame: fX
        } = this;
        fX.xd(XX, RX), CX.forEachSunShadowCaster((XX => {
          this.add(XX)
        })), fX.finish();
        const aX = 0 === fX.parts;
        if (aX && this.uploadedEmpty) return;
        this.uploadedEmpty = aX;
        const {
          queue: nX
        } = this.device, {
          words: AX
        } = fX;
        nX.writeBuffer(this.frameBuffer, 0, AX, 0, 16385), fX.refs > 0 && nX.writeBuffer(this.frameBuffer, 65540, AX, MC, fX.refs), aX || nX.writeBuffer(this.frameBuffer, 327684, AX, UC, fX.parts * VC)
      }
      add(XX) {
        const RX = this.gridFor(XX);
        if (!RX) return;
        const {
          frame: CX
        } = this, {
          Od: fX,
          worldAt: aX,
          instances: nX,
          instanceCount: AX,
          thin: oX
        } = XX;
        if (nX)
          for (let iX = 0; iX < AX; iX++) oX ? (qC(nX, 16 * iX, fX, aX, this.Od), CX.add(RX, this.Od)) : CX.add(RX, nX, 16 * iX);
        else CX.add(RX, fX, aX)
      }
      gridFor(XX) {
        let {
          geometry: RX,
          indexed: CX,
          first: fX,
          count: aX,
          skip: nX
        } = XX, AX = this.grids.get(RX);
        AX || (AX = new Map, this.grids.set(RX, AX));
        const oX = `${CX?fX:-1-fX}:${aX}:${null!==nX&&void 0!==nX?nX:""}`;
        let iX = AX.get(oX);
        if (void 0 !== iX || this.gridsFull) return iX;
        const LX = performance.now();
        if (this.bakeDeadline < 0) this.bakeDeadline = LX + 2;
        else if (LX > this.bakeDeadline) return;
        return iX = this.bake(RX, CX, fX, aX, nX), void 0 !== iX && AX.set(oX, iX), iX
      }
      bake(XX, RX, CX, fX, aX) {
        const nX = XX.vertexAttributes.find((XX => "position" === XX.kind)),
          AX = nX ? function(XX, RX, CX, fX) {
            let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const nX = XX => RX ? RX[CX + XX] : CX + XX,
              AX = XX => null !== aX && [0, 1, 2].some((RX => {
                const CX = nX(XX + RX);
                return CX >= aX[0] && CX < aX[1]
              })),
              oX = [1 / 0, 1 / 0, 1 / 0],
              iX = [-1 / 0, -1 / 0, -1 / 0];
            for (let QX = 0; QX + 2 < fX; QX += 3)
              if (!AX(QX))
                for (let RX = 0; RX < 3; RX++) {
                  const CX = nX(QX + RX);
                  for (let RX = 0; RX < 3; RX++) oX[RX] = Math.min(oX[RX], XX[3 * CX + RX]), iX[RX] = Math.max(iX[RX], XX[3 * CX + RX])
                }
            const LX = Math.max(iX[0] - oX[0], iX[1] - oX[1], iX[2] - oX[2]);
            if (!(LX > 0)) return null;
            const cX = LX / 64,
              dX = [0, 0, 0],
              hX = [0, 0, 0],
              PX = [0, 0, 0];
            for (let QX = 0; QX < 3; QX++) dX[QX] = Math.min(65, Math.ceil((iX[QX] - oX[QX]) / cX) + 1), hX[QX] = oX[QX] - cX / 2, PX[QX] = hX[QX] + dX[QX] * cX;
            const GX = new Uint32Array(Math.ceil(dX[0] * dX[1] * dX[2] / 32)),
              NX = new Float64Array(9),
              eX = [0, 0, 0],
              bX = [0, 0, 0];
            for (let QX = 0; QX + 2 < fX; QX += 3)
              if (!AX(QX)) {
                for (let RX = 0; RX < 3; RX++) {
                  const CX = nX(QX + RX);
                  for (let fX = 0; fX < 3; fX++) NX[3 * RX + fX] = XX[3 * CX + fX]
                }
                for (let XX = 0; XX < 3; XX++) {
                  const RX = Math.min(NX[XX], NX[3 + XX], NX[6 + XX]),
                    CX = Math.max(NX[XX], NX[3 + XX], NX[6 + XX]);
                  eX[XX] = Math.max(0, Math.floor((RX - hX[XX]) / cX - 1e-6)), bX[XX] = Math.min(dX[XX] - 1, Math.floor((CX - hX[XX]) / cX + 1e-6))
                }
                for (let XX = eX[2]; XX <= bX[2]; XX++)
                  for (let RX = eX[1]; RX <= bX[1]; RX++)
                    for (let CX = eX[0]; CX <= bX[0]; CX++)
                      if (lC(NX, hX[0] + (CX + .5) * cX, hX[1] + (RX + .5) * cX, hX[2] + (XX + .5) * cX, cX / 2)) {
                        const fX = CX + dX[0] * (RX + dX[1] * XX);
                        GX[fX >>> 5] |= 1 << (31 & fX)
                      }
              } return {
              words: GX,
              lo: hX,
              hi: PX,
              cell: cX,
              dims: dX
            }
          }((0, ji.f)(nX, XX.vertexCount), RX ? XX.indexData : null, CX, fX, aX) : null;
        if (!AX) return null;
        const {
          words: oX,
          ...iX
        } = AX;
        if (this.gridTop + oX.length > xC) return void(this.gridsFull = !0);
        const LX = this.gridTop;
        return this.gridTop += oX.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * LX, oX), {
          ...iX,
          at: LX
        }
      }
    }
    const zi = Math.cos(1 * Math.PI / 180);

    function Wi(XX, RX) {
      return XX[0] * RX[0] + XX[1] * RX[1] + XX[2] * RX[2] < zi
    }
    async function Zi(XX) {
      const {
        pixels: RX,
        width: CX,
        height: fX
      } = await XR(XX), aX = new Uint8Array(CX * fX);
      for (let nX = 0; nX < aX.length; nX++) aX[nX] = RX[4 * nX + 3];
      return {
        width: CX,
        height: fX,
        alpha: aX
      }
    }
    class Ji {
      constructor(XX, RX) {
        this.device = XX, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(DC.m), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = XX.createBuffer({
          label: "sun-shadow",
          size: 128,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.voxelBuffer = XX.createBuffer({
          label: "sun-shadow-voxels",
          size: 4 * hC,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.special = XX.createBuffer({
          label: "sun-shadow-special",
          size: 9568256,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        });
        const [CX, fX, aX] = DC.p;
        this.volume = XX.createTexture({
          label: "sun-shadow-volume",
          size: {
            width: CX,
            height: fX,
            depthOrArrayLayers: aX
          },
          dimension: "3d",
          format: "rgba8unorm",
          usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
        }), this.volumeView = this.volume.createView({
          label: "sun-shadow-volume"
        }), this.volumeSampler = XX.createSampler({
          label: "sun-shadow-volume",
          magFilter: "linear",
          minFilter: "linear",
          addressModeU: "repeat",
          addressModeV: "repeat",
          addressModeW: "repeat"
        }), this.work = XX.createBuffer({
          label: "sun-shadow-volume-work",
          size: DC.m,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.entities = RX ? new Si(XX) : null, this.entityStandIn = RX ? null : XX.createBuffer({
          label: "sun-shadow-entities-stand-in",
          size: 16,
          usage: GPUBufferUsage.STORAGE
        })
      }
      dispose() {
        var XX;
        null === (XX = this.stopWindow) || void 0 === XX || XX.call(this)
      }
      get tracesEntities() {
        return null !== this.entities
      }
      describePendingWork() {
        var XX, RX;
        const CX = [];
        !this.volumePassStarted || this.volumePass || this.volumePassFailed || CX.push("Lite sun shadow volume pipeline compiling");
        const fX = null !== (XX = null === (RX = this.casters) || void 0 === RX ? void 0 : RX.planesLoading) && void 0 !== XX ? XX : 0;
        return fX > 0 && CX.push(`${fX} Lite sun shadow plane casters loading their textures`), CX
      }
      entries() {
        var XX, RX, CX, fX;
        const aX = gR.q;
        return [{
          binding: aX.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: aX.GP,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: aX.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: aX.volume,
          resource: this.volumeView
        }, {
          binding: aX.sampler,
          resource: this.volumeSampler
        }, {
          binding: aX.entities,
          resource: {
            buffer: null !== (XX = null === (RX = this.entities) || void 0 === RX ? void 0 : RX.frameBuffer) && void 0 !== XX ? XX : this.entityStandIn
          }
        }, {
          binding: aX.entityGrids,
          resource: {
            buffer: null !== (CX = null === (fX = this.entities) || void 0 === fX ? void 0 : fX.gridBuffer) && void 0 !== CX ? CX : this.entityStandIn
          }
        }]
      }
      prepare(XX, RX, CX) {
        var fX;
        this.entitiesThisFrame = !1;
        const aX = null !== (fX = null === CX || void 0 === CX ? void 0 : CX.sunShadowReach()) && void 0 !== fX ? fX : {
          sunShadow: !1,
          airShadow: !1
        };
        if (!CX || !aX.sunShadow && !aX.airShadow) return void(this.volumeHolds = null);
        if (XX.Od.Fd !== tR) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${XX.Od.Fd}; everything is lit.`)));
        const nX = this.start(XX);
        this.casters.update(XX.Jd, XX.Jd.IP.length);
        const AX = XX.cP;
        for (let hX = 0; hX < 3; hX++) this.eye[hX] = RX[hX] + AX[hX];
        const oX = (0, DC.y)(this.eye);
        this.staleNear = oX;
        const iX = XX.Od.xN;
        nX.update(this.eye, ((XX, RX, CX) => iX.yN(XX, RX, CX)), 1);
        const LX = (0, DC.t)(CX.TXX()),
          cX = nX.eyeChunk,
          dX = this.uniformInts;
        for (let hX = 0; hX < 3; hX++) dX[hX] = cX[hX], dX[4 + hX] = oX[hX];
        this.entitiesThisFrame = null !== this.entities && aX.sunShadow, this.entitiesThisFrame && mC(this.uniformFloats, 8, RX, LX), null !== this.volumeHolds && (this.castersWritten || Wi(LX, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(oX, LX, cX)
      }
      markStale(XX) {
        const RX = this.staleNear,
          CX = tR,
          fX = [XX.i * CX, XX.j * CX, XX.k * CX];
        for (let nX = 0; nX < 3; nX++)
          if (fX[nX] + CX <= RX[nX] - CX || fX[nX] >= RX[nX] + DC.p[nX] + CX) return;
        if (this.staleAll) return void(this.staleAllSwept = this.swept);
        const aX = this.stale;
        for (let nX = 0; nX < aX.length; nX += 4)
          if (aX[nX] === XX.i && aX[nX + 1] === XX.j && aX[nX + 2] === XX.k) return void(aX[nX + 3] = this.swept);
        if (16 === aX.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
        aX.push(XX.i, XX.j, XX.k, this.swept)
      }
      writeStale() {
        const XX = this.swept,
          RX = this.stale;
        this.staleAll && XX - this.staleAllSwept >= DC.j && (this.staleAll = !1, RX.length = 0);
        let CX = 0;
        for (let aX = 0; aX < RX.length; aX += 4)
          if (XX - RX[aX + 3] < DC.j) {
            for (let XX = 0; XX < 4; XX++) RX[CX + XX] = RX[aX + XX];
            CX += 4
          } RX.length = CX;
        const fX = this.uniformInts;
        fX[3] = this.staleAll ? 5 : CX / 4;
        for (let aX = 0; aX < 4; aX++)
          for (let XX = 0; XX < 3; XX++) fX[16 + 4 * aX + XX] = 4 * aX < CX ? RX[4 * aX + XX] * tR : 0
      }
      writeUniform() {
        const XX = this.uniformInts;
        let RX = this.uniformWritten;
        if (RX) {
          let CX = !0;
          for (let fX = 0; fX < XX.length && CX; fX++) CX = XX[fX] === RX[fX];
          if (CX) return
        }
        RX ??= this.uniformWritten = new Int32Array(XX.length), RX.set(XX), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
      }
      traceEntities(XX) {
        this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, XX)
      }
      computeVolume(XX, RX, CX) {
        const fX = this.buildVolumePass();
        if (!fX) return void(this.volumeHolds = null);
        const aX = (0, DC.v)(this.volumeHolds, XX);
        this.volumeHolds = XX;
        const nX = 1 === aX.length && aX[0].size.every(((XX, RX) => XX === DC.p[RX])),
          AX = this.sweptChunk,
          oX = this.sweptLight,
          iX = RX[0] !== oX[0] || RX[1] !== oX[1] || RX[2] !== oX[2],
          LX = CX[0] !== AX[0] || CX[1] !== AX[1] || CX[2] !== AX[2],
          cX = iX && Wi(RX, oX);
        if ((nX || this.written || LX || cX) && (this.fastLeft = DC.j), nX || this.written || iX || LX) {
          this.written = !1;
          for (let XX = 0; XX < 3; XX++) AX[XX] = CX[XX], oX[XX] = RX[XX];
          this.sweepLeft = nX ? 0 : DC.j
        }
        if (nX ? this.swept += DC.j : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, aX.push(...(0, DC.B)(XX, this.slice)), this.slice = (this.slice + 1) % DC.j, this.swept++), 0 === aX.length) return;
        const dX = (0, DC.F)(this.workData, RX, aX);
        this.device.queue.writeBuffer(this.work, 0, this.workData);
        const hX = this.device.createCommandEncoder({
            label: "sun-shadow-volume"
          }),
          PX = hX.beginComputePass({
            label: "sun-shadow-volume"
          });
        PX.setPipeline(fX.pipeline), PX.setBindGroup(HC.group, fX.bindGroup), PX.dispatchWorkgroups(Math.ceil(dX / DC.l)), PX.end(), this.device.queue.submit([hX.finish()])
      }
      buildVolumePass() {
        if (this.volumePass || this.volumePassStarted) return this.volumePass;
        this.volumePassStarted = !0;
        const XX = HC,
          RX = GPUShaderStage.COMPUTE,
          CX = this.device.createBindGroupLayout({
            label: "sun-shadow-volume",
            entries: [{
              binding: XX.uniform,
              visibility: RX,
              buffer: {
                type: "uniform"
              }
            }, {
              binding: XX.GP,
              visibility: RX,
              buffer: {
                type: "read-only-storage"
              }
            }, {
              binding: XX.special,
              visibility: RX,
              buffer: {
                type: "read-only-storage"
              }
            }, {
              binding: XX.work,
              visibility: RX,
              buffer: {
                type: "uniform"
              }
            }, {
              binding: XX.volume,
              visibility: RX,
              storageTexture: {
                access: "write-only",
                format: "rgba8unorm",
                viewDimension: "3d"
              }
            }]
          }),
          fX = this.device.createBindGroup({
            label: "sun-shadow-volume",
            layout: CX,
            entries: [{
              binding: XX.uniform,
              resource: {
                buffer: this.uniform
              }
            }, {
              binding: XX.GP,
              resource: {
                buffer: this.voxelBuffer
              }
            }, {
              binding: XX.special,
              resource: {
                buffer: this.special
              }
            }, {
              binding: XX.work,
              resource: {
                buffer: this.work
              }
            }, {
              binding: XX.volume,
              resource: this.volumeView
            }]
          });
        return this.device.createComputePipelineAsync({
          label: "sun-shadow-volume",
          layout: this.device.createPipelineLayout({
            label: "sun-shadow-volume",
            bindGroupLayouts: [CX]
          }),
          compute: {
            module: this.device.createShaderModule({
              label: "sun-shadow-volume",
              code: sC()
            }),
            entryPoint: "main"
          }
        }).then((XX => {
          this.volumePass = {
            pipeline: XX,
            bindGroup: fX
          }
        }), (XX => {
          this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(XX)}`)
        })), null
      }
      start(XX) {
        if (this.window) return this.window;
        const RX = (XX, RX) => {
          this.written = !0, this.device.queue.writeBuffer(this.special, 4 * XX, RX)
        };
        this.casters = new ei(((XX, CX) => {
          this.castersWritten = !0, RX(XX, CX)
        }), Zi);
        const CX = new ui(this.casters, ((XX, RX) => {
          this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * XX, RX)
        }), RX);
        CX.encoded = XX => {
          this.markStale(XX)
        };
        const fX = XX => {
          CX.chunkAdded(XX)
        };
        return XX.Od.on("chunkAdded", fX), this.stopWindow = () => {
          XX.Od.removeListener("chunkAdded", fX)
        }, this.window = CX, CX
      }
    }
    var Bi = CX(40303),
      Vi = CX(40308);
    const Mi = 0,
      Ui = 3,
      Fi = 4,
      xi = 5;

    function yi(XX, RX, CX, fX) {
      XX.drawOffset(RX, fX + Mi), RX[fX + Ui] = XX.drawTime(), CX[fX + Fi] = XX.ring.drawStart(), CX[fX + xi] = XX.ring.drawCount()
    }
    const ki = `\n${qf}\n\nconst MAX_STOPS = ${Vi.c}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${Vi.c/4}>,\n\tcolor1: array<vec4f, ${Vi.c}>,\n\tcolor2: array<vec4f, ${Vi.c}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${Vi.c}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${Vi.c}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
    var mi = CX(53987);
    class vi {
      constructor(XX, RX, CX, fX) {
        this.device = XX, this.system = RX, this.frameIndex = CX, this.bindings = fX, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, mi.g)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (XX, RX) => {
          this.device.queue.writeBuffer(this.ring, XX * Vi.d * 4, this.system.ring.records, XX * Vi.d, (RX - XX) * Vi.d)
        };
        const {
          name: aX
        } = RX;
        this.ring = XX.createBuffer({
          label: `particles-${aX}`,
          size: RX.ring.records.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.uniforms = XX.createBuffer({
          label: `particles-uniforms-${aX}`,
          size: 4 * Vi.m,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        })
      }
      writeUniforms(XX) {
        const RX = (0, mi.c)(this.system, this.uniformBits, XX);
        RX && (this.uniformBits = RX, this.device.queue.writeBuffer(this.uniforms, 0, RX))
      }
      bind() {
        const {
          system: XX
        } = this, RX = this.texture;
        (0, mi.k)(XX, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
          label: `particles-ramp-${XX.name}`,
          size: [Vi.h, 1],
          format: "rgba8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
          texture: this.ramp
        }, this.rampTexels.texels, {
          bytesPerRow: 4 * Vi.h
        }, [Vi.h, 1]));
        const CX = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
        this.bindGroup && this.boundView === RX.view && this.boundSampler === RX.sampler && this.boundRamp === CX || (this.boundView = RX.view, this.boundSampler = RX.sampler, this.boundRamp = CX, this.bindGroup = this.device.createBindGroup({
          label: `particles-${XX.name}`,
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
            resource: RX.sampler
          }, {
            binding: 3,
            resource: RX.view
          }, {
            binding: 4,
            resource: this.bindings.rampSampler
          }, {
            binding: 5,
            resource: CX
          }]
        }))
      }
      destroy() {
        var XX;
        this.ring.destroy(), this.uniforms.destroy(), null === (XX = this.ramp) || void 0 === XX || XX.destroy()
      }
    }
    class Ki {
      constructor(XX, RX) {
        this.device = XX, this.resources = RX, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, UR.b)(), this.build(), this.renderable = {
          order: 251,
          isTransparent: !0,
          _worldCenter: [0, 0, 0],
          bind: (XX, RX) => (this.bindTarget(RX), {
            renderable: this.renderable,
            pipeline: BR(this.device, RX),
            draw: XX => RX === this.preparedTarget ? this.draw(XX) : 0
          })
        }
      }
      rebind(XX) {
        this.device = XX, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
        for (const [RX, CX] of this.systems) {
          const fX = new vi(XX, RX, CX.frameIndex, this.bindings),
            aX = RX.ring.drawCount();
          aX > 0 && fX.upload(0, aX), this.systems.set(RX, fX)
        }
      }
      build() {
        const {
          device: XX
        } = this, RX = XX.createBindGroupLayout({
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
        this.frameLayout = XX.createBindGroupLayout({
          label: "particles-frame",
          entries: [{
            binding: 0,
            visibility: GPUShaderStage.VERTEX,
            buffer: {
              type: "uniform",
              hasDynamicOffset: !0
            }
          }]
        }), this.pipelineLayout = XX.createPipelineLayout({
          bindGroupLayouts: [zR(XX), RX, this.frameLayout]
        }), this.module = XX.createShaderModule({
          label: "particles",
          code: ki
        });
        const CX = XX.createTexture({
          label: "particles-no-ramp",
          size: [1, 1],
          format: "rgba8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        });
        XX.queue.writeTexture({
          texture: CX
        }, new Uint8Array([255, 255, 255, 255]), {
          bytesPerRow: 4
        }, [1, 1]), this.bindings = {
          layout: RX,
          rampSampler: XX.createSampler({
            label: "particles-ramp",
            magFilter: "nearest",
            minFilter: "nearest",
            addressModeU: "repeat",
            addressModeV: "repeat"
          }),
          whiteRamp: CX.createView()
        }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
      }
      get gaX() {
        return this.systems.size
      }
      reset() {
        for (const XX of this.systems.keys()) XX.reset()
      }
      describePendingWork() {
        return (0, Bi.g)(this.systems.keys(), "Lite")
      }
      Rk(XX, RX) {
        const CX = new Bi.e(XX, RX, this);
        return this.systems.set(CX, new vi(this.device, CX, this.allocateFrameIndex(), this.bindings)), CX
      }
      iXX(XX, RX) {
        for (const CX of this.systems.keys()) CX.iXX(XX, RX)
      }
      canDraw(XX) {
        const RX = this.systems.get(XX),
          CX = XX.texture ? this.resources.boundTexture(XX.texture) : null;
        if (!RX || !CX || !this.targetPipelines) return !1;
        if (RX.texture = CX, RX.pipelines.length = 0, !aR(XX.blendMode)) return this.warnOnce(`blend:${XX.blendMode}`, `particle blend mode ${XX.blendMode} is not drawn (${XX.name})`), !0;
        const fX = (0, wX.l)(XX.blendMode);
        for (const aX of fX) {
          const XX = this.pipelineFor(aX);
          if (!1 === XX) return RX.pipelines.length = 0, !0;
          XX && RX.pipelines.push(XX)
        }
        return RX.pipelines.length === fX.length
      }
      disposeStopped(XX) {
        XX.dispose()
      }
      remove(XX) {
        const RX = this.systems.get(XX);
        RX && (this.systems.delete(XX), RX.destroy(), this.freeFrameIndices.push(RX.frameIndex))
      }
      prepare(XX) {
        const RX = XX.animationRatio || 1;
        VR(this.renderable._worldCenter, XX, ZR), this.preparedTarget = this.target, this.draws.length = 0;
        let CX = 0;
        for (const fX of this.systems.values()) {
          const XX = fX.system;
          if (!XX.animateIfActive(RX)) continue;
          if (XX.ring.takeUploads(fX.upload), !XX.hasLiveParticles() || 0 === fX.pipelines.length) continue;
          fX.writeUniforms(this.warnOnce), fX.bind();
          const aX = 64 * fX.frameIndex;
          fX.count = XX.ring.drawCount(), yi(XX, this.frameData, this.frameBits, aX), CX = Math.max(CX, aX + 64), this.draws.push(fX)
        }
        CX > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, CX)
      }
      draw(XX) {
        let RX = 0,
          CX = null;
        for (const fX of this.draws) {
          XX.setBindGroup(1, fX.bindGroup), XX.setBindGroup(2, this.frameBindGroup, [256 * fX.frameIndex]);
          for (const aX of fX.pipelines) aX !== CX && (XX.setPipeline(aX), CX = aX), XX.draw(4, fX.count), RX++
        }
        return RX
      }
      bindTarget(XX) {
        this.target = XX;
        const RX = `${XX._colorFormat}|${XX._depthStencilFormat}|${XX._depthCompare}|${XX._sampleCount}`;
        let CX = this.pipelines.get(RX);
        CX || (CX = new Map, this.pipelines.set(RX, CX)), this.targetPipelines = CX
      }
      pipelineFor(XX) {
        var RX;
        const CX = this.targetPipelines,
          fX = CX.get(XX);
        if (void 0 !== fX) return fX;
        CX.set(XX, null);
        const aX = this.target,
          nX = XX === wX.e,
          AX = null !== (RX = aX._depthCompare) && void 0 !== RX ? RX : WR,
          {
            device: oX
          } = this;
        return oX.createRenderPipelineAsync({
          label: `particles-${XX}`,
          layout: this.pipelineLayout,
          vertex: {
            module: this.module,
            entryPoint: "mainVertex"
          },
          fragment: QR({
            module: this.module,
            entryPoint: "mainFragment",
            constants: {
              MULTIPLY_PASS: nX ? 1 : 0
            }
          }, aX, nR((0, wX.h)(XX))),
          primitive: {
            topology: "triangle-strip",
            cullMode: "none"
          },
          depthStencil: aX._depthStencilFormat ? {
            format: aX._depthStencilFormat,
            depthCompare: AX,
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: aX._sampleCount
          }
        }).then((RX => {
          CX.set(XX, RX)
        }), (RX => {
          CX.set(XX, !1), console.error("Lite particle pipeline failed", RX), cR(oX, "particles", `blend-${XX}`, RX)
        })), null
      }
      allocateFrameIndex() {
        const XX = this.freeFrameIndices.pop();
        if (void 0 !== XX) return XX;
        const RX = this.nextFrameIndex++;
        if (64 * (RX + 1) > this.frameData.length) {
          const XX = new Float32Array(2 * this.frameData.length);
          XX.set(this.frameData), this.frameData = XX, this.frameBits = new Uint32Array(XX.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
        }
        return RX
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
    class qi {
      constructor(XX, RX, CX, fX, aX) {
        this.lite = XX, this.canvas = RX, this.info = CX, this.resources = aX, this.bfX = !1, this.needPOTTextures = !1, this.h_ = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
          reset: () => {
            this.lastFrameTime = null
          }
        }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = RX.width, this.renderHeight = RX.height, this.caps = {
          maxTextureSize: fX.maxTextureDimension2D,
          texture2DArrayMaxLayerCount: fX.maxTextureArrayLayers
        }
      }
      getCaps() {
        return this.caps
      }
      detach() {
        this.lite = null
      }
      rebind(XX) {
        this.lite = XX, (0, qX.k)(XX, this.renderWidth, this.renderHeight)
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
      setSize(XX, RX) {
        if (this.renderWidth === XX && this.renderHeight === RX) return !1;
        const CX = this.renderWidth,
          fX = this.renderHeight;
        this.renderWidth = XX, this.renderHeight = RX;
        const aX = this.lite;
        if (null === aX) return !0;
        try {
          (0, qX.k)(aX, XX, RX)
        } catch (nX) {
          if (nX instanceof DOMException && "InvalidStateError" === nX.name) {
            this.renderWidth = CX, this.renderHeight = fX;
            try {
              (0, qX.k)(aX, CX, fX)
            } catch {
              this.canvas.width = CX, this.canvas.height = fX
            }
            return console.warn("WebGPU could not allocate render targets for resize", XX, RX, nX.message), !1
          }
          throw nX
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
      bJ() {
        const XX = performance.now();
        this.deltaTime = null === this.lastFrameTime ? 0 : XX - this.lastFrameTime, this.lastFrameTime = XX
      }
      getDeltaTime() {
        return this.deltaTime
      }
      createCanvas(XX, RX) {
        const CX = document.createElement("canvas");
        return CX.width = XX, CX.height = RX, CX
      }
      e_(XX, RX) {
        var CX;
        return null !== (CX = this.resources.e_.get(XX)) && void 0 !== CX ? CX : new hR(this.resources, XX, RX)
      }
      atlasArrays(XX) {
        return this.resources.atlasArrays(XX)
      }
    }
    class li {
      constructor() {
        this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
      }
      copyFromView(XX) {
        this.fov = XX.fov, this.nearPlane = XX.near, this.farPlane = XX.far;
        const RX = XX.worldMatrix;
        for (let CX = 0; CX < 16; CX++)
          if (this.worldMatrix[CX] !== RX[CX]) return this.worldMatrix.set(RX), void this.worldMatrixVersion++
      }
    }
    class Yi {
      constructor(XX, RX, CX, fX) {
        this.canvas = RX, this.options = CX, this.CCX = void 0, this.backendName = "WebGPU (Lite)", this.q_ = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new li, this.lastFrameTime = 0, this.engine = void 0, this.fe = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.refusals = void 0, this.halted = !1, this.Yd = null, this.firstTerrain = null, this.trialFrames = 0, this.install(XX);
        const {
          resources: aX,
          meshes: nX
        } = XX;
        this.resources = aX, this.particles = XX.particles, this.CCX = new qi(XX.engine, RX, fX, XX.device.limits, aX), (0, pX.v)({
          ii: XX => {
            UX(XX) && aX.textureSlot(XX)
          },
          loaded: XX => UX(XX) ? aX.textureLoaded(XX) : null,
          canvasUpdated: (XX, RX, CX) => {
            UX(XX) && aX.canvasUpdated(XX, RX, CX)
          }
        }), this.q_ = nX.q_, this.modelMeshes = nX.modelMeshes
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
      install(XX) {
        this.engine = XX.engine, this.fe = XX.fe, this.sceneTask = XX.sceneTask, this.device = XX.device, this.liteTerrain = XX.terrain, this.meshes = XX.meshes, this.sunShadow = XX.sunShadow;
        const RX = new DX(XX.device.lost);
        this.refusals = RX, RX.deviceLost.then((() => {
          var RX;
          RX = XX.device, iR.add(RX)
        })), XX.fe.camera = this.camera
      }
      async rebuild() {
        var XX, RX, CX, fX, aX;
        const nX = await Hi();
        this.halted = !0, this.liteTerrain.retire(), null === (XX = this.sunShadow) || void 0 === XX || XX.dispose(), this.CCX.detach();
        try {
          (0, lX.b)(this.engine)
        } catch (cX) {
          console.warn("Lite: disposing the lost device's engine threw", cX)
        }
        const AX = {
            width: this.CCX.renderWidth,
            height: this.CCX.renderHeight
          },
          oX = await si(this.canvas, this.options, AX, nX),
          iX = uR(oX),
          LX = Oi(iX);
        try {
          this.resources.rebind(oX, iX), this.particles.rebind(iX), this.q_.dropSteady();
          const XX = {
              resources: this.resources,
              particles: this.particles,
              q_: this.q_,
              modelMeshes: this.modelMeshes
            },
            RX = await gi(oX, iX, this.options, XX),
            CX = LX();
          if (null !== CX) throw new Error(`WebGPU device lost while Lite was rebuilding (${CX.reason}): ${CX.message}`);
          const {
            r: fX,
            g: aX,
            b: nX
          } = this.fe.clearColor;
          this.install(RX), this.setClearColour(fX, aX, nX), this.CCX.rebind(oX)
        } catch (cX) {
          throw iX.destroy(), cX
        }
        return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (RX = this.Yd) || void 0 === RX || RX.resize(), null === (CX = this.Yd) || void 0 === CX || null === (fX = CX.Hh) || void 0 === fX || null === (aX = fX.QJ) || void 0 === aX || aX.remeshForRendererRebuild(), {
          terrainDrawn: this.whenTerrainDrawn()
        }
      }
      whenTerrainDrawn() {
        return new Promise(((XX, RX) => {
          this.firstTerrain = {
            drawn: XX,
            failed: RX
          }
        }))
      }
      get castsEntitySunShadows() {
        var XX, RX;
        return null !== (XX = null === (RX = this.sunShadow) || void 0 === RX ? void 0 : RX.tracesEntities) && void 0 !== XX && XX
      }
      get sampleCount() {
        return this.engine.msaaSamples
      }
      attach(XX) {
        this.Yd = XX, this.modelMeshes.attach(XX.model, XX.sceneMirror);
        const RX = XX.fe;
        this.setClearColour(RX.clearColor.r, RX.clearColor.g, RX.clearColor.b), RX.draw = () => {
          this.drawFrame(XX, RX)
        }
      }
      get vd() {
        return !this.refusals.lost && !this.halted
      }
      render(XX) {
        if (this.vd) {
          try {
            this.CCX.bJ(), XX.fe.render()
          } catch (RX) {
            throw this.refusals.frameFailed(RX), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(RX), this.firstTerrain = null), RX
          }
          this.refusals.frameDrawn(), this.trialFrames > 0 && this.trialFrames--
        }
      }
      lastFrameDrawCalls() {
        return this.engine.drawCallCount
      }
      describePendingWork() {
        var XX, RX, CX, fX;
        const aX = [...this.particles.describePendingWork(), ...null !== (XX = null === (RX = this.sunShadow) || void 0 === RX ? void 0 : RX.describePendingWork()) && void 0 !== XX ? XX : []],
          nX = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (CX = this.terrain.sceneDepth) && void 0 !== CX && CX.compiling ? 1 : 0) + (null !== (fX = this.terrain.shadowMask) && void 0 !== fX && fX.compiling ? 1 : 0);
        nX > 0 && aX.push(`${nX} Lite pipelines compiling`);
        const AX = this.terrain.buffersAwaitingVerdict;
        AX > 0 && aX.push(`${AX} Lite terrain buffers awaiting their out-of-memory verdict`);
        const oX = this.resources.texturesLoading;
        return oX > 0 && aX.push(`${oX} Lite textures loading`), aX
      }
      prepareTexture(XX) {
        return null !== this.resources.boundTexture(XX) || this.resources.textureFailed(XX)
      }
      drawFrame(XX, RX) {
        var CX, fX, aX, nX, AX, oX;
        const iX = zo(XX);
        this.camera.copyFromView(iX), this.setClearColour(iX.clearColour[0], iX.clearColour[1], iX.clearColour[2]), null === (CX = this.sunShadow) || void 0 === CX || CX.prepare(XX.Hh, iX.eye, null !== (fX = XX.Hh.VG) && void 0 !== fX ? fX : null), this.terrain.prepare(XX, iX), null === (aX = this.terrain.sceneDepth) || void 0 === aX || aX.setPlanes(iX.near, iX.far), null === (nX = this.terrain.shadowMask) || void 0 === nX || nX.prepare(iX), oo(this.sceneTask), this.meshes.prepare(RX, iX, XX.model.earthSky, null !== (AX = XX.Hh.VG) && void 0 !== AX ? AX : null), this.particles.prepare(iX);
        const LX = performance.now();
        this.resources.flushUploads(), null === (oX = this.sunShadow) || void 0 === oX || oX.traceEntities(this.meshes);
        try {
          (0, qX.j)(this.engine, this.lastFrameTime > 0 ? LX - this.lastFrameTime : 0)
        } finally {
          this.resources.endUploadFrame()
        }
        this.lastFrameTime = LX, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(LX), this.firstTerrain = null)
      }
      setClearColour(XX, RX, CX) {
        const fX = this.fe.clearColor;
        fX.r = XX, fX.g = RX, fX.b = CX, fX.a = 1
      }
    }

    function Di(XX) {
      const RX = {};
      for (const CX in XX.limits) {
        const fX = XX.limits[CX];
        "number" === typeof fX && (RX[CX] = fX)
      }
      return RX
    }
    const Ii = "WebGPU device lost while Lite was starting";
    async function wi(XX, RX) {
      const CX = await Hi(),
        fX = CX.info,
        aX = {
          vendor: (null === fX || void 0 === fX ? void 0 : fX.vendor) || "unknown vendor",
          renderer: (null === fX || void 0 === fX ? void 0 : fX.architecture) || "unknown renderer",
          version: (null === fX || void 0 === fX ? void 0 : fX.description) || "unknown version"
        };
      XX.style.background = "black";
      const nX = await si(XX, RX, RX.bufferSize, CX),
        AX = uR(nX),
        oX = Oi(AX);
      try {
        const CX = new Yi(await gi(nX, AX, RX, null), XX, RX, aX),
          fX = oX();
        if (null !== fX) {
          const {
            reason: XX,
            message: RX
          } = fX;
          throw Object.assign(new Error(`${Ii} (${XX}): ${RX}`), {
            fallbackReason: Ii
          })
        }
        return CX
      } catch (iX) {
        throw AX.destroy(), null === oX() ? iX : (0, Ao.f)(iX, "device")
      }
    }
    async function Hi() {
      const XX = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance"
      });
      if (!XX) throw (0, Ao.f)(new Error("No WebGPU adapter"), "no_adapter");
      return XX
    }
    async function si(XX, RX, CX, fX) {
      let aX;
      try {
        aX = await (0, qX.f)(XX, {
          msaaSamples: RX.FCX ? 4 : 1,
          requiredLimits: Di(fX),
          alphaMode: "premultiplied"
        })
      } catch (AX) {
        throw (0, Ao.f)(AX, "#47" === (null === (nX = AX) || void 0 === nX ? void 0 : nX.message) ? "no_adapter" : "device")
      }
      var nX;
      return null !== CX && (0, qX.k)(aX, CX.width, CX.height), aX
    }

    function Oi(XX) {
      let RX = null;
      return XX.lost.then((XX => {
        RX = XX, console.error(`WebGPU device lost (${XX.reason}): ${XX.message}`)
      })), () => RX
    }
    async function gi(XX, RX, CX, fX) {
      var aX, nX;
      let {
        sceneDepth: AX,
        sunShadow: oX
      } = CX;
      const iX = (0, YX.e)(XX),
        LX = null !== (aX = null === fX || void 0 === fX ? void 0 : fX.resources) && void 0 !== aX ? aX : new fo(XX, RX),
        cX = new oi(RX),
        dX = new KA(RX, LX, (XX => function(XX, RX) {
          for (const fX of jR(XX)) {
            var CX;
            if (fX._targetSignature === RX) return null !== (CX = fX._sceneBG) && void 0 !== CX ? CX : null
          }
          return null
        }(iX, XX)), null === fX || void 0 === fX ? void 0 : fX.q_, null === fX || void 0 === fX ? void 0 : fX.modelMeshes),
        hX = null !== (nX = null === fX || void 0 === fX ? void 0 : fX.particles) && void 0 !== nX ? nX : new Ki(RX, LX);
      for (const NX of function(XX, RX, CX) {
          return [RX.opaqueRenderable, XX.opaqueRenderable, XX.skyLastRenderable, CX.renderable, RX.transparentRenderable, XX.transparentRenderable, XX.frontRenderable]
        }(dX, cX, hX)) TR(iX, NX);
      const PX = function(XX) {
        for (const RX of jR(XX))
          if ("fe" === RX.name) return RX;
        throw new Error("Lite: the scene has no render task named scene")
      }(iX);
      AX && cX.installSceneDepth(PX, XX);
      const GX = oX ? new Ji(RX, oX.entities) : null;
      return cX.sunShadow = GX, GX && null !== oX && void 0 !== oX && oX.entities && (cX.shadowMask = new Ko(RX, PX, XX, cX)), dX.sunShadow = GX, await (0, YX.i)(iX), {
        engine: XX,
        fe: iX,
        sceneTask: PX,
        device: RX,
        terrain: cX,
        meshes: dX,
        sunShadow: GX,
        resources: LX,
        particles: hX
      }
    }
  },
  42815: (XX, RX, CX) => {
    CX.d(RX, {
      C: () => GX,
      d: () => aX,
      f: () => fX,
      i: () => hX,
      j: () => cX,
      k: () => eX,
      n: () => nX,
      q: () => oX,
      t: () => iX,
      v: () => AX,
      w: () => NX,
      z: () => PX
    });
    const fX = 3,
      aX = 0,
      nX = 1,
      AX = 2,
      oX = {
        uniform: 3,
        GP: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      iX = 10,
      LX = "BloxdPackInputs",
      cX = "bloxdPackInputs",
      dX = [{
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
      hX = 80;

    function PX() {
      const XX = dX.map((XX => {
        let {
          name: RX,
          type: CX
        } = XX;
        return `    ${RX}: ${CX},\n`
      })).join("");
      return `struct ${LX} {\n${XX}}\n@group(${fX}) @binding(${aX}) var<uniform> ${cX}: ${LX};\n`
    }

    function GX(XX, RX) {
      const CX = new DataView(XX, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, hX),
        [fX, aX, nX, AX, oX, iX] = dX;
      CX.setFloat32(fX.offset, RX.seconds, !0), CX.setUint32(aX.offset, RX.lit ? 1 : 0, !0);
      for (let LX = 0; LX < 3; LX++) CX.setInt32(nX.offset + 4 * LX, RX.renderOffset[LX], !0), CX.setFloat32(AX.offset + 4 * LX, RX.TXX[LX], !0), CX.setFloat32(oX.offset + 4 * LX, RX.eyePosition[LX], !0), CX.setFloat32(iX.offset + 4 * LX, RX.shadowDirection[LX], !0)
    }

    function NX(XX) {
      const RX = new Uint32Array(Math.max(1, XX.length));
      return XX.forEach(((XX, CX) => {
        let {
          id: fX,
          rotation: aX
        } = XX;
        RX[CX] = 65535 & fX | (3 & aX) << 16
      })), RX
    }
    const eX = {
      off: 0,
      strict: 1,
      allow: 2
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);