export const id = 308;
export const ids = [308];
export const modules = {
  54189: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => gJ,
      f: () => PJ,
      g: () => WJ,
      j: () => FJ
    });
    var eJ = cJ(38699),
      sJ = cJ(40286),
      nJ = cJ(40280);

    function WJ(JJ, ZJ, cJ, eJ) {
      const sJ = nJ.v;
      ZJ.fill(0), JJ.gravity.toArray(ZJ, sJ.gravity), JJ.colorDead.toArray(ZJ, sJ.colorDead), cJ[sJ.ramp] = JJ.useRampGradients ? 1 : 0;
      const WJ = JJ.getColorGradients(),
        PJ = SJ(JJ, WJ, "colour", eJ);
      cJ[sJ.colorCount] = PJ;
      for (let nJ = 0; nJ < PJ; nJ++) {
        var xJ;
        const JJ = WJ[RJ(WJ, nJ)];
        ZJ[sJ.colorPositions + nJ] = JJ.gradient, JJ.color1.toArray(ZJ, sJ.color1 + 4 * nJ), (null !== (xJ = JJ.color2) && void 0 !== xJ ? xJ : JJ.color1).toArray(ZJ, sJ.color2 + 4 * nJ)
      }
      const FJ = JJ.getVelocityGradients(),
        iJ = SJ(JJ, FJ, "Kg", eJ);
      cJ[sJ.velocityCount] = iJ;
      for (let nJ = 0; nJ < iJ; nJ++) qJ(ZJ, sJ.Kg + 4 * nJ, FJ[RJ(FJ, nJ)]);
      const hJ = JJ.useRampGradients ? JJ.getColorRemapGradients() : null,
        CJ = SJ(JJ, hJ, "colour remap", eJ);
      cJ[sJ.remapCount] = CJ;
      for (let nJ = 0; nJ < CJ; nJ++) qJ(ZJ, sJ.remap + 4 * nJ, hJ[RJ(hJ, nJ)])
    }

    function PJ() {
      return {
        key: [],
        texels: new Uint8Array(4 * nJ.m)
      }
    }
    const xJ = [];

    function FJ(JJ, ZJ) {
      return iJ(JJ, xJ), !pJ(xJ, ZJ.key) && (ZJ.key.length = 0, ZJ.key.push(...xJ), ZJ.key.length > 0 && function(JJ, ZJ) {
        for (let cJ = 0; cJ < nJ.m; cJ++) sJ.p.GetCurrentGradient(cJ / nJ.m, JJ, ((JJ, ZJ, cJ) => {
          eJ.Color3.LerpToRef(JJ.color, ZJ.color, cJ, hJ)
        })), ZJ[4 * cJ] = 255 * hJ.r, ZJ[4 * cJ + 1] = 255 * hJ.g, ZJ[4 * cJ + 2] = 255 * hJ.b, ZJ[4 * cJ + 3] = 255
      }(JJ.getRampGradients(), ZJ.texels), !0)
    }

    function iJ(JJ, ZJ) {
      ZJ.length = 0;
      const cJ = JJ.useRampGradients ? JJ.getRampGradients() : null;
      if (null !== cJ && void 0 !== cJ && cJ.length) {
        ZJ.push(cJ.length);
        for (const JJ of cJ) ZJ.push(JJ.gradient, JJ.color.r, JJ.color.g, JJ.color.b)
      }
    }
    const hJ = new eJ.Color3;

    function SJ(JJ, ZJ, cJ, eJ) {
      return ZJ ? ZJ.length > nJ.d ? (eJ(`particleStops:${cJ}`, `GPU particles use the first 2 and last ${nJ.d-2} of more than ${nJ.d} ${cJ} gradient stops (${JJ.name})`), nJ.d) : ZJ.length : 0
    }

    function RJ(JJ, ZJ) {
      return ZJ < 2 || JJ.length <= nJ.d ? ZJ : JJ.length - nJ.d + ZJ
    }
    const CJ = new Float32Array(nJ.o),
      tJ = new Uint32Array(CJ.buffer);

    function gJ(JJ, ZJ, cJ) {
      return WJ(JJ, CJ, tJ, cJ), ZJ && pJ(tJ, ZJ) ? null : tJ.slice()
    }

    function pJ(JJ, ZJ) {
      if (JJ.length !== ZJ.length) return !1;
      for (let cJ = 0; cJ < JJ.length; cJ++)
        if (JJ[cJ] !== ZJ[cJ]) return !1;
      return !0
    }

    function qJ(JJ, ZJ, cJ) {
      var eJ;
      JJ[ZJ] = cJ.gradient, JJ[ZJ + 1] = cJ.factor1, JJ[ZJ + 2] = null !== (eJ = cJ.factor2) && void 0 !== eJ ? eJ : cJ.factor1
    }
  },
  43133: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ) {
      const eJ = ZJ * ZJ * 4,
        sJ = JJ[0].layers,
        nJ = sJ * (JJ.length - 1) + JJ[JJ.length - 1].layers,
        WJ = new Uint8Array(nJ * eJ);
      JJ.forEach(((ZJ, cJ) => {
        const nJ = cJ + 1 < JJ.length ? Math.min(ZJ.layers, sJ) : ZJ.layers;
        WJ.set(new Uint8Array(ZJ.pixels.buffer, ZJ.pixels.byteOffset, nJ * eJ), cJ * sJ * eJ)
      }));
      const PJ = Math.max(1, Math.min(nJ, cJ || nJ));
      if (PJ === nJ) return [{
        pixels: WJ,
        layers: nJ
      }];
      const xJ = [];
      for (let FJ = 0; FJ < nJ; FJ += PJ) {
        const JJ = Math.min(nJ, FJ + PJ);
        xJ.push({
          pixels: WJ.slice(FJ * eJ, JJ * eJ),
          layers: JJ - FJ
        })
      }
      return xJ
    }
    cJ.d(ZJ, {
      c: () => eJ,
      e: () => nJ
    });
    const sJ = new WeakMap;

    function nJ(JJ, ZJ, cJ) {
      var eJ, nJ;
      const WJ = null !== (eJ = sJ.get(JJ)) && void 0 !== eJ ? eJ : new Map;
      sJ.set(JJ, WJ);
      const PJ = null !== (nJ = WJ.get(ZJ[0])) && void 0 !== nJ ? nJ : [];
      WJ.set(ZJ[0], PJ);
      const xJ = PJ.find((JJ => JJ.urls.length === ZJ.length && JJ.urls.every(((JJ, cJ) => JJ === ZJ[cJ]))));
      if (xJ) return xJ.built;
      const FJ = {
        urls: [...ZJ],
        built: cJ()
      };
      return PJ.push(FJ), FJ.built.catch((() => {
        PJ.splice(PJ.indexOf(FJ), 1)
      })), FJ.built
    }
  },
  54186: (JJ, ZJ, cJ) => {
    function eJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const ZJ = new Set;
      return (cJ, eJ) => {
        ZJ.has(cJ) || (ZJ.add(cJ), console.warn(JJ + eJ))
      }
    }
    cJ.d(ZJ, {
      c: () => eJ
    })
  },
  54223: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      createLiteRendererAsync: () => lx,
      liteBabylonBackend: () => OJ,
      setPipelineFailureHook: () => PZ
    });
    var eJ = cJ(38699),
      sJ = cJ(39020),
      nJ = cJ(39405),
      WJ = cJ(38755),
      PJ = cJ(39414);
    class xJ extends PJ.c {
      constructor() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        super(...ZJ), this.color = new eJ.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: ZJ[0].rM().getUniqueId(),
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
          needAlphaBlendingForMesh: JJ => JJ.visibility < 1 || JJ.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const FJ = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      iJ = JJ => 1 << FJ.indexOf(JJ),
      hJ = iJ("VERTEXCOLOR"),
      SJ = iJ("INSTANCES"),
      RJ = iJ("THIN_INSTANCES"),
      CJ = iJ("INSTANCESCOLOR"),
      tJ = iJ("FOG"),
      gJ = iJ("LITE_FRONT_LAYER");

    function pJ(JJ, ZJ, cJ, eJ) {
      let sJ = 0;
      return JJ.isVerticesDataPresent("color") && (sJ |= hJ), "none" !== ZJ && (sJ |= SJ), "thin" === ZJ && (sJ |= RJ, JJ.isVerticesDataPresent("instanceColor") && (sJ |= CJ)), eJ.fogEnabled && JJ.applyFog && 0 !== eJ.fogMode && (sJ |= tJ), cJ >= 1 && (sJ |= gJ), sJ
    }

    function qJ(JJ, ZJ) {
      JJ.updateColor4("color", ZJ.color, ZJ.alpha)
    }
    var jJ = cJ(39345),
      IJ = cJ(38840),
      wJ = cJ(38766),
      LJ = cJ(38721),
      AJ = cJ(39333),
      bJ = cJ(39343),
      EJ = cJ(38741),
      HJ = cJ(38750),
      aJ = cJ(38763);
    const vJ = LJ.d.GLSL;
    class zJ {
      constructor(JJ, ZJ) {
        this.name = JJ, this.hg = ZJ, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.XM = {
          addOnce: JJ => {
            this.disposers.push(JJ)
          }
        }, this.uniqueId = ZJ.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      rM() {
        return this.hg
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
      needAlphaBlendingForMesh(JJ) {
        return (0, EJ.R)(this.model, JJ.visibility, JJ.hasVertexAlpha)
      }
      needAlphaTestingForMesh(JJ) {
        return (0, EJ.T)(this.model, JJ.visibility, JJ.hasVertexAlpha)
      }
      dispose() {
        (0, IJ.h)(this);
        for (const JJ of this.disposers.splice(0)) JJ()
      }
      get model() {
        return (0, EJ._)(this)
      }
    }
    const QJ = new WeakSet;

    function VJ(JJ) {
      return QJ.has(JJ)
    }

    function GJ(JJ) {
      QJ.add(JJ)
    }
    const kJ = {
      create: (JJ, ZJ) => ((0, wJ.n)(JJ, new zJ(JJ.name, ZJ)), HJ.e.defines()),
      write: () => {},
      addFeature: (JJ, ZJ) => {
        const cJ = JJ.mirror;
        ZJ.feature === bJ.k && ZJ.state.dirLightCount > 0 && (JJ.disableLighting = !0, (0, EJ.Y)(JJ)), "BLOXD_LIGHTING" in ZJ.defines && (0, IJ.g)(cJ), ZJ.feature === AJ.g && ((0, jJ.k)(ZJ.state, vJ), function(JJ, ZJ) {
          const cJ = JJ.rM().TC();
          setTimeout((() => {
            cJ.atlasArrays(ZJ.sources).then((cJ => {
              (0, jJ.b)(JJ, ZJ, cJ.map((JJ => ({
                atlas: JJ,
                layers: JJ.layers
              }))), cJ[0].layerWidth, vJ)
            })).catch((JJ => {
              console.error("Failed to build the atlas's texture arrays", JJ)
            }))
          }))
        }(cJ, ZJ.state))
      },
      texture: (JJ, ZJ, cJ) => {
        let {
          data: eJ,
          sets: sJ
        } = cJ;
        var nJ;
        (GJ(JJ), eJ) && (JJ.uvSet = null !== (nJ = null === sJ || void 0 === sJ ? void 0 : sJ.coordinatesIndex) && void 0 !== nJ ? nJ : 0, (0, wJ.V)(JJ.matrix, null !== sJ && void 0 !== sJ ? sJ : {}))
      },
      cube: GJ,
      canvas: (JJ, ZJ, cJ) => {
        let {
          width: eJ,
          height: sJ,
          mipmaps: nJ,
          samplingMode: WJ = aJ.k.trilinear,
          hasAlpha: PJ = !1,
          wrap: xJ = aJ.c.clamp
        } = cJ;
        const FJ = JJ.TC().createCanvas(eJ, sJ),
          iJ = new aJ.l("2d", {
            kind: "canvas",
            width: eJ,
            height: sJ,
            canvas: FJ
          }, {
            samplingMode: WJ,
            wrapU: xJ,
            wrapV: xJ,
            noMipmap: !nJ,
            invertY: !0
          });
        return iJ.hasAlpha = PJ, GJ(iJ), iJ
      }
    };
    var dJ = cJ(38857),
      MJ = cJ(38612);
    class YJ {
      constructor(JJ, ZJ, cJ) {
        this.engine = JJ, this.clearColor = ZJ, this.ambientColor = cJ, this.onBeforeRenderObservable = new MJ.e, this.onBeforeCameraRenderObservable = new MJ.e, this.onAfterRenderObservable = new MJ.e, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.ZH = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      TC() {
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
      addPendingData(JJ) {
        this.pending.push(JJ)
      }
      removePendingData(JJ) {
        const ZJ = this.pending.indexOf(JJ); - 1 !== ZJ && this.pending.splice(ZJ, 1)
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

    function uJ() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const OJ = {
      eeJ: uJ,
      msJ: (JJ, ZJ) => {
        const cJ = new YJ(JJ.engine, eJ.b.FromArray(ZJ.clearColor), eJ.Color3.FromArray(ZJ.ambientColor));
        (0, WJ.e)(kJ, cJ), JJ.hg = cJ,
          function(JJ, ZJ) {
            const cJ = Object.assign((0, dJ.g)(JJ, "camera"), {
              layerMask: 268435455
            });
            JJ.model.nodes.setWorldSource(cJ.row, JJ.model.view.worldMatrix), JJ.camera = ZJ.activeCamera = cJ
          }(JJ, cJ), (0, sJ.i)(JJ, ((JJ, ZJ, cJ) => (0, nJ.g)(JJ, ZJ, cJ, PJ.c)))
      },
      ysJ: () => {},
      setBabylonFog: () => {},
      XsJ: uJ,
      JnJ: () => {},
      linesFromArrays: (JJ, ZJ, cJ) => (0, nJ.g)(JJ, ZJ, cJ, xJ),
      Sg: () => {},
      osJ: uJ
    };
    var KJ = cJ(54286),
      lJ = cJ(54293),
      NJ = cJ(54303);
    class yJ {
      constructor(JJ) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const ZJ = new Promise((JJ => {
          this.refused = JJ
        }));
        this.deviceLost = Promise.race([JJ, ZJ]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(JJ) {
        (function(JJ) {
          const {
            name: ZJ,
            message: cJ
          } = null !== JJ && void 0 !== JJ ? JJ : {};
          return "InvalidStateError" === ZJ && "string" === typeof cJ && cJ.startsWith("GPUDevice.")
        })(JJ) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: JJ.message,
          framesRefused: !0
        }))
      }
    }
    var DJ = cJ(43133),
      BJ = cJ(40302);

    function rJ(JJ) {
      return Math.max(4, 4 * Math.ceil(JJ / 4))
    }

    function mJ(JJ, ZJ, cJ, eJ) {
      const sJ = JJ.createBuffer({
        label: eJ,
        size: rJ(ZJ.byteLength),
        usage: cJ,
        mappedAtCreation: !0
      });
      return new Uint8Array(sJ.getMappedRange(), 0, ZJ.byteLength).set(new Uint8Array(ZJ.buffer, ZJ.byteOffset, ZJ.byteLength)), sJ.unmap(), sJ
    }

    function fJ(JJ, ZJ) {
      return Math.floor(Math.log2(Math.max(JJ, ZJ))) + 1
    }

    function XJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      const WJ = JJ.createTexture({
          label: nJ,
          size: {
            width: cJ,
            height: eJ,
            depthOrArrayLayers: sJ
          },
          format: "rgba8unorm",
          mipLevelCount: fJ(cJ, eJ),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        PJ = (ZJ, cJ, eJ, nJ) => {
          JJ.queue.writeTexture({
            texture: WJ,
            mipLevel: cJ
          }, ZJ, {
            bytesPerRow: 4 * eJ,
            rowsPerImage: nJ
          }, {
            width: eJ,
            height: nJ,
            depthOrArrayLayers: sJ
          })
        };
      PJ(ZJ, 0, cJ, eJ);
      let xJ = 1;
      for (const FJ of function*(JJ, ZJ, cJ, eJ) {
          let sJ = JJ,
            nJ = ZJ,
            WJ = cJ;
          for (; nJ > 1 || WJ > 1;) {
            const JJ = Math.max(1, nJ >> 1),
              ZJ = Math.max(1, WJ >> 1),
              cJ = new Uint8Array(JJ * ZJ * eJ * 4),
              PJ = 4 * nJ;
            let xJ = 0;
            for (let FJ = 0; FJ < eJ; FJ++) {
              const eJ = FJ * PJ * WJ;
              for (let FJ = 0; FJ < ZJ; FJ++) {
                const ZJ = eJ + Math.min(2 * FJ, WJ - 1) * PJ,
                  iJ = eJ + Math.min(2 * FJ + 1, WJ - 1) * PJ;
                for (let eJ = 0; eJ < JJ; eJ++) {
                  const JJ = 4 * Math.min(2 * eJ, nJ - 1),
                    WJ = 4 * Math.min(2 * eJ + 1, nJ - 1);
                  for (let eJ = 0; eJ < 4; eJ++) cJ[xJ++] = sJ[ZJ + JJ + eJ] + sJ[ZJ + WJ + eJ] + sJ[iJ + JJ + eJ] + sJ[iJ + WJ + eJ] + 2 >> 2
                }
              }
            }
            yield {
              data: cJ,
              width: JJ,
              height: ZJ
            }, sJ = cJ, nJ = JJ, WJ = ZJ
          }
        }(ZJ, cJ, eJ, sJ)) PJ(FJ.data, xJ++, FJ.width, FJ.height);
      return WJ
    }
    const UJ = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function TJ(JJ) {
      if (JJ.startsWith("data:")) {
        const ZJ = JJ.search(/[;,]/);
        return `data:${ZJ>5?JJ.slice(5,ZJ):""} URL of ${JJ.length} characters`
      }
      return JJ.length > 80 ? `${JJ.slice(0,80)}...` : JJ
    }
    async function oJ(JJ) {
      const ZJ = await fetch(JJ);
      if (!ZJ.ok) throw new Error(`${TJ(JJ)}: ${ZJ.status} ${ZJ.statusText}`);
      return createImageBitmap(await ZJ.blob(), UJ)
    }
    async function JZ(JJ) {
      const ZJ = await oJ(JJ),
        cJ = new OffscreenCanvas(ZJ.width, ZJ.height),
        eJ = cJ.getContext("2d", {
          willReadFrequently: !0
        });
      if (!eJ) throw new Error("No 2D context to decode an image");
      eJ.drawImage(ZJ, 0, 0);
      const {
        data: sJ
      } = eJ.getImageData(0, 0, ZJ.width, ZJ.height);
      return ZJ.close(), {
        pixels: new Uint8Array(sJ.buffer, sJ.byteOffset, sJ.byteLength),
        width: cJ.width,
        height: cJ.height
      }
    }

    function ZZ(JJ, ZJ) {
      return (0, DJ.e)(JJ, ZJ.urls, (async () => {
        const cJ = await Promise.all(ZJ.urls.map((async (JJ, cJ) => {
            var eJ, sJ, nJ, WJ, PJ;
            return null !== (WJ = null !== (sJ = null === (nJ = ZJ.pixels) || void 0 === nJ ? void 0 : nJ[cJ]) && void 0 !== sJ ? sJ : null, PJ = ZJ.layerWidth, eJ = null !== WJ && void 0 !== WJ && WJ.byteLength && PJ && WJ.byteLength % (PJ * PJ * 4) === 0 ? {
              pixels: WJ,
              layerWidth: PJ,
              layers: WJ.byteLength / (PJ * PJ * 4)
            } : null) && void 0 !== eJ ? eJ : await async function(JJ) {
              const {
                pixels: ZJ,
                width: cJ
              } = await JZ(JJ);
              return {
                pixels: ZJ,
                layerWidth: cJ,
                layers: ZJ.byteLength / (cJ * cJ * 4)
              }
            }(JJ)
          }))),
          eJ = cJ[0].layerWidth;
        return (0, DJ.c)(cJ, eJ, JJ.limits.maxTextureArrayLayers).map(((cJ, sJ) => {
          let {
            pixels: nJ,
            layers: WJ
          } = cJ;
          return {
            texture: XJ(JJ, nJ, eJ, eJ, WJ, `atlas-${sJ}-${TJ(ZJ.urls[0])}`),
            layerWidth: eJ,
            layers: WJ
          }
        }))
      }))
    }
    const cZ = new Map([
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
      eZ = new Map([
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

    function sZ(JJ) {
      for (const ZJ of (0, BJ.l)(JJ))
        if (!eZ.has((0, BJ.j)(ZJ))) return !1;
      return !0
    }

    function nZ(JJ) {
      const ZJ = eZ.get(JJ);
      if (!ZJ) return null;
      const [cJ, eJ, sJ] = ZJ;
      return {
        srcFactor: cZ.get(cJ),
        dstFactor: cZ.get(eJ),
        operation: sJ
      }
    }
    let WZ = null;

    function PZ(JJ) {
      WZ = JJ
    }
    const xZ = new WeakSet;

    function FZ(JJ) {
      return xZ.has(JJ)
    }

    function iZ(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var nJ;
      FZ(JJ) || (null === (nJ = WZ) || void 0 === nJ || nJ(ZJ, cJ, eJ, sJ))
    }
    class hZ {
      constructor(JJ) {
        this.resources = JJ, this.matrixKey = {
          tS: 0
        }, this.attributesKey = {
          tS: 0
        }, this.inputs = Object.create(null);
        for (let ZJ = 0; ZJ < 4; ZJ++) this.inputs[`world${ZJ}`] = new CZ(this.matrixKey, 16 * ZJ, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(JJ, ZJ) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, JJ, !0), ZJ && this.resources.vertexBufferCreated(this.attributesKey, ZJ, !0)
      }
    }
    class SZ extends hZ {
      constructor(JJ, ZJ, cJ) {
        super(JJ), this.mesh = ZJ, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const eJ = this.inputs;
        let sJ = 0;
        for (const {
            size: WJ
          }
          of cJ) sJ += WJ;
        for (const {
            name: WJ,
            offset: PJ,
            size: xJ,
            type: FJ
          }
          of cJ) eJ[WJ] = new CZ(this.attributesKey, 4 * PJ, 4 * sJ, xJ, !0, FJ);
        this.rowStride = sJ, JJ.Y_.set(ZJ, this);
        const nJ = ZJ.isVerticesDataPresent;
        ZJ.isVerticesDataPresent = (JJ, cJ) => JJ in eJ || nJ.call(ZJ, JJ, cJ)
      }
      attach(JJ, ZJ) {
        this.matrices = JJ, this.attributes = ZJ, this.bind(JJ, ZJ), this.mirror(JJ, JJ.length, JJ.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      qJJ(JJ) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, JJ ? 64 * JJ : void 0)
      }
      jJJ() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(JJ, ZJ) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * JJ, 16 * ZJ)
      }
      attributeRows(JJ, ZJ) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, JJ * this.rowStride, ZJ * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(JJ, ZJ, cJ) {
        const eJ = this.mesh._thinInstanceDataStorage;
        eJ.matrixData = JJ, eJ.matrixBufferSize = ZJ, eJ.worldMatrices = null, eJ.instancesCount = cJ
      }
    }
    class RZ extends hZ {
      constructor(JJ, ZJ, cJ) {
        var eJ, sJ, nJ, WJ;
        super(JJ), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (eJ = null === cJ || void 0 === cJ ? void 0 : cJ.interleavedKinds) && void 0 !== eJ ? eJ : null, this.offsets = null !== (sJ = null === cJ || void 0 === cJ ? void 0 : cJ.interleavedOffsets) && void 0 !== sJ ? sJ : [], this.rowStride = null !== (nJ = null === cJ || void 0 === cJ ? void 0 : cJ.interleavedRowStride) && void 0 !== nJ ? nJ : 0, null === (WJ = this.layout) || void 0 === WJ || WJ.forEach(((JJ, ZJ) => {
          this.inputs[JJ] = new CZ(this.attributesKey, 4 * this.offsets[ZJ], 4 * this.rowStride, cJ.strides[JJ])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), JJ.batchUploads.set(ZJ, this), ZJ.XM.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(JJ) {
        const ZJ = this.packedBatch;
        return ZJ.renderSelf ? 0 === JJ ? this.packedSource : ZJ.instances[JJ - 1] : ZJ.instances[JJ]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(JJ, ZJ, cJ, eJ) {
        const sJ = (ZJ.renderSelf ? 1 : 0) + ZJ.rows.length;
        if (this.frame = eJ, this.count = sJ, this.packedSource = JJ, this.packedBatch = ZJ, 0 === sJ) return;
        if (JJ.getWorldMatrix(), 16 * sJ > this.matrices.length) {
          let JJ = this.matrices.length / 16;
          for (; JJ < sJ;) JJ *= 2;
          this.matrices = new Float32Array(16 * JJ), this.attributes &&= new Float32Array(JJ * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let nJ = 0;
        ZJ.renderSelf && this.packRow(nJ++, JJ, ZJ.row, cJ);
        for (let WJ = 0; WJ < ZJ.rows.length; WJ++) this.packRow(nJ++, ZJ.instances[WJ], ZJ.rows[WJ], cJ);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * sJ), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, sJ * this.rowStride)
      }
      packRow(JJ, ZJ, cJ, eJ) {
        const sJ = this.matrices;
        if (cJ < 0) sJ.set(ZJ.getWorldMatrix().m, 16 * JJ);
        else
          for (let FJ = 0; FJ < 16; FJ++) sJ[16 * JJ + FJ] = eJ[16 * cJ + FJ];
        const nJ = this.attributes;
        if (!nJ) return;
        const WJ = ZJ.mY,
          PJ = this.layout;
        for (let FJ = 0; FJ < PJ.length; FJ++) {
          var xJ;
          const ZJ = null !== (xJ = WJ[PJ[FJ]]) && void 0 !== xJ ? xJ : 0,
            cJ = JJ * this.rowStride + this.offsets[FJ];
          ZJ.toArray ? ZJ.toArray(nJ, cJ) : ZJ.copyToArray ? ZJ.copyToArray(nJ, cJ) : nJ[cJ] = ZJ
        }
      }
    }
    class CZ {
      constructor(JJ, ZJ, cJ, eJ) {
        let sJ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          WJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = JJ, this.byteOffset = ZJ, this.byteStride = cJ, this.size = eJ, this.instanced = sJ, this.type = nJ, this.normalized = WJ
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
    const tZ = "CANVAS_ALPHA_ONE",
      gZ = `override ${tZ}: bool = false;`,
      pZ = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function qZ(JJ, ZJ, cJ) {
      var eJ;
      let sJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const nJ = null !== (eJ = ZJ._colorFormat) && void 0 !== eJ ? eJ : "bgra8unorm",
        WJ = sJ ? 15 : 0;
      return cJ ? {
        ...JJ,
        targets: [{
          format: nJ,
          blend: {
            color: cJ,
            alpha: pZ
          },
          writeMask: WJ
        }]
      } : {
        ...JJ,
        constants: {
          ...JJ.constants,
          [tZ]: 1
        },
        targets: [{
          format: nJ,
          writeMask: WJ
        }]
      }
    }

    function jZ(JJ, ZJ) {
      JJ._renderables.push(ZJ)
    }

    function IZ(JJ) {
      return JJ._device
    }

    function wZ(JJ) {
      var ZJ, cJ;
      return null !== (ZJ = null === (cJ = JJ._frameGraph) || void 0 === cJ ? void 0 : cJ._tasks) && void 0 !== ZJ ? ZJ : []
    }

    function LZ(JJ) {
      return JJ._currentEncoder
    }

    function AZ(JJ) {
      return JJ.createBindGroupLayout({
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
    const bZ = "greater-equal",
      EZ = 2e5,
      HZ = 1e5,
      aZ = new WeakMap;

    function vZ(JJ, ZJ) {
      let cJ = aZ.get(JJ);
      if (!cJ) {
        cJ = {
          module: JJ.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, aZ.set(JJ, cJ)
      }
      const eJ = `${ZJ._colorFormat}|${ZJ._depthStencilFormat}|${ZJ._sampleCount}`;
      let sJ = cJ.pipelines.get(eJ);
      if (!sJ) {
        var nJ;
        const {
          module: WJ
        } = cJ;
        sJ = JJ.createRenderPipeline({
          label: `placeholder ${eJ}`,
          layout: JJ.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: WJ,
            entryPoint: "v"
          },
          fragment: {
            module: WJ,
            entryPoint: "f",
            targets: [{
              format: null !== (nJ = ZJ._colorFormat) && void 0 !== nJ ? nJ : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: ZJ._depthStencilFormat ? {
            format: ZJ._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: ZJ._sampleCount
          }
        }), cJ.pipelines.set(eJ, sJ)
      }
      return sJ
    }

    function zZ(JJ, ZJ, cJ) {
      const eJ = ZJ.eye,
        sJ = ZJ.viewMatrix;
      JJ[0] = eJ[0] + sJ[2] * cJ, JJ[1] = eJ[1] + sJ[6] * cJ, JJ[2] = eJ[2] + sJ[10] * cJ
    }
    var QZ = cJ(39455),
      VZ = cJ(54186),
      GZ = cJ(38732);
    const kZ = Math.PI,
      dZ = kZ / 1.95,
      MZ = [5e-4 / 94, 125e-7, 5e-4 / 18],
      YZ = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((JJ => {
        let [ZJ, cJ] = JJ;
        return .434 * kZ * Math.pow(2 * kZ / ZJ, 2) * cJ
      }));

    function uZ(JJ, ZJ, cJ) {
      const {
        up: eJ,
        mieDirectionalG: sJ
      } = JJ, nJ = 1 - lZ(1 - Math.exp(ZJ[1] / 45e4), 0, 1), WJ = JJ.rayleigh - (1 - nJ), PJ = Math.hypot(ZJ[0], ZJ[1], ZJ[2]), xJ = PJ > 0 ? 1 / PJ : 0, FJ = cJ.sunDir;
      for (let RJ = 0; RJ < 3; RJ++) FJ[RJ] = ZJ[RJ] * xJ;
      const iJ = FJ[0] * eJ[0] + FJ[1] * eJ[1] + FJ[2] * eJ[2],
        hJ = 1e3 * Math.max(0, 1 - Math.exp(-(dZ - Math.acos(lZ(iJ, -1, 1))) / 1.5));
      cJ.sunE = hJ;
      const SJ = .2 * JJ.turbidity * 1e-17 * JJ.mieCoefficient;
      for (let RJ = 0; RJ < 3; RJ++) {
        const JJ = MZ[RJ] * WJ,
          ZJ = YZ[RJ] * SJ,
          eJ = hJ / (JJ + ZJ);
        cJ.inScatterR[RJ] = JJ * eJ, cJ.inScatterM[RJ] = ZJ * eJ, cJ.extinctionBeta[RJ] = 8400 * JJ + 1250 * ZJ
      }
      return cJ.sunsetMix = lZ(Math.pow(1 - iJ, 5), 0, 1), cJ.sunDiscE = 19e3 * hJ, cJ.mieScale = (1 - sJ * sJ) / (4 * kZ), cJ.mieBase = 1 + sJ * sJ, cJ.mieSlope = 2 * sJ, cJ
    }
    const OZ = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const KZ = 1 / function(JJ) {
      const {
        A: ZJ,
        B: cJ,
        C: eJ,
        D: sJ,
        E: nJ,
        F: WJ
      } = OZ;
      return (JJ * (ZJ * JJ + eJ * cJ) + sJ * nJ) / (JJ * (ZJ * JJ + cJ) + sJ * WJ) - nJ / WJ
    }(1e3);

    function lZ(JJ, ZJ, cJ) {
      return Math.min(Math.max(JJ, ZJ), cJ)
    }
    const NZ = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function yZ(JJ, ZJ) {
      const cJ = new Map(ZJ),
        eJ = [],
        sJ = [],
        nJ = () => 0 === sJ.length || sJ[sJ.length - 1].active;
      let WJ = null;
      const PJ = () => {
        const JJ = [...cJ].filter((JJ => {
            let [, ZJ] = JJ;
            return !0 !== ZJ
          })),
          ZJ = JJ.map((JJ => {
            let [ZJ] = JJ;
            return ZJ
          })).join("|");
        WJ = JJ.length ? new RegExp(`\\b(${ZJ})\\b`, "g") : null
      };
      PJ();
      for (const xJ of JJ.split("\n")) {
        const JJ = NZ.exec(xJ);
        if (!JJ) {
          nJ() && eJ.push(WJ ? DZ(xJ, WJ, cJ) : xJ);
          continue
        }
        const ZJ = JJ[1],
          FJ = JJ[2].trim();
        if ("ifdef" === ZJ || "ifndef" === ZJ || "if" === ZJ) {
          const JJ = nJ(),
            eJ = "if" === ZJ ? BZ(FJ, cJ) : cJ.has(FJ) === ("ifdef" === ZJ);
          sJ.push({
            active: JJ && eJ,
            parentActive: JJ,
            taken: eJ
          })
        } else if ("elif" === ZJ || "else" === ZJ) {
          const JJ = sJ[sJ.length - 1];
          if (!JJ) throw new Error(`#${ZJ} without #if`);
          const eJ = !JJ.taken && ("else" === ZJ || BZ(FJ, cJ));
          JJ.active = JJ.parentActive && eJ, JJ.taken = JJ.taken || eJ
        } else if ("endif" === ZJ) {
          if (!sJ.pop()) throw new Error("#endif without #if")
        } else if (nJ()) {
          const [JJ, ...eJ] = FJ.split(/\s+/);
          "undef" === ZJ ? cJ.delete(JJ) : cJ.set(JJ, !eJ.length || eJ.join(" ")), PJ()
        }
      }
      if (sJ.length) throw new Error("Unterminated #if");
      return eJ.join("\n")
    }

    function DZ(JJ, ZJ, cJ) {
      return JJ.replace(ZJ, (JJ => {
        const ZJ = cJ.get(JJ);
        return "string" === typeof ZJ ? ZJ : JJ
      }))
    }

    function BZ(JJ, ZJ) {
      var cJ;
      const eJ = null !== (cJ = JJ.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== cJ ? cJ : [];
      let sJ = 0;
      const nJ = () => eJ[sJ],
        WJ = () => eJ[sJ++],
        PJ = JJ => {
          const cJ = /^\d/.test(JJ) ? JJ : ZJ.get(JJ);
          return "string" === typeof cJ ? parseInt(cJ) : Number.NaN
        },
        xJ = () => {
          const JJ = WJ();
          if ("!" === JJ) return !xJ();
          if ("(" === JJ) {
            const JJ = iJ();
            return WJ(), JJ
          }
          if ("defined" === JJ) {
            const JJ = "(" === nJ();
            JJ && WJ();
            const cJ = WJ();
            return JJ && WJ(), ZJ.has(cJ)
          }
          const cJ = nJ();
          if ("==" === cJ || "!=" === cJ || ">" === cJ || "<" === cJ || ">=" === cJ || "<=" === cJ) {
            WJ();
            const ZJ = PJ(JJ),
              eJ = PJ(WJ());
            if (Number.isNaN(ZJ) || Number.isNaN(eJ)) return !1;
            switch (cJ) {
              case "==":
                return ZJ === eJ;
              case "!=":
                return ZJ !== eJ;
              case ">":
                return ZJ > eJ;
              case "<":
                return ZJ < eJ;
              case ">=":
                return ZJ >= eJ;
              default:
                return ZJ <= eJ
            }
          }
          return ZJ.has(JJ)
        },
        FJ = () => {
          let JJ = xJ();
          for (;
            "&&" === nJ();) {
            WJ();
            const ZJ = xJ();
            JJ = JJ && ZJ
          }
          return JJ
        },
        iJ = () => {
          let JJ = FJ();
          for (;
            "||" === nJ();) {
            WJ();
            const ZJ = FJ();
            JJ = JJ || ZJ
          }
          return JJ
        },
        hJ = iJ();
      if (sJ !== eJ.length) throw new Error(`Cannot evaluate #if ${JJ}`);
      return hJ
    }
    var rZ = cJ(38821),
      mZ = cJ(38935),
      fZ = cJ(38939),
      XZ = cJ(42783),
      UZ = cJ(40345);
    const TZ = 32,
      oZ = [10, 3, 10],
      Jc = [21, 7, 21],
      Zc = Jc[0] * Jc[1] * Jc[2],
      cc = 0,
      ec = 1,
      sc = 2,
      nc = 3,
      Wc = 64,
      Pc = 512,
      xc = 4 * Zc,
      Fc = 1536,
      ic = xc + Zc * Fc,
      hc = 1073741824,
      Sc = ic + 1;

    function Rc(JJ, ZJ) {
      const cJ = JJ % ZJ;
      return cJ < 0 ? cJ + ZJ : cJ
    }

    function Cc(JJ, ZJ, cJ) {
      return eJ = Rc(JJ, Jc[0]), sJ = Rc(ZJ, Jc[1]), nJ = Rc(cJ, Jc[2]), eJ + Jc[0] * (sJ + Jc[1] * nJ);
      var eJ, sJ, nJ
    }

    function tc(JJ, ZJ, cJ) {
      return JJ + 8 * (ZJ + 8 * cJ)
    }

    function gc(JJ, ZJ, cJ) {
      return JJ + 4 * (ZJ + 4 * cJ)
    }
    const pc = 65535,
      qc = 0,
      jc = 1,
      Ic = 2,
      wc = 3;

    function Lc(JJ) {
      return Math.ceil(JJ * JJ / 32)
    }
    const Ac = 8192,
      bc = 1 << 18,
      Ec = 65536,
      Hc = 294912,
      ac = 128,
      vc = 4096,
      zc = 16,
      Qc = 16385,
      Vc = 81921,
      Gc = 147457,
      kc = 4194304;
    const dc = [0, 0, 0],
      Mc = [0, 0, 0];

    function Yc(JJ, ZJ, cJ, eJ) {
      ! function(JJ, ZJ, cJ) {
        const [eJ, sJ, nJ] = [JJ[0], JJ[1], JJ[2]];
        let WJ, PJ, xJ;
        Math.abs(sJ) < .99 ? (WJ = nJ, PJ = 0, xJ = -eJ) : (WJ = -sJ, PJ = eJ, xJ = 0);
        const FJ = Math.hypot(WJ, PJ, xJ);
        ZJ[0] = WJ / FJ, ZJ[1] = PJ / FJ, ZJ[2] = xJ / FJ, cJ[0] = sJ * ZJ[2] - nJ * ZJ[1], cJ[1] = nJ * ZJ[0] - eJ * ZJ[2], cJ[2] = eJ * ZJ[1] - sJ * ZJ[0]
      }(eJ, dc, Mc);
      const sJ = 1 / 32;
      for (const [nJ, WJ] of [
          [0, dc],
          [4, Mc]
        ]) {
        for (let cJ = 0; cJ < 3; cJ++) JJ[ZJ + nJ + cJ] = WJ[cJ] * sJ;
        JJ[ZJ + nJ + 3] = -(WJ[0] * cJ[0] + WJ[1] * cJ[1] + WJ[2] * cJ[2]) * sJ
      }
    }
    class uc {
      constructor() {
        this.words = new Uint32Array(Gc), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      Mh(JJ, ZJ) {
        this.parts = 0, this.refs = 0, this.view = JJ, this.viewAt = ZJ;
        const cJ = JJ[ZJ + 1] * JJ[ZJ + 6] - JJ[ZJ + 2] * JJ[ZJ + 5],
          eJ = JJ[ZJ + 2] * JJ[ZJ + 4] - JJ[ZJ] * JJ[ZJ + 6],
          sJ = JJ[ZJ] * JJ[ZJ + 5] - JJ[ZJ + 1] * JJ[ZJ + 4],
          nJ = Math.hypot(cJ, eJ, sJ) || 1;
        this.light[0] = cJ / nJ, this.light[1] = eJ / nJ, this.light[2] = sJ / nJ
      }
      add(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= vc || ! function(JJ, ZJ, cJ) {
            const eJ = JJ[ZJ],
              sJ = JJ[ZJ + 1],
              nJ = JJ[ZJ + 2],
              WJ = JJ[ZJ + 3],
              PJ = JJ[ZJ + 4],
              xJ = JJ[ZJ + 5],
              FJ = JJ[ZJ + 6],
              iJ = JJ[ZJ + 7],
              hJ = JJ[ZJ + 8],
              SJ = JJ[ZJ + 9],
              RJ = JJ[ZJ + 10],
              CJ = JJ[ZJ + 11],
              tJ = JJ[ZJ + 12],
              gJ = JJ[ZJ + 13],
              pJ = JJ[ZJ + 14],
              qJ = JJ[ZJ + 15],
              jJ = eJ * xJ - sJ * PJ,
              IJ = eJ * FJ - nJ * PJ,
              wJ = eJ * iJ - WJ * PJ,
              LJ = sJ * FJ - nJ * xJ,
              AJ = sJ * iJ - WJ * xJ,
              bJ = nJ * iJ - WJ * FJ,
              EJ = hJ * gJ - SJ * tJ,
              HJ = hJ * pJ - RJ * tJ,
              aJ = hJ * qJ - CJ * tJ,
              vJ = SJ * pJ - RJ * gJ,
              zJ = SJ * qJ - CJ * gJ,
              QJ = RJ * qJ - CJ * pJ,
              VJ = jJ * QJ - IJ * zJ + wJ * vJ + LJ * aJ - AJ * HJ + bJ * EJ;
            if (!(Math.abs(VJ) > 1e-12)) return !1;
            const GJ = 1 / VJ;
            return cJ[0] = (xJ * QJ - FJ * zJ + iJ * vJ) * GJ, cJ[1] = (nJ * zJ - sJ * QJ - WJ * vJ) * GJ, cJ[2] = (gJ * bJ - pJ * AJ + qJ * LJ) * GJ, cJ[3] = (RJ * AJ - SJ * bJ - CJ * LJ) * GJ, cJ[4] = (FJ * aJ - PJ * QJ - iJ * HJ) * GJ, cJ[5] = (eJ * QJ - nJ * aJ + WJ * HJ) * GJ, cJ[6] = (pJ * wJ - tJ * bJ - qJ * IJ) * GJ, cJ[7] = (hJ * bJ - RJ * wJ + CJ * IJ) * GJ, cJ[8] = (PJ * zJ - xJ * aJ + iJ * EJ) * GJ, cJ[9] = (sJ * aJ - eJ * zJ - WJ * EJ) * GJ, cJ[10] = (tJ * AJ - gJ * wJ + qJ * jJ) * GJ, cJ[11] = (SJ * wJ - hJ * AJ - CJ * jJ) * GJ, cJ[12] = (xJ * HJ - PJ * vJ - FJ * EJ) * GJ, cJ[13] = (eJ * vJ - sJ * HJ + nJ * EJ) * GJ, cJ[14] = (gJ * IJ - tJ * LJ - pJ * jJ) * GJ, cJ[15] = (hJ * LJ - SJ * IJ + RJ * jJ) * GJ, !0
          }(ZJ, cJ, this.inverse)) return;
        const {
          view: eJ,
          viewAt: sJ
        } = this, nJ = cJ;
        let WJ = 1 / 0,
          PJ = 1 / 0,
          xJ = -1 / 0,
          FJ = -1 / 0,
          iJ = -1 / 0;
        const [hJ, SJ, RJ] = this.light;
        for (let wJ = 0; wJ < 8; wJ++) {
          const cJ = 1 & wJ ? JJ.hi[0] : JJ.lo[0],
            CJ = 2 & wJ ? JJ.hi[1] : JJ.lo[1],
            tJ = 4 & wJ ? JJ.hi[2] : JJ.lo[2],
            gJ = cJ * ZJ[nJ] + CJ * ZJ[nJ + 4] + tJ * ZJ[nJ + 8] + ZJ[nJ + 12],
            pJ = cJ * ZJ[nJ + 1] + CJ * ZJ[nJ + 5] + tJ * ZJ[nJ + 9] + ZJ[nJ + 13],
            qJ = cJ * ZJ[nJ + 2] + CJ * ZJ[nJ + 6] + tJ * ZJ[nJ + 10] + ZJ[nJ + 14],
            jJ = eJ[sJ] * gJ + eJ[sJ + 1] * pJ + eJ[sJ + 2] * qJ + eJ[sJ + 3],
            IJ = eJ[sJ + 4] * gJ + eJ[sJ + 5] * pJ + eJ[sJ + 6] * qJ + eJ[sJ + 7];
          WJ = Math.min(WJ, jJ), PJ = Math.min(PJ, IJ), xJ = Math.max(xJ, jJ), FJ = Math.max(FJ, IJ), iJ = Math.max(iJ, hJ * gJ + SJ * pJ + RJ * qJ)
        }
        if (xJ < -1 || FJ < -1 || WJ >= 1 || PJ >= 1) return;
        const CJ = this.parts++,
          tJ = this.rects;
        tJ[4 * CJ] = Oc(WJ), tJ[4 * CJ + 1] = Oc(PJ), tJ[4 * CJ + 2] = Oc(xJ), tJ[4 * CJ + 3] = Oc(FJ);
        const gJ = this.inverse,
          {
            cell: pJ,
            dims: qJ,
            lo: jJ
          } = JJ,
          IJ = Vc + CJ * zc;
        for (let wJ = 0; wJ < 3; wJ++) this.floats[IJ + 4 * wJ] = gJ[wJ] / pJ, this.floats[IJ + 4 * wJ + 1] = gJ[4 + wJ] / pJ, this.floats[IJ + 4 * wJ + 2] = gJ[8 + wJ] / pJ, this.floats[IJ + 4 * wJ + 3] = (gJ[12 + wJ] - jJ[wJ]) / pJ;
        this.words[IJ + 12] = JJ.at, this.floats[IJ + 13] = iJ + .001 * (1 + Math.abs(iJ)), this.words[IJ + 14] = qJ[0] | qJ[1] << 8 | qJ[2] << 16
      }
      finish() {
        const JJ = ac,
          {
            counts: ZJ,
            rects: cJ,
            words: eJ
          } = this;
        ZJ.fill(0);
        let sJ = 0,
          nJ = 0;
        for (; nJ < this.parts; nJ++) {
          const eJ = 4 * nJ,
            WJ = (cJ[eJ + 2] - cJ[eJ] + 1) * (cJ[eJ + 3] - cJ[eJ + 1] + 1);
          if (sJ + WJ > 65536) break;
          sJ += WJ;
          for (let sJ = cJ[eJ + 1]; sJ <= cJ[eJ + 3]; sJ++)
            for (let nJ = cJ[eJ]; nJ <= cJ[eJ + 2]; nJ++) ZJ[sJ * JJ + nJ]++
        }
        let WJ = 0;
        for (let xJ = 0; xJ < 16384; xJ++) eJ[xJ] = WJ, WJ += ZJ[xJ], ZJ[xJ] = eJ[xJ];
        eJ[16384] = WJ;
        for (let xJ = 0; xJ < nJ; xJ++) {
          const sJ = 4 * xJ;
          for (let nJ = cJ[sJ + 1]; nJ <= cJ[sJ + 3]; nJ++)
            for (let WJ = cJ[sJ]; WJ <= cJ[sJ + 2]; WJ++) eJ[Qc + ZJ[nJ * JJ + WJ]++] = xJ
        }
        const PJ = this.floats;
        for (let xJ = 0; xJ < 16384; xJ++) {
          const JJ = Qc + eJ[xJ],
            ZJ = JJ + Math.min(eJ[xJ + 1] - eJ[xJ], 64);
          for (let cJ = JJ + 1; cJ < ZJ; cJ++) {
            const ZJ = eJ[cJ],
              sJ = PJ[81934 + ZJ * zc];
            let nJ = cJ - 1;
            for (; nJ >= JJ && PJ[81934 + eJ[nJ] * zc] < sJ; nJ--) eJ[nJ + 1] = eJ[nJ];
            eJ[nJ + 1] = ZJ
          }
        }
        this.refs = sJ
      }
    }

    function Oc(JJ) {
      return Math.min(127, Math.max(0, Math.floor((.5 * JJ + .5) * ac)))
    }

    function Kc(JJ, ZJ, cJ, eJ, sJ) {
      for (let nJ = 0; nJ < 4; nJ++)
        for (let WJ = 0; WJ < 4; WJ++) sJ[4 * nJ + WJ] = JJ[ZJ + 4 * nJ] * cJ[eJ + WJ] + JJ[ZJ + 4 * nJ + 1] * cJ[eJ + 4 + WJ] + JJ[ZJ + 4 * nJ + 2] * cJ[eJ + 8 + WJ] + JJ[ZJ + 4 * nJ + 3] * cJ[eJ + 12 + WJ]
    }

    function lc(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = JJ[0] - ZJ,
        WJ = JJ[1] - cJ,
        PJ = JJ[2] - eJ,
        xJ = JJ[3] - ZJ,
        FJ = JJ[4] - cJ,
        iJ = JJ[5] - eJ,
        hJ = JJ[6] - ZJ,
        SJ = JJ[7] - cJ,
        RJ = JJ[8] - eJ;
      if (Math.min(nJ, xJ, hJ) > sJ || Math.max(nJ, xJ, hJ) < -sJ) return !1;
      if (Math.min(WJ, FJ, SJ) > sJ || Math.max(WJ, FJ, SJ) < -sJ) return !1;
      if (Math.min(PJ, iJ, RJ) > sJ || Math.max(PJ, iJ, RJ) < -sJ) return !1;
      const CJ = xJ - nJ,
        tJ = FJ - WJ,
        gJ = iJ - PJ,
        pJ = hJ - xJ,
        qJ = SJ - FJ,
        jJ = RJ - iJ,
        IJ = tJ * jJ - gJ * qJ,
        wJ = gJ * pJ - CJ * jJ,
        LJ = CJ * qJ - tJ * pJ;
      if (Math.abs(IJ * nJ + wJ * WJ + LJ * PJ) > sJ * (Math.abs(IJ) + Math.abs(wJ) + Math.abs(LJ))) return !1;
      const AJ = [CJ, tJ, gJ, pJ, qJ, jJ, nJ - hJ, WJ - SJ, PJ - RJ];
      for (let bJ = 0; bJ < 3; bJ++) {
        const JJ = AJ[3 * bJ],
          ZJ = AJ[3 * bJ + 1],
          cJ = AJ[3 * bJ + 2];
        for (let eJ = 0; eJ < 3; eJ++) {
          const CJ = 0 === eJ ? 0 : 1 === eJ ? cJ : -ZJ,
            tJ = 0 === eJ ? -cJ : 1 === eJ ? 0 : JJ,
            gJ = 0 === eJ ? ZJ : 1 === eJ ? -JJ : 0,
            pJ = CJ * nJ + tJ * WJ + gJ * PJ,
            qJ = CJ * xJ + tJ * FJ + gJ * iJ,
            jJ = CJ * hJ + tJ * SJ + gJ * RJ,
            IJ = sJ * (Math.abs(CJ) + Math.abs(tJ) + Math.abs(gJ));
          if (Math.min(pJ, qJ, jJ) > IJ || Math.max(pJ, qJ, jJ) < -IJ) return !1
        }
      }
      return !0
    }
    const Nc = new Float32Array(1);
    new Uint32Array(Nc.buffer);
    var yc = cJ(40348);

    function Dc(JJ) {
      const [ZJ, cJ, eJ] = yc.s;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${JJ.group}) @binding(${JJ.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${ZJ-1}, ${cJ-1}, ${eJ-1});\n}\n`
    }

    function Bc(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [sJ, nJ, WJ] = Jc, [PJ, xJ, FJ] = oZ, iJ = Math.log2(TZ), hJ = eJ ? "var<private> bloxdSpCrossed: bool;\n" : "", SJ = eJ ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${JJ.group}) @binding(${JJ.tR}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${JJ.group}) @binding(${JJ.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${cJ?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${hJ}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${jc}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${Ic}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${cJ?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${wc}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${sJ}, ${nJ}, ${WJ});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${sJ} * (s.y + ${nJ} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${PJ}, ${xJ}, ${FJ}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${iJ}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${nc}u) {\n\t\treturn named && state == ${sc}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${xc}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${ic}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${ZJ?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${ZJ?`\t\tif (exits && step > 0 && step % ${fc} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${iJ}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${cc}u || kind == ${ec}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${sc}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${xc}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${SJ}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const rc = {
      group: 0,
      uniform: 0,
      tR: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function mc() {
      const JJ = rc;
      return `${Dc(JJ)}${Bc(JJ,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${yc.e}>,\n}\n@group(${JJ.group}) @binding(${JJ.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${JJ.group}) @binding(${JJ.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${yc.k})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${yc.e}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${yc.h}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const fc = 2;
    const Xc = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function Uc(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const eJ = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${ZJ.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        sJ = "trace" === cJ || "lit" === cJ,
        nJ = "maskEdge" === cJ ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        WJ = sJ ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${ZJ.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${ZJ.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===cJ?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${nJ};\n`;
      return `${eJ}${JJ.sunShadow?`var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${sJ?function(){const[JJ,ZJ,cJ]=yc.s;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${JJ}.0, ${ZJ}.0, ${cJ}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${WJ}}\n`:""}${JJ.airShadow?`fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${ZJ.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${ZJ.renderOffset});\n}\n`:""}`
    }
    const Tc = "bloxdSpOwnTexture";

    function oc(JJ) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${JJ.texture}) - 1u)))`
    }
    const Je = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${QZ.h.map((JJ=>{let[ZJ,cJ]=JJ;return`\tbloxdSpOut.${ZJ} = (bloxdSpWord & ${cJ}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function Ze(JJ) {
      return `bloxdSpFlags(${JJ})`
    }
    const ce = `${XZ.j}.eyePosition`;

    function ee(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = JJ.indexOf(ZJ);
      if (nJ < 0 || JJ.indexOf(ZJ, nJ + 1) >= 0) throw new Error(`Lite's ${sJ} program changed at the shader pack ${eJ} hook: ${nJ<0?"no":"more than one"} anchor (lite/${sJ}ShaderPack.ts)`);
      return JJ.slice(0, nJ) + cJ + JJ.slice(nJ + ZJ.length)
    }

    function se(JJ) {
      return JJ.sunShadow || JJ.airShadow
    }

    function ne(JJ, ZJ) {
      return ZJ && se(JJ)
    }
    const We = {
      group: XZ.e,
      ...XZ.r
    };

    function Pe(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!se(JJ)) return "";
      if (ZJ) {
        const ZJ = We,
          sJ = "trace" === cJ || "lit" === cJ;
        let nJ = "";
        JJ.sunShadow && (nJ = sJ ? `${Bc(ZJ,!0,"lit"===cJ)}${eJ=ZJ,`@group(${eJ.group}) @binding(${eJ.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${eJ.group}) @binding(${eJ.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(JJ, ZJ, cJ) {
          const eJ = `@group(${JJ}) @binding(${ZJ}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return cJ ? `${eJ}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${Xc}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((JJ=>`\t{\n\t\tlet o = vec2i(${JJ});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : eJ
        }(ZJ.group, XZ.t, "maskEdge" === cJ));
        const WJ = {
          shadowDirection: `${XZ.j}.shadowDirection`,
          renderOffset: `${XZ.j}.renderOffset`,
          eyePosition: `${XZ.j}.eyePosition`
        };
        return `${Dc(ZJ)}${nJ}${function(JJ){const[ZJ,cJ,eJ]=yc.s;return`@group(${JJ.group}) @binding(${JJ.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${JJ.group}) @binding(${JJ.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${ZJ}.0, ${cJ}.0, ${eJ}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(ZJ)}${Uc(JJ,WJ,cJ)}`
      }
      var eJ;
      return `${JJ.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${JJ.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function xe(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!ZJ) return "";
      const nJ = (WJ = "fragmentInputs.vPositionW", PJ = JJ.sunShadow ? {
        normal: cJ,
        flags: eJ
      } : null, `\n\tbloxdSpShadowPosition = ${WJ};\n${PJ?`\tbloxdSpShadowNormal = normalize(${PJ.normal});\n\tbloxdSpShadowEmissive = (${PJ.flags} & ${QZ.e.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${PJ.flags} & ${QZ.i}u) != 0u;\n`:""}`);
      var WJ, PJ;
      return JJ.sunShadow && ("mask" === sJ || "maskEdge" === sJ) ? `${nJ}${xJ="fragmentInputs.position",FJ="maskEdge"===sJ,`\n\tbloxdSpShadowPixel = vec2i(${xJ}.xy);\n${FJ?`\tbloxdSpShadowZ = ${xJ}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${xJ}.z), dpdy(${xJ}.z));\n`:""}`}` : nJ;
      var xJ, FJ
    }
    const Fe = "bloxdSpTextureRotation",
      ie = "bloxdSpTextureLayers",
      he = `@group(${XZ.e}) @binding(${XZ.x}) var<storage, read> ${ie}: array<u32>;\n`;

    function Se(JJ) {
      return `\tvertexOutputs.vPackTexture = ${ie}[min(u32(${JJ}), arrayLength(&${ie}) - 1u)];\n`
    }

    function Re(JJ) {
      return void 0 !== JJ.uv
    }

    function Ce(JJ) {
      if (!JJ) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
      if (Re(JJ)) return function(JJ) {
        const {
          texture: ZJ,
          cells: cJ,
          layers: eJ
        } = JJ, sJ = `textureDimensions(${ZJ}, bloxdSpLevel)`, nJ = cJ ? `max(vec2u(vec2f(${sJ}) / ${cJ}), vec2u(1u))` : sJ, WJ = cJ ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${nJ};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${cJ}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${cJ}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${ZJ}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${sJ} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${nJ};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${ZJ}, bloxdSpAt, bloxdSpLevel);\n}\n`;
        let PJ;
        if (cJ)
          if (1 === eJ.length) PJ = `\treturn bloxdSpOwnTexel(${eJ[0]}, bloxdSpUv, bloxdSpLevel);\n`;
          else {
            const JJ = eJ.length - 1;
            PJ = `\tvar bloxdSpColour = bloxdSpOwnTexel(${eJ[JJ]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
            for (let ZJ = JJ - 1; ZJ >= 0; ZJ--) PJ += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${eJ[ZJ]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
            PJ += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
          }
        else PJ = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
        return `${JJ.id?`var<private> ${Tc}: u32;\n`:""}${WJ}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${oc(JJ)};\n\treturn ${nJ};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${JJ.id?Tc:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${oc(JJ)};\n${PJ}}\n`
      }(JJ);
      const ZJ = JJ,
        cJ = JJ => {
          const cJ = JJ > 0 ? `bloxdSpLayer - ${ZJ.layers*JJ}u` : "bloxdSpLayer";
          return `return textureSampleLevel(textureAtlas${JJ}, ${ZJ.sampler}, bloxdSpTurned, ${cJ}, round(bloxdSpMipLevel));`
        };
      let eJ = "";
      for (let nJ = 0; nJ < ZJ.count - 1; nJ++) eJ += `\tif (bloxdSpLayer < ${ZJ.layers*(nJ+1)}u) {\n\t\t${cJ(nJ)}\n\t}\n`;
      const sJ = ZJ.frame ? `${ZJ.frame("f32(bloxdSpTextureId - 1u)","let bloxdSpFrame = ")}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n` : "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
      return `var<private> ${Fe}: u32;\n${he}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${Fe} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${Fe} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${Fe} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${sJ}${eJ}\t${cJ(ZJ.count-1)}\n}\n`
    }

    function te(JJ, ZJ, cJ) {
      return !!JJ.surface && "bloxdDefaultSurface" !== JJ.surface && function(JJ, ZJ) {
        return "liquid" === ZJ || !JJ
      }(ZJ, cJ)
    }

    function ge(JJ, ZJ) {
      return JJ.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${ZJ.vertexLocalPosition}, ${Ze(ZJ.vertexFlags)});\n\t\tlet bloxdSpVertex = ${JJ.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
    }

    function pe(JJ, ZJ, cJ, eJ, sJ) {
      if (!JJ.surface) return "";
      const nJ = (JJ, ZJ) => `\n\tlet bloxdSpTexelUV = ${JJ};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${ZJ}) - 1u));`;
      let WJ = "",
        PJ = "0u, 0u, vec2f(0.0), 0.0";
      const xJ = eJ && Re(eJ) ? eJ : null,
        FJ = eJ && !Re(eJ) ? eJ : null;
      if (xJ) {
        WJ = `${xJ.id?`\n\tlet bloxdSpTexture = ${xJ.id};\n\t${Tc} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${xJ.uv};${nJ(function(JJ,ZJ){var cJ;return`${null!==(cJ=JJ.levelUv)&&void 0!==cJ?cJ:JJ.cells?`${ZJ} / ${JJ.cells}`:ZJ} * vec2f(textureDimensions(${JJ.texture}))`}(xJ,"bloxdSpUv"),xJ.texture)}`, PJ = (xJ.id ? `${Tc}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
      } else FJ && (WJ = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;\n\t${Fe} = bloxdSpTexture >> 16u;${nJ(`fragmentInputs.vMainUV1 * ${(0,rZ.mb)(FJ.width)}`,"textureAtlas0")}`, PJ = `bloxdSpTexture & 0xffffu, ${Fe}, fragmentInputs.vMainUV1, bloxdSpMipLevel`);
      const iJ = sJ.overlayColour,
        hJ = iJ ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
        SJ = "bloxdDefaultSurface" !== JJ.surface || iJ ? `\n\tbaseColor = vec4f(${hJ}, baseColor.a);` : "",
        RJ = te(JJ, ZJ, cJ) ? `\n\t${sJ.alphaOut} = bloxdSpSurface.alpha;` : "";
      return `${WJ}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${sJ.alpha}, ${sJ.enchantTier}, ${sJ.enchantColour}, ${sJ.enchantSpeed}, ${null!==iJ&&void 0!==iJ?iJ:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${sJ.normal}, ${sJ.localPosition}, ${Ze(sJ.flags)}, ${PJ});\n\tlet bloxdSpSurface = ${JJ.surface}(bloxdSpSurfaceIn);${SJ}${RJ}\n`
    }
    const qe = "bloxdSpLightIn";

    function je(JJ, ZJ, cJ, eJ) {
      if (!JJ.light) return "";
      const {
        lambert: sJ,
        diffuse: nJ,
        emissive: WJ,
        ambient: PJ,
        fogColour: xJ,
        fogAlpha: FJ,
        normal: iJ,
        glow: hJ
      } = eJ, SJ = [`${rZ.k}.rgb`, `${rZ.k}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", rZ.h], RJ = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

      function CJ(JJ, ZJ) {
        return null === hJ ? JJ : `mix(${JJ}, ${ZJ}, ${hJ})`
      }
      const tJ = (ZJ ? SJ.map(((JJ, ZJ) => CJ(JJ, RJ[ZJ]))) : RJ).join(", "),
        gJ = cJ ? CJ(sJ, "0.0") : "0.0";
      return `\tvar ${qe} = BloxdLightIn(vec3f(0.0), ${gJ}, ${nJ}, ${CJ(WJ,"vec3f(1.0)")}, ${PJ}, ${tJ}, ${xJ}, ${FJ}, fragmentInputs.vPositionW, ${iJ}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${qe}.litColour = bloxdLitColour(bloxdSpSurface, ${qe});\n`
    }

    function Ie(JJ) {
      return JJ.light ? `\n\t{\n\t\tlet bloxdSpLight = ${JJ.light}(bloxdSpSurface, ${qe});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
    }
    const we = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
      Le = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
      Ae = "\treturn color;\n}",
      be = {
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
    const Ee = Object.freeze({});

    function He(JJ) {
      var ZJ;
      return !(null === (ZJ = (0, UZ.d)(JJ)) || void 0 === ZJ || !ZJ.sceneDepth)
    }

    function ae(JJ) {
      const ZJ = (0, UZ.d)(JJ);
      return !!ZJ && te(ZJ.hooks, ZJ.strict, ZJ.program)
    }

    function ve(JJ, ZJ, cJ, eJ) {
      return ee(JJ, ZJ, cJ, eJ, "terrain")
    }

    function ze(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
      const nJ = function(JJ) {
          return (0, UZ.b)(JJ.packVariant, JJ.liquid ? "liquid" : "terrain")
        }(JJ),
        {
          hooks: WJ
        } = nJ,
        PJ = ne(nJ, eJ),
        xJ = "edge" === sJ ? "maskEdge" : "plain" === sJ ? "mask" : "trace",
        FJ = ge(WJ, be);
      FJ && (ZJ = ve(ZJ, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${FJ}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
      const iJ = "atlas" === JJ.texture ? {
          count: JJ.atlasCount,
          layers: JJ.atlasLayers,
          width: JJ.J_,
          sampler: "atlasSampler",
          frame: JJ.animated ? cJ : null
        } : null,
        hJ = `${nJ.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${xe(nJ,PJ,be.normal,be.flags,xJ)}${pe(WJ,nJ.strict,nJ.program,iJ,be)}`;
      hJ && (ZJ = ve(ZJ, we, `${we.slice(0,-1)}${hJ}`, "surface"));
      const SJ = Ie(WJ);
      return SJ && (ZJ = ve(ZJ, Le, `${je(WJ,JJ.lighting,JJ.dirLightCount>0,be)}${Le}`, "light input"), ZJ = ve(ZJ, Ae, `${SJ.slice(1)}${Ae}`, "light")), `${(0,XZ.C)()}${nJ.sceneDepth?`@group(${XZ.e}) @binding(${XZ.n}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${ce};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${Pe(nJ,PJ,xJ)}${Ce(iJ)}${Je}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${nJ.code}${ZJ}`
    }
    const Qe = LJ.d.WGSL;

    function Ve(JJ) {
      return void 0 !== JJ.packVariant
    }
    const Ge = {
        enJ: 0,
        snJ: 4,
        nnJ: 8,
        WnJ: 12,
        fogInfos: 16,
        fogColour: 20,
        outputHeight: 23,
        sceneAmbient: 24,
        dirLights: 28,
        aoLevels: 44
      },
      ke = Ge.aoLevels + 4,
      de = {
        diffuse: 0,
        ambientAndCutoff: 4,
        emissiveAndLevel: 8,
        anim: 12
      },
      Me = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
      Ye = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
      ue = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
      Oe = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
      Ke = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
      le = {
        position: 0,
        normal: 1,
        color: 2,
        uv: 3,
        packedLight: 5,
        blockFlagWords: 7
      },
      Ne = 0,
      ye = 3,
      De = 4,
      Be = 5,
      re = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${mZ.b}, ${mZ.b}, corner == 0u || corner == 3u);\n\tlet dv = select(-${mZ.b}, ${mZ.b}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
      me = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((JJ=>fZ.e>>JJ&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
    const fe = {
      rh: "material.anim.x",
      stride: "material.anim.y",
      count: "material.anim.z",
      perTexture: JJ => `animDataPerTex[${JJ}]`
    };

    function Xe(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fe;
      return `\n\tlet atlasIdxIn = ${JJ};\n\tlet animTick = ${cJ.rh};\n\tlet animTickStride = ${cJ.stride};\n\tlet numAnimTextures = ${cJ.count};\n\t${(0,AJ.d)(LJ.d.WGSL,cJ.perTexture)}\n\t${ZJ}animLayer;\n`
    }

    function Ue(JJ) {
      const ZJ = (ZJ, cJ) => {
        const eJ = ZJ > 0 ? `fragmentInputs.texAtlasIndex - ${JJ.atlasLayers.toFixed(1)} * ${ZJ.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
        return `${cJ?"textureSampleLevel":"textureSample"}(textureAtlas${ZJ}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${eJ}))${cJ?", atlasLod":""})`
      };
      if (1 === JJ.atlasCount) return `baseColor = ${ZJ(0,!1)};`;
      let cJ = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,rZ.mb)(JJ.J_)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
      for (let eJ = 0; eJ < JJ.atlasCount; eJ++) {
        const sJ = JJ.atlasLayers * (eJ + 1) - .5;
        cJ += `${eJ>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,rZ.mb)(sJ)}) {\n\t\tbaseColor = ${ZJ(eJ,!0)};\n\t}`
      }
      return cJ
    }

    function Te(JJ) {
      return `terrain-${JJ.texture}${"atlas"===JJ.texture?JJ.atlasCount:""}${JJ.animated?"-anim":""}${JJ.alphaTest?"-test":""}${JJ.lighting?"-lit":""}-dir${JJ.dirLightCount}${JJ.packed?"-packed":""}${Ve(JJ)?`-sp${JJ.packVariant}`:""}${JJ.liquid?"-liquid":""}${JJ.resting?"-rest":""}`
    }

    function oe(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      const eJ = function(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
        const cJ = "none" !== JJ.texture,
          eJ = "atlas" === JJ.texture,
          sJ = JJ.dirLightCount > 0,
          nJ = Ve(JJ);
        if (JJ.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${JJ.dirLightCount}`);
        let WJ = 1,
          PJ = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
        if (eJ) {
          JJ.animated && (PJ += `@group(2) @binding(${WJ++}) var<storage, read> animDataPerTex: array<f32>;\n`), PJ += `@group(2) @binding(${WJ++}) var atlasSampler: sampler;\n`;
          for (let ZJ = 0; ZJ < JJ.atlasCount; ZJ++) PJ += `@group(2) @binding(${WJ++}) var textureAtlas${ZJ}: texture_2d_array<f32>;\n`
        } else "single" === JJ.texture && (PJ += `@group(2) @binding(${WJ++}) var diffuseSamplerSampler: sampler;\n`, PJ += `@group(2) @binding(${WJ++}) var diffuseSampler: texture_2d<f32>;\n`);
        const xJ = function(JJ) {
            const ZJ = le,
              cJ = "none" !== JJ.texture,
              eJ = "atlas" === JJ.texture,
              sJ = Ve(JJ);
            return JJ.packed ? {
              declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${cJ?"uv: vec2f,":""}\n\t${eJ?"texAtlasIndices: f32,":""}\n\t${JJ.lighting?"aPackedLightLevels: f32,":""}\n\t${sJ?"blockFlagWords: vec2u,":""}\n}\n${re}\n${me}\n${"single"===JJ.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
              parameter: "packedInputs: PackedVertexInputs",
              decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${cJ?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===JJ.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${eJ?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${JJ.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${sJ?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n`
            } : {
              declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${ZJ.position}) position: vec3f,\n\t@location(${ZJ.normal}) normal: vec4f,\n\t@location(${ZJ.color}) color: vec4f,\n\t${cJ?`@location(${ZJ.uv}) uv: vec2f,`:""}\n\t${JJ.lighting?`@location(${ZJ.packedLight}) aPackedLightLevels: f32,`:""}\n\t${sJ?`@location(${ZJ.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
              parameter: "vertexInputs: VertexInputs",
              decode: ""
            }
          }(JJ),
          FJ = `\n${ue}\n${Me}\n${Ye}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${PJ}\n${gZ}\n${xJ.declarations}\nstruct Varyings {\n\t${"none"===ZJ?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${JJ.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${sJ?"@location(5) vTerrainLambert: f32,":""}\n\t${cJ?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${eJ?"@location(7) texAtlasIndex: f32,":""}\n\t${JJ.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${nJ?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${nJ&&eJ?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${JJ.resting?"":(0,rZ.s)(Qe)}\n${Ke}\n\n@vertex\nfn mainVertex(${xJ.parameter}) -> Varyings {\n\t${xJ.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${nJ?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${QZ.e.placed}u;`:""}\n\t${nJ&&eJ?Se("vertexInputs.texAtlasIndices").trim():""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${JJ.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${cJ?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${eJ?function(JJ){return JJ?Xe("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(JJ.animated):""}\n\t${"single"===JJ.texture&&JJ.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,rZ._)(Qe)}\n\t${(0,rZ.H)(Qe,JJ.dirLightCount)}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${JJ.resting?"":Oe}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${eJ?Ue(JJ):""}\n\t${"single"===JJ.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${cJ?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${JJ.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${sJ?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${tZ}));\n\t${Ve(JJ)?(0,rZ.ib)(LJ.d.WGSL):(0,rZ.T)(Qe)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
          iJ = new Set;
        JJ.lighting && iJ.add("BLOXD_LIGHTING");
        sJ && iJ.add("BLOXD_TERRAIN_DIRECTIONAL");
        return yZ(FJ, new Map([...iJ].map((JJ => [JJ, !0]))))
      }(JJ, cJ);
      if (!Ve(JJ)) return eJ;
      const sJ = ze(JJ, eJ, Xe, ZJ, cJ);
      return "none" === cJ ? sJ : `${sJ}${function(JJ){const ZJ="none"!==JJ.texture&&JJ.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${JJ.resting?"":Oe}\n\t${JJ.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${ZJ&&"atlas"===JJ.texture?Ue(JJ):""}\n\t${ZJ&&"single"===JJ.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${ZJ?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${QZ.e.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(JJ)}`
    }
    const Zs = new Map([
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

    function cs(JJ, ZJ) {
      const cJ = new Map;
      let eJ = 0;
      const sJ = [],
        nJ = [],
        WJ = [];
      for (const FJ of ZJ) {
        var PJ, xJ;
        const ZJ = null !== (PJ = FJ.type.trim().split(/\s+/).pop()) && void 0 !== PJ ? PJ : FJ.type,
          iJ = Zs.get(ZJ);
        if (!iJ) throw new Error(`Lite: no uniform layout for ${FJ.name}: ${FJ.type}`);
        const hJ = null !== (xJ = FJ.arraySize) && void 0 !== xJ ? xJ : 0,
          SJ = hJ ? 4 : iJ.align;
        eJ = Math.ceil(eJ / SJ) * SJ;
        const RJ = hJ ? 4 * Math.ceil(iJ.floats / 4) : iJ.floats;
        if (cJ.set(FJ.name, {
            offset: eJ,
            floats: iJ.floats,
            arraySize: hJ,
            stride: RJ
          }), hJ && iJ.floats <= 2) {
          const ZJ = `${JJ}_${WJ.length}_strided`;
          nJ.push(`struct ${ZJ} {\n\t@size(16) el: ${iJ.wgsl},\n}`), WJ.push(FJ.name), sJ.push(`\t@align(16) ${FJ.name}: array<${ZJ}, ${hJ}>,`)
        } else hJ ? sJ.push(`\t@align(16) ${FJ.name}: array<${iJ.wgsl}, ${hJ}>,`) : sJ.push(`\t${FJ.name}: ${iJ.wgsl},`);
        eJ += hJ ? RJ * hJ : iJ.floats
      }
      return {
        slots: cJ,
        floats: Math.max(4, 4 * Math.ceil(eJ / 4)),
        wgsl: `${nJ.join("\n")}\nstruct ${JJ} {\n${sJ.join("\n")}\n}\n`,
        stridedArrays: WJ
      }
    }
    const es = [{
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
      ss = [{
        name: "vOpacityInfos",
        type: "vec2"
      }, {
        name: "opacityMatrix",
        type: "mat4"
      }],
      ns = [{
        name: "vEmissiveInfos",
        type: "vec2"
      }, {
        name: "emissiveMatrix",
        type: "mat4"
      }];

    function Ws(JJ, ZJ) {
      return `#if defined(${JJ}) && ${JJ}DIRECTUV == 0\nvarying v${ZJ}UV: vec2f;\n#endif`
    }

    function Ps(JJ, ZJ, cJ) {
      return `#if defined(${JJ}) && ${JJ}DIRECTUV == 0\nif (uniforms.v${ZJ}Infos.x==0.)\n{vertexOutputs.v${ZJ}UV= (uniforms.${cJ}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${ZJ}UV= (uniforms.${cJ}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
    }

    function xs(JJ, ZJ, cJ) {
      return `#ifdef ${JJ}\n#if ${JJ}DIRECTUV == 1\n#define v${ZJ}UV vMainUV1\n#elif ${JJ}DIRECTUV == 2\n#define v${ZJ}UV vMainUV2\n#else\nvarying v${ZJ}UV: vec2f;\n#endif\nvar ${cJ}SamplerSampler: sampler;\nvar ${cJ}Sampler: texture_2d<f32>;\n#endif`
    }
    const Fs = {
        lights: 0,
        lightStride: 12,
        fogInfos: 96,
        fogColour: 100,
        outputHeight: 103,
        animTick: 104,
        timeMs: 105
      },
      is = 256,
      hs = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
      Ss = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
      Rs = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
      Cs = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
      ts = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
      gs = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
      ps = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
      qs = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Ss}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${Ws("OPACITY","Opacity")}\n${Ws("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${ps}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${Rs}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${Ps("OPACITY","Opacity","opacity")}\n${Ps("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${Cs}\n#define CUSTOM_VERTEX_MAIN_END\n${ts}\n}\n`;
    const Is = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${xs("OPACITY","Opacity","opacity")}\n${xs("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${ps}\n${gs}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((JJ,ZJ)=>function(JJ){const ZJ=`
    frame.lights[LITE_LIGHT$ {
        JJ
      }
      _SLOT] `;return`
    #ifdef LIGHT$ {
      JJ
    }\
    nvar diffuse$ {
      JJ
    }: vec4f = $ {
      ZJ
    }.vLightDiffuse;\
    n #define CUSTOM_LIGHT$ {
      JJ
    }
    _COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
      ZJ
    }.vLightData, diffuse$ {
      JJ
    }.rgb, $ {
      ZJ
    }.vLightSpecular.rgb, diffuse$ {
      JJ
    }.a, glossiness);\
    nshadow = 1.;\
    naggShadow += shadow;\
    nnumLights += 1.0;\
    ndiffuseBase += info.diffuse * shadow;\
    n #endif`}(ZJ))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, ws = /^([gimus]+)!/, Ls = new Set;

    function As(JJ) {
      Ls.has(JJ) || (Ls.add(JJ), console.warn(`Lite: no place for plugin code at ${JJ} in the standard shader: it is left out`))
    }

    function bs(JJ, ZJ) {
      let cJ = JJ;
      const eJ = new Map;
      for (const [nJ, WJ] of ZJ) {
        var sJ;
        eJ.set(nJ, `${null!==(sJ=eJ.get(nJ))&&void 0!==sJ?sJ:""}${WJ}\n`)
      }
      for (const [nJ, WJ] of eJ) {
        if (!nJ.startsWith("!")) {
          const JJ = `#define ${nJ}`;
          if (!cJ.includes(JJ)) {
            As(nJ);
            continue
          }
          cJ = cJ.replace(JJ, (() => `\n${WJ}\n${JJ}`));
          continue
        }
        let JJ = nJ.substring(1),
          ZJ = "g";
        if (JJ.startsWith("!")) ZJ = "", JJ = JJ.substring(1);
        else {
          const cJ = ws.exec(JJ);
          cJ && (ZJ = cJ[1], JJ = JJ.substring(ZJ.length + 1))
        }
        const eJ = new RegExp(JJ, ZJ.includes("g") ? ZJ : `${ZJ}g`);
        let sJ = eJ.exec(cJ);
        for (sJ || As(nJ); sJ;) {
          const JJ = sJ,
            ZJ = WJ.replace(/\$(\d+)/g, ((ZJ, cJ) => Number(cJ) < JJ.length ? JJ[Number(cJ)] : ""));
          cJ = cJ.substring(0, JJ.index) + ZJ + cJ.substring(JJ.index + JJ[0].length), eJ.lastIndex = JJ.index + ZJ.length, sJ = eJ.exec(cJ)
        }
      }
      return cJ
    }
    const Es = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
      Hs = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
      as = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

    function vs(JJ) {
      const ZJ = {
        attributes: [],
        varyings: [],
        uniforms: [],
        textures: [],
        samplers: new Set,
        body: ""
      };
      let cJ = JJ.replace(Es, ((JJ, cJ, eJ, sJ, nJ, WJ) => ("attribute" === cJ ? ZJ.attributes.push({
        name: nJ,
        type: WJ
      }) : void 0 === cJ ? ZJ.varyings.push({
        name: nJ,
        type: WJ,
        interpolation: Qs(WJ, eJ, sJ)
      }) : ZJ.uniforms.push({
        name: nJ,
        type: zs(WJ)
      }), "")));
      return cJ = cJ.replace(Hs, ((JJ, cJ) => (ZJ.samplers.add(cJ), ""))), cJ = cJ.replace(as, ((JJ, cJ, eJ) => (ZJ.textures.push({
        name: cJ,
        type: eJ
      }), ""))), ZJ.body = cJ, ZJ
    }

    function zs(JJ) {
      const ZJ = JJ.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
        cJ = new Map([
          ["f32", "float"],
          ["vec2f", "vec2"],
          ["vec3f", "vec3"],
          ["vec4f", "vec4"],
          ["mat4x4f", "mat4"]
        ]).get(ZJ);
      if (!cJ) throw new Error(`Lite: unsupported uniform type ${JJ}`);
      return cJ
    }

    function Qs(JJ, ZJ, cJ) {
      return void 0 === ZJ && void 0 === cJ ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(JJ.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === ZJ ? "@interpolate(flat) " : `@interpolate(${null!==ZJ&&void 0!==ZJ?ZJ:"perspective"}, ${null!==cJ&&void 0!==cJ?cJ:"center"}) `
    }

    function Vs(JJ) {
      return Ms({
        defines: JJ.defines,
        vertex: bs(qs, JJ.vertexCode),
        fragment: bs(Is, JJ.fragmentCode),
        members: [...es, ...JJ.defines.has("OPACITY") ? ss : [], ...JJ.defines.has("EMISSIVE") ? ns : [], ...JJ.pluginUniforms],
        structName: "StandardUniforms"
      })
    }

    function Gs(JJ) {
      const ZJ = JJ.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
      if (ZJ === JJ) throw new Error("Lite: fragment main has no return");
      return ZJ
    }
    const ks = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Ss}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${Rs}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${Cs}\n${ts}\n}\n`,
      ds = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${gs}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

    function Ms(JJ) {
      const ZJ = JJ.defines,
        cJ = vs(yZ(JJ.vertex, ZJ)),
        eJ = vs(yZ(JJ.fragment, ZJ)),
        sJ = new Map;
      for (const jJ of [...cJ.varyings, ...eJ.varyings]) sJ.has(jJ.name) || sJ.set(jJ.name, jJ);
      const nJ = [...sJ.values()].map(((JJ, ZJ) => `\t@location(${ZJ}) ${JJ.interpolation}${JJ.name}: ${JJ.type},`)),
        WJ = [...JJ.members];
      for (const jJ of [...cJ.uniforms, ...eJ.uniforms]) WJ.some((JJ => JJ.name === jJ.name)) || WJ.push(jJ);
      const PJ = cs(JJ.structName, WJ),
        xJ = [],
        FJ = [];
      let iJ = 1;
      const hJ = new Set;
      for (const jJ of [...cJ.textures, ...eJ.textures]) {
        if (hJ.has(jJ.name)) continue;
        hJ.add(jJ.name);
        const JJ = `${jJ.name}Sampler`,
          ZJ = iJ++,
          cJ = iJ++,
          eJ = jJ.type.startsWith("texture_2d_array") ? "2d-array" : jJ.type.startsWith("texture_cube") ? "cube" : "2d";
        xJ.push({
          name: jJ.name,
          binding: ZJ,
          samplerBinding: cJ,
          dimension: eJ
        }), FJ.push(`@group(2) @binding(${ZJ}) var ${jJ.name}: ${jJ.type};`), FJ.push(`@group(2) @binding(${cJ}) var ${JJ}: sampler;`)
      }
      for (const jJ of [...cJ.samplers, ...eJ.samplers])
        if (!hJ.has(jJ.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${jJ} has no texture`);
      const SJ = [ue, hs, PJ.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${JJ.structName};`, ...FJ].join("\n"),
        RJ = cJ.attributes,
        CJ = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...cJ.attributes.map(((JJ, ZJ) => `\t@location(${ZJ}) ${JJ.name}: ${JJ.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
        tJ = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...nJ, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
        gJ = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...eJ.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...nJ, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", gZ, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${tZ}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
        pJ = JJ => {
          for (const ZJ of PJ.stridedArrays) JJ = JJ.replace(new RegExp(`\\b${ZJ}\\s*\\[(.*?)\\]`, "g"), `${ZJ}[$1].el`);
          return JJ
        };
      return {
        vertex: `${SJ}\n${CJ}\n${tJ}\n${pJ(cJ.body)}`,
        fragment: `diagnostic(off, derivative_uniformity);\n${SJ}\n${gJ}\n${Gs((qJ=pJ(eJ.body),qJ.includes("fragmentInputs.position")?qJ.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):qJ))}`,
        attributes: RJ,
        material: PJ,
        textures: xJ
      };
      var qJ
    }
    const Ys = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
      us = JJ => ({
        name: JJ,
        type: "vec3"
      }),
      Os = JJ => ({
        name: JJ,
        type: "float"
      }),
      Ks = cs("EarthSkyUniforms", [us("viewFrom"), Os("exposureScale"), us("zenithOffset"), Os("fogOn"), us("up"), Os("ditherOn"), us("sun"), Os("turbidity"), us("tint"), Os("rayleigh"), us("sunDir"), Os("mieStrength"), us("inScatterR"), Os("mieFocus"), us("inScatterM"), Os("sunE"), us("extinctionBeta"), Os("sunsetMix"), Os("mieScale"), Os("mieBase"), Os("mieSlope"), Os("sunDiscE"), Os("exposure")]),
      ls = `${ue}\n${hs}\n${Ks.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`,
      Ns = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${Ys.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
      ys = `\n${gZ}\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${Object.entries(OZ).map((JJ=>{let[ZJ,cJ]=JJ;return`const TONE_${ZJ}: f32 = ${cJ};`})).join(" ")}\n\n// The rest of main's prelude, as it was, for sky pack overrides that use it; the default calls none of it\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_WHITE: f32 = 1000.0;\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\n// A sky shader pack can replace earthSkyRadiance (the scattering, over EarthSkyInput) or earthSkyColour (the tonemap) by\n// name. The prelude, EarthSkyInput and both signatures are main's, so a pack written against main compiles unchanged.\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\n// The default reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\t// cos(acos(x)) is x: the Rayleigh and Mie optical lengths share this denominator\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n\tlet zenithAngle = acos(cosZenith);\n\tlet opticalLength = 1.0 / (cosZenith + 0.15 * pow(93.885 - ((zenithAngle * 180.0) / PI), -1.253));\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = dot(input.view, sky.sunDir);\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\n// The contract for overrides: exposure is SkyMaterial's luminance (main passes sky.exposure), as Babylon's tonemap reads it.\n// The default tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with it.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${KZ};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\nfn fogFactor(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = frame.vFogInfos.y;\n\tlet fogEnd = frame.vFogInfos.z;\n\tlet fogDensity = frame.vFogInfos.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\tlet toSky = input.worldPosition - sky.viewFrom;\n\tlet radiance = earthSkyRadiance(EarthSkyInput(normalize(toSky), normalize(toSky + sky.zenithOffset), sky.sun, sky.up, sky.turbidity, sky.rayleigh, sky.mieStrength, sky.mieFocus));\n\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(earthSkyColour(radiance, sky.exposure) * input.tint + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${tZ}) { colour.a = 1.0; }\n\treturn colour;\n}\n`;
    var Ds = cJ(38576);
    const Bs = new Ds.Jt,
      rs = new Ds.Jt,
      ms = new Ds.Quaternion,
      fs = new Float64Array(3),
      Xs = new class {
        constructor() {
          this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
        }
      },
      Us = new Float64Array(16);

    function Ts(JJ, ZJ, cJ) {
      const eJ = cJ.worldMatrix;
      var sJ;
      JJ.updateFloat3("viewFrom", eJ[12], eJ[13], eJ[14]), JJ.updateFloatsFrom("zenithOffset", ZJ.cameraOffset, 0, 3), JJ.updateFloatsFrom("up", ZJ.up, 0, 3), ZJ.luminance > 0 && (JJ.updateFloat("exposure", ZJ.luminance), JJ.updateFloat("exposureScale", (sJ = ZJ.luminance, Math.log2(2 / Math.pow(sJ, 4))))), JJ.updateFloat("turbidity", ZJ.turbidity), JJ.updateFloat("rayleigh", ZJ.rayleigh), JJ.updateFloat("mieStrength", ZJ.mieCoefficient), JJ.updateFloat("mieFocus", ZJ.mieDirectionalG), JJ.updateFloatsFrom("tint", ZJ.tint, 0, 3), JJ.updateFloat("fogOn", ZJ.fog && cJ.fogEnabled && 0 !== cJ.fogMode ? 1 : 0), JJ.updateFloat("ditherOn", ZJ.dithering ? 1 : 0);
      const nJ = ZJ.sunPosition;
      if (Bs.set(nJ[0], nJ[1], nJ[2]), !ZJ.useSunPosition) {
        const JJ = Math.PI * (ZJ.inclination - .5),
          cJ = 2 * Math.PI * (ZJ.azimuth - .5);
        Bs.set(ZJ.distance * Math.cos(cJ) * Math.cos(JJ), ZJ.distance * Math.sin(-JJ), ZJ.distance * Math.sin(cJ) * Math.cos(JJ)), Ds.Quaternion.FromUnitVectorsToRef(Ds.Jt.UpReadOnly, rs.set(ZJ.up[0], ZJ.up[1], ZJ.up[2]), ms), Bs.rotateByQuaternionToRef(ms, Bs)
      }
      JJ.updateVector3("sun", Bs), fs[0] = Bs.x, fs[1] = Bs.y, fs[2] = Bs.z;
      const WJ = uZ(ZJ, fs, Xs);
      JJ.updateFloatsFrom("sunDir", WJ.sunDir, 0, 3), JJ.updateFloat("sunE", WJ.sunE), JJ.updateFloatsFrom("inScatterR", WJ.inScatterR, 0, 3), JJ.updateFloatsFrom("inScatterM", WJ.inScatterM, 0, 3), JJ.updateFloatsFrom("extinctionBeta", WJ.extinctionBeta, 0, 3), JJ.updateFloat("sunsetMix", WJ.sunsetMix), JJ.updateFloat("sunDiscE", WJ.sunDiscE), JJ.updateFloat("mieScale", WJ.mieScale), JJ.updateFloat("mieBase", WJ.mieBase), JJ.updateFloat("mieSlope", WJ.mieSlope)
    }

    function os(JJ, ZJ) {
      const cJ = Us;
      cJ[0] = ZJ.far, cJ[5] = ZJ.far, cJ[10] = ZJ.far, cJ[15] = 1;
      const eJ = JJ.infiniteDistance;
      for (let sJ = 0; sJ < 3; sJ++) cJ[12 + sJ] = JJ.position[sJ] + (eJ ? ZJ.worldMatrix[12 + sJ] : 0);
      return Us
    }
    class Jn {
      constructor() {
        this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
      }
      reset() {
        this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
      }
      bind(JJ, ZJ, cJ, eJ, sJ) {
        cJ !== this.pipeline && (JJ.setPipeline(cJ), this.pipeline = cJ), JJ.setBindGroup(1, eJ, [sJ]);
        const nJ = ZJ.material.bindGroup;
        nJ !== this.materialGroup && (JJ.setBindGroup(2, nJ), this.materialGroup = nJ);
        const WJ = ZJ.program.packGroup;
        WJ && WJ !== this.packGroup && (JJ.setBindGroup(XZ.e, WJ), this.packGroup = WJ);
        const {
          vertexBuffers: PJ,
          vertexOffsets: xJ
        } = this;
        for (let FJ = 0; FJ < ZJ.vertexBuffers.length; FJ++) PJ[FJ] === ZJ.vertexBuffers[FJ] && xJ[FJ] === ZJ.vertexOffsets[FJ] || (JJ.setVertexBuffer(FJ, ZJ.vertexBuffers[FJ], ZJ.vertexOffsets[FJ]), PJ[FJ] = ZJ.vertexBuffers[FJ], xJ[FJ] = ZJ.vertexOffsets[FJ]);
        ZJ.indexBuffer && ZJ.indexBuffer !== this.indexBuffer && (JJ.setIndexBuffer(ZJ.indexBuffer, ZJ.indexFormat), this.indexBuffer = ZJ.indexBuffer)
      }
    }
    class Zn {
      constructor(JJ, ZJ, cJ, eJ) {
        this.modelMeshes = JJ, this.sJJ = ZJ, this.maker = cJ, this.warnOnce = eJ, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (JJ, ZJ) => {
          (ZJ < -1 || ZJ > 1) && this.warnOnce(`group:${ZJ}`, `rendering group ${ZJ} is not drawn`)
        }
      }
      clear() {
        this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
      }
      collect(JJ) {
        this.collectGroup(JJ, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(JJ, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(JJ, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.sJJ.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(cn), this.transparentDraws.sort(en)
      }
      collectGroup(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = this.modelMeshes.group(ZJ),
          WJ = this.sJJ.group(ZJ),
          PJ = 0 === ZJ ? null === WJ || void 0 === WJ ? void 0 : WJ.opaque : void 0;
        this.collectList(JJ, null === nJ || void 0 === nJ ? void 0 : nJ.opaque, PJ || null === WJ || void 0 === WJ ? void 0 : WJ.opaque, ZJ, !1, cJ, sJ), PJ && (this.sJJ.drawn += this.maker.bundleDraws(JJ, PJ, ZJ)), this.collectList(JJ, null === nJ || void 0 === nJ ? void 0 : nJ.alphaTest, void 0, ZJ, !1, cJ, sJ), this.collectList(JJ, null === nJ || void 0 === nJ ? void 0 : nJ.transparent, null === WJ || void 0 === WJ ? void 0 : WJ.transparent, ZJ, !0, eJ, sJ)
      }
      collectList(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        var PJ;
        const xJ = nJ.length;
        ZJ && this.maker.pushDraws(JJ, ZJ.units, ZJ.units.length, eJ, sJ, nJ, ZJ.rows), cJ && (this.sJJ.drawn += this.maker.pushDraws(JJ, cJ, cJ.length, eJ, sJ, nJ));
        const FJ = sJ ? null === (PJ = this.modelMeshes.group(eJ)) || void 0 === PJ ? void 0 : PJ.text : void 0;
        FJ && this.maker.pushDraws(JJ, FJ.units, FJ.units.length, eJ, !0, nJ, FJ.rows), WJ && sn(nJ, xJ)
      }
    }

    function cn(JJ, ZJ) {
      return JJ.program.id - ZJ.program.id || JJ.material.owner.uniqueId - ZJ.material.owner.uniqueId
    }

    function en(JJ, ZJ) {
      return JJ.material.owner.uniqueId - ZJ.material.owner.uniqueId
    }

    function sn(JJ, ZJ) {
      for (let cJ = ZJ + 1; cJ < JJ.length; cJ++) {
        const eJ = JJ[cJ];
        let sJ = cJ - 1;
        for (; sJ >= ZJ && en(JJ[sJ], eJ) > 0; sJ--) JJ[sJ + 1] = JJ[sJ];
        JJ[sJ + 1] = eJ
      }
    }
    const nn = {};

    function Wn(JJ) {
      return JJ.hasThinInstances ? "thin" : JJ.PnJ || JJ._userInstancedBuffersStorage ? "instanced" : "none"
    }

    function Pn(JJ, ZJ, cJ) {
      return JJ ? (cJ._needUVs = !0, JJ.optimizeUVAllocation && (0, aJ.G)(JJ.matrix) ? (cJ[`${ZJ}DIRECTUV`] = JJ.uvSet + 1, cJ[`MAINUV${JJ.uvSet+1}`] = !0) : cJ[`${ZJ}DIRECTUV`] = 0, !0) : (cJ[`${ZJ}DIRECTUV`] = 0, !1)
    }

    function xn(JJ) {
      const ZJ = new Map;
      for (const cJ in JJ) {
        if (95 === cJ.charCodeAt(0)) continue;
        const eJ = JJ[cJ],
          sJ = typeof eJ;
        "number" === sJ || "string" === sJ ? ZJ.set(cJ, String(eJ)) : eJ && "function" !== sJ && ZJ.set(cJ, !0)
      }
      return ZJ
    }

    function Fn(JJ) {
      const ZJ = {
        markAllAsDirty: () => {}
      };
      for (const {
          defines: cJ
        }
        of JJ.features)
        for (const JJ in cJ) ZJ[JJ] = cJ[JJ];
      return ZJ
    }

    function hn(JJ) {
      const ZJ = JJ.parts.geometry;
      return null !== ZJ && void 0 !== ZJ && ZJ.live ? ZJ : null
    }

    function Sn(JJ) {
      var ZJ;
      return null !== (ZJ = hn(JJ)) && void 0 !== ZJ ? ZJ : nn
    }
    class Rn {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
        this.resources = JJ, this.warnOnce = ZJ, this.programWithModel = cJ, this.packFailed = eJ, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
      }
      programFor(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = ZJ.owner;
        let WJ = this.drawStates.get(ZJ);
        if (!WJ) {
          const JJ = ZJ.parts.materials[ZJ.range];
          if (!JJ) return this.warnOnce("model", `${cJ.name} on ${nJ.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
          WJ = {
            defines: Fn(JJ),
            model: JJ,
            modelVersion: -1,
            definesKey: "",
            program: null,
            instancing: sJ,
            groupId: eJ,
            geometry: null,
            instanceLayout: null,
            definesBits: 0,
            packVariant: 0
          }, this.drawStates.set(ZJ, WJ)
        }
        if (this.programCurrent(WJ, ZJ, sJ, eJ)) return WJ.program;
        const {
          model: PJ
        } = WJ, xJ = Sn(ZJ), FJ = this.instanceLayout(nJ, sJ), iJ = this.definesBits(nJ);
        if (!this.prepareModelDefines(JJ, nJ, PJ, WJ.defines, eJ, sJ)) return null;
        WJ.instancing = sJ, WJ.groupId = eJ, WJ.modelVersion = PJ.version, WJ.geometry = xJ, WJ.instanceLayout = FJ, WJ.definesBits = iJ;
        const hJ = function(JJ) {
          let ZJ = "";
          for (const [cJ, eJ] of JJ) ZJ += !0 === eJ ? `${cJ};` : `${cJ}=${eJ};`;
          return ZJ
        }(xn(WJ.defines));
        return hJ === WJ.definesKey && WJ.packVariant === this.modelPackVariant && WJ.program && !this.packFailed(WJ.program) || (WJ.definesKey = hJ, WJ.packVariant = this.modelPackVariant, WJ.program = this.programWithModel(PJ, WJ.defines, hJ)), WJ.program
      }
      programCurrent(JJ, ZJ, cJ, eJ) {
        return null !== JJ.program && !this.packFailed(JJ.program) && JJ.instancing === cJ && JJ.groupId === eJ && this.definesHold(JJ, ZJ, cJ)
      }
      definesHold(JJ, ZJ, cJ) {
        return JJ.modelVersion === JJ.model.version && JJ.geometry === Sn(ZJ) && JJ.instanceLayout === this.instanceLayout(ZJ.owner, cJ) && JJ.definesBits === this.definesBits(ZJ.owner) && JJ.packVariant === this.modelPackVariant
      }
      modelPackKind(JJ) {
        var ZJ;
        return 0 === this.modelPackVariant ? null : null !== (ZJ = (0, EJ.u)(JJ, bJ.k.name)) && void 0 !== ZJ && ZJ.active ? "placed" : JJ.item ? "item" : JJ.lifeform ? "lifeform" : JJ.box ? "box" : null
      }
      instanceLayout(JJ, ZJ) {
        var cJ, eJ, sJ;
        return "thin" === ZJ ? null !== (sJ = this.resources.Y_.get(JJ)) && void 0 !== sJ ? sJ : null : "instanced" === ZJ && null !== (cJ = null === (eJ = JJ._userInstancedBuffersStorage) || void 0 === eJ ? void 0 : eJ.interleavedKinds) && void 0 !== cJ ? cJ : null
      }
      definesBits(JJ) {
        const ZJ = this.view;
        return (JJ.visibility < 1 ? 1 : 0) | (JJ.hasVertexAlpha ? 2 : 0) | (JJ.applyFog ? 4 : 0) | (JJ.useVertexColors ? 8 : 0) | (JJ.nonUniformScaling ? 16 : 0) | (ZJ.fogEnabled && 0 !== ZJ.fogMode ? 32 : 0) | (ZJ.lightsEnabled ? 64 : 0) | ZJ.lightCount << 7
      }
      prepareLightDefines(JJ, ZJ, cJ) {
        let eJ = 0;
        if (this.view.lightsEnabled && !ZJ) {
          const ZJ = Math.min(cJ, 4);
          for (; eJ < this.view.lightCount && (JJ[`LIGHT${eJ}`] = !0, JJ[`LITE_LIGHT${eJ}_SLOT`] = eJ, eJ++, JJ._needNormals = !0, eJ !== ZJ););
        }
        for (let sJ = eJ; sJ < 4; sJ++) JJ[`LIGHT${sJ}`] = !1, JJ[`LITE_LIGHT${sJ}_SLOT`] = void 0
      }
      prepareModelDefines(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const {
          features: WJ
        } = cJ;
        eJ._needNormals = !1, eJ._needUVs = !1;
        const PJ = this.view;
        this.prepareLightDefines(eJ, cJ.disableLighting, cJ.maxSimultaneousLights), eJ.MAINUV1 = !1, eJ.MAINUV2 = !1;
        const xJ = cJ.diffuseTexture;
        xJ ? (eJ._needUVs = !0, eJ.DIFFUSE = !0, xJ.optimizeUVAllocation && (0, aJ.G)(xJ.matrix) ? (eJ.DIFFUSEDIRECTUV = xJ.uvSet + 1, eJ[`MAINUV${xJ.uvSet+1}`] = !0) : eJ.DIFFUSEDIRECTUV = 0, xJ.uvSet > 1 && this.warnOnce(`uvset:${cJ.name}`, `${cJ.name} samples UV set ${xJ.uvSet+1}, which is not supported`)) : (eJ.DIFFUSE = !1, eJ.DIFFUSEDIRECTUV = 0);
        const FJ = cJ.opacityTexture,
          iJ = cJ.emissiveTexture;
        eJ.OPACITY = Pn(FJ, "OPACITY", eJ), eJ.OPACITYRGB = null !== FJ && FJ.getAlphaFromRGB, eJ.EMISSIVE = Pn(iJ, "EMISSIVE", eJ), (FJ && FJ.uvSet > 1 || iJ && iJ.uvSet > 1) && this.warnOnce(`uvset:${cJ.name}`, `${cJ.name} samples a UV set past 2, which is not supported`);
        const hJ = cJ.reflectionTexture,
          SJ = null !== hJ;
        if (SJ) {
          if (!this.resources.boundTexture(hJ)) return !1;
          eJ._needNormals = !0
        }
        eJ.REFLECTION = SJ, eJ.REFLECTIONMAP_3D = SJ, eJ.REFLECTIONMAP_SKYBOX = SJ, eJ.REFLECTIONMAP_OPPOSITEZ = SJ && (JJ.useRightHandedSystem ? !hJ.invertZ : hJ.invertZ), eJ.ROUGHNESS = SJ && cJ.roughness > 0, eJ.REFLECTIONOVERALPHA = SJ && cJ.useReflectionOverAlpha, eJ.LITE_REFLECTION_LUMINANCE = SJ && "cube" === hJ.source.kind && hJ.source.luminance, (ZJ.skeleton || ZJ.morphTargetManager) && this.warnOnce(`skin:${ZJ.name}`, `${ZJ.name} has bones or morph targets, which are not supported`), eJ.FOG = cJ.fogEnabled && ZJ.applyFog && PJ.fogEnabled && 0 !== PJ.fogMode, eJ.NONUNIFORMSCALING = ZJ.nonUniformScaling;
        const {
          visibility: RJ,
          hasVertexAlpha: CJ
        } = ZJ;
        eJ.ALPHATEST = (0, EJ.T)(cJ, RJ, CJ), eJ.ALPHAFROMDIFFUSE = (0, EJ.eb)(cJ), eJ.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== cJ.transparencyMode, eJ.ALPHABLEND = null === cJ.transparencyMode || (0, EJ.R)(cJ, RJ, CJ), eJ.PREMULTIPLYALPHA = 7 === cJ.alphaMode || 8 === cJ.alphaMode, eJ.EMISSIVEASILLUMINATION = cJ.useEmissiveAsIllumination, eJ.LINKEMISSIVEWITHDIFFUSE = cJ.linkEmissiveWithDiffuse, eJ.TWOSIDEDLIGHTING = !cJ.backFaceCulling && cJ.twoSidedLighting, eJ.INSTANCES = "none" !== nJ, eJ.THIN_INSTANCES = "thin" === nJ, eJ.LITE_FRONT_LAYER = sJ >= 1;
        for (const {
            feature: AJ,
            state: bJ,
            active: EJ
          }
          of WJ) {
          var tJ, gJ;
          if (EJ) null === (tJ = (gJ = (0, GZ.i)(AJ)).prepareDefinesBeforeAttributes) || void 0 === tJ || tJ.call(gJ, bJ, eJ, JJ, ZJ)
        }
        this.modelPackKind(cJ) && (eJ._needNormals = !0), eJ.NORMAL = eJ._needNormals && ZJ.isVerticesDataPresent("normal"), eJ.UV1 = eJ._needUVs && ZJ.isVerticesDataPresent("uv"), eJ.UV2 = eJ._needUVs && ZJ.isVerticesDataPresent("uv2");
        const pJ = ZJ.useVertexColors && ZJ.isVerticesDataPresent("color");
        eJ.VERTEXCOLOR = pJ, eJ.VERTEXALPHA = ZJ.hasVertexAlpha && pJ, eJ.INSTANCESCOLOR = "none" !== nJ && ZJ.isVerticesDataPresent("instanceColor");
        for (const {
            feature: AJ,
            state: bJ,
            active: EJ
          }
          of WJ) {
          var qJ, jJ;
          if (EJ) null === (qJ = (jJ = (0, GZ.i)(AJ)).prepareDefines) || void 0 === qJ || qJ.call(jJ, bJ, eJ, JJ, ZJ, cJ)
        }
        const IJ = JJ.TC();
        for (const {
            feature: AJ,
            state: bJ,
            active: EJ
          }
          of WJ) {
          var wJ, LJ;
          if (EJ && !1 === (null === (wJ = (LJ = (0, GZ.i)(AJ)).isReadyForSubMesh) || void 0 === wJ ? void 0 : wJ.call(LJ, bJ, eJ, JJ, IJ))) return !1
        }
        return !0
      }
    }

    function Cn(JJ, ZJ, cJ) {
      return JJ.codeVersion !== ZJ.version && function(JJ, ZJ) {
        const cJ = [],
          eJ = [];
        for (const {
            feature: SJ,
            state: RJ,
            active: CJ
          }
          of ZJ.features) {
          var sJ, nJ, WJ, PJ;
          if (CJ) tn(null === (sJ = (nJ = (0, GZ.i)(SJ)).getCustomCode) || void 0 === sJ ? void 0 : sJ.call(nJ, RJ, "vertex", LJ.d.WGSL), cJ), tn(null === (WJ = (PJ = (0, GZ.i)(SJ)).getCustomCode) || void 0 === WJ ? void 0 : WJ.call(PJ, RJ, "fragment", LJ.d.WGSL), eJ)
        }
        const xJ = [];
        for (const {
            feature: SJ,
            state: RJ
          }
          of ZJ.features) {
          var FJ, iJ;
          const JJ = null === (FJ = (iJ = (0, GZ.i)(SJ)).getUniforms) || void 0 === FJ ? void 0 : FJ.call(iJ, RJ, LJ.d.WGSL);
          for (const ZJ of null !== (hJ = null === JJ || void 0 === JJ ? void 0 : JJ.ubo) && void 0 !== hJ ? hJ : []) {
            var hJ;
            ZJ.size && ZJ.type && xJ.push({
              name: ZJ.name,
              type: ZJ.type,
              arraySize: ZJ.arraySize
            })
          }
        }
        JJ.vertexCode = cJ, JJ.fragmentCode = eJ, JJ.pluginUniforms = xJ, JJ.codeKey = JSON.stringify([cJ, eJ, xJ]), JJ.codeVersion = ZJ.version
      }(JJ, ZJ), `${cJ}#${JJ.codeKey}`
    }

    function tn(JJ, ZJ) {
      if (JJ)
        for (const cJ in JJ) JJ[cJ] && ZJ.push([cJ, JJ[cJ]])
    }
    const gn = new Map([
      [512, "never"],
      [513, "greater"],
      [514, "equal"],
      [515, "greater-equal"],
      [516, "less"],
      [517, "not-equal"],
      [518, "less-equal"],
      [519, "always"]
    ]);
    class pn {
      constructor(JJ) {
        this.warnOnce = JJ, this.states = new Map
      }
      renderState(JJ, ZJ, cJ, eJ) {
        var sJ;
        let nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
          WJ = null !== (sJ = JJ.sideOrientation) && void 0 !== sJ ? sJ : ZJ.sideOrientation;
        ZJ._getWorldMatrixDeterminant() < 0 && (WJ = 0 === WJ ? 1 : 0);
        const PJ = "triangle-list" === nJ,
          xJ = cJ ? JJ.alphaMode : 0,
          FJ = (!cJ || (0 === xJ || JJ.forceDepthWrite)) && !JJ.disableDepthWrite,
          iJ = PJ && JJ.backFaceCulling ? JJ.cullBackFaces ? "back" : "front" : "none",
          hJ = PJ && 0 !== WJ ? "ccw" : "cw",
          SJ = JJ.depthFunction,
          RJ = PJ ? JJ.zOffset : 0,
          CJ = PJ ? JJ.zOffsetUnits : 0,
          tJ = !JJ.disableColorWrite;
        return eJ && eJ.alphaMode === xJ && eJ.depthWrite === FJ && eJ.depthFunction === SJ && eJ.cullMode === iJ && eJ.frontFace === hJ && eJ.zOffset === RJ && eJ.zOffsetUnits === CJ && eJ.colourWrite === tJ && eJ.topology === nJ ? eJ : this.stateFor(xJ, FJ, SJ, iJ, hJ, RJ, CJ, tJ, nJ)
      }
      stateFor(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ) {
        const FJ = `${JJ}|${ZJ}|${cJ}|${eJ}|${sJ}|${nJ}|${WJ}|${PJ}|${xJ}`;
        let iJ = this.states.get(FJ);
        if (!iJ) {
          var hJ;
          const SJ = JJ ? nZ(JJ) : null;
          JJ && !SJ && this.warnOnce(`alpha:${JJ}`, `alpha mode ${JJ} is not supported`), iJ = {
            key: FJ,
            alphaMode: JJ,
            depthFunction: cJ,
            zOffset: nJ,
            zOffsetUnits: WJ,
            topology: xJ,
            blend: SJ,
            depthWrite: ZJ,
            depthCompare: cJ && null !== (hJ = gn.get(cJ)) && void 0 !== hJ ? hJ : null,
            cullMode: eJ,
            frontFace: sJ,
            depthBias: -WJ,
            depthBiasSlopeScale: -nJ,
            colourWrite: PJ
          }, this.states.set(FJ, iJ)
        }
        return iJ
      }
    }
    var qn = cJ(38853);

    function jn(JJ) {
      if (!JJ.frozen) return -1;
      let ZJ = JJ.version;
      for (const {
          feature: cJ,
          state: eJ,
          active: sJ
        }
        of JJ.features) {
        if (!sJ || !cJ.bind) continue;
        const JJ = (0, GZ.i)(cJ).uniformsVersion;
        if (!JJ) return -1;
        ZJ += JJ(eJ)
      }
      return ZJ
    }
    class In {
      constructor(JJ, ZJ, cJ) {
        this.slots = JJ, this.data = ZJ, this.textures = cJ, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
      }
      updateFloat(JJ, ZJ) {
        this.write4(JJ, ZJ, 0, 0, 0, 1)
      }
      updateFloat2(JJ, ZJ, cJ) {
        this.write4(JJ, ZJ, cJ, 0, 0, 2)
      }
      updateFloat3(JJ, ZJ, cJ, eJ) {
        this.write4(JJ, ZJ, cJ, eJ, 0, 3)
      }
      updateFloat4(JJ, ZJ, cJ, eJ, sJ) {
        this.write4(JJ, ZJ, cJ, eJ, sJ, 4)
      }
      updateVector3(JJ, ZJ) {
        this.write4(JJ, ZJ.x, ZJ.y, ZJ.z, 0, 3)
      }
      updateVector4(JJ, ZJ) {
        this.write4(JJ, ZJ.x, ZJ.y, ZJ.z, ZJ.w, 4)
      }
      updateColor3(JJ, ZJ) {
        this.write4(JJ, ZJ.r, ZJ.g, ZJ.b, 0, 3)
      }
      updateColor4(JJ, ZJ, cJ) {
        this.write4(JJ, ZJ.r, ZJ.g, ZJ.b, cJ, 4)
      }
      updateFloatsFrom(JJ, ZJ, cJ, eJ) {
        const sJ = this.slots.get(JJ);
        if (!sJ) return;
        const nJ = this.data,
          WJ = sJ.offset;
        for (let PJ = 0; PJ < eJ; PJ++) nJ[WJ + PJ] = ZJ[cJ + PJ]
      }
      updateFloat3TimesFloats(JJ, ZJ, cJ, eJ) {
        const sJ = this.slots.get(JJ);
        if (!sJ) return;
        const nJ = this.data,
          WJ = sJ.offset;
        nJ[WJ] = ZJ[cJ] * eJ[0], nJ[WJ + 1] = ZJ[cJ + 1] * eJ[1], nJ[WJ + 2] = ZJ[cJ + 2] * eJ[2]
      }
      pJJ(JJ, ZJ) {
        const cJ = this.slots.get(JJ);
        cJ && this.data.set(ZJ.m, cJ.offset)
      }
      updateMatrixFloats(JJ, ZJ) {
        const cJ = this.slots.get(JJ);
        cJ && this.data.set(ZJ, cJ.offset)
      }
      updateFloatArray(JJ, ZJ) {
        const cJ = this.slots.get(JJ);
        if (!cJ) return;
        if (!cJ.arraySize || cJ.stride === cJ.floats) return void this.data.set(ZJ, cJ.offset);
        const eJ = Math.min(ZJ.length, cJ.floats * cJ.arraySize);
        for (let sJ = 0; sJ < eJ; sJ++) this.data[cJ.offset + Math.floor(sJ / cJ.floats) * cJ.stride + sJ % cJ.floats] = ZJ[sJ]
      }
      updateArray(JJ, ZJ) {
        this.updateFloatArray(JJ, ZJ)
      }
      setTexture(JJ, ZJ) {
        this.textures.set(JJ, ZJ), this.expected.delete(JJ)
      }
      expectTexture(JJ) {
        this.textures.set(JJ, null), this.expected.add(JJ)
      }
      write4(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = this.slots.get(JJ);
        if (!WJ) return;
        const PJ = this.data,
          xJ = WJ.offset;
        PJ[xJ] = ZJ, nJ > 1 && (PJ[xJ + 1] = cJ), nJ > 2 && (PJ[xJ + 2] = eJ), nJ > 3 && (PJ[xJ + 3] = sJ)
      }
    }

    function wn(JJ, ZJ) {
      const cJ = Fs,
        eJ = qn.i,
        sJ = JJ.lights,
        nJ = Math.min(JJ.lightCount, 8);
      for (let WJ = 0; WJ < nJ; WJ++) {
        const JJ = cJ.lights + WJ * cJ.lightStride,
          nJ = WJ * qn.e;
        ZJ[JJ] = sJ[nJ + eJ.vector], ZJ[JJ + 1] = sJ[nJ + eJ.vector + 1], ZJ[JJ + 2] = sJ[nJ + eJ.vector + 2], ZJ[JJ + 3] = sJ[nJ + eJ.kind] === qn.f.directional ? 1 : 0, ZJ[JJ + 4] = sJ[nJ + eJ.diffuse], ZJ[JJ + 5] = sJ[nJ + eJ.diffuse + 1], ZJ[JJ + 6] = sJ[nJ + eJ.diffuse + 2], ZJ[JJ + 7] = sJ[nJ + eJ.range], ZJ[JJ + 8] = sJ[nJ + eJ.specular], ZJ[JJ + 9] = sJ[nJ + eJ.specular + 1], ZJ[JJ + 10] = sJ[nJ + eJ.specular + 2], ZJ[JJ + 11] = sJ[nJ + eJ.range]
      }
      ZJ[cJ.fogInfos] = JJ.fogMode, ZJ[cJ.fogInfos + 1] = JJ.fogStart, ZJ[cJ.fogInfos + 2] = JJ.fogEnd, ZJ[cJ.fogInfos + 3] = JJ.fogDensity, ZJ[cJ.fogColour] = JJ.fogColour[0], ZJ[cJ.fogColour + 1] = JJ.fogColour[1], ZJ[cJ.fogColour + 2] = JJ.fogColour[2], ZJ[cJ.outputHeight] = JJ.renderHeight, ZJ[cJ.animTick] = JJ.animTick, ZJ[cJ.timeMs] = JJ.timeMs
    }
    class Ln {
      constructor(JJ) {
        this.instancesOf = JJ
      }
      refreshModelUniforms(JJ, ZJ, cJ, eJ) {
        const sJ = jn(cJ);
        if (sJ >= 0 && sJ === ZJ.heldVersion && ZJ.textures.get("diffuseSampler") === cJ.diffuseTexture && ZJ.textures.get("reflectionCubeSampler") === cJ.reflectionTexture && ZJ.textures.get("opacitySampler") === cJ.opacityTexture && ZJ.textures.get("emissiveSampler") === cJ.emissiveTexture) return !0;
        if (sJ < 0)
          for (const nJ of this.instancesOf(cJ)) nJ.heldVersion = -1;
        return this.writeModelUniforms(JJ, ZJ, cJ, eJ), ZJ.heldVersion = sJ, !1
      }
      writeModelUniforms(JJ, ZJ, cJ, eJ) {
        const {
          ubo: sJ
        } = ZJ, nJ = cJ.diffuseTexture, WJ = cJ.diffuseColor;
        sJ.updateFloat4("vDiffuseColor", WJ[0], WJ[1], WJ[2], cJ.alpha), nJ && (sJ.updateFloat2("vDiffuseInfos", nJ.uvSet, nJ.level), sJ.updateMatrixFloats("diffuseMatrix", nJ.matrix)), sJ.updateFloat("alphaCutOff", cJ.alphaCutOff), sJ.updateFloatsFrom("vEmissiveColor", cJ.emissiveColor, 0, 3), sJ.updateFloat3TimesFloats("vAmbientColor", eJ.ambientColour, 0, cJ.ambientColor);
        const PJ = cJ.specularColor;
        sJ.updateFloat4("vSpecularColor", PJ[0], PJ[1], PJ[2], cJ.specularPower), sJ.setTexture("diffuseSampler", nJ);
        const xJ = cJ.opacityTexture;
        xJ && (sJ.updateFloat2("vOpacityInfos", xJ.uvSet, xJ.level), sJ.updateMatrixFloats("opacityMatrix", xJ.matrix)), sJ.setTexture("opacitySampler", xJ);
        const FJ = cJ.emissiveTexture;
        FJ && (sJ.updateFloat2("vEmissiveInfos", FJ.uvSet, FJ.level), sJ.updateMatrixFloats("emissiveMatrix", FJ.matrix)), sJ.setTexture("emissiveSampler", FJ);
        const iJ = cJ.reflectionTexture;
        iJ && sJ.updateMatrixFloats("reflectionMatrix", iJ.matrix), sJ.updateFloat2("vReflectionInfos", iJ ? iJ.level * JJ.iblIntensity : 0, cJ.roughness), sJ.setTexture("reflectionCubeSampler", iJ);
        const hJ = JJ.TC();
        for (const {
            feature: CJ,
            state: tJ,
            active: gJ
          }
          of cJ.features) {
          var SJ, RJ;
          if (gJ) null === (SJ = (RJ = (0, GZ.i)(CJ)).bind) || void 0 === SJ || SJ.call(RJ, tJ, sJ, JJ, hJ)
        }
      }
    }

    function An(JJ) {
      const ZJ = JJ.replace(/\s+/g, "");
      return /u32|^vec\du$/.test(ZJ) ? "u32" : /i32|^vec\di$/.test(ZJ) ? "i32" : "f32"
    }

    function bn(JJ, ZJ) {
      const cJ = JJ.getSize(),
        eJ = An(ZJ),
        sJ = JJ => 4 === cJ ? `${JJ}x4` : 2 === cJ ? `${JJ}x2` : null;
      if ("f32" === eJ) {
        if (5126 === JJ.type) return 1 === cJ ? "float32" : cJ >= 2 && cJ <= 4 ? `float32x${cJ}` : null;
        if (!JJ.normalized) return null;
        switch (JJ.type) {
          case 5121:
            return sJ("unorm8");
          case 5120:
            return sJ("snorm8");
          case 5123:
            return sJ("unorm16");
          case 5122:
            return sJ("snorm16")
        }
        return null
      }
      const nJ = "u32" === eJ ? "uint" : "sint";
      switch (JJ.type) {
        case 5125:
        case 5124:
          return 1 === cJ ? `${nJ}32` : cJ <= 4 ? `${nJ}32x${cJ}` : null;
        case 5121:
        case 5120:
          return sJ(`${nJ}8`);
        case 5123:
        case 5122:
          return sJ(`${nJ}16`)
      }
      return null
    }

    function En(JJ) {
      var ZJ;
      const cJ = /(8|16|32)(?:x(\d))?$/.exec(JJ);
      return cJ ? Number(cJ[1]) / 8 * Number(null !== (ZJ = cJ[2]) && void 0 !== ZJ ? ZJ : 1) : 4
    }
    class Hn {
      constructor(JJ, ZJ, cJ) {
        this.resources = JJ, this.limits = ZJ, this.warnOnce = cJ, this.layouts = new Map
      }
      resolveInputs(JJ, ZJ, cJ, eJ) {
        const sJ = [],
          nJ = cJ.program.attributes,
          WJ = [];
        for (let iJ = 0; iJ < nJ.length; iJ++) {
          const cJ = nJ[iJ],
            PJ = cJ.optional ? null : this.resources.vertexInput(JJ, cJ.name, eJ);
          if (!PJ) {
            const JJ = An(cJ.type),
              ZJ = "u32" === JJ ? "uint32x4" : "i32" === JJ ? "sint32x4" : "float32x4";
            WJ.push(null);
            const eJ = sJ.find((JJ => null === JJ.data));
            eJ ? eJ.attributes.push({
              shaderLocation: iJ,
              offset: 0,
              format: ZJ
            }) : sJ.push({
              data: null,
              base: 0,
              stride: 0,
              step: "vertex",
              attributes: [{
                shaderLocation: iJ,
                offset: 0,
                format: ZJ
              }]
            });
            continue
          }
          const xJ = PJ.getBuffer();
          WJ.push(PJ);
          const FJ = bn(PJ, cJ.type);
          if (!FJ) return this.warnOnce(`format:${ZJ}:${cJ.name}`, `${ZJ}'s ${cJ.name} (type ${PJ.type}, size ${PJ.getSize()}) has no WebGPU vertex format`), null;
          const hJ = PJ.getIsInstanced() ? "instance" : "vertex",
            SJ = PJ.byteStride,
            RJ = En(FJ),
            CJ = sJ.find((JJ => JJ.data === xJ && JJ.stride === SJ && JJ.step === hJ && PJ.byteOffset >= JJ.base && PJ.byteOffset - JJ.base + RJ <= SJ));
          CJ ? CJ.attributes.push({
            shaderLocation: iJ,
            offset: PJ.byteOffset - CJ.base,
            format: FJ
          }) : sJ.push({
            data: xJ,
            base: PJ.byteOffset,
            stride: SJ,
            step: hJ,
            attributes: [{
              shaderLocation: iJ,
              offset: 0,
              format: FJ
            }]
          })
        }
        if (sJ.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${ZJ}`, `${ZJ} needs ${sJ.length} vertex buffers`), null;
        let PJ = "";
        for (const iJ of sJ) {
          PJ += `${iJ.stride}${"instance"===iJ.step?"i":"v"}`;
          for (const JJ of iJ.attributes) PJ += `,${JJ.shaderLocation}:${JJ.offset}:${JJ.format}`;
          PJ += ";"
        }
        let xJ = this.layouts.get(PJ);
        xJ || (xJ = {
          key: PJ,
          buffers: sJ.map((JJ => ({
            arrayStride: JJ.stride,
            stepMode: JJ.step,
            attributes: JJ.attributes
          }))),
          instanceEnds: sJ.map((JJ => {
            let ZJ = -1;
            if ("instance" === JJ.step)
              for (const cJ of JJ.attributes) ZJ = Math.max(ZJ, cJ.offset + En(cJ.format));
            return ZJ
          }))
        }, this.layouts.set(PJ, xJ));
        const FJ = sJ.map((JJ => JJ.base));
        return {
          program: cJ,
          sources: WJ,
          layout: xJ,
          slotData: sJ.map((JJ => JJ.data)),
          PJJ: FJ,
          buffers: [],
          offsets: FJ,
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

    function an(JJ, ZJ, cJ, eJ) {
      const sJ = ZJ.program.program.attributes;
      for (let nJ = 0; nJ < sJ.length; nJ++) {
        if ((sJ[nJ].optional ? null : cJ.vertexInput(JJ, sJ[nJ].name, eJ)) !== ZJ.sources[nJ]) return !1
      }
      return !0
    }
    const vn = 64;
    class zn {
      constructor(JJ, ZJ, cJ, eJ) {
        this.device = JJ, this.layout = ZJ, this.frameBuffer = cJ, this.label = eJ, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
      }
      ensure(JJ) {
        if (JJ * vn <= this.data.length) return !1;
        let ZJ = 2 * this.data.length;
        for (; JJ * vn > ZJ;) ZJ *= 2;
        const cJ = new Float32Array(ZJ);
        return cJ.set(this.data), this.data = cJ, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
      }
      write(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sJ = this.data,
          nJ = JJ * vn;
        let WJ = sJ[nJ + 16] !== cJ;
        for (let PJ = 0; PJ < 16 && !WJ; PJ++) WJ = sJ[nJ + PJ] !== ZJ[eJ + PJ];
        if (WJ) {
          for (let JJ = 0; JJ < 16; JJ++) sJ[nJ + JJ] = ZJ[eJ + JJ];
          sJ[nJ + 16] = cJ
        }
        return WJ
      }
      upload(JJ, ZJ) {
        this.device.queue.writeBuffer(this.buffer, JJ * is, this.data, JJ * vn, (ZJ - JJ) * vn)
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

    function Qn(JJ) {
      return JJ.gpu[aJ.g.lite] ??= JJ.materials.map(((ZJ, cJ) => ({
        parts: JJ,
        range: cJ,
        owner: JJ.owner
      })))
    }

    function Vn(JJ) {
      var ZJ, cJ, eJ;
      return null !== (ZJ = null !== (cJ = null === (eJ = JJ.parts.materials[JJ.range]) || void 0 === eJ ? void 0 : eJ.mirror) && void 0 !== cJ ? cJ : JJ.owner.material) && void 0 !== ZJ ? ZJ : null
    }
    const Gn = ["opaque", "alphaTest", "transparent", "text"];

    function kn(JJ) {
      for (const ZJ of Gn) JJ[ZJ].units.length = 0, JJ[ZJ].rows.length = 0
    }
    class dn {
      constructor() {
        this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, VZ.c)("Lite: ")
      }
      attach(JJ, ZJ) {
        this.model = JJ, this.mirror = ZJ
      }
      get worlds() {
        return this.model.nodes.Uh
      }
      get visibility() {
        return this.model.meshes.visibility
      }
      group(JJ) {
        return this.groups.get(JJ)
      }
      forEachGroup(JJ) {
        this.groups.forEach(JJ)
      }
      forEachSelected(JJ) {
        for (const [ZJ, cJ] of this.groups)
          for (const eJ of Gn)
            for (const sJ of cJ[eJ].units) JJ(sJ.owner, "text" === eJ ? "transparent" : eJ, ZJ)
      }
      select(JJ, ZJ) {
        this.frame++, this.selectedCount = 0, this.groups.forEach(kn);
        const {
          model: cJ,
          mirror: eJ
        } = this;
        if (!cJ || !eJ || !JJ) return;
        this.rows.length < cJ.nodes.tS && (this.rows = new Int32Array(cJ.nodes.tS));
        const sJ = this.rows,
          nJ = cJ.meshes;
        for (let PJ = 0; PJ < nJ.looseCount; PJ++) {
          const JJ = nJ.loose[PJ],
            cJ = eJ.nodes[JJ];
          cJ && !cJ.isBlocked && cJ.isEnabled() && !cJ.Nh.hasAZeroComponent && nJ.selects(JJ, ZJ.frustum) && (this.activate(cJ, JJ), this.selectedCount++)
        }
        const WJ = nJ.selectTextPlanes(ZJ.frustum, sJ);
        for (let PJ = 0; PJ < WJ; PJ++) {
          const ZJ = sJ[PJ],
            nJ = eJ.nodes[ZJ],
            WJ = cJ.meshes.parts[ZJ];
          if (!nJ.isVisible || !(nJ.visibility > 0) || 0 === (nJ.layerMask & JJ.layerMask) || !WJ) continue;
          const xJ = this.groupOf(cJ.meshes.layer[ZJ]).text;
          for (const JJ of Qn(WJ)) xJ.units.push(JJ), xJ.rows.push(ZJ);
          this.selectedCount++
        }
      }
      instanceBatch(JJ) {
        const ZJ = this.batchOf(JJ);
        return ZJ.dispatched || (ZJ.dispatched = ZJ.renderSelf = !0, ZJ.row = this.rowOf(JJ)), ZJ
      }
      rowOf(JJ) {
        return JJ.row
      }
      activate(JJ, ZJ) {
        if (!JJ.JY) {
          const cJ = JJ;
          if (cJ.PnJ) {
            const JJ = this.batchOf(cJ);
            JJ.dispatched = !0, JJ.renderSelf = !0, JJ.row = ZJ
          }
          return void this.dispatch(cJ, ZJ, ZJ)
        }
        const cJ = JJ,
          eJ = cJ.xnJ;
        if (eJ._getWorldMatrixDeterminant() >= 0 !== cJ._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${eJ.name}`, `A mirrored InstancedMesh of ${eJ.name} is not drawn yet`);
        const sJ = this.batchOf(eJ);
        sJ.instances.push(cJ), sJ.rows.push(ZJ), sJ.dispatched || (sJ.dispatched = !0, this.dispatch(eJ, ZJ, this.rowOf(eJ)))
      }
      batchOf(JJ) {
        let ZJ = this.batches.get(JJ);
        return ZJ || (ZJ = {
          frame: 0,
          dispatched: !1,
          renderSelf: !1,
          row: -1,
          instances: [],
          rows: []
        }, this.batches.set(JJ, ZJ)), ZJ.frame !== this.frame && (ZJ.frame = this.frame, ZJ.dispatched = !1, ZJ.renderSelf = !1, ZJ.instances.length = 0, ZJ.rows.length = 0), ZJ
      }
      dispatch(JJ, ZJ, cJ) {
        const {
          layer: eJ,
          parts: sJ
        } = this.model.meshes;
        if (!sJ[ZJ]) return;
        const nJ = this.groupOf(eJ[ZJ]),
          WJ = JJ;
        for (const PJ of Qn(sJ[ZJ])) {
          const JJ = Vn(PJ);
          if (!JJ) continue;
          const ZJ = JJ.needAlphaBlendingForMesh(WJ) ? nJ.transparent : JJ.needAlphaTestingForMesh(WJ) ? nJ.alphaTest : nJ.opaque;
          ZJ.units.push(PJ), ZJ.rows.push(cJ)
        }
      }
      groupOf(JJ) {
        let ZJ = this.groups.get(JJ);
        return ZJ || (ZJ = {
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
        }, this.groups.set(JJ, ZJ)), ZJ
      }
    }

    function Mn(JJ) {
      JJ.opaque.length = 0, JJ.transparent.length = 0
    }
    class Yn {
      constructor() {
        this.xx = new Map, this.enabled = [], this.groups = new Map, this.Ih = [], this.warned = new Set, this.selected = 0, this.drawn = 0
      }
      add(JJ) {
        if (this.xx.has(JJ)) return;
        const ZJ = {
          mesh: JJ,
          observer: JJ.onEffectiveEnabledStateChangedObservable.add((JJ => {
            this.Xw(ZJ, JJ)
          })),
          index: -1,
          steady: null
        };
        this.xx.set(JJ, ZJ), this.Xw(ZJ, JJ.isEnabled())
      }
      remove(JJ) {
        const ZJ = this.xx.get(JJ);
        ZJ && (ZJ.observer.remove(!0), this.Xw(ZJ, !1), this.xx.delete(JJ))
      }
      dropSteady() {
        for (const JJ of this.xx.values()) JJ.steady = null
      }
      base(JJ) {
        return this.xx.get(JJ)
      }
      drawStats() {
        return {
          drawn: this.drawn,
          selected: this.selected,
          xx: this.xx.size
        }
      }
      forEachSelected(JJ) {
        for (const [ZJ, cJ] of this.groups) {
          for (const eJ of cJ.opaque) JJ(eJ.owner, "opaque", ZJ);
          for (const eJ of cJ.transparent) JJ(eJ.owner, "transparent", ZJ)
        }
        for (const ZJ of this.Ih) JJ(ZJ.mesh, "opaque", 0)
      }
      group(JJ) {
        return this.groups.get(JJ)
      }
      forEachGroup(JJ) {
        this.groups.forEach(JJ)
      }
      select(JJ, ZJ) {
        if (this.drawn = 0, this.selected = 0, this.Ih.length = 0, this.groups.forEach(Mn), !JJ) return;
        const cJ = this.enabled;
        for (let eJ = 0; eJ < cJ.length; eJ++) {
          const sJ = cJ[eJ];
          if (sJ.steady && ZJ(sJ, JJ)) {
            this.selected++, this.Ih.push(sJ);
            continue
          }
          const nJ = sJ.mesh;
          if (nJ.isBlocked || nJ.Nh.hasAZeroComponent) continue;
          if (!nJ.isVisible || nJ.visibility <= 0 || 0 === (nJ.layerMask & JJ.layerMask)) continue;
          if (nJ.PnJ) {
            this.warned.has(nJ.name) || (this.warned.add(nJ.name), console.warn(`Lite: thin instance base ${nJ.name} has InstancedMeshes and is not drawn`));
            continue
          }
          const {
            parts: WJ
          } = nJ;
          if (!WJ) continue;
          nJ.computeWorldMatrix(), this.selected++;
          const PJ = this.listsFor(nJ.renderingGroupId);
          for (const JJ of Qn(WJ)) {
            const ZJ = Vn(JJ);
            ZJ && (ZJ.needAlphaBlendingForMesh(nJ) ? PJ.transparent.push(JJ) : PJ.opaque.push(JJ))
          }
        }
      }
      Xw(JJ, ZJ) {
        if (ZJ === JJ.index >= 0) return;
        JJ.steady = null;
        const cJ = this.enabled;
        if (ZJ) JJ.index = cJ.length, cJ.push(JJ);
        else {
          const ZJ = cJ.pop();
          ZJ !== JJ && (cJ[JJ.index] = ZJ, ZJ.index = JJ.index), JJ.index = -1
        }
      }
      listsFor(JJ) {
        let ZJ = this.groups.get(JJ);
        return ZJ || (ZJ = {
          opaque: [],
          transparent: []
        }, this.groups.set(JJ, ZJ)), ZJ
      }
    }
    var un = cJ(41307);
    class On {
      constructor() {
        this.bundle = null, this.stale = !0, this.xx = new Set
      }
    }
    class Kn {
      constructor(JJ, ZJ, cJ) {
        this.device = JJ, this.slots = ZJ, this.host = cJ, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new On, this.aG = new On, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new Jn, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = JJ => {
          JJ.seen !== this.frame && (JJ.draw && (JJ.draw = null, this.args[5 * JJ.slot + 1] = 0, this.argsDirty = !0, this.aG.stale ||= JJ.aG), this.frame - JJ.seen > 120 && (this.records.delete(JJ.unit), this.freeSlots.push(JJ.slot), JJ.recorded && (this.bundleOf(JJ).stale = !0)))
        }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(JJ) {
          var ZJ, cJ;
          let eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (ZJ = null === (cJ = globalThis.navigator) || void 0 === cJ ? void 0 : cJ.userAgent) && void 0 !== ZJ ? ZJ : "";
          const sJ = JJ.adapterInfo;
          return "intel" === (null === sJ || void 0 === sJ ? void 0 : sJ.vendor) && "gen-12lp" === sJ.architecture && eJ.includes("Windows")
        }(JJ), (0, un.J)(this.direct)
      }
      uE() {
        this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, un.J)(this.directThisFrame)
      }
      add(JJ, ZJ, cJ, eJ) {
        let sJ = this.records.get(JJ);
        return sJ || (sJ = this.createRecord(JJ), this.records.set(JJ, sJ)), sJ.recorded && yn(sJ, ZJ) || (this.bundleOf(sJ).stale = !0), this.place(sJ, ZJ, cJ, eJ), sJ
      }
      bundleOf(JJ) {
        return JJ.aG ? this.aG : this.main
      }
      addAgain(JJ, ZJ, cJ, eJ) {
        JJ.recorded || (this.bundleOf(JJ).stale = !0), this.place(JJ, ZJ, cJ, eJ)
      }
      place(JJ, ZJ, cJ, eJ) {
        JJ.seen = this.frame, JJ.aG && null === JJ.draw && (this.aG.stale = !0), JJ.draw = ZJ, this.drawn++, cJ && this.slots.write(JJ.slot, cJ, eJ) && (this.slotsFrom = Math.min(this.slotsFrom, JJ.slot), this.slotsTo = Math.max(this.slotsTo, JJ.slot));
        const sJ = this.args,
          nJ = 5 * JJ.slot;
        sJ[nJ] === ZJ.count && sJ[nJ + 1] === ZJ.instances && sJ[nJ + 2] === ZJ.first || (sJ[nJ] = ZJ.count, sJ[nJ + 1] = ZJ.instances, sJ[nJ + 2] = ZJ.first, this.argsDirty = !0, this.aG.stale ||= JJ.aG)
      }
      Kh() {
        this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
      }
      forEachDrawn(JJ) {
        for (const ZJ of this.records.values()) ZJ.draw && ZJ.seen === this.frame && !ZJ.aG && JJ(ZJ.draw, this.slots.data, ZJ.slot * is / 4)
      }
      resourceDestroyed(JJ) {
        this.main.stale ||= this.main.xx.has(JJ), this.aG.stale ||= this.aG.xx.has(JJ)
      }
      execute(JJ, ZJ, cJ) {
        if (0 === this.drawn) return 0;
        if (this.directThisFrame) return this.encode(JJ, ZJ, cJ, "direct"), this.drawn;
        const eJ = this.host.sceneGroup(ZJ);
        if (!eJ) return this.main.bundle = null, this.aG.bundle = null, this.recordedSceneGroup = null, this.encode(JJ, ZJ, cJ, "direct"), this.drawn;
        this.recordedTarget === cJ && this.recordedSceneGroup === eJ || (this.recordedTarget = cJ, this.recordedSceneGroup = eJ, this.main.stale = !0, this.aG.stale = !0);
        const sJ = this.main,
          nJ = this.aG;
        let WJ = !1;
        !sJ.stale && sJ.bundle || (sJ.bundle = this.record(ZJ, cJ, eJ, "indirect"), WJ = !0);
        const PJ = (0, un.k)();
        return (nJ.stale || this.rangedEpoch !== PJ) && (this.rangedEpoch = PJ, nJ.bundle = this.drawsRanged() ? this.record(ZJ, cJ, eJ, "aG") : this.noRangedBundle(), WJ = !0), WJ && (this.bundles = nJ.bundle ? [sJ.bundle, nJ.bundle] : [sJ.bundle]), JJ.executeBundles(this.bundles), JJ.setBindGroup(0, eJ), this.drawn
      }
      record(JJ, ZJ, cJ, eJ) {
        const sJ = this.device.createRenderBundleEncoder({
          label: "aG" === eJ ? "thin-bases-ranged" : "thin-bases",
          colorFormats: JJ._colorFormat ? [JJ._colorFormat] : [],
          depthStencilFormat: JJ._depthStencilFormat,
          sampleCount: JJ._sampleCount
        });
        return sJ.setBindGroup(0, cJ), this.encode(sJ, JJ, ZJ, eJ), sJ.finish()
      }
      noRangedBundle() {
        for (const JJ of this.records.values()) JJ.aG && (JJ.recorded = !1);
        return this.aG.xx.clear(), this.aG.stale = !1, null
      }
      drawsRanged() {
        for (const JJ of this.records.values())
          if (JJ.aG && JJ.draw) return !0;
        return !1
      }
      encode(JJ, ZJ, cJ, eJ) {
        const sJ = [];
        for (const xJ of this.records.values()) "direct" !== eJ && xJ.aG !== ("aG" === eJ) || (xJ.recorded = !1, xJ.draw && sJ.push(xJ));
        sJ.sort(Dn);
        const nJ = "direct" === eJ ? null : "aG" === eJ ? this.aG : this.main;
        null === nJ || void 0 === nJ || nJ.xx.clear(), this.binder.reset();
        let WJ = !1;
        for (const xJ of sJ) {
          var PJ;
          const sJ = xJ.draw,
            FJ = this.host.pipelineFor(sJ, ZJ, cJ);
          if (!FJ) {
            this.host.pipelineCompiling(sJ, cJ) ? WJ = !0 : nJ && this.keep(xJ, sJ, nJ.xx);
            continue
          }
          let iJ;
          if (xJ.aG && "indirect" !== eJ) {
            const JJ = xJ.unit.owner;
            iJ = "direct" === eJ && (0, un.w)(JJ) || (0, un.n)(JJ) || void 0
          }
          if (nJ && this.keep(xJ, sJ, nJ.xx), 0 === (null === (PJ = iJ) || void 0 === PJ ? void 0 : PJ.count)) continue;
          this.binder.bind(JJ, sJ, FJ, this.slots.bindGroup, xJ.slot * is);
          const hJ = 5 * xJ.slot;
          if ("indirect" === eJ) {
            sJ.indexBuffer ? JJ.drawIndexedIndirect(this.argsBuffer, 4 * hJ) : JJ.drawIndirect(this.argsBuffer, 4 * hJ);
            continue
          }
          const SJ = this.args;
          iJ ? Nn(JJ, null !== sJ.indexBuffer, SJ, hJ, iJ) : sJ.indexBuffer ? JJ.drawIndexed(SJ[hJ], SJ[hJ + 1], SJ[hJ + 2], 0, 0) : JJ.draw(SJ[hJ], SJ[hJ + 1], SJ[hJ + 2], 0)
        }
        nJ && (nJ.stale = WJ)
      }
      keep(JJ, ZJ, cJ) {
        JJ.recorded = !0, JJ.pipelineKey = ZJ.pipelineKey, JJ.materialGroup = ZJ.material.bindGroup, JJ.vertexBuffers.length = 0, JJ.vertexBuffers.push(...ZJ.vertexBuffers), JJ.vertexOffsets = ZJ.vertexOffsets, JJ.indexBuffer = ZJ.indexBuffer, JJ.indexFormat = ZJ.indexFormat;
        for (const eJ of ZJ.vertexBuffers) cJ.add(eJ);
        ZJ.indexBuffer && cJ.add(ZJ.indexBuffer), cJ.add(ZJ.material.buffer);
        for (const eJ of ZJ.material.bound) eJ && cJ.add(eJ)
      }
      createRecord(JJ) {
        let ZJ = this.freeSlots.pop();
        return void 0 === ZJ && (ZJ = this.slotCount++, this.grow()), {
          unit: JJ,
          slot: ZJ,
          aG: void 0 !== (0, un.n)(JJ.owner),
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
        if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.aG.stale = !0), 5 * this.slotCount > this.args.length) {
          const JJ = new Uint32Array(2 * this.args.length);
          JJ.set(this.args), this.args = JJ, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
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

    function Nn(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = cJ[eJ + 1],
        WJ = sJ.data;
      for (let PJ = 0; PJ < sJ.count; PJ++) {
        const sJ = Math.min(WJ[2 * PJ], nJ),
          xJ = Math.min(WJ[2 * PJ + 1], nJ - sJ);
        0 !== xJ && (ZJ ? JJ.drawIndexed(cJ[eJ], xJ, cJ[eJ + 2], 0, sJ) : JJ.draw(cJ[eJ], xJ, cJ[eJ + 2], sJ))
      }
    }

    function yn(JJ, ZJ) {
      if (JJ.pipelineKey !== ZJ.pipelineKey || JJ.materialGroup !== ZJ.material.bindGroup || JJ.indexBuffer !== ZJ.indexBuffer || JJ.indexFormat !== ZJ.indexFormat || JJ.vertexOffsets !== ZJ.vertexOffsets || JJ.vertexBuffers.length !== ZJ.vertexBuffers.length) return !1;
      for (let cJ = 0; cJ < JJ.vertexBuffers.length; cJ++)
        if (JJ.vertexBuffers[cJ] !== ZJ.vertexBuffers[cJ]) return !1;
      return !0
    }

    function Dn(JJ, ZJ) {
      return cn(JJ.draw, ZJ.draw)
    }
    const Bn = new WeakMap,
      rn = {
        depth: !1,
        sunShadow: !1
      };

    function mn(JJ, ZJ) {
      let cJ = Bn.get(JJ);
      cJ || (cJ = new Map, Bn.set(JJ, cJ));
      const eJ = `${ZJ.depth?"-depth":""}${ZJ.sunShadow?"-shadow":""}${ZJ.shadowMask?"-mask":""}`;
      let sJ = cJ.get(eJ);
      if (!sJ) {
        const nJ = [{
          binding: XZ.d,
          visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          buffer: {
            type: "uniform",
            minBindingSize: XZ.i
          }
        }, {
          binding: XZ.x,
          visibility: GPUShaderStage.VERTEX,
          buffer: {
            type: "read-only-storage"
          }
        }];
        ZJ.depth && nJ.push({
          binding: XZ.n,
          visibility: GPUShaderStage.FRAGMENT,
          texture: {
            sampleType: "unfilterable-float"
          }
        }), ZJ.sunShadow && nJ.push(... function() {
          const JJ = GPUShaderStage.FRAGMENT,
            ZJ = XZ.r;
          return [{
            binding: ZJ.uniform,
            visibility: JJ,
            buffer: {
              type: "uniform"
            }
          }, {
            binding: ZJ.tR,
            visibility: JJ,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: ZJ.special,
            visibility: JJ,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: ZJ.volume,
            visibility: JJ,
            texture: {
              sampleType: "float",
              viewDimension: "3d"
            }
          }, {
            binding: ZJ.sampler,
            visibility: JJ,
            sampler: {
              type: "filtering"
            }
          }, {
            binding: ZJ.entities,
            visibility: JJ,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: ZJ.entityGrids,
            visibility: JJ,
            buffer: {
              type: "read-only-storage"
            }
          }]
        }()), ZJ.shadowMask && nJ.push({
          binding: XZ.t,
          visibility: GPUShaderStage.FRAGMENT,
          texture: {
            sampleType: "unfilterable-float"
          }
        }), sJ = JJ.createBindGroupLayout({
          label: `${ZJ.depth?"terrain-":""}shader-pack-inputs${eJ}`,
          entries: nJ
        }), cJ.set(eJ, sJ)
      }
      return sJ
    }

    function fn(JJ) {
      return mn(JJ, rn)
    }

    function Xn(JJ, ZJ) {
      if (!ZJ) return !1;
      const cJ = (0, UZ.d)(JJ);
      return !!cJ && ne(cJ, ZJ)
    }

    function Un(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!Ve(ZJ)) return [];
      return [mn(JJ, {
        depth: He(ZJ.packVariant),
        sunShadow: Xn(ZJ.packVariant, cJ),
        shadowMask: eJ
      })]
    }
    class Tn {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.device = JJ, this.sunShadow = cJ, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(XZ.i), this.groups = new Map, this.depthView = null, this.maskView = null, this.buffer = JJ.createBuffer({
          label: "shader-pack-inputs",
          size: XZ.i,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        const eJ = (0, XZ.z)(ZJ);
        this.textures = JJ.createBuffer({
          label: "shader-pack-textures",
          size: eJ.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), JJ.queue.writeBuffer(this.textures, 0, eJ), this.bindGroup = JJ.createBindGroup({
          label: "shader-pack-inputs",
          layout: fn(JJ),
          entries: this.entries()
        })
      }
      entries() {
        return [{
          binding: XZ.d,
          resource: {
            buffer: this.buffer
          }
        }, {
          binding: XZ.x,
          resource: {
            buffer: this.textures
          }
        }]
      }
      write(JJ, ZJ, cJ) {
        (0, XZ.F)(this.data, {
          seconds: JJ.seconds(),
          lit: cJ,
          renderOffset: JJ.renderOffset(),
          NJJ: JJ.NJJ(),
          eyePosition: ZJ,
          shadowDirection: JJ.shadowDirection()
        }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
      }
      bindGroupFor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const eJ = ZJ ? this.sunShadow : null;
        if ((ZJ || cJ) && !eJ) throw new Error("A shader pack program binds sun shadows on a page without them");
        if (!JJ && !eJ) return this.bindGroup;
        (JJ && JJ !== this.depthView || cJ && cJ !== this.maskView) && (this.depthView = null !== JJ && void 0 !== JJ ? JJ : this.depthView, this.maskView = null !== cJ && void 0 !== cJ ? cJ : this.maskView, this.groups.clear());
        const sJ = (JJ ? 1 : 0) | (eJ ? 2 : 0) | (cJ ? 4 : 0);
        let nJ = this.groups.get(sJ);
        if (!nJ) {
          const ZJ = this.entries();
          JJ && ZJ.push({
            binding: XZ.n,
            resource: JJ
          }), eJ && ZJ.push(...eJ.entries()), cJ && ZJ.push({
            binding: XZ.t,
            resource: cJ
          }), nJ = this.device.createBindGroup({
            label: `${JJ||cJ?"terrain-":""}shader-pack-inputs${JJ?"-depth":""}${eJ?"-shadow":""}${cJ?"-mask":""}`,
            layout: mn(this.device, {
              depth: !!JJ,
              sunShadow: !!eJ,
              shadowMask: !!cJ
            }),
            entries: ZJ
          }), this.groups.set(sJ, nJ)
        }
        return nJ
      }
      bind(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        JJ.setBindGroup(XZ.e, this.bindGroupFor(ZJ, cJ, eJ))
      }
    }

    function JW(JJ, ZJ, cJ) {
      if (JJ.gpuVersion === ZJ.gpuBuffersVersion) return !0;
      let eJ;
      do {
        if (eJ = ZJ.gpuBuffersVersion, !ZW(JJ, ZJ, cJ)) return !1
      } while (ZJ.gpuBuffersVersion !== eJ);
      return JJ.gpuVersion = eJ, JJ.fitInstances = 0, !0
    }

    function ZW(JJ, ZJ, cJ) {
      let eJ = null;
      for (let nJ = 0; nJ < JJ.slotData.length; nJ++) {
        var sJ;
        const WJ = JJ.slotData[nJ],
          PJ = WJ ? ZJ.gpuBuffer(WJ) : cJ;
        if (!PJ) return !1;
        WJ && JJ.layout.instanceEnds[nJ] < 0 && ZJ.cover(WJ, Number.POSITIVE_INFINITY), JJ.buffers[nJ] = PJ;
        const xJ = JJ.PJJ[nJ] + (WJ ? ZJ.gpuOffset(WJ) : 0);
        xJ !== (null !== (sJ = eJ) && void 0 !== sJ ? sJ : JJ.offsets)[nJ] && (eJ ??= JJ.offsets.slice(), eJ[nJ] = xJ), JJ.ends[nJ] = WJ ? ZJ.gpuEnd(WJ) : PJ.size
      }
      return eJ && (JJ.offsets = eJ), !0
    }

    function cW(JJ, ZJ, cJ, eJ) {
      if (ZJ <= JJ.fitInstances) return null;
      const {
        layout: sJ,
        ends: nJ,
        offsets: WJ,
        slotData: PJ,
        PJJ: xJ
      } = JJ;
      let FJ = !1;
      for (let iJ = 0; iJ < sJ.buffers.length; iJ++) {
        const JJ = sJ.instanceEnds[iJ];
        if (JJ < 0) continue;
        const eJ = (ZJ - 1) * sJ.buffers[iJ].arrayStride + JJ;
        if (nJ[iJ] - WJ[iJ] < eJ) return {
          index: iJ,
          needed: eJ
        };
        const hJ = PJ[iJ];
        hJ && cJ.cover(hJ, xJ[iJ] + eJ) && (FJ = !0)
      }
      return FJ && JW(JJ, cJ, eJ), JJ.fitInstances = ZJ, null
    }
    var eW = cJ(39324),
      sW = cJ(39354);
    const nW = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
      WW = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
      PW = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
      xW = `((vertexInputs.aPackedLightLevels >> 16u) | ${QZ.e.placed}u)`,
      FW = "u32(vertexInputs.aShaderPackItem.x)",
      iW = `${QZ.e.lifeform}u`;

    function hW(JJ) {
      return "item" === JJ.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
    }
    const SW = "bloxdSpEnchant",
      RW = "floor(finalWorld[3].xyz)";

    function CW(JJ, ZJ, cJ) {
      return "placed" === ZJ.kind && JJ.reads[cJ].includes("bloxdFragmentBlockPosition")
    }

    function tW(JJ, ZJ) {
      let [cJ, eJ] = JJ;
      return cJ === ZJ.point && eJ === ZJ.code
    }

    function gW(JJ, ZJ) {
      var cJ;
      return null === (cJ = JJ.find((JJ => JJ[ZJ]))) || void 0 === cJ ? void 0 : cJ[ZJ]
    }

    function pW(JJ, ZJ) {
      const cJ = gW(JJ, "texture"),
        eJ = gW(JJ, "enchantTier"),
        sJ = gW(JJ, "glow"),
        nJ = gW(JJ, "overlay"),
        WJ = nJ ? ZJ.filter((JJ => tW(JJ, nJ))).length : 0;
      return nJ && 1 === WJ ? {
        texture: cJ,
        overlay: nJ,
        enchantTier: eJ,
        glow: sJ
      } : {
        texture: cJ,
        enchantTier: eJ,
        glow: sJ
      }
    }

    function qW(JJ) {
      if ("item" === JJ.kind) {
        return {
          vertexFlags: `(${FW} & 0xffffu)`,
          varying: "vPackItem",
          value: FW,
          flags: "(fragmentInputs.vPackItem & 0xffffu)",
          enchantTier: "(fragmentInputs.vPackItem >> 16u)"
        }
      }
      return JJ.defines.BLOXD_LIGHT_WORD ? {
        vertexFlags: xW,
        varying: "vPackFlags",
        value: xW,
        flags: "fragmentInputs.vPackFlags",
        enchantTier: "0u"
      } : null
    }

    function jW(JJ) {
      return "lifeform" === JJ.kind ? iW : "0u"
    }

    function IW(JJ) {
      return !!JJ.BLOXD_PLUGIN_ENCHANTMENT
    }

    function wW(JJ, ZJ) {
      const {
        enchantTier: cJ
      } = ZJ;
      return cJ && IW(ZJ.defines) && "lifeform" === ZJ.kind && aW(JJ, "enchantTier") ? cJ : null
    }

    function LW(JJ, ZJ) {
      return IW(ZJ.defines) && aW(JJ, "enchantSpeed")
    }

    function AW(JJ) {
      const {
        overlay: ZJ,
        defines: cJ
      } = JJ;
      if (!ZJ || !cJ.DIFFUSE) return null;
      const eJ = cJ.VERTEXCOLOR || cJ.INSTANCESCOLOR && cJ.INSTANCES;
      return `vec4f(${ZJ.colour}.rgb * uniforms.vDiffuseInfos.y${eJ?" * fragmentInputs.vColor.rgb":""}, ${ZJ.colour}.a)`
    }
    const bW = "fragmentInputs.vPackTexture";

    function EW(JJ) {
      const {
        atlas: ZJ,
        defines: cJ,
        texture: eJ
      } = JJ;
      if (ZJ || !cJ.DIFFUSE) return null;
      if (eJ) return {
        texture: "diffuseSampler",
        ...eJ
      };
      const sJ = {
        texture: "diffuseSampler",
        cells: null,
        layers: [],
        uv: `fragmentInputs.${1===cJ.DIFFUSEDIRECTUV?"vMainUV1":2===cJ.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
      };
      if ("box" !== JJ.kind) return sJ;
      if (!cJ.BLOXD_PLUGIN_ANIMATED) return {
        ...sJ,
        id: bW
      };
      const nJ = LJ.d.WGSL,
        WJ = (0, LJ.Db)(nJ, "uAnimStatesNum"),
        PJ = (0, LJ.gb)(nJ, (0, eW.d)(nJ), WJ),
        xJ = "fragmentInputs.vMainUV1";
      return {
        texture: "diffuseSampler",
        cells: `vec2f(1.0, ${WJ})`,
        layers: [PJ],
        uv: `vec2f(${xJ}.x, ${xJ}.y * ${WJ} - ${PJ})`,
        levelUv: xJ,
        id: bW
      }
    }

    function HW(JJ, ZJ) {
      return "box" === ZJ.kind && !!JJ.hooks.surface && null !== EW(ZJ)
    }

    function aW(JJ, ZJ) {
      return JJ.reads.fragment.includes(ZJ)
    }

    function vW(JJ) {
      return !!JJ.BLOXD_LIGHTING && !JJ.BLOXD_UNLIT
    }

    function zW(JJ, ZJ, cJ, eJ) {
      const sJ = JJ.filter((JJ => {
        let [cJ, eJ] = JJ;
        return "CUSTOM_FRAGMENT_BEFORE_FOG" === cJ && eJ === ZJ
      }));
      if (1 !== sJ.length) throw new Error(`A model program for shader packs has ${0===sJ.length?"no":"more than one"} ${eJ} code before fog (lite/modelShaderPack.ts)`);
      return JJ.map((JJ => JJ === sJ[0] ? [JJ[0], cJ] : JJ))
    }

    function QW(JJ, ZJ, cJ, eJ) {
      const {
        hooks: sJ
      } = JJ, {
        kind: nJ,
        defines: WJ
      } = ZJ, PJ = [...cJ];
      var xJ;
      ZJ.atlas && sJ.surface && PJ.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", Se("atlasIdxIn")]), "item" === nJ && PJ.push(["CUSTOM_VERTEX_DEFINITIONS", (0, LJ.f)(LJ.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), HW(JJ, ZJ) && PJ.push(["CUSTOM_VERTEX_DEFINITIONS", (0, LJ.f)(LJ.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (xJ = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${ie}[min(u32(${xJ}) - 1u, arrayLength(&${ie}) - 1u)], ${xJ} > 0.5);\n`)]);
      const FJ = qW(ZJ);
      FJ && (sJ.surface || sJ.light) && PJ.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${FJ.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${FJ.varying} = ${FJ.value};`]);
      let iJ = eJ;
      if (CW(JJ, ZJ, "fragment") && (PJ.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${RW});`]), iJ = [...iJ, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), aW(JJ, "localPosition") && PJ.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${hW(ZJ)};`]), IW(WJ) && sJ.surface) {
        LW(JJ, ZJ) && PJ.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
        const cJ = wW(JJ, ZJ);
        cJ && PJ.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${cJ});`]);
        const eJ = (0, LJ.qb)(LJ.d.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
        iJ = [...zW(iJ, (0, sW.f)(LJ.d.WGSL), eJ, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, sW.b)(SW)]]
      }
      const {
        overlay: hJ
      } = ZJ;
      hJ && AW(ZJ) && sJ.surface && (iJ = iJ.filter((JJ => !tW(JJ, hJ))));
      const SJ = sJ.light ? function(JJ) {
        return "placed" === JJ.kind ? {
          name: "terrain",
          engine: (0, rZ.T)(LJ.d.WGSL),
          pack: (0, rZ.ib)(LJ.d.WGSL)
        } : JJ.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
          name: "entity",
          engine: (0, rZ.J)(LJ.d.WGSL),
          pack: (0, rZ.db)(LJ.d.WGSL)
        } : null
      }(ZJ) : null;
      if (SJ && (iJ = zW(iJ, SJ.engine, SJ.pack, `${SJ.name} light`), "placed" !== nJ && vW(WJ))) {
        const JJ = WJ.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, LJ.Db)(LJ.d.WGSL, "uEntityLightLevels") : (0, LJ.Ib)(LJ.d.WGSL, "aLightLevels");
        PJ.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${rZ.c}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, rZ.hb)(LJ.d.WGSL, JJ)])
      }
      return {
        vertexCode: PJ,
        fragmentCode: iJ
      }
    }

    function VW(JJ, ZJ, cJ, eJ) {
      return ee(JJ, ZJ, cJ, eJ, "model")
    }
    const GW = "\t@builtin(position) position: vec4f,\n";

    function kW(JJ, ZJ) {
      const cJ = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(JJ)[0];
      return `${cJ}${ZJ}${JJ.slice(cJ.length)}`
    }

    function dW(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const {
        hooks: sJ
      } = ZJ, nJ = ne(ZJ, eJ), {
        kind: WJ,
        defines: PJ
      } = cJ, xJ = function(JJ, ZJ) {
        var cJ, eJ, sJ, nJ;
        const {
          defines: WJ
        } = ZJ, PJ = qW(ZJ), xJ = !!WJ.FOG, FJ = IW(WJ), iJ = null !== (cJ = null === PJ || void 0 === PJ ? void 0 : PJ.enchantTier) && void 0 !== cJ ? cJ : wW(JJ, ZJ) ? "fragmentInputs.vPackEnchantTier" : "0u", hJ = "lifeform" === ZJ.kind && !WJ.ALPHAFROMDIFFUSE;
        return {
          vertexFlags: null !== (eJ = null === PJ || void 0 === PJ ? void 0 : PJ.vertexFlags) && void 0 !== eJ ? eJ : jW(ZJ),
          vertexLocalPosition: hW(ZJ),
          flags: null !== (sJ = null === PJ || void 0 === PJ ? void 0 : PJ.flags) && void 0 !== sJ ? sJ : jW(ZJ),
          normal: "normalW",
          alpha: hJ ? "alpha * baseColor.a" : "alpha",
          alphaOut: hJ ? "baseColor.a" : "alpha",
          lambert: "diffuseBase.r",
          diffuse: "diffuseColor",
          emissive: "emissiveColor",
          ambient: "uniforms.vAmbientColor",
          fogColour: xJ ? "frame.vFogColor" : "vec3f(0.0)",
          fogAlpha: xJ ? "1.0 - fog" : "0.0",
          enchantTier: iJ,
          enchantColour: FJ ? `${SW}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
          enchantSpeed: LW(JJ, ZJ) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
          localPosition: aW(JJ, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
          overlayColour: AW(ZJ),
          glow: null !== (nJ = ZJ.glow) && void 0 !== nJ ? nJ : null
        }
      }(ZJ, cJ), FJ = JJ.textures.filter((JJ => /^textureAtlas\d+$/.test(JJ.name))).length, iJ = cJ.atlas && FJ > 0 ? {
        count: FJ,
        layers: cJ.atlas.layers,
        width: cJ.atlas.width,
        sampler: "textureAtlas0Sampler",
        frame: JJ.material.slots.has("uAnimDataPerTex") ? (ZJ, cJ) => Xe(ZJ, cJ, function(JJ) {
          const ZJ = JJ.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
          return {
            rh: "frame.animTick",
            stride: "uniforms.uAnimData.y",
            count: "uniforms.uAnimData.z",
            perTexture: JJ => `uniforms.uAnimDataPerTex[${JJ}]${ZJ}`
          }
        }(JJ)) : null
      } : null, hJ = "placed" === WJ ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", SJ = null !== iJ && void 0 !== iJ ? iJ : EW(cJ), RJ = function(JJ, cJ) {
        let eJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        return `${(0,XZ.C)()}${Pe(ZJ,cJ)}${eJ}${Ce(JJ)}${Je}${hJ}${ZJ.code}`
      };
      let {
        vertex: CJ,
        fragment: tJ
      } = JJ;
      const gJ = ge(sJ, xJ);
      if (gJ) {
        const JJ = CW(ZJ, cJ, "vertex") ? `\tbloxdSpCell = ${RW};\n` : "";
        CJ = VW(CJ, nW, `${JJ}${gJ.slice(1)}${nW}`, "vertex")
      }
      const pJ = `${xe(ZJ,nJ,function(JJ,ZJ){return ZJ.TWOSIDEDLIGHTING?JJ:`select(-(${JJ}), ${JJ}, fragmentInputs.frontFacing)`}(xJ.normal,PJ),xJ.flags)}${pe(sJ,ZJ.strict,ZJ.program,SJ,xJ)}`;
      pJ && (tJ = VW(tJ, WW, `${pJ.slice(1)}${WW}`, "surface")), nJ && ZJ.sunShadow && !PJ.TWOSIDEDLIGHTING && (tJ = VW(tJ, GW, `${GW}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
      const qJ = Ie(sJ);
      if (qJ) {
        const JJ = je(sJ, vW(PJ), !0, xJ);
        tJ = VW(tJ, PW, `${JJ}${qJ.slice(1)}${PW}`, "light")
      }
      const jJ = HW(ZJ, cJ) ? he : "";
      return {
        ...JJ,
        vertex: kW(CJ, RJ(iJ, !1, jJ)),
        fragment: kW(tJ, RJ(SJ, nJ))
      }
    }
    const MW = {
      name: "earthSky",
      uniqueId: -1
    };
    class YW {
      constructor(JJ, ZJ) {
        this.resources = JJ, this.epoch = ZJ, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
      }
      release() {
        for (const JJ of this.instances.values()) JJ.released = !0, this.resources.destroyBuffer(JJ.buffer);
        this.instances.clear()
      }
    }

    function uW(JJ) {
      return JJ.failed && null !== JJ.packGroup
    }
    class OW {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Yn,
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new dn;
        this.device = JJ, this.resources = ZJ, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.sJJ = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new Jn, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyProgram = null, this.earthSkyUniforms = null, this.earthSkyFrom = null, this.drawDefines = void 0, this.modelUniforms = new Ln((JJ => this.modelSlot(JJ).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, VZ.c)("Lite: "), this.renderStates = new pn(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (JJ, ZJ) => this.keepSteady(JJ, ZJ), this.lists = void 0, this.slotCount = 0, this.sJJ = eJ, this.modelMeshes = sJ, this.lists = new Zn(sJ, eJ, this, this.warnOnce), this.drawDefines = new Rn(ZJ, this.warnOnce, ((JJ, ZJ, cJ) => this.programWithModel(JJ, ZJ, cJ)), uW), this.vertexLayouts = new Hn(ZJ, JJ.limits, this.warnOnce), this.sceneLayout = AZ(JJ), this.frameLayout = JJ.createBindGroupLayout({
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
        }), this.frameBuffer = JJ.createBuffer({
          label: "meshes-frame",
          size: this.frameUniforms.byteLength,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.meshSlots = new zn(JJ, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = JJ.createBuffer({
          label: "meshes-zero-attribute",
          size: 16,
          usage: GPUBufferUsage.VERTEX
        }), this.thinBundle = new Kn(JJ, new zn(JJ, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
          pipelineFor: (JJ, ZJ, cJ) => this.pipelineFor(JJ, ZJ, cJ),
          pipelineCompiling: (JJ, ZJ) => !JJ.program.failed && !1 !== this.pipelines.get(`${JJ.pipelineKey}|${ZJ}`),
          sceneGroup: JJ => {
            const ZJ = cJ(JJ);
            return ZJ || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), ZJ
          }
        }), ZJ.onDestroy = JJ => {
          this.thinBundle.resourceDestroyed(JJ)
        }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
      }
      renderable(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const sJ = {
          order: JJ,
          isTransparent: ZJ,
          _direct: !ZJ,
          bind: (JJ, ZJ) => this.createBinding(sJ, ZJ, cJ, eJ)
        };
        return sJ
      }
      get pipelinesCompiling() {
        return this.compiling
      }
      prepare(JJ, ZJ, cJ) {
        var eJ;
        let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this.frame++, this.view = ZJ, this.drawDefines.view = ZJ, this.thinBundle.uE(), this.writeFrameUniforms();
        const nJ = null !== (eJ = null === sJ || void 0 === sJ ? void 0 : sJ.defineFor("model")) && void 0 !== eJ ? eJ : 0;
        this.drawDefines.modelPackVariant = nJ, sJ && 0 !== nJ && (this.packInputs ??= new Tn(this.device, sJ.textureLayers(), this.sunShadow), this.packInputs.write(sJ, ZJ.eye, sJ.Wg())), this.lists.clear(), this.slotCount = 0;
        const WJ = JJ.activeCamera;
        this.sJJ.select(WJ, this.keepSteadyBase), this.modelMeshes.select(WJ, ZJ), cJ && this.pushEarthSky(cJ), this.lists.collect(JJ), this.thinBundle.Kh(), this.uploadMeshSlots()
      }
      pushDraws(JJ, ZJ, cJ, eJ, sJ, nJ) {
        let WJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const PJ = nJ.length;
        for (let xJ = 0; xJ < cJ; xJ++) {
          const cJ = ZJ[xJ];
          let PJ = this.retainedDraw(JJ, cJ, eJ, sJ);
          if (void 0 === PJ && (PJ = this.drawFor(JJ, cJ, eJ, sJ), this.retain(cJ, PJ)), PJ) {
            const JJ = cJ.owner,
              ZJ = WJ ? WJ[xJ] : -1;
            PJ.slotOffset = ZJ < 0 ? this.writeMeshSlot(JJ.getWorldMatrix().m, JJ.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[ZJ], 16 * ZJ), nJ.push(PJ)
          }
        }
        return nJ.length - PJ
      }
      bundleDraws(JJ, ZJ, cJ) {
        let eJ = 0;
        for (const sJ of ZJ) {
          let ZJ = this.retainedDraw(JJ, sJ, cJ, !1);
          const nJ = void 0 !== ZJ;
          if (void 0 === ZJ && (ZJ = this.drawFor(JJ, sJ, cJ, !1), this.retain(sJ, ZJ)), ZJ) {
            const JJ = sJ.owner,
              cJ = this.thinBundle.add(sJ, ZJ, JJ.getWorldMatrix().m, JJ.visibility);
            nJ && this.steadyFrom(sJ, ZJ, cJ), eJ++
          }
        }
        return eJ
      }
      steadyFrom(JJ, ZJ, cJ) {
        const eJ = JJ.owner,
          sJ = this.sJJ.base(eJ),
          nJ = eJ.material,
          {
            drawState: WJ,
            instance: PJ
          } = ZJ.inputs.retained;
        if (!sJ || !nJ || 1 !== JJ.parts.materials.length || Vn(JJ) !== nJ) return;
        const xJ = sJ.steady ??= {
          unit: JJ,
          material: nJ,
          visibility: 1,
          draw: ZJ,
          record: cJ,
          drawState: WJ,
          instance: PJ,
          bindGroup: null,
          gpuVersion: -1,
          fitInstances: 0,
          worldFlag: -1,
          handedFrame: -1,
          phase: this.steadyPhase++ % 8
        };
        xJ.unit = JJ, xJ.material = nJ, xJ.visibility = eJ.visibility, xJ.draw = ZJ, xJ.record = cJ, xJ.drawState = WJ, xJ.instance = PJ, xJ.bindGroup = PJ.bindGroup, xJ.gpuVersion = this.resources.gpuBuffersVersion, xJ.fitInstances = ZJ.inputs.fitInstances, xJ.worldFlag = eJ.getWorldMatrix().updateFlag, xJ.handedFrame = this.frame
      }
      keepSteady(JJ, ZJ) {
        const cJ = JJ.steady;
        if (cJ.handedFrame !== this.frame - 1 || (this.frame + cJ.phase) % 8 === 0) return !1;
        const eJ = JJ.mesh,
          {
            unit: sJ,
            draw: nJ,
            instance: WJ,
            drawState: PJ
          } = cJ,
          xJ = eJ.forcedInstanceCount || eJ.iJJ;
        if (!eJ.isVisible || eJ.PnJ || eJ.visibility !== cJ.visibility || 0 === (eJ.layerMask & ZJ.layerMask) || eJ.material !== cJ.material || 0 !== eJ.renderingGroupId || eJ.hasVertexAlpha || !this.drawDefines.definesHold(PJ, sJ, PJ.instancing) || cJ.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(nJ.inputs, sJ, PJ.instancing, nJ.program) || nJ.program.failed || WJ.released || xJ <= 0 || xJ > cJ.fitInstances) return !1;
        if (WJ.frame !== this.frame && this.bindMaterial(WJ, this.modelUniforms.refreshModelUniforms(eJ.rM(), WJ, WJ.model, this.view)), !WJ.bindable || WJ.bindGroup !== cJ.bindGroup) return !1;
        const FJ = eJ.computeWorldMatrix(),
          iJ = FJ.updateFlag !== cJ.worldFlag;
        return cJ.worldFlag = FJ.updateFlag, nJ.instances = xJ, this.thinBundle.addAgain(cJ.record, nJ, iJ ? FJ.m : null, cJ.visibility), cJ.handedFrame = this.frame, this.sJJ.drawn++, !0
      }
      retainedDraw(JJ, ZJ, cJ, eJ) {
        const sJ = this.inputs.get(ZJ),
          nJ = null === sJ || void 0 === sJ ? void 0 : sJ.retained;
        if (!sJ || !nJ) return;
        const {
          drawState: WJ,
          program: PJ,
          instance: xJ,
          instancing: FJ
        } = nJ, iJ = ZJ.owner;
        if (Wn(iJ) !== FJ) return;
        const hJ = this.instanceCount(iJ, FJ);
        if (hJ <= 0) return null;
        if (xJ.released || PJ.failed || WJ.program !== PJ || !this.drawDefines.programCurrent(WJ, ZJ, FJ, cJ) || !this.inputsStamped(sJ, ZJ, FJ, PJ) || iJ.isUnIndexed !== nJ.unIndexed || this.indexKey(ZJ) !== nJ.indexData) return;
        if (nJ.indexBuffer && nJ.gpuVersion !== this.resources.gpuBuffersVersion) {
          const JJ = this.resources.gpuBuffer(nJ.indexData);
          if (!JJ) return;
          nJ.indexBuffer = JJ, nJ.gpuVersion = this.resources.gpuBuffersVersion
        }
        let SJ = !1;
        if (xJ.frame !== this.frame && (SJ = this.modelUniforms.refreshModelUniforms(JJ, xJ, xJ.model, this.view)), !this.bindMaterial(xJ, SJ) || !this.withGpuBuffers(sJ) || !this.instanceBuffersFit(iJ.name, sJ, hJ)) return null;
        const RJ = this.makeDraw(PJ, sJ, this.renderStates.renderState(WJ.model, iJ, eJ, sJ.state), xJ, hJ);
        return this.setRange(RJ, ZJ, nJ.indexBuffer, nJ.indexData), RJ
      }
      retain(JJ, ZJ) {
        const cJ = this.drawDefines.drawStates.get(JJ);
        if (!ZJ || !cJ || cJ.program !== ZJ.program) {
          const ZJ = this.inputs.get(JJ);
          return void(ZJ && (ZJ.retained = null))
        }
        const eJ = JJ.owner,
          sJ = cJ.instancing,
          nJ = this.indexKey(JJ),
          WJ = ZJ.inputs.retained;
        WJ ? (WJ.drawState = cJ, WJ.instancing = sJ, WJ.program = ZJ.program, WJ.instance = ZJ.material, WJ.indexData = nJ, WJ.unIndexed = eJ.isUnIndexed, WJ.indexBuffer = ZJ.indexBuffer, WJ.gpuVersion = this.resources.gpuBuffersVersion) : ZJ.inputs.retained = {
          drawState: cJ,
          instancing: sJ,
          program: ZJ.program,
          instance: ZJ.material,
          indexData: nJ,
          unIndexed: eJ.isUnIndexed,
          indexBuffer: ZJ.indexBuffer,
          gpuVersion: this.resources.gpuBuffersVersion
        }
      }
      drawFor(JJ, ZJ, cJ, eJ) {
        const sJ = ZJ.owner,
          nJ = Vn(ZJ);
        if (!nJ) return null;
        const WJ = nJ.getClassName();
        let PJ = null;
        if (function(JJ) {
            return "LinesMesh" === JJ.getClassName()
          }(sJ)) {
          if (! function(JJ) {
              return "ShaderMaterial" === JJ.getClassName() && "color" === JJ.shaderPath
            }(nJ)) return this.warnOnce(`lines:${WJ}`, `A LinesMesh with a ${WJ} is not drawn yet (${nJ.name})`), null;
          PJ = sJ
        } else if ("StandardMaterial" !== WJ && "LiteMaterial" !== WJ) return this.warnOnce(`class:${WJ}`, `${WJ} is not drawn yet (${nJ.name})`), null;
        const xJ = Wn(sJ),
          FJ = this.instanceCount(sJ, xJ);
        if (FJ <= 0) return null;
        const iJ = PJ ? this.lineProgramFor(sJ, cJ, xJ) : this.drawDefines.programFor(JJ, ZJ, nJ, cJ, xJ);
        if (!iJ || iJ.failed) return null;
        const hJ = PJ ? null : this.drawDefines.drawStates.get(ZJ).model,
          SJ = hJ ? this.modelInstance(hJ, iJ) : this.materialInstance(sJ, iJ);
        let RJ = !1;
        if (SJ.frame !== this.frame && (PJ ? qJ(SJ.ubo, PJ) : RJ = this.modelUniforms.refreshModelUniforms(JJ, SJ, SJ.model, this.view)), !this.bindMaterial(SJ, RJ)) return null;
        const CJ = this.meshInputs(ZJ, iJ, xJ);
        if (!CJ || !this.instanceBuffersFit(sJ.name, CJ, FJ)) return null;
        const tJ = this.indexKey(ZJ);
        let gJ = null;
        if (tJ && !sJ.isUnIndexed && (gJ = this.resources.gpuBuffer(tJ), !gJ)) return null;
        const pJ = this.renderStates.renderState(null !== hJ && void 0 !== hJ ? hJ : nJ, sJ, eJ, CJ.state, PJ ? "line-list" : "triangle-list"),
          jJ = this.makeDraw(iJ, CJ, pJ, SJ, FJ);
        return this.setRange(jJ, ZJ, gJ, tJ), jJ
      }
      indexKey(JJ) {
        const ZJ = hn(JJ);
        return ZJ ? this.resources.modelIndex(ZJ) : null
      }
      setRange(JJ, ZJ, cJ, eJ) {
        cJ && (JJ.indexBuffer = cJ, JJ.indexFormat = this.resources.indexFormat(eJ));
        const sJ = 4 * ZJ.range + (cJ ? 0 : 2);
        JJ.unit = ZJ, JJ.first = ZJ.parts.Mg[sJ], JJ.count = ZJ.parts.Mg[sJ + 1]
      }
      makeDraw(JJ, ZJ, cJ, eJ, sJ) {
        ZJ.state !== cJ && (ZJ.state = cJ, ZJ.pipelineKey = `${JJ.id}|${ZJ.layout.key}|${cJ.key}`, ZJ.pipeline = null);
        const nJ = ZJ.draw ??= {
          program: JJ,
          inputs: ZJ,
          pipelineKey: "",
          layout: ZJ.layout,
          state: cJ,
          material: eJ,
          slotOffset: 0,
          vertexBuffers: ZJ.buffers,
          vertexOffsets: ZJ.offsets,
          indexBuffer: null,
          indexFormat: "uint16",
          first: 0,
          count: 0,
          instances: sJ,
          unit: null
        };
        return nJ.program = JJ, nJ.pipelineKey = ZJ.pipelineKey, nJ.state = cJ, nJ.material = eJ, nJ.vertexOffsets = ZJ.offsets, nJ.indexBuffer = null, nJ.instances = sJ, nJ
      }
      instanceCount(JJ, ZJ) {
        switch (ZJ) {
          case "thin":
            return JJ.forcedInstanceCount || JJ.iJJ;
          case "instanced":
            return this.prepareInstances(JJ);
          case "none":
            return 1
        }
      }
      prepareInstances(JJ) {
        const ZJ = function(JJ, ZJ) {
          const cJ = ZJ._userInstancedBuffersStorage,
            eJ = JJ.batchUploads.get(ZJ);
          if (eJ) {
            var sJ;
            if (eJ.layout === (null !== (sJ = null === cJ || void 0 === cJ ? void 0 : cJ.interleavedKinds) && void 0 !== sJ ? sJ : null)) return eJ;
            eJ.release()
          }
          return new RZ(JJ, ZJ, cJ)
        }(this.resources, JJ);
        return ZJ.frame !== this.frame && ZJ.pack(JJ, this.modelMeshes.instanceBatch(JJ), this.modelMeshes.worlds, this.frame), ZJ.count
      }
      programWithModel(JJ, ZJ, cJ) {
        const eJ = this.modelSlot(JJ),
          sJ = Cn(eJ, JJ, cJ),
          nJ = this.drawDefines.modelPackKind(JJ),
          WJ = nJ ? function(JJ, ZJ, cJ, eJ) {
            const sJ = (0, EJ.u)(JJ, AJ.g.name),
              nJ = [];
            for (const {
                feature: xJ,
                state: FJ,
                active: iJ
              }
              of JJ.features) {
              var WJ, PJ;
              const JJ = iJ ? null === (WJ = (PJ = (0, GZ.i)(xJ)).QC) || void 0 === WJ ? void 0 : WJ.call(PJ, FJ) : void 0;
              JJ && nJ.push(JJ)
            }
            return {
              kind: ZJ,
              atlas: null !== sJ && void 0 !== sJ && sJ.active ? (0, AJ.b)(sJ.state) : null,
              defines: cJ,
              ...pW(nJ, eJ)
            }
          }(JJ, nJ, ZJ, eJ.fragmentCode) : null;
        if (WJ && function(JJ) {
            const ZJ = JJ.defines;
            return (null === JJ.atlas || !!ZJ.DIFFUSE && 1 === ZJ.DIFFUSEDIRECTUV) && !!ZJ.NORMAL && !ZJ.REFLECTION && !ZJ.EMISSIVEASILLUMINATION && !ZJ.LINKEMISSIVEWITHDIFFUSE
          }(WJ)) {
          const cJ = this.modelPackProgram(JJ, ZJ, `${sJ}#${nJ}#sp${this.drawDefines.modelPackVariant}`, eJ, WJ);
          if (cJ && !cJ.failed) return cJ
        }
        const PJ = this.programs.get(sJ);
        if (PJ || this.unbuildable.has(sJ)) return null !== PJ && void 0 !== PJ ? PJ : null;
        let xJ;
        try {
          xJ = Vs({
            defines: xn(ZJ),
            vertexCode: eJ.vertexCode,
            fragmentCode: eJ.fragmentCode,
            pluginUniforms: eJ.pluginUniforms
          })
        } catch (FJ) {
          return this.unbuildable.add(sJ), this.warnOnce(`build:${sJ}`, `could not build a program for ${JJ.name}: ${String(FJ)}`), null
        }
        return this.createProgram(sJ, xJ, "standard")
      }
      modelPackProgram(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = this.programs.get(cJ);
        if (nJ || this.unbuildable.has(cJ)) return null !== nJ && void 0 !== nJ ? nJ : null;
        const WJ = this.drawDefines.modelPackVariant;
        let PJ;
        try {
          const JJ = function(JJ) {
              return (0, UZ.b)(JJ, "model")
            }(WJ),
            cJ = QW(JJ, sJ, eJ.vertexCode, eJ.fragmentCode);
          PJ = dW(Vs({
            defines: xn(ZJ),
            ...cJ,
            pluginUniforms: eJ.pluginUniforms
          }), JJ, sJ, !!this.sunShadow)
        } catch (iJ) {
          return this.unbuildable.add(cJ), this.warnOnce(`build:${cJ}`, `could not build a shader pack program for ${JJ.name}, which draws without the pack: ${String(iJ)}`), null
        }
        const xJ = Xn(WJ, !!this.sunShadow),
          FJ = {
            group: this.packInputs.bindGroupFor(null, xJ),
            layout: mn(this.device, {
              depth: !1,
              sunShadow: xJ
            })
          };
        return this.createProgram(cJ, PJ, function(JJ) {
          return `standard-sp${JJ}`
        }(WJ), FJ)
      }
      lineProgramFor(JJ, ZJ, cJ) {
        const eJ = pJ(JJ, cJ, ZJ, this.view);
        let sJ = this.linePrograms.get(eJ);
        var nJ;
        return sJ || (sJ = this.createProgram(`lines#${eJ}`, (nJ = function(JJ) {
          const ZJ = new Map;
          for (let cJ = 0; cJ < FJ.length; cJ++) JJ & 1 << cJ && ZJ.set(FJ[cJ], !0);
          return ZJ
        }(eJ), Ms({
          defines: nJ,
          vertex: ks,
          fragment: ds,
          members: [],
          structName: "MaterialUniforms"
        })), "color"), this.linePrograms.set(eJ, sJ)), sJ
      }
      createProgram(JJ, ZJ, cJ) {
        var eJ;
        let sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const nJ = this.nextProgramId++,
          WJ = `${cJ}-${nJ}`,
          PJ = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          xJ = [{
            binding: 0,
            visibility: PJ,
            buffer: {
              type: "uniform"
            }
          }];
        for (const hJ of ZJ.textures) xJ.push({
          binding: hJ.binding,
          visibility: PJ,
          texture: {
            viewDimension: hJ.dimension
          }
        }), xJ.push({
          binding: hJ.samplerBinding,
          visibility: PJ,
          sampler: {}
        });
        const FJ = this.device.createBindGroupLayout({
            label: WJ,
            entries: xJ
          }),
          iJ = {
            key: JJ,
            id: nJ,
            kind: cJ,
            program: ZJ,
            vertex: this.device.createShaderModule({
              label: `${WJ}-vertex`,
              code: ZJ.vertex
            }),
            fragment: this.device.createShaderModule({
              label: `${WJ}-fragment`,
              code: ZJ.fragment
            }),
            materialLayout: FJ,
            pipelineLayout: this.device.createPipelineLayout({
              label: WJ,
              bindGroupLayouts: [this.sceneLayout, this.frameLayout, FJ, ...sJ ? [sJ.layout] : []]
            }),
            packGroup: null !== (eJ = null === sJ || void 0 === sJ ? void 0 : sJ.group) && void 0 !== eJ ? eJ : null,
            failed: !1
          };
        return this.programs.set(JJ, iJ), iJ
      }
      writeFrameUniforms() {
        const JJ = this.frameUniforms;
        wn(this.view, JJ), this.device.queue.writeBuffer(this.frameBuffer, 0, JJ)
      }
      materialInstance(JJ, ZJ) {
        let cJ = this.materials.get(JJ);
        if (!cJ) {
          const ZJ = new Map;
          this.materials.set(JJ, ZJ);
          const {
            resources: eJ,
            materials: sJ
          } = this;
          JJ.XM.addOnce((() => {
            for (const JJ of ZJ.values()) JJ.released = !0, eJ.destroyBuffer(JJ.buffer);
            sJ.delete(JJ)
          })), cJ = ZJ
        }
        let eJ = cJ.get(ZJ.key);
        return eJ || (eJ = this.newMaterialInstance(JJ, null, ZJ), cJ.set(ZJ.key, eJ)), eJ
      }
      modelInstance(JJ, ZJ) {
        const cJ = this.modelSlot(JJ);
        let eJ = cJ.instances.get(ZJ.key);
        return eJ || (eJ = this.newMaterialInstance(JJ, JJ, ZJ), cJ.instances.set(ZJ.key, eJ)), eJ
      }
      modelSlot(JJ) {
        var ZJ;
        let cJ = JJ.gpu[aJ.g.lite];
        return (null === (ZJ = cJ) || void 0 === ZJ ? void 0 : ZJ.epoch) !== this.resources.epoch && (cJ = new YW(this.resources, this.resources.epoch), JJ.gpu[aJ.g.lite] = cJ), cJ
      }
      newMaterialInstance(JJ, ZJ, cJ) {
        const eJ = cJ.program.material.floats,
          sJ = new Float32Array(eJ),
          nJ = new Map;
        return {
          owner: JJ,
          model: ZJ,
          program: cJ,
          data: sJ,
          uploaded: new Float32Array(eJ).fill(Number.NaN),
          buffer: this.device.createBuffer({
            label: `${JJ.name}-uniforms`,
            size: Math.max(16, 4 * eJ),
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          }),
          textures: nJ,
          ubo: new In(cJ.program.material.slots, sJ, nJ),
          bindGroup: null,
          bound: new Array(2 * cJ.program.textures.length).fill(null),
          frame: -1,
          bindable: !1,
          released: !1,
          heldVersion: -1
        }
      }
      pushEarthSky(JJ) {
        var ZJ;
        const cJ = this.earthSkyProgram ??= this.createProgram("earthSky", {
            vertex: ls + Ns,
            fragment: ls + ys,
            attributes: [],
            material: Ks,
            textures: []
          }, "earthSky"),
          eJ = this.earthSkyUniforms ??= this.newMaterialInstance(MW, null, cJ);
        this.earthSkyFrom !== JJ && (this.earthSkyFrom = JJ, eJ.data.fill(0)), Ts(eJ.ubo, JJ, this.view);
        const sJ = this.vertexInputs(cJ, MW, "earthSky", cJ, null);
        if (cJ.failed || !sJ || !this.bindMaterial(eJ, !1)) return;
        const nJ = null !== (ZJ = sJ.state) && void 0 !== ZJ ? ZJ : this.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"),
          WJ = this.makeDraw(cJ, sJ, nJ, eJ, 1);
        WJ.count = Ys.length;
        const PJ = os(JJ, this.view);
        WJ.slotOffset = this.writeMeshSlot(PJ, 1), this.lists.skyDraws.push(WJ)
      }
      uploadIfChanged(JJ) {
        const {
          data: ZJ,
          uploaded: cJ
        } = JJ;
        for (let eJ = 0; eJ < ZJ.length; eJ++)
          if (ZJ[eJ] !== cJ[eJ]) return cJ.set(ZJ), void this.device.queue.writeBuffer(JJ.buffer, 0, ZJ)
      }
      bindMaterial(JJ, ZJ) {
        return JJ.frame !== this.frame && (JJ.frame = this.frame, ZJ || this.uploadIfChanged(JJ), JJ.bindable = this.bindTextures(JJ)), JJ.bindable
      }
      bindTextures(JJ) {
        const {
          program: ZJ,
          bound: cJ
        } = JJ, eJ = ZJ.program.textures;
        let sJ = !JJ.bindGroup,
          nJ = !0;
        for (let WJ = 0; WJ < eJ.length; WJ++) {
          const ZJ = JJ.textures.get(eJ[WJ].name),
            PJ = ZJ ? this.resources.boundTexture(ZJ) : null;
          PJ ? cJ[2 * WJ] === PJ.view && cJ[2 * WJ + 1] === PJ.sampler || (cJ[2 * WJ] = PJ.view, cJ[2 * WJ + 1] = PJ.sampler, sJ = !0) : (ZJ || JJ.ubo.expected.has(eJ[WJ].name) || this.warnOnce(`texture:${JJ.owner.name}:${eJ[WJ].name}`, `${JJ.owner.name} has no ${eJ[WJ].name}`), nJ = !1)
        }
        if (!nJ) return sJ && (JJ.bindGroup = null), !1;
        if (sJ) {
          const sJ = [{
            binding: 0,
            resource: {
              buffer: JJ.buffer
            }
          }];
          for (let JJ = 0; JJ < eJ.length; JJ++) sJ.push({
            binding: eJ[JJ].binding,
            resource: cJ[2 * JJ]
          }), sJ.push({
            binding: eJ[JJ].samplerBinding,
            resource: cJ[2 * JJ + 1]
          });
          JJ.bindGroup = this.device.createBindGroup({
            label: `${JJ.owner.name}-material`,
            layout: ZJ.materialLayout,
            entries: sJ
          })
        }
        return !0
      }
      writeMeshSlot(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, JJ, ZJ, cJ), this.slotCount++ * is
      }
      uploadMeshSlots() {
        this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
      }
      vertexInputs(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = this.inputs.get(JJ);
        if (!nJ || nJ.program !== eJ || !an(ZJ, nJ, this.resources, sJ)) {
          var WJ;
          if (nJ = null !== (WJ = this.vertexLayouts.resolveInputs(ZJ, cJ, eJ, sJ)) && void 0 !== WJ ? WJ : void 0, !nJ) return null;
          this.inputs.set(JJ, nJ)
        }
        return this.withGpuBuffers(nJ)
      }
      meshInputs(JJ, ZJ, cJ) {
        const eJ = this.inputs.get(JJ);
        if (eJ && this.inputsStamped(eJ, JJ, cJ, ZJ)) return this.withGpuBuffers(eJ);
        const sJ = JJ.owner,
          nJ = hn(JJ),
          WJ = this.vertexInputs(JJ, sJ, sJ.name, ZJ, nJ);
        return WJ && (WJ.geometry = Sn(JJ), WJ.instanceLayout = this.drawDefines.instanceLayout(sJ, cJ)), WJ
      }
      inputsStamped(JJ, ZJ, cJ, eJ) {
        return function(JJ, ZJ, cJ, eJ) {
          return JJ.program === cJ && JJ.geometry === Sn(ZJ) && JJ.instanceLayout === eJ
        }(JJ, ZJ, eJ, this.drawDefines.instanceLayout(ZJ.owner, cJ))
      }
      withGpuBuffers(JJ) {
        return JW(JJ, this.resources, this.zeroBuffer) ? JJ : null
      }
      instanceBuffersFit(JJ, ZJ, cJ) {
        const eJ = cW(ZJ, cJ, this.resources, this.zeroBuffer);
        if (eJ) {
          const sJ = ZJ.ends[eJ.index] - ZJ.offsets[eJ.index] + ZJ.PJJ[eJ.index];
          return this.warnOnce(`overrun:${JJ}`, `${JJ} draws ${cJ} instances from a ${sJ}-byte buffer (${eJ.needed} needed)`), !1
        }
        return !0
      }
      createBinding(JJ, ZJ, cJ, eJ) {
        const sJ = `${ZJ._colorFormat}|${ZJ._depthStencilFormat}|${ZJ._depthCompare}|${ZJ._sampleCount}`,
          nJ = vZ(this.device, ZJ);
        if (JJ === this.skyLastRenderable) {
          let cJ = null;
          return {
            renderable: JJ,
            pipeline: nJ,
            draw: JJ => cJ ? this.drawSky(JJ, ZJ, sJ, cJ) : 0,
            update: JJ => {
              cJ = JJ
            }
          }
        }
        return {
          renderable: JJ,
          pipeline: nJ,
          draw: JJ => (eJ ? eJ.execute(JJ, ZJ, sJ) : 0) + this.drawList(JJ, ZJ, sJ, cJ)
        }
      }
      drawSky(JJ, ZJ, cJ, eJ) {
        const sJ = this.lists.skyDraws,
          nJ = sJ.length > 0;
        if (nJ) {
          var WJ;
          const cJ = (null !== (WJ = ZJ._depthCompare) && void 0 !== WJ ? WJ : bZ).startsWith("greater") ? 0 : 1;
          JJ.setViewport(0, 0, eJ.targetWidth, eJ.targetHeight, cJ, cJ)
        }
        const PJ = this.drawList(JJ, ZJ, cJ, sJ);
        return nJ && JJ.setViewport(0, 0, eJ.targetWidth, eJ.targetHeight, 0, 1), PJ
      }
      drawList(JJ, ZJ, cJ, eJ) {
        let sJ = 0;
        const nJ = this.binder;
        nJ.reset();
        for (const WJ of eJ) {
          const eJ = this.pipelineFor(WJ, ZJ, cJ);
          eJ && (nJ.bind(JJ, WJ, eJ, this.meshSlots.bindGroup, WJ.slotOffset), WJ.indexBuffer ? JJ.drawIndexed(WJ.count, WJ.instances, WJ.first, 0, 0) : JJ.draw(WJ.count, WJ.instances, WJ.first, 0), sJ++)
        }
        return sJ
      }
      pipelineFor(JJ, ZJ, cJ) {
        var eJ, sJ;
        if (JJ.program.failed) return null;
        const nJ = JJ.inputs;
        if (nJ.pipeline && nJ.pipelineTarget === cJ) return nJ.pipeline;
        const WJ = `${JJ.pipelineKey}|${cJ}`,
          PJ = this.pipelines.get(WJ);
        if (void 0 !== PJ) return PJ && (nJ.pipeline = PJ, nJ.pipelineTarget = cJ), PJ || null;
        this.pipelines.set(WJ, null);
        const {
          program: xJ,
          layout: FJ,
          state: iJ
        } = JJ, hJ = {
          label: `standard-${xJ.id}`,
          layout: xJ.pipelineLayout,
          vertex: {
            module: xJ.vertex,
            entryPoint: "main",
            buffers: FJ.buffers
          },
          fragment: qZ({
            module: xJ.fragment,
            entryPoint: "main"
          }, ZJ, iJ.blend, iJ.colourWrite),
          depthStencil: ZJ._depthStencilFormat ? {
            format: ZJ._depthStencilFormat,
            depthCompare: null !== (eJ = null !== (sJ = iJ.depthCompare) && void 0 !== sJ ? sJ : ZJ._depthCompare) && void 0 !== eJ ? eJ : bZ,
            depthWriteEnabled: iJ.depthWrite,
            depthBias: iJ.depthBias,
            depthBiasSlopeScale: iJ.depthBiasSlopeScale
          } : void 0,
          multisample: {
            count: ZJ._sampleCount
          },
          primitive: {
            topology: iJ.topology,
            frontFace: iJ.frontFace,
            cullMode: iJ.cullMode
          }
        };
        return this.compiling++, this.device.createRenderPipelineAsync(hJ).then((JJ => {
          this.compiling--, this.pipelines.set(WJ, JJ)
        }), (JJ => {
          this.compiling--, this.reportFailure(xJ, WJ, JJ)
        })), null
      }
      forEachSunShadowCaster(JJ) {
        const ZJ = this.caster,
          cJ = (cJ, eJ, sJ) => {
            const nJ = cJ.unit && function(JJ) {
              const ZJ = JJ.material.model;
              return null !== ZJ && (ZJ.lifeform || ZJ.item) && ZJ.castsSunShadow && "triangle-list" === JJ.state.topology
            }(cJ) ? hn(cJ.unit) : null;
            if (!nJ) return;
            const WJ = cJ.unit.owner;
            switch (ZJ.geometry = nJ, ZJ.skip = WJ.noSunShadowVertices, ZJ.indexed = null !== cJ.indexBuffer, ZJ.first = cJ.first, ZJ.count = cJ.count, ZJ.Uh = eJ, ZJ.worldAt = sJ, ZJ.instances = null, ZJ.instanceCount = 1, ZJ.thin = !1, Wn(WJ)) {
              case "thin": {
                const JJ = WJ._thinInstanceDataStorage.matrixData;
                if (!JJ) return;
                ZJ.instances = JJ, ZJ.instanceCount = Math.min(cJ.instances, JJ.length / 16), ZJ.thin = !0;
                break
              }
              case "instanced": {
                const JJ = this.resources.batchUploads.get(WJ);
                if (!JJ || JJ.frame !== this.frame || !this.writeBatchCasters(JJ)) return;
                break
              }
            }
            JJ(ZJ)
          };
        for (const eJ of this.lists.opaqueDraws) cJ(eJ, this.meshSlots.data, eJ.slotOffset / 4);
        this.thinBundle.forEachDrawn(cJ)
      }
      writeBatchCasters(JJ) {
        const {
          caster: ZJ
        } = this, cJ = JJ.packedMatrices, eJ = JJ.count;
        ZJ.instances = cJ, ZJ.instanceCount = eJ;
        let sJ = -1;
        for (let nJ = 0; nJ < eJ; nJ++) {
          const ZJ = KW(JJ.packedRowMesh(nJ));
          ZJ && sJ < 0 ? (this.casterWorlds.length < 16 * eJ && (this.casterWorlds = new Float32Array(cJ.length)), this.casterWorlds.set(cJ.subarray(0, 16 * nJ)), sJ = nJ) : !ZJ && sJ >= 0 && (this.casterWorlds.set(cJ.subarray(16 * nJ, 16 * nJ + 16), 16 * sJ), sJ++)
        }
        return sJ >= 0 && (ZJ.instances = this.casterWorlds, ZJ.instanceCount = sJ), ZJ.instanceCount > 0
      }
      async reportFailure(JJ, ZJ, cJ) {
        const eJ = [];
        let sJ = !0;
        for (const [nJ, WJ] of [
            ["vertex", JJ.vertex],
            ["fragment", JJ.fragment]
          ]) {
          const JJ = await WJ.getCompilationInfo();
          for (const ZJ of JJ.messages) sJ &&= "error" !== ZJ.type, eJ.push(`${nJ}:${ZJ.lineNum}:${ZJ.linePos} ${ZJ.type}: ${ZJ.message}`)
        }
        if (sJ && !JJ.packGroup) return this.pipelines.set(ZJ, !1), console.error(`Lite: pipeline ${ZJ} failed`, cJ), void iZ(this.device, "mesh", JJ.kind, cJ);
        JJ.failed || (JJ.failed = !0, console.error(`Lite: program ${JJ.id} failed`, cJ, eJ.join("\n"), {
          program: JJ.program,
          key: JJ.key
        }), iZ(this.device, "mesh", JJ.kind, cJ, sJ ? null : eJ[0]))
      }
    }

    function KW(JJ) {
      var ZJ, cJ;
      const eJ = null === (ZJ = JJ.mY) || void 0 === ZJ || null === (cJ = ZJ.aShaderPackItem) || void 0 === cJ ? void 0 : cJ.x;
      return void 0 !== eJ && 0 !== (eJ & QZ.i)
    }
    var lW = cJ(54267),
      NW = cJ(54275),
      yW = cJ(54284),
      DW = cJ(54230);
    const BW = [0, 3, 1, 4, 2, 5];

    function rW(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = cJ[0].width;
      try {
        return sJ ? function(JJ, ZJ, cJ) {
          const eJ = (0, DW.d)(JJ, cJ, cJ, 6);
          for (let sJ = 0; sJ < 6; sJ++)(0, DW.h)(JJ, eJ, sJ, ZJ[BW[sJ]], {
            invertY: !1
          });
          return eJ.texture
        }(JJ, cJ, nJ) : function(JJ, ZJ, cJ, eJ) {
          const sJ = JJ.createTexture({
            label: "sink-cube",
            size: {
              width: cJ,
              height: cJ,
              depthOrArrayLayers: 6
            },
            format: eJ,
            usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
          });
          for (let nJ = 0; nJ < 6; nJ++) JJ.queue.copyExternalImageToTexture({
            source: ZJ[BW[nJ]]
          }, {
            texture: sJ,
            origin: {
              x: 0,
              y: 0,
              z: nJ
            }
          }, {
            width: cJ,
            height: cJ
          });
          return sJ
        }(ZJ, cJ, nJ, 1 === eJ ? "r8unorm" : "rgba8unorm")
      } finally {
        mW(cJ)
      }
    }

    function mW(JJ) {
      for (const ZJ of null !== JJ && void 0 !== JJ ? JJ : []) null === ZJ || void 0 === ZJ || ZJ.close()
    }
    async function fW(JJ) {
      const ZJ = [],
        cJ = [];
      if (await Promise.all(JJ.map(((JJ, eJ) => (ZJ[eJ] = null, JJ.then((JJ => {
          ZJ[eJ] = JJ
        }), (JJ => {
          cJ.push(JJ)
        })))))), cJ.length > 0) throw mW(ZJ), cJ[0];
      return ZJ
    }
    class XW {
      constructor(JJ) {
        this.tS = JJ, this.starts = [], this.lengths = [], this.used = 0, JJ > 0 && (this.starts.push(0), this.lengths.push(JJ))
      }
      allocate(JJ) {
        const {
          starts: ZJ,
          lengths: cJ
        } = this;
        for (let eJ = 0; eJ < ZJ.length; eJ++) {
          if (cJ[eJ] < JJ) continue;
          const sJ = ZJ[eJ];
          return cJ[eJ] === JJ ? (ZJ.splice(eJ, 1), cJ.splice(eJ, 1)) : (ZJ[eJ] += JJ, cJ[eJ] -= JJ), this.used += JJ, sJ
        }
        return -1
      }
      free(JJ, ZJ) {
        this.used -= ZJ;
        const cJ = Math.min(JJ + ZJ, this.tS);
        cJ > JJ && this.release(JJ, cJ - JJ)
      }
      grow(JJ) {
        const ZJ = this.tS;
        this.tS = JJ, this.release(ZJ, JJ - ZJ)
      }
      truncate(JJ) {
        const {
          starts: ZJ,
          lengths: cJ
        } = this;
        for (let eJ = ZJ.length - 1; eJ >= 0 && ZJ[eJ] + cJ[eJ] > JJ; eJ--) ZJ[eJ] >= JJ ? (ZJ.splice(eJ, 1), cJ.splice(eJ, 1)) : cJ[eJ] = JJ - ZJ[eJ];
        this.tS = JJ
      }
      release(JJ, ZJ) {
        const {
          starts: cJ,
          lengths: eJ
        } = this;
        let sJ = 0,
          nJ = cJ.length;
        for (; sJ < nJ;) {
          const ZJ = sJ + nJ >> 1;
          cJ[ZJ] < JJ ? sJ = ZJ + 1 : nJ = ZJ
        }
        const WJ = sJ,
          PJ = WJ > 0 && cJ[WJ - 1] + eJ[WJ - 1] === JJ,
          xJ = WJ < cJ.length && JJ + ZJ === cJ[WJ];
        PJ && xJ ? (eJ[WJ - 1] += ZJ + eJ[WJ], cJ.splice(WJ, 1), eJ.splice(WJ, 1)) : PJ ? eJ[WJ - 1] += ZJ : xJ ? (cJ[WJ] = JJ, eJ[WJ] += ZJ) : (cJ.splice(WJ, 0, JJ), eJ.splice(WJ, 0, ZJ))
      }
    }
    const UW = 256;
    class TW {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
        this.device = JJ, this.onReplaced = ZJ, this.mergeGap = cJ, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.Mg = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
        const sJ = Math.max(UW, Math.ceil(eJ / UW) * UW);
        this.bytes = new Uint8Array(sJ), this.words = new Uint32Array(this.bytes.buffer), this.Mg = new XW(sJ / UW)
      }
      get buffer() {
        return this.gpu ??= this.createGpu(this.bytes.byteLength)
      }
      static slotBytes(JJ) {
        return Math.max(1, Math.ceil(JJ / UW)) * UW
      }
      allocate(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JJ;
        const eJ = TW.slotBytes(JJ),
          sJ = eJ / UW;
        let nJ = this.Mg.allocate(sJ);
        nJ < 0 && (this.grow(this.Mg.tS + sJ), nJ = this.Mg.allocate(sJ));
        const WJ = nJ * UW;
        return this.growTo(WJ + Math.max(cJ, eJ)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, WJ, WJ + eJ), ZJ && this.bytes.set(new Uint8Array(ZJ.buffer, ZJ.byteOffset, Math.min(ZJ.byteLength, eJ)), WJ), this.markDirty(WJ, WJ + eJ), WJ
      }
      growTo(JJ) {
        const ZJ = Math.ceil(JJ / UW);
        ZJ > this.Mg.tS && this.grow(ZJ)
      }
      free(JJ, ZJ) {
        this.freed.push(JJ, ZJ)
      }
      write(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (eJ <= 0) return;
        eJ <= 1024 && 0 === (3 & (JJ | cJ | eJ)) ? this.copyWords(JJ >> 2, ZJ.buffer, cJ >> 2, eJ >> 2) : this.bytes.set(new Uint8Array(ZJ.buffer, cJ, eJ), JJ);
        let nJ = JJ + eJ;
        if (sJ) {
          const ZJ = JJ + 4 * Math.ceil(eJ / 4);
          this.bytes.fill(0, nJ, ZJ), nJ = ZJ
        }
        this.markDirty(JJ, nJ)
      }
      copyWords(JJ, ZJ, cJ, eJ) {
        let sJ = this.sourceWords.get(ZJ);
        sJ || (sJ = new Uint32Array(ZJ, 0, ZJ.byteLength >> 2), this.sourceWords.set(ZJ, sJ));
        const nJ = this.words;
        for (let WJ = 0; WJ < eJ; WJ++) nJ[JJ + WJ] = sJ[cJ + WJ]
      }
      move(JJ, ZJ, cJ) {
        this.bytes.copyWithin(ZJ, JJ, JJ + cJ), this.markDirty(ZJ, ZJ + cJ)
      }
      flush() {
        for (const ZJ of this.retired) this.onReplaced(ZJ), ZJ.destroy();
        this.retired.length = 0;
        const JJ = this.dirtyStarts.length;
        if (JJ > 0) {
          const {
            dirtyStarts: ZJ,
            dirtyEnds: cJ,
            order: eJ
          } = this;
          eJ.length = JJ;
          for (let PJ = 0; PJ < JJ; PJ++) eJ[PJ] = PJ;
          JJ > 1 && eJ.sort(((JJ, cJ) => ZJ[JJ] - ZJ[cJ]));
          const sJ = this.mergeGap;
          let nJ = ZJ[eJ[0]],
            WJ = cJ[eJ[0]];
          for (let PJ = 1; PJ < JJ; PJ++) {
            const JJ = eJ[PJ];
            ZJ[JJ] - WJ <= sJ ? WJ = Math.max(WJ, cJ[JJ]) : (this.send(nJ, WJ), nJ = ZJ[JJ], WJ = cJ[JJ])
          }
          this.send(nJ, WJ), ZJ.length = 0, cJ.length = 0
        }
        this.holding = !1
      }
      Kh() {
        this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
        const JJ = this.freed;
        for (let ZJ = 0; ZJ < JJ.length; ZJ += 2) this.Mg.free(JJ[ZJ] / UW, JJ[ZJ + 1] / UW);
        JJ.length = 0
      }
      send(JJ, ZJ) {
        this.device.queue.writeBuffer(this.gpu, JJ, this.bytes.buffer, JJ, ZJ - JJ);
        for (const cJ of this.replaced) {
          const eJ = Math.min(ZJ, cJ.size);
          eJ > JJ && this.device.queue.writeBuffer(cJ, JJ, this.bytes.buffer, JJ, eJ - JJ)
        }
      }
      markDirty(JJ, ZJ) {
        JJ &= -4, ZJ = ZJ + 3 & -4, this.holding ? (this.dirtyStarts.push(JJ), this.dirtyEnds.push(ZJ)) : this.send(JJ, ZJ)
      }
      grow(JJ) {
        const ZJ = this.Mg.tS,
          cJ = Math.max(2 * ZJ, JJ),
          eJ = new Uint8Array(cJ * UW);
        eJ.set(this.bytes);
        const sJ = this.gpu;
        this.gpu = this.createGpu(eJ.byteLength), this.bytes = eJ, this.words = new Uint32Array(eJ.buffer), this.Mg.grow(cJ), sJ && (this.replaced.push(sJ), this.onReplaced(sJ)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, ZJ * UW)
      }
      createGpu(JJ) {
        return this.device.createBuffer({
          label: "sink-dynamic-arena",
          size: JJ,
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
        })
      }
    }

    function oW(JJ) {
      return Array.isArray(JJ) ? new Float32Array(JJ) : JJ
    }

    function JP(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = rJ(sJ),
        WJ = Math.min(sJ, eJ.byteLength);
      if (nJ === WJ && eJ.byteOffset % 4 === 0) return void JJ.queue.writeBuffer(ZJ, cJ, eJ.buffer, eJ.byteOffset, nJ);
      const PJ = new Uint8Array(nJ);
      PJ.set(new Uint8Array(eJ.buffer, eJ.byteOffset, WJ)), JJ.queue.writeBuffer(ZJ, cJ, PJ)
    }

    function ZP(JJ, ZJ, cJ) {
      const eJ = "linear",
        sJ = "nearest";
      let nJ = sJ,
        WJ = sJ,
        PJ = "nearest",
        xJ = !ZJ;
      switch (JJ) {
        case 11:
          nJ = eJ, WJ = eJ;
          break;
        case 3:
          nJ = eJ, WJ = eJ, PJ = ZJ ? "linear" : "nearest";
          break;
        case 8:
          PJ = ZJ ? "linear" : "nearest";
          break;
        case 4:
          break;
        case 5:
          WJ = eJ;
          break;
        case 6:
          WJ = eJ, PJ = ZJ ? "linear" : "nearest";
          break;
        case 7:
          WJ = eJ, xJ = !0;
          break;
        case 9:
          nJ = eJ;
          break;
        case 10:
          nJ = eJ, PJ = ZJ ? "linear" : "nearest";
          break;
        case 2:
          nJ = eJ, WJ = eJ, cJ > 1 ? (PJ = "linear", xJ = !1) : xJ = !0;
          break;
        case 12:
          nJ = eJ, xJ = !0;
          break;
        default:
          xJ = !0
      }
      return cJ > 1 && !xJ ? {
        magFilter: eJ,
        minFilter: eJ,
        mipmapFilter: "linear",
        maxAnisotropy: cJ
      } : {
        magFilter: nJ,
        minFilter: WJ,
        mipmapFilter: PJ,
        ...xJ ? {
          lodMinClamp: 0,
          lodMaxClamp: 0
        } : {}
      }
    }

    function cP(JJ) {
      return 0 === JJ ? "clamp-to-edge" : 2 === JJ ? "mirror-repeat" : "repeat"
    }
    class eP {
      constructor(JJ, ZJ) {
        let {
          vertexArena: cJ = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.engine = JJ, this.device = ZJ, this.buffers = new WeakMap, this.Y_ = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.atlasBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = cJ ? this.createArena() : null
      }
      createArena() {
        return new TW(this.device, (JJ => {
          var ZJ;
          null === (ZJ = this.onDestroy) || void 0 === ZJ || ZJ.call(this, JJ), this.gpuBuffersVersion++
        }))
      }
      rebind(JJ, ZJ) {
        this.engine = JJ, this.device = ZJ, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.atlasBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
        for (const cJ of this.liveUploads) cJ.rebind();
        for (const cJ of this.rebindWaiters.splice(0)) cJ()
      }
      flushUploads() {
        var JJ;
        null === (JJ = this.arena) || void 0 === JJ || JJ.flush()
      }
      endUploadFrame() {
        var JJ;
        null === (JJ = this.arena) || void 0 === JJ || JJ.Kh()
      }
      vertexBufferCreated(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cJ ? "sink-dynamic-vertices" : "sink-vertices";
        this.bufferDeleted(JJ);
        const sJ = oW(ZJ);
        JJ.tS = sJ.byteLength, this.buffers.set(JJ, {
          gpu: null,
          slot: -1,
          slotBytes: 0,
          size: 0,
          arena: cJ && null !== this.arena,
          pending: sJ,
          ownsPending: !1,
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
          label: eJ
        })
      }
      vertexBufferUpdated(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        const sJ = this.buffers.get(JJ);
        if (!sJ) return;
        const nJ = oW(ZJ),
          WJ = void 0 === eJ ? nJ.byteLength : Math.min(eJ, nJ.byteLength);
        this.update(sJ, nJ, cJ, WJ)
      }
      vertexBufferFloatsUpdated(JJ, ZJ, cJ, eJ) {
        const sJ = this.buffers.get(JJ);
        if (!sJ) return;
        const nJ = cJ * Float32Array.BYTES_PER_ELEMENT,
          WJ = (eJ - cJ) * Float32Array.BYTES_PER_ELEMENT;
        sJ.slot >= 0 && WJ > 0 && nJ + WJ <= sJ.size ? this.writeSlot(sJ, nJ, ZJ, ZJ.byteOffset + nJ, WJ, !1) : sJ.gpu && WJ > 0 && nJ + WJ <= sJ.gpu.size ? this.device.queue.writeBuffer(sJ.gpu, nJ, ZJ.buffer, ZJ.byteOffset + nJ, WJ) : this.update(sJ, ZJ.subarray(cJ, eJ), nJ, WJ)
      }
      indexBufferCreated(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
        this.bufferDeleted(JJ);
        const eJ = function(JJ) {
          if (JJ instanceof Uint16Array || JJ instanceof Uint32Array) return JJ;
          for (let ZJ = 0; ZJ < JJ.length; ZJ++)
            if (JJ[ZJ] >= 65535) return new Uint32Array(JJ);
          return new Uint16Array(JJ)
        }(ZJ);
        JJ.is32Bits = 4 === eJ.BYTES_PER_ELEMENT, JJ.tS = eJ.byteLength, this.buffers.set(JJ, {
          gpu: null,
          slot: -1,
          slotBytes: 0,
          size: 0,
          arena: !1,
          pending: eJ,
          ownsPending: eJ !== ZJ,
          usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
          label: cJ
        })
      }
      bufferDeleted(JJ) {
        const ZJ = this.buffers.get(JJ);
        null !== ZJ && void 0 !== ZJ && ZJ.gpu ? (this.destroyBuffer(ZJ.gpu), this.gpuBuffersVersion++) : ZJ && ZJ.slot >= 0 && (this.arena.free(ZJ.slot, ZJ.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(JJ)
      }
      update(JJ, ZJ, cJ, eJ) {
        if (JJ.slot >= 0) this.updateSlot(JJ, ZJ, cJ, eJ);
        else if (JJ.gpu) {
          if (cJ + rJ(eJ) > JJ.gpu.size) {
            const ZJ = this.device.createBuffer({
                label: JJ.label,
                size: rJ(Math.max(2 * JJ.gpu.size, cJ + eJ)),
                usage: JJ.usage | GPUBufferUsage.COPY_SRC
              }),
              sJ = this.device.createCommandEncoder();
            sJ.copyBufferToBuffer(JJ.gpu, 0, ZJ, 0, JJ.gpu.size), this.device.queue.submit([sJ.finish()]), this.destroyBuffer(JJ.gpu), this.gpuBuffersVersion++, JJ.gpu = ZJ
          }
          JP(this.device, JJ.gpu, cJ, ZJ, eJ)
        } else {
          const nJ = new Uint8Array(ZJ.buffer, ZJ.byteOffset, eJ),
            WJ = JJ.pending;
          if (WJ && JJ.ownsPending && cJ + eJ <= WJ.byteLength) new Uint8Array(WJ.buffer, WJ.byteOffset, WJ.byteLength).set(nJ, cJ);
          else if (WJ && 0 === cJ && eJ === WJ.byteLength && ZJ.byteLength === eJ) JJ.pending = ZJ, JJ.ownsPending = !1;
          else {
            var sJ;
            const ZJ = new Uint8Array(Math.max(null !== (sJ = null === WJ || void 0 === WJ ? void 0 : WJ.byteLength) && void 0 !== sJ ? sJ : 0, cJ + eJ));
            WJ && ZJ.set(new Uint8Array(WJ.buffer, WJ.byteOffset, WJ.byteLength)), ZJ.set(nJ, cJ), JJ.pending = ZJ, JJ.ownsPending = !0
          }
        }
      }
      updateSlot(JJ, ZJ, cJ, eJ) {
        const sJ = this.arena;
        cJ + rJ(eJ) > JJ.size && (JJ.size = rJ(Math.max(2 * JJ.size, cJ + eJ)), sJ.growTo(JJ.slot + JJ.size), this.gpuBuffersVersion++), 0 === eJ ? this.writeSlot(JJ, cJ, nP, 0, 4, !1) : this.writeSlot(JJ, cJ, ZJ, ZJ.byteOffset, eJ, !0)
      }
      writeSlot(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = ZJ + (nJ ? rJ(sJ) : sJ);
        WJ > JJ.slotBytes && this.moveSlot(JJ, WJ), this.arena.write(JJ.slot + ZJ, cJ, eJ, sJ, nJ)
      }
      moveSlot(JJ, ZJ) {
        const cJ = this.arena,
          eJ = TW.slotBytes(Math.max(ZJ, Math.min(2 * JJ.slotBytes, JJ.size))),
          sJ = cJ.allocate(eJ, null, JJ.size);
        cJ.move(JJ.slot, sJ, JJ.slotBytes), cJ.free(JJ.slot, JJ.slotBytes), JJ.slot = sJ, JJ.slotBytes = eJ, this.gpuBuffersVersion++
      }
      cover(JJ, ZJ) {
        const cJ = this.buffers.get(JJ);
        if (!cJ || cJ.slot < 0) return !1;
        const eJ = Math.min(ZJ, cJ.size);
        return !(eJ <= cJ.slotBytes) && (this.moveSlot(cJ, eJ), !0)
      }
      destroyBuffer(JJ) {
        var ZJ;
        null === (ZJ = this.onDestroy) || void 0 === ZJ || ZJ.call(this, JJ), JJ.destroy()
      }
      gpuBuffer(JJ) {
        const ZJ = this.buffers.get(JJ);
        if (!ZJ) return null;
        if (ZJ.slot >= 0) return this.arena.buffer;
        if (ZJ.arena && ZJ.pending) {
          const JJ = ZJ.pending,
            cJ = this.arena;
          return ZJ.size = rJ(JJ.byteLength), ZJ.slotBytes = TW.slotBytes(function(JJ) {
            const ZJ = new Uint8Array(JJ.buffer, JJ.byteOffset, JJ.byteLength);
            let cJ = ZJ.length;
            if (JJ.byteOffset % 4 === 0) {
              for (; cJ % 4 !== 0 && 0 === ZJ[cJ - 1];) cJ--;
              if (cJ % 4 === 0) {
                const ZJ = new Uint32Array(JJ.buffer, JJ.byteOffset, cJ / 4);
                let eJ = ZJ.length;
                for (; eJ > 0 && 0 === ZJ[eJ - 1];) eJ--;
                cJ = 4 * eJ
              }
            }
            for (; cJ > 0 && 0 === ZJ[cJ - 1];) cJ--;
            return cJ
          }(JJ)), ZJ.slot = cJ.allocate(ZJ.slotBytes, JJ, ZJ.size), ZJ.pending = null, cJ.buffer
        }
        if (!ZJ.gpu && ZJ.pending) {
          const JJ = ZJ.pending;
          ZJ.gpu = this.device.createBuffer({
            label: ZJ.label,
            size: rJ(JJ.byteLength),
            usage: ZJ.usage
          }), JP(this.device, ZJ.gpu, 0, JJ, JJ.byteLength), ZJ.pending = null
        }
        return ZJ.gpu
      }
      gpuOffset(JJ) {
        var ZJ, cJ;
        const eJ = null !== (ZJ = null === (cJ = this.buffers.get(JJ)) || void 0 === cJ ? void 0 : cJ.slot) && void 0 !== ZJ ? ZJ : -1;
        return eJ < 0 ? 0 : eJ
      }
      gpuEnd(JJ) {
        var ZJ, cJ;
        const eJ = this.buffers.get(JJ);
        return eJ ? eJ.slot >= 0 ? eJ.slot + eJ.size : null !== (ZJ = null === (cJ = eJ.gpu) || void 0 === cJ ? void 0 : cJ.size) && void 0 !== ZJ ? ZJ : 0 : 0
      }
      vertexInput(JJ, ZJ, cJ) {
        var eJ, sJ, nJ, WJ;
        return null !== (eJ = null !== (sJ = cJ && this.modelInput(cJ, ZJ)) && void 0 !== sJ ? sJ : null === (nJ = null !== (WJ = this.Y_.get(JJ)) && void 0 !== WJ ? WJ : this.batchUploads.get(JJ)) || void 0 === nJ ? void 0 : nJ.inputs[ZJ]) && void 0 !== eJ ? eJ : null
      }
      modelInput(JJ, ZJ) {
        const cJ = this.geometrySlot(JJ);
        let eJ = cJ.inputs.get(ZJ);
        if (void 0 === eJ) {
          const sJ = JJ.vertexAttributes.find((JJ => JJ.kind === ZJ));
          eJ = sJ ? new CZ(this.modelKey(cJ, sJ.data, !1), sJ.offset, sJ.stride, sJ.components, !1, sJ.glType, sJ.isNormalized) : null, cJ.inputs.set(ZJ, eJ)
        }
        return eJ
      }
      modelIndex(JJ) {
        return JJ.indexData && this.modelKey(this.geometrySlot(JJ), JJ.indexData, !0)
      }
      geometrySlot(JJ) {
        var ZJ;
        let cJ = JJ.gpu[aJ.g.lite];
        if ((null === (ZJ = cJ) || void 0 === ZJ ? void 0 : ZJ.epoch) !== this.epoch) {
          const ZJ = new Map,
            eJ = () => {
              for (const JJ of ZJ.values()) this.bufferDeleted(JJ)
            },
            sJ = JJ => {
              const cJ = ZJ.get(JJ);
              cJ && this.vertexBufferUpdated(cJ, JJ)
            };
          cJ = {
            keys: ZJ,
            inputs: new Map,
            release: eJ,
            updated: sJ,
            epoch: this.epoch
          }, JJ.gpu[aJ.g.lite] = cJ
        }
        return cJ
      }
      modelKey(JJ, ZJ, cJ) {
        let eJ = JJ.keys.get(ZJ);
        if (!eJ) {
          if (cJ) {
            const JJ = {
              tS: 0,
              is32Bits: !1
            };
            this.indexBufferCreated(JJ, ZJ, "model-indices"), eJ = JJ
          } else eJ = {
            tS: 0
          }, this.vertexBufferCreated(eJ, ZJ, !1, "model-vertices");
          JJ.keys.set(ZJ, eJ)
        }
        return eJ
      }
      indexFormat(JJ) {
        return JJ.is32Bits ? "uint32" : "uint16"
      }
      get texturesLoading() {
        return this.pending
      }
      releaseSlot(JJ, ZJ) {
        --JJ.refs > 0 || (this.releaseTexture(JJ), mW(JJ.images), null !== ZJ && this.textures.delete(ZJ))
      }
      load(JJ, ZJ) {
        const {
          epoch: cJ
        } = this, eJ = ZJ.decoded = async function(JJ) {
          if ("cube" === JJ.kind) return async function(JJ) {
            if (6 !== JJ.length) throw new Error(`${JJ.length} files where six faces were expected`);
            const ZJ = await fW(JJ.map((JJ => oJ(JJ)))),
              cJ = ZJ[0].width;
            return fW(ZJ.map((async JJ => {
              if (JJ.width === cJ && JJ.height === cJ) return JJ;
              try {
                return await createImageBitmap(JJ, {
                  ...UJ,
                  resizeWidth: cJ,
                  resizeHeight: cJ
                })
              } finally {
                JJ.close()
              }
            })))
          }(JJ.files);
          if ("data" === JJ.kind && JJ.data) return [await createImageBitmap(new Blob([JJ.data]), UJ)];
          return [await oJ(sP(JJ))]
        }(JJ.source).then((JJ => {
          0 === ZJ.refs || cJ !== this.epoch ? mW(JJ) : ZJ.images = JJ
        }));
        this.track(ZJ, sP(JJ.source), eJ, (() => {
          ZJ.wanted && !ZJ.failed && ZJ.refs > 0 && this.upload(JJ, ZJ)
        }))
      }
      canvasUpdated(JJ, ZJ, cJ) {
        const {
          state: eJ
        } = this.textureSlot(JJ);
        eJ.dynamicSource = {
          invertY: ZJ,
          premultiplied: cJ
        }, eJ.dynamic && this.pushDynamic(JJ.source, eJ)
      }
      async atlasArrays(JJ) {
        const {
          device: ZJ,
          epoch: cJ
        } = this;
        let eJ;
        try {
          eJ = await ZZ(ZJ, JJ)
        } catch (nJ) {
          if (cJ === this.epoch) {
            if (!FZ(ZJ)) throw nJ;
            await new Promise((JJ => {
              this.rebindWaiters.push(JJ)
            }))
          }
          return this.atlasArrays(JJ)
        }
        if (eJ.forEach(((ZJ, cJ) => {
            this.atlasSources.has(ZJ) || this.atlasSources.set(ZJ, {
              sources: JJ,
              index: cJ,
              stride: eJ[0].layers
            })
          })), cJ !== this.epoch) return eJ;
        const sJ = (0, lW.c)(this.engine, {
          magFilter: "nearest",
          minFilter: "nearest",
          mipmapFilter: "linear",
          addressModeU: "repeat",
          addressModeV: "repeat"
        });
        for (const WJ of eJ) this.atlasBindings.has(WJ) || this.atlasBindings.set(WJ, {
          view: WJ.texture.createView({
            dimension: "2d-array"
          }),
          sampler: sJ
        });
        return eJ
      }
      boundTexture(JJ) {
        const ZJ = this.atlasBindings.get(JJ);
        if (ZJ) return ZJ;
        const cJ = this.atlasSources.get(JJ);
        if (cJ) return this.rebuildAtlas(JJ, cJ), null;
        const eJ = JJ;
        if (eJ.released) return null;
        const sJ = this.textureSlot(eJ, !0),
          {
            state: nJ
          } = sJ;
        if (!nJ.view && (nJ.wanted = !0, nJ.loading || nJ.failed || this.upload(eJ, nJ), !nJ.view)) return null;
        const WJ = this.chosenSampler(eJ, sJ),
          PJ = sJ.bound;
        return PJ && PJ.view === nJ.view && PJ.sampler === WJ ? PJ : (sJ.bound = {
          view: nJ.view,
          sampler: WJ
        }, sJ.bound)
      }
      rebuildAtlas(JJ, ZJ) {
        let {
          sources: cJ,
          index: eJ,
          stride: sJ
        } = ZJ;
        if (this.atlasRebuilds.has(JJ)) return;
        this.atlasRebuilds.add(JJ);
        const {
          epoch: nJ
        } = this;
        this.atlasArrays(cJ).then((ZJ => {
          ZJ[0].layers === sJ && ZJ[eJ] ? nJ === this.epoch && this.atlasBindings.set(JJ, this.atlasBindings.get(ZJ[eJ])) : console.error(`Lite: the new device splits the atlas ${TJ(cJ.urls[0])} into other arrays than its materials read`)
        }), (JJ => {
          console.error(`Lite: could not build the atlas ${TJ(cJ.urls[0])} again on a new device`, JJ)
        }))
      }
      textureLoaded(JJ) {
        var ZJ, cJ;
        return null !== (ZJ = null === (cJ = this.heldSlot(JJ)) || void 0 === cJ ? void 0 : cJ.state.decoded) && void 0 !== ZJ ? ZJ : null
      }
      textureFailed(JJ) {
        var ZJ;
        return !0 === (null === (ZJ = this.heldSlot(JJ)) || void 0 === ZJ ? void 0 : ZJ.state.failed)
      }
      heldSlot(JJ) {
        const ZJ = JJ.gpu[aJ.g.lite];
        return (null === ZJ || void 0 === ZJ ? void 0 : ZJ.epoch) === this.epoch ? ZJ : void 0
      }
      chosenSampler(JJ, ZJ) {
        const {
          samplingMode: cJ,
          wrapU: eJ,
          wrapV: sJ
        } = JJ.sampler, nJ = ZJ.state.hasMips, WJ = function(JJ, ZJ) {
          const {
            bilinear: cJ,
            trilinear: eJ
          } = aJ.k;
          return !ZJ && JJ !== cJ || 11 !== JJ && JJ !== eJ && JJ !== cJ ? 1 : 4
        }(cJ, nJ), PJ = ZJ.sampler;
        if (PJ && PJ.samplingMode === cJ && PJ.hasMips === nJ && PJ.anisotropy === WJ && PJ.wrapU === eJ && PJ.wrapV === sJ) return PJ.sampler;
        const xJ = this.samplerFor(cJ, nJ, WJ, eJ, sJ);
        return ZJ.sampler = {
          samplingMode: cJ,
          hasMips: nJ,
          anisotropy: WJ,
          wrapU: eJ,
          wrapV: sJ,
          sampler: xJ
        }, xJ
      }
      releaseTexture(JJ) {
        var ZJ, cJ;
        JJ.view && (null === (cJ = this.onDestroy) || void 0 === cJ || cJ.call(this, JJ.view));
        null === (ZJ = JJ.destroy) || void 0 === ZJ || ZJ.call(JJ)
      }
      textureSlot(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const cJ = JJ.gpu[aJ.g.lite];
        if ((null === cJ || void 0 === cJ ? void 0 : cJ.epoch) === this.epoch) return cJ;
        const eJ = function(JJ) {
          let {
            source: ZJ,
            sampler: cJ
          } = JJ;
          return "canvas" === ZJ.kind ? null : `${ZJ.kind}|${sP(ZJ)}|${cJ.noMipmap}|${cJ.samplingMode}|${cJ.invertY}`
        }(JJ);
        let sJ = null === eJ ? void 0 : this.textures.get(eJ);
        var nJ;
        sJ || (sJ = {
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
          dynamicSource: null !== (nJ = null === cJ || void 0 === cJ ? void 0 : cJ.state.dynamicSource) && void 0 !== nJ ? nJ : null
        }, null !== eJ && (this.textures.set(eJ, sJ), this.load(JJ, sJ), ZJ && !cJ && this.firstBindDecodes++));
        sJ.refs++;
        const WJ = sJ,
          {
            epoch: PJ
          } = this,
          xJ = {
            state: sJ,
            bound: null,
            sampler: null,
            release: () => {
              PJ === this.epoch && this.releaseSlot(WJ, eJ)
            },
            epoch: PJ
          };
        return JJ.gpu[aJ.g.lite] = xJ, xJ
      }
      samplerFor(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = `${JJ}|${ZJ}|${cJ}|${eJ}|${sJ}`;
        let WJ = this.samplers.get(nJ);
        if (!WJ) {
          const PJ = {
            ...ZP(JJ, ZJ, cJ),
            addressModeU: cP(eJ),
            addressModeV: cP(sJ)
          };
          WJ = (0, lW.c)(this.engine, PJ), this.samplers.set(nJ, WJ)
        }
        return WJ
      }
      upload(JJ, ZJ) {
        const {
          source: cJ,
          sampler: eJ
        } = JJ;
        ZJ.hasMips = !eJ.noMipmap, "canvas" === cJ.kind ? this.createDynamic(cJ, ZJ) : "cube" === cJ.kind ? this.uploadCube(ZJ, cJ.luminance) : this.uploadImage(ZJ, !0 === eJ.invertY, cJ.url)
      }
      uploadImage(JJ, ZJ, cJ) {
        const [eJ] = JJ.images;
        JJ.images = null;
        const {
          epoch: sJ
        } = this, nJ = (0, NW.b)(this.engine, eJ, {
          mipMaps: JJ.hasMips,
          invertY: ZJ,
          srgb: !1
        }).then((ZJ => {
          eJ.close(), 0 !== JJ.refs && sJ === this.epoch ? (JJ.view = ZJ.view, JJ.destroy = ZJ.texture.destroy.bind(ZJ.texture)) : ZJ.texture.destroy()
        }));
        this.track(JJ, cJ, nJ)
      }
      track(JJ, ZJ, cJ, eJ) {
        const {
          epoch: sJ
        } = this;
        JJ.loading = !0, this.pending++, cJ.catch((cJ => {
          sJ === this.epoch && (JJ.failed = !0, console.warn(`Lite: could not load texture ${TJ(ZJ)}`, cJ))
        })).finally((() => {
          sJ === this.epoch && (JJ.loading = !1, this.pending--, null === eJ || void 0 === eJ || eJ())
        }))
      }
      uploadCube(JJ, ZJ) {
        const cJ = JJ.images;
        JJ.images = null;
        const eJ = rW(this.engine, this.device, cJ, (0, aJ.x)(ZJ), JJ.hasMips);
        JJ.view = eJ.createView({
          dimension: "cube"
        }), JJ.destroy = () => {
          eJ.destroy()
        }
      }
      createDynamic(JJ, ZJ) {
        const {
          canvas: cJ
        } = JJ, eJ = (0, yW.e)(this.engine, Math.max(1, cJ.width), Math.max(1, cJ.height), {
          mipMaps: ZJ.hasMips,
          srgb: !1
        });
        ZJ.dynamic = eJ, ZJ.view = eJ.view, ZJ.destroy = () => {
          eJ.texture.destroy()
        }, this.pushDynamic(JJ, ZJ)
      }
      pushDynamic(JJ, ZJ) {
        const cJ = ZJ.dynamicSource,
          eJ = ZJ.dynamic,
          {
            canvas: sJ
          } = JJ;
        if (cJ && eJ && 0 !== sJ.width && 0 !== sJ.height) return sJ.width !== eJ.width || sJ.height !== eJ.height ? (this.releaseTexture(ZJ), ZJ.dynamic = null, ZJ.view = null, void this.createDynamic(JJ, ZJ)) : void(0, yW.g)(this.engine, eJ, sJ, {
          invertY: cJ.invertY,
          premultiplyAlpha: cJ.premultiplied
        })
      }
    }

    function sP(JJ) {
      return "cube" === JJ.kind ? JJ.rootUrl : "canvas" === JJ.kind ? "canvas" : JJ.url
    }
    const nP = new Uint8Array(4);
    var WP = cJ(40338);

    function PP(JJ) {
      const ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
      JJ._colorAttachment.storeOp = JJ._targetSignature._sampleCount > 1 ? ZJ : "store";
      const cJ = JJ._renderPassDescriptor.depthStencilAttachment;
      cJ && (cJ.depthStoreOp = ZJ, cJ.stencilStoreOp && (cJ.stencilStoreOp = ZJ))
    }
    var xP = cJ(39268),
      FP = cJ(38803),
      iP = cJ(38878),
      hP = cJ(41315);
    const SP = new Float64Array([1, 1, 1]),
      RP = new Float64Array([0, 1, 0]),
      CP = new Float64Array(4),
      tP = new Float32Array(16),
      gP = new Float64Array(3),
      pP = new Float64Array(4);

    function qP(JJ, ZJ, cJ) {
      JJ.fov = ZJ.fov, JJ.near = ZJ.near, JJ.far = ZJ.far, JJ.renderWidth = cJ.renderWidth, JJ.renderHeight = cJ.renderHeight, (0, iP.s)(ZJ.holderRotation, 0, CP, 0), (0, iP.d)(SP, 0, CP, 0, ZJ.holderPosition, 0, tP);
      const eJ = ZJ.K3;
      gP[0] = eJ[0], gP[1] = eJ[1], gP[2] = eJ[2] + 1;
      const sJ = JJ.viewMatrix;
      (0, iP.l)(eJ, gP, RP, sJ), (0, iP.j)(sJ, 0, sJ), (0, iP.n)(sJ, tP, 0, sJ), (0, iP.j)(sJ, 0, sJ);
      const nJ = JJ.worldMatrix;
      (0, iP.j)(sJ, 0, nJ), JJ.eye[0] = nJ[12], JJ.eye[1] = nJ[13], JJ.eye[2] = nJ[14], pP[0] = JJ.fov, pP[1] = JJ.renderWidth / JJ.renderHeight, pP[2] = JJ.near, pP[3] = JJ.far, (0, iP.p)(pP, JJ.projectionMatrix), (0, iP.n)(sJ, JJ.projectionMatrix, 0, JJ.viewProjectionMatrix), (0, hP.f)(JJ.viewProjectionMatrix, JJ.frustum)
    }

    function jP(JJ, ZJ) {
      let cJ = JJ.frustumPlanes;
      cJ || (cJ = JJ.frustumPlanes = Array.from({
        length: 6
      }, (() => new xP.c(0, 0, 0, 0))));
      for (let eJ = 0; eJ < 6; eJ++) {
        const JJ = cJ[eJ].normal;
        JJ._x = ZJ[4 * eJ], JJ._y = ZJ[4 * eJ + 1], JJ._z = ZJ[4 * eJ + 2], JJ._isDirty = !0, cJ[eJ].d = ZJ[4 * eJ + 3]
      }
    }

    function IP(JJ, ZJ) {
      const cJ = ZJ.clearColor;
      JJ.clearColour[0] = cJ.r, JJ.clearColour[1] = cJ.g, JJ.clearColour[2] = cJ.b, JJ.clearColour[3] = cJ.a;
      const eJ = ZJ.ambientColor;
      JJ.ambientColour[0] = eJ.r, JJ.ambientColour[1] = eJ.g, JJ.ambientColour[2] = eJ.b, JJ.animationRatio = ZJ.animationRatio, JJ.frameId = ZJ.frameId, JJ.version++
    }

    function wP(JJ) {
      const ZJ = JJ.model.view;
      return ZJ.animTick = (0, FP.e)(), ZJ.timeMs = performance.now(), IP(ZJ, JJ.hg), JJ.model.update(ZJ.frameId), ZJ
    }

    function LP(JJ) {
      const ZJ = JJ.hg,
        {
          view: cJ,
          I3: eJ
        } = JJ.model;
      return qP(cJ, eJ, ZJ.TC()), ZJ.onBeforeRenderObservable.notifyObservers(ZJ), jP(ZJ, cJ.frustum), ZJ.onBeforeCameraRenderObservable.notifyObservers(ZJ.activeCamera), wP(JJ)
    }
    var AP = cJ(38844),
      bP = cJ(38955),
      EP = cJ(39317);

    function HP(JJ) {
      var ZJ, cJ;
      const eJ = (0, EJ._)(JJ);
      if (!eJ || eJ.diffuseTexture && (0, EP.h)(JJ)) return null;
      const sJ = null === (ZJ = (0, EJ.u)(eJ, AJ.g.name)) || void 0 === ZJ ? void 0 : ZJ.state,
        nJ = null === (cJ = (0, EJ.u)(eJ, eW.b.name)) || void 0 === cJ ? void 0 : cJ.state,
        WJ = new Float32Array(16);
      return function(JJ, ZJ, cJ, eJ) {
        var sJ, nJ;
        const WJ = de;
        eJ.set(JJ.diffuseColor, WJ.diffuse), eJ[WJ.diffuse + 3] = JJ.alpha, eJ.set(JJ.ambientColor, WJ.ambientAndCutoff), eJ[WJ.ambientAndCutoff + 3] = JJ.alphaCutOff, eJ.set(JJ.emissiveColor, WJ.emissiveAndLevel), eJ[WJ.emissiveAndLevel + 3] = null !== (sJ = null === (nJ = JJ.diffuseTexture) || void 0 === nJ ? void 0 : nJ.level) && void 0 !== sJ ? sJ : 1, null !== ZJ && void 0 !== ZJ && ZJ.animDataPerTex ? (eJ[WJ.anim + 1] = FP.c, eJ[WJ.anim + 2] = ZJ.animDataPerTex.length / 3 - 1) : cJ && (eJ[WJ.anim + 1] = cJ.numAnimStates, eJ[WJ.anim + 2] = cJ.ticksPerAnimState)
      }(eJ, sJ, nJ, WJ), {
        model: eJ,
        atlas: sJ,
        texture: sJ ? "atlas" : eJ.diffuseTexture ? "single" : "none",
        animated: sJ ? !!sJ.animDataPerTex : !!nJ,
        liquid: (0, EP.l)(JJ),
        customRenderMat: (0, EP.h)(JJ),
        uniformData: WJ
      }
    }
    var aP = cJ(4060);
    class vP {
      constructor(JJ) {
        this.units = JJ, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
      }
      get ready() {
        return this.bufferReady && (!this.twin || this.twinReady)
      }
      destroy() {
        var JJ;
        this.buffer.destroy(), null === (JJ = this.twin) || void 0 === JJ || JJ.destroy()
      }
    }
    class zP {
      constructor(JJ, ZJ) {
        this.arena = JJ, this.Mg = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.Mg = new XW(ZJ);
        const cJ = new vP(ZJ);
        cJ.buffer = this.createBuffer(cJ, !1), this.backings.push(cJ), this.refresh()
      }
      get tS() {
        return this.Mg.tS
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
        let JJ = 0;
        for (const ZJ of this.backings) JJ += ZJ.units * (this.arena.unitBytes + (ZJ.twin ? this.arena.twinUnitBytes : 0));
        return JJ
      }
      holds(JJ) {
        return JJ.start + JJ.length <= this.usable
      }
      lost(JJ) {
        return this.dropped || JJ.start + JJ.length > this.tS
      }
      write(JJ, ZJ) {
        const {
          device: cJ,
          unitBytes: eJ
        } = this.arena;
        for (const sJ of this.backings) {
          const nJ = (sJ.units - JJ.start) * eJ;
          nJ > 0 && cJ.queue.writeBuffer(sJ.buffer, JJ.start * eJ, ZJ, 0, Math.min(ZJ.byteLength, nJ))
        }
      }
      writeLight(JJ, ZJ) {
        const {
          device: cJ,
          twinUnitBytes: eJ,
          verticesPerUnit: sJ
        } = this.arena, {
          light: nJ,
          count: WJ
        } = this.arena.twinLight(ZJ, Math.min(ZJ.length, JJ.length * sJ));
        for (const PJ of this.backings) {
          PJ.twin || (PJ.twin = this.createBuffer(PJ, !0));
          const ZJ = (PJ.units - JJ.start) * sJ;
          ZJ > 0 && cJ.queue.writeBuffer(PJ.twin, JJ.start * eJ, nJ, 0, Math.min(WJ, ZJ))
        }
      }
      grow(JJ) {
        this.arena.assertNotDrawing();
        const {
          device: ZJ,
          unitBytes: cJ,
          label: eJ
        } = this.arena, sJ = this.backings[this.backings.length - 1], nJ = new vP(JJ), WJ = ZJ.createCommandEncoder({
          label: `${eJ}-grow`
        });
        nJ.buffer = this.createBuffer(nJ, !1), WJ.copyBufferToBuffer(sJ.buffer, 0, nJ.buffer, 0, sJ.units * cJ), sJ.twin && (nJ.twin = this.createBuffer(nJ, !0), WJ.copyBufferToBuffer(sJ.twin, 0, nJ.twin, 0, sJ.units * this.arena.twinUnitBytes)), ZJ.queue.submit([WJ.finish()]), this.backings.push(nJ), this.Mg.grow(JJ)
      }
      retire() {
        this.dropped = !0, this.refresh()
      }
      drop() {
        if (!this.dropped) {
          this.dropped = !0;
          for (const JJ of this.backings) JJ.destroy();
          this.refresh(), this.arena.remove(this)
        }
      }
      createBuffer(JJ, ZJ) {
        const {
          device: cJ,
          unitBytes: eJ,
          twinUnitBytes: sJ,
          usage: nJ,
          label: WJ
        } = this.arena;
        cJ.pushErrorScope("out-of-memory");
        const PJ = cJ.createBuffer({
          label: ZJ ? `${WJ}-light` : WJ,
          size: JJ.units * (ZJ ? sJ : eJ),
          usage: (ZJ ? this.arena.twinUsage : nJ) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
        });
        return this.arena.awaitingVerdict++, cJ.popErrorScope().then((cJ => {
          this.arena.awaitingVerdict--, this.settle(JJ, ZJ, !cJ, !0)
        }), (cJ => {
          this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${WJ} buffer, taken as failed: ${String(cJ)}`), this.settle(JJ, ZJ, !1, !1)
        })), PJ
      }
      settle(JJ, ZJ, cJ, eJ) {
        const sJ = this.backings.indexOf(JJ);
        if (!(this.dropped || sJ < 0)) {
          if (!cJ) {
            if (eJ && this.arena.ranOutOfMemory(JJ.units, JJ.units * (ZJ ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === sJ) return void this.drop();
            for (const JJ of this.backings.splice(sJ)) JJ.destroy();
            return this.Mg.truncate(this.backings[sJ - 1].units), this.growable = !1, void this.promote()
          }
          ZJ ? JJ.twinReady = !0 : (JJ.bufferReady = !0, this.arena.allocatedBuffer(JJ.units)), this.promote()
        }
      }
      promote() {
        const {
          backings: JJ
        } = this;
        let ZJ = 0;
        for (; ZJ + 1 < JJ.length && JJ[ZJ].ready && JJ[ZJ + 1].ready;) ZJ++;
        for (const cJ of JJ.splice(0, ZJ)) cJ.destroy();
        this.refresh()
      }
      refresh() {
        const JJ = this.backings[0];
        this.buffer = JJ.buffer, this.twin = JJ.twinReady ? JJ.twin : null, this.usable = !this.dropped && JJ.bufferReady ? JJ.units : 0
      }
    }
    class QP {
      constructor(JJ, ZJ, cJ, eJ) {
        let {
          verticesPerUnit: sJ = 1,
          twinUsage: nJ = GPUBufferUsage.VERTEX
        } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.device = JJ, this.unitBytes = ZJ, this.usage = cJ, this.label = eJ, this.pages = [], this.Oh = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, VZ.c)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), ZJ % 4 !== 0) throw new Error(`${eJ}: ${ZJ}-byte units cannot keep every range four-byte aligned`);
        this.verticesPerUnit = sJ, this.twinUsage = nJ, this.twinValueBytes = sJ > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * sJ
      }
      twinLight(JJ, ZJ) {
        if (4 === this.twinValueBytes) return this.widened.length < ZJ && (this.widened = new Float32Array(Math.max(ZJ, 2 * this.widened.length))), this.widened.set(JJ.subarray(0, ZJ)), {
          light: this.widened,
          count: ZJ
        };
        const cJ = ZJ % this.verticesPerUnit;
        if (0 === cJ) return {
          light: JJ,
          count: ZJ
        };
        const eJ = ZJ - cJ + this.verticesPerUnit;
        return this.padded.length < eJ && (this.padded = new Uint16Array(Math.max(eJ, 2 * this.padded.length))), this.padded.set(JJ.subarray(0, ZJ)), this.padded.fill(0, ZJ, eJ), {
          light: this.padded,
          count: eJ
        }
      }
      allocate(JJ) {
        if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), JJ > this.limit) return null;
        this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
        for (const sJ of this.pages) {
          const ZJ = sJ.Mg.allocate(JJ);
          if (ZJ >= 0) return {
            page: sJ,
            start: ZJ,
            length: JJ
          }
        }
        const ZJ = this.pages[this.pages.length - 1];
        if (null !== ZJ && void 0 !== ZJ && ZJ.canGrow) {
          const cJ = Math.min(this.ceiling, Math.max(2 * ZJ.tS, ZJ.tS + JJ));
          if (cJ - ZJ.tS >= JJ) return ZJ.grow(cJ), {
            page: ZJ,
            start: ZJ.Mg.allocate(JJ),
            length: JJ
          }
        }
        ZJ && ZJ !== this.pages[0] && 0 === ZJ.Mg.used && ZJ.drop();
        const cJ = Math.floor(1048576 / this.unitBytes),
          eJ = new zP(this, Math.max(JJ, Math.min(this.ceiling, cJ)));
        return this.pages.push(eJ), {
          page: eJ,
          start: eJ.Mg.allocate(JJ),
          length: JJ
        }
      }
      free(JJ) {
        this.assertNotDrawing();
        const {
          page: ZJ
        } = JJ;
        ZJ.Mg.free(JJ.start, JJ.length), 0 === ZJ.Mg.used && ZJ !== this.pages[0] && ZJ !== this.pages[this.pages.length - 1] && ZJ.drop()
      }
      retire() {
        for (const JJ of this.pages) JJ.retire()
      }
      remove(JJ) {
        const ZJ = this.pages.indexOf(JJ);
        ZJ >= 0 && this.pages.splice(ZJ, 1)
      }
      ranOutOfMemory(JJ, ZJ) {
        this.warnOnce("outOfMemory", `out of GPU memory for a ${ZJ}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, JJ), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, JJ) / 2));
        const cJ = performance.now();
        cJ >= this.shortageUntil && (this.forgetFailedAt = cJ + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = cJ + 1e3)
      }
      allocatedBuffer(JJ) {
        JJ >= this.failed && (this.failed = 1 / 0);
        const ZJ = Math.min(2 * JJ, Math.floor((JJ + this.failed) / 2));
        this.ceiling = Math.min(this.limit, Math.max(this.ceiling, ZJ))
      }
      stats() {
        let JJ = 0,
          ZJ = 0,
          cJ = 0,
          eJ = 0;
        for (const sJ of this.pages) JJ += sJ.tS, ZJ += sJ.Mg.used, cJ += sJ.hasTwin ? sJ.tS * this.twinUnitBytes : 0, eJ += sJ.allocatedBytes;
        return {
          pages: this.pages.length,
          capacityBytes: JJ * this.unitBytes,
          usedBytes: ZJ * this.unitBytes,
          twinBytes: cJ,
          allocatedBytes: eJ
        }
      }
      assertNotDrawing() {}
      pageLimit() {
        const {
          maxBufferSize: JJ,
          maxStorageBufferBindingSize: ZJ
        } = this.device.limits;
        let cJ = Math.floor(Math.min(67108864, JJ) / this.unitBytes);
        return this.usage & GPUBufferUsage.STORAGE && (cJ = Math.min(cJ, Math.floor(ZJ / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (cJ = Math.min(cJ, Math.floor(ZJ / this.twinUnitBytes))), cJ
      }
    }
    const VP = 16383;

    function GP(JJ, ZJ, cJ, eJ, sJ) {
      let nJ = 0;
      for (let WJ = cJ; WJ < eJ; WJ += VP) JJ.drawIndexed(6 * Math.min(VP, eJ - WJ), 1, 0, ZJ + 4 * WJ, sJ), nJ++;
      return nJ
    }
    class kP {
      constructor(JJ, ZJ) {
        this.recordsGroup = ZJ, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
        const cJ = mZ.f.strideWithoutAtlas;
        this.vertexArena = new QP(JJ, cJ, GPUBufferUsage.VERTEX, `terrain-vertices-${cJ}`), this.quadArena = new QP(JJ, bP.b, GPUBufferUsage.STORAGE, "terrain-quads", {
          verticesPerUnit: 4,
          twinUsage: GPUBufferUsage.STORAGE
        });
        const eJ = (0, fZ.f)(new Uint16Array(98298), VP);
        this.quadPattern = JJ.createBuffer({
          label: "terrain-quad-pattern",
          size: eJ.byteLength,
          usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
        }), JJ.queue.writeBuffer(this.quadPattern, 0, eJ)
      }
      retire() {
        this.vertexArena.retire(), this.quadArena.retire()
      }
      set(JJ, ZJ) {
        const cJ = ZJ.packedVertices,
          eJ = cJ ? this.quadArena.allocate(JJ.faceCount) : this.vertexArena.allocate(JJ.vertexCount);
        if (!eJ) return !1;
        JJ.vertices = eJ;
        const sJ = cJ ? new Uint8Array(cJ.buffer, cJ.byteOffset, cJ.byteLength) : new Uint8Array(ZJ.vertices);
        return eJ.page.write(eJ, sJ), !0
      }
      setLight(JJ, ZJ) {
        const {
          vertices: cJ
        } = JJ;
        cJ && 0 !== ZJ.length && cJ.page.live && (ZJ.length < JJ.vertexCount ? cJ.page.arena.warnOnce("shortLight", `a part's ${ZJ.length} light values are fewer than its ${JJ.vertexCount} vertices, so its light is left as it was`) : (cJ.page.writeLight(cJ, ZJ), JJ.lit = !0))
      }
      lightFullSky(JJ, ZJ) {
        this.fullSky.length < ZJ && (this.fullSky = new Uint16Array(Math.max(ZJ, 4096)).fill(aP.j));
        for (const cJ of JJ) {
          const JJ = cJ.vertices;
          JJ.page.live && (JJ.page.writeLight(JJ, this.fullSky), cJ.lit = !0)
        }
      }
      backed(JJ) {
        const {
          vertices: ZJ
        } = JJ;
        return !!ZJ && ZJ.page.holds(ZJ)
      }
      lost(JJ) {
        const {
          vertices: ZJ
        } = JJ;
        return !!ZJ && ZJ.page.lost(ZJ)
      }
      release(JJ) {
        JJ.vertices && JJ.vertices.page.arena.free(JJ.vertices), JJ.vertices = null, JJ.lit = !1
      }
      setDrawing(JJ) {
        this.forgetBound()
      }
      draw(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ZJ.faceCount;
        const nJ = ZJ.vertices,
          WJ = nJ.page,
          PJ = cJ ? WJ.twin : null;
        if (!WJ.holds(nJ) || cJ && !PJ) return 0;
        const {
          verticesPerUnit: xJ
        } = WJ.arena;
        let FJ = nJ.start * xJ;
        this.boundPattern || (JJ.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
        const iJ = eJ + sJ;
        if (xJ > 1) return WJ.buffer === this.boundRecords && PJ === this.boundRecordsLight || (JJ.setBindGroup(1, this.recordsGroup(WJ.buffer, PJ)), this.boundRecords = WJ.buffer, this.boundRecordsLight = PJ), GP(JJ, FJ, eJ, iJ, ZJ.slot);
        WJ.buffer !== this.boundVertices && (JJ.setVertexBuffer(0, WJ.buffer), this.boundVertices = WJ.buffer), PJ && PJ !== this.boundLight && (JJ.setVertexBuffer(1, PJ), this.boundLight = PJ);
        const hJ = ZJ.faceCount;
        return iJ <= hJ ? GP(JJ, FJ, eJ, iJ, ZJ.slot) : GP(JJ, FJ, eJ, hJ, ZJ.slot) + GP(JJ, FJ, Math.max(eJ, hJ) - hJ, iJ - hJ, ZJ.slot)
      }
      get buffersAwaitingVerdict() {
        let JJ = 0;
        for (const ZJ of this.arenas()) JJ += ZJ.awaitingVerdict;
        return JJ
      }* arenas() {
        yield this.vertexArena, yield this.quadArena
      }
      forgetBound() {
        this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
      }
    }
    class dP {
      constructor(JJ, ZJ, cJ, eJ) {
        this.device = JJ, this.splitBefore = ZJ, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = JJ.createBuffer({
          label: "scene-depth-unproject",
          size: 8,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        const sJ = JJ.createShaderModule({
          label: "scene-depth-copy",
          code: (nJ = cJ._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${nJ?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
        });
        var nJ;
        JJ.createRenderPipelineAsync({
          label: "scene-depth-copy",
          layout: "auto",
          vertex: {
            module: sJ,
            entryPoint: "copyVertex"
          },
          fragment: {
            module: sJ,
            entryPoint: "copyFragment",
            targets: [{
              format: "r32float"
            }]
          }
        }).then((JJ => {
          this.pipeline = JJ, this.building = !1
        }), (JJ => {
          this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", JJ)
        })), cJ._executeWithTransmission = () => this.execute(cJ, eJ)
      }
      get compiling() {
        return this.building
      }
      setWanted(JJ) {
        this.wanted = JJ
      }
      setPlanes(JJ, ZJ) {
        JJ === this.near && ZJ === this.far || (this.near = JJ, this.far = ZJ, this.unproject[0] = JJ / (ZJ - JJ), this.unproject[1] = ZJ * JJ / (ZJ - JJ), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
      }
      get view() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.copy) || void 0 === ZJ ? void 0 : ZJ.view) && void 0 !== JJ ? JJ : null
      }
      execute(JJ, ZJ) {
        var cJ;
        null === (cJ = this.retired) || void 0 === cJ || cJ.destroy(), this.retired = null;
        const eJ = LZ(ZJ),
          sJ = JJ._transparentBindings,
          nJ = this.wanted && this.pipeline ? this.splitIndex(sJ) : -1,
          WJ = JJ._colorAttachment,
          PJ = WJ.resolveTarget;
        nJ >= 0 && (WJ.resolveTarget = void 0, PP(JJ, !0));
        let xJ = eJ.beginRenderPass(JJ._renderPassDescriptor);
        xJ.setBindGroup(0, JJ._sceneBG);
        let FJ = this.drawList(xJ, ZJ, JJ._opaqueBindings, 0, JJ._opaqueBindings.length);
        if (FJ += this.drawList(xJ, ZJ, JJ._directBindings, 0, JJ._directBindings.length), FJ += this.drawList(xJ, ZJ, sJ, 0, nJ >= 0 ? nJ : sJ.length), xJ.end(), nJ < 0) return FJ;
        PP(JJ);
        const iJ = JJ._renderPassDescriptor.depthStencilAttachment,
          {
            depthLoadOp: hJ,
            stencilLoadOp: SJ
          } = iJ,
          RJ = WJ.loadOp;
        WJ.resolveTarget = PJ;
        try {
          this.copyDepth(eJ, JJ), WJ.loadOp = "load", iJ.depthLoadOp = "load", SJ && (iJ.stencilLoadOp = "load"), xJ = eJ.beginRenderPass(JJ._renderPassDescriptor), xJ.setBindGroup(0, JJ._sceneBG), FJ += this.drawList(xJ, ZJ, sJ, nJ, sJ.length), xJ.end()
        } finally {
          WJ.loadOp = RJ, iJ.depthLoadOp = hJ, iJ.stencilLoadOp = SJ
        }
        return FJ
      }
      splitIndex(JJ) {
        for (let ZJ = 0; ZJ < JJ.length; ZJ++)
          if (JJ[ZJ].renderable === this.splitBefore) return ZJ;
        return -1
      }
      drawList(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = null,
          WJ = 0;
        for (let PJ = eJ; PJ < sJ; PJ++) {
          const eJ = cJ[PJ],
            sJ = eJ.renderable.mesh;
          sJ && !1 === sJ.visible || (eJ.pipeline !== nJ && (JJ.setPipeline(eJ.pipeline), nJ = eJ.pipeline), WJ += eJ.draw(JJ, ZJ))
        }
        return WJ
      }
      copyDepth(JJ, ZJ) {
        var cJ, eJ;
        const sJ = (null !== (cJ = ZJ._config.depth) && void 0 !== cJ ? cJ : ZJ._config.rt)._depthTexture,
          nJ = (null === (eJ = this.copy) || void 0 === eJ ? void 0 : eJ.source) === sJ ? this.copy : this.remakeCopy(sJ),
          WJ = JJ.beginRenderPass(nJ.pass);
        WJ.setPipeline(this.pipeline), WJ.setBindGroup(0, nJ.bindGroup), WJ.draw(3), WJ.end()
      }
      remakeCopy(JJ) {
        var ZJ, cJ;
        this.retired = null !== (ZJ = null === (cJ = this.copy) || void 0 === cJ ? void 0 : cJ.texture) && void 0 !== ZJ ? ZJ : null;
        const eJ = this.device.createTexture({
            label: "scene-depth",
            size: [JJ.width, JJ.height],
            format: "r32float",
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          sJ = eJ.createView(),
          nJ = this.device.createBindGroup({
            label: "scene-depth-copy",
            layout: this.pipeline.getBindGroupLayout(0),
            entries: [{
              binding: 0,
              resource: JJ.createView({
                aspect: "depth-only"
              })
            }, {
              binding: 1,
              resource: {
                buffer: this.unprojectBuffer
              }
            }]
          }),
          WJ = {
            label: "scene-depth-copy",
            colorAttachments: [{
              view: sJ,
              loadOp: "clear",
              storeOp: "store",
              clearValue: [0, 0, 0, 0]
            }]
          };
        return this.copy = {
          source: JJ,
          texture: eJ,
          view: sJ,
          bindGroup: nJ,
          pass: WJ
        }, this.copy
      }
    }
    const MP = "rgba8unorm";

    function YP(JJ) {
      return JJ ? 15 : 1
    }
    class uP {
      constructor(JJ, ZJ, cJ, eJ) {
        this.device = JJ, this.terrain = eJ, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = ZJ._targetSignature._sampleCount > 1, this.cameraBuffer = JJ.createBuffer({
          label: "sun-shadow-mask-camera",
          size: 64,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.layout = JJ.createBindGroupLayout({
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
        const sJ = JJ.createBindGroupLayout({
          label: "sun-shadow-mask-empty",
          entries: []
        });
        this.empty = JJ.createBindGroup({
          label: "sun-shadow-mask-empty",
          layout: sJ,
          entries: []
        });
        const nJ = JJ.createShaderModule({
          label: "sun-shadow-mask",
          code: (WJ = this.edge, `${(0,XZ.C)()}${Pe({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${WJ?Xc:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${YP(WJ)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${WJ?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
        });
        var WJ;
        JJ.createRenderPipelineAsync({
          label: "sun-shadow-mask",
          layout: JJ.createPipelineLayout({
            bindGroupLayouts: [this.layout, sJ, sJ, mn(JJ, {
              depth: !1,
              sunShadow: !0
            })]
          }),
          vertex: {
            module: nJ,
            entryPoint: "maskVertex"
          },
          fragment: {
            module: nJ,
            entryPoint: "maskFragment",
            targets: [{
              format: this.maskFormat
            }]
          }
        }).then((JJ => {
          this.pipeline = JJ, this.building = !1
        }), (JJ => {
          this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", JJ)
        }));
        const PJ = ZJ._executeWithTransmission;
        ZJ._executeWithTransmission = JJ => this.execute(ZJ, cJ, (() => PJ ? PJ(JJ) : function(JJ, ZJ) {
          const cJ = LZ(ZJ).beginRenderPass(JJ._renderPassDescriptor);
          cJ.setBindGroup(0, JJ._sceneBG);
          let eJ = OP(cJ, ZJ, JJ._opaqueBindings);
          return eJ += OP(cJ, ZJ, JJ._directBindings), eJ += OP(cJ, ZJ, JJ._transparentBindings), cJ.end(), eJ
        }(ZJ, cJ)))
      }
      get compiling() {
        return this.building
      }
      get view() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.targets) || void 0 === ZJ ? void 0 : ZJ.maskView) && void 0 !== JJ ? JJ : null
      }
      get maskFormat() {
        return this.edge ? "rg32float" : "r8unorm"
      }
      prepare(JJ) {
        ! function(JJ, ZJ) {
          const cJ = JJ.worldMatrix,
            eJ = JJ.projectionMatrix,
            sJ = 1 / eJ[0],
            nJ = 1 / eJ[5],
            WJ = JJ.far * JJ.near / (JJ.far - JJ.near);
          ZJ[0] = JJ.eye[0], ZJ[1] = JJ.eye[1], ZJ[2] = JJ.eye[2], ZJ[3] = 2 ** -23 / WJ, ZJ[4] = cJ[0] * sJ, ZJ[5] = cJ[1] * sJ, ZJ[6] = cJ[2] * sJ, ZJ[7] = WJ, ZJ[8] = cJ[4] * nJ, ZJ[9] = cJ[5] * nJ, ZJ[10] = cJ[6] * nJ, ZJ[11] = JJ.near / (JJ.far - JJ.near), ZJ[12] = cJ[8], ZJ[13] = cJ[9], ZJ[14] = cJ[10], ZJ[15] = 0
        }(JJ, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
      }
      execute(JJ, ZJ, cJ) {
        if (this.retire(), !this.terrain.readsMask) return cJ();
        const eJ = this.targetsFor(JJ),
          sJ = LZ(ZJ),
          nJ = JJ._renderPassDescriptor.depthStencilAttachment;
        this.edge || (eJ.prepass.depthStencilAttachment.view = nJ.view);
        const WJ = this.terrain.drawPrepass(sJ, eJ.prepass, JJ._sceneBG);
        if (0 === WJ) return cJ();
        if (this.trace(sJ, eJ), this.edge) return WJ + 1 + cJ();
        const {
          depthLoadOp: PJ,
          stencilLoadOp: xJ
        } = nJ;
        nJ.depthLoadOp = "load", xJ && (nJ.stencilLoadOp = "load");
        try {
          return WJ + 1 + cJ()
        } finally {
          nJ.depthLoadOp = PJ, nJ.stencilLoadOp = xJ
        }
      }
      trace(JJ, ZJ) {
        const cJ = this.terrain.sunShadowGroup(),
          eJ = JJ.beginRenderPass(ZJ.trace);
        this.pipeline && cJ && (eJ.setPipeline(this.pipeline), eJ.setBindGroup(0, ZJ.bindGroup), eJ.setBindGroup(1, this.empty), eJ.setBindGroup(2, this.empty), eJ.setBindGroup(3, cJ), eJ.draw(3)), eJ.end()
      }
      retire() {
        const JJ = this.retired;
        var ZJ;
        JJ && (JJ.mask.destroy(), JJ.normals.destroy(), null === (ZJ = JJ.depth) || void 0 === ZJ || ZJ.destroy(), this.retired = null)
      }
      targetsFor(JJ) {
        var ZJ, cJ;
        const eJ = (null !== (ZJ = JJ._config.depth) && void 0 !== ZJ ? ZJ : JJ._config.rt)._depthTexture;
        return (null === (cJ = this.targets) || void 0 === cJ ? void 0 : cJ.source) === eJ ? this.targets : this.remake(JJ, eJ)
      }
      remake(JJ, ZJ) {
        var cJ;
        this.retired = this.targets;
        const eJ = [ZJ.width, ZJ.height],
          sJ = this.device.createTexture({
            label: "sun-shadow-mask",
            size: eJ,
            format: this.maskFormat,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          nJ = this.device.createTexture({
            label: "sun-shadow-prepass-normals",
            size: eJ,
            format: MP,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          WJ = null !== (cJ = JJ._targetSignature._depthStencilFormat) && void 0 !== cJ ? cJ : ZJ.format,
          PJ = this.edge ? this.device.createTexture({
            label: "sun-shadow-prepass-depth",
            size: eJ,
            format: WJ,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }) : null,
          xJ = JJ._renderPassDescriptor.depthStencilAttachment,
          FJ = WJ.includes("stencil"),
          iJ = {
            label: "sun-shadow-prepass",
            colorAttachments: [{
              view: nJ.createView(),
              loadOp: "clear",
              storeOp: "store",
              clearValue: [.5, 1, .5, 0]
            }],
            depthStencilAttachment: {
              view: PJ ? PJ.createView() : xJ.view,
              depthClearValue: xJ.depthClearValue,
              depthLoadOp: "clear",
              depthStoreOp: "store",
              ...FJ ? {
                stencilClearValue: xJ.stencilClearValue,
                stencilLoadOp: "clear",
                stencilStoreOp: "store"
              } : {}
            }
          },
          hJ = this.device.createBindGroup({
            label: "sun-shadow-mask",
            layout: this.layout,
            entries: [{
              binding: 0,
              resource: (null !== PJ && void 0 !== PJ ? PJ : ZJ).createView({
                aspect: "depth-only"
              })
            }, {
              binding: 1,
              resource: {
                buffer: this.cameraBuffer
              }
            }, {
              binding: 2,
              resource: nJ.createView()
            }]
          }),
          SJ = {
            label: "sun-shadow-mask",
            colorAttachments: [{
              view: sJ.createView(),
              loadOp: "clear",
              storeOp: "store",
              clearValue: [YP(this.edge), 0, 0, 0]
            }]
          };
        return this.targets = {
          source: ZJ,
          mask: sJ,
          maskView: sJ.createView(),
          normals: nJ,
          depth: PJ,
          bindGroup: hJ,
          prepass: iJ,
          trace: SJ
        }, this.targets
      }
    }

    function OP(JJ, ZJ, cJ) {
      let eJ = null,
        sJ = 0;
      for (const nJ of cJ) {
        const cJ = nJ.renderable.mesh;
        cJ && !1 === cJ.visible || (nJ.pipeline !== eJ && (JJ.setPipeline(nJ.pipeline), eJ = nJ.pipeline), sJ += nJ.draw(JJ, ZJ))
      }
      return sJ
    }
    const KP = 6e4,
      lP = {
        status: "ok"
      },
      NP = {
        status: "skipped"
      };
    async function yP(JJ, ZJ) {
      const {
        isCancelled: cJ
      } = JJ;
      if (cJ()) return {
        status: "QJ"
      };
      const {
        target: eJ
      } = ZJ;
      if (!eJ) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
        status: "skipped"
      };
      const sJ = [],
        nJ = Promise.all(Array.from(new Set(JJ.materials), (async cJ => {
          sJ.push(await async function(JJ, ZJ, cJ, eJ) {
            const sJ = {
              lighting: JJ.lighting,
              dirLightCount: Math.min(JJ.dirLightCount, 4),
              QC: JJ.runtime
            };
            try {
              const nJ = ZJ.material(eJ);
              return nJ && Ve(ZJ.programKey(nJ, !1, sJ)) ? (await nJ.ready, JJ.isCancelled() ? lP : nJ.bindGroupLayout ? await async function(JJ, ZJ, cJ, eJ) {
                const {
                  device: sJ
                } = JJ;
                let nJ, WJ;
                sJ.pushErrorScope("validation");
                try {
                  nJ = JJ.pipelineBuild(ZJ, cJ, eJ)
                } finally {
                  WJ = sJ.popErrorScope().catch((() => null))
                }
                const [PJ, xJ] = await Promise.all([WJ, nJ.built.then((() => null), (JJ => null !== JJ && void 0 !== JJ ? JJ : new Error("pipeline failed")))]);
                if (!PJ && !xJ) return lP;
                const FJ = await DP(nJ.module),
                  iJ = FJ.length > 0 ? FJ.map((JJ => `${nJ.name} ${JJ.lineNum}:${JJ.linePos}: ${JJ.message}`)).join("\n") : `${nJ.name}: ${BP(null!==xJ&&void 0!==xJ?xJ:PJ)}`;
                return {
                  status: "failed",
                  material: ZJ.model.name,
                  message: iJ
                }
              }(ZJ, nJ, ZJ.programKey(nJ, "none" !== nJ.texture, sJ), cJ): (console.warn(`Shader pack: skipped the compile check for "${eJ.name}", whose textures failed to load`), NP)) : lP
            } catch (nJ) {
              return {
                status: "failed",
                material: eJ.name,
                message: BP(nJ)
              }
            }
          }(JJ, ZJ, eJ, cJ))
        }))),
        WJ = function(JJ, ZJ) {
          let cJ, eJ, sJ = !1;
          const nJ = new Promise((nJ => {
            var WJ;
            cJ = setTimeout((() => {
              nJ("timeout")
            }), null !== (WJ = ZJ.timeoutMs) && void 0 !== WJ ? WJ : KP), eJ = setInterval((() => {
              ZJ.isCancelled() && nJ("QJ")
            }), 50), JJ.lost.then((() => {
              sJ = !0, nJ("lost")
            }))
          }));
          return {
            signal: nJ,
            lost: () => sJ,
            dispose: () => {
              clearTimeout(cJ), clearInterval(eJ)
            }
          }
        }(ZJ.device, JJ);
      let PJ;
      try {
        PJ = await Promise.race([nJ.then((() => "done")), WJ.signal])
      } finally {
        WJ.dispose()
      }
      if ("QJ" === PJ || cJ()) return {
        status: "QJ"
      };
      const xJ = sJ.find((JJ => "failed" === JJ.status));
      return xJ && "lost" !== PJ && !WJ.lost() && await new Promise((JJ => {
        setTimeout(JJ, 0)
      })), "lost" === PJ || WJ.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
        status: "skipped"
      }) : xJ ? {
        status: "failed",
        failure: {
          material: xJ.material,
          message: xJ.message
        }
      } : "timeout" === PJ ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(FJ=JJ.timeoutMs)&&void 0!==FJ?FJ:KP)/1e3} s`), {
        status: "skipped"
      }) : sJ.some((JJ => "skipped" === JJ.status)) ? {
        status: "skipped"
      } : {
        status: "ok"
      };
      var FJ
    }
    async function DP(JJ) {
      if (!JJ) return [];
      try {
        return (await JJ.getCompilationInfo()).messages.filter((JJ => "error" === JJ.type))
      } catch {
        return []
      }
    }

    function BP(JJ) {
      var ZJ;
      return null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.message) && void 0 !== ZJ ? ZJ : String(JJ)
    }

    function rP(JJ, ZJ, cJ, eJ, sJ) {
      Ve(ZJ) ? DP(eJ).then((ZJ => {
        const [eJ] = ZJ;
        iZ(JJ, "terrain", cJ, sJ, eJ ? `${eJ.lineNum}:${eJ.linePos} error: ${eJ.message}` : null)
      })) : iZ(JJ, "terrain", cJ, sJ)
    }
    var mP = cJ(38961),
      fP = cJ(38972),
      XP = cJ(38983),
      UP = cJ(4055);

    function TP(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = Math.hypot(cJ[0], cJ[1], cJ[2]);
      if (!(nJ > 0)) return;
      const WJ = [cJ[0] / nJ, cJ[1] / nJ, cJ[2] / nJ],
        PJ = [Math.floor(ZJ[0]), Math.floor(ZJ[1]), Math.floor(ZJ[2])],
        xJ = [0, 0, 0],
        FJ = [1 / 0, 1 / 0, 1 / 0],
        iJ = [1 / 0, 1 / 0, 1 / 0];
      for (let RJ = 0; RJ < 3; RJ++) WJ[RJ] > 0 ? (xJ[RJ] = 1, FJ[RJ] = (PJ[RJ] + 1 - ZJ[RJ]) / WJ[RJ], iJ[RJ] = 1 / WJ[RJ]) : WJ[RJ] < 0 && (xJ[RJ] = -1, FJ[RJ] = (PJ[RJ] - ZJ[RJ]) / WJ[RJ], iJ[RJ] = -1 / WJ[RJ]);
      const {
        kh: hJ
      } = JJ;
      let SJ = JJ.yB(PJ[0], PJ[1], PJ[2]);
      for (;;) {
        const ZJ = FJ[0] < FJ[1] ? FJ[0] < FJ[2] ? 0 : 2 : FJ[1] < FJ[2] ? 1 : 2;
        if (FJ[ZJ] > eJ) return;
        const cJ = xJ[ZJ] > 0 ? PJ[ZJ] + 1 : PJ[ZJ];
        PJ[ZJ] += xJ[ZJ], FJ[ZJ] += iJ[ZJ];
        const nJ = JJ.yB(PJ[0], PJ[1], PJ[2]),
          WJ = nJ !== SJ && !(JJ.opaque[SJ] && JJ.opaque[nJ]);
        if (WJ) {
          const eJ = [PJ[0], PJ[1], PJ[2]];
          eJ[ZJ] = cJ;
          const nJ = Math.floor(eJ[0] / hJ),
            WJ = Math.floor(eJ[1] / hJ),
            xJ = Math.floor(eJ[2] / hJ);
          !JJ.isDrawn(nJ, WJ, xJ) && JJ.hasParts(nJ, WJ, xJ) && sJ.add(`${nJ},${WJ},${xJ}`)
        }
        if (WJ && JJ.occluders[nJ]) return;
        SJ = nJ
      }
    }

    function oP(JJ, ZJ) {
      return JJ.group - ZJ.group || JJ.nearest - ZJ.nearest
    }
    class Jx {
      constructor(JJ, ZJ) {
        this.device = JJ, this.mq = ZJ, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
      }
      createBuffer() {
        return this.device.createBuffer({
          label: "terrain-chunk-slots",
          size: this.data.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        })
      }
      allocate() {
        var JJ;
        const ZJ = null !== (JJ = this.free.pop()) && void 0 !== JJ ? JJ : this.next++;
        if (8 * ZJ >= this.data.length) {
          const JJ = new Float32Array(2 * this.data.length);
          JJ.set(this.data), this.data = JJ, this.words = new Uint32Array(JJ.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.mq()
        }
        return ZJ
      }
      release(JJ) {
        this.free.push(JJ)
      }
      set(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = 8 * JJ + Ne;
        this.data[nJ] = ZJ, this.data[nJ + 1] = cJ, this.data[nJ + 2] = eJ, this.setVisibility(JJ, sJ)
      }
      setVisibility(JJ, ZJ) {
        this.data[8 * JJ + ye] = ZJ, this.markDirty(JJ, JJ)
      }
      setFaces(JJ, ZJ, cJ) {
        const eJ = 8 * JJ;
        this.words[eJ + De] = ZJ, this.words[eJ + Be] = cJ, this.markDirty(JJ, JJ)
      }
      markDirty(JJ, ZJ) {
        this.dirtyMin = Math.min(this.dirtyMin, JJ), this.dirtyMax = Math.max(this.dirtyMax, ZJ)
      }
      flush() {
        if (this.dirtyMax < this.dirtyMin) return;
        this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
      }
    }
    const Zx = le,
      cx = !0;
    const ex = {
        arrayStride: 4,
        stepMode: "vertex",
        attributes: [{
          shaderLocation: Zx.packedLight,
          offset: 0,
          format: "float32"
        }]
      },
      sx = {
        srcFactor: "src-alpha",
        dstFactor: "one-minus-src-alpha",
        operation: "add"
      };
    class nx {
      constructor(JJ) {
        this.device = JJ, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.chunks = new Map, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(ke), this.dirLightUniforms = this.frameUniforms.subarray(Ge.dirLights, Ge.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, VZ.c)(), this.faceGroups = !0, this.visibilityGraph = cx, this.visCull = cx, this.visCheck = !1, this.visCullMinDistance = XP.f, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new Fx, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.QC = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new kP(JJ, ((JJ, ZJ) => this.recordsGroup(JJ, ZJ))), this.slots = new Jx(JJ, (() => {
          this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
        })), this.sceneLayout = AZ(JJ), this.frameLayout = JJ.createBindGroupLayout({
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
        }), this.frameBuffer = JJ.createBuffer({
          label: "terrain-frame",
          size: this.frameUniforms.byteLength,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = JJ.createSampler({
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
          bind: (JJ, ZJ) => this.createBinding(this.opaqueRenderable, ZJ, !1)
        }, this.transparentRenderable = {
          order: 200,
          isTransparent: !0,
          _worldCenter: [0, 0, 0],
          bind: (JJ, ZJ) => this.createBinding(this.transparentRenderable, ZJ, !0)
        }
      }
      retire() {
        this.geometry.retire()
      }
      installSceneDepth(JJ, ZJ) {
        this.sceneDepth = new dP(this.device, this.transparentRenderable, JJ, ZJ)
      }
      createFrameBindGroup() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
              buffer: null !== JJ && void 0 !== JJ ? JJ : this.slots.buffer
            }
          }, {
            binding: 3,
            resource: {
              buffer: null !== ZJ && void 0 !== ZJ ? ZJ : this.slots.buffer
            }
          }]
        })
      }
      recordsGroup(JJ, ZJ) {
        const cJ = null !== ZJ && void 0 !== ZJ ? ZJ : JJ;
        let eJ = this.recordsGroups.get(cJ);
        return eJ || (eJ = this.createFrameBindGroup(JJ, ZJ), this.recordsGroups.set(cJ, eJ)), eJ
      }
      setChunkMesh(JJ, ZJ, cJ) {
        var eJ;
        let sJ = this.chunks.get(JJ);
        sJ ? this.geometry.release(sJ) : (sJ = {
          mesh: JJ,
          slot: this.slots.allocate(),
          origin: [cJ[0], cJ[1], cJ[2]],
          material: null,
          vertices: null,
          lit: !1,
          faceCount: 0,
          vertexCount: 0,
          packed: !1,
          lostRemeshes: 0,
          lostRetryAt: 0,
          visibility: JJ.visibility,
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
        }, this.chunks.set(JJ, sJ), this.writeSlot(sJ)), sJ.material = JJ.material ? this.materialFor(JJ.material) : null, sJ.packed = !!ZJ.packedVertices, sJ.vertexCount = (0, bP.f)(ZJ), sJ.faceCount = sJ.vertexCount / 4;
        const nJ = null !== (eJ = ZJ.faceGroups) && void 0 !== eJ ? eJ : null;
        if (sJ.faceGroups = nJ, nJ) {
          const JJ = mP.l;
          sJ.planePX = nJ[JJ], sJ.planeNX = nJ[JJ + 1], sJ.planePY = nJ[JJ + 2], sJ.planeNY = nJ[JJ + 3], sJ.planePZ = nJ[JJ + 4], sJ.planeNZ = nJ[JJ + 5]
        }
        this.drawWhole(sJ), 0 !== sJ.faceCount && (this.geometry.set(sJ, ZJ) ? (sJ.packed && this.slots.setFaces(sJ.slot, sJ.vertices.start + sJ.faceCount, sJ.faceCount), ZJ.dC && this.setChunkMeshLight(JJ, ZJ.dC)) : this.warnOnce("tooBig", `Lite terrain: a chunk of ${sJ.vertexCount} vertices is more than a buffer may hold, and is left out.`))
      }
      setChunkMeshLight(JJ, ZJ) {
        const cJ = this.chunks.get(JJ);
        cJ && this.geometry.setLight(cJ, ZJ)
      }
      drawStats() {
        let JJ = this.transparent.length;
        for (const ZJ of this.opaqueBatches) JJ += ZJ.meshes.length;
        return {
          drawn: JJ,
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
      removeChunkMesh(JJ) {
        const ZJ = this.chunks.get(JJ);
        ZJ && (this.geometry.release(ZJ), this.slots.release(ZJ.slot), this.chunks.delete(JJ))
      }
      remeshLost(JJ, ZJ) {
        this.geometry.release(ZJ), ZJ.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** ZJ.lostRemeshes++);
        const cJ = JJ.Uh,
          [eJ, sJ, nJ] = cJ.veJ(ZJ.origin[0], ZJ.origin[1], ZJ.origin[2]),
          WJ = cJ.Nt.yt(eJ, sJ, nJ);
        WJ && (WJ.Kt = !0, WJ.Bt = !0, cJ.lt(WJ, !1))
      }
      chooseFaceRanges(JJ, ZJ, cJ) {
        const eJ = this.faceRanges;
        JJ.faceMask = cJ, JJ.rangeCount = (0, fP.o)(ZJ, cJ, eJ), JJ.first0 = eJ[0], JJ.count0 = eJ[1], JJ.first1 = eJ[2], JJ.count1 = eJ[3]
      }
      drawWhole(JJ) {
        JJ.faceMask = -1, JJ.faceEpoch = -1, JJ.rangeCount = 1, JJ.first0 = 0, JJ.count0 = JJ.faceCount
      }
      writeSlot(JJ) {
        const [ZJ, cJ, eJ] = this.originOffset;
        this.slots.set(JJ.slot, JJ.origin[0] - ZJ, JJ.origin[1] - cJ, JJ.origin[2] - eJ, JJ.visibility)
      }
      materialFor(JJ) {
        const ZJ = this.materials.get(JJ);
        if (ZJ) return ZJ;
        const cJ = HP(JJ);
        if (!cJ) return this.warnOnce(`material:${JJ.name}`, `Lite terrain cannot draw material "${JJ.name}"; its chunks are skipped.`), null;
        const {
          model: eJ,
          atlas: sJ,
          texture: nJ,
          animated: WJ,
          uniformData: PJ
        } = cJ, xJ = {
          id: this.materials.size,
          model: eJ,
          texture: nJ,
          animated: WJ,
          uniformData: PJ,
          uniformBuffer: this.device.createBuffer({
            label: `terrain-material-${JJ.name}`,
            size: PJ.byteLength,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          }),
          liquid: cJ.liquid,
          customRenderMat: cJ.customRenderMat,
          atlasCount: 0,
          J_: 0,
          atlasLayers: 0,
          bindGroup: null,
          bindGroupLayout: null,
          ready: Promise.resolve(),
          pipelineIds: [null, null, null, null]
        };
        return this.materials.set(JJ, xJ), this.device.queue.writeBuffer(xJ.uniformBuffer, 0, PJ), xJ.ready = this.createMaterialBindGroup(xJ, sJ).catch((ZJ => {
          console.error(`Lite terrain failed to load the textures of material "${JJ.name}"`, ZJ)
        })), xJ
      }
      materialLayout(JJ) {
        const ZJ = function(JJ) {
            const ZJ = ["uniforms"];
            if ("atlas" === JJ.texture) {
              JJ.animated && ZJ.push("animData"), ZJ.push("sampler");
              for (let cJ = 0; cJ < JJ.atlasCount; cJ++) ZJ.push("textureArray")
            } else "single" === JJ.texture && ZJ.push("sampler", "texture");
            return ZJ
          }(JJ),
          cJ = ZJ.join(",");
        let eJ = this.materialLayouts.get(cJ);
        if (!eJ) {
          const JJ = GPUShaderStage.FRAGMENT;
          eJ = this.device.createBindGroupLayout({
            label: `terrain-material-${cJ}`,
            entries: ZJ.map(((ZJ, cJ) => {
              switch (ZJ) {
                case "uniforms":
                  return {
                    binding: cJ, visibility: GPUShaderStage.VERTEX | JJ, buffer: {
                      type: "uniform"
                    }
                  };
                case "animData":
                  return {
                    binding: cJ, visibility: GPUShaderStage.VERTEX | JJ, buffer: {
                      type: "read-only-storage"
                    }
                  };
                case "sampler":
                  return {
                    binding: cJ, visibility: JJ, sampler: {
                      type: "filtering"
                    }
                  };
                case "texture":
                  return {
                    binding: cJ, visibility: JJ, texture: {
                      sampleType: "float",
                      viewDimension: "2d"
                    }
                  };
                case "textureArray":
                  return {
                    binding: cJ, visibility: JJ, texture: {
                      sampleType: "float",
                      viewDimension: "2d-array"
                    }
                  }
              }
            }))
          }), this.materialLayouts.set(cJ, eJ)
        }
        return eJ
      }
      async createMaterialBindGroup(JJ, ZJ) {
        const cJ = [{
          buffer: JJ.uniformBuffer
        }];
        if (ZJ) {
          const eJ = await ZZ(this.device, ZJ.sources);
          JJ.atlasCount = eJ.length, JJ.J_ = eJ[0].layerWidth, JJ.atlasLayers = eJ[0].layers, ZJ.animDataPerTex && cJ.push({
            buffer: mJ(this.device, Float32Array.from(ZJ.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
          }), cJ.push(this.sampler);
          for (const JJ of eJ) cJ.push(JJ.texture.createView({
            dimension: "2d-array"
          }))
        } else if ("single" === JJ.texture) {
          const {
            url: ZJ
          } = JJ.model.diffuseTexture.source, {
            pixels: eJ,
            width: sJ,
            height: nJ
          } = await JZ(ZJ);
          cJ.push(this.sampler), cJ.push(XJ(this.device, eJ, sJ, nJ, 1, `terrain-${ZJ}`).createView({
            dimension: "2d"
          }))
        }
        const eJ = this.materialLayout(this.programKey(JJ, !1));
        JJ.bindGroupLayout = eJ, JJ.bindGroup = this.device.createBindGroup({
          label: `terrain-material-${JJ.model.name}`,
          layout: eJ,
          entries: cJ.map(((JJ, ZJ) => ({
            binding: ZJ,
            resource: JJ
          })))
        })
      }
      programKey(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const eJ = cJ ? cJ.lighting : this.lighting,
          sJ = cJ ? cJ.QC : this.QC,
          nJ = {
            texture: JJ.texture,
            atlasCount: JJ.atlasCount,
            J_: JJ.J_,
            atlasLayers: JJ.atlasLayers,
            animated: JJ.animated,
            alphaTest: JJ.model.transparencyMode === EJ.n.alphaTest,
            lighting: eJ,
            dirLightCount: cJ ? cJ.dirLightCount : this.dirLightCount,
            packed: ZJ
          };
        if (!sJ) return nJ;
        const WJ = this.shaderPackFields(JJ, sJ),
          PJ = "atlas" === JJ.texture && JJ.model.transparencyMode === EJ.n.opaque && ae(WJ.packVariant);
        return {
          ...nJ,
          ...WJ,
          alphaTest: nJ.alphaTest || PJ
        }
      }
      shaderPackFields(JJ, ZJ) {
        const cJ = this.packVariant(JJ, ZJ);
        return void 0 === cJ ? Ee : {
          packVariant: cJ,
          liquid: JJ.liquid
        }
      }
      packVariant(JJ, ZJ) {
        return JJ.customRenderMat ? void 0 : function(JJ, ZJ) {
          const cJ = JJ ? JJ.defineFor(ZJ ? "liquid" : "terrain") : 0;
          return 0 === cJ ? void 0 : cJ
        }(ZJ, JJ.liquid)
      }
      isBlended(JJ) {
        return JJ.model.transparencyMode === EJ.n.alphaBlend
      }
      shaderModule(JJ, ZJ) {
        let cJ = this.modules.get(JJ);
        return cJ || (cJ = this.device.createShaderModule({
          label: ZJ,
          code: JJ
        }), this.modules.set(JJ, cJ)), cJ
      }
      pipelineFor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!JJ.bindGroupLayout) return null;
        if (!eJ) return this.pipelineOf(JJ, ZJ, cJ);
        const sJ = this.pipelineIdNow(JJ, ZJ, !0, cJ),
          nJ = this.pipelines.get(sJ);
        if (nJ) return nJ;
        const WJ = this.pipelineOf(JJ, ZJ, cJ);
        return WJ && void 0 === nJ && this.startPipeline(sJ, JJ, {
          ...this.programKey(JJ, ZJ),
          resting: eJ
        }, cJ), WJ
      }
      pipelineOf(JJ, ZJ, cJ) {
        const eJ = this.pipelineIdNow(JJ, ZJ, !1, cJ),
          sJ = this.pipelines.get(eJ);
        return void 0 !== sJ ? sJ : (this.startPipeline(eJ, JJ, this.programKey(JJ, ZJ), cJ), null)
      }
      pipelineIdNow(JJ, ZJ, cJ, eJ) {
        const {
          lighting: sJ,
          dirLightCount: nJ
        } = this, {
          transparencyMode: WJ,
          backFaceCulling: PJ
        } = JJ.model, xJ = this.packVariant(JJ, this.QC), FJ = (ZJ ? 2 : 0) + (cJ ? 1 : 0), iJ = JJ.pipelineIds[FJ];
        if (null !== iJ && iJ.lighting === sJ && iJ.dirLightCount === nJ && iJ.packVariant === xJ && iJ.transparencyMode === WJ && iJ.cull === PJ && iJ.atlasCount === JJ.atlasCount && iJ.J_ === JJ.J_ && iJ.atlasLayers === JJ.atlasLayers && iJ.colorFormat === eJ._colorFormat && iJ.depthStencilFormat === eJ._depthStencilFormat && iJ.sampleCount === eJ._sampleCount) return iJ.id;
        const hJ = this.programKey(JJ, ZJ),
          SJ = this.pipelineId(JJ, cJ ? {
            ...hJ,
            resting: cJ
          } : hJ, eJ);
        return JJ.pipelineIds[FJ] = {
          id: SJ,
          lighting: sJ,
          dirLightCount: nJ,
          packVariant: xJ,
          transparencyMode: WJ,
          cull: PJ,
          atlasCount: JJ.atlasCount,
          J_: JJ.J_,
          atlasLayers: JJ.atlasLayers,
          colorFormat: eJ._colorFormat,
          depthStencilFormat: eJ._depthStencilFormat,
          sampleCount: eJ._sampleCount
        }, SJ
      }
      pipelineId(JJ, ZJ, cJ) {
        return Wx(ZJ, this.isBlended(JJ), JJ.model.backFaceCulling, cJ)
      }
      pipelineBuild(JJ, ZJ, cJ) {
        var eJ;
        const sJ = this.pipelineId(JJ, ZJ, cJ);
        return null !== (eJ = this.builds.get(sJ)) && void 0 !== eJ ? eJ : this.startPipeline(sJ, JJ, ZJ, cJ)
      }
      startPipeline(JJ, ZJ, cJ, eJ) {
        var sJ;
        this.pipelines.set(JJ, null);
        const nJ = Te(cJ),
          WJ = this.isBlended(ZJ),
          PJ = this.shadowMask && eJ._depthStencilFormat ? function(JJ, ZJ, cJ, eJ) {
            if (void 0 === JJ.packVariant || JJ.liquid || ZJ) return "none";
            const sJ = (0, UZ.d)(JJ.packVariant);
            return null === sJ || void 0 === sJ || !sJ.sunShadow || !ne(sJ, cJ) || sJ.discards || JJ.alphaTest && ae(JJ.packVariant) ? "none" : eJ ? "edge" : "plain"
          }(cJ, WJ, !!this.sunShadow, eJ._sampleCount > 1) : "none";
        let xJ;
        try {
          xJ = oe(cJ, !!this.sunShadow, PJ)
        } catch (gJ) {
          if (!Ve(cJ)) throw gJ;
          return this.failedPackBuild(JJ, cJ, nJ, gJ)
        }
        const FJ = this.shaderModule(xJ, nJ),
          iJ = [];
        cJ.packed || (iJ.push(function(JJ, ZJ) {
          const cJ = [{
            shaderLocation: Zx.position,
            offset: mZ.f.Ws,
            format: "float32x3"
          }, {
            shaderLocation: Zx.normal,
            offset: mZ.f.normalOffset,
            format: "snorm8x4"
          }, {
            shaderLocation: Zx.color,
            offset: mZ.f.colorOffset,
            format: "unorm8x4"
          }];
          return JJ && cJ.push({
            shaderLocation: Zx.uv,
            offset: mZ.f.uvOffset,
            format: "float32x2"
          }), ZJ && cJ.push({
            shaderLocation: Zx.blockFlagWords,
            offset: mZ.f.normalOffset,
            format: "uint32x2"
          }), {
            arrayStride: mZ.f.strideWithoutAtlas,
            stepMode: "vertex",
            attributes: cJ
          }
        }("none" !== cJ.texture, Ve(cJ))), cJ.lighting && iJ.push(ex));
        const hJ = ZJ.model.backFaceCulling,
          SJ = {
            label: nJ,
            layout: this.device.createPipelineLayout({
              bindGroupLayouts: [this.sceneLayout, this.frameLayout, ZJ.bindGroupLayout, ...Un(this.device, cJ, !!this.sunShadow, "none" !== PJ)]
            }),
            vertex: {
              module: FJ,
              entryPoint: "mainVertex",
              buffers: iJ
            },
            fragment: qZ({
              module: FJ,
              entryPoint: "mainFragment"
            }, eJ, WJ ? sx : null),
            depthStencil: eJ._depthStencilFormat ? {
              format: eJ._depthStencilFormat,
              depthCompare: null !== (sJ = eJ._depthCompare) && void 0 !== sJ ? sJ : bZ,
              depthWriteEnabled: !0
            } : void 0,
            multisample: {
              count: eJ._sampleCount
            },
            primitive: {
              topology: "triangle-list",
              frontFace: "ccw",
              cullMode: hJ ? "back" : "none"
            }
          },
          RJ = cJ.resting ? 0 : 1;
        this.compiling += RJ;
        const CJ = "none" === PJ ? this.device.createRenderPipelineAsync(SJ) : this.startMaskPipelines(FJ, SJ, "edge" === PJ);
        CJ.then((ZJ => {
          this.compiling -= RJ, this.pipelines.set(JJ, ZJ)
        }), (JJ => {
          this.compiling -= RJ, console.error(`Lite terrain pipeline ${nJ} failed`, JJ), rP(this.device, cJ, nJ, FJ, JJ)
        }));
        const tJ = {
          name: nJ,
          module: FJ,
          built: CJ
        };
        return this.builds.set(JJ, tJ), tJ
      }
      startMaskPipelines(JJ, ZJ, cJ) {
        const eJ = ZJ.depthStencil,
          sJ = this.device.createRenderPipelineAsync(cJ ? ZJ : {
            ...ZJ,
            depthStencil: {
              ...eJ,
              depthCompare: "equal",
              depthWriteEnabled: !1
            }
          }),
          nJ = this.device.createRenderPipelineAsync({
            ...ZJ,
            label: `${ZJ.label}-prepass`,
            fragment: {
              module: JJ,
              entryPoint: "prepassFragment",
              targets: [{
                format: MP
              }]
            },
            multisample: {
              count: 1
            }
          });
        return Promise.all([sJ, nJ]).then((JJ => {
          let [ZJ, cJ] = JJ;
          return this.prepassOf.set(ZJ, cJ), this.maskPipelines++, ZJ
        }))
      }
      failedPackBuild(JJ, ZJ, cJ, eJ) {
        console.error(`Lite terrain pipeline ${cJ} failed`, eJ), rP(this.device, ZJ, cJ, null, eJ);
        const sJ = Promise.reject(eJ);
        sJ.catch((() => {}));
        const nJ = {
          name: cJ,
          module: null,
          built: sJ
        };
        return this.builds.set(JJ, nJ), nJ
      }
      checkShaderPack(JJ) {
        return yP(JJ, {
          device: this.device,
          target: this.target,
          material: JJ => this.materialFor(JJ),
          programKey: (JJ, ZJ, cJ) => this.programKey(JJ, ZJ, cJ),
          pipelineBuild: (JJ, ZJ, cJ) => this.pipelineBuild(JJ, ZJ, cJ)
        })
      }
      createBinding(JJ, ZJ, cJ) {
        return this.target = ZJ, {
          renderable: JJ,
          pipeline: vZ(this.device, ZJ),
          draw: JJ => {
            this.geometry.setDrawing(!0);
            try {
              return cJ ? this.drawTransparent(JJ, ZJ) : this.drawOpaque(JJ, ZJ)
            } finally {
              this.geometry.setDrawing(!1)
            }
          }
        }
      }
      prepare(JJ, ZJ) {
        var cJ, eJ, sJ, nJ;
        const {
          mS: WJ
        } = JJ;
        this.lighting = JJ.Wg;
        const PJ = (0, AP.w)(ZJ);
        this.dirLightCount = Math.min(PJ, 4), this.QC = null !== (cJ = WJ.QC) && void 0 !== cJ ? cJ : null, PJ > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(JJ, ZJ), this.animateMaterials(ZJ.animTick);
        const xJ = WJ.hR,
          FJ = xJ[0] !== this.originOffset[0] || xJ[1] !== this.originOffset[1] || xJ[2] !== this.originOffset[2];
        FJ && (this.originOffset[0] = xJ[0], this.originOffset[1] = xJ[1], this.originOffset[2] = xJ[2]);
        const iJ = ZJ.eye;
        this.eye[0] = iJ[0], this.eye[1] = iJ[1], this.eye[2] = iJ[2], this.writeShaderPackInputs();
        const hJ = ZJ.projectionMatrix,
          SJ = 0 === hJ[15];
        let RJ = 0;
        (FJ || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
        let {
          faceEpoch: CJ
        } = this;
        zZ(this.transparentRenderable._worldCenter, ZJ, HZ), this.resetBatches(SJ), this.transparent.length = 0, this.unlit.length = 0;
        const tJ = WJ.Uh.dh,
          gJ = tJ / 2 * Math.sqrt(3);
        let pJ = 0;
        const qJ = !!this.QC && He(this.QC.defineFor("liquid"));
        let jJ = !1;
        const IJ = null !== (eJ = null === (sJ = WJ.OE) || void 0 === sJ ? void 0 : sJ.visibility) && void 0 !== eJ ? eJ : null,
          wJ = this.visCull && SJ && 0 === this.compiling && null !== IJ && WJ.Uh.IsJ[0] >= this.visCullMinDistance ? this.target : null,
          LJ = this.visPassable,
          AJ = this.visCandidates,
          bJ = this.visCandidateBatches;
        LJ.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
        let EJ = 0;
        this.visCulledParts = 0, this.visCulledTriangles = 0;
        let HJ = 0;
        const aJ = (JJ, cJ) => {
          if (!cJ) return this.transparent.push(JJ), void(HJ += 2 * JJ.faceCount);
          if (null !== JJ.faceGroups && cJ.faceCull) {
            if (0 === RJ && (RJ = (0, fP.d)(hJ, ZJ.renderWidth, ZJ.renderHeight), RJ !== this.faceFocalPx && (this.faceFocalPx = RJ, CJ = ++this.faceEpoch)), JJ.faceEpoch !== CJ) {
              JJ.faceEpoch = CJ;
              const ZJ = Math.sqrt(JJ.distance) + gJ,
                cJ = (0, fP.j)(JJ.planePX, JJ.planeNX, JJ.planePY, JJ.planeNY, JJ.planePZ, JJ.planeNZ, this.eye[0] - (JJ.origin[0] - this.originOffset[0]), this.eye[1] - (JJ.origin[1] - this.originOffset[1]), this.eye[2] - (JJ.origin[2] - this.originOffset[2]), (0, fP.h)(ZJ, RJ));
              cJ !== JJ.faceMask && this.chooseFaceRanges(JJ, JJ.faceGroups, cJ)
            }
            if (0 === JJ.rangeCount) return
          } else - 1 !== JJ.faceMask && this.drawWhole(JJ);
          cJ.meshes.push(JJ), HJ += 2 * ((JJ.rangeCount > 0 ? JJ.count0 : 0) + (JJ.rangeCount > 1 ? JJ.count1 : 0))
        };
        for (const zJ of this.chunks.values()) {
          FJ && this.writeSlot(zJ);
          const JJ = zJ.mesh.visibility;
          JJ !== zJ.visibility && (zJ.visibility = JJ, this.slots.setVisibility(zJ.slot, JJ));
          const {
            material: cJ
          } = zJ;
          this.geometry.lost(zJ) && performance.now() >= zJ.lostRetryAt && this.remeshLost(WJ, zJ);
          const eJ = !(null === cJ || void 0 === cJ || !cJ.bindGroup) && this.geometry.backed(zJ),
            sJ = eJ && this.lighting && !zJ.vertices.page.twin;
          if (wJ && (Number.isNaN(zJ.key) && (zJ.ci = Math.floor(zJ.origin[0] / tJ), zJ.cj = Math.floor(zJ.origin[1] / tJ), zJ.ck = Math.floor(zJ.origin[2] / tJ), zJ.key = (0, UP.i)(zJ.ci, zJ.cj, zJ.ck)), (!eJ || JJ < 1 || sJ || !this.batchDraws(cJ, zJ.packed, wJ)) && this.visSeeThrough(zJ, wJ) && LJ.add(zJ.key)), !eJ) continue;
          sJ || (zJ.lostRemeshes = 0);
          const nJ = zJ.origin[0] - this.originOffset[0],
            PJ = zJ.origin[1] - this.originOffset[1],
            xJ = zJ.origin[2] - this.originOffset[2];
          if (!(0, hP.e)(ZJ.frustum, nJ, PJ, xJ, tJ)) continue;
          const iJ = nJ + tJ / 2 - this.eye[0],
            hJ = PJ + tJ / 2 - this.eye[1],
            RJ = xJ + tJ / 2 - this.eye[2];
          if (zJ.distance = iJ * iJ + hJ * hJ + RJ * RJ, this.lighting && !zJ.lit && (pJ = Math.max(pJ, zJ.vertexCount), this.unlit.push(zJ)), sJ) continue;
          const CJ = this.isBlended(cJ) ? null : this.batchFor(cJ, zJ.packed, zJ.vertices.page, 1 === JJ, SJ);
          wJ ? (AJ[EJ] = zJ, bJ[EJ++] = CJ) : aJ(zJ, CJ)
        }
        const vJ = wJ ? this.sweepVisibility(JJ, ZJ, IJ) : null;
        null === (nJ = (0, un.A)(WJ)) || void 0 === nJ || nJ.update(ZJ.frustum, this.originOffset, tJ, vJ);
        for (let zJ = 0; zJ < EJ; zJ++) {
          const JJ = AJ[zJ];
          !vJ || vJ.isDrawn(JJ.ci, JJ.cj, JJ.ck) ? aJ(JJ, bJ[zJ]) : (this.visCulledParts++, this.visCulledTriangles += 2 * JJ.faceCount)
        }
        for (const zJ of this.transparent) jJ ||= qJ && zJ.material.liquid && !zJ.material.customRenderMat;
        this.submittedTriangles = HJ, vJ && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(JJ, ZJ, vJ)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(jJ) : jJ && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && pJ > 0 && this.geometry.lightFullSky(this.unlit, pJ);
        for (const zJ of this.opaqueBatches) this.chunkSorter.sort(zJ.meshes, 1) || zJ.meshes.sort(Px);
        this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(xx)
      }
      sweepVisibility(JJ, ZJ, cJ) {
        const {
          Uh: eJ
        } = JJ.mS, sJ = eJ.dh, nJ = this.visPassable, WJ = this.eye[0] + this.originOffset[0], PJ = this.eye[1] + this.originOffset[1], xJ = this.eye[2] + this.originOffset[2];
        if (!cJ.eyeClear(WJ, PJ, xJ, ZJ.near, ZJ.projectionMatrix, eJ)) return null;
        const [FJ, iJ] = eJ.IsJ, hJ = cJ.update(WJ, PJ, xJ, sJ, FJ, iJ, nJ);
        return this.visSweeps = cJ.sweeps, hJ ? cJ : null
      }
      visSeeThrough(JJ, ZJ) {
        const {
          material: cJ
        } = JJ;
        return (!cJ || !this.isBlended(cJ)) && (JJ.mesh.visibility < 1 || !(null !== cJ && void 0 !== cJ && cJ.bindGroup) || JJ.faceCount > 0 && (!this.geometry.backed(JJ) || this.lighting && !JJ.vertices.page.twin) || !this.batchDraws(cJ, JJ.packed, ZJ))
      }
      batchDraws(JJ, ZJ, cJ) {
        var eJ;
        const sJ = ZJ ? 2 : 0;
        if (JJ === this.visDrawsMaterial && function(JJ, ZJ) {
            return 0 !== (JJ & 1 << ZJ)
          }(this.visDrawsBits, sJ)) return 0 !== (this.visDrawsBits & 2 << sJ);
        let nJ = null !== (eJ = this.visBatchDraws.get(JJ)) && void 0 !== eJ ? eJ : 0;
        if (!(nJ & 1 << sJ)) {
          nJ |= 1 << sJ | (!!JJ.bindGroupLayout && this.canDraw(JJ, ZJ) && !!this.pipelines.get(this.pipelineIdNow(JJ, ZJ, !1, cJ)) ? 2 << sJ : 0), this.visBatchDraws.set(JJ, nJ)
        }
        return this.visDrawsMaterial = JJ, this.visDrawsBits = nJ, 0 !== (nJ & 2 << sJ)
      }
      runVisCheck(JJ, ZJ, cJ) {
        const {
          mS: eJ
        } = JJ, {
          Uh: sJ
        } = eJ, nJ = sJ.dh, WJ = new Set;
        for (const RJ of this.chunks.values()) WJ.add(RJ.key);
        const PJ = Ds.Matrix.FromArray(ZJ.viewProjectionMatrix).invert(),
          [xJ, FJ, iJ] = this.originOffset,
          hJ = new Ds.Jt,
          SJ = function(JJ, ZJ, cJ, eJ) {
            const sJ = new Set;
            for (let nJ = 0; nJ < 27; nJ++)
              for (let WJ = 0; WJ < 48; WJ++) {
                const PJ = cJ((WJ + .5) / 48 * 2 - 1, (nJ + .5) / 27 * 2 - 1);
                TP(JJ, ZJ, [PJ[0] - ZJ[0], PJ[1] - ZJ[1], PJ[2] - ZJ[2]], eJ, sJ)
              }
            return sJ
          }({
            yB: (JJ, ZJ, cJ) => sJ.yB(JJ, ZJ, cJ),
            occluders: cJ.occluders,
            opaque: cJ.opaque,
            kh: nJ,
            isDrawn: (JJ, ZJ, eJ) => cJ.isDrawn(JJ, ZJ, eJ),
            hasParts: (JJ, ZJ, cJ) => WJ.has((0, UP.i)(JJ, ZJ, cJ))
          }, [this.eye[0] + xJ, this.eye[1] + FJ, this.eye[2] + iJ], ((JJ, ZJ) => (Ds.Jt.TransformCoordinatesFromFloatsToRef(JJ, ZJ, .5, PJ, hJ), [hJ.x + xJ, hJ.y + FJ, hJ.z + iJ])), (sJ.IsJ[0] + 1) * nJ);
        this.visViolations = SJ.size;
        for (const RJ of SJ) this.warnOnce(`vis:${RJ}`, `Lite terrain cave culling skipped chunk ${RJ}, which a ray from the eye reaches.`)
      }
      writeShaderPackInputs() {
        var JJ;
        null !== (JJ = this.QC) && void 0 !== JJ && JJ.isRunning() && (this.shaderPackInputs ??= new Tn(this.device, this.QC.textureLayers(), this.sunShadow), this.shaderPackInputs.write(this.QC, this.eye, this.lighting))
      }
      bindShaderPackInputs(JJ, ZJ, cJ) {
        var eJ, sJ, nJ, WJ;
        let PJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const xJ = this.packVariant(ZJ, cJ);
        if (void 0 === xJ) return;
        this.shaderPackInputs || (this.shaderPackInputs = new Tn(this.device, cJ.textureLayers(), this.sunShadow), this.shaderPackInputs.write(cJ, this.eye, this.lighting));
        const FJ = He(xJ) ? null !== (eJ = null === (sJ = this.sceneDepth) || void 0 === sJ ? void 0 : sJ.view) && void 0 !== eJ ? eJ : this.standIn() : null,
          iJ = PJ ? null !== (nJ = null === (WJ = this.shadowMask) || void 0 === WJ ? void 0 : WJ.view) && void 0 !== nJ ? nJ : this.standIn() : null;
        this.shaderPackInputs.bind(JJ, FJ, Xn(xJ, !!this.sunShadow), iJ)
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
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.shaderPackInputs) || void 0 === ZJ ? void 0 : ZJ.bindGroupFor(null, !0)) && void 0 !== JJ ? JJ : null
      }
      resetBatches(JJ) {
        const ZJ = this.opaqueBatches;
        let cJ = 0;
        for (const eJ of ZJ) eJ.meshes.length > 0 && (eJ.meshes.length = 0, eJ.faceCull = this.batchFaceCull(eJ.material, JJ), ZJ[cJ++] = eJ);
        ZJ.length = cJ
      }
      orderBatches() {
        const JJ = this.opaqueBatches;
        for (let ZJ = 0; ZJ < JJ.length; ZJ++) {
          const cJ = JJ[ZJ];
          cJ.group = ZJ;
          for (let eJ = 0; eJ < ZJ; eJ++) {
            const ZJ = JJ[eJ];
            if (ZJ.material === cJ.material && ZJ.packed === cJ.packed) {
              cJ.group = ZJ.group;
              break
            }
          }
          cJ.nearest = cJ.meshes.length > 0 ? cJ.meshes[0].distance : 1 / 0
        }
        JJ.sort(oP)
      }
      batchFor(JJ, ZJ, cJ, eJ, sJ) {
        for (const WJ of this.opaqueBatches)
          if (WJ.material === JJ && WJ.packed === ZJ && WJ.page === cJ && WJ.resting === eJ) return WJ;
        const nJ = {
          material: JJ,
          packed: ZJ,
          page: cJ,
          resting: eJ,
          meshes: [],
          group: 0,
          nearest: 0,
          faceCull: this.batchFaceCull(JJ, sJ)
        };
        return this.opaqueBatches.push(nJ), nJ
      }
      batchFaceCull(JJ, ZJ) {
        return !(!ZJ || !(0, mP.o)(JJ.model)) && (!this.QC || ! function(JJ) {
          var ZJ;
          return !(null === (ZJ = (0, UZ.d)(JJ)) || void 0 === ZJ || !ZJ.movesVertices)
        }(this.packVariant(JJ, this.QC)))
      }
      writeFrameUniforms(JJ, ZJ) {
        const cJ = this.frameUniforms,
          eJ = Ge;
        if ((0, AP.z)(JJ, cJ), cJ[eJ.fogInfos] = ZJ.fogEnabled ? ZJ.fogMode : 0, cJ[eJ.fogInfos + 1] = ZJ.fogStart, cJ[eJ.fogInfos + 2] = ZJ.fogEnd, cJ[eJ.fogInfos + 3] = ZJ.fogDensity, cJ.set(ZJ.fogColour, eJ.fogColour), cJ[eJ.outputHeight] = ZJ.renderHeight, cJ.set(ZJ.ambientColour, eJ.sceneAmbient), (0, AP.v)(ZJ, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
          const ZJ = (0, bP.j)(JJ.bt, JJ.mC, JJ.fC);
          for (let JJ = 0; JJ < 4; JJ++) cJ[eJ.aoLevels + JJ] = ZJ[JJ] / 255;
          this.aoLevelsWritten = !0
        }
        this.device.queue.writeBuffer(this.frameBuffer, 0, cJ)
      }
      animateMaterials(JJ) {
        const ZJ = de.anim;
        for (const cJ of this.materials.values()) cJ.animated && (cJ.uniformData[ZJ] = JJ, this.device.queue.writeBuffer(cJ.uniformBuffer, 4 * ZJ, cJ.uniformData, ZJ, 1))
      }
      canDraw(JJ, ZJ) {
        return !("atlas" === JJ.texture && !ZJ) || (this.warnOnce(`stride:${JJ.id}`, `Lite terrain: material "${JJ.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
      }
      drawOpaque(JJ, ZJ) {
        let cJ = 0;
        JJ.setBindGroup(1, this.frameBindGroup);
        for (const eJ of this.opaqueBatches) {
          if (!eJ.meshes.length || !this.canDraw(eJ.material, eJ.packed)) continue;
          const sJ = this.pipelineFor(eJ.material, eJ.packed, ZJ, eJ.resting);
          sJ && (JJ.setPipeline(sJ), JJ.setBindGroup(2, eJ.material.bindGroup), this.QC && this.bindShaderPackInputs(JJ, eJ.material, this.QC, this.prepassOf.has(sJ)), cJ += this.drawBatch(JJ, eJ))
        }
        return cJ
      }
      get readsMask() {
        return this.maskPipelines > 0
      }
      drawPrepass(JJ, ZJ, cJ) {
        const eJ = this.target,
          sJ = this.QC;
        if (!eJ || !sJ || 0 === this.maskPipelines) return 0;
        let nJ = 0,
          WJ = null;
        this.geometry.setDrawing(!0);
        try {
          for (const PJ of this.opaqueBatches) {
            if (!PJ.meshes.length || !this.canDraw(PJ.material, PJ.packed)) continue;
            const xJ = this.pipelineFor(PJ.material, PJ.packed, eJ, PJ.resting),
              FJ = xJ && this.prepassOf.get(xJ);
            FJ && (WJ || (WJ = JJ.beginRenderPass(ZJ), WJ.setBindGroup(0, cJ), WJ.setBindGroup(1, this.frameBindGroup)), WJ.setPipeline(FJ), WJ.setBindGroup(2, PJ.material.bindGroup), this.bindShaderPackInputs(WJ, PJ.material, sJ, !0), nJ += this.drawBatch(WJ, PJ))
          }
        } finally {
          var PJ;
          null === (PJ = WJ) || void 0 === PJ || PJ.end(), this.geometry.setDrawing(!1)
        }
        return nJ
      }
      drawBatch(JJ, ZJ) {
        let cJ = 0;
        for (const eJ of ZJ.meshes) {
          const {
            rangeCount: ZJ
          } = eJ;
          ZJ > 0 && (cJ += this.geometry.draw(JJ, eJ, this.lighting, eJ.first0, eJ.count0), ZJ > 1 && (cJ += this.geometry.draw(JJ, eJ, this.lighting, eJ.first1, eJ.count1)))
        }
        return cJ
      }
      drawTransparent(JJ, ZJ) {
        let cJ = 0,
          eJ = null,
          sJ = null;
        JJ.setBindGroup(1, this.frameBindGroup);
        for (const nJ of this.transparent) {
          const WJ = nJ.material;
          if (!this.canDraw(WJ, nJ.packed)) continue;
          const PJ = this.pipelineFor(WJ, nJ.packed, ZJ);
          PJ && (PJ !== eJ && (JJ.setPipeline(PJ), eJ = PJ, this.QC && this.bindShaderPackInputs(JJ, WJ, this.QC)), WJ !== sJ && (JJ.setBindGroup(2, WJ.bindGroup), sJ = WJ), cJ += this.geometry.draw(JJ, nJ, this.lighting))
        }
        return cJ
      }
    }

    function Wx(JJ, ZJ, cJ, eJ) {
      return `${Te(JJ)}|${JJ.atlasLayers}|${JJ.J_}|${ZJ}|${cJ}|${eJ._colorFormat}|${eJ._depthStencilFormat}|${eJ._sampleCount}`
    }

    function Px(JJ, ZJ) {
      return JJ.distance - ZJ.distance
    }

    function xx(JJ, ZJ) {
      return ZJ.distance - JJ.distance
    }
    class Fx {
      constructor() {
        this.left = []
      }
      sort(JJ, ZJ) {
        for (let cJ = 0; cJ < JJ.length; cJ++) {
          const ZJ = JJ[cJ].distance;
          if (ZJ - ZJ !== 0) return !1
        }
        return this.sortRange(JJ, 0, JJ.length, ZJ), !0
      }
      sortRange(JJ, ZJ, cJ, eJ) {
        if (cJ - ZJ <= 16) {
          for (let sJ = ZJ + 1; sJ < cJ; sJ++) {
            const cJ = JJ[sJ],
              nJ = eJ * cJ.distance;
            let WJ = sJ - 1;
            for (; WJ >= ZJ && eJ * JJ[WJ].distance > nJ; WJ--) JJ[WJ + 1] = JJ[WJ];
            JJ[WJ + 1] = cJ
          }
          return
        }
        const sJ = ZJ + cJ >>> 1;
        if (this.sortRange(JJ, ZJ, sJ, eJ), this.sortRange(JJ, sJ, cJ, eJ), eJ * JJ[sJ - 1].distance <= eJ * JJ[sJ].distance) return;
        const {
          left: nJ
        } = this, WJ = sJ - ZJ;
        for (let iJ = 0; iJ < WJ; iJ++) nJ[iJ] = JJ[ZJ + iJ];
        let PJ = 0,
          xJ = sJ,
          FJ = ZJ;
        for (; PJ < WJ && xJ < cJ;) JJ[FJ++] = eJ * JJ[xJ].distance < eJ * nJ[PJ].distance ? JJ[xJ++] : nJ[PJ++];
        for (; PJ < WJ;) JJ[FJ++] = nJ[PJ++]
      }
    }
    const ix = Math.ceil(102);

    function hx(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ZJ;
      const nJ = Math.min(ZJ, cJ),
        WJ = new Uint32Array(Lc(eJ));
      for (let PJ = 0; PJ < eJ; PJ++) {
        const ZJ = Math.floor(PJ * nJ / eJ),
          cJ = Math.max(ZJ + 1, Math.floor((PJ + 1) * nJ / eJ));
        for (let xJ = 0; xJ < eJ; xJ++) {
          const FJ = Math.floor(xJ * nJ / eJ),
            iJ = Math.max(FJ + 1, Math.floor((xJ + 1) * nJ / eJ));
          let hJ = 0;
          for (let eJ = ZJ; eJ < cJ; eJ++)
            for (let ZJ = FJ; ZJ < iJ; ZJ++) JJ[eJ * sJ + ZJ] >= ix && hJ++;
          if (2 * hJ >= (cJ - ZJ) * (iJ - FJ)) {
            const JJ = xJ + eJ * PJ;
            WJ[JJ >>> 5] |= 1 << (31 & JJ)
          }
        }
      }
      return WJ
    }

    function Sx(JJ) {
      return Math.max(1, Math.min(16, JJ))
    }
    class Rx {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
        this.sink = JJ, this.loadTexture = ZJ, this.warn = cJ, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
      }
      update(JJ, ZJ) {
        return (JJ.Qy !== this.builtVersion || this.blockCaster.length !== ZJ) && (this.build(JJ, ZJ), !0)
      }
      build(JJ, ZJ) {
        this.builtVersion = JJ.Qy;
        const cJ = new Uint16Array(ZJ),
          eJ = new Map;
        for (let sJ = 1; sJ < ZJ; sJ++) {
          const ZJ = this.classify(JJ, sJ, eJ);
          if (null === ZJ || ZJ === pc) {
            cJ[sJ] = null === ZJ ? 0 : pc;
            continue
          }
          let nJ = this.byKey.get(ZJ.key);
          void 0 === nJ && (nJ = this.allocate(ZJ), this.byKey.set(ZJ.key, nJ)), cJ[sJ] = nJ
        }
        this.blockCaster = cJ, this.pending = Promise.all(this.loads).then((() => {}))
      }
      option(JJ, ZJ) {
        const cJ = JJ.A_[ZJ];
        if ("function" !== typeof cJ) return cJ;
        try {
          return cJ()
        } catch (eJ) {
          return this.warnOnce(`Sun shadows: no caster option for block ${ZJ}: ${eJ instanceof Error?eJ.message:String(eJ)}`), null
        }
      }
      classify(JJ, ZJ, cJ) {
        const eJ = this.option(JJ, ZJ);
        if ("none" === eJ) return null;
        if (eJ && eJ.planes.length > 0) {
          const JJ = eJ.planes.slice(0, 4);
          return {
            kind: "planes",
            key: `planes:${JSON.stringify(JJ)}`,
            planes: JJ
          }
        }
        if (JJ.DR[ZJ]) return null;
        const sJ = JJ.rR[ZJ] ? JJ.Uy(ZJ) : null;
        if (sJ && sJ.length >= 6) {
          const JJ = function(JJ) {
            const ZJ = new Uint32Array(16);
            for (let cJ = 0; cJ + 6 <= JJ.length; cJ += 6) {
              const eJ = [0, 1, 2].map((ZJ => Math.max(0, Math.ceil(8 * JJ[cJ + ZJ] - .5)))),
                sJ = [0, 1, 2].map((ZJ => Math.min(7, Math.floor(8 * JJ[cJ + ZJ + 3] - .5))));
              for (let JJ = eJ[2]; JJ <= sJ[2]; JJ++)
                for (let cJ = eJ[1]; cJ <= sJ[1]; cJ++)
                  for (let nJ = eJ[0]; nJ <= sJ[0]; nJ++) {
                    const eJ = nJ + 8 * (cJ + 8 * JJ);
                    ZJ[eJ >>> 5] |= 1 << (31 & eJ)
                  }
            }
            return ZJ
          }(sJ);
          return function(JJ) {
            return JJ.every((JJ => 4294967295 === JJ))
          }(JJ) ? pc : JJ.every((JJ => 0 === JJ)) ? null : {
            kind: "shape",
            key: `shape:${JJ.join(",")}`,
            mask: JJ
          }
        }
        if (JJ.Yz[ZJ] || !JJ.Et[ZJ]) return null;
        const nJ = [0, 1, 2, 3, 4, 5].map((eJ => {
          const sJ = JJ.Ht[6 * ZJ + eJ];
          let nJ = cJ.get(sJ);
          return void 0 === nJ && (nJ = function(JJ) {
            if (!JJ || JJ.ut) return null;
            const {
              o9: ZJ,
              J_: cJ,
              N9: eJ
            } = JJ;
            if (!ZJ || !cJ || !(cJ > 0) || void 0 === eJ || !(eJ >= 0)) return null;
            const sJ = ZJ[0],
              nJ = cJ * cJ * 4;
            if (!sJ || sJ.byteLength < nJ) return null;
            const WJ = Math.floor(sJ.byteLength / nJ),
              PJ = ZJ[Math.floor(eJ / WJ)];
            if (!PJ) return null;
            const xJ = new Uint8Array(PJ.buffer, PJ.byteOffset, PJ.byteLength),
              FJ = eJ % WJ * nJ;
            if (FJ + nJ > xJ.length) return null;
            const iJ = new Uint8Array(cJ * cJ);
            let hJ = !1;
            for (let SJ = 0; SJ < iJ.length; SJ++) iJ[SJ] = xJ[FJ + 4 * SJ + 3], hJ ||= iJ[SJ] < ix;
            return hJ ? {
              alpha: iJ,
              width: cJ
            } : null
          }(JJ.Yt(sJ)), cJ.set(sJ, nJ)), nJ
        }));
        if (nJ.every((JJ => null === JJ))) return pc;
        const WJ = Sx(Math.max(...nJ.map((JJ => {
            var ZJ;
            return null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.width) && void 0 !== ZJ ? ZJ : 1
          })))),
          PJ = new Uint32Array(Lc(WJ)).fill(4294967295),
          xJ = nJ.map((JJ => null === JJ ? PJ : hx(JJ.alpha, JJ.width, JJ.width, WJ)));
        return {
          kind: "cutout",
          key: `cutout:${WJ}:${xJ.map((JJ=>JJ.join(","))).join("|")}`,
          size: WJ,
          faces: xJ
        }
      }
      allocate(JJ) {
        if (this.nextCaster >= Ac) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
        const ZJ = this.nextCaster++;
        if (this.writeCaster(ZJ, qc, 0, 0, 0), "shape" === JJ.kind) {
          const cJ = this.allocateMask(JJ.mask.length);
          cJ >= 0 && (this.sink(cJ, JJ.mask), this.writeCaster(ZJ, jc, cJ, 0, 8))
        } else if ("cutout" === JJ.kind) {
          const cJ = Lc(JJ.size),
            eJ = this.allocateMask(6 * cJ);
          if (eJ >= 0) {
            const sJ = new Uint32Array(6 * cJ);
            JJ.faces.forEach(((JJ, ZJ) => {
              sJ.set(JJ, ZJ * cJ)
            })), this.sink(eJ, sJ), this.writeCaster(ZJ, wc, eJ, 0, JJ.size)
          }
        } else this.planesLoading++, this.loads.push(this.loadPlanes(ZJ, JJ.planes).finally((() => {
          this.planesLoading--
        })));
        return ZJ
      }
      async loadPlanes(JJ, ZJ) {
        const cJ = await Promise.all(ZJ.map((JJ => this.texture(JJ.texture))));
        if (cJ.some((JJ => null === JJ))) return;
        const eJ = cJ,
          sJ = Sx(Math.max(...eJ.map((JJ => Math.min(JJ.width, JJ.height))))),
          nJ = Lc(sJ),
          WJ = this.allocateMask(ZJ.length * (4 + nJ));
        if (WJ < 0) return;
        const PJ = new Uint32Array(ZJ.length * (4 + nJ)),
          xJ = 4 * ZJ.length;
        ZJ.forEach(((JJ, ZJ) => {
          const cJ = WJ + xJ + ZJ * nJ;
          PJ.set(function(JJ, ZJ) {
            const [cJ, eJ] = JJ.tangent, sJ = Math.hypot(cJ, eJ) || 1, nJ = cJ / sJ, WJ = eJ / sJ, PJ = JJ.centre[0] * WJ - JJ.centre[1] * nJ, xJ = new Uint32Array(4);
            return new Float32Array(xJ.buffer, 0, 3).set([nJ, WJ, PJ]), xJ[3] = ZJ, xJ
          }(JJ, cJ), 4 * ZJ), PJ.set(hx(eJ[ZJ].alpha, eJ[ZJ].width, eJ[ZJ].height, sJ), xJ + ZJ * nJ)
        })), this.sink(WJ, PJ), this.writeCaster(JJ, Ic, WJ, ZJ.length, sJ)
      }
      texture(JJ) {
        let ZJ = this.textures.get(JJ);
        return ZJ || (ZJ = this.loadTexture(JJ).catch((ZJ => (this.warn(`Sun shadows: no mask for ${JJ}: ${ZJ instanceof Error?ZJ.message:String(ZJ)}`), null))), this.textures.set(JJ, ZJ)), ZJ
      }
      allocateMask(JJ) {
        if (this.nextMaskWord + JJ > bc) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
        const ZJ = 32768 + this.nextMaskWord;
        return this.nextMaskWord += JJ, ZJ
      }
      writeCaster(JJ, ZJ, cJ, eJ, sJ) {
        this.sink(0 + 4 * JJ, Uint32Array.of(ZJ, cJ, eJ, sJ))
      }
      warnOnce(JJ) {
        this.warned.has(JJ) || (this.warned.add(JJ), this.warn(JJ))
      }
    }
    var Cx = cJ(4032);

    function tx(JJ) {
      return !JJ.Kt && !JJ.lH && !JJ.Rt
    }

    function gx() {
      return {
        bricks: new Uint32Array(Fc),
        cells: new Uint16Array(32768),
        special: new Uint8Array(Pc)
      }
    }
    class px {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
        this.casters = JJ, this.writeVoxels = ZJ, this.writePool = cJ, this.warn = eJ, this.eyeChunk = null, this.slotChunk = new Array(Zc).fill(null), this.slotVersion = new Float64Array(Zc).fill(-1), this.slotPool = new Array(Zc).fill(null), this.starved = new Uint8Array(Zc), this.queue = [], this.queued = new Uint8Array(Zc), this.queueSorted = !0, this.freePool = new Uint32Array(Ec), this.freeCount = Ec, this.casterTable = null, this.warnedPool = !1, this.scratch = gx(), this.victimScratch = gx(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * Zc), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
        for (let sJ = 0; sJ < Ec; sJ++) this.freePool[sJ] = 65535 - sJ
      }
      get queuedCount() {
        return this.queue.length
      }
      get poolInUse() {
        return Ec - this.freeCount
      }
      chunkAdded(JJ) {
        if (null === this.eyeChunk || !this.inRadius(JJ.i, JJ.j, JJ.k)) return;
        const ZJ = Cc(JJ.i, JJ.j, JJ.k);
        this.slotChunk[ZJ] = JJ, this.slotVersion[ZJ] = -1, this.enqueue(ZJ)
      }
      update(JJ, ZJ, cJ) {
        const eJ = this.casters.blockCaster;
        if (eJ !== this.casterTable) {
          this.casterTable = eJ;
          for (let JJ = 0; JJ < Zc; JJ++) this.slotVersion[JJ] = -1, this.slotChunk[JJ] && this.enqueue(JJ)
        }
        const sJ = Math.floor(JJ[0] / 32),
          nJ = Math.floor(JJ[1] / 32),
          WJ = Math.floor(JJ[2] / 32);
        (null === this.eyeChunk || this.eyeChunk[0] !== sJ || this.eyeChunk[1] !== nJ || this.eyeChunk[2] !== WJ) && (this.eyeChunk = [sJ, nJ, WJ], this.follow(ZJ), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
        for (let PJ = 0; PJ < Zc; PJ++) {
          const JJ = this.slotChunk[PJ];
          JJ && (JJ.uH || JJ.gt !== this.slotVersion[PJ]) && this.enqueue(PJ)
        }
        this.drain(cJ), this.windowTopStale && this.writeWindowTop()
      }
      writeRecord(JJ, ZJ) {
        this.records.set(ZJ, 4 * JJ), this.windowTopStale = !0, this.writeVoxels(4 * JJ, ZJ)
      }
      writeWindowTop() {
        this.windowTopStale = !1;
        const JJ = this.records;
        let ZJ = -1 / 0;
        for (let eJ = 0; eJ < JJ.length; eJ += 4) {
          const cJ = 255 & JJ[eJ + 3];
          cJ !== sc && cJ !== nc || !this.inRadius(JJ[eJ], JJ[eJ + 1], JJ[eJ + 2]) || (ZJ = Math.max(ZJ, JJ[eJ + 1] * TZ + (JJ[eJ + 3] >>> 8)))
        }
        const cJ = ZJ === -1 / 0 ? 1 : ZJ + hc;
        cJ !== this.windowTop[0] && (this.windowTop[0] = cJ, this.writeVoxels(ic, this.windowTop))
      }
      follow(JJ) {
        const ZJ = this.eyeChunk,
          [cJ, eJ, sJ] = oZ;
        for (let WJ = -sJ; WJ <= sJ; WJ++)
          for (let sJ = -eJ; sJ <= eJ; sJ++)
            for (let eJ = -cJ; eJ <= cJ; eJ++) {
              var nJ;
              const cJ = ZJ[0] + eJ,
                PJ = ZJ[1] + sJ,
                xJ = ZJ[2] + WJ,
                FJ = Cc(cJ, PJ, xJ),
                iJ = this.slotChunk[FJ];
              if (iJ && !iJ.uH && iJ.i === cJ && iJ.j === PJ && iJ.k === xJ) continue;
              const hJ = null !== (nJ = JJ(cJ, PJ, xJ)) && void 0 !== nJ ? nJ : null;
              iJ && (iJ.i !== cJ || iJ.j !== PJ || iJ.k !== xJ) && this.slotPool[FJ] && (this.release(FJ), this.record.fill(0), this.writeRecord(FJ, this.record)), this.slotChunk[FJ] = hJ, this.slotVersion[FJ] = -1, (hJ || iJ) && this.enqueue(FJ)
            }
      }
      requeueStarved() {
        for (let JJ = 0; JJ < Zc; JJ++) this.starved[JJ] && this.slotChunk[JJ] && this.enqueue(JJ)
      }
      enqueue(JJ) {
        this.queued[JJ] || (this.queued[JJ] = 1, this.queue.push(JJ), this.queueSorted = !1)
      }
      drain(JJ) {
        if (0 === this.queue.length) return;
        if (!this.queueSorted) {
          const JJ = new Map;
          for (const ZJ of this.queue) JJ.set(ZJ, this.slotDistance(ZJ));
          this.queue.sort(((ZJ, cJ) => JJ.get(cJ) - JJ.get(ZJ))), this.queueSorted = !0
        }
        const ZJ = performance.now();
        let cJ = 0;
        const eJ = [];
        for (; this.queue.length > 0 && (0 === cJ || performance.now() - ZJ < JJ);) {
          const JJ = this.queue.pop(),
            ZJ = this.slotChunk[JJ];
          !ZJ || ZJ.uH || tx(ZJ) ? (this.queued[JJ] = 0, this.encodeSlot(JJ), cJ++) : eJ.push(JJ)
        }
        for (let sJ = eJ.length - 1; sJ >= 0; sJ--) this.queue.push(eJ[sJ])
      }
      slotDistance(JJ) {
        const ZJ = this.slotChunk[JJ],
          cJ = this.eyeChunk;
        return ZJ ? Math.max(Math.abs(ZJ.i - cJ[0]), Math.abs(ZJ.j - cJ[1]), Math.abs(ZJ.k - cJ[2])) : 0
      }
      inRadius(JJ, ZJ, cJ) {
        const eJ = this.eyeChunk,
          [sJ, nJ, WJ] = oZ;
        return Math.abs(JJ - eJ[0]) <= sJ && Math.abs(ZJ - eJ[1]) <= nJ && Math.abs(cJ - eJ[2]) <= WJ
      }
      release(JJ) {
        const ZJ = this.slotPool[JJ];
        if (ZJ) {
          for (let JJ = ZJ.length - 1; JJ >= 0; JJ--) this.freePool[this.freeCount++] = ZJ[JJ];
          this.slotPool[JJ] = null
        }
      }
      encodeSlot(JJ) {
        var ZJ, cJ, eJ, sJ, nJ;
        let WJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
          PJ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const xJ = null !== (ZJ = null === (cJ = this.slotPool[JJ]) || void 0 === cJ ? void 0 : cJ.length) && void 0 !== ZJ ? ZJ : 0;
        this.release(JJ), this.starved[JJ] = 0;
        const FJ = this.slotChunk[JJ],
          iJ = this.record;
        if (!FJ || FJ.uH || !FJ.tR) return this.slotChunk[JJ] = null, this.slotVersion[JJ] = -1, iJ.fill(0), this.writeRecord(JJ, iJ), void(xJ > 0 && this.requeueStarved());
        this.slotVersion[JJ] = FJ.gt;
        const hJ = this.encodeBricks(FJ, JJ, WJ, PJ);
        iJ[0] = FJ.i, iJ[1] = FJ.j, iJ[2] = FJ.k, iJ[3] = hJ, this.writeRecord(JJ, iJ), null === (eJ = this.encoded) || void 0 === eJ || eJ.call(this, FJ), PJ && (null !== (sJ = null === (nJ = this.slotPool[JJ]) || void 0 === nJ ? void 0 : nJ.length) && void 0 !== sJ ? sJ : 0) < xJ && this.requeueStarved()
      }
      encodeBricks(JJ, ZJ, cJ, eJ) {
        if (JJ.YC) return ec;
        const sJ = this.casters.blockCaster,
          {
            data: nJ,
            stride: WJ,
            offset: PJ
          } = JJ.tR,
          [xJ, FJ, iJ] = WJ,
          hJ = TZ,
          {
            bricks: SJ,
            cells: RJ,
            special: CJ
          } = cJ;
        SJ.fill(0), CJ.fill(0);
        let tJ = 0,
          gJ = 0,
          pJ = 0;
        for (let qJ = 0; qJ < hJ; qJ++) {
          const ZJ = qJ >> 2,
            cJ = 3 & qJ,
            eJ = JJ.FC[qJ],
            WJ = eJ === Cx.h ? -1 : eJ < sJ.length ? sJ[eJ] : 0;
          if (0 !== WJ)
            for (let JJ = 0; JJ < hJ; JJ++) {
              const eJ = JJ >> 2,
                jJ = 3 & JJ;
              let IJ = PJ + JJ * xJ + qJ * FJ;
              for (let JJ = 0; JJ < hJ; JJ++, IJ += iJ) {
                let PJ = WJ;
                if (PJ < 0) {
                  const JJ = nJ[IJ];
                  if (PJ = JJ < sJ.length ? sJ[JJ] : 0, 0 === PJ) continue
                }
                const xJ = tc(eJ, ZJ, JJ >> 2),
                  FJ = gc(jJ, cJ, 3 & JJ);
                SJ[3 * xJ + (FJ >>> 5)] |= 1 << (31 & FJ), RJ[xJ * Wc + FJ] = PJ, tJ++, pJ = qJ, PJ === pc ? gJ++ : CJ[xJ] = 1
              }
            }
        }
        return 0 === tJ ? ec : 32768 === gJ ? sc | pJ << 8 : (this.writePoolEntries(ZJ, cJ, eJ), this.writeVoxels(xc + ZJ * Fc, SJ), nc | pJ << 8)
      }
      writePoolEntries(JJ, ZJ, cJ) {
        const {
          bricks: eJ,
          cells: sJ,
          special: nJ
        } = ZJ, WJ = this.entry;
        let PJ = 0;
        for (let iJ = 0; iJ < Pc; iJ++) PJ += nJ[iJ];
        if (0 === PJ) return;
        cJ && this.freeCount < PJ && this.evictBeyond(JJ, PJ);
        const xJ = new Uint32Array(cJ ? Math.min(PJ, this.freeCount) : 0);
        let FJ = 0;
        for (let iJ = 0; iJ < Pc; iJ++) {
          if (!nJ[iJ]) continue;
          const cJ = 3 * iJ;
          if (FJ === xJ.length) {
            this.dropSpecials(ZJ, iJ), this.starved[JJ] = 1;
            continue
          }
          const PJ = this.freePool[--this.freeCount];
          xJ[FJ++] = PJ;
          for (let JJ = 0; JJ < Wc; JJ++) {
            const ZJ = eJ[cJ + (JJ >>> 5)] >>> (31 & JJ) & 1 ? sJ[iJ * Wc + JJ] : 0;
            1 & JJ ? WJ[JJ >> 1] |= ZJ << 16 : WJ[JJ >> 1] = ZJ
          }
          eJ[cJ + 2] = PJ + 1, this.writePool(Hc + 32 * PJ, WJ)
        }
        xJ.length > 0 && (this.slotPool[JJ] = xJ)
      }
      evictBeyond(JJ, ZJ) {
        const cJ = this.slotDistance(JJ),
          eJ = [];
        for (let sJ = 0; sJ < Zc; sJ++) sJ !== JJ && this.slotPool[sJ] && this.slotDistance(sJ) > cJ && eJ.push(sJ);
        eJ.sort(((JJ, ZJ) => this.slotDistance(ZJ) - this.slotDistance(JJ)));
        for (const sJ of eJ) {
          if (this.freeCount >= ZJ) return;
          const JJ = this.slotChunk[sJ];
          JJ && !JJ.uH && JJ.tR && (JJ.gt === this.slotVersion[sJ] || tx(JJ)) && this.encodeSlot(sJ, this.victimScratch, !1)
        }
      }
      dropSpecials(JJ, ZJ) {
        this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
        const cJ = 3 * ZJ;
        for (let eJ = 0; eJ < Wc; eJ++) JJ.cells[ZJ * Wc + eJ] !== pc && (JJ.bricks[cJ + (eJ >>> 5)] &= ~(1 << (31 & eJ)))
      }
    }
    var qx = cJ(38889);
    class jx {
      constructor(JJ) {
        this.device = JJ, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new uc, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.Uh = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = JJ.createBuffer({
          label: "sun-shadow-entities",
          size: 589828,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.gridBuffer = JJ.createBuffer({
          label: "sun-shadow-entity-grids",
          size: 16777216,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        })
      }
      update(JJ, ZJ, cJ) {
        this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
        const {
          frame: eJ
        } = this;
        eJ.Mh(JJ, ZJ), cJ.forEachSunShadowCaster((JJ => {
          this.add(JJ)
        })), eJ.finish();
        const sJ = 0 === eJ.parts;
        if (sJ && this.uploadedEmpty) return;
        this.uploadedEmpty = sJ;
        const {
          queue: nJ
        } = this.device, {
          words: WJ
        } = eJ;
        nJ.writeBuffer(this.frameBuffer, 0, WJ, 0, 16385), eJ.refs > 0 && nJ.writeBuffer(this.frameBuffer, 65540, WJ, Qc, eJ.refs), sJ || nJ.writeBuffer(this.frameBuffer, 327684, WJ, Vc, eJ.parts * zc)
      }
      add(JJ) {
        const ZJ = this.gridFor(JJ);
        if (!ZJ) return;
        const {
          frame: cJ
        } = this, {
          Uh: eJ,
          worldAt: sJ,
          instances: nJ,
          instanceCount: WJ,
          thin: PJ
        } = JJ;
        if (nJ)
          for (let xJ = 0; xJ < WJ; xJ++) PJ ? (Kc(nJ, 16 * xJ, eJ, sJ, this.Uh), cJ.add(ZJ, this.Uh)) : cJ.add(ZJ, nJ, 16 * xJ);
        else cJ.add(ZJ, eJ, sJ)
      }
      gridFor(JJ) {
        let {
          geometry: ZJ,
          indexed: cJ,
          first: eJ,
          count: sJ,
          skip: nJ
        } = JJ, WJ = this.grids.get(ZJ);
        WJ || (WJ = new Map, this.grids.set(ZJ, WJ));
        const PJ = `${cJ?eJ:-1-eJ}:${sJ}:${null!==nJ&&void 0!==nJ?nJ:""}`;
        let xJ = WJ.get(PJ);
        if (void 0 !== xJ || this.gridsFull) return xJ;
        const FJ = performance.now();
        if (this.bakeDeadline < 0) this.bakeDeadline = FJ + 2;
        else if (FJ > this.bakeDeadline) return;
        return xJ = this.bake(ZJ, cJ, eJ, sJ, nJ), void 0 !== xJ && WJ.set(PJ, xJ), xJ
      }
      bake(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = JJ.vertexAttributes.find((JJ => "position" === JJ.kind)),
          WJ = nJ ? function(JJ, ZJ, cJ, eJ) {
            let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const nJ = JJ => ZJ ? ZJ[cJ + JJ] : cJ + JJ,
              WJ = JJ => null !== sJ && [0, 1, 2].some((ZJ => {
                const cJ = nJ(JJ + ZJ);
                return cJ >= sJ[0] && cJ < sJ[1]
              })),
              PJ = [1 / 0, 1 / 0, 1 / 0],
              xJ = [-1 / 0, -1 / 0, -1 / 0];
            for (let qJ = 0; qJ + 2 < eJ; qJ += 3)
              if (!WJ(qJ))
                for (let ZJ = 0; ZJ < 3; ZJ++) {
                  const cJ = nJ(qJ + ZJ);
                  for (let ZJ = 0; ZJ < 3; ZJ++) PJ[ZJ] = Math.min(PJ[ZJ], JJ[3 * cJ + ZJ]), xJ[ZJ] = Math.max(xJ[ZJ], JJ[3 * cJ + ZJ])
                }
            const FJ = Math.max(xJ[0] - PJ[0], xJ[1] - PJ[1], xJ[2] - PJ[2]);
            if (!(FJ > 0)) return null;
            const iJ = FJ / 64,
              hJ = [0, 0, 0],
              SJ = [0, 0, 0],
              RJ = [0, 0, 0];
            for (let qJ = 0; qJ < 3; qJ++) hJ[qJ] = Math.min(65, Math.ceil((xJ[qJ] - PJ[qJ]) / iJ) + 1), SJ[qJ] = PJ[qJ] - iJ / 2, RJ[qJ] = SJ[qJ] + hJ[qJ] * iJ;
            const CJ = new Uint32Array(Math.ceil(hJ[0] * hJ[1] * hJ[2] / 32)),
              tJ = new Float64Array(9),
              gJ = [0, 0, 0],
              pJ = [0, 0, 0];
            for (let qJ = 0; qJ + 2 < eJ; qJ += 3)
              if (!WJ(qJ)) {
                for (let ZJ = 0; ZJ < 3; ZJ++) {
                  const cJ = nJ(qJ + ZJ);
                  for (let eJ = 0; eJ < 3; eJ++) tJ[3 * ZJ + eJ] = JJ[3 * cJ + eJ]
                }
                for (let JJ = 0; JJ < 3; JJ++) {
                  const ZJ = Math.min(tJ[JJ], tJ[3 + JJ], tJ[6 + JJ]),
                    cJ = Math.max(tJ[JJ], tJ[3 + JJ], tJ[6 + JJ]);
                  gJ[JJ] = Math.max(0, Math.floor((ZJ - SJ[JJ]) / iJ - 1e-6)), pJ[JJ] = Math.min(hJ[JJ] - 1, Math.floor((cJ - SJ[JJ]) / iJ + 1e-6))
                }
                for (let JJ = gJ[2]; JJ <= pJ[2]; JJ++)
                  for (let ZJ = gJ[1]; ZJ <= pJ[1]; ZJ++)
                    for (let cJ = gJ[0]; cJ <= pJ[0]; cJ++)
                      if (lc(tJ, SJ[0] + (cJ + .5) * iJ, SJ[1] + (ZJ + .5) * iJ, SJ[2] + (JJ + .5) * iJ, iJ / 2)) {
                        const eJ = cJ + hJ[0] * (ZJ + hJ[1] * JJ);
                        CJ[eJ >>> 5] |= 1 << (31 & eJ)
                      }
              } return {
              words: CJ,
              lo: SJ,
              hi: RJ,
              cell: iJ,
              dims: hJ
            }
          }((0, qx.i)(nJ, JJ.vertexCount), ZJ ? JJ.indexData : null, cJ, eJ, sJ) : null;
        if (!WJ) return null;
        const {
          words: PJ,
          ...xJ
        } = WJ;
        if (this.gridTop + PJ.length > kc) return void(this.gridsFull = !0);
        const FJ = this.gridTop;
        return this.gridTop += PJ.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * FJ, PJ), {
          ...xJ,
          at: FJ
        }
      }
    }
    const Ix = Math.cos(1 * Math.PI / 180);

    function wx(JJ, ZJ) {
      return JJ[0] * ZJ[0] + JJ[1] * ZJ[1] + JJ[2] * ZJ[2] < Ix
    }
    async function Lx(JJ) {
      const {
        pixels: ZJ,
        width: cJ,
        height: eJ
      } = await JZ(JJ), sJ = new Uint8Array(cJ * eJ);
      for (let nJ = 0; nJ < sJ.length; nJ++) sJ[nJ] = ZJ[4 * nJ + 3];
      return {
        width: cJ,
        height: eJ,
        alpha: sJ
      }
    }
    class Ax {
      constructor(JJ, ZJ) {
        this.device = JJ, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(yc.o), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = JJ.createBuffer({
          label: "sun-shadow",
          size: 128,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.voxelBuffer = JJ.createBuffer({
          label: "sun-shadow-voxels",
          size: 4 * Sc,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.special = JJ.createBuffer({
          label: "sun-shadow-special",
          size: 9568256,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        });
        const [cJ, eJ, sJ] = yc.s;
        this.volume = JJ.createTexture({
          label: "sun-shadow-volume",
          size: {
            width: cJ,
            height: eJ,
            depthOrArrayLayers: sJ
          },
          dimension: "3d",
          format: "rgba8unorm",
          usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
        }), this.volumeView = this.volume.createView({
          label: "sun-shadow-volume"
        }), this.volumeSampler = JJ.createSampler({
          label: "sun-shadow-volume",
          magFilter: "linear",
          minFilter: "linear",
          addressModeU: "repeat",
          addressModeV: "repeat",
          addressModeW: "repeat"
        }), this.work = JJ.createBuffer({
          label: "sun-shadow-volume-work",
          size: yc.o,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.entities = ZJ ? new jx(JJ) : null, this.entityStandIn = ZJ ? null : JJ.createBuffer({
          label: "sun-shadow-entities-stand-in",
          size: 16,
          usage: GPUBufferUsage.STORAGE
        })
      }
      dispose() {
        var JJ;
        null === (JJ = this.stopWindow) || void 0 === JJ || JJ.call(this)
      }
      get tracesEntities() {
        return null !== this.entities
      }
      describePendingWork() {
        var JJ, ZJ;
        const cJ = [];
        !this.volumePassStarted || this.volumePass || this.volumePassFailed || cJ.push("Lite sun shadow volume pipeline compiling");
        const eJ = null !== (JJ = null === (ZJ = this.casters) || void 0 === ZJ ? void 0 : ZJ.planesLoading) && void 0 !== JJ ? JJ : 0;
        return eJ > 0 && cJ.push(`${eJ} Lite sun shadow plane casters loading their textures`), cJ
      }
      entries() {
        var JJ, ZJ, cJ, eJ;
        const sJ = XZ.r;
        return [{
          binding: sJ.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: sJ.tR,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: sJ.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: sJ.volume,
          resource: this.volumeView
        }, {
          binding: sJ.sampler,
          resource: this.volumeSampler
        }, {
          binding: sJ.entities,
          resource: {
            buffer: null !== (JJ = null === (ZJ = this.entities) || void 0 === ZJ ? void 0 : ZJ.frameBuffer) && void 0 !== JJ ? JJ : this.entityStandIn
          }
        }, {
          binding: sJ.entityGrids,
          resource: {
            buffer: null !== (cJ = null === (eJ = this.entities) || void 0 === eJ ? void 0 : eJ.gridBuffer) && void 0 !== cJ ? cJ : this.entityStandIn
          }
        }]
      }
      prepare(JJ, ZJ, cJ) {
        var eJ;
        this.entitiesThisFrame = !1;
        const sJ = null !== (eJ = null === cJ || void 0 === cJ ? void 0 : cJ.sunShadowReach()) && void 0 !== eJ ? eJ : {
          sunShadow: !1,
          airShadow: !1
        };
        if (!cJ || !sJ.sunShadow && !sJ.airShadow) return void(this.volumeHolds = null);
        if (JJ.Uh.dh !== TZ) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${JJ.Uh.dh}; everything is lit.`)));
        const nJ = this.start(JJ);
        this.casters.update(JJ.ah, JJ.ah.rR.length);
        const WJ = JJ.hR;
        for (let SJ = 0; SJ < 3; SJ++) this.eye[SJ] = ZJ[SJ] + WJ[SJ];
        const PJ = (0, yc.y)(this.eye);
        this.staleNear = PJ;
        const xJ = JJ.Uh.Nt;
        nJ.update(this.eye, ((JJ, ZJ, cJ) => xJ.yt(JJ, ZJ, cJ)), 1);
        const FJ = (0, yc.u)(cJ.NJJ()),
          iJ = nJ.eyeChunk,
          hJ = this.uniformInts;
        for (let SJ = 0; SJ < 3; SJ++) hJ[SJ] = iJ[SJ], hJ[4 + SJ] = PJ[SJ];
        this.entitiesThisFrame = null !== this.entities && sJ.sunShadow, this.entitiesThisFrame && Yc(this.uniformFloats, 8, ZJ, FJ), null !== this.volumeHolds && (this.castersWritten || wx(FJ, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(PJ, FJ, iJ)
      }
      markStale(JJ) {
        const ZJ = this.staleNear,
          cJ = TZ,
          eJ = [JJ.i * cJ, JJ.j * cJ, JJ.k * cJ];
        for (let nJ = 0; nJ < 3; nJ++)
          if (eJ[nJ] + cJ <= ZJ[nJ] - cJ || eJ[nJ] >= ZJ[nJ] + yc.s[nJ] + cJ) return;
        if (this.staleAll) return void(this.staleAllSwept = this.swept);
        const sJ = this.stale;
        for (let nJ = 0; nJ < sJ.length; nJ += 4)
          if (sJ[nJ] === JJ.i && sJ[nJ + 1] === JJ.j && sJ[nJ + 2] === JJ.k) return void(sJ[nJ + 3] = this.swept);
        if (16 === sJ.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
        sJ.push(JJ.i, JJ.j, JJ.k, this.swept)
      }
      writeStale() {
        const JJ = this.swept,
          ZJ = this.stale;
        this.staleAll && JJ - this.staleAllSwept >= yc.i && (this.staleAll = !1, ZJ.length = 0);
        let cJ = 0;
        for (let sJ = 0; sJ < ZJ.length; sJ += 4)
          if (JJ - ZJ[sJ + 3] < yc.i) {
            for (let JJ = 0; JJ < 4; JJ++) ZJ[cJ + JJ] = ZJ[sJ + JJ];
            cJ += 4
          } ZJ.length = cJ;
        const eJ = this.uniformInts;
        eJ[3] = this.staleAll ? 5 : cJ / 4;
        for (let sJ = 0; sJ < 4; sJ++)
          for (let JJ = 0; JJ < 3; JJ++) eJ[16 + 4 * sJ + JJ] = 4 * sJ < cJ ? ZJ[4 * sJ + JJ] * TZ : 0
      }
      writeUniform() {
        const JJ = this.uniformInts;
        let ZJ = this.uniformWritten;
        if (ZJ) {
          let cJ = !0;
          for (let eJ = 0; eJ < JJ.length && cJ; eJ++) cJ = JJ[eJ] === ZJ[eJ];
          if (cJ) return
        }
        ZJ ??= this.uniformWritten = new Int32Array(JJ.length), ZJ.set(JJ), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
      }
      traceEntities(JJ) {
        this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, JJ)
      }
      computeVolume(JJ, ZJ, cJ) {
        const eJ = this.buildVolumePass();
        if (!eJ) return void(this.volumeHolds = null);
        const sJ = (0, yc.v)(this.volumeHolds, JJ);
        this.volumeHolds = JJ;
        const nJ = 1 === sJ.length && sJ[0].size.every(((JJ, ZJ) => JJ === yc.s[ZJ])),
          WJ = this.sweptChunk,
          PJ = this.sweptLight,
          xJ = ZJ[0] !== PJ[0] || ZJ[1] !== PJ[1] || ZJ[2] !== PJ[2],
          FJ = cJ[0] !== WJ[0] || cJ[1] !== WJ[1] || cJ[2] !== WJ[2],
          iJ = xJ && wx(ZJ, PJ);
        if ((nJ || this.written || FJ || iJ) && (this.fastLeft = yc.i), nJ || this.written || xJ || FJ) {
          this.written = !1;
          for (let JJ = 0; JJ < 3; JJ++) WJ[JJ] = cJ[JJ], PJ[JJ] = ZJ[JJ];
          this.sweepLeft = nJ ? 0 : yc.i
        }
        if (nJ ? this.swept += yc.i : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, sJ.push(...(0, yc.B)(JJ, this.slice)), this.slice = (this.slice + 1) % yc.i, this.swept++), 0 === sJ.length) return;
        const hJ = (0, yc.E)(this.workData, ZJ, sJ);
        this.device.queue.writeBuffer(this.work, 0, this.workData);
        const SJ = this.device.createCommandEncoder({
            label: "sun-shadow-volume"
          }),
          RJ = SJ.beginComputePass({
            label: "sun-shadow-volume"
          });
        RJ.setPipeline(eJ.pipeline), RJ.setBindGroup(rc.group, eJ.bindGroup), RJ.dispatchWorkgroups(Math.ceil(hJ / yc.k)), RJ.end(), this.device.queue.submit([SJ.finish()])
      }
      buildVolumePass() {
        if (this.volumePass || this.volumePassStarted) return this.volumePass;
        this.volumePassStarted = !0;
        const JJ = rc,
          ZJ = GPUShaderStage.COMPUTE,
          cJ = this.device.createBindGroupLayout({
            label: "sun-shadow-volume",
            entries: [{
              binding: JJ.uniform,
              visibility: ZJ,
              buffer: {
                type: "uniform"
              }
            }, {
              binding: JJ.tR,
              visibility: ZJ,
              buffer: {
                type: "read-only-storage"
              }
            }, {
              binding: JJ.special,
              visibility: ZJ,
              buffer: {
                type: "read-only-storage"
              }
            }, {
              binding: JJ.work,
              visibility: ZJ,
              buffer: {
                type: "uniform"
              }
            }, {
              binding: JJ.volume,
              visibility: ZJ,
              storageTexture: {
                access: "write-only",
                format: "rgba8unorm",
                viewDimension: "3d"
              }
            }]
          }),
          eJ = this.device.createBindGroup({
            label: "sun-shadow-volume",
            layout: cJ,
            entries: [{
              binding: JJ.uniform,
              resource: {
                buffer: this.uniform
              }
            }, {
              binding: JJ.tR,
              resource: {
                buffer: this.voxelBuffer
              }
            }, {
              binding: JJ.special,
              resource: {
                buffer: this.special
              }
            }, {
              binding: JJ.work,
              resource: {
                buffer: this.work
              }
            }, {
              binding: JJ.volume,
              resource: this.volumeView
            }]
          });
        return this.device.createComputePipelineAsync({
          label: "sun-shadow-volume",
          layout: this.device.createPipelineLayout({
            label: "sun-shadow-volume",
            bindGroupLayouts: [cJ]
          }),
          compute: {
            module: this.device.createShaderModule({
              label: "sun-shadow-volume",
              code: mc()
            }),
            entryPoint: "main"
          }
        }).then((JJ => {
          this.volumePass = {
            pipeline: JJ,
            bindGroup: eJ
          }
        }), (JJ => {
          this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(JJ)}`)
        })), null
      }
      start(JJ) {
        if (this.window) return this.window;
        const ZJ = (JJ, ZJ) => {
          this.written = !0, this.device.queue.writeBuffer(this.special, 4 * JJ, ZJ)
        };
        this.casters = new Rx(((JJ, cJ) => {
          this.castersWritten = !0, ZJ(JJ, cJ)
        }), Lx);
        const cJ = new px(this.casters, ((JJ, ZJ) => {
          this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * JJ, ZJ)
        }), ZJ);
        cJ.encoded = JJ => {
          this.markStale(JJ)
        };
        const eJ = JJ => {
          cJ.chunkAdded(JJ)
        };
        return JJ.Uh.on("chunkAdded", eJ), this.stopWindow = () => {
          JJ.Uh.removeListener("chunkAdded", eJ)
        }, this.window = cJ, cJ
      }
    }
    var bx = cJ(40277),
      Ex = cJ(40280);
    const Hx = 0,
      ax = 3,
      vx = 4,
      zx = 5;

    function Qx(JJ, ZJ, cJ, eJ) {
      JJ.drawOffset(ZJ, eJ + Hx), ZJ[eJ + ax] = JJ.drawTime(), cJ[eJ + vx] = JJ.ring.drawStart(), cJ[eJ + zx] = JJ.ring.drawCount()
    }
    const Vx = `\n${ue}\n\nconst MAX_STOPS = ${Ex.d}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${Ex.d/4}>,\n\tcolor1: array<vec4f, ${Ex.d}>,\n\tcolor2: array<vec4f, ${Ex.d}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${Ex.d}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${Ex.d}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
    var Gx = cJ(54189);
    class kx {
      constructor(JJ, ZJ, cJ, eJ) {
        this.device = JJ, this.system = ZJ, this.frameIndex = cJ, this.bindings = eJ, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, Gx.f)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (JJ, ZJ) => {
          this.device.queue.writeBuffer(this.ring, JJ * Ex.g * 4, this.system.ring.records, JJ * Ex.g, (ZJ - JJ) * Ex.g)
        };
        const {
          name: sJ
        } = ZJ;
        this.ring = JJ.createBuffer({
          label: `particles-${sJ}`,
          size: ZJ.ring.records.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.uniforms = JJ.createBuffer({
          label: `particles-uniforms-${sJ}`,
          size: 4 * Ex.o,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        })
      }
      writeUniforms(JJ) {
        const ZJ = (0, Gx.b)(this.system, this.uniformBits, JJ);
        ZJ && (this.uniformBits = ZJ, this.device.queue.writeBuffer(this.uniforms, 0, ZJ))
      }
      bind() {
        const {
          system: JJ
        } = this, ZJ = this.texture;
        (0, Gx.j)(JJ, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
          label: `particles-ramp-${JJ.name}`,
          size: [Ex.m, 1],
          format: "rgba8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
          texture: this.ramp
        }, this.rampTexels.texels, {
          bytesPerRow: 4 * Ex.m
        }, [Ex.m, 1]));
        const cJ = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
        this.bindGroup && this.boundView === ZJ.view && this.boundSampler === ZJ.sampler && this.boundRamp === cJ || (this.boundView = ZJ.view, this.boundSampler = ZJ.sampler, this.boundRamp = cJ, this.bindGroup = this.device.createBindGroup({
          label: `particles-${JJ.name}`,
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
            resource: ZJ.sampler
          }, {
            binding: 3,
            resource: ZJ.view
          }, {
            binding: 4,
            resource: this.bindings.rampSampler
          }, {
            binding: 5,
            resource: cJ
          }]
        }))
      }
      destroy() {
        var JJ;
        this.ring.destroy(), this.uniforms.destroy(), null === (JJ = this.ramp) || void 0 === JJ || JJ.destroy()
      }
    }
    class dx {
      constructor(JJ, ZJ) {
        this.device = JJ, this.resources = ZJ, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, VZ.c)(), this.build(), this.renderable = {
          order: 251,
          isTransparent: !0,
          _worldCenter: [0, 0, 0],
          bind: (JJ, ZJ) => (this.bindTarget(ZJ), {
            renderable: this.renderable,
            pipeline: vZ(this.device, ZJ),
            draw: JJ => ZJ === this.preparedTarget ? this.draw(JJ) : 0
          })
        }
      }
      rebind(JJ) {
        this.device = JJ, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
        for (const [ZJ, cJ] of this.systems) {
          const eJ = new kx(JJ, ZJ, cJ.frameIndex, this.bindings),
            sJ = ZJ.ring.drawCount();
          sJ > 0 && eJ.upload(0, sJ), this.systems.set(ZJ, eJ)
        }
      }
      build() {
        const {
          device: JJ
        } = this, ZJ = JJ.createBindGroupLayout({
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
        this.frameLayout = JJ.createBindGroupLayout({
          label: "particles-frame",
          entries: [{
            binding: 0,
            visibility: GPUShaderStage.VERTEX,
            buffer: {
              type: "uniform",
              hasDynamicOffset: !0
            }
          }]
        }), this.pipelineLayout = JJ.createPipelineLayout({
          bindGroupLayouts: [AZ(JJ), ZJ, this.frameLayout]
        }), this.module = JJ.createShaderModule({
          label: "particles",
          code: Vx
        });
        const cJ = JJ.createTexture({
          label: "particles-no-ramp",
          size: [1, 1],
          format: "rgba8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        });
        JJ.queue.writeTexture({
          texture: cJ
        }, new Uint8Array([255, 255, 255, 255]), {
          bytesPerRow: 4
        }, [1, 1]), this.bindings = {
          layout: ZJ,
          rampSampler: JJ.createSampler({
            label: "particles-ramp",
            magFilter: "nearest",
            minFilter: "nearest",
            addressModeU: "repeat",
            addressModeV: "repeat"
          }),
          whiteRamp: cJ.createView()
        }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
      }
      get inJ() {
        return this.systems.size
      }
      reset() {
        for (const JJ of this.systems.keys()) JJ.reset()
      }
      describePendingWork() {
        return (0, bx.e)(this.systems.keys(), "Lite")
      }
      kY(JJ, ZJ) {
        const cJ = new bx.c(JJ, ZJ, this);
        return this.systems.set(cJ, new kx(this.device, cJ, this.allocateFrameIndex(), this.bindings)), cJ
      }
      QJJ(JJ, ZJ) {
        for (const cJ of this.systems.keys()) cJ.QJJ(JJ, ZJ)
      }
      canDraw(JJ) {
        const ZJ = this.systems.get(JJ),
          cJ = JJ.texture ? this.resources.boundTexture(JJ.texture) : null;
        if (!ZJ || !cJ || !this.targetPipelines) return !1;
        if (ZJ.texture = cJ, ZJ.pipelines.length = 0, !sZ(JJ.blendMode)) return this.warnOnce(`blend:${JJ.blendMode}`, `particle blend mode ${JJ.blendMode} is not drawn (${JJ.name})`), !0;
        const eJ = (0, BJ.l)(JJ.blendMode);
        for (const sJ of eJ) {
          const JJ = this.pipelineFor(sJ);
          if (!1 === JJ) return ZJ.pipelines.length = 0, !0;
          JJ && ZJ.pipelines.push(JJ)
        }
        return ZJ.pipelines.length === eJ.length
      }
      disposeStopped(JJ) {
        JJ.dispose()
      }
      remove(JJ) {
        const ZJ = this.systems.get(JJ);
        ZJ && (this.systems.delete(JJ), ZJ.destroy(), this.freeFrameIndices.push(ZJ.frameIndex))
      }
      prepare(JJ) {
        const ZJ = JJ.animationRatio || 1;
        zZ(this.renderable._worldCenter, JJ, EZ), this.preparedTarget = this.target, this.draws.length = 0;
        let cJ = 0;
        for (const eJ of this.systems.values()) {
          const JJ = eJ.system;
          if (!JJ.animateIfActive(ZJ)) continue;
          if (JJ.ring.takeUploads(eJ.upload), !JJ.hasLiveParticles() || 0 === eJ.pipelines.length) continue;
          eJ.writeUniforms(this.warnOnce), eJ.bind();
          const sJ = 64 * eJ.frameIndex;
          eJ.count = JJ.ring.drawCount(), Qx(JJ, this.frameData, this.frameBits, sJ), cJ = Math.max(cJ, sJ + 64), this.draws.push(eJ)
        }
        cJ > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, cJ)
      }
      draw(JJ) {
        let ZJ = 0,
          cJ = null;
        for (const eJ of this.draws) {
          JJ.setBindGroup(1, eJ.bindGroup), JJ.setBindGroup(2, this.frameBindGroup, [256 * eJ.frameIndex]);
          for (const sJ of eJ.pipelines) sJ !== cJ && (JJ.setPipeline(sJ), cJ = sJ), JJ.draw(4, eJ.count), ZJ++
        }
        return ZJ
      }
      bindTarget(JJ) {
        this.target = JJ;
        const ZJ = `${JJ._colorFormat}|${JJ._depthStencilFormat}|${JJ._depthCompare}|${JJ._sampleCount}`;
        let cJ = this.pipelines.get(ZJ);
        cJ || (cJ = new Map, this.pipelines.set(ZJ, cJ)), this.targetPipelines = cJ
      }
      pipelineFor(JJ) {
        var ZJ;
        const cJ = this.targetPipelines,
          eJ = cJ.get(JJ);
        if (void 0 !== eJ) return eJ;
        cJ.set(JJ, null);
        const sJ = this.target,
          nJ = JJ === BJ.e,
          WJ = null !== (ZJ = sJ._depthCompare) && void 0 !== ZJ ? ZJ : bZ,
          {
            device: PJ
          } = this;
        return PJ.createRenderPipelineAsync({
          label: `particles-${JJ}`,
          layout: this.pipelineLayout,
          vertex: {
            module: this.module,
            entryPoint: "mainVertex"
          },
          fragment: qZ({
            module: this.module,
            entryPoint: "mainFragment",
            constants: {
              MULTIPLY_PASS: nJ ? 1 : 0
            }
          }, sJ, nZ((0, BJ.j)(JJ))),
          primitive: {
            topology: "triangle-strip",
            cullMode: "none"
          },
          depthStencil: sJ._depthStencilFormat ? {
            format: sJ._depthStencilFormat,
            depthCompare: WJ,
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: sJ._sampleCount
          }
        }).then((ZJ => {
          cJ.set(JJ, ZJ)
        }), (ZJ => {
          cJ.set(JJ, !1), console.error("Lite particle pipeline failed", ZJ), iZ(PJ, "particles", `blend-${JJ}`, ZJ)
        })), null
      }
      allocateFrameIndex() {
        const JJ = this.freeFrameIndices.pop();
        if (void 0 !== JJ) return JJ;
        const ZJ = this.nextFrameIndex++;
        if (64 * (ZJ + 1) > this.frameData.length) {
          const JJ = new Float32Array(2 * this.frameData.length);
          JJ.set(this.frameData), this.frameData = JJ, this.frameBits = new Uint32Array(JJ.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
        }
        return ZJ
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
    class Mx {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.lite = JJ, this.canvas = ZJ, this.info = cJ, this.resources = sJ, this.YeJ = !1, this.needPOTTextures = !1, this.Q_ = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
          reset: () => {
            this.lastFrameTime = null
          }
        }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = ZJ.width, this.renderHeight = ZJ.height, this.caps = {
          maxTextureSize: eJ.maxTextureDimension2D,
          texture2DArrayMaxLayerCount: eJ.maxTextureArrayLayers
        }
      }
      getCaps() {
        return this.caps
      }
      detach() {
        this.lite = null
      }
      rebind(JJ) {
        this.lite = JJ, (0, KJ.s)(JJ, this.renderWidth, this.renderHeight)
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
      setSize(JJ, ZJ) {
        if (this.renderWidth === JJ && this.renderHeight === ZJ) return !1;
        const cJ = this.renderWidth,
          eJ = this.renderHeight;
        this.renderWidth = JJ, this.renderHeight = ZJ;
        const sJ = this.lite;
        if (null === sJ) return !0;
        try {
          (0, KJ.s)(sJ, JJ, ZJ)
        } catch (nJ) {
          if (nJ instanceof DOMException && "InvalidStateError" === nJ.name) {
            this.renderWidth = cJ, this.renderHeight = eJ;
            try {
              (0, KJ.s)(sJ, cJ, eJ)
            } catch {
              this.canvas.width = cJ, this.canvas.height = eJ
            }
            return console.warn("WebGPU could not allocate render targets for resize", JJ, ZJ, nJ.message), !1
          }
          throw nJ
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
      uE() {
        const JJ = performance.now();
        this.deltaTime = null === this.lastFrameTime ? 0 : JJ - this.lastFrameTime, this.lastFrameTime = JJ
      }
      getDeltaTime() {
        return this.deltaTime
      }
      createCanvas(JJ, ZJ) {
        const cJ = document.createElement("canvas");
        return cJ.width = JJ, cJ.height = ZJ, cJ
      }
      Y_(JJ, ZJ) {
        var cJ;
        return null !== (cJ = this.resources.Y_.get(JJ)) && void 0 !== cJ ? cJ : new SZ(this.resources, JJ, ZJ)
      }
      atlasArrays(JJ) {
        return this.resources.atlasArrays(JJ)
      }
    }
    class Yx {
      constructor() {
        this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
      }
      copyFromView(JJ) {
        this.fov = JJ.fov, this.nearPlane = JJ.near, this.farPlane = JJ.far;
        const ZJ = JJ.worldMatrix;
        for (let cJ = 0; cJ < 16; cJ++)
          if (this.worldMatrix[cJ] !== ZJ[cJ]) return this.worldMatrix.set(ZJ), void this.worldMatrixVersion++
      }
    }
    class ux {
      constructor(JJ, ZJ, cJ, eJ) {
        this.canvas = ZJ, this.options = cJ, this.wcJ = void 0, this.backendName = "WebGPU (Lite)", this.sJJ = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new Yx, this.lastFrameTime = 0, this.engine = void 0, this.hg = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.refusals = void 0, this.halted = !1, this.Dh = null, this.firstTerrain = null, this.trialFrames = 0, this.install(JJ);
        const {
          resources: sJ,
          meshes: nJ
        } = JJ;
        this.resources = sJ, this.particles = JJ.particles, this.wcJ = new Mx(JJ.engine, ZJ, eJ, JJ.device.limits, sJ), (0, aJ.E)({
          xx: JJ => {
            VJ(JJ) && sJ.textureSlot(JJ)
          },
          loaded: JJ => VJ(JJ) ? sJ.textureLoaded(JJ) : null,
          canvasUpdated: (JJ, ZJ, cJ) => {
            VJ(JJ) && sJ.canvasUpdated(JJ, ZJ, cJ)
          }
        }), this.sJJ = nJ.sJJ, this.modelMeshes = nJ.modelMeshes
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
      install(JJ) {
        this.engine = JJ.engine, this.hg = JJ.hg, this.sceneTask = JJ.sceneTask, this.device = JJ.device, this.liteTerrain = JJ.terrain, this.meshes = JJ.meshes, this.sunShadow = JJ.sunShadow;
        const ZJ = new yJ(JJ.device.lost);
        this.refusals = ZJ, ZJ.deviceLost.then((() => {
          var ZJ;
          ZJ = JJ.device, xZ.add(ZJ)
        })), JJ.hg.camera = this.camera
      }
      async rebuild() {
        var JJ, ZJ, cJ, eJ, sJ;
        const nJ = await Nx();
        this.halted = !0, this.liteTerrain.retire(), null === (JJ = this.sunShadow) || void 0 === JJ || JJ.dispose(), this.wcJ.detach();
        try {
          (0, lJ.e)(this.engine)
        } catch (iJ) {
          console.warn("Lite: disposing the lost device's engine threw", iJ)
        }
        const WJ = {
            width: this.wcJ.renderWidth,
            height: this.wcJ.renderHeight
          },
          PJ = await yx(this.canvas, this.options, WJ, nJ),
          xJ = IZ(PJ),
          FJ = Dx(xJ);
        try {
          this.resources.rebind(PJ, xJ), this.particles.rebind(xJ), this.sJJ.dropSteady();
          const JJ = {
              resources: this.resources,
              particles: this.particles,
              sJJ: this.sJJ,
              modelMeshes: this.modelMeshes
            },
            ZJ = await Bx(PJ, xJ, this.options, JJ),
            cJ = FJ();
          if (null !== cJ) throw new Error(`WebGPU device lost while Lite was rebuilding (${cJ.reason}): ${cJ.message}`);
          const {
            r: eJ,
            g: sJ,
            b: nJ
          } = this.hg.clearColor;
          this.install(ZJ), this.setClearColour(eJ, sJ, nJ), this.wcJ.rebind(PJ)
        } catch (iJ) {
          throw xJ.destroy(), iJ
        }
        return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (ZJ = this.Dh) || void 0 === ZJ || ZJ.resize(), null === (cJ = this.Dh) || void 0 === cJ || null === (eJ = cJ.mS) || void 0 === eJ || null === (sJ = eJ.OE) || void 0 === sJ || sJ.remeshForRendererRebuild(), {
          terrainDrawn: this.whenTerrainDrawn()
        }
      }
      whenTerrainDrawn() {
        return new Promise(((JJ, ZJ) => {
          this.firstTerrain = {
            drawn: JJ,
            failed: ZJ
          }
        }))
      }
      get castsEntitySunShadows() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.sunShadow) || void 0 === ZJ ? void 0 : ZJ.tracesEntities) && void 0 !== JJ && JJ
      }
      get sampleCount() {
        return this.engine.msaaSamples
      }
      attach(JJ) {
        this.Dh = JJ, this.modelMeshes.attach(JJ.model, JJ.sceneMirror);
        const ZJ = JJ.hg;
        this.setClearColour(ZJ.clearColor.r, ZJ.clearColor.g, ZJ.clearColor.b), ZJ.draw = () => {
          this.drawFrame(JJ, ZJ)
        }
      }
      get Oh() {
        return !this.refusals.lost && !this.halted
      }
      render(JJ) {
        if (this.Oh) {
          try {
            this.wcJ.uE(), JJ.hg.render()
          } catch (ZJ) {
            throw this.refusals.frameFailed(ZJ), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(ZJ), this.firstTerrain = null), ZJ
          }
          this.refusals.frameDrawn(), this.trialFrames > 0 && this.trialFrames--
        }
      }
      lastFrameDrawCalls() {
        return this.engine.drawCallCount
      }
      describePendingWork() {
        var JJ, ZJ, cJ, eJ;
        const sJ = [...this.particles.describePendingWork(), ...null !== (JJ = null === (ZJ = this.sunShadow) || void 0 === ZJ ? void 0 : ZJ.describePendingWork()) && void 0 !== JJ ? JJ : []],
          nJ = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (cJ = this.terrain.sceneDepth) && void 0 !== cJ && cJ.compiling ? 1 : 0) + (null !== (eJ = this.terrain.shadowMask) && void 0 !== eJ && eJ.compiling ? 1 : 0);
        nJ > 0 && sJ.push(`${nJ} Lite pipelines compiling`);
        const WJ = this.terrain.buffersAwaitingVerdict;
        WJ > 0 && sJ.push(`${WJ} Lite terrain buffers awaiting their out-of-memory verdict`);
        const PJ = this.resources.texturesLoading;
        return PJ > 0 && sJ.push(`${PJ} Lite textures loading`), sJ
      }
      prepareTexture(JJ) {
        return null !== this.resources.boundTexture(JJ) || this.resources.textureFailed(JJ)
      }
      drawFrame(JJ, ZJ) {
        var cJ, eJ, sJ, nJ, WJ, PJ;
        const xJ = LP(JJ);
        this.camera.copyFromView(xJ), this.setClearColour(xJ.clearColour[0], xJ.clearColour[1], xJ.clearColour[2]), null === (cJ = this.sunShadow) || void 0 === cJ || cJ.prepare(JJ.mS, xJ.eye, null !== (eJ = JJ.mS.QC) && void 0 !== eJ ? eJ : null), this.terrain.prepare(JJ, xJ), null === (sJ = this.terrain.sceneDepth) || void 0 === sJ || sJ.setPlanes(xJ.near, xJ.far), null === (nJ = this.terrain.shadowMask) || void 0 === nJ || nJ.prepare(xJ), PP(this.sceneTask), this.meshes.prepare(ZJ, xJ, JJ.model.earthSky, null !== (WJ = JJ.mS.QC) && void 0 !== WJ ? WJ : null), this.particles.prepare(xJ);
        const FJ = performance.now();
        this.resources.flushUploads(), null === (PJ = this.sunShadow) || void 0 === PJ || PJ.traceEntities(this.meshes);
        try {
          (0, KJ.o)(this.engine, this.lastFrameTime > 0 ? FJ - this.lastFrameTime : 0)
        } finally {
          this.resources.endUploadFrame()
        }
        this.lastFrameTime = FJ, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(FJ), this.firstTerrain = null)
      }
      setClearColour(JJ, ZJ, cJ) {
        const eJ = this.hg.clearColor;
        eJ.r = JJ, eJ.g = ZJ, eJ.b = cJ, eJ.a = 1
      }
    }

    function Ox(JJ) {
      const ZJ = {};
      for (const cJ in JJ.limits) {
        const eJ = JJ.limits[cJ];
        "number" === typeof eJ && (ZJ[cJ] = eJ)
      }
      return ZJ
    }
    const Kx = "WebGPU device lost while Lite was starting";
    async function lx(JJ, ZJ) {
      const cJ = await Nx(),
        eJ = cJ.info,
        sJ = {
          vendor: (null === eJ || void 0 === eJ ? void 0 : eJ.vendor) || "unknown vendor",
          renderer: (null === eJ || void 0 === eJ ? void 0 : eJ.architecture) || "unknown renderer",
          version: (null === eJ || void 0 === eJ ? void 0 : eJ.description) || "unknown version"
        };
      JJ.style.background = "black";
      const nJ = await yx(JJ, ZJ, ZJ.bufferSize, cJ),
        WJ = IZ(nJ),
        PJ = Dx(WJ);
      try {
        const cJ = new ux(await Bx(nJ, WJ, ZJ, null), JJ, ZJ, sJ),
          eJ = PJ();
        if (null !== eJ) {
          const {
            reason: JJ,
            message: ZJ
          } = eJ;
          throw Object.assign(new Error(`${Kx} (${JJ}): ${ZJ}`), {
            fallbackReason: Kx
          })
        }
        return cJ
      } catch (xJ) {
        throw WJ.destroy(), null === PJ() ? xJ : (0, WP.g)(xJ, "device")
      }
    }
    async function Nx() {
      const JJ = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance"
      });
      if (!JJ) throw (0, WP.g)(new Error("No WebGPU adapter"), "no_adapter");
      return JJ
    }
    async function yx(JJ, ZJ, cJ, eJ) {
      let sJ;
      try {
        sJ = await (0, KJ.g)(JJ, {
          msaaSamples: ZJ.ocJ ? 4 : 1,
          requiredLimits: Ox(eJ),
          alphaMode: "premultiplied"
        })
      } catch (WJ) {
        throw (0, WP.g)(WJ, "#47" === (null === (nJ = WJ) || void 0 === nJ ? void 0 : nJ.message) ? "no_adapter" : "device")
      }
      var nJ;
      return null !== cJ && (0, KJ.s)(sJ, cJ.width, cJ.height), sJ
    }

    function Dx(JJ) {
      let ZJ = null;
      return JJ.lost.then((JJ => {
        ZJ = JJ, console.error(`WebGPU device lost (${JJ.reason}): ${JJ.message}`)
      })), () => ZJ
    }
    async function Bx(JJ, ZJ, cJ, eJ) {
      var sJ, nJ;
      let {
        sceneDepth: WJ,
        sunShadow: PJ
      } = cJ;
      const xJ = (0, NJ.b)(JJ),
        FJ = null !== (sJ = null === eJ || void 0 === eJ ? void 0 : eJ.resources) && void 0 !== sJ ? sJ : new eP(JJ, ZJ),
        iJ = new nx(ZJ),
        hJ = new OW(ZJ, FJ, (JJ => function(JJ, ZJ) {
          for (const eJ of wZ(JJ)) {
            var cJ;
            if (eJ._targetSignature === ZJ) return null !== (cJ = eJ._sceneBG) && void 0 !== cJ ? cJ : null
          }
          return null
        }(xJ, JJ)), null === eJ || void 0 === eJ ? void 0 : eJ.sJJ, null === eJ || void 0 === eJ ? void 0 : eJ.modelMeshes),
        SJ = null !== (nJ = null === eJ || void 0 === eJ ? void 0 : eJ.particles) && void 0 !== nJ ? nJ : new dx(ZJ, FJ);
      for (const tJ of function(JJ, ZJ, cJ) {
          return [ZJ.opaqueRenderable, JJ.opaqueRenderable, JJ.skyLastRenderable, cJ.renderable, ZJ.transparentRenderable, JJ.transparentRenderable, JJ.frontRenderable]
        }(hJ, iJ, SJ)) jZ(xJ, tJ);
      const RJ = function(JJ) {
        for (const ZJ of wZ(JJ))
          if ("hg" === ZJ.name) return ZJ;
        throw new Error("Lite: the scene has no render task named scene")
      }(xJ);
      WJ && iJ.installSceneDepth(RJ, JJ);
      const CJ = PJ ? new Ax(ZJ, PJ.entities) : null;
      return iJ.sunShadow = CJ, CJ && null !== PJ && void 0 !== PJ && PJ.entities && (iJ.shadowMask = new uP(ZJ, RJ, JJ, iJ)), hJ.sunShadow = CJ, await (0, NJ.f)(xJ), {
        engine: JJ,
        hg: xJ,
        sceneTask: RJ,
        device: ZJ,
        terrain: iJ,
        meshes: hJ,
        sunShadow: CJ,
        resources: FJ,
        particles: SJ
      }
    }
  },
  42783: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      C: () => RJ,
      F: () => CJ,
      d: () => sJ,
      e: () => eJ,
      i: () => SJ,
      j: () => iJ,
      k: () => gJ,
      n: () => nJ,
      r: () => PJ,
      t: () => xJ,
      x: () => WJ,
      z: () => tJ
    });
    const eJ = 3,
      sJ = 0,
      nJ = 1,
      WJ = 2,
      PJ = {
        uniform: 3,
        tR: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      xJ = 10,
      FJ = "BloxdPackInputs",
      iJ = "bloxdPackInputs",
      hJ = [{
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
      SJ = 80;

    function RJ() {
      const JJ = hJ.map((JJ => {
        let {
          name: ZJ,
          type: cJ
        } = JJ;
        return `    ${ZJ}: ${cJ},\n`
      })).join("");
      return `struct ${FJ} {\n${JJ}}\n@group(${eJ}) @binding(${sJ}) var<uniform> ${iJ}: ${FJ};\n`
    }

    function CJ(JJ, ZJ) {
      const cJ = new DataView(JJ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, SJ),
        [eJ, sJ, nJ, WJ, PJ, xJ] = hJ;
      cJ.setFloat32(eJ.offset, ZJ.seconds, !0), cJ.setUint32(sJ.offset, ZJ.lit ? 1 : 0, !0);
      for (let FJ = 0; FJ < 3; FJ++) cJ.setInt32(nJ.offset + 4 * FJ, ZJ.renderOffset[FJ], !0), cJ.setFloat32(WJ.offset + 4 * FJ, ZJ.NJJ[FJ], !0), cJ.setFloat32(PJ.offset + 4 * FJ, ZJ.eyePosition[FJ], !0), cJ.setFloat32(xJ.offset + 4 * FJ, ZJ.shadowDirection[FJ], !0)
    }

    function tJ(JJ) {
      const ZJ = new Uint32Array(Math.max(1, JJ.length));
      return JJ.forEach(((JJ, cJ) => {
        let {
          id: eJ,
          rotation: sJ
        } = JJ;
        ZJ[cJ] = 65535 & eJ | (3 & sJ) << 16
      })), ZJ
    }
    const gJ = {
      off: 0,
      strict: 1,
      allow: 2
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);