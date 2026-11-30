export const id = 253;
export const ids = [253];
export const modules = {
  54445: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => yC,
      d: () => KC,
      h: () => AC,
      k: () => vC
    });
    var oC = lC(39266),
      aC = lC(40844),
      PC = lC(40840);

    function AC(CC, DC, lC, oC) {
      const aC = PC.v;
      DC.fill(0), CC.gravity.toArray(DC, aC.gravity), CC.colorDead.toArray(DC, aC.colorDead), lC[aC.ramp] = CC.useRampGradients ? 1 : 0;
      const AC = CC.getColorGradients(),
        KC = hC(CC, AC, "colour", oC);
      lC[aC.colorCount] = KC;
      for (let PC = 0; PC < KC; PC++) {
        var LC;
        const CC = AC[kC(AC, PC)];
        DC[aC.colorPositions + PC] = CC.gradient, CC.color1.toArray(DC, aC.color1 + 4 * PC), (null !== (LC = CC.color2) && void 0 !== LC ? LC : CC.color1).toArray(DC, aC.color2 + 4 * PC)
      }
      const vC = CC.getVelocityGradients(),
        bC = hC(CC, vC, "Zy", oC);
      lC[aC.velocityCount] = bC;
      for (let PC = 0; PC < bC; PC++) XC(DC, aC.Zy + 4 * PC, vC[kC(vC, PC)]);
      const cC = CC.useRampGradients ? CC.getColorRemapGradients() : null,
        QC = hC(CC, cC, "colour remap", oC);
      lC[aC.remapCount] = QC;
      for (let PC = 0; PC < QC; PC++) XC(DC, aC.remap + 4 * PC, cC[kC(cC, PC)])
    }

    function KC() {
      return {
        key: [],
        texels: new Uint8Array(4 * PC.k)
      }
    }
    const LC = [];

    function vC(CC, DC) {
      return bC(CC, LC), !iC(LC, DC.key) && (DC.key.length = 0, DC.key.push(...LC), DC.key.length > 0 && function(CC, DC) {
        for (let lC = 0; lC < PC.k; lC++) aC.n.GetCurrentGradient(lC / PC.k, CC, ((CC, DC, lC) => {
          oC.Color3.LerpToRef(CC.color, DC.color, lC, cC)
        })), DC[4 * lC] = 255 * cC.r, DC[4 * lC + 1] = 255 * cC.g, DC[4 * lC + 2] = 255 * cC.b, DC[4 * lC + 3] = 255
      }(CC.getRampGradients(), DC.texels), !0)
    }

    function bC(CC, DC) {
      DC.length = 0;
      const lC = CC.useRampGradients ? CC.getRampGradients() : null;
      if (null !== lC && void 0 !== lC && lC.length) {
        DC.push(lC.length);
        for (const CC of lC) DC.push(CC.gradient, CC.color.r, CC.color.g, CC.color.b)
      }
    }
    const cC = new oC.Color3;

    function hC(CC, DC, lC, oC) {
      return DC ? DC.length > PC.e ? (oC(`particleStops:${lC}`, `GPU particles use the first 2 and last ${PC.e-2} of more than ${PC.e} ${lC} gradient stops (${CC.name})`), PC.e) : DC.length : 0
    }

    function kC(CC, DC) {
      return DC < 2 || CC.length <= PC.e ? DC : CC.length - PC.e + DC
    }
    const QC = new Float32Array(PC.p),
      rC = new Uint32Array(QC.buffer);

    function yC(CC, DC, lC) {
      return AC(CC, QC, rC, lC), DC && iC(rC, DC) ? null : rC.slice()
    }

    function iC(CC, DC) {
      if (CC.length !== DC.length) return !1;
      for (let lC = 0; lC < CC.length; lC++)
        if (CC[lC] !== DC[lC]) return !1;
      return !0
    }

    function XC(CC, DC, lC) {
      var oC;
      CC[DC] = lC.gradient, CC[DC + 1] = lC.factor1, CC[DC + 2] = null !== (oC = lC.factor2) && void 0 !== oC ? oC : lC.factor1
    }
  },
  43488: (CC, DC, lC) => {
    function oC(CC, DC, lC) {
      const oC = DC * DC * 4,
        aC = CC[0].layers,
        PC = aC * (CC.length - 1) + CC[CC.length - 1].layers,
        AC = new Uint8Array(PC * oC);
      CC.forEach(((DC, lC) => {
        const PC = lC + 1 < CC.length ? Math.min(DC.layers, aC) : DC.layers;
        AC.set(new Uint8Array(DC.pixels.buffer, DC.pixels.byteOffset, PC * oC), lC * aC * oC)
      }));
      const KC = Math.max(1, Math.min(PC, lC || PC));
      if (KC === PC) return [{
        pixels: AC,
        layers: PC
      }];
      const LC = [];
      for (let vC = 0; vC < PC; vC += KC) {
        const CC = Math.min(PC, vC + KC);
        LC.push({
          pixels: AC.slice(vC * oC, CC * oC),
          layers: CC - vC
        })
      }
      return LC
    }
    lC.d(DC, {
      c: () => oC,
      d: () => PC
    });
    const aC = new WeakMap;

    function PC(CC, DC, lC) {
      var oC, PC;
      const AC = null !== (oC = aC.get(CC)) && void 0 !== oC ? oC : new Map;
      aC.set(CC, AC);
      const KC = null !== (PC = AC.get(DC[0])) && void 0 !== PC ? PC : [];
      AC.set(DC[0], KC);
      const LC = KC.find((CC => CC.urls.length === DC.length && CC.urls.every(((CC, lC) => CC === DC[lC]))));
      if (LC) return LC.built;
      const vC = {
        urls: [...DC],
        built: lC()
      };
      return KC.push(vC), vC.built.catch((() => {
        KC.splice(KC.indexOf(vC), 1)
      })), vC.built
    }
  },
  54436: (CC, DC, lC) => {
    function oC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const DC = new Set;
      return (lC, oC) => {
        DC.has(lC) || (DC.add(lC), console.warn(CC + oC))
      }
    }
    lC.d(DC, {
      d: () => oC
    })
  },
  54496: (CC, DC, lC) => {
    lC.d(DC, {
      createLiteRendererAsync: () => tL,
      liteBabylonBackend: () => FC,
      setPipelineFailureHook: () => KD
    });
    var oC = lC(39266),
      aC = lC(39601),
      PC = lC(39998),
      AC = lC(39324),
      KC = lC(40010);
    class LC extends KC.e {
      constructor() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        super(...DC), this.color = new oC.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: DC[0].YV().getUniqueId(),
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
          needAlphaBlendingForMesh: CC => CC.visibility < 1 || CC.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const vC = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      bC = CC => 1 << vC.indexOf(CC),
      cC = bC("VERTEXCOLOR"),
      hC = bC("INSTANCES"),
      kC = bC("THIN_INSTANCES"),
      QC = bC("INSTANCESCOLOR"),
      rC = bC("FOG"),
      yC = bC("LITE_FRONT_LAYER");

    function iC(CC, DC, lC, oC) {
      let aC = 0;
      return CC.isVerticesDataPresent("color") && (aC |= cC), "none" !== DC && (aC |= hC), "thin" === DC && (aC |= kC, CC.isVerticesDataPresent("instanceColor") && (aC |= QC)), oC.fogEnabled && CC.applyFog && 0 !== oC.fogMode && (aC |= rC), lC >= 1 && (aC |= yC), aC
    }

    function XC(CC, DC) {
      CC.updateColor4("color", DC.color, DC.alpha)
    }
    var RC = lC(39947),
      EC = lC(39408);
    var xC = lC(39332),
      nC = lC(39279),
      wC = lC(39933),
      uC = lC(39942),
      jC = lC(39313),
      SC = lC(39319),
      BC = lC(39327);
    const sC = nC.d.GLSL;
    class ZC {
      constructor(CC, DC) {
        this.name = CC, this.mr = DC, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.DH = {
          addOnce: CC => {
            this.disposers.push(CC)
          }
        }, this.uniqueId = DC.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      YV() {
        return this.mr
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
      needAlphaBlendingForMesh(CC) {
        return (0, jC.T)(this.model, CC.visibility, CC.hasVertexAlpha)
      }
      needAlphaTestingForMesh(CC) {
        return (0, jC.V)(this.model, CC.visibility, CC.hasVertexAlpha)
      }
      dispose() {
        (0, EC.m)(this);
        for (const CC of this.disposers.splice(0)) CC()
      }
      get model() {
        return (0, jC.Y)(this)
      }
    }
    const UC = new WeakSet;

    function TC(CC) {
      return UC.has(CC)
    }

    function dC(CC) {
      UC.add(CC)
    }
    const MC = {
      create: (CC, DC) => ((0, xC.n)(CC, new ZC(CC.name, DC)), SC.c.defines()),
      write: () => {},
      addFeature: (CC, DC) => {
        const lC = CC.mirror;
        DC.feature === uC.i && DC.state.dirLightCount > 0 && (CC.disableLighting = !0, (0, jC.X)(CC)), "BLOXD_LIGHTING" in DC.defines && (0, EC.l)(lC), DC.feature === wC.h && ((0, RC.k)(DC.state, sC), function(CC, DC) {
          const lC = CC.YV().eQ();
          setTimeout((() => {
            lC.atlasArrays(DC.sources).then((lC => {
              (0, RC.c)(CC, DC, lC.map((CC => ({
                atlas: CC,
                layers: CC.layers
              }))), lC[0].layerWidth, sC)
            })).catch((CC => {
              console.error("Failed to build the atlas's texture arrays", CC)
            }))
          }))
        }(lC, DC.state))
      },
      texture: (CC, DC, lC) => {
        let {
          data: oC,
          sets: aC
        } = lC;
        var PC;
        (dC(CC), oC) && (CC.uvSet = null !== (PC = null === aC || void 0 === aC ? void 0 : aC.coordinatesIndex) && void 0 !== PC ? PC : 0, (0, xC.bb)(CC.matrix, null !== aC && void 0 !== aC ? aC : {}))
      },
      cube: dC,
      canvas: (CC, DC, lC) => {
        let {
          width: oC,
          height: aC,
          mipmaps: PC,
          samplingMode: AC = BC.f.trilinear,
          hasAlpha: KC = !1,
          wrap: LC = BC.c.clamp
        } = lC;
        const vC = function(CC) {
            return CC.getContext("2d", {
              willReadFrequently: !0
            }), CC
          }(CC.eQ().createCanvas(oC, aC)),
          bC = new BC.j("2d", {
            kind: "canvas",
            width: oC,
            height: aC,
            canvas: vC
          }, {
            samplingMode: AC,
            wrapU: LC,
            wrapV: LC,
            noMipmap: !PC,
            invertY: !0
          });
        return bC.hasAlpha = KC, dC(bC), bC
      }
    };
    var IC = lC(39425),
      eC = lC(39174);
    class qC {
      constructor(CC, DC, lC) {
        this.engine = CC, this.clearColor = DC, this.ambientColor = lC, this.onBeforeRenderObservable = new eC.c, this.onBeforeCameraRenderObservable = new eC.c, this.onAfterRenderObservable = new eC.c, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.KU = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      eQ() {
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
      addPendingData(CC) {
        this.pending.push(CC)
      }
      removePendingData(CC) {
        const DC = this.pending.indexOf(CC); - 1 !== DC && this.pending.splice(DC, 1)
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

    function tC() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const FC = {
      oaC: tC,
      vLC: (CC, DC) => {
        const lC = new qC(CC.engine, oC.e.FromArray(DC.clearColor), oC.Color3.FromArray(DC.ambientColor));
        (0, AC.d)(MC, lC), CC.mr = lC,
          function(CC, DC) {
            const lC = Object.assign((0, IC.i)(CC, "camera"), {
              layerMask: 268435455
            });
            CC.model.nodes.setWorldSource(lC.row, CC.model.view.worldMatrix), CC.camera = DC.activeCamera = lC
          }(CC, lC), (0, aC.j)(CC, ((CC, DC, lC) => (0, PC.f)(CC, DC, lC, KC.e)))
      },
      aLC: () => {},
      setBabylonFog: () => {},
      cLC: tC,
      rLC: () => {},
      linesFromArrays: (CC, DC, lC) => (0, PC.f)(CC, DC, lC, LC),
      Gr: () => {},
      QLC: tC
    };
    var JC = lC(54556),
      OC = lC(54568),
      VC = lC(54581);
    class HC {
      constructor(CC) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const DC = new Promise((CC => {
          this.refused = CC
        }));
        this.deviceLost = Promise.race([CC, DC]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(CC) {
        (function(CC) {
          const {
            name: DC,
            message: lC
          } = null !== CC && void 0 !== CC ? CC : {};
          return "InvalidStateError" === DC && "string" === typeof lC && lC.startsWith("GPUDevice.")
        })(CC) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: CC.message,
          framesRefused: !0
        }))
      }
    }
    var WC = lC(43488),
      mC = lC(40854);

    function fC(CC) {
      return Math.max(4, 4 * Math.ceil(CC / 4))
    }

    function GC(CC, DC, lC, oC) {
      const aC = CC.createBuffer({
        label: oC,
        size: fC(DC.byteLength),
        usage: lC,
        mappedAtCreation: !0
      });
      return new Uint8Array(aC.getMappedRange(), 0, DC.byteLength).set(new Uint8Array(DC.buffer, DC.byteOffset, DC.byteLength)), aC.unmap(), aC
    }

    function gC(CC, DC) {
      return Math.floor(Math.log2(Math.max(CC, DC))) + 1
    }

    function zC(CC, DC, lC, oC, aC, PC) {
      const AC = CC.createTexture({
          label: PC,
          size: {
            width: lC,
            height: oC,
            depthOrArrayLayers: aC
          },
          format: "rgba8unorm",
          mipLevelCount: gC(lC, oC),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        KC = (DC, lC, oC, PC) => {
          CC.queue.writeTexture({
            texture: AC,
            mipLevel: lC
          }, DC, {
            bytesPerRow: 4 * oC,
            rowsPerImage: PC
          }, {
            width: oC,
            height: PC,
            depthOrArrayLayers: aC
          })
        };
      KC(DC, 0, lC, oC);
      let LC = 1;
      for (const vC of function*(CC, DC, lC, oC) {
          let aC = CC,
            PC = DC,
            AC = lC;
          for (; PC > 1 || AC > 1;) {
            const CC = Math.max(1, PC >> 1),
              DC = Math.max(1, AC >> 1),
              lC = new Uint8Array(CC * DC * oC * 4),
              KC = 4 * PC;
            let LC = 0;
            for (let vC = 0; vC < oC; vC++) {
              const oC = vC * KC * AC;
              for (let vC = 0; vC < DC; vC++) {
                const DC = oC + Math.min(2 * vC, AC - 1) * KC,
                  bC = oC + Math.min(2 * vC + 1, AC - 1) * KC;
                for (let oC = 0; oC < CC; oC++) {
                  const CC = 4 * Math.min(2 * oC, PC - 1),
                    AC = 4 * Math.min(2 * oC + 1, PC - 1);
                  for (let oC = 0; oC < 4; oC++) lC[LC++] = aC[DC + CC + oC] + aC[DC + AC + oC] + aC[bC + CC + oC] + aC[bC + AC + oC] + 2 >> 2
                }
              }
            }
            yield {
              data: lC,
              width: CC,
              height: DC
            }, aC = lC, PC = CC, AC = DC
          }
        }(DC, lC, oC, aC)) KC(vC.data, LC++, vC.width, vC.height);
      return AC
    }
    const YC = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function NC(CC) {
      if (CC.startsWith("data:")) {
        const DC = CC.search(/[;,]/);
        return `data:${DC>5?CC.slice(5,DC):""} URL of ${CC.length} characters`
      }
      return CC.length > 80 ? `${CC.slice(0,80)}...` : CC
    }
    async function pC(CC) {
      const DC = await fetch(CC);
      if (!DC.ok) throw new Error(`${NC(CC)}: ${DC.status} ${DC.statusText}`);
      return createImageBitmap(await DC.blob(), YC)
    }
    async function CD(CC) {
      const DC = await pC(CC),
        lC = new OffscreenCanvas(DC.width, DC.height),
        oC = lC.getContext("2d", {
          willReadFrequently: !0
        });
      if (!oC) throw new Error("No 2D context to decode an image");
      oC.drawImage(DC, 0, 0);
      const {
        data: aC
      } = oC.getImageData(0, 0, DC.width, DC.height);
      return DC.close(), {
        pixels: new Uint8Array(aC.buffer, aC.byteOffset, aC.byteLength),
        width: lC.width,
        height: lC.height
      }
    }

    function DD(CC, DC) {
      return (0, WC.d)(CC, DC.urls, (async () => {
        const lC = await Promise.all(DC.urls.map((async (CC, lC) => {
            var oC, aC, PC, AC, KC;
            return null !== (AC = null !== (aC = null === (PC = DC.pixels) || void 0 === PC ? void 0 : PC[lC]) && void 0 !== aC ? aC : null, KC = DC.layerWidth, oC = null !== AC && void 0 !== AC && AC.byteLength && KC && AC.byteLength % (KC * KC * 4) === 0 ? {
              pixels: AC,
              layerWidth: KC,
              layers: AC.byteLength / (KC * KC * 4)
            } : null) && void 0 !== oC ? oC : await async function(CC) {
              const {
                pixels: DC,
                width: lC
              } = await CD(CC);
              return {
                pixels: DC,
                layerWidth: lC,
                layers: DC.byteLength / (lC * lC * 4)
              }
            }(CC)
          }))),
          oC = lC[0].layerWidth;
        return (0, WC.c)(lC, oC, CC.limits.maxTextureArrayLayers).map(((lC, aC) => {
          let {
            pixels: PC,
            layers: AC
          } = lC;
          return {
            texture: zC(CC, PC, oC, oC, AC, `atlas-${aC}-${NC(DC.urls[0])}`),
            layerWidth: oC,
            layers: AC
          }
        }))
      }))
    }
    const lD = new Map([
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
      oD = new Map([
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

    function aD(CC) {
      for (const DC of (0, mC.n)(CC))
        if (!oD.has((0, mC.l)(DC))) return !1;
      return !0
    }

    function PD(CC) {
      const DC = oD.get(CC);
      if (!DC) return null;
      const [lC, oC, aC] = DC;
      return {
        srcFactor: lD.get(lC),
        dstFactor: lD.get(oC),
        operation: aC
      }
    }
    let AD = null;

    function KD(CC) {
      AD = CC
    }
    const LD = new WeakSet;

    function vD(CC) {
      return LD.has(CC)
    }

    function bD(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var PC;
      vD(CC) || (null === (PC = AD) || void 0 === PC || PC(DC, lC, oC, aC))
    }
    class cD {
      constructor(CC) {
        this.resources = CC, this.matrixKey = {
          mc: 0
        }, this.attributesKey = {
          mc: 0
        }, this.inputs = Object.create(null);
        for (let DC = 0; DC < 4; DC++) this.inputs[`world${DC}`] = new QD(this.matrixKey, 16 * DC, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(CC, DC) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, CC, !0), DC && this.resources.vertexBufferCreated(this.attributesKey, DC, !0)
      }
    }
    class hD extends cD {
      constructor(CC, DC, lC) {
        super(CC), this.mesh = DC, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const oC = this.inputs;
        let aC = 0;
        for (const {
            size: AC
          }
          of lC) aC += AC;
        for (const {
            name: AC,
            offset: KC,
            size: LC,
            type: vC
          }
          of lC) oC[AC] = new QD(this.attributesKey, 4 * KC, 4 * aC, LC, !0, vC);
        this.rowStride = aC, CC.eCC.set(DC, this);
        const PC = DC.isVerticesDataPresent;
        DC.isVerticesDataPresent = (CC, lC) => CC in oC || PC.call(DC, CC, lC)
      }
      attach(CC, DC) {
        this.matrices = CC, this.attributes = DC, this.bind(CC, DC), this.mirror(CC, CC.length, CC.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      rDC(CC) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, CC ? 64 * CC : void 0)
      }
      yDC() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(CC, DC) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * CC, 16 * DC)
      }
      attributeRows(CC, DC) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, CC * this.rowStride, DC * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(CC, DC, lC) {
        const oC = this.mesh._thinInstanceDataStorage;
        oC.matrixData = CC, oC.matrixBufferSize = DC, oC.worldMatrices = null, oC.instancesCount = lC
      }
    }
    class kD extends cD {
      constructor(CC, DC, lC) {
        var oC, aC, PC, AC;
        super(CC), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (oC = null === lC || void 0 === lC ? void 0 : lC.interleavedKinds) && void 0 !== oC ? oC : null, this.offsets = null !== (aC = null === lC || void 0 === lC ? void 0 : lC.interleavedOffsets) && void 0 !== aC ? aC : [], this.rowStride = null !== (PC = null === lC || void 0 === lC ? void 0 : lC.interleavedRowStride) && void 0 !== PC ? PC : 0, null === (AC = this.layout) || void 0 === AC || AC.forEach(((CC, DC) => {
          this.inputs[CC] = new QD(this.attributesKey, 4 * this.offsets[DC], 4 * this.rowStride, lC.strides[CC])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), CC.batchUploads.set(DC, this), DC.DH.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(CC) {
        const DC = this.packedBatch;
        return DC.renderSelf ? 0 === CC ? this.packedSource : DC.instances[CC - 1] : DC.instances[CC]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(CC, DC, lC, oC) {
        const aC = (DC.renderSelf ? 1 : 0) + DC.rows.length;
        if (this.frame = oC, this.count = aC, this.packedSource = CC, this.packedBatch = DC, 0 === aC) return;
        if (CC.getWorldMatrix(), 16 * aC > this.matrices.length) {
          let CC = this.matrices.length / 16;
          for (; CC < aC;) CC *= 2;
          this.matrices = new Float32Array(16 * CC), this.attributes &&= new Float32Array(CC * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let PC = 0;
        DC.renderSelf && this.packRow(PC++, CC, DC.row, lC);
        for (let AC = 0; AC < DC.rows.length; AC++) this.packRow(PC++, DC.instances[AC], DC.rows[AC], lC);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * aC), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, aC * this.rowStride)
      }
      packRow(CC, DC, lC, oC) {
        const aC = this.matrices;
        if (lC < 0) aC.set(DC.getWorldMatrix().m, 16 * CC);
        else
          for (let vC = 0; vC < 16; vC++) aC[16 * CC + vC] = oC[16 * lC + vC];
        const PC = this.attributes;
        if (!PC) return;
        const AC = DC.vW,
          KC = this.layout;
        for (let vC = 0; vC < KC.length; vC++) {
          var LC;
          const DC = null !== (LC = AC[KC[vC]]) && void 0 !== LC ? LC : 0,
            lC = CC * this.rowStride + this.offsets[vC];
          DC.toArray ? DC.toArray(PC, lC) : DC.copyToArray ? DC.copyToArray(PC, lC) : PC[lC] = DC
        }
      }
    }
    class QD {
      constructor(CC, DC, lC, oC) {
        let aC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = CC, this.byteOffset = DC, this.byteStride = lC, this.size = oC, this.instanced = aC, this.type = PC, this.normalized = AC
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
    const rD = "CANVAS_ALPHA_ONE",
      yD = `override ${rD}: bool = false;`,
      iD = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function XD(CC, DC, lC) {
      var oC;
      let aC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const PC = null !== (oC = DC._colorFormat) && void 0 !== oC ? oC : "bgra8unorm",
        AC = aC ? 15 : 0;
      return lC ? {
        ...CC,
        targets: [{
          format: PC,
          blend: {
            color: lC,
            alpha: iD
          },
          writeMask: AC
        }]
      } : {
        ...CC,
        constants: {
          ...CC.constants,
          [rD]: 1
        },
        targets: [{
          format: PC,
          writeMask: AC
        }]
      }
    }

    function RD(CC, DC) {
      CC._renderables.push(DC)
    }

    function ED(CC) {
      return CC._device
    }

    function xD(CC) {
      var DC, lC;
      return null !== (DC = null === (lC = CC._frameGraph) || void 0 === lC ? void 0 : lC._tasks) && void 0 !== DC ? DC : []
    }

    function nD(CC) {
      return CC._currentEncoder
    }

    function wD(CC) {
      return CC.createBindGroupLayout({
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
    const uD = "greater-equal",
      jD = 2e5,
      SD = 1e5,
      BD = new WeakMap;

    function sD(CC, DC) {
      let lC = BD.get(CC);
      if (!lC) {
        lC = {
          module: CC.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, BD.set(CC, lC)
      }
      const oC = `${DC._colorFormat}|${DC._depthStencilFormat}|${DC._sampleCount}`;
      let aC = lC.pipelines.get(oC);
      if (!aC) {
        var PC;
        const {
          module: AC
        } = lC;
        aC = CC.createRenderPipeline({
          label: `placeholder ${oC}`,
          layout: CC.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: AC,
            entryPoint: "v"
          },
          fragment: {
            module: AC,
            entryPoint: "f",
            targets: [{
              format: null !== (PC = DC._colorFormat) && void 0 !== PC ? PC : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: DC._depthStencilFormat ? {
            format: DC._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: DC._sampleCount
          }
        }), lC.pipelines.set(oC, aC)
      }
      return aC
    }

    function ZD(CC, DC, lC) {
      const oC = DC.eye,
        aC = DC.viewMatrix;
      CC[0] = oC[0] + aC[2] * lC, CC[1] = oC[1] + aC[6] * lC, CC[2] = oC[2] + aC[10] * lC
    }
    var UD = lC(40052),
      TD = lC(54436),
      dD = lC(39297);
    const MD = Math.PI,
      ID = MD / 1.95,
      eD = [5e-4 / 94, 125e-7, 5e-4 / 18],
      qD = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((CC => {
        let [DC, lC] = CC;
        return .434 * MD * Math.pow(2 * MD / DC, 2) * lC
      }));

    function tD(CC, DC, lC) {
      const {
        up: oC,
        mieDirectionalG: aC
      } = CC, PC = 1 - OD(1 - Math.exp(DC[1] / 45e4), 0, 1), AC = CC.rayleigh - (1 - PC), KC = Math.hypot(DC[0], DC[1], DC[2]), LC = KC > 0 ? 1 / KC : 0, vC = lC.sunDir;
      for (let kC = 0; kC < 3; kC++) vC[kC] = DC[kC] * LC;
      const bC = vC[0] * oC[0] + vC[1] * oC[1] + vC[2] * oC[2],
        cC = 1e3 * Math.max(0, 1 - Math.exp(-(ID - Math.acos(OD(bC, -1, 1))) / 1.5));
      lC.sunE = cC;
      const hC = .2 * CC.turbidity * 1e-17 * CC.mieCoefficient;
      for (let kC = 0; kC < 3; kC++) {
        const CC = eD[kC] * AC,
          DC = qD[kC] * hC,
          oC = cC / (CC + DC);
        lC.inScatterR[kC] = CC * oC, lC.inScatterM[kC] = DC * oC, lC.extinctionBeta[kC] = 8400 * CC + 1250 * DC
      }
      return lC.sunsetMix = OD(Math.pow(1 - bC, 5), 0, 1), lC.sunDiscE = 19e3 * cC, lC.mieScale = (1 - aC * aC) / (4 * MD), lC.mieBase = 1 + aC * aC, lC.mieSlope = 2 * aC, lC
    }
    const FD = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const JD = 1 / function(CC) {
      const {
        A: DC,
        B: lC,
        C: oC,
        D: aC,
        E: PC,
        F: AC
      } = FD;
      return (CC * (DC * CC + oC * lC) + aC * PC) / (CC * (DC * CC + lC) + aC * AC) - PC / AC
    }(1e3);

    function OD(CC, DC, lC) {
      return Math.min(Math.max(CC, DC), lC)
    }
    const VD = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function HD(CC, DC) {
      const lC = new Map(DC),
        oC = [],
        aC = [],
        PC = () => 0 === aC.length || aC[aC.length - 1].active;
      let AC = null;
      const KC = () => {
        const CC = [...lC].filter((CC => {
            let [, DC] = CC;
            return !0 !== DC
          })),
          DC = CC.map((CC => {
            let [DC] = CC;
            return DC
          })).join("|");
        AC = CC.length ? new RegExp(`\\b(${DC})\\b`, "g") : null
      };
      KC();
      for (const LC of CC.split("\n")) {
        const CC = VD.exec(LC);
        if (!CC) {
          PC() && oC.push(AC ? WD(LC, AC, lC) : LC);
          continue
        }
        const DC = CC[1],
          vC = CC[2].trim();
        if ("ifdef" === DC || "ifndef" === DC || "if" === DC) {
          const CC = PC(),
            oC = "if" === DC ? mD(vC, lC) : lC.has(vC) === ("ifdef" === DC);
          aC.push({
            active: CC && oC,
            parentActive: CC,
            taken: oC
          })
        } else if ("elif" === DC || "else" === DC) {
          const CC = aC[aC.length - 1];
          if (!CC) throw new Error(`#${DC} without #if`);
          const oC = !CC.taken && ("else" === DC || mD(vC, lC));
          CC.active = CC.parentActive && oC, CC.taken = CC.taken || oC
        } else if ("endif" === DC) {
          if (!aC.pop()) throw new Error("#endif without #if")
        } else if (PC()) {
          const [CC, ...oC] = vC.split(/\s+/);
          "undef" === DC ? lC.delete(CC) : lC.set(CC, !oC.length || oC.join(" ")), KC()
        }
      }
      if (aC.length) throw new Error("Unterminated #if");
      return oC.join("\n")
    }

    function WD(CC, DC, lC) {
      return CC.replace(DC, (CC => {
        const DC = lC.get(CC);
        return "string" === typeof DC ? DC : CC
      }))
    }

    function mD(CC, DC) {
      var lC;
      const oC = null !== (lC = CC.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== lC ? lC : [];
      let aC = 0;
      const PC = () => oC[aC],
        AC = () => oC[aC++],
        KC = CC => {
          const lC = /^\d/.test(CC) ? CC : DC.get(CC);
          return "string" === typeof lC ? parseInt(lC) : Number.NaN
        },
        LC = () => {
          const CC = AC();
          if ("!" === CC) return !LC();
          if ("(" === CC) {
            const CC = bC();
            return AC(), CC
          }
          if ("defined" === CC) {
            const CC = "(" === PC();
            CC && AC();
            const lC = AC();
            return CC && AC(), DC.has(lC)
          }
          const lC = PC();
          if ("==" === lC || "!=" === lC || ">" === lC || "<" === lC || ">=" === lC || "<=" === lC) {
            AC();
            const DC = KC(CC),
              oC = KC(AC());
            if (Number.isNaN(DC) || Number.isNaN(oC)) return !1;
            switch (lC) {
              case "==":
                return DC === oC;
              case "!=":
                return DC !== oC;
              case ">":
                return DC > oC;
              case "<":
                return DC < oC;
              case ">=":
                return DC >= oC;
              default:
                return DC <= oC
            }
          }
          return DC.has(CC)
        },
        vC = () => {
          let CC = LC();
          for (;
            "&&" === PC();) {
            AC();
            const DC = LC();
            CC = CC && DC
          }
          return CC
        },
        bC = () => {
          let CC = vC();
          for (;
            "||" === PC();) {
            AC();
            const DC = vC();
            CC = CC || DC
          }
          return CC
        },
        cC = bC();
      if (aC !== oC.length) throw new Error(`Cannot evaluate #if ${CC}`);
      return cC
    }
    var fD = lC(39384),
      GD = lC(39505),
      gD = lC(39509),
      zD = lC(38342),
      YD = lC(40893);
    const ND = 32,
      pD = [10, 3, 10],
      Cl = [21, 7, 21],
      Dl = Cl[0] * Cl[1] * Cl[2],
      ll = 0,
      ol = 1,
      al = 2,
      Pl = 3,
      Al = 64,
      Kl = 512,
      Ll = 4 * Dl,
      vl = 1536,
      bl = Ll + Dl * vl,
      cl = 1073741824,
      hl = bl + 1;

    function kl(CC, DC) {
      const lC = CC % DC;
      return lC < 0 ? lC + DC : lC
    }

    function Ql(CC, DC, lC) {
      return oC = kl(CC, Cl[0]), aC = kl(DC, Cl[1]), PC = kl(lC, Cl[2]), oC + Cl[0] * (aC + Cl[1] * PC);
      var oC, aC, PC
    }

    function rl(CC, DC, lC) {
      return CC + 8 * (DC + 8 * lC)
    }

    function yl(CC, DC, lC) {
      return CC + 4 * (DC + 4 * lC)
    }
    const il = 65535,
      Xl = 0,
      Rl = 1,
      El = 2,
      xl = 3;

    function nl(CC) {
      return Math.ceil(CC * CC / 32)
    }
    const wl = 8192,
      ul = 1 << 18,
      jl = 65536,
      Sl = 294912,
      Bl = 128,
      sl = 4096,
      Zl = 16,
      Ul = 16385,
      Tl = 81921,
      dl = 147457,
      Ml = 4194304;
    const Il = [0, 0, 0],
      el = [0, 0, 0];

    function ql(CC, DC, lC, oC) {
      ! function(CC, DC, lC) {
        const [oC, aC, PC] = [CC[0], CC[1], CC[2]];
        let AC, KC, LC;
        Math.abs(aC) < .99 ? (AC = PC, KC = 0, LC = -oC) : (AC = -aC, KC = oC, LC = 0);
        const vC = Math.hypot(AC, KC, LC);
        DC[0] = AC / vC, DC[1] = KC / vC, DC[2] = LC / vC, lC[0] = aC * DC[2] - PC * DC[1], lC[1] = PC * DC[0] - oC * DC[2], lC[2] = oC * DC[1] - aC * DC[0]
      }(oC, Il, el);
      const aC = 1 / 32;
      for (const [PC, AC] of [
          [0, Il],
          [4, el]
        ]) {
        for (let lC = 0; lC < 3; lC++) CC[DC + PC + lC] = AC[lC] * aC;
        CC[DC + PC + 3] = -(AC[0] * lC[0] + AC[1] * lC[1] + AC[2] * lC[2]) * aC
      }
    }
    class tl {
      constructor() {
        this.words = new Uint32Array(dl), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      rc(CC, DC) {
        this.parts = 0, this.refs = 0, this.view = CC, this.viewAt = DC;
        const lC = CC[DC + 1] * CC[DC + 6] - CC[DC + 2] * CC[DC + 5],
          oC = CC[DC + 2] * CC[DC + 4] - CC[DC] * CC[DC + 6],
          aC = CC[DC] * CC[DC + 5] - CC[DC + 1] * CC[DC + 4],
          PC = Math.hypot(lC, oC, aC) || 1;
        this.light[0] = lC / PC, this.light[1] = oC / PC, this.light[2] = aC / PC
      }
      add(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= sl || ! function(CC, DC, lC) {
            const oC = CC[DC],
              aC = CC[DC + 1],
              PC = CC[DC + 2],
              AC = CC[DC + 3],
              KC = CC[DC + 4],
              LC = CC[DC + 5],
              vC = CC[DC + 6],
              bC = CC[DC + 7],
              cC = CC[DC + 8],
              hC = CC[DC + 9],
              kC = CC[DC + 10],
              QC = CC[DC + 11],
              rC = CC[DC + 12],
              yC = CC[DC + 13],
              iC = CC[DC + 14],
              XC = CC[DC + 15],
              RC = oC * LC - aC * KC,
              EC = oC * vC - PC * KC,
              xC = oC * bC - AC * KC,
              nC = aC * vC - PC * LC,
              wC = aC * bC - AC * LC,
              uC = PC * bC - AC * vC,
              jC = cC * yC - hC * rC,
              SC = cC * iC - kC * rC,
              BC = cC * XC - QC * rC,
              sC = hC * iC - kC * yC,
              ZC = hC * XC - QC * yC,
              UC = kC * XC - QC * iC,
              TC = RC * UC - EC * ZC + xC * sC + nC * BC - wC * SC + uC * jC;
            if (!(Math.abs(TC) > 1e-12)) return !1;
            const dC = 1 / TC;
            return lC[0] = (LC * UC - vC * ZC + bC * sC) * dC, lC[1] = (PC * ZC - aC * UC - AC * sC) * dC, lC[2] = (yC * uC - iC * wC + XC * nC) * dC, lC[3] = (kC * wC - hC * uC - QC * nC) * dC, lC[4] = (vC * BC - KC * UC - bC * SC) * dC, lC[5] = (oC * UC - PC * BC + AC * SC) * dC, lC[6] = (iC * xC - rC * uC - XC * EC) * dC, lC[7] = (cC * uC - kC * xC + QC * EC) * dC, lC[8] = (KC * ZC - LC * BC + bC * jC) * dC, lC[9] = (aC * BC - oC * ZC - AC * jC) * dC, lC[10] = (rC * wC - yC * xC + XC * RC) * dC, lC[11] = (hC * xC - cC * wC - QC * RC) * dC, lC[12] = (LC * SC - KC * sC - vC * jC) * dC, lC[13] = (oC * sC - aC * SC + PC * jC) * dC, lC[14] = (yC * EC - rC * nC - iC * RC) * dC, lC[15] = (cC * nC - hC * EC + kC * RC) * dC, !0
          }(DC, lC, this.inverse)) return;
        const {
          view: oC,
          viewAt: aC
        } = this, PC = lC;
        let AC = 1 / 0,
          KC = 1 / 0,
          LC = -1 / 0,
          vC = -1 / 0,
          bC = -1 / 0;
        const [cC, hC, kC] = this.light;
        for (let xC = 0; xC < 8; xC++) {
          const lC = 1 & xC ? CC.hi[0] : CC.lo[0],
            QC = 2 & xC ? CC.hi[1] : CC.lo[1],
            rC = 4 & xC ? CC.hi[2] : CC.lo[2],
            yC = lC * DC[PC] + QC * DC[PC + 4] + rC * DC[PC + 8] + DC[PC + 12],
            iC = lC * DC[PC + 1] + QC * DC[PC + 5] + rC * DC[PC + 9] + DC[PC + 13],
            XC = lC * DC[PC + 2] + QC * DC[PC + 6] + rC * DC[PC + 10] + DC[PC + 14],
            RC = oC[aC] * yC + oC[aC + 1] * iC + oC[aC + 2] * XC + oC[aC + 3],
            EC = oC[aC + 4] * yC + oC[aC + 5] * iC + oC[aC + 6] * XC + oC[aC + 7];
          AC = Math.min(AC, RC), KC = Math.min(KC, EC), LC = Math.max(LC, RC), vC = Math.max(vC, EC), bC = Math.max(bC, cC * yC + hC * iC + kC * XC)
        }
        if (LC < -1 || vC < -1 || AC >= 1 || KC >= 1) return;
        const QC = this.parts++,
          rC = this.rects;
        rC[4 * QC] = Fl(AC), rC[4 * QC + 1] = Fl(KC), rC[4 * QC + 2] = Fl(LC), rC[4 * QC + 3] = Fl(vC);
        const yC = this.inverse,
          {
            cell: iC,
            dims: XC,
            lo: RC
          } = CC,
          EC = Tl + QC * Zl;
        for (let xC = 0; xC < 3; xC++) this.floats[EC + 4 * xC] = yC[xC] / iC, this.floats[EC + 4 * xC + 1] = yC[4 + xC] / iC, this.floats[EC + 4 * xC + 2] = yC[8 + xC] / iC, this.floats[EC + 4 * xC + 3] = (yC[12 + xC] - RC[xC]) / iC;
        this.words[EC + 12] = CC.at, this.floats[EC + 13] = bC + .001 * (1 + Math.abs(bC)), this.words[EC + 14] = XC[0] | XC[1] << 8 | XC[2] << 16
      }
      finish() {
        const CC = Bl,
          {
            counts: DC,
            rects: lC,
            words: oC
          } = this;
        DC.fill(0);
        let aC = 0,
          PC = 0;
        for (; PC < this.parts; PC++) {
          const oC = 4 * PC,
            AC = (lC[oC + 2] - lC[oC] + 1) * (lC[oC + 3] - lC[oC + 1] + 1);
          if (aC + AC > 65536) break;
          aC += AC;
          for (let aC = lC[oC + 1]; aC <= lC[oC + 3]; aC++)
            for (let PC = lC[oC]; PC <= lC[oC + 2]; PC++) DC[aC * CC + PC]++
        }
        let AC = 0;
        for (let LC = 0; LC < 16384; LC++) oC[LC] = AC, AC += DC[LC], DC[LC] = oC[LC];
        oC[16384] = AC;
        for (let LC = 0; LC < PC; LC++) {
          const aC = 4 * LC;
          for (let PC = lC[aC + 1]; PC <= lC[aC + 3]; PC++)
            for (let AC = lC[aC]; AC <= lC[aC + 2]; AC++) oC[Ul + DC[PC * CC + AC]++] = LC
        }
        const KC = this.floats;
        for (let LC = 0; LC < 16384; LC++) {
          const CC = Ul + oC[LC],
            DC = CC + Math.min(oC[LC + 1] - oC[LC], 64);
          for (let lC = CC + 1; lC < DC; lC++) {
            const DC = oC[lC],
              aC = KC[81934 + DC * Zl];
            let PC = lC - 1;
            for (; PC >= CC && KC[81934 + oC[PC] * Zl] < aC; PC--) oC[PC + 1] = oC[PC];
            oC[PC + 1] = DC
          }
        }
        this.refs = aC
      }
    }

    function Fl(CC) {
      return Math.min(127, Math.max(0, Math.floor((.5 * CC + .5) * Bl)))
    }

    function Jl(CC, DC, lC, oC, aC) {
      for (let PC = 0; PC < 4; PC++)
        for (let AC = 0; AC < 4; AC++) aC[4 * PC + AC] = CC[DC + 4 * PC] * lC[oC + AC] + CC[DC + 4 * PC + 1] * lC[oC + 4 + AC] + CC[DC + 4 * PC + 2] * lC[oC + 8 + AC] + CC[DC + 4 * PC + 3] * lC[oC + 12 + AC]
    }

    function Ol(CC, DC, lC, oC, aC) {
      const PC = CC[0] - DC,
        AC = CC[1] - lC,
        KC = CC[2] - oC,
        LC = CC[3] - DC,
        vC = CC[4] - lC,
        bC = CC[5] - oC,
        cC = CC[6] - DC,
        hC = CC[7] - lC,
        kC = CC[8] - oC;
      if (Math.min(PC, LC, cC) > aC || Math.max(PC, LC, cC) < -aC) return !1;
      if (Math.min(AC, vC, hC) > aC || Math.max(AC, vC, hC) < -aC) return !1;
      if (Math.min(KC, bC, kC) > aC || Math.max(KC, bC, kC) < -aC) return !1;
      const QC = LC - PC,
        rC = vC - AC,
        yC = bC - KC,
        iC = cC - LC,
        XC = hC - vC,
        RC = kC - bC,
        EC = rC * RC - yC * XC,
        xC = yC * iC - QC * RC,
        nC = QC * XC - rC * iC;
      if (Math.abs(EC * PC + xC * AC + nC * KC) > aC * (Math.abs(EC) + Math.abs(xC) + Math.abs(nC))) return !1;
      const wC = [QC, rC, yC, iC, XC, RC, PC - cC, AC - hC, KC - kC];
      for (let uC = 0; uC < 3; uC++) {
        const CC = wC[3 * uC],
          DC = wC[3 * uC + 1],
          lC = wC[3 * uC + 2];
        for (let oC = 0; oC < 3; oC++) {
          const QC = 0 === oC ? 0 : 1 === oC ? lC : -DC,
            rC = 0 === oC ? -lC : 1 === oC ? 0 : CC,
            yC = 0 === oC ? DC : 1 === oC ? -CC : 0,
            iC = QC * PC + rC * AC + yC * KC,
            XC = QC * LC + rC * vC + yC * bC,
            RC = QC * cC + rC * hC + yC * kC,
            EC = aC * (Math.abs(QC) + Math.abs(rC) + Math.abs(yC));
          if (Math.min(iC, XC, RC) > EC || Math.max(iC, XC, RC) < -EC) return !1
        }
      }
      return !0
    }
    const Vl = new Float32Array(1);
    new Uint32Array(Vl.buffer);
    var Hl = lC(40896);

    function Wl(CC) {
      const [DC, lC, oC] = Hl.n;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${CC.group}) @binding(${CC.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${DC-1}, ${lC-1}, ${oC-1});\n}\n`
    }

    function ml(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [aC, PC, AC] = Cl, [KC, LC, vC] = pD, bC = Math.log2(ND), cC = oC ? "var<private> bloxdSpCrossed: bool;\n" : "", hC = oC ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${CC.group}) @binding(${CC.Yh}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${CC.group}) @binding(${CC.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${lC?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${cC}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${Rl}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${El}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${lC?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${xl}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${aC}, ${PC}, ${AC});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${aC} * (s.y + ${PC} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${KC}, ${LC}, ${vC}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${bC}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${Pl}u) {\n\t\treturn named && state == ${al}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${Ll}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${bl}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${DC?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${DC?`\t\tif (exits && step > 0 && step % ${gl} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${bC}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${ll}u || kind == ${ol}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${al}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${Ll}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${hC}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const fl = {
      group: 0,
      uniform: 0,
      Yh: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function Gl() {
      const CC = fl;
      return `${Wl(CC)}${ml(CC,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${Hl.c}>,\n}\n@group(${CC.group}) @binding(${CC.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${CC.group}) @binding(${CC.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${Hl.k})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${Hl.c}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${Hl.g}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const gl = 2;
    const zl = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function Yl(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const oC = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${DC.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        aC = "trace" === lC || "lit" === lC,
        PC = "maskEdge" === lC ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        AC = aC ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${DC.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${DC.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===lC?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${PC};\n`;
      return `${oC}${CC.sunShadow?`var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${aC?function(){const[CC,DC,lC]=Hl.n;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${CC}.0, ${DC}.0, ${lC}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${AC}}\n`:""}${CC.airShadow?`fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${DC.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${DC.renderOffset});\n}\n`:""}`
    }
    const Nl = "bloxdSpOwnTexture";

    function pl(CC) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${CC.texture}) - 1u)))`
    }
    const Co = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${UD.g.map((CC=>{let[DC,lC]=CC;return`\tbloxdSpOut.${DC} = (bloxdSpWord & ${lC}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function Do(CC) {
      return `bloxdSpFlags(${CC})`
    }
    const oo = `${zD.g}.eyePosition`;

    function ao(CC, DC, lC, oC, aC) {
      const PC = CC.indexOf(DC);
      if (PC < 0 || CC.indexOf(DC, PC + 1) >= 0) throw new Error(`Lite's ${aC} program changed at the shader pack ${oC} hook: ${PC<0?"no":"more than one"} anchor (lite/${aC}ShaderPack.ts)`);
      return CC.slice(0, PC) + lC + CC.slice(PC + DC.length)
    }

    function Po(CC) {
      return CC.sunShadow || CC.airShadow
    }

    function Ao(CC, DC) {
      return DC && Po(CC)
    }
    const Ko = {
      group: zD.d,
      ...zD.l
    };

    function Lo(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!Po(CC)) return "";
      if (DC) {
        const DC = Ko,
          aC = "trace" === lC || "lit" === lC;
        let PC = "";
        CC.sunShadow && (PC = aC ? `${ml(DC,!0,"lit"===lC)}${oC=DC,`@group(${oC.group}) @binding(${oC.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${oC.group}) @binding(${oC.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(CC, DC, lC) {
          const oC = `@group(${CC}) @binding(${DC}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return lC ? `${oC}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${zl}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((CC=>`\t{\n\t\tlet o = vec2i(${CC});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : oC
        }(DC.group, zD.p, "maskEdge" === lC));
        const AC = {
          shadowDirection: `${zD.g}.shadowDirection`,
          renderOffset: `${zD.g}.renderOffset`,
          eyePosition: `${zD.g}.eyePosition`
        };
        return `${Wl(DC)}${PC}${function(CC){const[DC,lC,oC]=Hl.n;return`@group(${CC.group}) @binding(${CC.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${CC.group}) @binding(${CC.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${DC}.0, ${lC}.0, ${oC}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(DC)}${Yl(CC,AC,lC)}`
      }
      var oC;
      return `${CC.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${CC.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function vo(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!DC) return "";
      const PC = (AC = "fragmentInputs.vPositionW", KC = CC.sunShadow ? {
        normal: lC,
        flags: oC
      } : null, `\n\tbloxdSpShadowPosition = ${AC};\n${KC?`\tbloxdSpShadowNormal = normalize(${KC.normal});\n\tbloxdSpShadowEmissive = (${KC.flags} & ${UD.c.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${KC.flags} & ${UD.k}u) != 0u;\n`:""}`);
      var AC, KC;
      return CC.sunShadow && ("mask" === aC || "maskEdge" === aC) ? `${PC}${LC="fragmentInputs.position",vC="maskEdge"===aC,`\n\tbloxdSpShadowPixel = vec2i(${LC}.xy);\n${vC?`\tbloxdSpShadowZ = ${LC}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${LC}.z), dpdy(${LC}.z));\n`:""}`}` : PC;
      var LC, vC
    }
    const bo = "bloxdSpTextureRotation",
      co = "bloxdSpTextureLayers",
      ho = `@group(${zD.d}) @binding(${zD.r}) var<storage, read> ${co}: array<u32>;\n`;

    function ko(CC) {
      return `\tvertexOutputs.vPackTexture = ${co}[min(u32(${CC}), arrayLength(&${co}) - 1u)];\n`
    }

    function Qo(CC) {
      return void 0 !== CC.uv
    }

    function ro(CC) {
      if (!CC) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
      if (Qo(CC)) return function(CC) {
        const {
          texture: DC,
          cells: lC,
          layers: oC
        } = CC, aC = `textureDimensions(${DC}, bloxdSpLevel)`, PC = lC ? `max(vec2u(vec2f(${aC}) / ${lC}), vec2u(1u))` : aC, AC = lC ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${PC};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${lC}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${lC}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${DC}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${aC} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${PC};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${DC}, bloxdSpAt, bloxdSpLevel);\n}\n`;
        let KC;
        if (lC)
          if (1 === oC.length) KC = `\treturn bloxdSpOwnTexel(${oC[0]}, bloxdSpUv, bloxdSpLevel);\n`;
          else {
            const CC = oC.length - 1;
            KC = `\tvar bloxdSpColour = bloxdSpOwnTexel(${oC[CC]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
            for (let DC = CC - 1; DC >= 0; DC--) KC += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${oC[DC]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
            KC += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
          }
        else KC = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
        return `${CC.id?`var<private> ${Nl}: u32;\n`:""}${AC}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${pl(CC)};\n\treturn ${PC};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${CC.id?Nl:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${pl(CC)};\n${KC}}\n`
      }(CC);
      const DC = CC,
        lC = CC => {
          const lC = CC > 0 ? `bloxdSpLayer - ${DC.layers*CC}u` : "bloxdSpLayer";
          return `return textureSampleLevel(textureAtlas${CC}, ${DC.sampler}, bloxdSpTurned, ${lC}, round(bloxdSpMipLevel));`
        };
      let oC = "";
      for (let PC = 0; PC < DC.count - 1; PC++) oC += `\tif (bloxdSpLayer < ${DC.layers*(PC+1)}u) {\n\t\t${lC(PC)}\n\t}\n`;
      const aC = DC.frame ? `${DC.frame("f32(bloxdSpTextureId - 1u)","let bloxdSpFrame = ")}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n` : "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
      return `var<private> ${bo}: u32;\n${ho}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${bo} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${bo} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${bo} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${aC}${oC}\t${lC(DC.count-1)}\n}\n`
    }

    function yo(CC, DC, lC) {
      return !!CC.surface && "bloxdDefaultSurface" !== CC.surface && function(CC, DC) {
        return "liquid" === DC || !CC
      }(DC, lC)
    }

    function io(CC, DC) {
      return CC.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${DC.vertexLocalPosition}, ${Do(DC.vertexFlags)});\n\t\tlet bloxdSpVertex = ${CC.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
    }

    function Xo(CC, DC, lC, oC, aC) {
      if (!CC.surface) return "";
      const PC = (CC, DC) => `\n\tlet bloxdSpTexelUV = ${CC};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${DC}) - 1u));`;
      let AC = "",
        KC = "0u, 0u, vec2f(0.0), 0.0";
      const LC = oC && Qo(oC) ? oC : null,
        vC = oC && !Qo(oC) ? oC : null;
      if (LC) {
        AC = `${LC.id?`\n\tlet bloxdSpTexture = ${LC.id};\n\t${Nl} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${LC.uv};${PC(function(CC,DC){var lC;return`${null!==(lC=CC.levelUv)&&void 0!==lC?lC:CC.cells?`${DC} / ${CC.cells}`:DC} * vec2f(textureDimensions(${CC.texture}))`}(LC,"bloxdSpUv"),LC.texture)}`, KC = (LC.id ? `${Nl}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
      } else vC && (AC = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;\n\t${bo} = bloxdSpTexture >> 16u;${PC(`fragmentInputs.vMainUV1 * ${(0,fD.Bb)(vC.width)}`,"textureAtlas0")}`, KC = `bloxdSpTexture & 0xffffu, ${bo}, fragmentInputs.vMainUV1, bloxdSpMipLevel`);
      const bC = aC.overlayColour,
        cC = bC ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
        hC = "bloxdDefaultSurface" !== CC.surface || bC ? `\n\tbaseColor = vec4f(${cC}, baseColor.a);` : "",
        kC = yo(CC, DC, lC) ? `\n\t${aC.alphaOut} = bloxdSpSurface.alpha;` : "";
      return `${AC}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${aC.alpha}, ${aC.enchantTier}, ${aC.enchantColour}, ${aC.enchantSpeed}, ${null!==bC&&void 0!==bC?bC:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${aC.normal}, ${aC.localPosition}, ${Do(aC.flags)}, ${KC});\n\tlet bloxdSpSurface = ${CC.surface}(bloxdSpSurfaceIn);${hC}${kC}\n`
    }
    const Ro = "bloxdSpLightIn";

    function Eo(CC, DC, lC, oC) {
      if (!CC.light) return "";
      const {
        lambert: aC,
        diffuse: PC,
        emissive: AC,
        ambient: KC,
        fogColour: LC,
        fogAlpha: vC,
        normal: bC,
        glow: cC
      } = oC, hC = [`${fD.l}.rgb`, `${fD.l}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", fD.j], kC = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

      function QC(CC, DC) {
        return null === cC ? CC : `mix(${CC}, ${DC}, ${cC})`
      }
      const rC = (DC ? hC.map(((CC, DC) => QC(CC, kC[DC]))) : kC).join(", "),
        yC = lC ? QC(aC, "0.0") : "0.0";
      return `\tvar ${Ro} = BloxdLightIn(vec3f(0.0), ${yC}, ${PC}, ${QC(AC,"vec3f(1.0)")}, ${KC}, ${rC}, ${LC}, ${vC}, fragmentInputs.vPositionW, ${bC}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${Ro}.litColour = bloxdLitColour(bloxdSpSurface, ${Ro});\n`
    }

    function xo(CC) {
      return CC.light ? `\n\t{\n\t\tlet bloxdSpLight = ${CC.light}(bloxdSpSurface, ${Ro});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
    }
    const no = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
      wo = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
      uo = "\treturn color;\n}",
      jo = {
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
    const So = Object.freeze({});

    function Bo(CC) {
      var DC;
      return !(null === (DC = (0, YD.e)(CC)) || void 0 === DC || !DC.sceneDepth)
    }

    function so(CC) {
      const DC = (0, YD.e)(CC);
      return !!DC && yo(DC.hooks, DC.strict, DC.program)
    }

    function Zo(CC, DC, lC, oC) {
      return ao(CC, DC, lC, oC, "terrain")
    }

    function Uo(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
      const PC = function(CC) {
          return (0, YD.b)(CC.packVariant, CC.liquid ? "liquid" : "terrain")
        }(CC),
        {
          hooks: AC
        } = PC,
        KC = Ao(PC, oC),
        LC = "edge" === aC ? "maskEdge" : "plain" === aC ? "mask" : "trace",
        vC = io(AC, jo);
      vC && (DC = Zo(DC, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${vC}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
      const bC = "atlas" === CC.texture ? {
          count: CC.atlasCount,
          layers: CC.atlasLayers,
          width: CC.QCC,
          sampler: "atlasSampler",
          frame: CC.animated ? lC : null
        } : null,
        cC = `${PC.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${vo(PC,KC,jo.normal,jo.flags,LC)}${Xo(AC,PC.strict,PC.program,bC,jo)}`;
      cC && (DC = Zo(DC, no, `${no.slice(0,-1)}${cC}`, "surface"));
      const hC = xo(AC);
      return hC && (DC = Zo(DC, wo, `${Eo(AC,CC.lighting,CC.dirLightCount>0,jo)}${wo}`, "light input"), DC = Zo(DC, uo, `${hC.slice(1)}${uo}`, "light")), `${(0,zD.v)()}${PC.sceneDepth?`@group(${zD.d}) @binding(${zD.j}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${oo};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${Lo(PC,KC,LC)}${ro(bC)}${Co}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${PC.code}${DC}`
    }
    const To = nC.d.WGSL;

    function Mo(CC) {
      return void 0 !== CC.packVariant
    }
    const Io = {
        yLC: 0,
        iLC: 4,
        XLC: 8,
        RLC: 12,
        fogInfos: 16,
        fogColour: 20,
        outputHeight: 23,
        sceneAmbient: 24,
        dirLights: 28,
        aoLevels: 44
      },
      eo = Io.aoLevels + 4,
      qo = {
        diffuse: 0,
        ambientAndCutoff: 4,
        emissiveAndLevel: 8,
        anim: 12
      },
      to = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
      Fo = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
      Jo = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
      Oo = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
      Vo = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
      Ho = {
        position: 0,
        normal: 1,
        color: 2,
        uv: 3,
        packedLight: 5,
        blockFlagWords: 7
      },
      Wo = 0,
      mo = 3,
      fo = 4,
      Go = 5,
      go = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${GD.b}, ${GD.b}, corner == 0u || corner == 3u);\n\tlet dv = select(-${GD.b}, ${GD.b}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
      zo = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((CC=>gD.e>>CC&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
    const Yo = {
      jc: "material.anim.x",
      stride: "material.anim.y",
      count: "material.anim.z",
      perTexture: CC => `animDataPerTex[${CC}]`
    };

    function No(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yo;
      return `\n\tlet atlasIdxIn = ${CC};\n\tlet animTick = ${lC.jc};\n\tlet animTickStride = ${lC.stride};\n\tlet numAnimTextures = ${lC.count};\n\t${(0,wC.d)(nC.d.WGSL,lC.perTexture)}\n\t${DC}animLayer;\n`
    }

    function po(CC) {
      const DC = (DC, lC) => {
        const oC = DC > 0 ? `fragmentInputs.texAtlasIndex - ${CC.atlasLayers.toFixed(1)} * ${DC.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
        return `${lC?"textureSampleLevel":"textureSample"}(textureAtlas${DC}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${oC}))${lC?", atlasLod":""})`
      };
      if (1 === CC.atlasCount) return `baseColor = ${DC(0,!1)};`;
      let lC = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,fD.Bb)(CC.QCC)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
      for (let oC = 0; oC < CC.atlasCount; oC++) {
        const aC = CC.atlasLayers * (oC + 1) - .5;
        lC += `${oC>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,fD.Bb)(aC)}) {\n\t\tbaseColor = ${DC(oC,!0)};\n\t}`
      }
      return lC
    }

    function Ca(CC) {
      return `terrain-${CC.texture}${"atlas"===CC.texture?CC.atlasCount:""}${CC.animated?"-anim":""}${CC.alphaTest?"-test":""}${CC.lighting?"-lit":""}-dir${CC.dirLightCount}${CC.packed?"-packed":""}${Mo(CC)?`-sp${CC.packVariant}`:""}${CC.liquid?"-liquid":""}${CC.resting?"-rest":""}`
    }

    function Da(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      const oC = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
        const lC = "none" !== CC.texture,
          oC = "atlas" === CC.texture,
          aC = CC.dirLightCount > 0,
          PC = Mo(CC);
        if (CC.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${CC.dirLightCount}`);
        let AC = 1,
          KC = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
        if (oC) {
          CC.animated && (KC += `@group(2) @binding(${AC++}) var<storage, read> animDataPerTex: array<f32>;\n`), KC += `@group(2) @binding(${AC++}) var atlasSampler: sampler;\n`;
          for (let DC = 0; DC < CC.atlasCount; DC++) KC += `@group(2) @binding(${AC++}) var textureAtlas${DC}: texture_2d_array<f32>;\n`
        } else "single" === CC.texture && (KC += `@group(2) @binding(${AC++}) var diffuseSamplerSampler: sampler;\n`, KC += `@group(2) @binding(${AC++}) var diffuseSampler: texture_2d<f32>;\n`);
        const LC = function(CC) {
            const DC = Ho,
              lC = "none" !== CC.texture,
              oC = "atlas" === CC.texture,
              aC = Mo(CC),
              PC = CC.dirLightCount > 0;
            return CC.packed ? {
              declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${lC?"uv: vec2f,":""}\n\t${oC?"texAtlasIndices: f32,":""}\n\t${CC.lighting?"aPackedLightLevels: f32,":""}\n\t${aC?"blockFlagWords: vec2u,":""}\n}\n${go}\n${zo}\n${"single"===CC.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
              parameter: "packedInputs: PackedVertexInputs",
              decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${lC?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===CC.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${oC?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${CC.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${aC?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${PC?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
            } : {
              declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${DC.position}) position: vec3f,\n\t@location(${DC.normal}) normal: vec4f,\n\t@location(${DC.color}) color: vec4f,\n\t${lC?`@location(${DC.uv}) uv: vec2f,`:""}\n\t${CC.lighting?`@location(${DC.packedLight}) aPackedLightLevels: f32,`:""}\n\t${aC?`@location(${DC.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
              parameter: "vertexInputs: VertexInputs",
              decode: PC ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
            }
          }(CC),
          vC = `\n${Jo}\n${to}\n${Fo}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${KC}\n${yD}\n${LC.declarations}\nstruct Varyings {\n\t${"none"===DC?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${CC.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${aC?"@location(5) vTerrainLambert: f32,":""}\n\t${lC?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${oC?"@location(7) texAtlasIndex: f32,":""}\n\t${CC.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${PC?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${PC&&oC?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${CC.resting?"":(0,fD.z)(To)}\n${Vo}\n\n@vertex\nfn mainVertex(${LC.parameter}) -> Varyings {\n\t${LC.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${PC?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${UD.c.placed}u;`:""}\n\t${PC&&oC?ko("vertexInputs.texAtlasIndices").trim():""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${CC.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${lC?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${oC?function(CC){return CC?No("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(CC.animated):""}\n\t${"single"===CC.texture&&CC.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,fD.gb)(To)}\n\t${(0,fD.P)(To,CC.dirLightCount)}\n\t${aC?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${CC.resting?"":Oo}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${oC?po(CC):""}\n\t${"single"===CC.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${lC?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${CC.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${aC?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${rD}));\n\t${Mo(CC)?(0,fD.tb)(nC.d.WGSL):(0,fD.Y)(To)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
          bC = new Set;
        CC.lighting && bC.add("BLOXD_LIGHTING");
        aC && bC.add("BLOXD_TERRAIN_DIRECTIONAL");
        return HD(vC, new Map([...bC].map((CC => [CC, !0]))))
      }(CC, lC);
      if (!Mo(CC)) return oC;
      const aC = Uo(CC, oC, No, DC, lC);
      return "none" === lC ? aC : `${aC}${function(CC){const DC="none"!==CC.texture&&CC.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${CC.resting?"":Oo}\n\t${CC.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${DC&&"atlas"===CC.texture?po(CC):""}\n\t${DC&&"single"===CC.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${DC?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${UD.c.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(CC)}`
    }
    const la = new Map([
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

    function oa(CC, DC) {
      const lC = new Map;
      let oC = 0;
      const aC = [],
        PC = [],
        AC = [];
      for (const vC of DC) {
        var KC, LC;
        const DC = null !== (KC = vC.type.trim().split(/\s+/).pop()) && void 0 !== KC ? KC : vC.type,
          bC = la.get(DC);
        if (!bC) throw new Error(`Lite: no uniform layout for ${vC.name}: ${vC.type}`);
        const cC = null !== (LC = vC.arraySize) && void 0 !== LC ? LC : 0,
          hC = cC ? 4 : bC.align;
        oC = Math.ceil(oC / hC) * hC;
        const kC = cC ? 4 * Math.ceil(bC.floats / 4) : bC.floats;
        if (lC.set(vC.name, {
            offset: oC,
            floats: bC.floats,
            arraySize: cC,
            stride: kC
          }), cC && bC.floats <= 2) {
          const DC = `${CC}_${AC.length}_strided`;
          PC.push(`struct ${DC} {\n\t@size(16) el: ${bC.wgsl},\n}`), AC.push(vC.name), aC.push(`\t@align(16) ${vC.name}: array<${DC}, ${cC}>,`)
        } else cC ? aC.push(`\t@align(16) ${vC.name}: array<${bC.wgsl}, ${cC}>,`) : aC.push(`\t${vC.name}: ${bC.wgsl},`);
        oC += cC ? kC * cC : bC.floats
      }
      return {
        slots: lC,
        floats: Math.max(4, 4 * Math.ceil(oC / 4)),
        wgsl: `${PC.join("\n")}\nstruct ${CC} {\n${aC.join("\n")}\n}\n`,
        stridedArrays: AC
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
      Pa = [{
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

    function Ka(CC, DC) {
      return `#if defined(${CC}) && ${CC}DIRECTUV == 0\nvarying v${DC}UV: vec2f;\n#endif`
    }

    function La(CC, DC, lC) {
      return `#if defined(${CC}) && ${CC}DIRECTUV == 0\nif (uniforms.v${DC}Infos.x==0.)\n{vertexOutputs.v${DC}UV= (uniforms.${lC}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${DC}UV= (uniforms.${lC}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
    }

    function va(CC, DC, lC) {
      return `#ifdef ${CC}\n#if ${CC}DIRECTUV == 1\n#define v${DC}UV vMainUV1\n#elif ${CC}DIRECTUV == 2\n#define v${DC}UV vMainUV2\n#else\nvarying v${DC}UV: vec2f;\n#endif\nvar ${lC}SamplerSampler: sampler;\nvar ${lC}Sampler: texture_2d<f32>;\n#endif`
    }
    const ba = {
        lights: 0,
        lightStride: 12,
        fogInfos: 96,
        fogColour: 100,
        outputHeight: 103,
        animTick: 104,
        timeMs: 105
      },
      ca = 256,
      ha = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
      ka = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
      Qa = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
      ra = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
      ya = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
      ia = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
      Xa = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
      Ra = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${ka}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${Ka("OPACITY","Opacity")}\n${Ka("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${Xa}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${Qa}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${La("OPACITY","Opacity","opacity")}\n${La("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${ra}\n#define CUSTOM_VERTEX_MAIN_END\n${ya}\n}\n`;
    const Ea = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${va("OPACITY","Opacity","opacity")}\n${va("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${Xa}\n${ia}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((CC,DC)=>function(CC){const DC=`
    frame.lights[LITE_LIGHT$ {
        CC
      }
      _SLOT] `;return`
    #ifdef LIGHT$ {
      CC
    }\
    nvar diffuse$ {
      CC
    }: vec4f = $ {
      DC
    }.vLightDiffuse;\
    n #define CUSTOM_LIGHT$ {
      CC
    }
    _COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
      DC
    }.vLightData, diffuse$ {
      CC
    }.rgb, $ {
      DC
    }.vLightSpecular.rgb, diffuse$ {
      CC
    }.a, glossiness);\
    nshadow = 1.;\
    naggShadow += shadow;\
    nnumLights += 1.0;\
    ndiffuseBase += info.diffuse * shadow;\
    n #endif`}(DC))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, xa = /^([gimus]+)!/, na = new Set;

    function wa(CC) {
      na.has(CC) || (na.add(CC), console.warn(`Lite: no place for plugin code at ${CC} in the standard shader: it is left out`))
    }

    function ua(CC, DC) {
      let lC = CC;
      const oC = new Map;
      for (const [PC, AC] of DC) {
        var aC;
        oC.set(PC, `${null!==(aC=oC.get(PC))&&void 0!==aC?aC:""}${AC}\n`)
      }
      for (const [PC, AC] of oC) {
        if (!PC.startsWith("!")) {
          const CC = `#define ${PC}`;
          if (!lC.includes(CC)) {
            wa(PC);
            continue
          }
          lC = lC.replace(CC, (() => `\n${AC}\n${CC}`));
          continue
        }
        let CC = PC.substring(1),
          DC = "g";
        if (CC.startsWith("!")) DC = "", CC = CC.substring(1);
        else {
          const lC = xa.exec(CC);
          lC && (DC = lC[1], CC = CC.substring(DC.length + 1))
        }
        const oC = new RegExp(CC, DC.includes("g") ? DC : `${DC}g`);
        let aC = oC.exec(lC);
        for (aC || wa(PC); aC;) {
          const CC = aC,
            DC = AC.replace(/\$(\d+)/g, ((DC, lC) => Number(lC) < CC.length ? CC[Number(lC)] : ""));
          lC = lC.substring(0, CC.index) + DC + lC.substring(CC.index + CC[0].length), oC.lastIndex = CC.index + DC.length, aC = oC.exec(lC)
        }
      }
      return lC
    }
    const ja = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
      Sa = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
      Ba = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

    function sa(CC) {
      const DC = {
        attributes: [],
        varyings: [],
        uniforms: [],
        textures: [],
        samplers: new Set,
        body: ""
      };
      let lC = CC.replace(ja, ((CC, lC, oC, aC, PC, AC) => ("attribute" === lC ? DC.attributes.push({
        name: PC,
        type: AC
      }) : void 0 === lC ? DC.varyings.push({
        name: PC,
        type: AC,
        interpolation: Ua(AC, oC, aC)
      }) : DC.uniforms.push({
        name: PC,
        type: Za(AC)
      }), "")));
      return lC = lC.replace(Sa, ((CC, lC) => (DC.samplers.add(lC), ""))), lC = lC.replace(Ba, ((CC, lC, oC) => (DC.textures.push({
        name: lC,
        type: oC
      }), ""))), DC.body = lC, DC
    }

    function Za(CC) {
      const DC = CC.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
        lC = new Map([
          ["f32", "float"],
          ["vec2f", "vec2"],
          ["vec3f", "vec3"],
          ["vec4f", "vec4"],
          ["mat4x4f", "mat4"]
        ]).get(DC);
      if (!lC) throw new Error(`Lite: unsupported uniform type ${CC}`);
      return lC
    }

    function Ua(CC, DC, lC) {
      return void 0 === DC && void 0 === lC ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(CC.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === DC ? "@interpolate(flat) " : `@interpolate(${null!==DC&&void 0!==DC?DC:"perspective"}, ${null!==lC&&void 0!==lC?lC:"center"}) `
    }

    function Ta(CC) {
      return ea({
        defines: CC.defines,
        vertex: ua(Ra, CC.vertexCode),
        fragment: ua(Ea, CC.fragmentCode),
        members: [...aa, ...CC.defines.has("OPACITY") ? Pa : [], ...CC.defines.has("EMISSIVE") ? Aa : [], ...CC.pluginUniforms],
        structName: "StandardUniforms"
      })
    }

    function da(CC) {
      const DC = CC.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
      if (DC === CC) throw new Error("Lite: fragment main has no return");
      return DC
    }
    const Ma = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${ka}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${Qa}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${ra}\n${ya}\n}\n`,
      Ia = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${ia}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

    function ea(CC) {
      const DC = CC.defines,
        lC = sa(HD(CC.vertex, DC)),
        oC = sa(HD(CC.fragment, DC)),
        aC = new Map;
      for (const RC of [...lC.varyings, ...oC.varyings]) aC.has(RC.name) || aC.set(RC.name, RC);
      const PC = [...aC.values()].map(((CC, DC) => `\t@location(${DC}) ${CC.interpolation}${CC.name}: ${CC.type},`)),
        AC = [...CC.members];
      for (const RC of [...lC.uniforms, ...oC.uniforms]) AC.some((CC => CC.name === RC.name)) || AC.push(RC);
      const KC = oa(CC.structName, AC),
        LC = [],
        vC = [];
      let bC = 1;
      const cC = new Set;
      for (const RC of [...lC.textures, ...oC.textures]) {
        if (cC.has(RC.name)) continue;
        cC.add(RC.name);
        const CC = `${RC.name}Sampler`,
          DC = bC++,
          lC = bC++,
          oC = RC.type.startsWith("texture_2d_array") ? "2d-array" : RC.type.startsWith("texture_cube") ? "cube" : "2d";
        LC.push({
          name: RC.name,
          binding: DC,
          samplerBinding: lC,
          dimension: oC
        }), vC.push(`@group(2) @binding(${DC}) var ${RC.name}: ${RC.type};`), vC.push(`@group(2) @binding(${lC}) var ${CC}: sampler;`)
      }
      for (const RC of [...lC.samplers, ...oC.samplers])
        if (!cC.has(RC.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${RC} has no texture`);
      const hC = [Jo, ha, KC.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${CC.structName};`, ...vC].join("\n"),
        kC = lC.attributes,
        QC = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...lC.attributes.map(((CC, DC) => `\t@location(${DC}) ${CC.name}: ${CC.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
        rC = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...PC, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
        yC = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...oC.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...PC, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", yD, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${rD}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
        iC = CC => {
          for (const DC of KC.stridedArrays) CC = CC.replace(new RegExp(`\\b${DC}\\s*\\[(.*?)\\]`, "g"), `${DC}[$1].el`);
          return CC
        };
      return {
        vertex: `${hC}\n${QC}\n${rC}\n${iC(lC.body)}`,
        fragment: `diagnostic(off, derivative_uniformity);\n${hC}\n${yC}\n${da((XC=iC(oC.body),XC.includes("fragmentInputs.position")?XC.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):XC))}`,
        attributes: kC,
        material: KC,
        textures: LC
      };
      var XC
    }
    const qa = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
      ta = CC => ({
        name: CC,
        type: "vec3"
      }),
      Fa = CC => ({
        name: CC,
        type: "float"
      }),
      Ja = oa("EarthSkyUniforms", [ta("viewFrom"), Fa("exposureScale"), ta("zenithOffset"), Fa("fogOn"), ta("up"), Fa("ditherOn"), ta("sun"), Fa("turbidity"), ta("tint"), Fa("rayleigh"), ta("sunDir"), Fa("mieStrength"), ta("inScatterR"), Fa("mieFocus"), ta("inScatterM"), Fa("sunE"), ta("extinctionBeta"), Fa("sunsetMix"), Fa("mieScale"), Fa("mieBase"), Fa("mieSlope"), Fa("sunDiscE"), Fa("exposure")]),
      Oa = `${Jo}\n${ha}\n${Ja.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`,
      Va = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${qa.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
      Ha = `\n${yD}\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${Object.entries(FD).map((CC=>{let[DC,lC]=CC;return`const TONE_${DC}: f32 = ${lC};`})).join(" ")}\n\n// The rest of main's prelude, as it was, for sky pack overrides that use it; the default calls none of it\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_WHITE: f32 = 1000.0;\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\n// A sky shader pack can replace earthSkyRadiance (the scattering, over EarthSkyInput) or earthSkyColour (the tonemap) by\n// name. The prelude, EarthSkyInput and both signatures are main's, so a pack written against main compiles unchanged.\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\n// The default reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\t// cos(acos(x)) is x: the Rayleigh and Mie optical lengths share this denominator\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n\tlet zenithAngle = acos(cosZenith);\n\tlet opticalLength = 1.0 / (cosZenith + 0.15 * pow(93.885 - ((zenithAngle * 180.0) / PI), -1.253));\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = dot(input.view, sky.sunDir);\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\n// The contract for overrides: exposure is SkyMaterial's luminance (main passes sky.exposure), as Babylon's tonemap reads it.\n// The default tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with it.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${JD};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\nfn fogFactor(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = frame.vFogInfos.y;\n\tlet fogEnd = frame.vFogInfos.z;\n\tlet fogDensity = frame.vFogInfos.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\tlet toSky = input.worldPosition - sky.viewFrom;\n\tlet radiance = earthSkyRadiance(EarthSkyInput(normalize(toSky), normalize(toSky + sky.zenithOffset), sky.sun, sky.up, sky.turbidity, sky.rayleigh, sky.mieStrength, sky.mieFocus));\n\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(earthSkyColour(radiance, sky.exposure) * input.tint + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${rD}) { colour.a = 1.0; }\n\treturn colour;\n}\n`;
    var Wa = lC(39136);
    const ma = new Wa.tQ,
      fa = new Wa.tQ,
      Ga = new Wa.Quaternion,
      ga = new Float64Array(3),
      za = new class {
        constructor() {
          this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
        }
      },
      Ya = new Float64Array(16);

    function Na(CC, DC, lC) {
      const oC = lC.worldMatrix;
      var aC;
      CC.updateFloat3("viewFrom", oC[12], oC[13], oC[14]), CC.updateFloatsFrom("zenithOffset", DC.cameraOffset, 0, 3), CC.updateFloatsFrom("up", DC.up, 0, 3), DC.luminance > 0 && (CC.updateFloat("exposure", DC.luminance), CC.updateFloat("exposureScale", (aC = DC.luminance, Math.log2(2 / Math.pow(aC, 4))))), CC.updateFloat("turbidity", DC.turbidity), CC.updateFloat("rayleigh", DC.rayleigh), CC.updateFloat("mieStrength", DC.mieCoefficient), CC.updateFloat("mieFocus", DC.mieDirectionalG), CC.updateFloatsFrom("tint", DC.tint, 0, 3), CC.updateFloat("fogOn", DC.fog && lC.fogEnabled && 0 !== lC.fogMode ? 1 : 0), CC.updateFloat("ditherOn", DC.dithering ? 1 : 0);
      const PC = DC.sunPosition;
      if (ma.set(PC[0], PC[1], PC[2]), !DC.useSunPosition) {
        const CC = Math.PI * (DC.inclination - .5),
          lC = 2 * Math.PI * (DC.azimuth - .5);
        ma.set(DC.distance * Math.cos(lC) * Math.cos(CC), DC.distance * Math.sin(-CC), DC.distance * Math.sin(lC) * Math.cos(CC)), Wa.Quaternion.FromUnitVectorsToRef(Wa.tQ.UpReadOnly, fa.set(DC.up[0], DC.up[1], DC.up[2]), Ga), ma.rotateByQuaternionToRef(Ga, ma)
      }
      CC.updateVector3("sun", ma), ga[0] = ma.x, ga[1] = ma.y, ga[2] = ma.z;
      const AC = tD(DC, ga, za);
      CC.updateFloatsFrom("sunDir", AC.sunDir, 0, 3), CC.updateFloat("sunE", AC.sunE), CC.updateFloatsFrom("inScatterR", AC.inScatterR, 0, 3), CC.updateFloatsFrom("inScatterM", AC.inScatterM, 0, 3), CC.updateFloatsFrom("extinctionBeta", AC.extinctionBeta, 0, 3), CC.updateFloat("sunsetMix", AC.sunsetMix), CC.updateFloat("sunDiscE", AC.sunDiscE), CC.updateFloat("mieScale", AC.mieScale), CC.updateFloat("mieBase", AC.mieBase), CC.updateFloat("mieSlope", AC.mieSlope)
    }

    function pa(CC, DC) {
      const lC = Ya;
      lC[0] = DC.far, lC[5] = DC.far, lC[10] = DC.far, lC[15] = 1;
      const oC = CC.infiniteDistance;
      for (let aC = 0; aC < 3; aC++) lC[12 + aC] = CC.position[aC] + (oC ? DC.worldMatrix[12 + aC] : 0);
      return Ya
    }
    class CP {
      constructor() {
        this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
      }
      reset() {
        this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
      }
      bind(CC, DC, lC, oC, aC) {
        lC !== this.pipeline && (CC.setPipeline(lC), this.pipeline = lC), CC.setBindGroup(1, oC, [aC]);
        const PC = DC.material.bindGroup;
        PC !== this.materialGroup && (CC.setBindGroup(2, PC), this.materialGroup = PC);
        const AC = DC.program.packGroup;
        AC && AC !== this.packGroup && (CC.setBindGroup(zD.d, AC), this.packGroup = AC);
        const {
          vertexBuffers: KC,
          vertexOffsets: LC
        } = this;
        for (let vC = 0; vC < DC.vertexBuffers.length; vC++) KC[vC] === DC.vertexBuffers[vC] && LC[vC] === DC.vertexOffsets[vC] || (CC.setVertexBuffer(vC, DC.vertexBuffers[vC], DC.vertexOffsets[vC]), KC[vC] = DC.vertexBuffers[vC], LC[vC] = DC.vertexOffsets[vC]);
        DC.indexBuffer && DC.indexBuffer !== this.indexBuffer && (CC.setIndexBuffer(DC.indexBuffer, DC.indexFormat), this.indexBuffer = DC.indexBuffer)
      }
    }
    class DP {
      constructor(CC, DC, lC, oC) {
        this.modelMeshes = CC, this.CDC = DC, this.maker = lC, this.warnOnce = oC, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (CC, DC) => {
          (DC < -1 || DC > 1) && this.warnOnce(`group:${DC}`, `rendering group ${DC} is not drawn`)
        }
      }
      clear() {
        this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
      }
      collect(CC) {
        this.collectGroup(CC, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(CC, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(CC, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.CDC.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(lP), this.transparentDraws.sort(oP)
      }
      collectGroup(CC, DC, lC, oC, aC) {
        const PC = this.modelMeshes.group(DC),
          AC = this.CDC.group(DC),
          KC = 0 === DC ? null === AC || void 0 === AC ? void 0 : AC.opaque : void 0;
        this.collectList(CC, null === PC || void 0 === PC ? void 0 : PC.opaque, KC || null === AC || void 0 === AC ? void 0 : AC.opaque, DC, !1, lC, aC), KC && (this.CDC.drawn += this.maker.bundleDraws(CC, KC, DC)), this.collectList(CC, null === PC || void 0 === PC ? void 0 : PC.alphaTest, void 0, DC, !1, lC, aC), this.collectList(CC, null === PC || void 0 === PC ? void 0 : PC.transparent, null === AC || void 0 === AC ? void 0 : AC.transparent, DC, !0, oC, aC)
      }
      collectList(CC, DC, lC, oC, aC, PC, AC) {
        var KC;
        const LC = PC.length;
        DC && this.maker.pushDraws(CC, DC.units, DC.units.length, oC, aC, PC, DC.rows), lC && (this.CDC.drawn += this.maker.pushDraws(CC, lC, lC.length, oC, aC, PC));
        const vC = aC ? null === (KC = this.modelMeshes.group(oC)) || void 0 === KC ? void 0 : KC.text : void 0;
        vC && this.maker.pushDraws(CC, vC.units, vC.units.length, oC, !0, PC, vC.rows), AC && aP(PC, LC)
      }
    }

    function lP(CC, DC) {
      return CC.program.id - DC.program.id || CC.material.owner.uniqueId - DC.material.owner.uniqueId
    }

    function oP(CC, DC) {
      return CC.material.owner.uniqueId - DC.material.owner.uniqueId
    }

    function aP(CC, DC) {
      for (let lC = DC + 1; lC < CC.length; lC++) {
        const oC = CC[lC];
        let aC = lC - 1;
        for (; aC >= DC && oP(CC[aC], oC) > 0; aC--) CC[aC + 1] = CC[aC];
        CC[aC + 1] = oC
      }
    }
    const PP = {};

    function AP(CC) {
      return CC.hasThinInstances ? "thin" : CC.ELC || CC._userInstancedBuffersStorage ? "instanced" : "none"
    }

    function KP(CC, DC, lC) {
      return CC ? (lC._needUVs = !0, CC.optimizeUVAllocation && (0, BC.E)(CC.matrix) ? (lC[`${DC}DIRECTUV`] = CC.uvSet + 1, lC[`MAINUV${CC.uvSet+1}`] = !0) : lC[`${DC}DIRECTUV`] = 0, !0) : (lC[`${DC}DIRECTUV`] = 0, !1)
    }

    function LP(CC) {
      const DC = new Map;
      for (const lC in CC) {
        if (95 === lC.charCodeAt(0)) continue;
        const oC = CC[lC],
          aC = typeof oC;
        "number" === aC || "string" === aC ? DC.set(lC, String(oC)) : oC && "function" !== aC && DC.set(lC, !0)
      }
      return DC
    }

    function vP(CC) {
      const DC = {
        markAllAsDirty: () => {}
      };
      for (const {
          defines: lC
        }
        of CC.features)
        for (const CC in lC) DC[CC] = lC[CC];
      return DC
    }

    function bP(CC) {
      const DC = CC.parts.geometry;
      return null !== DC && void 0 !== DC && DC.live ? DC : null
    }

    function cP(CC) {
      var DC;
      return null !== (DC = bP(CC)) && void 0 !== DC ? DC : PP
    }
    class hP {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
        this.resources = CC, this.warnOnce = DC, this.programWithModel = lC, this.packFailed = oC, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
      }
      programFor(CC, DC, lC, oC, aC) {
        const PC = DC.owner;
        let AC = this.drawStates.get(DC);
        if (!AC) {
          const CC = DC.parts.materials[DC.range];
          if (!CC) return this.warnOnce("model", `${lC.name} on ${PC.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
          AC = {
            defines: vP(CC),
            model: CC,
            modelVersion: -1,
            definesKey: "",
            program: null,
            instancing: aC,
            groupId: oC,
            geometry: null,
            instanceLayout: null,
            definesBits: 0,
            packVariant: 0
          }, this.drawStates.set(DC, AC)
        }
        if (this.programCurrent(AC, DC, aC, oC)) return AC.program;
        const {
          model: KC
        } = AC, LC = cP(DC), vC = this.instanceLayout(PC, aC), bC = this.definesBits(PC);
        if (!this.prepareModelDefines(CC, PC, KC, AC.defines, oC, aC)) return null;
        AC.instancing = aC, AC.groupId = oC, AC.modelVersion = KC.version, AC.geometry = LC, AC.instanceLayout = vC, AC.definesBits = bC;
        const cC = function(CC) {
          let DC = "";
          for (const [lC, oC] of CC) DC += !0 === oC ? `${lC};` : `${lC}=${oC};`;
          return DC
        }(LP(AC.defines));
        return cC === AC.definesKey && AC.packVariant === this.modelPackVariant && AC.program && !this.packFailed(AC.program) || (AC.definesKey = cC, AC.packVariant = this.modelPackVariant, AC.program = this.programWithModel(KC, AC.defines, cC)), AC.program
      }
      programCurrent(CC, DC, lC, oC) {
        return null !== CC.program && !this.packFailed(CC.program) && CC.instancing === lC && CC.groupId === oC && this.definesHold(CC, DC, lC)
      }
      definesHold(CC, DC, lC) {
        return CC.modelVersion === CC.model.version && CC.geometry === cP(DC) && CC.instanceLayout === this.instanceLayout(DC.owner, lC) && CC.definesBits === this.definesBits(DC.owner) && CC.packVariant === this.modelPackVariant
      }
      modelPackKind(CC) {
        var DC;
        return 0 === this.modelPackVariant ? null : null !== (DC = (0, jC.x)(CC, uC.i.name)) && void 0 !== DC && DC.active ? "placed" : CC.item ? "item" : CC.lifeform ? "lifeform" : CC.box ? "box" : null
      }
      instanceLayout(CC, DC) {
        var lC, oC, aC;
        return "thin" === DC ? null !== (aC = this.resources.eCC.get(CC)) && void 0 !== aC ? aC : null : "instanced" === DC && null !== (lC = null === (oC = CC._userInstancedBuffersStorage) || void 0 === oC ? void 0 : oC.interleavedKinds) && void 0 !== lC ? lC : null
      }
      definesBits(CC) {
        const DC = this.view;
        return (CC.visibility < 1 ? 1 : 0) | (CC.hasVertexAlpha ? 2 : 0) | (CC.applyFog ? 4 : 0) | (CC.useVertexColors ? 8 : 0) | (CC.nonUniformScaling ? 16 : 0) | (DC.fogEnabled && 0 !== DC.fogMode ? 32 : 0) | (DC.lightsEnabled ? 64 : 0) | DC.lightCount << 7
      }
      prepareLightDefines(CC, DC, lC) {
        let oC = 0;
        if (this.view.lightsEnabled && !DC) {
          const DC = Math.min(lC, 4);
          for (; oC < this.view.lightCount && (CC[`LIGHT${oC}`] = !0, CC[`LITE_LIGHT${oC}_SLOT`] = oC, oC++, CC._needNormals = !0, oC !== DC););
        }
        for (let aC = oC; aC < 4; aC++) CC[`LIGHT${aC}`] = !1, CC[`LITE_LIGHT${aC}_SLOT`] = void 0
      }
      prepareModelDefines(CC, DC, lC, oC, aC, PC) {
        const {
          features: AC
        } = lC;
        oC._needNormals = !1, oC._needUVs = !1;
        const KC = this.view;
        this.prepareLightDefines(oC, lC.disableLighting, lC.maxSimultaneousLights), oC.MAINUV1 = !1, oC.MAINUV2 = !1;
        const LC = lC.diffuseTexture;
        LC ? (oC._needUVs = !0, oC.DIFFUSE = !0, LC.optimizeUVAllocation && (0, BC.E)(LC.matrix) ? (oC.DIFFUSEDIRECTUV = LC.uvSet + 1, oC[`MAINUV${LC.uvSet+1}`] = !0) : oC.DIFFUSEDIRECTUV = 0, LC.uvSet > 1 && this.warnOnce(`uvset:${lC.name}`, `${lC.name} samples UV set ${LC.uvSet+1}, which is not supported`)) : (oC.DIFFUSE = !1, oC.DIFFUSEDIRECTUV = 0);
        const vC = lC.opacityTexture,
          bC = lC.emissiveTexture;
        oC.OPACITY = KP(vC, "OPACITY", oC), oC.OPACITYRGB = null !== vC && vC.getAlphaFromRGB, oC.EMISSIVE = KP(bC, "EMISSIVE", oC), (vC && vC.uvSet > 1 || bC && bC.uvSet > 1) && this.warnOnce(`uvset:${lC.name}`, `${lC.name} samples a UV set past 2, which is not supported`);
        const cC = lC.reflectionTexture,
          hC = null !== cC;
        if (hC) {
          if (!this.resources.boundTexture(cC)) return !1;
          oC._needNormals = !0
        }
        oC.REFLECTION = hC, oC.REFLECTIONMAP_3D = hC, oC.REFLECTIONMAP_SKYBOX = hC, oC.REFLECTIONMAP_OPPOSITEZ = hC && (CC.useRightHandedSystem ? !cC.invertZ : cC.invertZ), oC.ROUGHNESS = hC && lC.roughness > 0, oC.REFLECTIONOVERALPHA = hC && lC.useReflectionOverAlpha, oC.LITE_REFLECTION_LUMINANCE = hC && "cube" === cC.source.kind && cC.source.luminance, (DC.skeleton || DC.morphTargetManager) && this.warnOnce(`skin:${DC.name}`, `${DC.name} has bones or morph targets, which are not supported`), oC.FOG = lC.fogEnabled && DC.applyFog && KC.fogEnabled && 0 !== KC.fogMode, oC.NONUNIFORMSCALING = DC.nonUniformScaling;
        const {
          visibility: kC,
          hasVertexAlpha: QC
        } = DC;
        oC.ALPHATEST = (0, jC.V)(lC, kC, QC), oC.ALPHAFROMDIFFUSE = (0, jC.hb)(lC), oC.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== lC.transparencyMode, oC.ALPHABLEND = null === lC.transparencyMode || (0, jC.T)(lC, kC, QC), oC.PREMULTIPLYALPHA = 7 === lC.alphaMode || 8 === lC.alphaMode, oC.EMISSIVEASILLUMINATION = lC.useEmissiveAsIllumination, oC.LINKEMISSIVEWITHDIFFUSE = lC.linkEmissiveWithDiffuse, oC.TWOSIDEDLIGHTING = !lC.backFaceCulling && lC.twoSidedLighting, oC.INSTANCES = "none" !== PC, oC.THIN_INSTANCES = "thin" === PC, oC.LITE_FRONT_LAYER = aC >= 1;
        for (const {
            feature: wC,
            state: uC,
            active: jC
          }
          of AC) {
          var rC, yC;
          if (jC) null === (rC = (yC = (0, dD.h)(wC)).prepareDefinesBeforeAttributes) || void 0 === rC || rC.call(yC, uC, oC, CC, DC)
        }
        this.modelPackKind(lC) && (oC._needNormals = !0), oC.NORMAL = oC._needNormals && DC.isVerticesDataPresent("normal"), oC.UV1 = oC._needUVs && DC.isVerticesDataPresent("uv"), oC.UV2 = oC._needUVs && DC.isVerticesDataPresent("uv2");
        const iC = DC.useVertexColors && DC.isVerticesDataPresent("color");
        oC.VERTEXCOLOR = iC, oC.VERTEXALPHA = DC.hasVertexAlpha && iC, oC.INSTANCESCOLOR = "none" !== PC && DC.isVerticesDataPresent("instanceColor");
        for (const {
            feature: wC,
            state: uC,
            active: jC
          }
          of AC) {
          var XC, RC;
          if (jC) null === (XC = (RC = (0, dD.h)(wC)).prepareDefines) || void 0 === XC || XC.call(RC, uC, oC, CC, DC, lC)
        }
        const EC = CC.eQ();
        for (const {
            feature: wC,
            state: uC,
            active: jC
          }
          of AC) {
          var xC, nC;
          if (jC && !1 === (null === (xC = (nC = (0, dD.h)(wC)).isReadyForSubMesh) || void 0 === xC ? void 0 : xC.call(nC, uC, oC, CC, EC))) return !1
        }
        return !0
      }
    }

    function kP(CC, DC, lC) {
      return CC.codeVersion !== DC.version && function(CC, DC) {
        const lC = [],
          oC = [];
        for (const {
            feature: hC,
            state: kC,
            active: QC
          }
          of DC.features) {
          var aC, PC, AC, KC;
          if (QC) QP(null === (aC = (PC = (0, dD.h)(hC)).getCustomCode) || void 0 === aC ? void 0 : aC.call(PC, kC, "vertex", nC.d.WGSL), lC), QP(null === (AC = (KC = (0, dD.h)(hC)).getCustomCode) || void 0 === AC ? void 0 : AC.call(KC, kC, "fragment", nC.d.WGSL), oC)
        }
        const LC = [];
        for (const {
            feature: hC,
            state: kC
          }
          of DC.features) {
          var vC, bC;
          const CC = null === (vC = (bC = (0, dD.h)(hC)).getUniforms) || void 0 === vC ? void 0 : vC.call(bC, kC, nC.d.WGSL);
          for (const DC of null !== (cC = null === CC || void 0 === CC ? void 0 : CC.ubo) && void 0 !== cC ? cC : []) {
            var cC;
            DC.size && DC.type && LC.push({
              name: DC.name,
              type: DC.type,
              arraySize: DC.arraySize
            })
          }
        }
        CC.vertexCode = lC, CC.fragmentCode = oC, CC.pluginUniforms = LC, CC.codeKey = JSON.stringify([lC, oC, LC]), CC.codeVersion = DC.version
      }(CC, DC), `${lC}#${CC.codeKey}`
    }

    function QP(CC, DC) {
      if (CC)
        for (const lC in CC) CC[lC] && DC.push([lC, CC[lC]])
    }
    const rP = new Map([
      [512, "never"],
      [513, "greater"],
      [514, "equal"],
      [515, "greater-equal"],
      [516, "less"],
      [517, "not-equal"],
      [518, "less-equal"],
      [519, "always"]
    ]);
    class yP {
      constructor(CC) {
        this.warnOnce = CC, this.states = new Map
      }
      renderState(CC, DC, lC, oC) {
        var aC;
        let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
          AC = null !== (aC = CC.sideOrientation) && void 0 !== aC ? aC : DC.sideOrientation;
        DC._getWorldMatrixDeterminant() < 0 && (AC = 0 === AC ? 1 : 0);
        const KC = "triangle-list" === PC,
          LC = lC ? CC.alphaMode : 0,
          vC = (!lC || (0 === LC || CC.forceDepthWrite)) && !CC.disableDepthWrite,
          bC = KC && CC.backFaceCulling ? CC.cullBackFaces ? "back" : "front" : "none",
          cC = KC && 0 !== AC ? "ccw" : "cw",
          hC = CC.depthFunction,
          kC = KC ? CC.zOffset : 0,
          QC = KC ? CC.zOffsetUnits : 0,
          rC = !CC.disableColorWrite;
        return oC && oC.alphaMode === LC && oC.depthWrite === vC && oC.depthFunction === hC && oC.cullMode === bC && oC.frontFace === cC && oC.zOffset === kC && oC.zOffsetUnits === QC && oC.colourWrite === rC && oC.topology === PC ? oC : this.stateFor(LC, vC, hC, bC, cC, kC, QC, rC, PC)
      }
      stateFor(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        const vC = `${CC}|${DC}|${lC}|${oC}|${aC}|${PC}|${AC}|${KC}|${LC}`;
        let bC = this.states.get(vC);
        if (!bC) {
          var cC;
          const hC = CC ? PD(CC) : null;
          CC && !hC && this.warnOnce(`alpha:${CC}`, `alpha mode ${CC} is not supported`), bC = {
            key: vC,
            alphaMode: CC,
            depthFunction: lC,
            zOffset: PC,
            zOffsetUnits: AC,
            topology: LC,
            blend: hC,
            depthWrite: DC,
            depthCompare: lC && null !== (cC = rP.get(lC)) && void 0 !== cC ? cC : null,
            cullMode: oC,
            frontFace: aC,
            depthBias: -AC,
            depthBiasSlopeScale: -PC,
            colourWrite: KC
          }, this.states.set(vC, bC)
        }
        return bC
      }
    }
    var iP = lC(39419);

    function XP(CC) {
      if (!CC.frozen) return -1;
      let DC = CC.version;
      for (const {
          feature: lC,
          state: oC,
          active: aC
        }
        of CC.features) {
        if (!aC || !lC.bind) continue;
        const CC = (0, dD.h)(lC).uniformsVersion;
        if (!CC) return -1;
        DC += CC(oC)
      }
      return DC
    }
    class RP {
      constructor(CC, DC, lC) {
        this.slots = CC, this.data = DC, this.textures = lC, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
      }
      updateFloat(CC, DC) {
        this.write4(CC, DC, 0, 0, 0, 1)
      }
      updateFloat2(CC, DC, lC) {
        this.write4(CC, DC, lC, 0, 0, 2)
      }
      updateFloat3(CC, DC, lC, oC) {
        this.write4(CC, DC, lC, oC, 0, 3)
      }
      updateFloat4(CC, DC, lC, oC, aC) {
        this.write4(CC, DC, lC, oC, aC, 4)
      }
      updateVector3(CC, DC) {
        this.write4(CC, DC.x, DC.y, DC.z, 0, 3)
      }
      updateVector4(CC, DC) {
        this.write4(CC, DC.x, DC.y, DC.z, DC.w, 4)
      }
      updateColor3(CC, DC) {
        this.write4(CC, DC.r, DC.g, DC.b, 0, 3)
      }
      updateColor4(CC, DC, lC) {
        this.write4(CC, DC.r, DC.g, DC.b, lC, 4)
      }
      updateFloatsFrom(CC, DC, lC, oC) {
        const aC = this.slots.get(CC);
        if (!aC) return;
        const PC = this.data,
          AC = aC.offset;
        for (let KC = 0; KC < oC; KC++) PC[AC + KC] = DC[lC + KC]
      }
      updateFloat3TimesFloats(CC, DC, lC, oC) {
        const aC = this.slots.get(CC);
        if (!aC) return;
        const PC = this.data,
          AC = aC.offset;
        PC[AC] = DC[lC] * oC[0], PC[AC + 1] = DC[lC + 1] * oC[1], PC[AC + 2] = DC[lC + 2] * oC[2]
      }
      QDC(CC, DC) {
        const lC = this.slots.get(CC);
        lC && this.data.set(DC.m, lC.offset)
      }
      updateMatrixFloats(CC, DC) {
        const lC = this.slots.get(CC);
        lC && this.data.set(DC, lC.offset)
      }
      updateFloatArray(CC, DC) {
        const lC = this.slots.get(CC);
        if (!lC) return;
        if (!lC.arraySize || lC.stride === lC.floats) return void this.data.set(DC, lC.offset);
        const oC = Math.min(DC.length, lC.floats * lC.arraySize);
        for (let aC = 0; aC < oC; aC++) this.data[lC.offset + Math.floor(aC / lC.floats) * lC.stride + aC % lC.floats] = DC[aC]
      }
      updateArray(CC, DC) {
        this.updateFloatArray(CC, DC)
      }
      setTexture(CC, DC) {
        this.textures.set(CC, DC), this.expected.delete(CC)
      }
      expectTexture(CC) {
        this.textures.set(CC, null), this.expected.add(CC)
      }
      write4(CC, DC, lC, oC, aC, PC) {
        const AC = this.slots.get(CC);
        if (!AC) return;
        const KC = this.data,
          LC = AC.offset;
        KC[LC] = DC, PC > 1 && (KC[LC + 1] = lC), PC > 2 && (KC[LC + 2] = oC), PC > 3 && (KC[LC + 3] = aC)
      }
    }

    function EP(CC, DC) {
      const lC = ba,
        oC = iP.i,
        aC = CC.lights,
        PC = Math.min(CC.lightCount, 8);
      for (let AC = 0; AC < PC; AC++) {
        const CC = lC.lights + AC * lC.lightStride,
          PC = AC * iP.d;
        DC[CC] = aC[PC + oC.vector], DC[CC + 1] = aC[PC + oC.vector + 1], DC[CC + 2] = aC[PC + oC.vector + 2], DC[CC + 3] = aC[PC + oC.kind] === iP.g.directional ? 1 : 0, DC[CC + 4] = aC[PC + oC.diffuse], DC[CC + 5] = aC[PC + oC.diffuse + 1], DC[CC + 6] = aC[PC + oC.diffuse + 2], DC[CC + 7] = aC[PC + oC.range], DC[CC + 8] = aC[PC + oC.specular], DC[CC + 9] = aC[PC + oC.specular + 1], DC[CC + 10] = aC[PC + oC.specular + 2], DC[CC + 11] = aC[PC + oC.range]
      }
      DC[lC.fogInfos] = CC.fogMode, DC[lC.fogInfos + 1] = CC.fogStart, DC[lC.fogInfos + 2] = CC.fogEnd, DC[lC.fogInfos + 3] = CC.fogDensity, DC[lC.fogColour] = CC.fogColour[0], DC[lC.fogColour + 1] = CC.fogColour[1], DC[lC.fogColour + 2] = CC.fogColour[2], DC[lC.outputHeight] = CC.renderHeight, DC[lC.animTick] = CC.animTick, DC[lC.timeMs] = CC.timeMs
    }
    class xP {
      constructor(CC) {
        this.instancesOf = CC
      }
      refreshModelUniforms(CC, DC, lC, oC) {
        const aC = XP(lC);
        if (aC >= 0 && aC === DC.heldVersion && DC.textures.get("diffuseSampler") === lC.diffuseTexture && DC.textures.get("reflectionCubeSampler") === lC.reflectionTexture && DC.textures.get("opacitySampler") === lC.opacityTexture && DC.textures.get("emissiveSampler") === lC.emissiveTexture) return !0;
        if (aC < 0)
          for (const PC of this.instancesOf(lC)) PC.heldVersion = -1;
        return this.writeModelUniforms(CC, DC, lC, oC), DC.heldVersion = aC, !1
      }
      writeModelUniforms(CC, DC, lC, oC) {
        const {
          ubo: aC
        } = DC, PC = lC.diffuseTexture, AC = lC.diffuseColor;
        aC.updateFloat4("vDiffuseColor", AC[0], AC[1], AC[2], lC.alpha), PC && (aC.updateFloat2("vDiffuseInfos", PC.uvSet, PC.level), aC.updateMatrixFloats("diffuseMatrix", PC.matrix)), aC.updateFloat("alphaCutOff", lC.alphaCutOff), aC.updateFloatsFrom("vEmissiveColor", lC.emissiveColor, 0, 3), aC.updateFloat3TimesFloats("vAmbientColor", oC.ambientColour, 0, lC.ambientColor);
        const KC = lC.specularColor;
        aC.updateFloat4("vSpecularColor", KC[0], KC[1], KC[2], lC.specularPower), aC.setTexture("diffuseSampler", PC);
        const LC = lC.opacityTexture;
        LC && (aC.updateFloat2("vOpacityInfos", LC.uvSet, LC.level), aC.updateMatrixFloats("opacityMatrix", LC.matrix)), aC.setTexture("opacitySampler", LC);
        const vC = lC.emissiveTexture;
        vC && (aC.updateFloat2("vEmissiveInfos", vC.uvSet, vC.level), aC.updateMatrixFloats("emissiveMatrix", vC.matrix)), aC.setTexture("emissiveSampler", vC);
        const bC = lC.reflectionTexture;
        bC && aC.updateMatrixFloats("reflectionMatrix", bC.matrix), aC.updateFloat2("vReflectionInfos", bC ? bC.level * CC.iblIntensity : 0, lC.roughness), aC.setTexture("reflectionCubeSampler", bC);
        const cC = CC.eQ();
        for (const {
            feature: QC,
            state: rC,
            active: yC
          }
          of lC.features) {
          var hC, kC;
          if (yC) null === (hC = (kC = (0, dD.h)(QC)).bind) || void 0 === hC || hC.call(kC, rC, aC, CC, cC)
        }
      }
    }

    function nP(CC) {
      const DC = CC.replace(/\s+/g, "");
      return /u32|^vec\du$/.test(DC) ? "u32" : /i32|^vec\di$/.test(DC) ? "i32" : "f32"
    }

    function wP(CC, DC) {
      const lC = CC.getSize(),
        oC = nP(DC),
        aC = CC => 4 === lC ? `${CC}x4` : 2 === lC ? `${CC}x2` : null;
      if ("f32" === oC) {
        if (5126 === CC.type) return 1 === lC ? "float32" : lC >= 2 && lC <= 4 ? `float32x${lC}` : null;
        if (!CC.normalized) return null;
        switch (CC.type) {
          case 5121:
            return aC("unorm8");
          case 5120:
            return aC("snorm8");
          case 5123:
            return aC("unorm16");
          case 5122:
            return aC("snorm16")
        }
        return null
      }
      const PC = "u32" === oC ? "uint" : "sint";
      switch (CC.type) {
        case 5125:
        case 5124:
          return 1 === lC ? `${PC}32` : lC <= 4 ? `${PC}32x${lC}` : null;
        case 5121:
        case 5120:
          return aC(`${PC}8`);
        case 5123:
        case 5122:
          return aC(`${PC}16`)
      }
      return null
    }

    function uP(CC) {
      var DC;
      const lC = /(8|16|32)(?:x(\d))?$/.exec(CC);
      return lC ? Number(lC[1]) / 8 * Number(null !== (DC = lC[2]) && void 0 !== DC ? DC : 1) : 4
    }
    class jP {
      constructor(CC, DC, lC) {
        this.resources = CC, this.limits = DC, this.warnOnce = lC, this.layouts = new Map
      }
      resolveInputs(CC, DC, lC, oC) {
        const aC = [],
          PC = lC.program.attributes,
          AC = [];
        for (let bC = 0; bC < PC.length; bC++) {
          const lC = PC[bC],
            KC = lC.optional ? null : this.resources.vertexInput(CC, lC.name, oC);
          if (!KC) {
            const CC = nP(lC.type),
              DC = "u32" === CC ? "uint32x4" : "i32" === CC ? "sint32x4" : "float32x4";
            AC.push(null);
            const oC = aC.find((CC => null === CC.data));
            oC ? oC.attributes.push({
              shaderLocation: bC,
              offset: 0,
              format: DC
            }) : aC.push({
              data: null,
              base: 0,
              stride: 0,
              step: "vertex",
              attributes: [{
                shaderLocation: bC,
                offset: 0,
                format: DC
              }]
            });
            continue
          }
          const LC = KC.getBuffer();
          AC.push(KC);
          const vC = wP(KC, lC.type);
          if (!vC) return this.warnOnce(`format:${DC}:${lC.name}`, `${DC}'s ${lC.name} (type ${KC.type}, size ${KC.getSize()}) has no WebGPU vertex format`), null;
          const cC = KC.getIsInstanced() ? "instance" : "vertex",
            hC = KC.byteStride,
            kC = uP(vC),
            QC = aC.find((CC => CC.data === LC && CC.stride === hC && CC.step === cC && KC.byteOffset >= CC.base && KC.byteOffset - CC.base + kC <= hC));
          QC ? QC.attributes.push({
            shaderLocation: bC,
            offset: KC.byteOffset - QC.base,
            format: vC
          }) : aC.push({
            data: LC,
            base: KC.byteOffset,
            stride: hC,
            step: cC,
            attributes: [{
              shaderLocation: bC,
              offset: 0,
              format: vC
            }]
          })
        }
        if (aC.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${DC}`, `${DC} needs ${aC.length} vertex buffers`), null;
        let KC = "";
        for (const bC of aC) {
          KC += `${bC.stride}${"instance"===bC.step?"i":"v"}`;
          for (const CC of bC.attributes) KC += `,${CC.shaderLocation}:${CC.offset}:${CC.format}`;
          KC += ";"
        }
        let LC = this.layouts.get(KC);
        LC || (LC = {
          key: KC,
          buffers: aC.map((CC => ({
            arrayStride: CC.stride,
            stepMode: CC.step,
            attributes: CC.attributes
          }))),
          instanceEnds: aC.map((CC => {
            let DC = -1;
            if ("instance" === CC.step)
              for (const lC of CC.attributes) DC = Math.max(DC, lC.offset + uP(lC.format));
            return DC
          }))
        }, this.layouts.set(KC, LC));
        const vC = aC.map((CC => CC.base));
        return {
          program: lC,
          sources: AC,
          layout: LC,
          slotData: aC.map((CC => CC.data)),
          oDC: vC,
          buffers: [],
          offsets: vC,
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

    function SP(CC, DC, lC, oC) {
      const aC = DC.program.program.attributes;
      for (let PC = 0; PC < aC.length; PC++) {
        if ((aC[PC].optional ? null : lC.vertexInput(CC, aC[PC].name, oC)) !== DC.sources[PC]) return !1
      }
      return !0
    }
    const BP = 64;
    class sP {
      constructor(CC, DC, lC, oC) {
        this.device = CC, this.layout = DC, this.frameBuffer = lC, this.label = oC, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
      }
      ensure(CC) {
        if (CC * BP <= this.data.length) return !1;
        let DC = 2 * this.data.length;
        for (; CC * BP > DC;) DC *= 2;
        const lC = new Float32Array(DC);
        return lC.set(this.data), this.data = lC, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
      }
      write(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aC = this.data,
          PC = CC * BP;
        let AC = aC[PC + 16] !== lC;
        for (let KC = 0; KC < 16 && !AC; KC++) AC = aC[PC + KC] !== DC[oC + KC];
        if (AC) {
          for (let CC = 0; CC < 16; CC++) aC[PC + CC] = DC[oC + CC];
          aC[PC + 16] = lC
        }
        return AC
      }
      upload(CC, DC) {
        this.device.queue.writeBuffer(this.buffer, CC * ca, this.data, CC * BP, (DC - CC) * BP)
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

    function ZP(CC) {
      return CC.gpu[BC.e.lite] ??= CC.materials.map(((DC, lC) => ({
        parts: CC,
        range: lC,
        owner: CC.owner
      })))
    }

    function UP(CC) {
      var DC, lC, oC;
      return null !== (DC = null !== (lC = null === (oC = CC.parts.materials[CC.range]) || void 0 === oC ? void 0 : oC.mirror) && void 0 !== lC ? lC : CC.owner.material) && void 0 !== DC ? DC : null
    }
    const TP = ["opaque", "alphaTest", "transparent", "text"];

    function dP(CC) {
      for (const DC of TP) CC[DC].units.length = 0, CC[DC].rows.length = 0
    }
    class MP {
      constructor() {
        this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, TD.d)("Lite: ")
      }
      attach(CC, DC) {
        this.model = CC, this.mirror = DC
      }
      get worlds() {
        return this.model.nodes.Zc
      }
      get visibility() {
        return this.model.meshes.visibility
      }
      group(CC) {
        return this.groups.get(CC)
      }
      forEachGroup(CC) {
        this.groups.forEach(CC)
      }
      forEachSelected(CC) {
        for (const [DC, lC] of this.groups)
          for (const oC of TP)
            for (const aC of lC[oC].units) CC(aC.owner, "text" === oC ? "transparent" : oC, DC)
      }
      select(CC, DC) {
        this.frame++, this.selectedCount = 0, this.groups.forEach(dP);
        const {
          model: lC,
          mirror: oC
        } = this;
        if (!lC || !oC || !CC) return;
        this.rows.length < lC.nodes.mc && (this.rows = new Int32Array(lC.nodes.mc));
        const aC = this.rows,
          PC = lC.meshes;
        for (let KC = 0; KC < PC.looseCount; KC++) {
          const CC = PC.loose[KC],
            lC = oC.nodes[CC];
          lC && !lC.isBlocked && lC.isEnabled() && !lC.xc.hasAZeroComponent && PC.selects(CC, DC.frustum) && (this.activate(lC, CC), this.selectedCount++)
        }
        const AC = PC.selectTextPlanes(DC.frustum, aC);
        for (let KC = 0; KC < AC; KC++) {
          const DC = aC[KC],
            PC = oC.nodes[DC],
            AC = lC.meshes.parts[DC];
          if (!PC.isVisible || !(PC.visibility > 0) || 0 === (PC.layerMask & CC.layerMask) || !AC) continue;
          const LC = this.groupOf(lC.meshes.layer[DC]).text;
          for (const CC of ZP(AC)) LC.units.push(CC), LC.rows.push(DC);
          this.selectedCount++
        }
      }
      instanceBatch(CC) {
        const DC = this.batchOf(CC);
        return DC.dispatched || (DC.dispatched = DC.renderSelf = !0, DC.row = this.rowOf(CC)), DC
      }
      rowOf(CC) {
        return CC.row
      }
      activate(CC, DC) {
        if (!CC.lH) {
          const lC = CC;
          if (lC.ELC) {
            const CC = this.batchOf(lC);
            CC.dispatched = !0, CC.renderSelf = !0, CC.row = DC
          }
          return void this.dispatch(lC, DC, DC)
        }
        const lC = CC,
          oC = lC.xLC;
        if (oC._getWorldMatrixDeterminant() >= 0 !== lC._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${oC.name}`, `A mirrored InstancedMesh of ${oC.name} is not drawn yet`);
        const aC = this.batchOf(oC);
        aC.instances.push(lC), aC.rows.push(DC), aC.dispatched || (aC.dispatched = !0, this.dispatch(oC, DC, this.rowOf(oC)))
      }
      batchOf(CC) {
        let DC = this.batches.get(CC);
        return DC || (DC = {
          frame: 0,
          dispatched: !1,
          renderSelf: !1,
          row: -1,
          instances: [],
          rows: []
        }, this.batches.set(CC, DC)), DC.frame !== this.frame && (DC.frame = this.frame, DC.dispatched = !1, DC.renderSelf = !1, DC.instances.length = 0, DC.rows.length = 0), DC
      }
      dispatch(CC, DC, lC) {
        const {
          layer: oC,
          parts: aC
        } = this.model.meshes;
        if (!aC[DC]) return;
        const PC = this.groupOf(oC[DC]),
          AC = CC;
        for (const KC of ZP(aC[DC])) {
          const CC = UP(KC);
          if (!CC) continue;
          const DC = CC.needAlphaBlendingForMesh(AC) ? PC.transparent : CC.needAlphaTestingForMesh(AC) ? PC.alphaTest : PC.opaque;
          DC.units.push(KC), DC.rows.push(lC)
        }
      }
      groupOf(CC) {
        let DC = this.groups.get(CC);
        return DC || (DC = {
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
        }, this.groups.set(CC, DC)), DC
      }
    }

    function IP(CC) {
      CC.opaque.length = 0, CC.transparent.length = 0
    }
    class eP {
      constructor() {
        this.eK = new Map, this.enabled = [], this.groups = new Map, this.pb = [], this.warned = new Set, this.selected = 0, this.drawn = 0
      }
      add(CC) {
        if (this.eK.has(CC)) return;
        const DC = {
          mesh: CC,
          observer: CC.onEffectiveEnabledStateChangedObservable.add((CC => {
            this.fn(DC, CC)
          })),
          index: -1,
          steady: null
        };
        this.eK.set(CC, DC), this.fn(DC, CC.isEnabled())
      }
      remove(CC) {
        const DC = this.eK.get(CC);
        DC && (DC.observer.remove(!0), this.fn(DC, !1), this.eK.delete(CC))
      }
      dropSteady() {
        for (const CC of this.eK.values()) CC.steady = null
      }
      base(CC) {
        return this.eK.get(CC)
      }
      drawStats() {
        return {
          drawn: this.drawn,
          selected: this.selected,
          eK: this.eK.size
        }
      }
      forEachSelected(CC) {
        for (const [DC, lC] of this.groups) {
          for (const oC of lC.opaque) CC(oC.owner, "opaque", DC);
          for (const oC of lC.transparent) CC(oC.owner, "transparent", DC)
        }
        for (const DC of this.pb) CC(DC.mesh, "opaque", 0)
      }
      group(CC) {
        return this.groups.get(CC)
      }
      forEachGroup(CC) {
        this.groups.forEach(CC)
      }
      select(CC, DC) {
        if (this.drawn = 0, this.selected = 0, this.pb.length = 0, this.groups.forEach(IP), !CC) return;
        const lC = this.enabled;
        for (let oC = 0; oC < lC.length; oC++) {
          const aC = lC[oC];
          if (aC.steady && DC(aC, CC)) {
            this.selected++, this.pb.push(aC);
            continue
          }
          const PC = aC.mesh;
          if (PC.isBlocked || PC.xc.hasAZeroComponent) continue;
          if (!PC.isVisible || PC.visibility <= 0 || 0 === (PC.layerMask & CC.layerMask)) continue;
          if (PC.ELC) {
            this.warned.has(PC.name) || (this.warned.add(PC.name), console.warn(`Lite: thin instance base ${PC.name} has InstancedMeshes and is not drawn`));
            continue
          }
          const {
            parts: AC
          } = PC;
          if (!AC) continue;
          PC.computeWorldMatrix(), this.selected++;
          const KC = this.listsFor(PC.renderingGroupId);
          for (const CC of ZP(AC)) {
            const DC = UP(CC);
            DC && (DC.needAlphaBlendingForMesh(PC) ? KC.transparent.push(CC) : KC.opaque.push(CC))
          }
        }
      }
      fn(CC, DC) {
        if (DC === CC.index >= 0) return;
        CC.steady = null;
        const lC = this.enabled;
        if (DC) CC.index = lC.length, lC.push(CC);
        else {
          const DC = lC.pop();
          DC !== CC && (lC[CC.index] = DC, DC.index = CC.index), CC.index = -1
        }
      }
      listsFor(CC) {
        let DC = this.groups.get(CC);
        return DC || (DC = {
          opaque: [],
          transparent: []
        }, this.groups.set(CC, DC)), DC
      }
    }
    var qP = lC(41883);
    class tP {
      constructor() {
        this.bundle = null, this.stale = !0, this.eK = new Set
      }
    }
    class FP {
      constructor(CC, DC, lC) {
        this.device = CC, this.slots = DC, this.host = lC, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new tP, this.HJ = new tP, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new CP, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = CC => {
          CC.seen !== this.frame && (CC.draw && (CC.draw = null, this.args[5 * CC.slot + 1] = 0, this.argsDirty = !0, this.HJ.stale ||= CC.HJ), this.frame - CC.seen > 120 && (this.records.delete(CC.unit), this.freeSlots.push(CC.slot), CC.recorded && (this.bundleOf(CC).stale = !0)))
        }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(CC) {
          var DC, lC;
          let oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (DC = null === (lC = globalThis.navigator) || void 0 === lC ? void 0 : lC.userAgent) && void 0 !== DC ? DC : "";
          const aC = CC.adapterInfo;
          return "intel" === (null === aC || void 0 === aC ? void 0 : aC.vendor) && "gen-12lp" === aC.architecture && oC.includes("Windows")
        }(CC), (0, qP.I)(this.direct)
      }
      uZ() {
        this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, qP.I)(this.directThisFrame)
      }
      add(CC, DC, lC, oC) {
        let aC = this.records.get(CC);
        return aC || (aC = this.createRecord(CC), this.records.set(CC, aC)), aC.recorded && OP(aC, DC) || (this.bundleOf(aC).stale = !0), this.place(aC, DC, lC, oC), aC
      }
      bundleOf(CC) {
        return CC.HJ ? this.HJ : this.main
      }
      addAgain(CC, DC, lC, oC) {
        CC.recorded || (this.bundleOf(CC).stale = !0), this.place(CC, DC, lC, oC)
      }
      place(CC, DC, lC, oC) {
        CC.seen = this.frame, CC.HJ && null === CC.draw && (this.HJ.stale = !0), CC.draw = DC, this.drawn++, lC && this.slots.write(CC.slot, lC, oC) && (this.slotsFrom = Math.min(this.slotsFrom, CC.slot), this.slotsTo = Math.max(this.slotsTo, CC.slot));
        const aC = this.args,
          PC = 5 * CC.slot;
        aC[PC] === DC.count && aC[PC + 1] === DC.instances && aC[PC + 2] === DC.first || (aC[PC] = DC.count, aC[PC + 1] = DC.instances, aC[PC + 2] = DC.first, this.argsDirty = !0, this.HJ.stale ||= CC.HJ)
      }
      Ec() {
        this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
      }
      forEachDrawn(CC) {
        for (const DC of this.records.values()) DC.draw && DC.seen === this.frame && !DC.HJ && CC(DC.draw, this.slots.data, DC.slot * ca / 4)
      }
      resourceDestroyed(CC) {
        this.main.stale ||= this.main.eK.has(CC), this.HJ.stale ||= this.HJ.eK.has(CC)
      }
      execute(CC, DC, lC) {
        if (0 === this.drawn) return 0;
        if (this.directThisFrame) return this.encode(CC, DC, lC, "direct"), this.drawn;
        const oC = this.host.sceneGroup(DC);
        if (!oC) return this.main.bundle = null, this.HJ.bundle = null, this.recordedSceneGroup = null, this.encode(CC, DC, lC, "direct"), this.drawn;
        this.recordedTarget === lC && this.recordedSceneGroup === oC || (this.recordedTarget = lC, this.recordedSceneGroup = oC, this.main.stale = !0, this.HJ.stale = !0);
        const aC = this.main,
          PC = this.HJ;
        let AC = !1;
        !aC.stale && aC.bundle || (aC.bundle = this.record(DC, lC, oC, "indirect"), AC = !0);
        const KC = (0, qP.k)();
        return (PC.stale || this.rangedEpoch !== KC) && (this.rangedEpoch = KC, PC.bundle = this.drawsRanged() ? this.record(DC, lC, oC, "HJ") : this.noRangedBundle(), AC = !0), AC && (this.bundles = PC.bundle ? [aC.bundle, PC.bundle] : [aC.bundle]), CC.executeBundles(this.bundles), CC.setBindGroup(0, oC), this.drawn
      }
      record(CC, DC, lC, oC) {
        const aC = this.device.createRenderBundleEncoder({
          label: "HJ" === oC ? "thin-bases-ranged" : "thin-bases",
          colorFormats: CC._colorFormat ? [CC._colorFormat] : [],
          depthStencilFormat: CC._depthStencilFormat,
          sampleCount: CC._sampleCount
        });
        return aC.setBindGroup(0, lC), this.encode(aC, CC, DC, oC), aC.finish()
      }
      noRangedBundle() {
        for (const CC of this.records.values()) CC.HJ && (CC.recorded = !1);
        return this.HJ.eK.clear(), this.HJ.stale = !1, null
      }
      drawsRanged() {
        for (const CC of this.records.values())
          if (CC.HJ && CC.draw) return !0;
        return !1
      }
      encode(CC, DC, lC, oC) {
        const aC = [];
        for (const LC of this.records.values()) "direct" !== oC && LC.HJ !== ("HJ" === oC) || (LC.recorded = !1, LC.draw && aC.push(LC));
        aC.sort(VP);
        const PC = "direct" === oC ? null : "HJ" === oC ? this.HJ : this.main;
        null === PC || void 0 === PC || PC.eK.clear(), this.binder.reset();
        let AC = !1;
        for (const LC of aC) {
          var KC;
          const aC = LC.draw,
            vC = this.host.pipelineFor(aC, DC, lC);
          if (!vC) {
            this.host.pipelineCompiling(aC, lC) ? AC = !0 : PC && this.keep(LC, aC, PC.eK);
            continue
          }
          let bC;
          if (LC.HJ && "indirect" !== oC) {
            const CC = LC.unit.owner;
            bC = "direct" === oC && (0, qP.v)(CC) || (0, qP.m)(CC) || void 0
          }
          if (PC && this.keep(LC, aC, PC.eK), 0 === (null === (KC = bC) || void 0 === KC ? void 0 : KC.count)) continue;
          this.binder.bind(CC, aC, vC, this.slots.bindGroup, LC.slot * ca);
          const cC = 5 * LC.slot;
          if ("indirect" === oC) {
            aC.indexBuffer ? CC.drawIndexedIndirect(this.argsBuffer, 4 * cC) : CC.drawIndirect(this.argsBuffer, 4 * cC);
            continue
          }
          const hC = this.args;
          bC ? JP(CC, null !== aC.indexBuffer, hC, cC, bC) : aC.indexBuffer ? CC.drawIndexed(hC[cC], hC[cC + 1], hC[cC + 2], 0, 0) : CC.draw(hC[cC], hC[cC + 1], hC[cC + 2], 0)
        }
        PC && (PC.stale = AC)
      }
      keep(CC, DC, lC) {
        CC.recorded = !0, CC.pipelineKey = DC.pipelineKey, CC.materialGroup = DC.material.bindGroup, CC.vertexBuffers.length = 0, CC.vertexBuffers.push(...DC.vertexBuffers), CC.vertexOffsets = DC.vertexOffsets, CC.indexBuffer = DC.indexBuffer, CC.indexFormat = DC.indexFormat;
        for (const oC of DC.vertexBuffers) lC.add(oC);
        DC.indexBuffer && lC.add(DC.indexBuffer), lC.add(DC.material.buffer);
        for (const oC of DC.material.bound) oC && lC.add(oC)
      }
      createRecord(CC) {
        let DC = this.freeSlots.pop();
        return void 0 === DC && (DC = this.slotCount++, this.grow()), {
          unit: CC,
          slot: DC,
          HJ: void 0 !== (0, qP.m)(CC.owner),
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
        if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.HJ.stale = !0), 5 * this.slotCount > this.args.length) {
          const CC = new Uint32Array(2 * this.args.length);
          CC.set(this.args), this.args = CC, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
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

    function JP(CC, DC, lC, oC, aC) {
      const PC = lC[oC + 1],
        AC = aC.data;
      for (let KC = 0; KC < aC.count; KC++) {
        const aC = Math.min(AC[2 * KC], PC),
          LC = Math.min(AC[2 * KC + 1], PC - aC);
        0 !== LC && (DC ? CC.drawIndexed(lC[oC], LC, lC[oC + 2], 0, aC) : CC.draw(lC[oC], LC, lC[oC + 2], aC))
      }
    }

    function OP(CC, DC) {
      if (CC.pipelineKey !== DC.pipelineKey || CC.materialGroup !== DC.material.bindGroup || CC.indexBuffer !== DC.indexBuffer || CC.indexFormat !== DC.indexFormat || CC.vertexOffsets !== DC.vertexOffsets || CC.vertexBuffers.length !== DC.vertexBuffers.length) return !1;
      for (let lC = 0; lC < CC.vertexBuffers.length; lC++)
        if (CC.vertexBuffers[lC] !== DC.vertexBuffers[lC]) return !1;
      return !0
    }

    function VP(CC, DC) {
      return lP(CC.draw, DC.draw)
    }
    const HP = new WeakMap,
      WP = {
        depth: !1,
        sunShadow: !1
      };

    function mP(CC, DC) {
      let lC = HP.get(CC);
      lC || (lC = new Map, HP.set(CC, lC));
      const oC = `${DC.depth?"-depth":""}${DC.sunShadow?"-shadow":""}${DC.shadowMask?"-mask":""}`;
      let aC = lC.get(oC);
      if (!aC) {
        const PC = [{
          binding: zD.b,
          visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          buffer: {
            type: "uniform",
            minBindingSize: zD.e
          }
        }, {
          binding: zD.r,
          visibility: GPUShaderStage.VERTEX,
          buffer: {
            type: "read-only-storage"
          }
        }];
        DC.depth && PC.push({
          binding: zD.j,
          visibility: GPUShaderStage.FRAGMENT,
          texture: {
            sampleType: "unfilterable-float"
          }
        }), DC.sunShadow && PC.push(... function() {
          const CC = GPUShaderStage.FRAGMENT,
            DC = zD.l;
          return [{
            binding: DC.uniform,
            visibility: CC,
            buffer: {
              type: "uniform"
            }
          }, {
            binding: DC.Yh,
            visibility: CC,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: DC.special,
            visibility: CC,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: DC.volume,
            visibility: CC,
            texture: {
              sampleType: "float",
              viewDimension: "3d"
            }
          }, {
            binding: DC.sampler,
            visibility: CC,
            sampler: {
              type: "filtering"
            }
          }, {
            binding: DC.entities,
            visibility: CC,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: DC.entityGrids,
            visibility: CC,
            buffer: {
              type: "read-only-storage"
            }
          }]
        }()), DC.shadowMask && PC.push({
          binding: zD.p,
          visibility: GPUShaderStage.FRAGMENT,
          texture: {
            sampleType: "unfilterable-float"
          }
        }), aC = CC.createBindGroupLayout({
          label: `${DC.depth?"terrain-":""}shader-pack-inputs${oC}`,
          entries: PC
        }), lC.set(oC, aC)
      }
      return aC
    }

    function fP(CC) {
      return mP(CC, WP)
    }

    function GP(CC, DC) {
      if (!DC) return !1;
      const lC = (0, YD.e)(CC);
      return !!lC && Ao(lC, DC)
    }

    function gP(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!Mo(DC)) return [];
      return [mP(CC, {
        depth: Bo(DC.packVariant),
        sunShadow: GP(DC.packVariant, lC),
        shadowMask: oC
      })]
    }
    class zP {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.device = CC, this.sunShadow = lC, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(zD.e), this.groups = new Map, this.depthView = null, this.maskView = null, this.buffer = CC.createBuffer({
          label: "shader-pack-inputs",
          size: zD.e,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        const oC = (0, zD.t)(DC);
        this.textures = CC.createBuffer({
          label: "shader-pack-textures",
          size: oC.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), CC.queue.writeBuffer(this.textures, 0, oC), this.bindGroup = CC.createBindGroup({
          label: "shader-pack-inputs",
          layout: fP(CC),
          entries: this.entries()
        })
      }
      entries() {
        return [{
          binding: zD.b,
          resource: {
            buffer: this.buffer
          }
        }, {
          binding: zD.r,
          resource: {
            buffer: this.textures
          }
        }]
      }
      write(CC, DC, lC) {
        (0, zD.x)(this.data, {
          seconds: CC.seconds(),
          lit: lC,
          renderOffset: CC.renderOffset(),
          ODC: CC.ODC(),
          eyePosition: DC,
          shadowDirection: CC.shadowDirection()
        }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
      }
      bindGroupFor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const oC = DC ? this.sunShadow : null;
        if ((DC || lC) && !oC) throw new Error("A shader pack program binds sun shadows on a page without them");
        if (!CC && !oC) return this.bindGroup;
        (CC && CC !== this.depthView || lC && lC !== this.maskView) && (this.depthView = null !== CC && void 0 !== CC ? CC : this.depthView, this.maskView = null !== lC && void 0 !== lC ? lC : this.maskView, this.groups.clear());
        const aC = (CC ? 1 : 0) | (oC ? 2 : 0) | (lC ? 4 : 0);
        let PC = this.groups.get(aC);
        if (!PC) {
          const DC = this.entries();
          CC && DC.push({
            binding: zD.j,
            resource: CC
          }), oC && DC.push(...oC.entries()), lC && DC.push({
            binding: zD.p,
            resource: lC
          }), PC = this.device.createBindGroup({
            label: `${CC||lC?"terrain-":""}shader-pack-inputs${CC?"-depth":""}${oC?"-shadow":""}${lC?"-mask":""}`,
            layout: mP(this.device, {
              depth: !!CC,
              sunShadow: !!oC,
              shadowMask: !!lC
            }),
            entries: DC
          }), this.groups.set(aC, PC)
        }
        return PC
      }
      bind(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        CC.setBindGroup(zD.d, this.bindGroupFor(DC, lC, oC))
      }
    }

    function YP(CC, DC, lC) {
      if (CC.gpuVersion === DC.gpuBuffersVersion) return !0;
      let oC;
      do {
        if (oC = DC.gpuBuffersVersion, !NP(CC, DC, lC)) return !1
      } while (DC.gpuBuffersVersion !== oC);
      return CC.gpuVersion = oC, CC.fitInstances = 0, !0
    }

    function NP(CC, DC, lC) {
      let oC = null;
      for (let PC = 0; PC < CC.slotData.length; PC++) {
        var aC;
        const AC = CC.slotData[PC],
          KC = AC ? DC.gpuBuffer(AC) : lC;
        if (!KC) return !1;
        AC && CC.layout.instanceEnds[PC] < 0 && DC.cover(AC, Number.POSITIVE_INFINITY), CC.buffers[PC] = KC;
        const LC = CC.oDC[PC] + (AC ? DC.gpuOffset(AC) : 0);
        LC !== (null !== (aC = oC) && void 0 !== aC ? aC : CC.offsets)[PC] && (oC ??= CC.offsets.slice(), oC[PC] = LC), CC.ends[PC] = AC ? DC.gpuEnd(AC) : KC.size
      }
      return oC && (CC.offsets = oC), !0
    }

    function pP(CC, DC, lC, oC) {
      if (DC <= CC.fitInstances) return null;
      const {
        layout: aC,
        ends: PC,
        offsets: AC,
        slotData: KC,
        oDC: LC
      } = CC;
      let vC = !1;
      for (let bC = 0; bC < aC.buffers.length; bC++) {
        const CC = aC.instanceEnds[bC];
        if (CC < 0) continue;
        const oC = (DC - 1) * aC.buffers[bC].arrayStride + CC;
        if (PC[bC] - AC[bC] < oC) return {
          index: bC,
          needed: oC
        };
        const cC = KC[bC];
        cC && lC.cover(cC, LC[bC] + oC) && (vC = !0)
      }
      return vC && YP(CC, lC, oC), CC.fitInstances = DC, null
    }
    var CA = lC(39924),
      DA = lC(39949);
    const lA = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
      oA = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
      aA = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
      PA = `((vertexInputs.aPackedLightLevels >> 16u) | ${UD.c.placed}u)`,
      AA = "u32(vertexInputs.aShaderPackItem.x)",
      KA = `${UD.c.lifeform}u`;

    function LA(CC) {
      return "item" === CC.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
    }
    const vA = "bloxdSpEnchant",
      bA = "floor(finalWorld[3].xyz)";

    function cA(CC, DC, lC) {
      return "placed" === DC.kind && CC.reads[lC].includes("bloxdFragmentBlockPosition")
    }

    function hA(CC, DC) {
      let [lC, oC] = CC;
      return lC === DC.point && oC === DC.code
    }

    function kA(CC, DC) {
      var lC;
      return null === (lC = CC.find((CC => CC[DC]))) || void 0 === lC ? void 0 : lC[DC]
    }

    function QA(CC, DC) {
      const lC = kA(CC, "texture"),
        oC = kA(CC, "enchantTier"),
        aC = kA(CC, "glow"),
        PC = kA(CC, "overlay"),
        AC = PC ? DC.filter((CC => hA(CC, PC))).length : 0;
      return PC && 1 === AC ? {
        texture: lC,
        overlay: PC,
        enchantTier: oC,
        glow: aC
      } : {
        texture: lC,
        enchantTier: oC,
        glow: aC
      }
    }

    function rA(CC) {
      if ("item" === CC.kind) {
        return {
          vertexFlags: `(${AA} & 0xffffu)`,
          varying: "vPackItem",
          value: AA,
          flags: "(fragmentInputs.vPackItem & 0xffffu)",
          enchantTier: "(fragmentInputs.vPackItem >> 16u)"
        }
      }
      return CC.defines.BLOXD_LIGHT_WORD ? {
        vertexFlags: PA,
        varying: "vPackFlags",
        value: PA,
        flags: "fragmentInputs.vPackFlags",
        enchantTier: "0u"
      } : null
    }

    function yA(CC) {
      return "lifeform" === CC.kind ? KA : "0u"
    }

    function iA(CC) {
      return !!CC.BLOXD_PLUGIN_ENCHANTMENT
    }

    function XA(CC, DC) {
      const {
        enchantTier: lC
      } = DC;
      return lC && iA(DC.defines) && "lifeform" === DC.kind && uA(CC, "enchantTier") ? lC : null
    }

    function RA(CC, DC) {
      return iA(DC.defines) && uA(CC, "enchantSpeed")
    }

    function EA(CC) {
      const {
        overlay: DC,
        defines: lC
      } = CC;
      if (!DC || !lC.DIFFUSE) return null;
      const oC = lC.VERTEXCOLOR || lC.INSTANCESCOLOR && lC.INSTANCES;
      return `vec4f(${DC.colour}.rgb * uniforms.vDiffuseInfos.y${oC?" * fragmentInputs.vColor.rgb":""}, ${DC.colour}.a)`
    }
    const xA = "fragmentInputs.vPackTexture";

    function nA(CC) {
      const {
        atlas: DC,
        defines: lC,
        texture: oC
      } = CC;
      if (DC || !lC.DIFFUSE) return null;
      if (oC) return {
        texture: "diffuseSampler",
        ...oC
      };
      const aC = {
        texture: "diffuseSampler",
        cells: null,
        layers: [],
        uv: `fragmentInputs.${1===lC.DIFFUSEDIRECTUV?"vMainUV1":2===lC.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
      };
      if ("box" !== CC.kind) return aC;
      if (!lC.BLOXD_PLUGIN_ANIMATED) return {
        ...aC,
        id: xA
      };
      const PC = nC.d.WGSL,
        AC = (0, nC.Bb)(PC, "uAnimStatesNum"),
        KC = (0, nC.gb)(PC, (0, CA.i)(PC), AC),
        LC = "fragmentInputs.vMainUV1";
      return {
        texture: "diffuseSampler",
        cells: `vec2f(1.0, ${AC})`,
        layers: [KC],
        uv: `vec2f(${LC}.x, ${LC}.y * ${AC} - ${KC})`,
        levelUv: LC,
        id: xA
      }
    }

    function wA(CC, DC) {
      return "box" === DC.kind && !!CC.hooks.surface && null !== nA(DC)
    }

    function uA(CC, DC) {
      return CC.reads.fragment.includes(DC)
    }

    function jA(CC) {
      return !!CC.BLOXD_LIGHTING && !CC.BLOXD_UNLIT
    }

    function SA(CC, DC, lC, oC) {
      const aC = CC.filter((CC => {
        let [lC, oC] = CC;
        return "CUSTOM_FRAGMENT_BEFORE_FOG" === lC && oC === DC
      }));
      if (1 !== aC.length) throw new Error(`A model program for shader packs has ${0===aC.length?"no":"more than one"} ${oC} code before fog (lite/modelShaderPack.ts)`);
      return CC.map((CC => CC === aC[0] ? [CC[0], lC] : CC))
    }

    function BA(CC, DC, lC, oC) {
      const {
        hooks: aC
      } = CC, {
        kind: PC,
        defines: AC
      } = DC, KC = [...lC];
      var LC;
      DC.atlas && aC.surface && KC.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", ko("atlasIdxIn")]), "item" === PC && KC.push(["CUSTOM_VERTEX_DEFINITIONS", (0, nC.h)(nC.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), wA(CC, DC) && KC.push(["CUSTOM_VERTEX_DEFINITIONS", (0, nC.h)(nC.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (LC = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${co}[min(u32(${LC}) - 1u, arrayLength(&${co}) - 1u)], ${LC} > 0.5);\n`)]);
      const vC = rA(DC);
      vC && (aC.surface || aC.light) && KC.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${vC.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${vC.varying} = ${vC.value};`]);
      let bC = oC;
      if (cA(CC, DC, "fragment") && (KC.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${bA});`]), bC = [...bC, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), uA(CC, "localPosition") && KC.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${LA(DC)};`]), iA(AC) && aC.surface) {
        RA(CC, DC) && KC.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
        const lC = XA(CC, DC);
        lC && KC.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${lC});`]);
        const oC = (0, nC.sb)(nC.d.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
        bC = [...SA(bC, (0, DA.h)(nC.d.WGSL), oC, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, DA.b)(vA)]]
      }
      const {
        overlay: cC
      } = DC;
      cC && EA(DC) && aC.surface && (bC = bC.filter((CC => !hA(CC, cC))));
      const hC = aC.light ? function(CC) {
        return "placed" === CC.kind ? {
          name: "terrain",
          engine: (0, fD.Y)(nC.d.WGSL),
          pack: (0, fD.tb)(nC.d.WGSL)
        } : CC.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
          name: "entity",
          engine: (0, fD.S)(nC.d.WGSL),
          pack: (0, fD.ob)(nC.d.WGSL)
        } : null
      }(DC) : null;
      if (hC && (bC = SA(bC, hC.engine, hC.pack, `${hC.name} light`), "placed" !== PC && jA(AC))) {
        const CC = AC.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, nC.Bb)(nC.d.WGSL, "uEntityLightLevels") : (0, nC.Kb)(nC.d.WGSL, "aLightLevels");
        KC.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${fD.b}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, fD.rb)(nC.d.WGSL, CC)])
      }
      return {
        vertexCode: KC,
        fragmentCode: bC
      }
    }

    function sA(CC, DC, lC, oC) {
      return ao(CC, DC, lC, oC, "model")
    }
    const ZA = "\t@builtin(position) position: vec4f,\n";

    function UA(CC, DC) {
      const lC = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(CC)[0];
      return `${lC}${DC}${CC.slice(lC.length)}`
    }

    function TA(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const {
        hooks: aC
      } = DC, PC = Ao(DC, oC), {
        kind: AC,
        defines: KC
      } = lC, LC = function(CC, DC) {
        var lC, oC, aC, PC;
        const {
          defines: AC
        } = DC, KC = rA(DC), LC = !!AC.FOG, vC = iA(AC), bC = null !== (lC = null === KC || void 0 === KC ? void 0 : KC.enchantTier) && void 0 !== lC ? lC : XA(CC, DC) ? "fragmentInputs.vPackEnchantTier" : "0u", cC = "lifeform" === DC.kind && !AC.ALPHAFROMDIFFUSE;
        return {
          vertexFlags: null !== (oC = null === KC || void 0 === KC ? void 0 : KC.vertexFlags) && void 0 !== oC ? oC : yA(DC),
          vertexLocalPosition: LA(DC),
          flags: null !== (aC = null === KC || void 0 === KC ? void 0 : KC.flags) && void 0 !== aC ? aC : yA(DC),
          normal: "normalW",
          alpha: cC ? "alpha * baseColor.a" : "alpha",
          alphaOut: cC ? "baseColor.a" : "alpha",
          lambert: "diffuseBase.r",
          diffuse: "diffuseColor",
          emissive: "emissiveColor",
          ambient: "uniforms.vAmbientColor",
          fogColour: LC ? "frame.vFogColor" : "vec3f(0.0)",
          fogAlpha: LC ? "1.0 - fog" : "0.0",
          enchantTier: bC,
          enchantColour: vC ? `${vA}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
          enchantSpeed: RA(CC, DC) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
          localPosition: uA(CC, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
          overlayColour: EA(DC),
          glow: null !== (PC = DC.glow) && void 0 !== PC ? PC : null
        }
      }(DC, lC), vC = CC.textures.filter((CC => /^textureAtlas\d+$/.test(CC.name))).length, bC = lC.atlas && vC > 0 ? {
        count: vC,
        layers: lC.atlas.layers,
        width: lC.atlas.width,
        sampler: "textureAtlas0Sampler",
        frame: CC.material.slots.has("uAnimDataPerTex") ? (DC, lC) => No(DC, lC, function(CC) {
          const DC = CC.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
          return {
            jc: "frame.animTick",
            stride: "uniforms.uAnimData.y",
            count: "uniforms.uAnimData.z",
            perTexture: CC => `uniforms.uAnimDataPerTex[${CC}]${DC}`
          }
        }(CC)) : null
      } : null, cC = "placed" === AC ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", hC = null !== bC && void 0 !== bC ? bC : nA(lC), kC = function(CC, lC) {
        let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        return `${(0,zD.v)()}${Lo(DC,lC)}${oC}${ro(CC)}${Co}${cC}${DC.code}`
      };
      let {
        vertex: QC,
        fragment: rC
      } = CC;
      const yC = io(aC, LC);
      if (yC) {
        const CC = cA(DC, lC, "vertex") ? `\tbloxdSpCell = ${bA};\n` : "";
        QC = sA(QC, lA, `${CC}${yC.slice(1)}${lA}`, "vertex")
      }
      const iC = `${vo(DC,PC,function(CC,DC){return DC.TWOSIDEDLIGHTING?CC:`select(-(${CC}), ${CC}, fragmentInputs.frontFacing)`}(LC.normal,KC),LC.flags)}${Xo(aC,DC.strict,DC.program,hC,LC)}`;
      iC && (rC = sA(rC, oA, `${iC.slice(1)}${oA}`, "surface")), PC && DC.sunShadow && !KC.TWOSIDEDLIGHTING && (rC = sA(rC, ZA, `${ZA}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
      const XC = xo(aC);
      if (XC) {
        const CC = Eo(aC, jA(KC), !0, LC);
        rC = sA(rC, aA, `${CC}${XC.slice(1)}${aA}`, "light")
      }
      const RC = wA(DC, lC) ? ho : "";
      return {
        ...CC,
        vertex: UA(QC, kC(bC, !1, RC)),
        fragment: UA(rC, kC(hC, PC))
      }
    }
    const dA = {
      name: "earthSky",
      uniqueId: -1
    };
    class MA {
      constructor(CC, DC) {
        this.resources = CC, this.epoch = DC, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
      }
      release() {
        for (const CC of this.instances.values()) CC.released = !0, this.resources.destroyBuffer(CC.buffer);
        this.instances.clear()
      }
    }

    function IA(CC) {
      return CC.failed && null !== CC.packGroup
    }
    class eA {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new eP,
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new MP;
        this.device = CC, this.resources = DC, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.CDC = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new CP, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyProgram = null, this.earthSkyUniforms = null, this.earthSkyFrom = null, this.drawDefines = void 0, this.modelUniforms = new xP((CC => this.modelSlot(CC).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, TD.d)("Lite: "), this.renderStates = new yP(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (CC, DC) => this.keepSteady(CC, DC), this.lists = void 0, this.slotCount = 0, this.CDC = oC, this.modelMeshes = aC, this.lists = new DP(aC, oC, this, this.warnOnce), this.drawDefines = new hP(DC, this.warnOnce, ((CC, DC, lC) => this.programWithModel(CC, DC, lC)), IA), this.vertexLayouts = new jP(DC, CC.limits, this.warnOnce), this.sceneLayout = wD(CC), this.frameLayout = CC.createBindGroupLayout({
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
        }), this.frameBuffer = CC.createBuffer({
          label: "meshes-frame",
          size: this.frameUniforms.byteLength,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.meshSlots = new sP(CC, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = CC.createBuffer({
          label: "meshes-zero-attribute",
          size: 16,
          usage: GPUBufferUsage.VERTEX
        }), this.thinBundle = new FP(CC, new sP(CC, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
          pipelineFor: (CC, DC, lC) => this.pipelineFor(CC, DC, lC),
          pipelineCompiling: (CC, DC) => !CC.program.failed && !1 !== this.pipelines.get(`${CC.pipelineKey}|${DC}`),
          sceneGroup: CC => {
            const DC = lC(CC);
            return DC || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), DC
          }
        }), DC.onDestroy = CC => {
          this.thinBundle.resourceDestroyed(CC)
        }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
      }
      renderable(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const aC = {
          order: CC,
          isTransparent: DC,
          _direct: !DC,
          bind: (CC, DC) => this.createBinding(aC, DC, lC, oC)
        };
        return aC
      }
      get pipelinesCompiling() {
        return this.compiling
      }
      prepare(CC, DC, lC) {
        var oC;
        let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this.frame++, this.view = DC, this.drawDefines.view = DC, this.thinBundle.uZ(), this.writeFrameUniforms();
        const PC = null !== (oC = null === aC || void 0 === aC ? void 0 : aC.defineFor("model")) && void 0 !== oC ? oC : 0;
        this.drawDefines.modelPackVariant = PC, aC && 0 !== PC && (this.packInputs ??= new zP(this.device, aC.textureLayers(), this.sunShadow), this.packInputs.write(aC, DC.eye, aC.Jr())), this.lists.clear(), this.slotCount = 0;
        const AC = CC.activeCamera;
        this.CDC.select(AC, this.keepSteadyBase), this.modelMeshes.select(AC, DC), lC && this.pushEarthSky(lC), this.lists.collect(CC), this.thinBundle.Ec(), this.uploadMeshSlots()
      }
      pushDraws(CC, DC, lC, oC, aC, PC) {
        let AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const KC = PC.length;
        for (let LC = 0; LC < lC; LC++) {
          const lC = DC[LC];
          let KC = this.retainedDraw(CC, lC, oC, aC);
          if (void 0 === KC && (KC = this.drawFor(CC, lC, oC, aC), this.retain(lC, KC)), KC) {
            const CC = lC.owner,
              DC = AC ? AC[LC] : -1;
            KC.slotOffset = DC < 0 ? this.writeMeshSlot(CC.getWorldMatrix().m, CC.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[DC], 16 * DC), PC.push(KC)
          }
        }
        return PC.length - KC
      }
      bundleDraws(CC, DC, lC) {
        let oC = 0;
        for (const aC of DC) {
          let DC = this.retainedDraw(CC, aC, lC, !1);
          const PC = void 0 !== DC;
          if (void 0 === DC && (DC = this.drawFor(CC, aC, lC, !1), this.retain(aC, DC)), DC) {
            const CC = aC.owner,
              lC = this.thinBundle.add(aC, DC, CC.getWorldMatrix().m, CC.visibility);
            PC && this.steadyFrom(aC, DC, lC), oC++
          }
        }
        return oC
      }
      steadyFrom(CC, DC, lC) {
        const oC = CC.owner,
          aC = this.CDC.base(oC),
          PC = oC.material,
          {
            drawState: AC,
            instance: KC
          } = DC.inputs.retained;
        if (!aC || !PC || 1 !== CC.parts.materials.length || UP(CC) !== PC) return;
        const LC = aC.steady ??= {
          unit: CC,
          material: PC,
          visibility: 1,
          draw: DC,
          record: lC,
          drawState: AC,
          instance: KC,
          bindGroup: null,
          gpuVersion: -1,
          fitInstances: 0,
          worldFlag: -1,
          handedFrame: -1,
          phase: this.steadyPhase++ % 8
        };
        LC.unit = CC, LC.material = PC, LC.visibility = oC.visibility, LC.draw = DC, LC.record = lC, LC.drawState = AC, LC.instance = KC, LC.bindGroup = KC.bindGroup, LC.gpuVersion = this.resources.gpuBuffersVersion, LC.fitInstances = DC.inputs.fitInstances, LC.worldFlag = oC.getWorldMatrix().updateFlag, LC.handedFrame = this.frame
      }
      keepSteady(CC, DC) {
        const lC = CC.steady;
        if (lC.handedFrame !== this.frame - 1 || (this.frame + lC.phase) % 8 === 0) return !1;
        const oC = CC.mesh,
          {
            unit: aC,
            draw: PC,
            instance: AC,
            drawState: KC
          } = lC,
          LC = oC.forcedInstanceCount || oC.ADC;
        if (!oC.isVisible || oC.ELC || oC.visibility !== lC.visibility || 0 === (oC.layerMask & DC.layerMask) || oC.material !== lC.material || 0 !== oC.renderingGroupId || oC.hasVertexAlpha || !this.drawDefines.definesHold(KC, aC, KC.instancing) || lC.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(PC.inputs, aC, KC.instancing, PC.program) || PC.program.failed || AC.released || LC <= 0 || LC > lC.fitInstances) return !1;
        if (AC.frame !== this.frame && this.bindMaterial(AC, this.modelUniforms.refreshModelUniforms(oC.YV(), AC, AC.model, this.view)), !AC.bindable || AC.bindGroup !== lC.bindGroup) return !1;
        const vC = oC.computeWorldMatrix(),
          bC = vC.updateFlag !== lC.worldFlag;
        return lC.worldFlag = vC.updateFlag, PC.instances = LC, this.thinBundle.addAgain(lC.record, PC, bC ? vC.m : null, lC.visibility), lC.handedFrame = this.frame, this.CDC.drawn++, !0
      }
      retainedDraw(CC, DC, lC, oC) {
        const aC = this.inputs.get(DC),
          PC = null === aC || void 0 === aC ? void 0 : aC.retained;
        if (!aC || !PC) return;
        const {
          drawState: AC,
          program: KC,
          instance: LC,
          instancing: vC
        } = PC, bC = DC.owner;
        if (AP(bC) !== vC) return;
        const cC = this.instanceCount(bC, vC);
        if (cC <= 0) return null;
        if (LC.released || KC.failed || AC.program !== KC || !this.drawDefines.programCurrent(AC, DC, vC, lC) || !this.inputsStamped(aC, DC, vC, KC) || bC.isUnIndexed !== PC.unIndexed || this.indexKey(DC) !== PC.indexData) return;
        if (PC.indexBuffer && PC.gpuVersion !== this.resources.gpuBuffersVersion) {
          const CC = this.resources.gpuBuffer(PC.indexData);
          if (!CC) return;
          PC.indexBuffer = CC, PC.gpuVersion = this.resources.gpuBuffersVersion
        }
        let hC = !1;
        if (LC.frame !== this.frame && (hC = this.modelUniforms.refreshModelUniforms(CC, LC, LC.model, this.view)), !this.bindMaterial(LC, hC) || !this.withGpuBuffers(aC) || !this.instanceBuffersFit(bC.name, aC, cC)) return null;
        const kC = this.makeDraw(KC, aC, this.renderStates.renderState(AC.model, bC, oC, aC.state), LC, cC);
        return this.setRange(kC, DC, PC.indexBuffer, PC.indexData), kC
      }
      retain(CC, DC) {
        const lC = this.drawDefines.drawStates.get(CC);
        if (!DC || !lC || lC.program !== DC.program) {
          const DC = this.inputs.get(CC);
          return void(DC && (DC.retained = null))
        }
        const oC = CC.owner,
          aC = lC.instancing,
          PC = this.indexKey(CC),
          AC = DC.inputs.retained;
        AC ? (AC.drawState = lC, AC.instancing = aC, AC.program = DC.program, AC.instance = DC.material, AC.indexData = PC, AC.unIndexed = oC.isUnIndexed, AC.indexBuffer = DC.indexBuffer, AC.gpuVersion = this.resources.gpuBuffersVersion) : DC.inputs.retained = {
          drawState: lC,
          instancing: aC,
          program: DC.program,
          instance: DC.material,
          indexData: PC,
          unIndexed: oC.isUnIndexed,
          indexBuffer: DC.indexBuffer,
          gpuVersion: this.resources.gpuBuffersVersion
        }
      }
      drawFor(CC, DC, lC, oC) {
        const aC = DC.owner,
          PC = UP(DC);
        if (!PC) return null;
        const AC = PC.getClassName();
        let KC = null;
        if (function(CC) {
            return "LinesMesh" === CC.getClassName()
          }(aC)) {
          if (! function(CC) {
              return "ShaderMaterial" === CC.getClassName() && "color" === CC.shaderPath
            }(PC)) return this.warnOnce(`lines:${AC}`, `A LinesMesh with a ${AC} is not drawn yet (${PC.name})`), null;
          KC = aC
        } else if ("StandardMaterial" !== AC && "LiteMaterial" !== AC) return this.warnOnce(`class:${AC}`, `${AC} is not drawn yet (${PC.name})`), null;
        const LC = AP(aC),
          vC = this.instanceCount(aC, LC);
        if (vC <= 0) return null;
        const bC = KC ? this.lineProgramFor(aC, lC, LC) : this.drawDefines.programFor(CC, DC, PC, lC, LC);
        if (!bC || bC.failed) return null;
        const cC = KC ? null : this.drawDefines.drawStates.get(DC).model,
          hC = cC ? this.modelInstance(cC, bC) : this.materialInstance(aC, bC);
        let kC = !1;
        if (hC.frame !== this.frame && (KC ? XC(hC.ubo, KC) : kC = this.modelUniforms.refreshModelUniforms(CC, hC, hC.model, this.view)), !this.bindMaterial(hC, kC)) return null;
        const QC = this.meshInputs(DC, bC, LC);
        if (!QC || !this.instanceBuffersFit(aC.name, QC, vC)) return null;
        const rC = this.indexKey(DC);
        let yC = null;
        if (rC && !aC.isUnIndexed && (yC = this.resources.gpuBuffer(rC), !yC)) return null;
        const iC = this.renderStates.renderState(null !== cC && void 0 !== cC ? cC : PC, aC, oC, QC.state, KC ? "line-list" : "triangle-list"),
          RC = this.makeDraw(bC, QC, iC, hC, vC);
        return this.setRange(RC, DC, yC, rC), RC
      }
      indexKey(CC) {
        const DC = bP(CC);
        return DC ? this.resources.modelIndex(DC) : null
      }
      setRange(CC, DC, lC, oC) {
        lC && (CC.indexBuffer = lC, CC.indexFormat = this.resources.indexFormat(oC));
        const aC = 4 * DC.range + (lC ? 0 : 2);
        CC.unit = DC, CC.first = DC.parts.Ey[aC], CC.count = DC.parts.Ey[aC + 1]
      }
      makeDraw(CC, DC, lC, oC, aC) {
        DC.state !== lC && (DC.state = lC, DC.pipelineKey = `${CC.id}|${DC.layout.key}|${lC.key}`, DC.pipeline = null);
        const PC = DC.draw ??= {
          program: CC,
          inputs: DC,
          pipelineKey: "",
          layout: DC.layout,
          state: lC,
          material: oC,
          slotOffset: 0,
          vertexBuffers: DC.buffers,
          vertexOffsets: DC.offsets,
          indexBuffer: null,
          indexFormat: "uint16",
          first: 0,
          count: 0,
          instances: aC,
          unit: null
        };
        return PC.program = CC, PC.pipelineKey = DC.pipelineKey, PC.state = lC, PC.material = oC, PC.vertexOffsets = DC.offsets, PC.indexBuffer = null, PC.instances = aC, PC
      }
      instanceCount(CC, DC) {
        switch (DC) {
          case "thin":
            return CC.forcedInstanceCount || CC.ADC;
          case "instanced":
            return this.prepareInstances(CC);
          case "none":
            return 1
        }
      }
      prepareInstances(CC) {
        const DC = function(CC, DC) {
          const lC = DC._userInstancedBuffersStorage,
            oC = CC.batchUploads.get(DC);
          if (oC) {
            var aC;
            if (oC.layout === (null !== (aC = null === lC || void 0 === lC ? void 0 : lC.interleavedKinds) && void 0 !== aC ? aC : null)) return oC;
            oC.release()
          }
          return new kD(CC, DC, lC)
        }(this.resources, CC);
        return DC.frame !== this.frame && DC.pack(CC, this.modelMeshes.instanceBatch(CC), this.modelMeshes.worlds, this.frame), DC.count
      }
      programWithModel(CC, DC, lC) {
        const oC = this.modelSlot(CC),
          aC = kP(oC, CC, lC),
          PC = this.drawDefines.modelPackKind(CC),
          AC = PC ? function(CC, DC, lC, oC) {
            const aC = (0, jC.x)(CC, wC.h.name),
              PC = [];
            for (const {
                feature: LC,
                state: vC,
                active: bC
              }
              of CC.features) {
              var AC, KC;
              const CC = bC ? null === (AC = (KC = (0, dD.h)(LC)).yQ) || void 0 === AC ? void 0 : AC.call(KC, vC) : void 0;
              CC && PC.push(CC)
            }
            return {
              kind: DC,
              atlas: null !== aC && void 0 !== aC && aC.active ? (0, wC.c)(aC.state) : null,
              defines: lC,
              ...QA(PC, oC)
            }
          }(CC, PC, DC, oC.fragmentCode) : null;
        if (AC && function(CC) {
            const DC = CC.defines;
            return (null === CC.atlas || !!DC.DIFFUSE && 1 === DC.DIFFUSEDIRECTUV) && !!DC.NORMAL && !DC.REFLECTION && !DC.EMISSIVEASILLUMINATION && !DC.LINKEMISSIVEWITHDIFFUSE
          }(AC)) {
          const lC = this.modelPackProgram(CC, DC, `${aC}#${PC}#sp${this.drawDefines.modelPackVariant}`, oC, AC);
          if (lC && !lC.failed) return lC
        }
        const KC = this.programs.get(aC);
        if (KC || this.unbuildable.has(aC)) return null !== KC && void 0 !== KC ? KC : null;
        let LC;
        try {
          LC = Ta({
            defines: LP(DC),
            vertexCode: oC.vertexCode,
            fragmentCode: oC.fragmentCode,
            pluginUniforms: oC.pluginUniforms
          })
        } catch (vC) {
          return this.unbuildable.add(aC), this.warnOnce(`build:${aC}`, `could not build a program for ${CC.name}: ${String(vC)}`), null
        }
        return this.createProgram(aC, LC, "standard")
      }
      modelPackProgram(CC, DC, lC, oC, aC) {
        const PC = this.programs.get(lC);
        if (PC || this.unbuildable.has(lC)) return null !== PC && void 0 !== PC ? PC : null;
        const AC = this.drawDefines.modelPackVariant;
        let KC;
        try {
          const CC = function(CC) {
              return (0, YD.b)(CC, "model")
            }(AC),
            lC = BA(CC, aC, oC.vertexCode, oC.fragmentCode);
          KC = TA(Ta({
            defines: LP(DC),
            ...lC,
            pluginUniforms: oC.pluginUniforms
          }), CC, aC, !!this.sunShadow)
        } catch (bC) {
          return this.unbuildable.add(lC), this.warnOnce(`build:${lC}`, `could not build a shader pack program for ${CC.name}, which draws without the pack: ${String(bC)}`), null
        }
        const LC = GP(AC, !!this.sunShadow),
          vC = {
            group: this.packInputs.bindGroupFor(null, LC),
            layout: mP(this.device, {
              depth: !1,
              sunShadow: LC
            })
          };
        return this.createProgram(lC, KC, function(CC) {
          return `standard-sp${CC}`
        }(AC), vC)
      }
      lineProgramFor(CC, DC, lC) {
        const oC = iC(CC, lC, DC, this.view);
        let aC = this.linePrograms.get(oC);
        var PC;
        return aC || (aC = this.createProgram(`lines#${oC}`, (PC = function(CC) {
          const DC = new Map;
          for (let lC = 0; lC < vC.length; lC++) CC & 1 << lC && DC.set(vC[lC], !0);
          return DC
        }(oC), ea({
          defines: PC,
          vertex: Ma,
          fragment: Ia,
          members: [],
          structName: "MaterialUniforms"
        })), "color"), this.linePrograms.set(oC, aC)), aC
      }
      createProgram(CC, DC, lC) {
        var oC;
        let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const PC = this.nextProgramId++,
          AC = `${lC}-${PC}`,
          KC = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          LC = [{
            binding: 0,
            visibility: KC,
            buffer: {
              type: "uniform"
            }
          }];
        for (const cC of DC.textures) LC.push({
          binding: cC.binding,
          visibility: KC,
          texture: {
            viewDimension: cC.dimension
          }
        }), LC.push({
          binding: cC.samplerBinding,
          visibility: KC,
          sampler: {}
        });
        const vC = this.device.createBindGroupLayout({
            label: AC,
            entries: LC
          }),
          bC = {
            key: CC,
            id: PC,
            kind: lC,
            program: DC,
            vertex: this.device.createShaderModule({
              label: `${AC}-vertex`,
              code: DC.vertex
            }),
            fragment: this.device.createShaderModule({
              label: `${AC}-fragment`,
              code: DC.fragment
            }),
            materialLayout: vC,
            pipelineLayout: this.device.createPipelineLayout({
              label: AC,
              bindGroupLayouts: [this.sceneLayout, this.frameLayout, vC, ...aC ? [aC.layout] : []]
            }),
            packGroup: null !== (oC = null === aC || void 0 === aC ? void 0 : aC.group) && void 0 !== oC ? oC : null,
            failed: !1
          };
        return this.programs.set(CC, bC), bC
      }
      writeFrameUniforms() {
        const CC = this.frameUniforms;
        EP(this.view, CC), this.device.queue.writeBuffer(this.frameBuffer, 0, CC)
      }
      materialInstance(CC, DC) {
        let lC = this.materials.get(CC);
        if (!lC) {
          const DC = new Map;
          this.materials.set(CC, DC);
          const {
            resources: oC,
            materials: aC
          } = this;
          CC.DH.addOnce((() => {
            for (const CC of DC.values()) CC.released = !0, oC.destroyBuffer(CC.buffer);
            aC.delete(CC)
          })), lC = DC
        }
        let oC = lC.get(DC.key);
        return oC || (oC = this.newMaterialInstance(CC, null, DC), lC.set(DC.key, oC)), oC
      }
      modelInstance(CC, DC) {
        const lC = this.modelSlot(CC);
        let oC = lC.instances.get(DC.key);
        return oC || (oC = this.newMaterialInstance(CC, CC, DC), lC.instances.set(DC.key, oC)), oC
      }
      modelSlot(CC) {
        var DC;
        let lC = CC.gpu[BC.e.lite];
        return (null === (DC = lC) || void 0 === DC ? void 0 : DC.epoch) !== this.resources.epoch && (lC = new MA(this.resources, this.resources.epoch), CC.gpu[BC.e.lite] = lC), lC
      }
      newMaterialInstance(CC, DC, lC) {
        const oC = lC.program.material.floats,
          aC = new Float32Array(oC),
          PC = new Map;
        return {
          owner: CC,
          model: DC,
          program: lC,
          data: aC,
          uploaded: new Float32Array(oC).fill(Number.NaN),
          buffer: this.device.createBuffer({
            label: `${CC.name}-uniforms`,
            size: Math.max(16, 4 * oC),
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          }),
          textures: PC,
          ubo: new RP(lC.program.material.slots, aC, PC),
          bindGroup: null,
          bound: new Array(2 * lC.program.textures.length).fill(null),
          frame: -1,
          bindable: !1,
          released: !1,
          heldVersion: -1
        }
      }
      pushEarthSky(CC) {
        var DC;
        const lC = this.earthSkyProgram ??= this.createProgram("earthSky", {
            vertex: Oa + Va,
            fragment: Oa + Ha,
            attributes: [],
            material: Ja,
            textures: []
          }, "earthSky"),
          oC = this.earthSkyUniforms ??= this.newMaterialInstance(dA, null, lC);
        this.earthSkyFrom !== CC && (this.earthSkyFrom = CC, oC.data.fill(0)), Na(oC.ubo, CC, this.view);
        const aC = this.vertexInputs(lC, dA, "earthSky", lC, null);
        if (lC.failed || !aC || !this.bindMaterial(oC, !1)) return;
        const PC = null !== (DC = aC.state) && void 0 !== DC ? DC : this.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"),
          AC = this.makeDraw(lC, aC, PC, oC, 1);
        AC.count = qa.length;
        const KC = pa(CC, this.view);
        AC.slotOffset = this.writeMeshSlot(KC, 1), this.lists.skyDraws.push(AC)
      }
      uploadIfChanged(CC) {
        const {
          data: DC,
          uploaded: lC
        } = CC;
        for (let oC = 0; oC < DC.length; oC++)
          if (DC[oC] !== lC[oC]) return lC.set(DC), void this.device.queue.writeBuffer(CC.buffer, 0, DC)
      }
      bindMaterial(CC, DC) {
        return CC.frame !== this.frame && (CC.frame = this.frame, DC || this.uploadIfChanged(CC), CC.bindable = this.bindTextures(CC)), CC.bindable
      }
      bindTextures(CC) {
        const {
          program: DC,
          bound: lC
        } = CC, oC = DC.program.textures;
        let aC = !CC.bindGroup,
          PC = !0;
        for (let AC = 0; AC < oC.length; AC++) {
          const DC = CC.textures.get(oC[AC].name),
            KC = DC ? this.resources.boundTexture(DC) : null;
          KC ? lC[2 * AC] === KC.view && lC[2 * AC + 1] === KC.sampler || (lC[2 * AC] = KC.view, lC[2 * AC + 1] = KC.sampler, aC = !0) : (DC || CC.ubo.expected.has(oC[AC].name) || this.warnOnce(`texture:${CC.owner.name}:${oC[AC].name}`, `${CC.owner.name} has no ${oC[AC].name}`), PC = !1)
        }
        if (!PC) return aC && (CC.bindGroup = null), !1;
        if (aC) {
          const aC = [{
            binding: 0,
            resource: {
              buffer: CC.buffer
            }
          }];
          for (let CC = 0; CC < oC.length; CC++) aC.push({
            binding: oC[CC].binding,
            resource: lC[2 * CC]
          }), aC.push({
            binding: oC[CC].samplerBinding,
            resource: lC[2 * CC + 1]
          });
          CC.bindGroup = this.device.createBindGroup({
            label: `${CC.owner.name}-material`,
            layout: DC.materialLayout,
            entries: aC
          })
        }
        return !0
      }
      writeMeshSlot(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, CC, DC, lC), this.slotCount++ * ca
      }
      uploadMeshSlots() {
        this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
      }
      vertexInputs(CC, DC, lC, oC, aC) {
        let PC = this.inputs.get(CC);
        if (!PC || PC.program !== oC || !SP(DC, PC, this.resources, aC)) {
          var AC;
          if (PC = null !== (AC = this.vertexLayouts.resolveInputs(DC, lC, oC, aC)) && void 0 !== AC ? AC : void 0, !PC) return null;
          this.inputs.set(CC, PC)
        }
        return this.withGpuBuffers(PC)
      }
      meshInputs(CC, DC, lC) {
        const oC = this.inputs.get(CC);
        if (oC && this.inputsStamped(oC, CC, lC, DC)) return this.withGpuBuffers(oC);
        const aC = CC.owner,
          PC = bP(CC),
          AC = this.vertexInputs(CC, aC, aC.name, DC, PC);
        return AC && (AC.geometry = cP(CC), AC.instanceLayout = this.drawDefines.instanceLayout(aC, lC)), AC
      }
      inputsStamped(CC, DC, lC, oC) {
        return function(CC, DC, lC, oC) {
          return CC.program === lC && CC.geometry === cP(DC) && CC.instanceLayout === oC
        }(CC, DC, oC, this.drawDefines.instanceLayout(DC.owner, lC))
      }
      withGpuBuffers(CC) {
        return YP(CC, this.resources, this.zeroBuffer) ? CC : null
      }
      instanceBuffersFit(CC, DC, lC) {
        const oC = pP(DC, lC, this.resources, this.zeroBuffer);
        if (oC) {
          const aC = DC.ends[oC.index] - DC.offsets[oC.index] + DC.oDC[oC.index];
          return this.warnOnce(`overrun:${CC}`, `${CC} draws ${lC} instances from a ${aC}-byte buffer (${oC.needed} needed)`), !1
        }
        return !0
      }
      createBinding(CC, DC, lC, oC) {
        const aC = `${DC._colorFormat}|${DC._depthStencilFormat}|${DC._depthCompare}|${DC._sampleCount}`,
          PC = sD(this.device, DC);
        if (CC === this.skyLastRenderable) {
          let lC = null;
          return {
            renderable: CC,
            pipeline: PC,
            draw: CC => lC ? this.drawSky(CC, DC, aC, lC) : 0,
            update: CC => {
              lC = CC
            }
          }
        }
        return {
          renderable: CC,
          pipeline: PC,
          draw: CC => (oC ? oC.execute(CC, DC, aC) : 0) + this.drawList(CC, DC, aC, lC)
        }
      }
      drawSky(CC, DC, lC, oC) {
        const aC = this.lists.skyDraws,
          PC = aC.length > 0;
        if (PC) {
          var AC;
          const lC = (null !== (AC = DC._depthCompare) && void 0 !== AC ? AC : uD).startsWith("greater") ? 0 : 1;
          CC.setViewport(0, 0, oC.targetWidth, oC.targetHeight, lC, lC)
        }
        const KC = this.drawList(CC, DC, lC, aC);
        return PC && CC.setViewport(0, 0, oC.targetWidth, oC.targetHeight, 0, 1), KC
      }
      drawList(CC, DC, lC, oC) {
        let aC = 0;
        const PC = this.binder;
        PC.reset();
        for (const AC of oC) {
          const oC = this.pipelineFor(AC, DC, lC);
          oC && (PC.bind(CC, AC, oC, this.meshSlots.bindGroup, AC.slotOffset), AC.indexBuffer ? CC.drawIndexed(AC.count, AC.instances, AC.first, 0, 0) : CC.draw(AC.count, AC.instances, AC.first, 0), aC++)
        }
        return aC
      }
      pipelineFor(CC, DC, lC) {
        var oC, aC;
        if (CC.program.failed) return null;
        const PC = CC.inputs;
        if (PC.pipeline && PC.pipelineTarget === lC) return PC.pipeline;
        const AC = `${CC.pipelineKey}|${lC}`,
          KC = this.pipelines.get(AC);
        if (void 0 !== KC) return KC && (PC.pipeline = KC, PC.pipelineTarget = lC), KC || null;
        this.pipelines.set(AC, null);
        const {
          program: LC,
          layout: vC,
          state: bC
        } = CC, cC = {
          label: `standard-${LC.id}`,
          layout: LC.pipelineLayout,
          vertex: {
            module: LC.vertex,
            entryPoint: "main",
            buffers: vC.buffers
          },
          fragment: XD({
            module: LC.fragment,
            entryPoint: "main"
          }, DC, bC.blend, bC.colourWrite),
          depthStencil: DC._depthStencilFormat ? {
            format: DC._depthStencilFormat,
            depthCompare: null !== (oC = null !== (aC = bC.depthCompare) && void 0 !== aC ? aC : DC._depthCompare) && void 0 !== oC ? oC : uD,
            depthWriteEnabled: bC.depthWrite,
            depthBias: bC.depthBias,
            depthBiasSlopeScale: bC.depthBiasSlopeScale
          } : void 0,
          multisample: {
            count: DC._sampleCount
          },
          primitive: {
            topology: bC.topology,
            frontFace: bC.frontFace,
            cullMode: bC.cullMode
          }
        };
        return this.compiling++, this.device.createRenderPipelineAsync(cC).then((CC => {
          this.compiling--, this.pipelines.set(AC, CC)
        }), (CC => {
          this.compiling--, this.reportFailure(LC, AC, CC)
        })), null
      }
      forEachSunShadowCaster(CC) {
        const DC = this.caster,
          lC = (lC, oC, aC) => {
            const PC = lC.unit && function(CC) {
              const DC = CC.material.model;
              return null !== DC && (DC.lifeform || DC.item) && DC.castsSunShadow && "triangle-list" === CC.state.topology
            }(lC) ? bP(lC.unit) : null;
            if (!PC) return;
            const AC = lC.unit.owner;
            switch (DC.geometry = PC, DC.skip = AC.noSunShadowVertices, DC.indexed = null !== lC.indexBuffer, DC.first = lC.first, DC.count = lC.count, DC.Zc = oC, DC.worldAt = aC, DC.instances = null, DC.instanceCount = 1, DC.thin = !1, AP(AC)) {
              case "thin": {
                const CC = AC._thinInstanceDataStorage.matrixData;
                if (!CC) return;
                DC.instances = CC, DC.instanceCount = Math.min(lC.instances, CC.length / 16), DC.thin = !0;
                break
              }
              case "instanced": {
                const CC = this.resources.batchUploads.get(AC);
                if (!CC || CC.frame !== this.frame || !this.writeBatchCasters(CC)) return;
                break
              }
            }
            CC(DC)
          };
        for (const oC of this.lists.opaqueDraws) lC(oC, this.meshSlots.data, oC.slotOffset / 4);
        this.thinBundle.forEachDrawn(lC)
      }
      writeBatchCasters(CC) {
        const {
          caster: DC
        } = this, lC = CC.packedMatrices, oC = CC.count;
        DC.instances = lC, DC.instanceCount = oC;
        let aC = -1;
        for (let PC = 0; PC < oC; PC++) {
          const DC = qA(CC.packedRowMesh(PC));
          DC && aC < 0 ? (this.casterWorlds.length < 16 * oC && (this.casterWorlds = new Float32Array(lC.length)), this.casterWorlds.set(lC.subarray(0, 16 * PC)), aC = PC) : !DC && aC >= 0 && (this.casterWorlds.set(lC.subarray(16 * PC, 16 * PC + 16), 16 * aC), aC++)
        }
        return aC >= 0 && (DC.instances = this.casterWorlds, DC.instanceCount = aC), DC.instanceCount > 0
      }
      async reportFailure(CC, DC, lC) {
        const oC = [];
        let aC = !0;
        for (const [PC, AC] of [
            ["vertex", CC.vertex],
            ["fragment", CC.fragment]
          ]) {
          const CC = await AC.getCompilationInfo();
          for (const DC of CC.messages) aC &&= "error" !== DC.type, oC.push(`${PC}:${DC.lineNum}:${DC.linePos} ${DC.type}: ${DC.message}`)
        }
        if (aC && !CC.packGroup) return this.pipelines.set(DC, !1), console.error(`Lite: pipeline ${DC} failed`, lC), void bD(this.device, "mesh", CC.kind, lC);
        CC.failed || (CC.failed = !0, console.error(`Lite: program ${CC.id} failed`, lC, oC.join("\n"), {
          program: CC.program,
          key: CC.key
        }), bD(this.device, "mesh", CC.kind, lC, aC ? null : oC[0]))
      }
    }

    function qA(CC) {
      var DC, lC;
      const oC = null === (DC = CC.vW) || void 0 === DC || null === (lC = DC.aShaderPackItem) || void 0 === lC ? void 0 : lC.x;
      return void 0 !== oC && 0 !== (oC & UD.k)
    }
    var tA = lC(54538),
      FA = lC(54543),
      JA = lC(54552),
      OA = lC(54505);
    const VA = [0, 3, 1, 4, 2, 5];

    function HA(CC, DC, lC, oC, aC) {
      const PC = lC[0].width;
      try {
        return aC ? function(CC, DC, lC) {
          const oC = (0, OA.c)(CC, lC, lC, 6);
          for (let aC = 0; aC < 6; aC++)(0, OA.g)(CC, oC, aC, DC[VA[aC]], {
            invertY: !1
          });
          return oC.texture
        }(CC, lC, PC) : function(CC, DC, lC, oC) {
          const aC = CC.createTexture({
            label: "sink-cube",
            size: {
              width: lC,
              height: lC,
              depthOrArrayLayers: 6
            },
            format: oC,
            usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
          });
          for (let PC = 0; PC < 6; PC++) CC.queue.copyExternalImageToTexture({
            source: DC[VA[PC]]
          }, {
            texture: aC,
            origin: {
              x: 0,
              y: 0,
              z: PC
            }
          }, {
            width: lC,
            height: lC
          });
          return aC
        }(DC, lC, PC, 1 === oC ? "r8unorm" : "rgba8unorm")
      } finally {
        WA(lC)
      }
    }

    function WA(CC) {
      for (const DC of null !== CC && void 0 !== CC ? CC : []) null === DC || void 0 === DC || DC.close()
    }
    async function mA(CC) {
      const DC = [],
        lC = [];
      if (await Promise.all(CC.map(((CC, oC) => (DC[oC] = null, CC.then((CC => {
          DC[oC] = CC
        }), (CC => {
          lC.push(CC)
        })))))), lC.length > 0) throw WA(DC), lC[0];
      return DC
    }
    class fA {
      constructor(CC) {
        this.mc = CC, this.starts = [], this.lengths = [], this.used = 0, CC > 0 && (this.starts.push(0), this.lengths.push(CC))
      }
      allocate(CC) {
        const {
          starts: DC,
          lengths: lC
        } = this;
        for (let oC = 0; oC < DC.length; oC++) {
          if (lC[oC] < CC) continue;
          const aC = DC[oC];
          return lC[oC] === CC ? (DC.splice(oC, 1), lC.splice(oC, 1)) : (DC[oC] += CC, lC[oC] -= CC), this.used += CC, aC
        }
        return -1
      }
      free(CC, DC) {
        this.used -= DC;
        const lC = Math.min(CC + DC, this.mc);
        lC > CC && this.release(CC, lC - CC)
      }
      grow(CC) {
        const DC = this.mc;
        this.mc = CC, this.release(DC, CC - DC)
      }
      truncate(CC) {
        const {
          starts: DC,
          lengths: lC
        } = this;
        for (let oC = DC.length - 1; oC >= 0 && DC[oC] + lC[oC] > CC; oC--) DC[oC] >= CC ? (DC.splice(oC, 1), lC.splice(oC, 1)) : lC[oC] = CC - DC[oC];
        this.mc = CC
      }
      release(CC, DC) {
        const {
          starts: lC,
          lengths: oC
        } = this;
        let aC = 0,
          PC = lC.length;
        for (; aC < PC;) {
          const DC = aC + PC >> 1;
          lC[DC] < CC ? aC = DC + 1 : PC = DC
        }
        const AC = aC,
          KC = AC > 0 && lC[AC - 1] + oC[AC - 1] === CC,
          LC = AC < lC.length && CC + DC === lC[AC];
        KC && LC ? (oC[AC - 1] += DC + oC[AC], lC.splice(AC, 1), oC.splice(AC, 1)) : KC ? oC[AC - 1] += DC : LC ? (lC[AC] = CC, oC[AC] += DC) : (lC.splice(AC, 0, CC), oC.splice(AC, 0, DC))
      }
    }
    const GA = 256;
    class gA {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
        this.device = CC, this.onReplaced = DC, this.mergeGap = lC, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.Ey = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
        const aC = Math.max(GA, Math.ceil(oC / GA) * GA);
        this.bytes = new Uint8Array(aC), this.words = new Uint32Array(this.bytes.buffer), this.Ey = new fA(aC / GA)
      }
      get buffer() {
        return this.gpu ??= this.createGpu(this.bytes.byteLength)
      }
      static slotBytes(CC) {
        return Math.max(1, Math.ceil(CC / GA)) * GA
      }
      allocate(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CC;
        const oC = gA.slotBytes(CC),
          aC = oC / GA;
        let PC = this.Ey.allocate(aC);
        PC < 0 && (this.grow(this.Ey.mc + aC), PC = this.Ey.allocate(aC));
        const AC = PC * GA;
        return this.growTo(AC + Math.max(lC, oC)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, AC, AC + oC), DC && this.bytes.set(new Uint8Array(DC.buffer, DC.byteOffset, Math.min(DC.byteLength, oC)), AC), this.markDirty(AC, AC + oC), AC
      }
      growTo(CC) {
        const DC = Math.ceil(CC / GA);
        DC > this.Ey.mc && this.grow(DC)
      }
      free(CC, DC) {
        this.freed.push(CC, DC)
      }
      write(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (oC <= 0) return;
        oC <= 1024 && 0 === (3 & (CC | lC | oC)) ? this.copyWords(CC >> 2, DC.buffer, lC >> 2, oC >> 2) : this.bytes.set(new Uint8Array(DC.buffer, lC, oC), CC);
        let PC = CC + oC;
        if (aC) {
          const DC = CC + 4 * Math.ceil(oC / 4);
          this.bytes.fill(0, PC, DC), PC = DC
        }
        this.markDirty(CC, PC)
      }
      copyWords(CC, DC, lC, oC) {
        let aC = this.sourceWords.get(DC);
        aC || (aC = new Uint32Array(DC, 0, DC.byteLength >> 2), this.sourceWords.set(DC, aC));
        const PC = this.words;
        for (let AC = 0; AC < oC; AC++) PC[CC + AC] = aC[lC + AC]
      }
      move(CC, DC, lC) {
        this.bytes.copyWithin(DC, CC, CC + lC), this.markDirty(DC, DC + lC)
      }
      flush() {
        for (const DC of this.retired) this.onReplaced(DC), DC.destroy();
        this.retired.length = 0;
        const CC = this.dirtyStarts.length;
        if (CC > 0) {
          const {
            dirtyStarts: DC,
            dirtyEnds: lC,
            order: oC
          } = this;
          oC.length = CC;
          for (let KC = 0; KC < CC; KC++) oC[KC] = KC;
          CC > 1 && oC.sort(((CC, lC) => DC[CC] - DC[lC]));
          const aC = this.mergeGap;
          let PC = DC[oC[0]],
            AC = lC[oC[0]];
          for (let KC = 1; KC < CC; KC++) {
            const CC = oC[KC];
            DC[CC] - AC <= aC ? AC = Math.max(AC, lC[CC]) : (this.send(PC, AC), PC = DC[CC], AC = lC[CC])
          }
          this.send(PC, AC), DC.length = 0, lC.length = 0
        }
        this.holding = !1
      }
      Ec() {
        this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
        const CC = this.freed;
        for (let DC = 0; DC < CC.length; DC += 2) this.Ey.free(CC[DC] / GA, CC[DC + 1] / GA);
        CC.length = 0
      }
      send(CC, DC) {
        this.device.queue.writeBuffer(this.gpu, CC, this.bytes.buffer, CC, DC - CC);
        for (const lC of this.replaced) {
          const oC = Math.min(DC, lC.size);
          oC > CC && this.device.queue.writeBuffer(lC, CC, this.bytes.buffer, CC, oC - CC)
        }
      }
      markDirty(CC, DC) {
        CC &= -4, DC = DC + 3 & -4, this.holding ? (this.dirtyStarts.push(CC), this.dirtyEnds.push(DC)) : this.send(CC, DC)
      }
      grow(CC) {
        const DC = this.Ey.mc,
          lC = Math.max(2 * DC, CC),
          oC = new Uint8Array(lC * GA);
        oC.set(this.bytes);
        const aC = this.gpu;
        this.gpu = this.createGpu(oC.byteLength), this.bytes = oC, this.words = new Uint32Array(oC.buffer), this.Ey.grow(lC), aC && (this.replaced.push(aC), this.onReplaced(aC)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, DC * GA)
      }
      createGpu(CC) {
        return this.device.createBuffer({
          label: "sink-dynamic-arena",
          size: CC,
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
        })
      }
    }

    function zA(CC) {
      return Array.isArray(CC) ? new Float32Array(CC) : CC
    }

    function YA(CC, DC, lC, oC, aC) {
      const PC = fC(aC),
        AC = Math.min(aC, oC.byteLength);
      if (PC === AC && oC.byteOffset % 4 === 0) return void CC.queue.writeBuffer(DC, lC, oC.buffer, oC.byteOffset, PC);
      const KC = new Uint8Array(PC);
      KC.set(new Uint8Array(oC.buffer, oC.byteOffset, AC)), CC.queue.writeBuffer(DC, lC, KC)
    }

    function NA(CC, DC, lC) {
      const oC = "linear",
        aC = "nearest";
      let PC = aC,
        AC = aC,
        KC = "nearest",
        LC = !DC;
      switch (CC) {
        case 11:
          PC = oC, AC = oC;
          break;
        case 3:
          PC = oC, AC = oC, KC = DC ? "linear" : "nearest";
          break;
        case 8:
          KC = DC ? "linear" : "nearest";
          break;
        case 4:
          break;
        case 5:
          AC = oC;
          break;
        case 6:
          AC = oC, KC = DC ? "linear" : "nearest";
          break;
        case 7:
          AC = oC, LC = !0;
          break;
        case 9:
          PC = oC;
          break;
        case 10:
          PC = oC, KC = DC ? "linear" : "nearest";
          break;
        case 2:
          PC = oC, AC = oC, lC > 1 ? (KC = "linear", LC = !1) : LC = !0;
          break;
        case 12:
          PC = oC, LC = !0;
          break;
        default:
          LC = !0
      }
      return lC > 1 && !LC ? {
        magFilter: oC,
        minFilter: oC,
        mipmapFilter: "linear",
        maxAnisotropy: lC
      } : {
        magFilter: PC,
        minFilter: AC,
        mipmapFilter: KC,
        ...LC ? {
          lodMinClamp: 0,
          lodMaxClamp: 0
        } : {}
      }
    }

    function pA(CC) {
      return 0 === CC ? "clamp-to-edge" : 2 === CC ? "mirror-repeat" : "repeat"
    }
    class CK {
      constructor(CC, DC) {
        let {
          vertexArena: lC = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.engine = CC, this.device = DC, this.buffers = new WeakMap, this.eCC = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.atlasBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = lC ? this.createArena() : null
      }
      createArena() {
        return new gA(this.device, (CC => {
          var DC;
          null === (DC = this.onDestroy) || void 0 === DC || DC.call(this, CC), this.gpuBuffersVersion++
        }))
      }
      rebind(CC, DC) {
        this.engine = CC, this.device = DC, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.atlasBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
        for (const lC of this.liveUploads) lC.rebind();
        for (const lC of this.rebindWaiters.splice(0)) lC()
      }
      flushUploads() {
        var CC;
        null === (CC = this.arena) || void 0 === CC || CC.flush()
      }
      endUploadFrame() {
        var CC;
        null === (CC = this.arena) || void 0 === CC || CC.Ec()
      }
      vertexBufferCreated(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lC ? "sink-dynamic-vertices" : "sink-vertices";
        this.bufferDeleted(CC);
        const aC = zA(DC);
        CC.mc = aC.byteLength, this.buffers.set(CC, {
          gpu: null,
          slot: -1,
          slotBytes: 0,
          size: 0,
          arena: lC && null !== this.arena,
          pending: aC,
          ownsPending: !1,
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
          label: oC
        })
      }
      vertexBufferUpdated(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 ? arguments[3] : void 0;
        const aC = this.buffers.get(CC);
        if (!aC) return;
        const PC = zA(DC),
          AC = void 0 === oC ? PC.byteLength : Math.min(oC, PC.byteLength);
        this.update(aC, PC, lC, AC)
      }
      vertexBufferFloatsUpdated(CC, DC, lC, oC) {
        const aC = this.buffers.get(CC);
        if (!aC) return;
        const PC = lC * Float32Array.BYTES_PER_ELEMENT,
          AC = (oC - lC) * Float32Array.BYTES_PER_ELEMENT;
        aC.slot >= 0 && AC > 0 && PC + AC <= aC.size ? this.writeSlot(aC, PC, DC, DC.byteOffset + PC, AC, !1) : aC.gpu && AC > 0 && PC + AC <= aC.gpu.size ? this.device.queue.writeBuffer(aC.gpu, PC, DC.buffer, DC.byteOffset + PC, AC) : this.update(aC, DC.subarray(lC, oC), PC, AC)
      }
      indexBufferCreated(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
        this.bufferDeleted(CC);
        const oC = function(CC) {
          if (CC instanceof Uint16Array || CC instanceof Uint32Array) return CC;
          for (let DC = 0; DC < CC.length; DC++)
            if (CC[DC] >= 65535) return new Uint32Array(CC);
          return new Uint16Array(CC)
        }(DC);
        CC.is32Bits = 4 === oC.BYTES_PER_ELEMENT, CC.mc = oC.byteLength, this.buffers.set(CC, {
          gpu: null,
          slot: -1,
          slotBytes: 0,
          size: 0,
          arena: !1,
          pending: oC,
          ownsPending: oC !== DC,
          usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
          label: lC
        })
      }
      bufferDeleted(CC) {
        const DC = this.buffers.get(CC);
        null !== DC && void 0 !== DC && DC.gpu ? (this.destroyBuffer(DC.gpu), this.gpuBuffersVersion++) : DC && DC.slot >= 0 && (this.arena.free(DC.slot, DC.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(CC)
      }
      update(CC, DC, lC, oC) {
        if (CC.slot >= 0) this.updateSlot(CC, DC, lC, oC);
        else if (CC.gpu) {
          if (lC + fC(oC) > CC.gpu.size) {
            const DC = this.device.createBuffer({
                label: CC.label,
                size: fC(Math.max(2 * CC.gpu.size, lC + oC)),
                usage: CC.usage | GPUBufferUsage.COPY_SRC
              }),
              aC = this.device.createCommandEncoder();
            aC.copyBufferToBuffer(CC.gpu, 0, DC, 0, CC.gpu.size), this.device.queue.submit([aC.finish()]), this.destroyBuffer(CC.gpu), this.gpuBuffersVersion++, CC.gpu = DC
          }
          YA(this.device, CC.gpu, lC, DC, oC)
        } else {
          const PC = new Uint8Array(DC.buffer, DC.byteOffset, oC),
            AC = CC.pending;
          if (AC && CC.ownsPending && lC + oC <= AC.byteLength) new Uint8Array(AC.buffer, AC.byteOffset, AC.byteLength).set(PC, lC);
          else if (AC && 0 === lC && oC === AC.byteLength && DC.byteLength === oC) CC.pending = DC, CC.ownsPending = !1;
          else {
            var aC;
            const DC = new Uint8Array(Math.max(null !== (aC = null === AC || void 0 === AC ? void 0 : AC.byteLength) && void 0 !== aC ? aC : 0, lC + oC));
            AC && DC.set(new Uint8Array(AC.buffer, AC.byteOffset, AC.byteLength)), DC.set(PC, lC), CC.pending = DC, CC.ownsPending = !0
          }
        }
      }
      updateSlot(CC, DC, lC, oC) {
        const aC = this.arena;
        lC + fC(oC) > CC.size && (CC.size = fC(Math.max(2 * CC.size, lC + oC)), aC.growTo(CC.slot + CC.size), this.gpuBuffersVersion++), 0 === oC ? this.writeSlot(CC, lC, lK, 0, 4, !1) : this.writeSlot(CC, lC, DC, DC.byteOffset, oC, !0)
      }
      writeSlot(CC, DC, lC, oC, aC, PC) {
        const AC = DC + (PC ? fC(aC) : aC);
        AC > CC.slotBytes && this.moveSlot(CC, AC), this.arena.write(CC.slot + DC, lC, oC, aC, PC)
      }
      moveSlot(CC, DC) {
        const lC = this.arena,
          oC = gA.slotBytes(Math.max(DC, Math.min(2 * CC.slotBytes, CC.size))),
          aC = lC.allocate(oC, null, CC.size);
        lC.move(CC.slot, aC, CC.slotBytes), lC.free(CC.slot, CC.slotBytes), CC.slot = aC, CC.slotBytes = oC, this.gpuBuffersVersion++
      }
      cover(CC, DC) {
        const lC = this.buffers.get(CC);
        if (!lC || lC.slot < 0) return !1;
        const oC = Math.min(DC, lC.size);
        return !(oC <= lC.slotBytes) && (this.moveSlot(lC, oC), !0)
      }
      destroyBuffer(CC) {
        var DC;
        null === (DC = this.onDestroy) || void 0 === DC || DC.call(this, CC), CC.destroy()
      }
      gpuBuffer(CC) {
        const DC = this.buffers.get(CC);
        if (!DC) return null;
        if (DC.slot >= 0) return this.arena.buffer;
        if (DC.arena && DC.pending) {
          const CC = DC.pending,
            lC = this.arena;
          return DC.size = fC(CC.byteLength), DC.slotBytes = gA.slotBytes(function(CC) {
            const DC = new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength);
            let lC = DC.length;
            if (CC.byteOffset % 4 === 0) {
              for (; lC % 4 !== 0 && 0 === DC[lC - 1];) lC--;
              if (lC % 4 === 0) {
                const DC = new Uint32Array(CC.buffer, CC.byteOffset, lC / 4);
                let oC = DC.length;
                for (; oC > 0 && 0 === DC[oC - 1];) oC--;
                lC = 4 * oC
              }
            }
            for (; lC > 0 && 0 === DC[lC - 1];) lC--;
            return lC
          }(CC)), DC.slot = lC.allocate(DC.slotBytes, CC, DC.size), DC.pending = null, lC.buffer
        }
        if (!DC.gpu && DC.pending) {
          const CC = DC.pending;
          DC.gpu = this.device.createBuffer({
            label: DC.label,
            size: fC(CC.byteLength),
            usage: DC.usage
          }), YA(this.device, DC.gpu, 0, CC, CC.byteLength), DC.pending = null
        }
        return DC.gpu
      }
      gpuOffset(CC) {
        var DC, lC;
        const oC = null !== (DC = null === (lC = this.buffers.get(CC)) || void 0 === lC ? void 0 : lC.slot) && void 0 !== DC ? DC : -1;
        return oC < 0 ? 0 : oC
      }
      gpuEnd(CC) {
        var DC, lC;
        const oC = this.buffers.get(CC);
        return oC ? oC.slot >= 0 ? oC.slot + oC.size : null !== (DC = null === (lC = oC.gpu) || void 0 === lC ? void 0 : lC.size) && void 0 !== DC ? DC : 0 : 0
      }
      vertexInput(CC, DC, lC) {
        var oC, aC, PC, AC;
        return null !== (oC = null !== (aC = lC && this.modelInput(lC, DC)) && void 0 !== aC ? aC : null === (PC = null !== (AC = this.eCC.get(CC)) && void 0 !== AC ? AC : this.batchUploads.get(CC)) || void 0 === PC ? void 0 : PC.inputs[DC]) && void 0 !== oC ? oC : null
      }
      modelInput(CC, DC) {
        const lC = this.geometrySlot(CC);
        let oC = lC.inputs.get(DC);
        if (void 0 === oC) {
          const aC = CC.vertexAttributes.find((CC => CC.kind === DC));
          oC = aC ? new QD(this.modelKey(lC, aC.data, !1), aC.offset, aC.stride, aC.components, !1, aC.glType, aC.isNormalized) : null, lC.inputs.set(DC, oC)
        }
        return oC
      }
      modelIndex(CC) {
        return CC.indexData && this.modelKey(this.geometrySlot(CC), CC.indexData, !0)
      }
      geometrySlot(CC) {
        var DC;
        let lC = CC.gpu[BC.e.lite];
        if ((null === (DC = lC) || void 0 === DC ? void 0 : DC.epoch) !== this.epoch) {
          const DC = new Map,
            oC = () => {
              for (const CC of DC.values()) this.bufferDeleted(CC)
            },
            aC = CC => {
              const lC = DC.get(CC);
              lC && this.vertexBufferUpdated(lC, CC)
            };
          lC = {
            keys: DC,
            inputs: new Map,
            release: oC,
            updated: aC,
            epoch: this.epoch
          }, CC.gpu[BC.e.lite] = lC
        }
        return lC
      }
      modelKey(CC, DC, lC) {
        let oC = CC.keys.get(DC);
        if (!oC) {
          if (lC) {
            const CC = {
              mc: 0,
              is32Bits: !1
            };
            this.indexBufferCreated(CC, DC, "model-indices"), oC = CC
          } else oC = {
            mc: 0
          }, this.vertexBufferCreated(oC, DC, !1, "model-vertices");
          CC.keys.set(DC, oC)
        }
        return oC
      }
      indexFormat(CC) {
        return CC.is32Bits ? "uint32" : "uint16"
      }
      get texturesLoading() {
        return this.pending
      }
      releaseSlot(CC, DC) {
        --CC.refs > 0 || (this.releaseTexture(CC), WA(CC.images), null !== DC && this.textures.delete(DC))
      }
      load(CC, DC) {
        const {
          epoch: lC
        } = this, oC = DC.decoded = async function(CC) {
          if ("cube" === CC.kind) return async function(CC) {
            if (6 !== CC.length) throw new Error(`${CC.length} files where six faces were expected`);
            const DC = await mA(CC.map((CC => pC(CC)))),
              lC = DC[0].width;
            return mA(DC.map((async CC => {
              if (CC.width === lC && CC.height === lC) return CC;
              try {
                return await createImageBitmap(CC, {
                  ...YC,
                  resizeWidth: lC,
                  resizeHeight: lC
                })
              } finally {
                CC.close()
              }
            })))
          }(CC.files);
          if ("data" === CC.kind && CC.data) return [await createImageBitmap(new Blob([CC.data]), YC)];
          return [await pC(DK(CC))]
        }(CC.source).then((CC => {
          0 === DC.refs || lC !== this.epoch ? WA(CC) : DC.images = CC
        }));
        this.track(DC, DK(CC.source), oC, (() => {
          DC.wanted && !DC.failed && DC.refs > 0 && this.upload(CC, DC)
        }))
      }
      canvasUpdated(CC, DC, lC) {
        const {
          state: oC
        } = this.textureSlot(CC);
        oC.dynamicSource = {
          invertY: DC,
          premultiplied: lC
        }, oC.dynamic && this.pushDynamic(CC.source, oC)
      }
      async atlasArrays(CC) {
        const {
          device: DC,
          epoch: lC
        } = this;
        let oC;
        try {
          oC = await DD(DC, CC)
        } catch (PC) {
          if (lC === this.epoch) {
            if (!vD(DC)) throw PC;
            await new Promise((CC => {
              this.rebindWaiters.push(CC)
            }))
          }
          return this.atlasArrays(CC)
        }
        if (oC.forEach(((DC, lC) => {
            this.atlasSources.has(DC) || this.atlasSources.set(DC, {
              sources: CC,
              index: lC,
              stride: oC[0].layers
            })
          })), lC !== this.epoch) return oC;
        const aC = (0, tA.d)(this.engine, {
          magFilter: "nearest",
          minFilter: "nearest",
          mipmapFilter: "linear",
          addressModeU: "repeat",
          addressModeV: "repeat"
        });
        for (const AC of oC) this.atlasBindings.has(AC) || this.atlasBindings.set(AC, {
          view: AC.texture.createView({
            dimension: "2d-array"
          }),
          sampler: aC
        });
        return oC
      }
      boundTexture(CC) {
        const DC = this.atlasBindings.get(CC);
        if (DC) return DC;
        const lC = this.atlasSources.get(CC);
        if (lC) return this.rebuildAtlas(CC, lC), null;
        const oC = CC;
        if (oC.released) return null;
        const aC = this.textureSlot(oC, !0),
          {
            state: PC
          } = aC;
        if (!PC.view && (PC.wanted = !0, PC.loading || PC.failed || this.upload(oC, PC), !PC.view)) return null;
        const AC = this.chosenSampler(oC, aC),
          KC = aC.bound;
        return KC && KC.view === PC.view && KC.sampler === AC ? KC : (aC.bound = {
          view: PC.view,
          sampler: AC
        }, aC.bound)
      }
      rebuildAtlas(CC, DC) {
        let {
          sources: lC,
          index: oC,
          stride: aC
        } = DC;
        if (this.atlasRebuilds.has(CC)) return;
        this.atlasRebuilds.add(CC);
        const {
          epoch: PC
        } = this;
        this.atlasArrays(lC).then((DC => {
          DC[0].layers === aC && DC[oC] ? PC === this.epoch && this.atlasBindings.set(CC, this.atlasBindings.get(DC[oC])) : console.error(`Lite: the new device splits the atlas ${NC(lC.urls[0])} into other arrays than its materials read`)
        }), (CC => {
          console.error(`Lite: could not build the atlas ${NC(lC.urls[0])} again on a new device`, CC)
        }))
      }
      textureLoaded(CC) {
        var DC, lC;
        return null !== (DC = null === (lC = this.heldSlot(CC)) || void 0 === lC ? void 0 : lC.state.decoded) && void 0 !== DC ? DC : null
      }
      textureFailed(CC) {
        var DC;
        return !0 === (null === (DC = this.heldSlot(CC)) || void 0 === DC ? void 0 : DC.state.failed)
      }
      heldSlot(CC) {
        const DC = CC.gpu[BC.e.lite];
        return (null === DC || void 0 === DC ? void 0 : DC.epoch) === this.epoch ? DC : void 0
      }
      chosenSampler(CC, DC) {
        const {
          samplingMode: lC,
          wrapU: oC,
          wrapV: aC
        } = CC.sampler, PC = DC.state.hasMips, AC = function(CC, DC) {
          const {
            bilinear: lC,
            trilinear: oC
          } = BC.f;
          return !DC && CC !== lC || 11 !== CC && CC !== oC && CC !== lC ? 1 : 4
        }(lC, PC), KC = DC.sampler;
        if (KC && KC.samplingMode === lC && KC.hasMips === PC && KC.anisotropy === AC && KC.wrapU === oC && KC.wrapV === aC) return KC.sampler;
        const LC = this.samplerFor(lC, PC, AC, oC, aC);
        return DC.sampler = {
          samplingMode: lC,
          hasMips: PC,
          anisotropy: AC,
          wrapU: oC,
          wrapV: aC,
          sampler: LC
        }, LC
      }
      releaseTexture(CC) {
        var DC, lC;
        CC.view && (null === (lC = this.onDestroy) || void 0 === lC || lC.call(this, CC.view));
        null === (DC = CC.destroy) || void 0 === DC || DC.call(CC)
      }
      textureSlot(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const lC = CC.gpu[BC.e.lite];
        if ((null === lC || void 0 === lC ? void 0 : lC.epoch) === this.epoch) return lC;
        const oC = function(CC) {
          let {
            source: DC,
            sampler: lC
          } = CC;
          return "canvas" === DC.kind ? null : `${DC.kind}|${DK(DC)}|${lC.noMipmap}|${lC.samplingMode}|${lC.invertY}`
        }(CC);
        let aC = null === oC ? void 0 : this.textures.get(oC);
        var PC;
        aC || (aC = {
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
          dynamicSource: null !== (PC = null === lC || void 0 === lC ? void 0 : lC.state.dynamicSource) && void 0 !== PC ? PC : null
        }, null !== oC && (this.textures.set(oC, aC), this.load(CC, aC), DC && !lC && this.firstBindDecodes++));
        aC.refs++;
        const AC = aC,
          {
            epoch: KC
          } = this,
          LC = {
            state: aC,
            bound: null,
            sampler: null,
            release: () => {
              KC === this.epoch && this.releaseSlot(AC, oC)
            },
            epoch: KC
          };
        return CC.gpu[BC.e.lite] = LC, LC
      }
      samplerFor(CC, DC, lC, oC, aC) {
        const PC = `${CC}|${DC}|${lC}|${oC}|${aC}`;
        let AC = this.samplers.get(PC);
        if (!AC) {
          const KC = {
            ...NA(CC, DC, lC),
            addressModeU: pA(oC),
            addressModeV: pA(aC)
          };
          AC = (0, tA.d)(this.engine, KC), this.samplers.set(PC, AC)
        }
        return AC
      }
      upload(CC, DC) {
        const {
          source: lC,
          sampler: oC
        } = CC;
        DC.hasMips = !oC.noMipmap, "canvas" === lC.kind ? this.createDynamic(lC, DC) : "cube" === lC.kind ? this.uploadCube(DC, lC.luminance) : this.uploadImage(DC, !0 === oC.invertY, lC.url)
      }
      uploadImage(CC, DC, lC) {
        const [oC] = CC.images;
        CC.images = null;
        const {
          epoch: aC
        } = this, PC = (0, FA.b)(this.engine, oC, {
          mipMaps: CC.hasMips,
          invertY: DC,
          srgb: !1
        }).then((DC => {
          oC.close(), 0 !== CC.refs && aC === this.epoch ? (CC.view = DC.view, CC.destroy = DC.texture.destroy.bind(DC.texture)) : DC.texture.destroy()
        }));
        this.track(CC, lC, PC)
      }
      track(CC, DC, lC, oC) {
        const {
          epoch: aC
        } = this;
        CC.loading = !0, this.pending++, lC.catch((lC => {
          aC === this.epoch && (CC.failed = !0, console.warn(`Lite: could not load texture ${NC(DC)}`, lC))
        })).finally((() => {
          aC === this.epoch && (CC.loading = !1, this.pending--, null === oC || void 0 === oC || oC())
        }))
      }
      uploadCube(CC, DC) {
        const lC = CC.images;
        CC.images = null;
        const oC = HA(this.engine, this.device, lC, (0, BC.x)(DC), CC.hasMips);
        CC.view = oC.createView({
          dimension: "cube"
        }), CC.destroy = () => {
          oC.destroy()
        }
      }
      createDynamic(CC, DC) {
        const {
          canvas: lC
        } = CC, oC = (0, JA.b)(this.engine, Math.max(1, lC.width), Math.max(1, lC.height), {
          mipMaps: DC.hasMips,
          srgb: !1
        });
        DC.dynamic = oC, DC.view = oC.view, DC.destroy = () => {
          oC.texture.destroy()
        }, this.pushDynamic(CC, DC)
      }
      pushDynamic(CC, DC) {
        const lC = DC.dynamicSource,
          oC = DC.dynamic,
          {
            canvas: aC
          } = CC;
        if (lC && oC && 0 !== aC.width && 0 !== aC.height) return aC.width !== oC.width || aC.height !== oC.height ? (this.releaseTexture(DC), DC.dynamic = null, DC.view = null, void this.createDynamic(CC, DC)) : void(0, JA.e)(this.engine, oC, aC, {
          invertY: lC.invertY,
          premultiplyAlpha: lC.premultiplied
        })
      }
    }

    function DK(CC) {
      return "cube" === CC.kind ? CC.rootUrl : "canvas" === CC.kind ? "canvas" : CC.url
    }
    const lK = new Uint8Array(4);
    var oK = lC(40886);

    function aK(CC) {
      const DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
      CC._colorAttachment.storeOp = CC._targetSignature._sampleCount > 1 ? DC : "store";
      const lC = CC._renderPassDescriptor.depthStencilAttachment;
      lC && (lC.depthStoreOp = DC, lC.stencilStoreOp && (lC.stencilStoreOp = DC))
    }
    var PK = lC(39854),
      AK = lC(39361),
      KK = lC(39441),
      LK = lC(41887);
    const vK = new Float64Array([1, 1, 1]),
      bK = new Float64Array([0, 1, 0]),
      cK = new Float64Array(4),
      hK = new Float32Array(16),
      kK = new Float64Array(3),
      QK = new Float64Array(4);

    function rK(CC, DC, lC) {
      CC.fov = DC.fov, CC.near = DC.near, CC.far = DC.far, CC.renderWidth = lC.renderWidth, CC.renderHeight = lC.renderHeight, (0, KK.s)(DC.holderRotation, 0, cK, 0), (0, KK.e)(vK, 0, cK, 0, DC.holderPosition, 0, hK);
      const oC = DC.I9;
      kK[0] = oC[0], kK[1] = oC[1], kK[2] = oC[2] + 1;
      const aC = CC.viewMatrix;
      (0, KK.m)(oC, kK, bK, aC), (0, KK.l)(aC, 0, aC), (0, KK.q)(aC, hK, 0, aC), (0, KK.l)(aC, 0, aC);
      const PC = CC.worldMatrix;
      (0, KK.l)(aC, 0, PC), CC.eye[0] = PC[12], CC.eye[1] = PC[13], CC.eye[2] = PC[14], QK[0] = CC.fov, QK[1] = CC.renderWidth / CC.renderHeight, QK[2] = CC.near, QK[3] = CC.far, (0, KK.r)(QK, CC.projectionMatrix), (0, KK.q)(aC, CC.projectionMatrix, 0, CC.viewProjectionMatrix), (0, LK.d)(CC.viewProjectionMatrix, CC.frustum)
    }

    function yK(CC, DC) {
      let lC = CC.frustumPlanes;
      lC || (lC = CC.frustumPlanes = Array.from({
        length: 6
      }, (() => new PK.c(0, 0, 0, 0))));
      for (let oC = 0; oC < 6; oC++) {
        const CC = lC[oC].normal;
        CC._x = DC[4 * oC], CC._y = DC[4 * oC + 1], CC._z = DC[4 * oC + 2], CC._isDirty = !0, lC[oC].d = DC[4 * oC + 3]
      }
    }

    function iK(CC, DC) {
      const lC = DC.clearColor;
      CC.clearColour[0] = lC.r, CC.clearColour[1] = lC.g, CC.clearColour[2] = lC.b, CC.clearColour[3] = lC.a;
      const oC = DC.ambientColor;
      CC.ambientColour[0] = oC.r, CC.ambientColour[1] = oC.g, CC.ambientColour[2] = oC.b, CC.animationRatio = DC.animationRatio, CC.frameId = DC.frameId, CC.version++
    }

    function XK(CC) {
      const DC = CC.model.view;
      return DC.animTick = (0, AK.f)(), DC.timeMs = performance.now(), iK(DC, CC.mr), CC.model.update(DC.frameId), DC
    }

    function RK(CC) {
      const DC = CC.mr,
        {
          view: lC,
          K9: oC
        } = CC.model;
      return rK(lC, oC, DC.eQ()), DC.onBeforeRenderObservable.notifyObservers(DC), yK(DC, lC.frustum), DC.onBeforeCameraRenderObservable.notifyObservers(DC.activeCamera), XK(CC)
    }
    var EK = lC(39410),
      xK = lC(39528),
      nK = lC(39919);

    function wK(CC) {
      var DC, lC;
      const oC = (0, jC.Y)(CC);
      if (!oC || oC.diffuseTexture && (0, nK.g)(CC)) return null;
      const aC = null === (DC = (0, jC.x)(oC, wC.h.name)) || void 0 === DC ? void 0 : DC.state,
        PC = null === (lC = (0, jC.x)(oC, CA.e.name)) || void 0 === lC ? void 0 : lC.state,
        AC = new Float32Array(16);
      return function(CC, DC, lC, oC, aC) {
        var PC, AC;
        const KC = qo;
        aC.set(CC.diffuseColor, KC.diffuse), aC[KC.diffuse + 3] = CC.alpha, aC.set(CC.ambientColor, KC.ambientAndCutoff), aC[KC.ambientAndCutoff + 3] = CC.alphaCutOff, aC.set(CC.emissiveColor, KC.emissiveAndLevel), aC[KC.emissiveAndLevel + 3] = null !== (PC = null === (AC = CC.diffuseTexture) || void 0 === AC ? void 0 : AC.level) && void 0 !== PC ? PC : 1, aC[KC.anim + 3] = oC ? 1 : 0, null !== DC && void 0 !== DC && DC.animDataPerTex ? (aC[KC.anim + 1] = AK.e, aC[KC.anim + 2] = DC.animDataPerTex.length / 3 - 1) : lC && (aC[KC.anim + 1] = lC.numAnimStates, aC[KC.anim + 2] = lC.ticksPerAnimState)
      }(oC, aC, PC, (0, nK.l)(CC), AC), {
        model: oC,
        atlas: aC,
        texture: aC ? "atlas" : oC.diffuseTexture ? "single" : "none",
        animated: aC ? !!aC.animDataPerTex : !!PC,
        liquid: (0, nK.k)(CC),
        customRenderMat: (0, nK.g)(CC),
        uniformData: AC
      }
    }
    var uK = lC(4145);
    class jK {
      constructor(CC) {
        this.units = CC, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
      }
      get ready() {
        return this.bufferReady && (!this.twin || this.twinReady)
      }
      destroy() {
        var CC;
        this.buffer.destroy(), null === (CC = this.twin) || void 0 === CC || CC.destroy()
      }
    }
    class SK {
      constructor(CC, DC) {
        this.arena = CC, this.Ey = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.Ey = new fA(DC);
        const lC = new jK(DC);
        lC.buffer = this.createBuffer(lC, !1), this.backings.push(lC), this.refresh()
      }
      get mc() {
        return this.Ey.mc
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
        let CC = 0;
        for (const DC of this.backings) CC += DC.units * (this.arena.unitBytes + (DC.twin ? this.arena.twinUnitBytes : 0));
        return CC
      }
      holds(CC) {
        return CC.start + CC.length <= this.usable
      }
      lost(CC) {
        return this.dropped || CC.start + CC.length > this.mc
      }
      write(CC, DC) {
        const {
          device: lC,
          unitBytes: oC
        } = this.arena;
        for (const aC of this.backings) {
          const PC = (aC.units - CC.start) * oC;
          PC > 0 && lC.queue.writeBuffer(aC.buffer, CC.start * oC, DC, 0, Math.min(DC.byteLength, PC))
        }
      }
      writeLight(CC, DC) {
        const {
          device: lC,
          twinUnitBytes: oC,
          verticesPerUnit: aC
        } = this.arena, {
          light: PC,
          count: AC
        } = this.arena.twinLight(DC, Math.min(DC.length, CC.length * aC));
        for (const KC of this.backings) {
          KC.twin || (KC.twin = this.createBuffer(KC, !0));
          const DC = (KC.units - CC.start) * aC;
          DC > 0 && lC.queue.writeBuffer(KC.twin, CC.start * oC, PC, 0, Math.min(AC, DC))
        }
      }
      grow(CC) {
        this.arena.assertNotDrawing();
        const {
          device: DC,
          unitBytes: lC,
          label: oC
        } = this.arena, aC = this.backings[this.backings.length - 1], PC = new jK(CC), AC = DC.createCommandEncoder({
          label: `${oC}-grow`
        });
        PC.buffer = this.createBuffer(PC, !1), AC.copyBufferToBuffer(aC.buffer, 0, PC.buffer, 0, aC.units * lC), aC.twin && (PC.twin = this.createBuffer(PC, !0), AC.copyBufferToBuffer(aC.twin, 0, PC.twin, 0, aC.units * this.arena.twinUnitBytes)), DC.queue.submit([AC.finish()]), this.backings.push(PC), this.Ey.grow(CC)
      }
      retire() {
        this.dropped = !0, this.refresh()
      }
      drop() {
        if (!this.dropped) {
          this.dropped = !0;
          for (const CC of this.backings) CC.destroy();
          this.refresh(), this.arena.remove(this)
        }
      }
      createBuffer(CC, DC) {
        const {
          device: lC,
          unitBytes: oC,
          twinUnitBytes: aC,
          usage: PC,
          label: AC
        } = this.arena;
        lC.pushErrorScope("out-of-memory");
        const KC = lC.createBuffer({
          label: DC ? `${AC}-light` : AC,
          size: CC.units * (DC ? aC : oC),
          usage: (DC ? this.arena.twinUsage : PC) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
        });
        return this.arena.awaitingVerdict++, lC.popErrorScope().then((lC => {
          this.arena.awaitingVerdict--, this.settle(CC, DC, !lC, !0)
        }), (lC => {
          this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${AC} buffer, taken as failed: ${String(lC)}`), this.settle(CC, DC, !1, !1)
        })), KC
      }
      settle(CC, DC, lC, oC) {
        const aC = this.backings.indexOf(CC);
        if (!(this.dropped || aC < 0)) {
          if (!lC) {
            if (oC && this.arena.ranOutOfMemory(CC.units, CC.units * (DC ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === aC) return void this.drop();
            for (const CC of this.backings.splice(aC)) CC.destroy();
            return this.Ey.truncate(this.backings[aC - 1].units), this.growable = !1, void this.promote()
          }
          DC ? CC.twinReady = !0 : (CC.bufferReady = !0, this.arena.allocatedBuffer(CC.units)), this.promote()
        }
      }
      promote() {
        const {
          backings: CC
        } = this;
        let DC = 0;
        for (; DC + 1 < CC.length && CC[DC].ready && CC[DC + 1].ready;) DC++;
        for (const lC of CC.splice(0, DC)) lC.destroy();
        this.refresh()
      }
      refresh() {
        const CC = this.backings[0];
        this.buffer = CC.buffer, this.twin = CC.twinReady ? CC.twin : null, this.usable = !this.dropped && CC.bufferReady ? CC.units : 0
      }
    }
    class BK {
      constructor(CC, DC, lC, oC) {
        let {
          verticesPerUnit: aC = 1,
          twinUsage: PC = GPUBufferUsage.VERTEX
        } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.device = CC, this.unitBytes = DC, this.usage = lC, this.label = oC, this.pages = [], this.Rc = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, TD.d)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), DC % 4 !== 0) throw new Error(`${oC}: ${DC}-byte units cannot keep every range four-byte aligned`);
        this.verticesPerUnit = aC, this.twinUsage = PC, this.twinValueBytes = aC > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * aC
      }
      twinLight(CC, DC) {
        if (4 === this.twinValueBytes) return this.widened.length < DC && (this.widened = new Float32Array(Math.max(DC, 2 * this.widened.length))), this.widened.set(CC.subarray(0, DC)), {
          light: this.widened,
          count: DC
        };
        const lC = DC % this.verticesPerUnit;
        if (0 === lC) return {
          light: CC,
          count: DC
        };
        const oC = DC - lC + this.verticesPerUnit;
        return this.padded.length < oC && (this.padded = new Uint16Array(Math.max(oC, 2 * this.padded.length))), this.padded.set(CC.subarray(0, DC)), this.padded.fill(0, DC, oC), {
          light: this.padded,
          count: oC
        }
      }
      allocate(CC) {
        if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), CC > this.limit) return null;
        this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
        for (const aC of this.pages) {
          const DC = aC.Ey.allocate(CC);
          if (DC >= 0) return {
            page: aC,
            start: DC,
            length: CC
          }
        }
        const DC = this.pages[this.pages.length - 1];
        if (null !== DC && void 0 !== DC && DC.canGrow) {
          const lC = Math.min(this.ceiling, Math.max(2 * DC.mc, DC.mc + CC));
          if (lC - DC.mc >= CC) return DC.grow(lC), {
            page: DC,
            start: DC.Ey.allocate(CC),
            length: CC
          }
        }
        DC && DC !== this.pages[0] && 0 === DC.Ey.used && DC.drop();
        const lC = Math.floor(1048576 / this.unitBytes),
          oC = new SK(this, Math.max(CC, Math.min(this.ceiling, lC)));
        return this.pages.push(oC), {
          page: oC,
          start: oC.Ey.allocate(CC),
          length: CC
        }
      }
      free(CC) {
        this.assertNotDrawing();
        const {
          page: DC
        } = CC;
        DC.Ey.free(CC.start, CC.length), 0 === DC.Ey.used && DC !== this.pages[0] && DC !== this.pages[this.pages.length - 1] && DC.drop()
      }
      retire() {
        for (const CC of this.pages) CC.retire()
      }
      remove(CC) {
        const DC = this.pages.indexOf(CC);
        DC >= 0 && this.pages.splice(DC, 1)
      }
      ranOutOfMemory(CC, DC) {
        this.warnOnce("outOfMemory", `out of GPU memory for a ${DC}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, CC), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, CC) / 2));
        const lC = performance.now();
        lC >= this.shortageUntil && (this.forgetFailedAt = lC + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = lC + 1e3)
      }
      allocatedBuffer(CC) {
        CC >= this.failed && (this.failed = 1 / 0);
        const DC = Math.min(2 * CC, Math.floor((CC + this.failed) / 2));
        this.ceiling = Math.min(this.limit, Math.max(this.ceiling, DC))
      }
      stats() {
        let CC = 0,
          DC = 0,
          lC = 0,
          oC = 0;
        for (const aC of this.pages) CC += aC.mc, DC += aC.Ey.used, lC += aC.hasTwin ? aC.mc * this.twinUnitBytes : 0, oC += aC.allocatedBytes;
        return {
          pages: this.pages.length,
          capacityBytes: CC * this.unitBytes,
          usedBytes: DC * this.unitBytes,
          twinBytes: lC,
          allocatedBytes: oC
        }
      }
      assertNotDrawing() {}
      pageLimit() {
        const {
          maxBufferSize: CC,
          maxStorageBufferBindingSize: DC
        } = this.device.limits;
        let lC = Math.floor(Math.min(67108864, CC) / this.unitBytes);
        return this.usage & GPUBufferUsage.STORAGE && (lC = Math.min(lC, Math.floor(DC / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (lC = Math.min(lC, Math.floor(DC / this.twinUnitBytes))), lC
      }
    }
    const sK = 16383;

    function ZK(CC, DC, lC, oC, aC) {
      let PC = 0;
      for (let AC = lC; AC < oC; AC += sK) CC.drawIndexed(6 * Math.min(sK, oC - AC), 1, 0, DC + 4 * AC, aC), PC++;
      return PC
    }
    class UK {
      constructor(CC, DC) {
        this.recordsGroup = DC, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
        const lC = GD.f.strideWithoutAtlas;
        this.vertexArena = new BK(CC, lC, GPUBufferUsage.VERTEX, `terrain-vertices-${lC}`), this.quadArena = new BK(CC, xK.c, GPUBufferUsage.STORAGE, "terrain-quads", {
          verticesPerUnit: 4,
          twinUsage: GPUBufferUsage.STORAGE
        });
        const oC = (0, gD.h)(new Uint16Array(98298), sK);
        this.quadPattern = CC.createBuffer({
          label: "terrain-quad-pattern",
          size: oC.byteLength,
          usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
        }), CC.queue.writeBuffer(this.quadPattern, 0, oC)
      }
      retire() {
        this.vertexArena.retire(), this.quadArena.retire()
      }
      set(CC, DC) {
        const lC = DC.packedVertices,
          oC = lC ? this.quadArena.allocate(CC.faceCount) : this.vertexArena.allocate(CC.vertexCount);
        if (!oC) return !1;
        CC.vertices = oC;
        const aC = lC ? new Uint8Array(lC.buffer, lC.byteOffset, lC.byteLength) : new Uint8Array(DC.vertices);
        return oC.page.write(oC, aC), !0
      }
      setLight(CC, DC) {
        const {
          vertices: lC
        } = CC;
        lC && 0 !== DC.length && lC.page.live && (DC.length < CC.vertexCount ? lC.page.arena.warnOnce("shortLight", `a part's ${DC.length} light values are fewer than its ${CC.vertexCount} vertices, so its light is left as it was`) : (lC.page.writeLight(lC, DC), CC.lit = !0))
      }
      lightFullSky(CC, DC) {
        this.fullSky.length < DC && (this.fullSky = new Uint16Array(Math.max(DC, 4096)).fill(uK.f));
        for (const lC of CC) {
          const CC = lC.vertices;
          CC.page.live && (CC.page.writeLight(CC, this.fullSky), lC.lit = !0)
        }
      }
      backed(CC) {
        const {
          vertices: DC
        } = CC;
        return !!DC && DC.page.holds(DC)
      }
      lost(CC) {
        const {
          vertices: DC
        } = CC;
        return !!DC && DC.page.lost(DC)
      }
      release(CC) {
        CC.vertices && CC.vertices.page.arena.free(CC.vertices), CC.vertices = null, CC.lit = !1
      }
      setDrawing(CC) {
        this.forgetBound()
      }
      draw(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : DC.faceCount;
        const PC = DC.vertices,
          AC = PC.page,
          KC = lC ? AC.twin : null;
        if (!AC.holds(PC) || lC && !KC) return 0;
        const {
          verticesPerUnit: LC
        } = AC.arena;
        let vC = PC.start * LC;
        this.boundPattern || (CC.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
        const bC = oC + aC;
        if (LC > 1) return AC.buffer === this.boundRecords && KC === this.boundRecordsLight || (CC.setBindGroup(1, this.recordsGroup(AC.buffer, KC)), this.boundRecords = AC.buffer, this.boundRecordsLight = KC), ZK(CC, vC, oC, bC, DC.slot);
        AC.buffer !== this.boundVertices && (CC.setVertexBuffer(0, AC.buffer), this.boundVertices = AC.buffer), KC && KC !== this.boundLight && (CC.setVertexBuffer(1, KC), this.boundLight = KC);
        const cC = DC.faceCount;
        return bC <= cC ? ZK(CC, vC, oC, bC, DC.slot) : ZK(CC, vC, oC, cC, DC.slot) + ZK(CC, vC, Math.max(oC, cC) - cC, bC - cC, DC.slot)
      }
      get buffersAwaitingVerdict() {
        let CC = 0;
        for (const DC of this.arenas()) CC += DC.awaitingVerdict;
        return CC
      }* arenas() {
        yield this.vertexArena, yield this.quadArena
      }
      forgetBound() {
        this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
      }
    }
    class TK {
      constructor(CC, DC, lC, oC) {
        this.device = CC, this.splitBefore = DC, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = CC.createBuffer({
          label: "scene-depth-unproject",
          size: 8,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        const aC = CC.createShaderModule({
          label: "scene-depth-copy",
          code: (PC = lC._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${PC?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
        });
        var PC;
        CC.createRenderPipelineAsync({
          label: "scene-depth-copy",
          layout: "auto",
          vertex: {
            module: aC,
            entryPoint: "copyVertex"
          },
          fragment: {
            module: aC,
            entryPoint: "copyFragment",
            targets: [{
              format: "r32float"
            }]
          }
        }).then((CC => {
          this.pipeline = CC, this.building = !1
        }), (CC => {
          this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", CC)
        })), lC._executeWithTransmission = () => this.execute(lC, oC)
      }
      get compiling() {
        return this.building
      }
      setWanted(CC) {
        this.wanted = CC
      }
      setPlanes(CC, DC) {
        CC === this.near && DC === this.far || (this.near = CC, this.far = DC, this.unproject[0] = CC / (DC - CC), this.unproject[1] = DC * CC / (DC - CC), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
      }
      get view() {
        var CC, DC;
        return null !== (CC = null === (DC = this.copy) || void 0 === DC ? void 0 : DC.view) && void 0 !== CC ? CC : null
      }
      execute(CC, DC) {
        var lC;
        null === (lC = this.retired) || void 0 === lC || lC.destroy(), this.retired = null;
        const oC = nD(DC),
          aC = CC._transparentBindings,
          PC = this.wanted && this.pipeline ? this.splitIndex(aC) : -1,
          AC = CC._colorAttachment,
          KC = AC.resolveTarget;
        PC >= 0 && (AC.resolveTarget = void 0, aK(CC, !0));
        let LC = oC.beginRenderPass(CC._renderPassDescriptor);
        LC.setBindGroup(0, CC._sceneBG);
        let vC = this.drawList(LC, DC, CC._opaqueBindings, 0, CC._opaqueBindings.length);
        if (vC += this.drawList(LC, DC, CC._directBindings, 0, CC._directBindings.length), vC += this.drawList(LC, DC, aC, 0, PC >= 0 ? PC : aC.length), LC.end(), PC < 0) return vC;
        aK(CC);
        const bC = CC._renderPassDescriptor.depthStencilAttachment,
          {
            depthLoadOp: cC,
            stencilLoadOp: hC
          } = bC,
          kC = AC.loadOp;
        AC.resolveTarget = KC;
        try {
          this.copyDepth(oC, CC), AC.loadOp = "load", bC.depthLoadOp = "load", hC && (bC.stencilLoadOp = "load"), LC = oC.beginRenderPass(CC._renderPassDescriptor), LC.setBindGroup(0, CC._sceneBG), vC += this.drawList(LC, DC, aC, PC, aC.length), LC.end()
        } finally {
          AC.loadOp = kC, bC.depthLoadOp = cC, bC.stencilLoadOp = hC
        }
        return vC
      }
      splitIndex(CC) {
        for (let DC = 0; DC < CC.length; DC++)
          if (CC[DC].renderable === this.splitBefore) return DC;
        return -1
      }
      drawList(CC, DC, lC, oC, aC) {
        let PC = null,
          AC = 0;
        for (let KC = oC; KC < aC; KC++) {
          const oC = lC[KC],
            aC = oC.renderable.mesh;
          aC && !1 === aC.visible || (oC.pipeline !== PC && (CC.setPipeline(oC.pipeline), PC = oC.pipeline), AC += oC.draw(CC, DC))
        }
        return AC
      }
      copyDepth(CC, DC) {
        var lC, oC;
        const aC = (null !== (lC = DC._config.depth) && void 0 !== lC ? lC : DC._config.rt)._depthTexture,
          PC = (null === (oC = this.copy) || void 0 === oC ? void 0 : oC.source) === aC ? this.copy : this.remakeCopy(aC),
          AC = CC.beginRenderPass(PC.pass);
        AC.setPipeline(this.pipeline), AC.setBindGroup(0, PC.bindGroup), AC.draw(3), AC.end()
      }
      remakeCopy(CC) {
        var DC, lC;
        this.retired = null !== (DC = null === (lC = this.copy) || void 0 === lC ? void 0 : lC.texture) && void 0 !== DC ? DC : null;
        const oC = this.device.createTexture({
            label: "scene-depth",
            size: [CC.width, CC.height],
            format: "r32float",
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          aC = oC.createView(),
          PC = this.device.createBindGroup({
            label: "scene-depth-copy",
            layout: this.pipeline.getBindGroupLayout(0),
            entries: [{
              binding: 0,
              resource: CC.createView({
                aspect: "depth-only"
              })
            }, {
              binding: 1,
              resource: {
                buffer: this.unprojectBuffer
              }
            }]
          }),
          AC = {
            label: "scene-depth-copy",
            colorAttachments: [{
              view: aC,
              loadOp: "clear",
              storeOp: "store",
              clearValue: [0, 0, 0, 0]
            }]
          };
        return this.copy = {
          source: CC,
          texture: oC,
          view: aC,
          bindGroup: PC,
          pass: AC
        }, this.copy
      }
    }
    const dK = "rgba8unorm";

    function MK(CC) {
      return CC ? 15 : 1
    }
    class IK {
      constructor(CC, DC, lC, oC) {
        this.device = CC, this.terrain = oC, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = DC._targetSignature._sampleCount > 1, this.cameraBuffer = CC.createBuffer({
          label: "sun-shadow-mask-camera",
          size: 64,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.layout = CC.createBindGroupLayout({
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
        const aC = CC.createBindGroupLayout({
          label: "sun-shadow-mask-empty",
          entries: []
        });
        this.empty = CC.createBindGroup({
          label: "sun-shadow-mask-empty",
          layout: aC,
          entries: []
        });
        const PC = CC.createShaderModule({
          label: "sun-shadow-mask",
          code: (AC = this.edge, `${(0,zD.v)()}${Lo({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${AC?zl:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${MK(AC)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${AC?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
        });
        var AC;
        CC.createRenderPipelineAsync({
          label: "sun-shadow-mask",
          layout: CC.createPipelineLayout({
            bindGroupLayouts: [this.layout, aC, aC, mP(CC, {
              depth: !1,
              sunShadow: !0
            })]
          }),
          vertex: {
            module: PC,
            entryPoint: "maskVertex"
          },
          fragment: {
            module: PC,
            entryPoint: "maskFragment",
            targets: [{
              format: this.maskFormat
            }]
          }
        }).then((CC => {
          this.pipeline = CC, this.building = !1
        }), (CC => {
          this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", CC)
        }));
        const KC = DC._executeWithTransmission;
        DC._executeWithTransmission = CC => this.execute(DC, lC, (() => KC ? KC(CC) : function(CC, DC) {
          const lC = nD(DC).beginRenderPass(CC._renderPassDescriptor);
          lC.setBindGroup(0, CC._sceneBG);
          let oC = eK(lC, DC, CC._opaqueBindings);
          return oC += eK(lC, DC, CC._directBindings), oC += eK(lC, DC, CC._transparentBindings), lC.end(), oC
        }(DC, lC)))
      }
      get compiling() {
        return this.building
      }
      get view() {
        var CC, DC;
        return null !== (CC = null === (DC = this.targets) || void 0 === DC ? void 0 : DC.maskView) && void 0 !== CC ? CC : null
      }
      get maskFormat() {
        return this.edge ? "rg32float" : "r8unorm"
      }
      prepare(CC) {
        ! function(CC, DC) {
          const lC = CC.worldMatrix,
            oC = CC.projectionMatrix,
            aC = 1 / oC[0],
            PC = 1 / oC[5],
            AC = CC.far * CC.near / (CC.far - CC.near);
          DC[0] = CC.eye[0], DC[1] = CC.eye[1], DC[2] = CC.eye[2], DC[3] = 2 ** -23 / AC, DC[4] = lC[0] * aC, DC[5] = lC[1] * aC, DC[6] = lC[2] * aC, DC[7] = AC, DC[8] = lC[4] * PC, DC[9] = lC[5] * PC, DC[10] = lC[6] * PC, DC[11] = CC.near / (CC.far - CC.near), DC[12] = lC[8], DC[13] = lC[9], DC[14] = lC[10], DC[15] = 0
        }(CC, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
      }
      execute(CC, DC, lC) {
        if (this.retire(), !this.terrain.readsMask) return lC();
        const oC = this.targetsFor(CC),
          aC = nD(DC),
          PC = CC._renderPassDescriptor.depthStencilAttachment;
        this.edge || (oC.prepass.depthStencilAttachment.view = PC.view);
        const AC = this.terrain.drawPrepass(aC, oC.prepass, CC._sceneBG);
        if (0 === AC) return lC();
        if (this.trace(aC, oC), this.edge) return AC + 1 + lC();
        const {
          depthLoadOp: KC,
          stencilLoadOp: LC
        } = PC;
        PC.depthLoadOp = "load", LC && (PC.stencilLoadOp = "load");
        try {
          return AC + 1 + lC()
        } finally {
          PC.depthLoadOp = KC, PC.stencilLoadOp = LC
        }
      }
      trace(CC, DC) {
        const lC = this.terrain.sunShadowGroup(),
          oC = CC.beginRenderPass(DC.trace);
        this.pipeline && lC && (oC.setPipeline(this.pipeline), oC.setBindGroup(0, DC.bindGroup), oC.setBindGroup(1, this.empty), oC.setBindGroup(2, this.empty), oC.setBindGroup(3, lC), oC.draw(3)), oC.end()
      }
      retire() {
        const CC = this.retired;
        var DC;
        CC && (CC.mask.destroy(), CC.normals.destroy(), null === (DC = CC.depth) || void 0 === DC || DC.destroy(), this.retired = null)
      }
      targetsFor(CC) {
        var DC, lC;
        const oC = (null !== (DC = CC._config.depth) && void 0 !== DC ? DC : CC._config.rt)._depthTexture;
        return (null === (lC = this.targets) || void 0 === lC ? void 0 : lC.source) === oC ? this.targets : this.remake(CC, oC)
      }
      remake(CC, DC) {
        var lC;
        this.retired = this.targets;
        const oC = [DC.width, DC.height],
          aC = this.device.createTexture({
            label: "sun-shadow-mask",
            size: oC,
            format: this.maskFormat,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          PC = this.device.createTexture({
            label: "sun-shadow-prepass-normals",
            size: oC,
            format: dK,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          AC = null !== (lC = CC._targetSignature._depthStencilFormat) && void 0 !== lC ? lC : DC.format,
          KC = this.edge ? this.device.createTexture({
            label: "sun-shadow-prepass-depth",
            size: oC,
            format: AC,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }) : null,
          LC = CC._renderPassDescriptor.depthStencilAttachment,
          vC = AC.includes("stencil"),
          bC = {
            label: "sun-shadow-prepass",
            colorAttachments: [{
              view: PC.createView(),
              loadOp: "clear",
              storeOp: "store",
              clearValue: [.5, 1, .5, 0]
            }],
            depthStencilAttachment: {
              view: KC ? KC.createView() : LC.view,
              depthClearValue: LC.depthClearValue,
              depthLoadOp: "clear",
              depthStoreOp: "store",
              ...vC ? {
                stencilClearValue: LC.stencilClearValue,
                stencilLoadOp: "clear",
                stencilStoreOp: "store"
              } : {}
            }
          },
          cC = this.device.createBindGroup({
            label: "sun-shadow-mask",
            layout: this.layout,
            entries: [{
              binding: 0,
              resource: (null !== KC && void 0 !== KC ? KC : DC).createView({
                aspect: "depth-only"
              })
            }, {
              binding: 1,
              resource: {
                buffer: this.cameraBuffer
              }
            }, {
              binding: 2,
              resource: PC.createView()
            }]
          }),
          hC = {
            label: "sun-shadow-mask",
            colorAttachments: [{
              view: aC.createView(),
              loadOp: "clear",
              storeOp: "store",
              clearValue: [MK(this.edge), 0, 0, 0]
            }]
          };
        return this.targets = {
          source: DC,
          mask: aC,
          maskView: aC.createView(),
          normals: PC,
          depth: KC,
          bindGroup: cC,
          prepass: bC,
          trace: hC
        }, this.targets
      }
    }

    function eK(CC, DC, lC) {
      let oC = null,
        aC = 0;
      for (const PC of lC) {
        const lC = PC.renderable.mesh;
        lC && !1 === lC.visible || (PC.pipeline !== oC && (CC.setPipeline(PC.pipeline), oC = PC.pipeline), aC += PC.draw(CC, DC))
      }
      return aC
    }
    const qK = 6e4,
      tK = {
        status: "ok"
      },
      FK = {
        status: "skipped"
      };
    async function JK(CC, DC) {
      const {
        isCancelled: lC
      } = CC;
      if (lC()) return {
        status: "NC"
      };
      const {
        target: oC
      } = DC;
      if (!oC) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
        status: "skipped"
      };
      const aC = [],
        PC = Promise.all(Array.from(new Set(CC.materials), (async lC => {
          aC.push(await async function(CC, DC, lC, oC) {
            const aC = {
              lighting: CC.lighting,
              dirLightCount: Math.min(CC.dirLightCount, 4),
              yQ: CC.runtime
            };
            try {
              const PC = DC.material(oC);
              return PC && Mo(DC.programKey(PC, !1, aC)) ? (await PC.ready, CC.isCancelled() ? tK : PC.bindGroupLayout ? await async function(CC, DC, lC, oC) {
                const {
                  device: aC
                } = CC;
                let PC, AC;
                aC.pushErrorScope("validation");
                try {
                  PC = CC.pipelineBuild(DC, lC, oC)
                } finally {
                  AC = aC.popErrorScope().catch((() => null))
                }
                const [KC, LC] = await Promise.all([AC, PC.built.then((() => null), (CC => null !== CC && void 0 !== CC ? CC : new Error("pipeline failed")))]);
                if (!KC && !LC) return tK;
                const vC = await OK(PC.module),
                  bC = vC.length > 0 ? vC.map((CC => `${PC.name} ${CC.lineNum}:${CC.linePos}: ${CC.message}`)).join("\n") : `${PC.name}: ${VK(null!==LC&&void 0!==LC?LC:KC)}`;
                return {
                  status: "failed",
                  material: DC.model.name,
                  message: bC
                }
              }(DC, PC, DC.programKey(PC, "none" !== PC.texture, aC), lC): (console.warn(`Shader pack: skipped the compile check for "${oC.name}", whose textures failed to load`), FK)) : tK
            } catch (PC) {
              return {
                status: "failed",
                material: oC.name,
                message: VK(PC)
              }
            }
          }(CC, DC, oC, lC))
        }))),
        AC = function(CC, DC) {
          let lC, oC, aC = !1;
          const PC = new Promise((PC => {
            var AC;
            lC = setTimeout((() => {
              PC("timeout")
            }), null !== (AC = DC.timeoutMs) && void 0 !== AC ? AC : qK), oC = setInterval((() => {
              DC.isCancelled() && PC("NC")
            }), 50), CC.lost.then((() => {
              aC = !0, PC("lost")
            }))
          }));
          return {
            signal: PC,
            lost: () => aC,
            dispose: () => {
              clearTimeout(lC), clearInterval(oC)
            }
          }
        }(DC.device, CC);
      let KC;
      try {
        KC = await Promise.race([PC.then((() => "done")), AC.signal])
      } finally {
        AC.dispose()
      }
      if ("NC" === KC || lC()) return {
        status: "NC"
      };
      const LC = aC.find((CC => "failed" === CC.status));
      return LC && "lost" !== KC && !AC.lost() && await new Promise((CC => {
        setTimeout(CC, 0)
      })), "lost" === KC || AC.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
        status: "skipped"
      }) : LC ? {
        status: "failed",
        failure: {
          material: LC.material,
          message: LC.message
        }
      } : "timeout" === KC ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(vC=CC.timeoutMs)&&void 0!==vC?vC:qK)/1e3} s`), {
        status: "skipped"
      }) : aC.some((CC => "skipped" === CC.status)) ? {
        status: "skipped"
      } : {
        status: "ok"
      };
      var vC
    }
    async function OK(CC) {
      if (!CC) return [];
      try {
        return (await CC.getCompilationInfo()).messages.filter((CC => "error" === CC.type))
      } catch {
        return []
      }
    }

    function VK(CC) {
      var DC;
      return null !== (DC = null === CC || void 0 === CC ? void 0 : CC.message) && void 0 !== DC ? DC : String(CC)
    }

    function HK(CC, DC, lC, oC, aC) {
      Mo(DC) ? OK(oC).then((DC => {
        const [oC] = DC;
        bD(CC, "terrain", lC, aC, oC ? `${oC.lineNum}:${oC.linePos} error: ${oC.message}` : null)
      })) : bD(CC, "terrain", lC, aC)
    }
    var WK = lC(39537),
      mK = lC(39547),
      fK = lC(39560),
      GK = lC(4133);

    function gK(CC, DC, lC, oC, aC) {
      const PC = Math.hypot(lC[0], lC[1], lC[2]);
      if (!(PC > 0)) return;
      const AC = [lC[0] / PC, lC[1] / PC, lC[2] / PC],
        KC = [Math.floor(DC[0]), Math.floor(DC[1]), Math.floor(DC[2])],
        LC = [0, 0, 0],
        vC = [1 / 0, 1 / 0, 1 / 0],
        bC = [1 / 0, 1 / 0, 1 / 0];
      for (let kC = 0; kC < 3; kC++) AC[kC] > 0 ? (LC[kC] = 1, vC[kC] = (KC[kC] + 1 - DC[kC]) / AC[kC], bC[kC] = 1 / AC[kC]) : AC[kC] < 0 && (LC[kC] = -1, vC[kC] = (KC[kC] - DC[kC]) / AC[kC], bC[kC] = -1 / AC[kC]);
      const {
        kc: cC
      } = CC;
      let hC = CC.zN(KC[0], KC[1], KC[2]);
      for (;;) {
        const DC = vC[0] < vC[1] ? vC[0] < vC[2] ? 0 : 2 : vC[1] < vC[2] ? 1 : 2;
        if (vC[DC] > oC) return;
        const lC = LC[DC] > 0 ? KC[DC] + 1 : KC[DC];
        KC[DC] += LC[DC], vC[DC] += bC[DC];
        const PC = CC.zN(KC[0], KC[1], KC[2]),
          AC = PC !== hC && !(CC.opaque[hC] && CC.opaque[PC]);
        if (AC) {
          const oC = [KC[0], KC[1], KC[2]];
          oC[DC] = lC;
          const PC = Math.floor(oC[0] / cC),
            AC = Math.floor(oC[1] / cC),
            LC = Math.floor(oC[2] / cC);
          !CC.isDrawn(PC, AC, LC) && CC.hasParts(PC, AC, LC) && aC.add(`${PC},${AC},${LC}`)
        }
        if (AC && CC.occluders[PC]) return;
        hC = PC
      }
    }

    function zK(CC, DC) {
      return CC.group - DC.group || CC.nearest - DC.nearest
    }
    class YK {
      constructor(CC, DC) {
        this.device = CC, this.aE = DC, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
      }
      createBuffer() {
        return this.device.createBuffer({
          label: "terrain-chunk-slots",
          size: this.data.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        })
      }
      allocate() {
        var CC;
        const DC = null !== (CC = this.free.pop()) && void 0 !== CC ? CC : this.next++;
        if (8 * DC >= this.data.length) {
          const CC = new Float32Array(2 * this.data.length);
          CC.set(this.data), this.data = CC, this.words = new Uint32Array(CC.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.aE()
        }
        return DC
      }
      release(CC) {
        this.free.push(CC)
      }
      set(CC, DC, lC, oC, aC) {
        const PC = 8 * CC + Wo;
        this.data[PC] = DC, this.data[PC + 1] = lC, this.data[PC + 2] = oC, this.setVisibility(CC, aC)
      }
      setVisibility(CC, DC) {
        this.data[8 * CC + mo] = DC, this.markDirty(CC, CC)
      }
      setFaces(CC, DC, lC) {
        const oC = 8 * CC;
        this.words[oC + fo] = DC, this.words[oC + Go] = lC, this.markDirty(CC, CC)
      }
      markDirty(CC, DC) {
        this.dirtyMin = Math.min(this.dirtyMin, CC), this.dirtyMax = Math.max(this.dirtyMax, DC)
      }
      flush() {
        if (this.dirtyMax < this.dirtyMin) return;
        this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
      }
    }
    const NK = Ho,
      pK = !0;
    const CL = {
        arrayStride: 4,
        stepMode: "vertex",
        attributes: [{
          shaderLocation: NK.packedLight,
          offset: 0,
          format: "float32"
        }]
      },
      DL = {
        srcFactor: "src-alpha",
        dstFactor: "one-minus-src-alpha",
        operation: "add"
      };
    class lL {
      constructor(CC) {
        this.device = CC, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.chunks = new Map, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(eo), this.dirLightUniforms = this.frameUniforms.subarray(Io.dirLights, Io.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, TD.d)(), this.faceGroups = !0, this.visibilityGraph = pK, this.visCull = pK, this.visCheck = !1, this.visCullMinDistance = fK.d, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new AL, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.yQ = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new UK(CC, ((CC, DC) => this.recordsGroup(CC, DC))), this.slots = new YK(CC, (() => {
          this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
        })), this.sceneLayout = wD(CC), this.frameLayout = CC.createBindGroupLayout({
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
        }), this.frameBuffer = CC.createBuffer({
          label: "terrain-frame",
          size: this.frameUniforms.byteLength,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = CC.createSampler({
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
          bind: (CC, DC) => this.createBinding(this.opaqueRenderable, DC, !1)
        }, this.transparentRenderable = {
          order: 200,
          isTransparent: !0,
          _worldCenter: [0, 0, 0],
          bind: (CC, DC) => this.createBinding(this.transparentRenderable, DC, !0)
        }
      }
      retire() {
        this.geometry.retire()
      }
      installSceneDepth(CC, DC) {
        this.sceneDepth = new TK(this.device, this.transparentRenderable, CC, DC)
      }
      createFrameBindGroup() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
              buffer: null !== CC && void 0 !== CC ? CC : this.slots.buffer
            }
          }, {
            binding: 3,
            resource: {
              buffer: null !== DC && void 0 !== DC ? DC : this.slots.buffer
            }
          }]
        })
      }
      recordsGroup(CC, DC) {
        const lC = null !== DC && void 0 !== DC ? DC : CC;
        let oC = this.recordsGroups.get(lC);
        return oC || (oC = this.createFrameBindGroup(CC, DC), this.recordsGroups.set(lC, oC)), oC
      }
      setChunkMesh(CC, DC, lC) {
        var oC;
        let aC = this.chunks.get(CC);
        aC ? this.geometry.release(aC) : (aC = {
          mesh: CC,
          slot: this.slots.allocate(),
          origin: [lC[0], lC[1], lC[2]],
          material: null,
          vertices: null,
          lit: !1,
          faceCount: 0,
          vertexCount: 0,
          packed: !1,
          lostRemeshes: 0,
          lostRetryAt: 0,
          visibility: CC.visibility,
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
        }, this.chunks.set(CC, aC), this.writeSlot(aC)), aC.material = CC.material ? this.materialFor(CC.material) : null, aC.packed = !!DC.packedVertices, aC.vertexCount = (0, xK.g)(DC), aC.faceCount = aC.vertexCount / 4;
        const PC = null !== (oC = DC.faceGroups) && void 0 !== oC ? oC : null;
        if (aC.faceGroups = PC, PC) {
          const CC = WK.k;
          aC.planePX = PC[CC], aC.planeNX = PC[CC + 1], aC.planePY = PC[CC + 2], aC.planeNY = PC[CC + 3], aC.planePZ = PC[CC + 4], aC.planeNZ = PC[CC + 5]
        }
        this.drawWhole(aC), 0 !== aC.faceCount && (this.geometry.set(aC, DC) ? (aC.packed && this.slots.setFaces(aC.slot, aC.vertices.start + aC.faceCount, aC.faceCount), DC.RQ && this.setChunkMeshLight(CC, DC.RQ)) : this.warnOnce("tooBig", `Lite terrain: a chunk of ${aC.vertexCount} vertices is more than a buffer may hold, and is left out.`))
      }
      setChunkMeshLight(CC, DC) {
        const lC = this.chunks.get(CC);
        lC && this.geometry.setLight(lC, DC)
      }
      drawStats() {
        let CC = this.transparent.length;
        for (const DC of this.opaqueBatches) CC += DC.meshes.length;
        return {
          drawn: CC,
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
      removeChunkMesh(CC) {
        const DC = this.chunks.get(CC);
        DC && (this.geometry.release(DC), this.slots.release(DC.slot), this.chunks.delete(CC))
      }
      remeshLost(CC, DC) {
        this.geometry.release(DC), DC.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** DC.lostRemeshes++);
        const lC = CC.Zc,
          [oC, aC, PC] = lC.ZaC(DC.origin[0], DC.origin[1], DC.origin[2]),
          AC = lC.wr.ur(oC, aC, PC);
        AC && (AC.Er = !0, AC.Sr = !0, lC.nr(AC, !1))
      }
      chooseFaceRanges(CC, DC, lC) {
        const oC = this.faceRanges;
        CC.faceMask = lC, CC.rangeCount = (0, mK.m)(DC, lC, oC), CC.first0 = oC[0], CC.count0 = oC[1], CC.first1 = oC[2], CC.count1 = oC[3]
      }
      drawWhole(CC) {
        CC.faceMask = -1, CC.faceEpoch = -1, CC.rangeCount = 1, CC.first0 = 0, CC.count0 = CC.faceCount
      }
      writeSlot(CC) {
        const [DC, lC, oC] = this.originOffset;
        this.slots.set(CC.slot, CC.origin[0] - DC, CC.origin[1] - lC, CC.origin[2] - oC, CC.visibility)
      }
      materialFor(CC) {
        const DC = this.materials.get(CC);
        if (DC) return DC;
        const lC = wK(CC);
        if (!lC) return this.warnOnce(`material:${CC.name}`, `Lite terrain cannot draw material "${CC.name}"; its chunks are skipped.`), null;
        const {
          model: oC,
          atlas: aC,
          texture: PC,
          animated: AC,
          uniformData: KC
        } = lC, LC = {
          id: this.materials.size,
          model: oC,
          texture: PC,
          animated: AC,
          uniformData: KC,
          uniformBuffer: this.device.createBuffer({
            label: `terrain-material-${CC.name}`,
            size: KC.byteLength,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          }),
          liquid: lC.liquid,
          customRenderMat: lC.customRenderMat,
          atlasCount: 0,
          QCC: 0,
          atlasLayers: 0,
          bindGroup: null,
          bindGroupLayout: null,
          ready: Promise.resolve(),
          pipelineIds: [null, null, null, null]
        };
        return this.materials.set(CC, LC), this.device.queue.writeBuffer(LC.uniformBuffer, 0, KC), LC.ready = this.createMaterialBindGroup(LC, aC).catch((DC => {
          console.error(`Lite terrain failed to load the textures of material "${CC.name}"`, DC)
        })), LC
      }
      materialLayout(CC) {
        const DC = function(CC) {
            const DC = ["uniforms"];
            if ("atlas" === CC.texture) {
              CC.animated && DC.push("animData"), DC.push("sampler");
              for (let lC = 0; lC < CC.atlasCount; lC++) DC.push("textureArray")
            } else "single" === CC.texture && DC.push("sampler", "texture");
            return DC
          }(CC),
          lC = DC.join(",");
        let oC = this.materialLayouts.get(lC);
        if (!oC) {
          const CC = GPUShaderStage.FRAGMENT;
          oC = this.device.createBindGroupLayout({
            label: `terrain-material-${lC}`,
            entries: DC.map(((DC, lC) => {
              switch (DC) {
                case "uniforms":
                  return {
                    binding: lC, visibility: GPUShaderStage.VERTEX | CC, buffer: {
                      type: "uniform"
                    }
                  };
                case "animData":
                  return {
                    binding: lC, visibility: GPUShaderStage.VERTEX | CC, buffer: {
                      type: "read-only-storage"
                    }
                  };
                case "sampler":
                  return {
                    binding: lC, visibility: CC, sampler: {
                      type: "filtering"
                    }
                  };
                case "texture":
                  return {
                    binding: lC, visibility: CC, texture: {
                      sampleType: "float",
                      viewDimension: "2d"
                    }
                  };
                case "textureArray":
                  return {
                    binding: lC, visibility: CC, texture: {
                      sampleType: "float",
                      viewDimension: "2d-array"
                    }
                  }
              }
            }))
          }), this.materialLayouts.set(lC, oC)
        }
        return oC
      }
      async createMaterialBindGroup(CC, DC) {
        const lC = [{
          buffer: CC.uniformBuffer
        }];
        if (DC) {
          const oC = await DD(this.device, DC.sources);
          CC.atlasCount = oC.length, CC.QCC = oC[0].layerWidth, CC.atlasLayers = oC[0].layers, DC.animDataPerTex && lC.push({
            buffer: GC(this.device, Float32Array.from(DC.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
          }), lC.push(this.sampler);
          for (const CC of oC) lC.push(CC.texture.createView({
            dimension: "2d-array"
          }))
        } else if ("single" === CC.texture) {
          const {
            url: DC
          } = CC.model.diffuseTexture.source, {
            pixels: oC,
            width: aC,
            height: PC
          } = await CD(DC);
          lC.push(this.sampler), lC.push(zC(this.device, oC, aC, PC, 1, `terrain-${DC}`).createView({
            dimension: "2d"
          }))
        }
        const oC = this.materialLayout(this.programKey(CC, !1));
        CC.bindGroupLayout = oC, CC.bindGroup = this.device.createBindGroup({
          label: `terrain-material-${CC.model.name}`,
          layout: oC,
          entries: lC.map(((CC, DC) => ({
            binding: DC,
            resource: CC
          })))
        })
      }
      programKey(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const oC = lC ? lC.lighting : this.lighting,
          aC = lC ? lC.yQ : this.yQ,
          PC = {
            texture: CC.texture,
            atlasCount: CC.atlasCount,
            QCC: CC.QCC,
            atlasLayers: CC.atlasLayers,
            animated: CC.animated,
            alphaTest: CC.model.transparencyMode === jC.p.alphaTest,
            lighting: oC,
            dirLightCount: lC ? lC.dirLightCount : this.dirLightCount,
            packed: DC
          };
        if (!aC) return PC;
        const AC = this.shaderPackFields(CC, aC),
          KC = "atlas" === CC.texture && CC.model.transparencyMode === jC.p.opaque && so(AC.packVariant);
        return {
          ...PC,
          ...AC,
          alphaTest: PC.alphaTest || KC
        }
      }
      shaderPackFields(CC, DC) {
        const lC = this.packVariant(CC, DC);
        return void 0 === lC ? So : {
          packVariant: lC,
          liquid: CC.liquid
        }
      }
      packVariant(CC, DC) {
        return CC.customRenderMat ? void 0 : function(CC, DC) {
          const lC = CC ? CC.defineFor(DC ? "liquid" : "terrain") : 0;
          return 0 === lC ? void 0 : lC
        }(DC, CC.liquid)
      }
      isBlended(CC) {
        return CC.model.transparencyMode === jC.p.alphaBlend
      }
      shaderModule(CC, DC) {
        let lC = this.modules.get(CC);
        return lC || (lC = this.device.createShaderModule({
          label: DC,
          code: CC
        }), this.modules.set(CC, lC)), lC
      }
      pipelineFor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!CC.bindGroupLayout) return null;
        if (!oC) return this.pipelineOf(CC, DC, lC);
        const aC = this.pipelineIdNow(CC, DC, !0, lC),
          PC = this.pipelines.get(aC);
        if (PC) return PC;
        const AC = this.pipelineOf(CC, DC, lC);
        return AC && void 0 === PC && this.startPipeline(aC, CC, {
          ...this.programKey(CC, DC),
          resting: oC
        }, lC), AC
      }
      pipelineOf(CC, DC, lC) {
        const oC = this.pipelineIdNow(CC, DC, !1, lC),
          aC = this.pipelines.get(oC);
        return void 0 !== aC ? aC : (this.startPipeline(oC, CC, this.programKey(CC, DC), lC), null)
      }
      pipelineIdNow(CC, DC, lC, oC) {
        const {
          lighting: aC,
          dirLightCount: PC
        } = this, {
          transparencyMode: AC,
          backFaceCulling: KC
        } = CC.model, LC = this.packVariant(CC, this.yQ), vC = (DC ? 2 : 0) + (lC ? 1 : 0), bC = CC.pipelineIds[vC];
        if (null !== bC && bC.lighting === aC && bC.dirLightCount === PC && bC.packVariant === LC && bC.transparencyMode === AC && bC.cull === KC && bC.atlasCount === CC.atlasCount && bC.QCC === CC.QCC && bC.atlasLayers === CC.atlasLayers && bC.colorFormat === oC._colorFormat && bC.depthStencilFormat === oC._depthStencilFormat && bC.sampleCount === oC._sampleCount) return bC.id;
        const cC = this.programKey(CC, DC),
          hC = this.pipelineId(CC, lC ? {
            ...cC,
            resting: lC
          } : cC, oC);
        return CC.pipelineIds[vC] = {
          id: hC,
          lighting: aC,
          dirLightCount: PC,
          packVariant: LC,
          transparencyMode: AC,
          cull: KC,
          atlasCount: CC.atlasCount,
          QCC: CC.QCC,
          atlasLayers: CC.atlasLayers,
          colorFormat: oC._colorFormat,
          depthStencilFormat: oC._depthStencilFormat,
          sampleCount: oC._sampleCount
        }, hC
      }
      pipelineId(CC, DC, lC) {
        return oL(DC, this.isBlended(CC), CC.model.backFaceCulling, lC)
      }
      pipelineBuild(CC, DC, lC) {
        var oC;
        const aC = this.pipelineId(CC, DC, lC);
        return null !== (oC = this.builds.get(aC)) && void 0 !== oC ? oC : this.startPipeline(aC, CC, DC, lC)
      }
      startPipeline(CC, DC, lC, oC) {
        var aC;
        this.pipelines.set(CC, null);
        const PC = Ca(lC),
          AC = this.isBlended(DC),
          KC = this.shadowMask && oC._depthStencilFormat ? function(CC, DC, lC, oC) {
            if (void 0 === CC.packVariant || CC.liquid || DC) return "none";
            const aC = (0, YD.e)(CC.packVariant);
            return null === aC || void 0 === aC || !aC.sunShadow || !Ao(aC, lC) || aC.discards || CC.alphaTest && so(CC.packVariant) ? "none" : oC ? "edge" : "plain"
          }(lC, AC, !!this.sunShadow, oC._sampleCount > 1) : "none";
        let LC;
        try {
          LC = Da(lC, !!this.sunShadow, KC)
        } catch (yC) {
          if (!Mo(lC)) throw yC;
          return this.failedPackBuild(CC, lC, PC, yC)
        }
        const vC = this.shaderModule(LC, PC),
          bC = [];
        lC.packed || (bC.push(function(CC, DC) {
          const lC = [{
            shaderLocation: NK.position,
            offset: GD.f.aa,
            format: "float32x3"
          }, {
            shaderLocation: NK.normal,
            offset: GD.f.normalOffset,
            format: "snorm8x4"
          }, {
            shaderLocation: NK.color,
            offset: GD.f.colorOffset,
            format: "unorm8x4"
          }];
          return CC && lC.push({
            shaderLocation: NK.uv,
            offset: GD.f.uvOffset,
            format: "float32x2"
          }), DC && lC.push({
            shaderLocation: NK.blockFlagWords,
            offset: GD.f.normalOffset,
            format: "uint32x2"
          }), {
            arrayStride: GD.f.strideWithoutAtlas,
            stepMode: "vertex",
            attributes: lC
          }
        }("none" !== lC.texture, Mo(lC))), lC.lighting && bC.push(CL));
        const cC = DC.model.backFaceCulling,
          hC = {
            label: PC,
            layout: this.device.createPipelineLayout({
              bindGroupLayouts: [this.sceneLayout, this.frameLayout, DC.bindGroupLayout, ...gP(this.device, lC, !!this.sunShadow, "none" !== KC)]
            }),
            vertex: {
              module: vC,
              entryPoint: "mainVertex",
              buffers: bC
            },
            fragment: XD({
              module: vC,
              entryPoint: "mainFragment"
            }, oC, AC ? DL : null),
            depthStencil: oC._depthStencilFormat ? {
              format: oC._depthStencilFormat,
              depthCompare: null !== (aC = oC._depthCompare) && void 0 !== aC ? aC : uD,
              depthWriteEnabled: !0
            } : void 0,
            multisample: {
              count: oC._sampleCount
            },
            primitive: {
              topology: "triangle-list",
              frontFace: "ccw",
              cullMode: cC ? "back" : "none"
            }
          },
          kC = lC.resting ? 0 : 1;
        this.compiling += kC;
        const QC = "none" === KC ? this.device.createRenderPipelineAsync(hC) : this.startMaskPipelines(vC, hC, "edge" === KC);
        QC.then((DC => {
          this.compiling -= kC, this.pipelines.set(CC, DC)
        }), (CC => {
          this.compiling -= kC, console.error(`Lite terrain pipeline ${PC} failed`, CC), HK(this.device, lC, PC, vC, CC)
        }));
        const rC = {
          name: PC,
          module: vC,
          built: QC
        };
        return this.builds.set(CC, rC), rC
      }
      startMaskPipelines(CC, DC, lC) {
        const oC = DC.depthStencil,
          aC = this.device.createRenderPipelineAsync(lC ? DC : {
            ...DC,
            depthStencil: {
              ...oC,
              depthCompare: "equal",
              depthWriteEnabled: !1
            }
          }),
          PC = this.device.createRenderPipelineAsync({
            ...DC,
            label: `${DC.label}-prepass`,
            fragment: {
              module: CC,
              entryPoint: "prepassFragment",
              targets: [{
                format: dK
              }]
            },
            multisample: {
              count: 1
            }
          });
        return Promise.all([aC, PC]).then((CC => {
          let [DC, lC] = CC;
          return this.prepassOf.set(DC, lC), this.maskPipelines++, DC
        }))
      }
      failedPackBuild(CC, DC, lC, oC) {
        console.error(`Lite terrain pipeline ${lC} failed`, oC), HK(this.device, DC, lC, null, oC);
        const aC = Promise.reject(oC);
        aC.catch((() => {}));
        const PC = {
          name: lC,
          module: null,
          built: aC
        };
        return this.builds.set(CC, PC), PC
      }
      checkShaderPack(CC) {
        return JK(CC, {
          device: this.device,
          target: this.target,
          material: CC => this.materialFor(CC),
          programKey: (CC, DC, lC) => this.programKey(CC, DC, lC),
          pipelineBuild: (CC, DC, lC) => this.pipelineBuild(CC, DC, lC)
        })
      }
      createBinding(CC, DC, lC) {
        return this.target = DC, {
          renderable: CC,
          pipeline: sD(this.device, DC),
          draw: CC => {
            this.geometry.setDrawing(!0);
            try {
              return lC ? this.drawTransparent(CC, DC) : this.drawOpaque(CC, DC)
            } finally {
              this.geometry.setDrawing(!1)
            }
          }
        }
      }
      prepare(CC, DC) {
        var lC, oC, aC, PC;
        const {
          sh: AC
        } = CC;
        this.lighting = CC.Jr;
        const KC = (0, EK.w)(DC);
        this.dirLightCount = Math.min(KC, 4), this.yQ = null !== (lC = AC.yQ) && void 0 !== lC ? lC : null, KC > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(CC, DC), this.animateMaterials(DC.animTick);
        const LC = AC.fh,
          vC = LC[0] !== this.originOffset[0] || LC[1] !== this.originOffset[1] || LC[2] !== this.originOffset[2];
        vC && (this.originOffset[0] = LC[0], this.originOffset[1] = LC[1], this.originOffset[2] = LC[2]);
        const bC = DC.eye;
        this.eye[0] = bC[0], this.eye[1] = bC[1], this.eye[2] = bC[2], this.writeShaderPackInputs();
        const cC = DC.projectionMatrix,
          hC = 0 === cC[15];
        let kC = 0;
        (vC || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
        let {
          faceEpoch: QC
        } = this;
        ZD(this.transparentRenderable._worldCenter, DC, SD), this.resetBatches(hC), this.transparent.length = 0, this.unlit.length = 0;
        const rC = AC.Zc.Qc,
          yC = rC / 2 * Math.sqrt(3);
        let iC = 0;
        const XC = !!this.yQ && Bo(this.yQ.defineFor("liquid"));
        let RC = !1;
        const EC = null !== (oC = null === (aC = AC.sZ) || void 0 === aC ? void 0 : aC.visibility) && void 0 !== oC ? oC : null,
          xC = this.visCull && hC && 0 === this.compiling && null !== EC && AC.Zc.IKC[0] >= this.visCullMinDistance ? this.target : null,
          nC = this.visPassable,
          wC = this.visCandidates,
          uC = this.visCandidateBatches;
        nC.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
        let jC = 0;
        this.visCulledParts = 0, this.visCulledTriangles = 0;
        let SC = 0;
        const BC = (CC, lC) => {
          if (!lC) return this.transparent.push(CC), void(SC += 2 * CC.faceCount);
          if (null !== CC.faceGroups && lC.faceCull) {
            if (0 === kC && (kC = (0, mK.d)(cC, DC.renderWidth, DC.renderHeight), kC !== this.faceFocalPx && (this.faceFocalPx = kC, QC = ++this.faceEpoch)), CC.faceEpoch !== QC) {
              CC.faceEpoch = QC;
              const DC = Math.sqrt(CC.distance) + yC,
                lC = (0, mK.i)(CC.planePX, CC.planeNX, CC.planePY, CC.planeNY, CC.planePZ, CC.planeNZ, this.eye[0] - (CC.origin[0] - this.originOffset[0]), this.eye[1] - (CC.origin[1] - this.originOffset[1]), this.eye[2] - (CC.origin[2] - this.originOffset[2]), (0, mK.f)(DC, kC));
              lC !== CC.faceMask && this.chooseFaceRanges(CC, CC.faceGroups, lC)
            }
            if (0 === CC.rangeCount) return
          } else - 1 !== CC.faceMask && this.drawWhole(CC);
          lC.meshes.push(CC), SC += 2 * ((CC.rangeCount > 0 ? CC.count0 : 0) + (CC.rangeCount > 1 ? CC.count1 : 0))
        };
        for (const ZC of this.chunks.values()) {
          vC && this.writeSlot(ZC);
          const CC = ZC.mesh.visibility;
          CC !== ZC.visibility && (ZC.visibility = CC, this.slots.setVisibility(ZC.slot, CC));
          const {
            material: lC
          } = ZC;
          this.geometry.lost(ZC) && performance.now() >= ZC.lostRetryAt && this.remeshLost(AC, ZC);
          const oC = !(null === lC || void 0 === lC || !lC.bindGroup) && this.geometry.backed(ZC),
            aC = oC && this.lighting && !ZC.vertices.page.twin;
          if (xC && (Number.isNaN(ZC.key) && (ZC.ci = Math.floor(ZC.origin[0] / rC), ZC.cj = Math.floor(ZC.origin[1] / rC), ZC.ck = Math.floor(ZC.origin[2] / rC), ZC.key = (0, GK.g)(ZC.ci, ZC.cj, ZC.ck)), (!oC || CC < 1 || aC || !this.batchDraws(lC, ZC.packed, xC)) && this.visSeeThrough(ZC, xC) && nC.add(ZC.key)), !oC) continue;
          aC || (ZC.lostRemeshes = 0);
          const PC = ZC.origin[0] - this.originOffset[0],
            KC = ZC.origin[1] - this.originOffset[1],
            LC = ZC.origin[2] - this.originOffset[2];
          if (!(0, LK.b)(DC.frustum, PC, KC, LC, rC)) continue;
          const bC = PC + rC / 2 - this.eye[0],
            cC = KC + rC / 2 - this.eye[1],
            kC = LC + rC / 2 - this.eye[2];
          if (ZC.distance = bC * bC + cC * cC + kC * kC, this.lighting && !ZC.lit && (iC = Math.max(iC, ZC.vertexCount), this.unlit.push(ZC)), aC) continue;
          const QC = this.isBlended(lC) ? null : this.batchFor(lC, ZC.packed, ZC.vertices.page, 1 === CC, hC);
          xC ? (wC[jC] = ZC, uC[jC++] = QC) : BC(ZC, QC)
        }
        const sC = xC ? this.sweepVisibility(CC, DC, EC) : null;
        null === (PC = (0, qP.z)(AC)) || void 0 === PC || PC.update(DC.frustum, this.originOffset, rC, sC);
        for (let ZC = 0; ZC < jC; ZC++) {
          const CC = wC[ZC];
          !sC || sC.isDrawn(CC.ci, CC.cj, CC.ck) ? BC(CC, uC[ZC]) : (this.visCulledParts++, this.visCulledTriangles += 2 * CC.faceCount)
        }
        for (const ZC of this.transparent) RC ||= XC && ZC.material.liquid && !ZC.material.customRenderMat;
        this.submittedTriangles = SC, sC && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(CC, DC, sC)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(RC) : RC && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && iC > 0 && this.geometry.lightFullSky(this.unlit, iC);
        for (const ZC of this.opaqueBatches) this.chunkSorter.sort(ZC.meshes, 1) || ZC.meshes.sort(aL);
        this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(PL)
      }
      sweepVisibility(CC, DC, lC) {
        const {
          Zc: oC
        } = CC.sh, aC = oC.Qc, PC = this.visPassable, AC = this.eye[0] + this.originOffset[0], KC = this.eye[1] + this.originOffset[1], LC = this.eye[2] + this.originOffset[2];
        if (!lC.eyeClear(AC, KC, LC, DC.near, DC.projectionMatrix, oC)) return null;
        const [vC, bC] = oC.IKC, cC = lC.update(AC, KC, LC, aC, vC, bC, PC);
        return this.visSweeps = lC.sweeps, cC ? lC : null
      }
      visSeeThrough(CC, DC) {
        const {
          material: lC
        } = CC;
        return (!lC || !this.isBlended(lC)) && (CC.mesh.visibility < 1 || !(null !== lC && void 0 !== lC && lC.bindGroup) || CC.faceCount > 0 && (!this.geometry.backed(CC) || this.lighting && !CC.vertices.page.twin) || !this.batchDraws(lC, CC.packed, DC))
      }
      batchDraws(CC, DC, lC) {
        var oC;
        const aC = DC ? 2 : 0;
        if (CC === this.visDrawsMaterial && function(CC, DC) {
            return 0 !== (CC & 1 << DC)
          }(this.visDrawsBits, aC)) return 0 !== (this.visDrawsBits & 2 << aC);
        let PC = null !== (oC = this.visBatchDraws.get(CC)) && void 0 !== oC ? oC : 0;
        if (!(PC & 1 << aC)) {
          PC |= 1 << aC | (!!CC.bindGroupLayout && this.canDraw(CC, DC) && !!this.pipelines.get(this.pipelineIdNow(CC, DC, !1, lC)) ? 2 << aC : 0), this.visBatchDraws.set(CC, PC)
        }
        return this.visDrawsMaterial = CC, this.visDrawsBits = PC, 0 !== (PC & 2 << aC)
      }
      runVisCheck(CC, DC, lC) {
        const {
          sh: oC
        } = CC, {
          Zc: aC
        } = oC, PC = aC.Qc, AC = new Set;
        for (const kC of this.chunks.values()) AC.add(kC.key);
        const KC = Wa.Matrix.FromArray(DC.viewProjectionMatrix).invert(),
          [LC, vC, bC] = this.originOffset,
          cC = new Wa.tQ,
          hC = function(CC, DC, lC, oC) {
            const aC = new Set;
            for (let PC = 0; PC < 27; PC++)
              for (let AC = 0; AC < 48; AC++) {
                const KC = lC((AC + .5) / 48 * 2 - 1, (PC + .5) / 27 * 2 - 1);
                gK(CC, DC, [KC[0] - DC[0], KC[1] - DC[1], KC[2] - DC[2]], oC, aC)
              }
            return aC
          }({
            zN: (CC, DC, lC) => aC.zN(CC, DC, lC),
            occluders: lC.occluders,
            opaque: lC.opaque,
            kc: PC,
            isDrawn: (CC, DC, oC) => lC.isDrawn(CC, DC, oC),
            hasParts: (CC, DC, lC) => AC.has((0, GK.g)(CC, DC, lC))
          }, [this.eye[0] + LC, this.eye[1] + vC, this.eye[2] + bC], ((CC, DC) => (Wa.tQ.TransformCoordinatesFromFloatsToRef(CC, DC, .5, KC, cC), [cC.x + LC, cC.y + vC, cC.z + bC])), (aC.IKC[0] + 1) * PC);
        this.visViolations = hC.size;
        for (const kC of hC) this.warnOnce(`vis:${kC}`, `Lite terrain cave culling skipped chunk ${kC}, which a ray from the eye reaches.`)
      }
      writeShaderPackInputs() {
        var CC;
        null !== (CC = this.yQ) && void 0 !== CC && CC.isRunning() && (this.shaderPackInputs ??= new zP(this.device, this.yQ.textureLayers(), this.sunShadow), this.shaderPackInputs.write(this.yQ, this.eye, this.lighting))
      }
      bindShaderPackInputs(CC, DC, lC) {
        var oC, aC, PC, AC;
        let KC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const LC = this.packVariant(DC, lC);
        if (void 0 === LC) return;
        this.shaderPackInputs || (this.shaderPackInputs = new zP(this.device, lC.textureLayers(), this.sunShadow), this.shaderPackInputs.write(lC, this.eye, this.lighting));
        const vC = Bo(LC) ? null !== (oC = null === (aC = this.sceneDepth) || void 0 === aC ? void 0 : aC.view) && void 0 !== oC ? oC : this.standIn() : null,
          bC = KC ? null !== (PC = null === (AC = this.shadowMask) || void 0 === AC ? void 0 : AC.view) && void 0 !== PC ? PC : this.standIn() : null;
        this.shaderPackInputs.bind(CC, vC, GP(LC, !!this.sunShadow), bC)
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
        var CC, DC;
        return null !== (CC = null === (DC = this.shaderPackInputs) || void 0 === DC ? void 0 : DC.bindGroupFor(null, !0)) && void 0 !== CC ? CC : null
      }
      resetBatches(CC) {
        const DC = this.opaqueBatches;
        let lC = 0;
        for (const oC of DC) oC.meshes.length > 0 && (oC.meshes.length = 0, oC.faceCull = this.batchFaceCull(oC.material, CC), DC[lC++] = oC);
        DC.length = lC
      }
      orderBatches() {
        const CC = this.opaqueBatches;
        for (let DC = 0; DC < CC.length; DC++) {
          const lC = CC[DC];
          lC.group = DC;
          for (let oC = 0; oC < DC; oC++) {
            const DC = CC[oC];
            if (DC.material === lC.material && DC.packed === lC.packed) {
              lC.group = DC.group;
              break
            }
          }
          lC.nearest = lC.meshes.length > 0 ? lC.meshes[0].distance : 1 / 0
        }
        CC.sort(zK)
      }
      batchFor(CC, DC, lC, oC, aC) {
        for (const AC of this.opaqueBatches)
          if (AC.material === CC && AC.packed === DC && AC.page === lC && AC.resting === oC) return AC;
        const PC = {
          material: CC,
          packed: DC,
          page: lC,
          resting: oC,
          meshes: [],
          group: 0,
          nearest: 0,
          faceCull: this.batchFaceCull(CC, aC)
        };
        return this.opaqueBatches.push(PC), PC
      }
      batchFaceCull(CC, DC) {
        return !(!DC || !(0, WK.o)(CC.model)) && (!this.yQ || ! function(CC) {
          var DC;
          return !(null === (DC = (0, YD.e)(CC)) || void 0 === DC || !DC.movesVertices)
        }(this.packVariant(CC, this.yQ)))
      }
      writeFrameUniforms(CC, DC) {
        const lC = this.frameUniforms,
          oC = Io;
        if ((0, EK.x)(CC, lC), lC[oC.fogInfos] = DC.fogEnabled ? DC.fogMode : 0, lC[oC.fogInfos + 1] = DC.fogStart, lC[oC.fogInfos + 2] = DC.fogEnd, lC[oC.fogInfos + 3] = DC.fogDensity, lC.set(DC.fogColour, oC.fogColour), lC[oC.outputHeight] = DC.renderHeight, lC.set(DC.ambientColour, oC.sceneAmbient), (0, EK.t)(DC, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
          const DC = (0, xK.j)(CC.Pr, CC.TQ, CC.dQ);
          for (let CC = 0; CC < 4; CC++) lC[oC.aoLevels + CC] = DC[CC] / 255;
          this.aoLevelsWritten = !0
        }
        this.device.queue.writeBuffer(this.frameBuffer, 0, lC)
      }
      animateMaterials(CC) {
        const DC = qo.anim;
        for (const lC of this.materials.values()) lC.animated && (lC.uniformData[DC] = CC, this.device.queue.writeBuffer(lC.uniformBuffer, 4 * DC, lC.uniformData, DC, 1))
      }
      canDraw(CC, DC) {
        return !("atlas" === CC.texture && !DC) || (this.warnOnce(`stride:${CC.id}`, `Lite terrain: material "${CC.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
      }
      drawOpaque(CC, DC) {
        let lC = 0;
        CC.setBindGroup(1, this.frameBindGroup);
        for (const oC of this.opaqueBatches) {
          if (!oC.meshes.length || !this.canDraw(oC.material, oC.packed)) continue;
          const aC = this.pipelineFor(oC.material, oC.packed, DC, oC.resting);
          aC && (CC.setPipeline(aC), CC.setBindGroup(2, oC.material.bindGroup), this.yQ && this.bindShaderPackInputs(CC, oC.material, this.yQ, this.prepassOf.has(aC)), lC += this.drawBatch(CC, oC))
        }
        return lC
      }
      get readsMask() {
        return this.maskPipelines > 0
      }
      drawPrepass(CC, DC, lC) {
        const oC = this.target,
          aC = this.yQ;
        if (!oC || !aC || 0 === this.maskPipelines) return 0;
        let PC = 0,
          AC = null;
        this.geometry.setDrawing(!0);
        try {
          for (const KC of this.opaqueBatches) {
            if (!KC.meshes.length || !this.canDraw(KC.material, KC.packed)) continue;
            const LC = this.pipelineFor(KC.material, KC.packed, oC, KC.resting),
              vC = LC && this.prepassOf.get(LC);
            vC && (AC || (AC = CC.beginRenderPass(DC), AC.setBindGroup(0, lC), AC.setBindGroup(1, this.frameBindGroup)), AC.setPipeline(vC), AC.setBindGroup(2, KC.material.bindGroup), this.bindShaderPackInputs(AC, KC.material, aC, !0), PC += this.drawBatch(AC, KC))
          }
        } finally {
          var KC;
          null === (KC = AC) || void 0 === KC || KC.end(), this.geometry.setDrawing(!1)
        }
        return PC
      }
      drawBatch(CC, DC) {
        let lC = 0;
        for (const oC of DC.meshes) {
          const {
            rangeCount: DC
          } = oC;
          DC > 0 && (lC += this.geometry.draw(CC, oC, this.lighting, oC.first0, oC.count0), DC > 1 && (lC += this.geometry.draw(CC, oC, this.lighting, oC.first1, oC.count1)))
        }
        return lC
      }
      drawTransparent(CC, DC) {
        let lC = 0,
          oC = null,
          aC = null;
        CC.setBindGroup(1, this.frameBindGroup);
        for (const PC of this.transparent) {
          const AC = PC.material;
          if (!this.canDraw(AC, PC.packed)) continue;
          const KC = this.pipelineFor(AC, PC.packed, DC);
          KC && (KC !== oC && (CC.setPipeline(KC), oC = KC, this.yQ && this.bindShaderPackInputs(CC, AC, this.yQ)), AC !== aC && (CC.setBindGroup(2, AC.bindGroup), aC = AC), lC += this.geometry.draw(CC, PC, this.lighting))
        }
        return lC
      }
    }

    function oL(CC, DC, lC, oC) {
      return `${Ca(CC)}|${CC.atlasLayers}|${CC.QCC}|${DC}|${lC}|${oC._colorFormat}|${oC._depthStencilFormat}|${oC._sampleCount}`
    }

    function aL(CC, DC) {
      return CC.distance - DC.distance
    }

    function PL(CC, DC) {
      return DC.distance - CC.distance
    }
    class AL {
      constructor() {
        this.left = []
      }
      sort(CC, DC) {
        for (let lC = 0; lC < CC.length; lC++) {
          const DC = CC[lC].distance;
          if (DC - DC !== 0) return !1
        }
        return this.sortRange(CC, 0, CC.length, DC), !0
      }
      sortRange(CC, DC, lC, oC) {
        if (lC - DC <= 16) {
          for (let aC = DC + 1; aC < lC; aC++) {
            const lC = CC[aC],
              PC = oC * lC.distance;
            let AC = aC - 1;
            for (; AC >= DC && oC * CC[AC].distance > PC; AC--) CC[AC + 1] = CC[AC];
            CC[AC + 1] = lC
          }
          return
        }
        const aC = DC + lC >>> 1;
        if (this.sortRange(CC, DC, aC, oC), this.sortRange(CC, aC, lC, oC), oC * CC[aC - 1].distance <= oC * CC[aC].distance) return;
        const {
          left: PC
        } = this, AC = aC - DC;
        for (let bC = 0; bC < AC; bC++) PC[bC] = CC[DC + bC];
        let KC = 0,
          LC = aC,
          vC = DC;
        for (; KC < AC && LC < lC;) CC[vC++] = oC * CC[LC].distance < oC * PC[KC].distance ? CC[LC++] : PC[KC++];
        for (; KC < AC;) CC[vC++] = PC[KC++]
      }
    }
    const KL = Math.ceil(102);

    function LL(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : DC;
      const PC = Math.min(DC, lC),
        AC = new Uint32Array(nl(oC));
      for (let KC = 0; KC < oC; KC++) {
        const DC = Math.floor(KC * PC / oC),
          lC = Math.max(DC + 1, Math.floor((KC + 1) * PC / oC));
        for (let LC = 0; LC < oC; LC++) {
          const vC = Math.floor(LC * PC / oC),
            bC = Math.max(vC + 1, Math.floor((LC + 1) * PC / oC));
          let cC = 0;
          for (let oC = DC; oC < lC; oC++)
            for (let DC = vC; DC < bC; DC++) CC[oC * aC + DC] >= KL && cC++;
          if (2 * cC >= (lC - DC) * (bC - vC)) {
            const CC = LC + oC * KC;
            AC[CC >>> 5] |= 1 << (31 & CC)
          }
        }
      }
      return AC
    }

    function vL(CC) {
      return Math.max(1, Math.min(16, CC))
    }
    class bL {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
        this.sink = CC, this.loadTexture = DC, this.warn = lC, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
      }
      update(CC, DC) {
        return (CC.AY !== this.builtVersion || this.blockCaster.length !== DC) && (this.build(CC, DC), !0)
      }
      build(CC, DC) {
        this.builtVersion = CC.AY;
        const lC = new Uint16Array(DC),
          oC = new Map;
        for (let aC = 1; aC < DC; aC++) {
          const DC = this.classify(CC, aC, oC);
          if (null === DC || DC === il) {
            lC[aC] = null === DC ? 0 : il;
            continue
          }
          let PC = this.byKey.get(DC.key);
          void 0 === PC && (PC = this.allocate(DC), this.byKey.set(DC.key, PC)), lC[aC] = PC
        }
        this.blockCaster = lC, this.pending = Promise.all(this.loads).then((() => {}))
      }
      option(CC, DC) {
        const lC = CC.sCC[DC];
        if ("function" !== typeof lC) return lC;
        try {
          return lC()
        } catch (oC) {
          return this.warnOnce(`Sun shadows: no caster option for block ${DC}: ${oC instanceof Error?oC.message:String(oC)}`), null
        }
      }
      classify(CC, DC, lC) {
        const oC = this.option(CC, DC);
        if ("none" === oC) return null;
        if (oC && oC.planes.length > 0) {
          const CC = oC.planes.slice(0, 4);
          return {
            kind: "planes",
            key: `planes:${JSON.stringify(CC)}`,
            planes: CC
          }
        }
        if (CC.Sk[DC]) return null;
        const aC = CC.sk[DC] ? CC.bY(DC) : null;
        if (aC && aC.length >= 6) {
          const CC = function(CC) {
            const DC = new Uint32Array(16);
            for (let lC = 0; lC + 6 <= CC.length; lC += 6) {
              const oC = [0, 1, 2].map((DC => Math.max(0, Math.ceil(8 * CC[lC + DC] - .5)))),
                aC = [0, 1, 2].map((DC => Math.min(7, Math.floor(8 * CC[lC + DC + 3] - .5))));
              for (let CC = oC[2]; CC <= aC[2]; CC++)
                for (let lC = oC[1]; lC <= aC[1]; lC++)
                  for (let PC = oC[0]; PC <= aC[0]; PC++) {
                    const oC = PC + 8 * (lC + 8 * CC);
                    DC[oC >>> 5] |= 1 << (31 & oC)
                  }
            }
            return DC
          }(aC);
          return function(CC) {
            return CC.every((CC => 4294967295 === CC))
          }(CC) ? il : CC.every((CC => 0 === CC)) ? null : {
            kind: "shape",
            key: `shape:${CC.join(",")}`,
            mask: CC
          }
        }
        if (CC.JI[DC] || !CC.Ar[DC]) return null;
        const PC = [0, 1, 2, 3, 4, 5].map((oC => {
          const aC = CC.Kr[6 * DC + oC];
          let PC = lC.get(aC);
          return void 0 === PC && (PC = function(CC) {
            if (!CC || CC.Xr) return null;
            const {
              kCC: DC,
              QCC: lC,
              hCC: oC
            } = CC;
            if (!DC || !lC || !(lC > 0) || void 0 === oC || !(oC >= 0)) return null;
            const aC = DC[0],
              PC = lC * lC * 4;
            if (!aC || aC.byteLength < PC) return null;
            const AC = Math.floor(aC.byteLength / PC),
              KC = DC[Math.floor(oC / AC)];
            if (!KC) return null;
            const LC = new Uint8Array(KC.buffer, KC.byteOffset, KC.byteLength),
              vC = oC % AC * PC;
            if (vC + PC > LC.length) return null;
            const bC = new Uint8Array(lC * lC);
            let cC = !1;
            for (let hC = 0; hC < bC.length; hC++) bC[hC] = LC[vC + 4 * hC + 3], cC ||= bC[hC] < KL;
            return cC ? {
              alpha: bC,
              width: lC
            } : null
          }(CC.ir(aC)), lC.set(aC, PC)), PC
        }));
        if (PC.every((CC => null === CC))) return il;
        const AC = vL(Math.max(...PC.map((CC => {
            var DC;
            return null !== (DC = null === CC || void 0 === CC ? void 0 : CC.width) && void 0 !== DC ? DC : 1
          })))),
          KC = new Uint32Array(nl(AC)).fill(4294967295),
          LC = PC.map((CC => null === CC ? KC : LL(CC.alpha, CC.width, CC.width, AC)));
        return {
          kind: "cutout",
          key: `cutout:${AC}:${LC.map((CC=>CC.join(","))).join("|")}`,
          size: AC,
          faces: LC
        }
      }
      allocate(CC) {
        if (this.nextCaster >= wl) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
        const DC = this.nextCaster++;
        if (this.writeCaster(DC, Xl, 0, 0, 0), "shape" === CC.kind) {
          const lC = this.allocateMask(CC.mask.length);
          lC >= 0 && (this.sink(lC, CC.mask), this.writeCaster(DC, Rl, lC, 0, 8))
        } else if ("cutout" === CC.kind) {
          const lC = nl(CC.size),
            oC = this.allocateMask(6 * lC);
          if (oC >= 0) {
            const aC = new Uint32Array(6 * lC);
            CC.faces.forEach(((CC, DC) => {
              aC.set(CC, DC * lC)
            })), this.sink(oC, aC), this.writeCaster(DC, xl, oC, 0, CC.size)
          }
        } else this.planesLoading++, this.loads.push(this.loadPlanes(DC, CC.planes).finally((() => {
          this.planesLoading--
        })));
        return DC
      }
      async loadPlanes(CC, DC) {
        const lC = await Promise.all(DC.map((CC => this.texture(CC.texture))));
        if (lC.some((CC => null === CC))) return;
        const oC = lC,
          aC = vL(Math.max(...oC.map((CC => Math.min(CC.width, CC.height))))),
          PC = nl(aC),
          AC = this.allocateMask(DC.length * (4 + PC));
        if (AC < 0) return;
        const KC = new Uint32Array(DC.length * (4 + PC)),
          LC = 4 * DC.length;
        DC.forEach(((CC, DC) => {
          const lC = AC + LC + DC * PC;
          KC.set(function(CC, DC) {
            const [lC, oC] = CC.tangent, aC = Math.hypot(lC, oC) || 1, PC = lC / aC, AC = oC / aC, KC = CC.centre[0] * AC - CC.centre[1] * PC, LC = new Uint32Array(4);
            return new Float32Array(LC.buffer, 0, 3).set([PC, AC, KC]), LC[3] = DC, LC
          }(CC, lC), 4 * DC), KC.set(LL(oC[DC].alpha, oC[DC].width, oC[DC].height, aC), LC + DC * PC)
        })), this.sink(AC, KC), this.writeCaster(CC, El, AC, DC.length, aC)
      }
      texture(CC) {
        let DC = this.textures.get(CC);
        return DC || (DC = this.loadTexture(CC).catch((DC => (this.warn(`Sun shadows: no mask for ${CC}: ${DC instanceof Error?DC.message:String(DC)}`), null))), this.textures.set(CC, DC)), DC
      }
      allocateMask(CC) {
        if (this.nextMaskWord + CC > ul) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
        const DC = 32768 + this.nextMaskWord;
        return this.nextMaskWord += CC, DC
      }
      writeCaster(CC, DC, lC, oC, aC) {
        this.sink(0 + 4 * CC, Uint32Array.of(DC, lC, oC, aC))
      }
      warnOnce(CC) {
        this.warned.has(CC) || (this.warned.add(CC), this.warn(CC))
      }
    }
    var cL = lC(4116);

    function hL(CC) {
      return !CC.Er && !CC.eT && !CC.zQ
    }

    function kL() {
      return {
        bricks: new Uint32Array(vl),
        cells: new Uint16Array(32768),
        special: new Uint8Array(Kl)
      }
    }
    class QL {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
        this.casters = CC, this.writeVoxels = DC, this.writePool = lC, this.warn = oC, this.eyeChunk = null, this.slotChunk = new Array(Dl).fill(null), this.slotVersion = new Float64Array(Dl).fill(-1), this.slotPool = new Array(Dl).fill(null), this.starved = new Uint8Array(Dl), this.queue = [], this.queued = new Uint8Array(Dl), this.queueSorted = !0, this.freePool = new Uint32Array(jl), this.freeCount = jl, this.casterTable = null, this.warnedPool = !1, this.scratch = kL(), this.victimScratch = kL(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * Dl), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
        for (let aC = 0; aC < jl; aC++) this.freePool[aC] = 65535 - aC
      }
      get queuedCount() {
        return this.queue.length
      }
      get poolInUse() {
        return jl - this.freeCount
      }
      chunkAdded(CC) {
        if (null === this.eyeChunk || !this.inRadius(CC.i, CC.j, CC.k)) return;
        const DC = Ql(CC.i, CC.j, CC.k);
        this.slotChunk[DC] = CC, this.slotVersion[DC] = -1, this.enqueue(DC)
      }
      update(CC, DC, lC) {
        const oC = this.casters.blockCaster;
        if (oC !== this.casterTable) {
          this.casterTable = oC;
          for (let CC = 0; CC < Dl; CC++) this.slotVersion[CC] = -1, this.slotChunk[CC] && this.enqueue(CC)
        }
        const aC = Math.floor(CC[0] / 32),
          PC = Math.floor(CC[1] / 32),
          AC = Math.floor(CC[2] / 32);
        (null === this.eyeChunk || this.eyeChunk[0] !== aC || this.eyeChunk[1] !== PC || this.eyeChunk[2] !== AC) && (this.eyeChunk = [aC, PC, AC], this.follow(DC), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
        for (let KC = 0; KC < Dl; KC++) {
          const CC = this.slotChunk[KC];
          CC && (CC.jT || CC.pQ !== this.slotVersion[KC]) && this.enqueue(KC)
        }
        this.drain(lC), this.windowTopStale && this.writeWindowTop()
      }
      writeRecord(CC, DC) {
        this.records.set(DC, 4 * CC), this.windowTopStale = !0, this.writeVoxels(4 * CC, DC)
      }
      writeWindowTop() {
        this.windowTopStale = !1;
        const CC = this.records;
        let DC = -1 / 0;
        for (let oC = 0; oC < CC.length; oC += 4) {
          const lC = 255 & CC[oC + 3];
          lC !== al && lC !== Pl || !this.inRadius(CC[oC], CC[oC + 1], CC[oC + 2]) || (DC = Math.max(DC, CC[oC + 1] * ND + (CC[oC + 3] >>> 8)))
        }
        const lC = DC === -1 / 0 ? 1 : DC + cl;
        lC !== this.windowTop[0] && (this.windowTop[0] = lC, this.writeVoxels(bl, this.windowTop))
      }
      follow(CC) {
        const DC = this.eyeChunk,
          [lC, oC, aC] = pD;
        for (let AC = -aC; AC <= aC; AC++)
          for (let aC = -oC; aC <= oC; aC++)
            for (let oC = -lC; oC <= lC; oC++) {
              var PC;
              const lC = DC[0] + oC,
                KC = DC[1] + aC,
                LC = DC[2] + AC,
                vC = Ql(lC, KC, LC),
                bC = this.slotChunk[vC];
              if (bC && !bC.jT && bC.i === lC && bC.j === KC && bC.k === LC) continue;
              const cC = null !== (PC = CC(lC, KC, LC)) && void 0 !== PC ? PC : null;
              bC && (bC.i !== lC || bC.j !== KC || bC.k !== LC) && this.slotPool[vC] && (this.release(vC), this.record.fill(0), this.writeRecord(vC, this.record)), this.slotChunk[vC] = cC, this.slotVersion[vC] = -1, (cC || bC) && this.enqueue(vC)
            }
      }
      requeueStarved() {
        for (let CC = 0; CC < Dl; CC++) this.starved[CC] && this.slotChunk[CC] && this.enqueue(CC)
      }
      enqueue(CC) {
        this.queued[CC] || (this.queued[CC] = 1, this.queue.push(CC), this.queueSorted = !1)
      }
      drain(CC) {
        if (0 === this.queue.length) return;
        if (!this.queueSorted) {
          const CC = new Map;
          for (const DC of this.queue) CC.set(DC, this.slotDistance(DC));
          this.queue.sort(((DC, lC) => CC.get(lC) - CC.get(DC))), this.queueSorted = !0
        }
        const DC = performance.now();
        let lC = 0;
        const oC = [];
        for (; this.queue.length > 0 && (0 === lC || performance.now() - DC < CC);) {
          const CC = this.queue.pop(),
            DC = this.slotChunk[CC];
          !DC || DC.jT || hL(DC) ? (this.queued[CC] = 0, this.encodeSlot(CC), lC++) : oC.push(CC)
        }
        for (let aC = oC.length - 1; aC >= 0; aC--) this.queue.push(oC[aC])
      }
      slotDistance(CC) {
        const DC = this.slotChunk[CC],
          lC = this.eyeChunk;
        return DC ? Math.max(Math.abs(DC.i - lC[0]), Math.abs(DC.j - lC[1]), Math.abs(DC.k - lC[2])) : 0
      }
      inRadius(CC, DC, lC) {
        const oC = this.eyeChunk,
          [aC, PC, AC] = pD;
        return Math.abs(CC - oC[0]) <= aC && Math.abs(DC - oC[1]) <= PC && Math.abs(lC - oC[2]) <= AC
      }
      release(CC) {
        const DC = this.slotPool[CC];
        if (DC) {
          for (let CC = DC.length - 1; CC >= 0; CC--) this.freePool[this.freeCount++] = DC[CC];
          this.slotPool[CC] = null
        }
      }
      encodeSlot(CC) {
        var DC, lC, oC, aC, PC;
        let AC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
          KC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const LC = null !== (DC = null === (lC = this.slotPool[CC]) || void 0 === lC ? void 0 : lC.length) && void 0 !== DC ? DC : 0;
        this.release(CC), this.starved[CC] = 0;
        const vC = this.slotChunk[CC],
          bC = this.record;
        if (!vC || vC.jT || !vC.Yh) return this.slotChunk[CC] = null, this.slotVersion[CC] = -1, bC.fill(0), this.writeRecord(CC, bC), void(LC > 0 && this.requeueStarved());
        this.slotVersion[CC] = vC.pQ;
        const cC = this.encodeBricks(vC, CC, AC, KC);
        bC[0] = vC.i, bC[1] = vC.j, bC[2] = vC.k, bC[3] = cC, this.writeRecord(CC, bC), null === (oC = this.encoded) || void 0 === oC || oC.call(this, vC), KC && (null !== (aC = null === (PC = this.slotPool[CC]) || void 0 === PC ? void 0 : PC.length) && void 0 !== aC ? aC : 0) < LC && this.requeueStarved()
      }
      encodeBricks(CC, DC, lC, oC) {
        if (CC.xQ) return ol;
        const aC = this.casters.blockCaster,
          {
            data: PC,
            stride: AC,
            offset: KC
          } = CC.Yh,
          [LC, vC, bC] = AC,
          cC = ND,
          {
            bricks: hC,
            cells: kC,
            special: QC
          } = lC;
        hC.fill(0), QC.fill(0);
        let rC = 0,
          yC = 0,
          iC = 0;
        for (let XC = 0; XC < cC; XC++) {
          const DC = XC >> 2,
            lC = 3 & XC,
            oC = CC.Gk[XC],
            AC = oC === cL.h ? -1 : oC < aC.length ? aC[oC] : 0;
          if (0 !== AC)
            for (let CC = 0; CC < cC; CC++) {
              const oC = CC >> 2,
                RC = 3 & CC;
              let EC = KC + CC * LC + XC * vC;
              for (let CC = 0; CC < cC; CC++, EC += bC) {
                let KC = AC;
                if (KC < 0) {
                  const CC = PC[EC];
                  if (KC = CC < aC.length ? aC[CC] : 0, 0 === KC) continue
                }
                const LC = rl(oC, DC, CC >> 2),
                  vC = yl(RC, lC, 3 & CC);
                hC[3 * LC + (vC >>> 5)] |= 1 << (31 & vC), kC[LC * Al + vC] = KC, rC++, iC = XC, KC === il ? yC++ : QC[LC] = 1
              }
            }
        }
        return 0 === rC ? ol : 32768 === yC ? al | iC << 8 : (this.writePoolEntries(DC, lC, oC), this.writeVoxels(Ll + DC * vl, hC), Pl | iC << 8)
      }
      writePoolEntries(CC, DC, lC) {
        const {
          bricks: oC,
          cells: aC,
          special: PC
        } = DC, AC = this.entry;
        let KC = 0;
        for (let bC = 0; bC < Kl; bC++) KC += PC[bC];
        if (0 === KC) return;
        lC && this.freeCount < KC && this.evictBeyond(CC, KC);
        const LC = new Uint32Array(lC ? Math.min(KC, this.freeCount) : 0);
        let vC = 0;
        for (let bC = 0; bC < Kl; bC++) {
          if (!PC[bC]) continue;
          const lC = 3 * bC;
          if (vC === LC.length) {
            this.dropSpecials(DC, bC), this.starved[CC] = 1;
            continue
          }
          const KC = this.freePool[--this.freeCount];
          LC[vC++] = KC;
          for (let CC = 0; CC < Al; CC++) {
            const DC = oC[lC + (CC >>> 5)] >>> (31 & CC) & 1 ? aC[bC * Al + CC] : 0;
            1 & CC ? AC[CC >> 1] |= DC << 16 : AC[CC >> 1] = DC
          }
          oC[lC + 2] = KC + 1, this.writePool(Sl + 32 * KC, AC)
        }
        LC.length > 0 && (this.slotPool[CC] = LC)
      }
      evictBeyond(CC, DC) {
        const lC = this.slotDistance(CC),
          oC = [];
        for (let aC = 0; aC < Dl; aC++) aC !== CC && this.slotPool[aC] && this.slotDistance(aC) > lC && oC.push(aC);
        oC.sort(((CC, DC) => this.slotDistance(DC) - this.slotDistance(CC)));
        for (const aC of oC) {
          if (this.freeCount >= DC) return;
          const CC = this.slotChunk[aC];
          CC && !CC.jT && CC.Yh && (CC.pQ === this.slotVersion[aC] || hL(CC)) && this.encodeSlot(aC, this.victimScratch, !1)
        }
      }
      dropSpecials(CC, DC) {
        this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
        const lC = 3 * DC;
        for (let oC = 0; oC < Al; oC++) CC.cells[DC * Al + oC] !== il && (CC.bricks[lC + (oC >>> 5)] &= ~(1 << (31 & oC)))
      }
    }
    var rL = lC(39458);
    class yL {
      constructor(CC) {
        this.device = CC, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new tl, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.Zc = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = CC.createBuffer({
          label: "sun-shadow-entities",
          size: 589828,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.gridBuffer = CC.createBuffer({
          label: "sun-shadow-entity-grids",
          size: 16777216,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        })
      }
      update(CC, DC, lC) {
        this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
        const {
          frame: oC
        } = this;
        oC.rc(CC, DC), lC.forEachSunShadowCaster((CC => {
          this.add(CC)
        })), oC.finish();
        const aC = 0 === oC.parts;
        if (aC && this.uploadedEmpty) return;
        this.uploadedEmpty = aC;
        const {
          queue: PC
        } = this.device, {
          words: AC
        } = oC;
        PC.writeBuffer(this.frameBuffer, 0, AC, 0, 16385), oC.refs > 0 && PC.writeBuffer(this.frameBuffer, 65540, AC, Ul, oC.refs), aC || PC.writeBuffer(this.frameBuffer, 327684, AC, Tl, oC.parts * Zl)
      }
      add(CC) {
        const DC = this.gridFor(CC);
        if (!DC) return;
        const {
          frame: lC
        } = this, {
          Zc: oC,
          worldAt: aC,
          instances: PC,
          instanceCount: AC,
          thin: KC
        } = CC;
        if (PC)
          for (let LC = 0; LC < AC; LC++) KC ? (Jl(PC, 16 * LC, oC, aC, this.Zc), lC.add(DC, this.Zc)) : lC.add(DC, PC, 16 * LC);
        else lC.add(DC, oC, aC)
      }
      gridFor(CC) {
        let {
          geometry: DC,
          indexed: lC,
          first: oC,
          count: aC,
          skip: PC
        } = CC, AC = this.grids.get(DC);
        AC || (AC = new Map, this.grids.set(DC, AC));
        const KC = `${lC?oC:-1-oC}:${aC}:${null!==PC&&void 0!==PC?PC:""}`;
        let LC = AC.get(KC);
        if (void 0 !== LC || this.gridsFull) return LC;
        const vC = performance.now();
        if (this.bakeDeadline < 0) this.bakeDeadline = vC + 2;
        else if (vC > this.bakeDeadline) return;
        return LC = this.bake(DC, lC, oC, aC, PC), void 0 !== LC && AC.set(KC, LC), LC
      }
      bake(CC, DC, lC, oC, aC) {
        const PC = CC.vertexAttributes.find((CC => "position" === CC.kind)),
          AC = PC ? function(CC, DC, lC, oC) {
            let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const PC = CC => DC ? DC[lC + CC] : lC + CC,
              AC = CC => null !== aC && [0, 1, 2].some((DC => {
                const lC = PC(CC + DC);
                return lC >= aC[0] && lC < aC[1]
              })),
              KC = [1 / 0, 1 / 0, 1 / 0],
              LC = [-1 / 0, -1 / 0, -1 / 0];
            for (let XC = 0; XC + 2 < oC; XC += 3)
              if (!AC(XC))
                for (let DC = 0; DC < 3; DC++) {
                  const lC = PC(XC + DC);
                  for (let DC = 0; DC < 3; DC++) KC[DC] = Math.min(KC[DC], CC[3 * lC + DC]), LC[DC] = Math.max(LC[DC], CC[3 * lC + DC])
                }
            const vC = Math.max(LC[0] - KC[0], LC[1] - KC[1], LC[2] - KC[2]);
            if (!(vC > 0)) return null;
            const bC = vC / 64,
              cC = [0, 0, 0],
              hC = [0, 0, 0],
              kC = [0, 0, 0];
            for (let XC = 0; XC < 3; XC++) cC[XC] = Math.min(65, Math.ceil((LC[XC] - KC[XC]) / bC) + 1), hC[XC] = KC[XC] - bC / 2, kC[XC] = hC[XC] + cC[XC] * bC;
            const QC = new Uint32Array(Math.ceil(cC[0] * cC[1] * cC[2] / 32)),
              rC = new Float64Array(9),
              yC = [0, 0, 0],
              iC = [0, 0, 0];
            for (let XC = 0; XC + 2 < oC; XC += 3)
              if (!AC(XC)) {
                for (let DC = 0; DC < 3; DC++) {
                  const lC = PC(XC + DC);
                  for (let oC = 0; oC < 3; oC++) rC[3 * DC + oC] = CC[3 * lC + oC]
                }
                for (let CC = 0; CC < 3; CC++) {
                  const DC = Math.min(rC[CC], rC[3 + CC], rC[6 + CC]),
                    lC = Math.max(rC[CC], rC[3 + CC], rC[6 + CC]);
                  yC[CC] = Math.max(0, Math.floor((DC - hC[CC]) / bC - 1e-6)), iC[CC] = Math.min(cC[CC] - 1, Math.floor((lC - hC[CC]) / bC + 1e-6))
                }
                for (let CC = yC[2]; CC <= iC[2]; CC++)
                  for (let DC = yC[1]; DC <= iC[1]; DC++)
                    for (let lC = yC[0]; lC <= iC[0]; lC++)
                      if (Ol(rC, hC[0] + (lC + .5) * bC, hC[1] + (DC + .5) * bC, hC[2] + (CC + .5) * bC, bC / 2)) {
                        const oC = lC + cC[0] * (DC + cC[1] * CC);
                        QC[oC >>> 5] |= 1 << (31 & oC)
                      }
              } return {
              words: QC,
              lo: hC,
              hi: kC,
              cell: bC,
              dims: cC
            }
          }((0, rL.m)(PC, CC.vertexCount), DC ? CC.indexData : null, lC, oC, aC) : null;
        if (!AC) return null;
        const {
          words: KC,
          ...LC
        } = AC;
        if (this.gridTop + KC.length > Ml) return void(this.gridsFull = !0);
        const vC = this.gridTop;
        return this.gridTop += KC.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * vC, KC), {
          ...LC,
          at: vC
        }
      }
    }
    const iL = Math.cos(1 * Math.PI / 180);

    function XL(CC, DC) {
      return CC[0] * DC[0] + CC[1] * DC[1] + CC[2] * DC[2] < iL
    }
    async function RL(CC) {
      const {
        pixels: DC,
        width: lC,
        height: oC
      } = await CD(CC), aC = new Uint8Array(lC * oC);
      for (let PC = 0; PC < aC.length; PC++) aC[PC] = DC[4 * PC + 3];
      return {
        width: lC,
        height: oC,
        alpha: aC
      }
    }
    class EL {
      constructor(CC, DC) {
        this.device = CC, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(Hl.m), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = CC.createBuffer({
          label: "sun-shadow",
          size: 128,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.voxelBuffer = CC.createBuffer({
          label: "sun-shadow-voxels",
          size: 4 * hl,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.special = CC.createBuffer({
          label: "sun-shadow-special",
          size: 9568256,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        });
        const [lC, oC, aC] = Hl.n;
        this.volume = CC.createTexture({
          label: "sun-shadow-volume",
          size: {
            width: lC,
            height: oC,
            depthOrArrayLayers: aC
          },
          dimension: "3d",
          format: "rgba8unorm",
          usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
        }), this.volumeView = this.volume.createView({
          label: "sun-shadow-volume"
        }), this.volumeSampler = CC.createSampler({
          label: "sun-shadow-volume",
          magFilter: "linear",
          minFilter: "linear",
          addressModeU: "repeat",
          addressModeV: "repeat",
          addressModeW: "repeat"
        }), this.work = CC.createBuffer({
          label: "sun-shadow-volume-work",
          size: Hl.m,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.entities = DC ? new yL(CC) : null, this.entityStandIn = DC ? null : CC.createBuffer({
          label: "sun-shadow-entities-stand-in",
          size: 16,
          usage: GPUBufferUsage.STORAGE
        })
      }
      dispose() {
        var CC;
        null === (CC = this.stopWindow) || void 0 === CC || CC.call(this)
      }
      get tracesEntities() {
        return null !== this.entities
      }
      describePendingWork() {
        var CC, DC;
        const lC = [];
        !this.volumePassStarted || this.volumePass || this.volumePassFailed || lC.push("Lite sun shadow volume pipeline compiling");
        const oC = null !== (CC = null === (DC = this.casters) || void 0 === DC ? void 0 : DC.planesLoading) && void 0 !== CC ? CC : 0;
        return oC > 0 && lC.push(`${oC} Lite sun shadow plane casters loading their textures`), lC
      }
      entries() {
        var CC, DC, lC, oC;
        const aC = zD.l;
        return [{
          binding: aC.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: aC.Yh,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: aC.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: aC.volume,
          resource: this.volumeView
        }, {
          binding: aC.sampler,
          resource: this.volumeSampler
        }, {
          binding: aC.entities,
          resource: {
            buffer: null !== (CC = null === (DC = this.entities) || void 0 === DC ? void 0 : DC.frameBuffer) && void 0 !== CC ? CC : this.entityStandIn
          }
        }, {
          binding: aC.entityGrids,
          resource: {
            buffer: null !== (lC = null === (oC = this.entities) || void 0 === oC ? void 0 : oC.gridBuffer) && void 0 !== lC ? lC : this.entityStandIn
          }
        }]
      }
      prepare(CC, DC, lC) {
        var oC;
        this.entitiesThisFrame = !1;
        const aC = null !== (oC = null === lC || void 0 === lC ? void 0 : lC.sunShadowReach()) && void 0 !== oC ? oC : {
          sunShadow: !1,
          airShadow: !1
        };
        if (!lC || !aC.sunShadow && !aC.airShadow) return void(this.volumeHolds = null);
        if (CC.Zc.Qc !== ND) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${CC.Zc.Qc}; everything is lit.`)));
        const PC = this.start(CC);
        this.casters.update(CC.Kc, CC.Kc.sk.length);
        const AC = CC.fh;
        for (let hC = 0; hC < 3; hC++) this.eye[hC] = DC[hC] + AC[hC];
        const KC = (0, Hl.t)(this.eye);
        this.staleNear = KC;
        const LC = CC.Zc.wr;
        PC.update(this.eye, ((CC, DC, lC) => LC.ur(CC, DC, lC)), 1);
        const vC = (0, Hl.o)(lC.ODC()),
          bC = PC.eyeChunk,
          cC = this.uniformInts;
        for (let hC = 0; hC < 3; hC++) cC[hC] = bC[hC], cC[4 + hC] = KC[hC];
        this.entitiesThisFrame = null !== this.entities && aC.sunShadow, this.entitiesThisFrame && ql(this.uniformFloats, 8, DC, vC), null !== this.volumeHolds && (this.castersWritten || XL(vC, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(KC, vC, bC)
      }
      markStale(CC) {
        const DC = this.staleNear,
          lC = ND,
          oC = [CC.i * lC, CC.j * lC, CC.k * lC];
        for (let PC = 0; PC < 3; PC++)
          if (oC[PC] + lC <= DC[PC] - lC || oC[PC] >= DC[PC] + Hl.n[PC] + lC) return;
        if (this.staleAll) return void(this.staleAllSwept = this.swept);
        const aC = this.stale;
        for (let PC = 0; PC < aC.length; PC += 4)
          if (aC[PC] === CC.i && aC[PC + 1] === CC.j && aC[PC + 2] === CC.k) return void(aC[PC + 3] = this.swept);
        if (16 === aC.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
        aC.push(CC.i, CC.j, CC.k, this.swept)
      }
      writeStale() {
        const CC = this.swept,
          DC = this.stale;
        this.staleAll && CC - this.staleAllSwept >= Hl.j && (this.staleAll = !1, DC.length = 0);
        let lC = 0;
        for (let aC = 0; aC < DC.length; aC += 4)
          if (CC - DC[aC + 3] < Hl.j) {
            for (let CC = 0; CC < 4; CC++) DC[lC + CC] = DC[aC + CC];
            lC += 4
          } DC.length = lC;
        const oC = this.uniformInts;
        oC[3] = this.staleAll ? 5 : lC / 4;
        for (let aC = 0; aC < 4; aC++)
          for (let CC = 0; CC < 3; CC++) oC[16 + 4 * aC + CC] = 4 * aC < lC ? DC[4 * aC + CC] * ND : 0
      }
      writeUniform() {
        const CC = this.uniformInts;
        let DC = this.uniformWritten;
        if (DC) {
          let lC = !0;
          for (let oC = 0; oC < CC.length && lC; oC++) lC = CC[oC] === DC[oC];
          if (lC) return
        }
        DC ??= this.uniformWritten = new Int32Array(CC.length), DC.set(CC), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
      }
      traceEntities(CC) {
        this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, CC)
      }
      computeVolume(CC, DC, lC) {
        const oC = this.buildVolumePass();
        if (!oC) return void(this.volumeHolds = null);
        const aC = (0, Hl.r)(this.volumeHolds, CC);
        this.volumeHolds = CC;
        const PC = 1 === aC.length && aC[0].size.every(((CC, DC) => CC === Hl.n[DC])),
          AC = this.sweptChunk,
          KC = this.sweptLight,
          LC = DC[0] !== KC[0] || DC[1] !== KC[1] || DC[2] !== KC[2],
          vC = lC[0] !== AC[0] || lC[1] !== AC[1] || lC[2] !== AC[2],
          bC = LC && XL(DC, KC);
        if ((PC || this.written || vC || bC) && (this.fastLeft = Hl.j), PC || this.written || LC || vC) {
          this.written = !1;
          for (let CC = 0; CC < 3; CC++) AC[CC] = lC[CC], KC[CC] = DC[CC];
          this.sweepLeft = PC ? 0 : Hl.j
        }
        if (PC ? this.swept += Hl.j : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, aC.push(...(0, Hl.w)(CC, this.slice)), this.slice = (this.slice + 1) % Hl.j, this.swept++), 0 === aC.length) return;
        const cC = (0, Hl.y)(this.workData, DC, aC);
        this.device.queue.writeBuffer(this.work, 0, this.workData);
        const hC = this.device.createCommandEncoder({
            label: "sun-shadow-volume"
          }),
          kC = hC.beginComputePass({
            label: "sun-shadow-volume"
          });
        kC.setPipeline(oC.pipeline), kC.setBindGroup(fl.group, oC.bindGroup), kC.dispatchWorkgroups(Math.ceil(cC / Hl.k)), kC.end(), this.device.queue.submit([hC.finish()])
      }
      buildVolumePass() {
        if (this.volumePass || this.volumePassStarted) return this.volumePass;
        this.volumePassStarted = !0;
        const CC = fl,
          DC = GPUShaderStage.COMPUTE,
          lC = this.device.createBindGroupLayout({
            label: "sun-shadow-volume",
            entries: [{
              binding: CC.uniform,
              visibility: DC,
              buffer: {
                type: "uniform"
              }
            }, {
              binding: CC.Yh,
              visibility: DC,
              buffer: {
                type: "read-only-storage"
              }
            }, {
              binding: CC.special,
              visibility: DC,
              buffer: {
                type: "read-only-storage"
              }
            }, {
              binding: CC.work,
              visibility: DC,
              buffer: {
                type: "uniform"
              }
            }, {
              binding: CC.volume,
              visibility: DC,
              storageTexture: {
                access: "write-only",
                format: "rgba8unorm",
                viewDimension: "3d"
              }
            }]
          }),
          oC = this.device.createBindGroup({
            label: "sun-shadow-volume",
            layout: lC,
            entries: [{
              binding: CC.uniform,
              resource: {
                buffer: this.uniform
              }
            }, {
              binding: CC.Yh,
              resource: {
                buffer: this.voxelBuffer
              }
            }, {
              binding: CC.special,
              resource: {
                buffer: this.special
              }
            }, {
              binding: CC.work,
              resource: {
                buffer: this.work
              }
            }, {
              binding: CC.volume,
              resource: this.volumeView
            }]
          });
        return this.device.createComputePipelineAsync({
          label: "sun-shadow-volume",
          layout: this.device.createPipelineLayout({
            label: "sun-shadow-volume",
            bindGroupLayouts: [lC]
          }),
          compute: {
            module: this.device.createShaderModule({
              label: "sun-shadow-volume",
              code: Gl()
            }),
            entryPoint: "main"
          }
        }).then((CC => {
          this.volumePass = {
            pipeline: CC,
            bindGroup: oC
          }
        }), (CC => {
          this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(CC)}`)
        })), null
      }
      start(CC) {
        if (this.window) return this.window;
        const DC = (CC, DC) => {
          this.written = !0, this.device.queue.writeBuffer(this.special, 4 * CC, DC)
        };
        this.casters = new bL(((CC, lC) => {
          this.castersWritten = !0, DC(CC, lC)
        }), RL);
        const lC = new QL(this.casters, ((CC, DC) => {
          this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * CC, DC)
        }), DC);
        lC.encoded = CC => {
          this.markStale(CC)
        };
        const oC = CC => {
          lC.chunkAdded(CC)
        };
        return CC.Zc.on("chunkAdded", oC), this.stopWindow = () => {
          CC.Zc.removeListener("chunkAdded", oC)
        }, this.window = lC, lC
      }
    }
    var xL = lC(40832),
      nL = lC(40840);
    const wL = 0,
      uL = 3,
      jL = 4,
      SL = 5;

    function BL(CC, DC, lC, oC) {
      CC.drawOffset(DC, oC + wL), DC[oC + uL] = CC.drawTime(), lC[oC + jL] = CC.ring.drawStart(), lC[oC + SL] = CC.ring.drawCount()
    }
    const sL = `\n${Jo}\n\nconst MAX_STOPS = ${nL.e}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${nL.e/4}>,\n\tcolor1: array<vec4f, ${nL.e}>,\n\tcolor2: array<vec4f, ${nL.e}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${nL.e}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${nL.e}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
    var ZL = lC(54445);
    class UL {
      constructor(CC, DC, lC, oC) {
        this.device = CC, this.system = DC, this.frameIndex = lC, this.bindings = oC, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, ZL.d)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (CC, DC) => {
          this.device.queue.writeBuffer(this.ring, CC * nL.h * 4, this.system.ring.records, CC * nL.h, (DC - CC) * nL.h)
        };
        const {
          name: aC
        } = DC;
        this.ring = CC.createBuffer({
          label: `particles-${aC}`,
          size: DC.ring.records.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.uniforms = CC.createBuffer({
          label: `particles-uniforms-${aC}`,
          size: 4 * nL.p,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        })
      }
      writeUniforms(CC) {
        const DC = (0, ZL.b)(this.system, this.uniformBits, CC);
        DC && (this.uniformBits = DC, this.device.queue.writeBuffer(this.uniforms, 0, DC))
      }
      bind() {
        const {
          system: CC
        } = this, DC = this.texture;
        (0, ZL.k)(CC, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
          label: `particles-ramp-${CC.name}`,
          size: [nL.k, 1],
          format: "rgba8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
          texture: this.ramp
        }, this.rampTexels.texels, {
          bytesPerRow: 4 * nL.k
        }, [nL.k, 1]));
        const lC = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
        this.bindGroup && this.boundView === DC.view && this.boundSampler === DC.sampler && this.boundRamp === lC || (this.boundView = DC.view, this.boundSampler = DC.sampler, this.boundRamp = lC, this.bindGroup = this.device.createBindGroup({
          label: `particles-${CC.name}`,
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
            resource: DC.sampler
          }, {
            binding: 3,
            resource: DC.view
          }, {
            binding: 4,
            resource: this.bindings.rampSampler
          }, {
            binding: 5,
            resource: lC
          }]
        }))
      }
      destroy() {
        var CC;
        this.ring.destroy(), this.uniforms.destroy(), null === (CC = this.ramp) || void 0 === CC || CC.destroy()
      }
    }
    class TL {
      constructor(CC, DC) {
        this.device = CC, this.resources = DC, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, TD.d)(), this.build(), this.renderable = {
          order: 251,
          isTransparent: !0,
          _worldCenter: [0, 0, 0],
          bind: (CC, DC) => (this.bindTarget(DC), {
            renderable: this.renderable,
            pipeline: sD(this.device, DC),
            draw: CC => DC === this.preparedTarget ? this.draw(CC) : 0
          })
        }
      }
      rebind(CC) {
        this.device = CC, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
        for (const [DC, lC] of this.systems) {
          const oC = new UL(CC, DC, lC.frameIndex, this.bindings),
            aC = DC.ring.drawCount();
          aC > 0 && oC.upload(0, aC), this.systems.set(DC, oC)
        }
      }
      build() {
        const {
          device: CC
        } = this, DC = CC.createBindGroupLayout({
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
        this.frameLayout = CC.createBindGroupLayout({
          label: "particles-frame",
          entries: [{
            binding: 0,
            visibility: GPUShaderStage.VERTEX,
            buffer: {
              type: "uniform",
              hasDynamicOffset: !0
            }
          }]
        }), this.pipelineLayout = CC.createPipelineLayout({
          bindGroupLayouts: [wD(CC), DC, this.frameLayout]
        }), this.module = CC.createShaderModule({
          label: "particles",
          code: sL
        });
        const lC = CC.createTexture({
          label: "particles-no-ramp",
          size: [1, 1],
          format: "rgba8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        });
        CC.queue.writeTexture({
          texture: lC
        }, new Uint8Array([255, 255, 255, 255]), {
          bytesPerRow: 4
        }, [1, 1]), this.bindings = {
          layout: DC,
          rampSampler: CC.createSampler({
            label: "particles-ramp",
            magFilter: "nearest",
            minFilter: "nearest",
            addressModeU: "repeat",
            addressModeV: "repeat"
          }),
          whiteRamp: lC.createView()
        }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
      }
      get wLC() {
        return this.systems.size
      }
      reset() {
        for (const CC of this.systems.keys()) CC.reset()
      }
      describePendingWork() {
        return (0, xL.f)(this.systems.keys(), "Lite")
      }
      gH(CC, DC) {
        const lC = new xL.b(CC, DC, this);
        return this.systems.set(lC, new UL(this.device, lC, this.allocateFrameIndex(), this.bindings)), lC
      }
      sDC(CC, DC) {
        for (const lC of this.systems.keys()) lC.sDC(CC, DC)
      }
      canDraw(CC) {
        const DC = this.systems.get(CC),
          lC = CC.texture ? this.resources.boundTexture(CC.texture) : null;
        if (!DC || !lC || !this.targetPipelines) return !1;
        if (DC.texture = lC, DC.pipelines.length = 0, !aD(CC.blendMode)) return this.warnOnce(`blend:${CC.blendMode}`, `particle blend mode ${CC.blendMode} is not drawn (${CC.name})`), !0;
        const oC = (0, mC.n)(CC.blendMode);
        for (const aC of oC) {
          const CC = this.pipelineFor(aC);
          if (!1 === CC) return DC.pipelines.length = 0, !0;
          CC && DC.pipelines.push(CC)
        }
        return DC.pipelines.length === oC.length
      }
      disposeStopped(CC) {
        CC.dispose()
      }
      remove(CC) {
        const DC = this.systems.get(CC);
        DC && (this.systems.delete(CC), DC.destroy(), this.freeFrameIndices.push(DC.frameIndex))
      }
      prepare(CC) {
        const DC = CC.animationRatio || 1;
        ZD(this.renderable._worldCenter, CC, jD), this.preparedTarget = this.target, this.draws.length = 0;
        let lC = 0;
        for (const oC of this.systems.values()) {
          const CC = oC.system;
          if (!CC.animateIfActive(DC)) continue;
          if (CC.ring.takeUploads(oC.upload), !CC.hasLiveParticles() || 0 === oC.pipelines.length) continue;
          oC.writeUniforms(this.warnOnce), oC.bind();
          const aC = 64 * oC.frameIndex;
          oC.count = CC.ring.drawCount(), BL(CC, this.frameData, this.frameBits, aC), lC = Math.max(lC, aC + 64), this.draws.push(oC)
        }
        lC > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, lC)
      }
      draw(CC) {
        let DC = 0,
          lC = null;
        for (const oC of this.draws) {
          CC.setBindGroup(1, oC.bindGroup), CC.setBindGroup(2, this.frameBindGroup, [256 * oC.frameIndex]);
          for (const aC of oC.pipelines) aC !== lC && (CC.setPipeline(aC), lC = aC), CC.draw(4, oC.count), DC++
        }
        return DC
      }
      bindTarget(CC) {
        this.target = CC;
        const DC = `${CC._colorFormat}|${CC._depthStencilFormat}|${CC._depthCompare}|${CC._sampleCount}`;
        let lC = this.pipelines.get(DC);
        lC || (lC = new Map, this.pipelines.set(DC, lC)), this.targetPipelines = lC
      }
      pipelineFor(CC) {
        var DC;
        const lC = this.targetPipelines,
          oC = lC.get(CC);
        if (void 0 !== oC) return oC;
        lC.set(CC, null);
        const aC = this.target,
          PC = CC === mC.d,
          AC = null !== (DC = aC._depthCompare) && void 0 !== DC ? DC : uD,
          {
            device: KC
          } = this;
        return KC.createRenderPipelineAsync({
          label: `particles-${CC}`,
          layout: this.pipelineLayout,
          vertex: {
            module: this.module,
            entryPoint: "mainVertex"
          },
          fragment: XD({
            module: this.module,
            entryPoint: "mainFragment",
            constants: {
              MULTIPLY_PASS: PC ? 1 : 0
            }
          }, aC, PD((0, mC.l)(CC))),
          primitive: {
            topology: "triangle-strip",
            cullMode: "none"
          },
          depthStencil: aC._depthStencilFormat ? {
            format: aC._depthStencilFormat,
            depthCompare: AC,
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: aC._sampleCount
          }
        }).then((DC => {
          lC.set(CC, DC)
        }), (DC => {
          lC.set(CC, !1), console.error("Lite particle pipeline failed", DC), bD(KC, "particles", `blend-${CC}`, DC)
        })), null
      }
      allocateFrameIndex() {
        const CC = this.freeFrameIndices.pop();
        if (void 0 !== CC) return CC;
        const DC = this.nextFrameIndex++;
        if (64 * (DC + 1) > this.frameData.length) {
          const CC = new Float32Array(2 * this.frameData.length);
          CC.set(this.frameData), this.frameData = CC, this.frameBits = new Uint32Array(CC.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
        }
        return DC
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
    class dL {
      constructor(CC, DC, lC, oC, aC) {
        this.lite = CC, this.canvas = DC, this.info = lC, this.resources = aC, this.FaC = !1, this.needPOTTextures = !1, this.dCC = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
          reset: () => {
            this.lastFrameTime = null
          }
        }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = DC.width, this.renderHeight = DC.height, this.caps = {
          maxTextureSize: oC.maxTextureDimension2D,
          texture2DArrayMaxLayerCount: oC.maxTextureArrayLayers
        }
      }
      getCaps() {
        return this.caps
      }
      detach() {
        this.lite = null
      }
      rebind(CC) {
        this.lite = CC, (0, JC.p)(CC, this.renderWidth, this.renderHeight)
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
      setSize(CC, DC) {
        if (this.renderWidth === CC && this.renderHeight === DC) return !1;
        const lC = this.renderWidth,
          oC = this.renderHeight;
        this.renderWidth = CC, this.renderHeight = DC;
        const aC = this.lite;
        if (null === aC) return !0;
        try {
          (0, JC.p)(aC, CC, DC)
        } catch (PC) {
          if (PC instanceof DOMException && "InvalidStateError" === PC.name) {
            this.renderWidth = lC, this.renderHeight = oC;
            try {
              (0, JC.p)(aC, lC, oC)
            } catch {
              this.canvas.width = lC, this.canvas.height = oC
            }
            return console.warn("WebGPU could not allocate render targets for resize", CC, DC, PC.message), !1
          }
          throw PC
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
      uZ() {
        const CC = performance.now();
        this.deltaTime = null === this.lastFrameTime ? 0 : CC - this.lastFrameTime, this.lastFrameTime = CC
      }
      getDeltaTime() {
        return this.deltaTime
      }
      createCanvas(CC, DC) {
        const lC = document.createElement("canvas");
        return lC.width = CC, lC.height = DC, lC
      }
      eCC(CC, DC) {
        var lC;
        return null !== (lC = this.resources.eCC.get(CC)) && void 0 !== lC ? lC : new hD(this.resources, CC, DC)
      }
      atlasArrays(CC) {
        return this.resources.atlasArrays(CC)
      }
    }
    class ML {
      constructor() {
        this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
      }
      copyFromView(CC) {
        this.fov = CC.fov, this.nearPlane = CC.near, this.farPlane = CC.far;
        const DC = CC.worldMatrix;
        for (let lC = 0; lC < 16; lC++)
          if (this.worldMatrix[lC] !== DC[lC]) return this.worldMatrix.set(DC), void this.worldMatrixVersion++
      }
    }
    class IL {
      constructor(CC, DC, lC, oC) {
        this.canvas = DC, this.options = lC, this.xoC = void 0, this.backendName = "WebGPU (Lite)", this.CDC = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new ML, this.lastFrameTime = 0, this.engine = void 0, this.mr = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.refusals = void 0, this.halted = !1, this.wc = null, this.firstTerrain = null, this.trialFrames = 0, this.install(CC);
        const {
          resources: aC,
          meshes: PC
        } = CC;
        this.resources = aC, this.particles = CC.particles, this.xoC = new dL(CC.engine, DC, oC, CC.device.limits, aC), (0, BC.D)({
          eK: CC => {
            TC(CC) && aC.textureSlot(CC)
          },
          loaded: CC => TC(CC) ? aC.textureLoaded(CC) : null,
          canvasUpdated: (CC, DC, lC) => {
            TC(CC) && aC.canvasUpdated(CC, DC, lC)
          }
        }), this.CDC = PC.CDC, this.modelMeshes = PC.modelMeshes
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
      install(CC) {
        this.engine = CC.engine, this.mr = CC.mr, this.sceneTask = CC.sceneTask, this.device = CC.device, this.liteTerrain = CC.terrain, this.meshes = CC.meshes, this.sunShadow = CC.sunShadow;
        const DC = new HC(CC.device.lost);
        this.refusals = DC, DC.deviceLost.then((() => {
          var DC;
          DC = CC.device, LD.add(DC)
        })), CC.mr.camera = this.camera
      }
      async rebuild() {
        var CC, DC, lC, oC, aC;
        const PC = await FL();
        this.halted = !0, this.liteTerrain.retire(), null === (CC = this.sunShadow) || void 0 === CC || CC.dispose(), this.xoC.detach();
        try {
          (0, OC.e)(this.engine)
        } catch (bC) {
          console.warn("Lite: disposing the lost device's engine threw", bC)
        }
        const AC = {
            width: this.xoC.renderWidth,
            height: this.xoC.renderHeight
          },
          KC = await JL(this.canvas, this.options, AC, PC),
          LC = ED(KC),
          vC = OL(LC);
        try {
          this.resources.rebind(KC, LC), this.particles.rebind(LC), this.CDC.dropSteady();
          const CC = {
              resources: this.resources,
              particles: this.particles,
              CDC: this.CDC,
              modelMeshes: this.modelMeshes
            },
            DC = await VL(KC, LC, this.options, CC),
            lC = vC();
          if (null !== lC) throw new Error(`WebGPU device lost while Lite was rebuilding (${lC.reason}): ${lC.message}`);
          const {
            r: oC,
            g: aC,
            b: PC
          } = this.mr.clearColor;
          this.install(DC), this.setClearColour(oC, aC, PC), this.xoC.rebind(KC)
        } catch (bC) {
          throw LC.destroy(), bC
        }
        return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (DC = this.wc) || void 0 === DC || DC.resize(), null === (lC = this.wc) || void 0 === lC || null === (oC = lC.sh) || void 0 === oC || null === (aC = oC.sZ) || void 0 === aC || aC.remeshForRendererRebuild(), {
          terrainDrawn: this.whenTerrainDrawn()
        }
      }
      whenTerrainDrawn() {
        return new Promise(((CC, DC) => {
          this.firstTerrain = {
            drawn: CC,
            failed: DC
          }
        }))
      }
      get castsEntitySunShadows() {
        var CC, DC;
        return null !== (CC = null === (DC = this.sunShadow) || void 0 === DC ? void 0 : DC.tracesEntities) && void 0 !== CC && CC
      }
      get sampleCount() {
        return this.engine.msaaSamples
      }
      attach(CC) {
        this.wc = CC, this.modelMeshes.attach(CC.model, CC.sceneMirror);
        const DC = CC.mr;
        this.setClearColour(DC.clearColor.r, DC.clearColor.g, DC.clearColor.b), DC.draw = () => {
          this.drawFrame(CC, DC)
        }
      }
      get Rc() {
        return !this.refusals.lost && !this.halted
      }
      render(CC) {
        if (this.Rc) {
          try {
            this.xoC.uZ(), CC.mr.render()
          } catch (DC) {
            throw this.refusals.frameFailed(DC), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(DC), this.firstTerrain = null), DC
          }
          this.refusals.frameDrawn(), this.trialFrames > 0 && this.trialFrames--
        }
      }
      lastFrameDrawCalls() {
        return this.engine.drawCallCount
      }
      describePendingWork() {
        var CC, DC, lC, oC;
        const aC = [...this.particles.describePendingWork(), ...null !== (CC = null === (DC = this.sunShadow) || void 0 === DC ? void 0 : DC.describePendingWork()) && void 0 !== CC ? CC : []],
          PC = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (lC = this.terrain.sceneDepth) && void 0 !== lC && lC.compiling ? 1 : 0) + (null !== (oC = this.terrain.shadowMask) && void 0 !== oC && oC.compiling ? 1 : 0);
        PC > 0 && aC.push(`${PC} Lite pipelines compiling`);
        const AC = this.terrain.buffersAwaitingVerdict;
        AC > 0 && aC.push(`${AC} Lite terrain buffers awaiting their out-of-memory verdict`);
        const KC = this.resources.texturesLoading;
        return KC > 0 && aC.push(`${KC} Lite textures loading`), aC
      }
      prepareTexture(CC) {
        return null !== this.resources.boundTexture(CC) || this.resources.textureFailed(CC)
      }
      drawFrame(CC, DC) {
        var lC, oC, aC, PC, AC, KC;
        const LC = RK(CC);
        this.camera.copyFromView(LC), this.setClearColour(LC.clearColour[0], LC.clearColour[1], LC.clearColour[2]), null === (lC = this.sunShadow) || void 0 === lC || lC.prepare(CC.sh, LC.eye, null !== (oC = CC.sh.yQ) && void 0 !== oC ? oC : null), this.terrain.prepare(CC, LC), null === (aC = this.terrain.sceneDepth) || void 0 === aC || aC.setPlanes(LC.near, LC.far), null === (PC = this.terrain.shadowMask) || void 0 === PC || PC.prepare(LC), aK(this.sceneTask), this.meshes.prepare(DC, LC, CC.model.earthSky, null !== (AC = CC.sh.yQ) && void 0 !== AC ? AC : null), this.particles.prepare(LC);
        const vC = performance.now();
        this.resources.flushUploads(), null === (KC = this.sunShadow) || void 0 === KC || KC.traceEntities(this.meshes);
        try {
          (0, JC.l)(this.engine, this.lastFrameTime > 0 ? vC - this.lastFrameTime : 0)
        } finally {
          this.resources.endUploadFrame()
        }
        this.lastFrameTime = vC, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(vC), this.firstTerrain = null)
      }
      setClearColour(CC, DC, lC) {
        const oC = this.mr.clearColor;
        oC.r = CC, oC.g = DC, oC.b = lC, oC.a = 1
      }
    }

    function eL(CC) {
      const DC = {};
      for (const lC in CC.limits) {
        const oC = CC.limits[lC];
        "number" === typeof oC && (DC[lC] = oC)
      }
      return DC
    }
    const qL = "WebGPU device lost while Lite was starting";
    async function tL(CC, DC) {
      const lC = await FL(),
        oC = lC.info,
        aC = {
          vendor: (null === oC || void 0 === oC ? void 0 : oC.vendor) || "unknown vendor",
          renderer: (null === oC || void 0 === oC ? void 0 : oC.architecture) || "unknown renderer",
          version: (null === oC || void 0 === oC ? void 0 : oC.description) || "unknown version"
        };
      CC.style.background = "black";
      const PC = await JL(CC, DC, DC.bufferSize, lC),
        AC = ED(PC),
        KC = OL(AC);
      try {
        const lC = new IL(await VL(PC, AC, DC, null), CC, DC, aC),
          oC = KC();
        if (null !== oC) {
          const {
            reason: CC,
            message: DC
          } = oC;
          throw Object.assign(new Error(`${qL} (${CC}): ${DC}`), {
            fallbackReason: qL
          })
        }
        return lC
      } catch (LC) {
        throw AC.destroy(), null === KC() ? LC : (0, oK.h)(LC, "device")
      }
    }
    async function FL() {
      const CC = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance"
      });
      if (!CC) throw (0, oK.h)(new Error("No WebGPU adapter"), "no_adapter");
      return CC
    }
    async function JL(CC, DC, lC, oC) {
      let aC;
      try {
        aC = await (0, JC.f)(CC, {
          msaaSamples: DC.poC ? 4 : 1,
          requiredLimits: eL(oC),
          alphaMode: "premultiplied"
        })
      } catch (AC) {
        throw (0, oK.h)(AC, "#47" === (null === (PC = AC) || void 0 === PC ? void 0 : PC.message) ? "no_adapter" : "device")
      }
      var PC;
      return null !== lC && (0, JC.p)(aC, lC.width, lC.height), aC
    }

    function OL(CC) {
      let DC = null;
      return CC.lost.then((CC => {
        DC = CC, console.error(`WebGPU device lost (${CC.reason}): ${CC.message}`)
      })), () => DC
    }
    async function VL(CC, DC, lC, oC) {
      var aC, PC;
      let {
        sceneDepth: AC,
        sunShadow: KC
      } = lC;
      const LC = (0, VC.b)(CC),
        vC = null !== (aC = null === oC || void 0 === oC ? void 0 : oC.resources) && void 0 !== aC ? aC : new CK(CC, DC),
        bC = new lL(DC),
        cC = new eA(DC, vC, (CC => function(CC, DC) {
          for (const oC of xD(CC)) {
            var lC;
            if (oC._targetSignature === DC) return null !== (lC = oC._sceneBG) && void 0 !== lC ? lC : null
          }
          return null
        }(LC, CC)), null === oC || void 0 === oC ? void 0 : oC.CDC, null === oC || void 0 === oC ? void 0 : oC.modelMeshes),
        hC = null !== (PC = null === oC || void 0 === oC ? void 0 : oC.particles) && void 0 !== PC ? PC : new TL(DC, vC);
      for (const rC of function(CC, DC, lC) {
          return [DC.opaqueRenderable, CC.opaqueRenderable, CC.skyLastRenderable, lC.renderable, DC.transparentRenderable, CC.transparentRenderable, CC.frontRenderable]
        }(cC, bC, hC)) RD(LC, rC);
      const kC = function(CC) {
        for (const DC of xD(CC))
          if ("mr" === DC.name) return DC;
        throw new Error("Lite: the scene has no render task named scene")
      }(LC);
      AC && bC.installSceneDepth(kC, CC);
      const QC = KC ? new EL(DC, KC.entities) : null;
      return bC.sunShadow = QC, QC && null !== KC && void 0 !== KC && KC.entities && (bC.shadowMask = new IK(DC, kC, CC, bC)), cC.sunShadow = QC, await (0, VC.d)(LC), {
        engine: CC,
        mr: LC,
        sceneTask: kC,
        device: DC,
        terrain: bC,
        meshes: cC,
        sunShadow: QC,
        resources: vC,
        particles: hC
      }
    }
  },
  38342: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      d: () => oC,
      e: () => hC,
      g: () => bC,
      h: () => yC,
      j: () => PC,
      l: () => KC,
      p: () => LC,
      r: () => AC,
      t: () => rC,
      v: () => kC,
      x: () => QC
    });
    const oC = 3,
      aC = 0,
      PC = 1,
      AC = 2,
      KC = {
        uniform: 3,
        Yh: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      LC = 10,
      vC = "BloxdPackInputs",
      bC = "bloxdPackInputs",
      cC = [{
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
      hC = 80;

    function kC() {
      const CC = cC.map((CC => {
        let {
          name: DC,
          type: lC
        } = CC;
        return `    ${DC}: ${lC},\n`
      })).join("");
      return `struct ${vC} {\n${CC}}\n@group(${oC}) @binding(${aC}) var<uniform> ${bC}: ${vC};\n`
    }

    function QC(CC, DC) {
      const lC = new DataView(CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, hC),
        [oC, aC, PC, AC, KC, LC] = cC;
      lC.setFloat32(oC.offset, DC.seconds, !0), lC.setUint32(aC.offset, DC.lit ? 1 : 0, !0);
      for (let vC = 0; vC < 3; vC++) lC.setInt32(PC.offset + 4 * vC, DC.renderOffset[vC], !0), lC.setFloat32(AC.offset + 4 * vC, DC.ODC[vC], !0), lC.setFloat32(KC.offset + 4 * vC, DC.eyePosition[vC], !0), lC.setFloat32(LC.offset + 4 * vC, DC.shadowDirection[vC], !0)
    }

    function rC(CC) {
      const DC = new Uint32Array(Math.max(1, CC.length));
      return CC.forEach(((CC, lC) => {
        let {
          id: oC,
          rotation: aC
        } = CC;
        DC[lC] = 65535 & oC | (3 & aC) << 16
      })), DC
    }
    const yC = {
      off: 0,
      strict: 1,
      allow: 2
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);