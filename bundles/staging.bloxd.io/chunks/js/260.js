export const id = 260;
export const ids = [260];
export const modules = {
  55274: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Oe,
      g: () => Qe,
      h: () => Ne,
      j: () => ge
    });
    var Be = Pe(39666),
      fe = Pe(41314),
      Ee = Pe(41309);

    function Ne(ee, Me, Pe, Be) {
      const fe = Ee.r;
      Me.fill(0), ee.gravity.toArray(Me, fe.gravity), ee.colorDead.toArray(Me, fe.colorDead), Pe[fe.ramp] = ee.useRampGradients ? 1 : 0;
      const Ne = ee.getColorGradients(),
        Qe = ke(ee, Ne, "colour", Be);
      Pe[fe.colorCount] = Qe;
      for (let Ee = 0; Ee < Qe; Ee++) {
        var Fe;
        const ee = Ne[ie(Ne, Ee)];
        Me[fe.colorPositions + Ee] = ee.gradient, ee.color1.toArray(Me, fe.color1 + 4 * Ee), (null !== (Fe = ee.color2) && void 0 !== Fe ? Fe : ee.color1).toArray(Me, fe.color2 + 4 * Ee)
      }
      const ge = ee.getVelocityGradients(),
        Ue = ke(ee, ge, "SO", Be);
      Pe[fe.velocityCount] = Ue;
      for (let Ee = 0; Ee < Ue; Ee++) ue(Me, fe.SO + 4 * Ee, ge[ie(ge, Ee)]);
      const Ke = ee.useRampGradients ? ee.getColorRemapGradients() : null,
        de = ke(ee, Ke, "colour remap", Be);
      Pe[fe.remapCount] = de;
      for (let Ee = 0; Ee < de; Ee++) ue(Me, fe.remap + 4 * Ee, Ke[ie(Ke, Ee)])
    }

    function Qe() {
      return {
        key: [],
        texels: new Uint8Array(4 * Ee.h)
      }
    }
    const Fe = [];

    function ge(ee, Me) {
      return Ue(ee, Fe), !Re(Fe, Me.key) && (Me.key.length = 0, Me.key.push(...Fe), Me.key.length > 0 && function(ee, Me) {
        for (let Pe = 0; Pe < Ee.h; Pe++) fe.i.GetCurrentGradient(Pe / Ee.h, ee, ((ee, Me, Pe) => {
          Be.Color3.LerpToRef(ee.color, Me.color, Pe, Ke)
        })), Me[4 * Pe] = 255 * Ke.r, Me[4 * Pe + 1] = 255 * Ke.g, Me[4 * Pe + 2] = 255 * Ke.b, Me[4 * Pe + 3] = 255
      }(ee.getRampGradients(), Me.texels), !0)
    }

    function Ue(ee, Me) {
      Me.length = 0;
      const Pe = ee.useRampGradients ? ee.getRampGradients() : null;
      if (null !== Pe && void 0 !== Pe && Pe.length) {
        Me.push(Pe.length);
        for (const ee of Pe) Me.push(ee.gradient, ee.color.r, ee.color.g, ee.color.b)
      }
    }
    const Ke = new Be.Color3;

    function ke(ee, Me, Pe, Be) {
      return Me ? Me.length > Ee.b ? (Be(`particleStops:${Pe}`, `GPU particles use the first 2 and last ${Ee.b-2} of more than ${Ee.b} ${Pe} gradient stops (${ee.name})`), Ee.b) : Me.length : 0
    }

    function ie(ee, Me) {
      return Me < 2 || ee.length <= Ee.b ? Me : ee.length - Ee.b + Me
    }
    const de = new Float32Array(Ee.l),
      me = new Uint32Array(de.buffer);

    function Oe(ee, Me, Pe) {
      return Ne(ee, de, me, Pe), Me && Re(me, Me) ? null : me.slice()
    }

    function Re(ee, Me) {
      if (ee.length !== Me.length) return !1;
      for (let Pe = 0; Pe < ee.length; Pe++)
        if (ee[Pe] !== Me[Pe]) return !1;
      return !0
    }

    function ue(ee, Me, Pe) {
      var Be;
      ee[Me] = Pe.gradient, ee[Me + 1] = Pe.factor1, ee[Me + 2] = null !== (Be = Pe.factor2) && void 0 !== Be ? Be : Pe.factor1
    }
  },
  43944: (ee, Me, Pe) => {
    function Be(ee, Me, Pe) {
      const Be = Me * Me * 4,
        fe = ee[0].layers,
        Ee = fe * (ee.length - 1) + ee[ee.length - 1].layers,
        Ne = new Uint8Array(Ee * Be);
      ee.forEach(((Me, Pe) => {
        const Ee = Pe + 1 < ee.length ? Math.min(Me.layers, fe) : Me.layers;
        Ne.set(new Uint8Array(Me.pixels.buffer, Me.pixels.byteOffset, Ee * Be), Pe * fe * Be)
      }));
      const Qe = Math.max(1, Math.min(Ee, Pe || Ee));
      if (Qe === Ee) return [{
        pixels: Ne,
        layers: Ee
      }];
      const Fe = [];
      for (let ge = 0; ge < Ee; ge += Qe) {
        const ee = Math.min(Ee, ge + Qe);
        Fe.push({
          pixels: Ne.slice(ge * Be, ee * Be),
          layers: ee - ge
        })
      }
      return Fe
    }
    Pe.d(Me, {
      c: () => Be,
      f: () => Ee
    });
    const fe = new WeakMap;

    function Ee(ee, Me, Pe) {
      var Be, Ee;
      const Ne = null !== (Be = fe.get(ee)) && void 0 !== Be ? Be : new Map;
      fe.set(ee, Ne);
      const Qe = null !== (Ee = Ne.get(Me[0])) && void 0 !== Ee ? Ee : [];
      Ne.set(Me[0], Qe);
      const Fe = Qe.find((ee => ee.urls.length === Me.length && ee.urls.every(((ee, Pe) => ee === Me[Pe]))));
      if (Fe) return Fe.built;
      const ge = {
        urls: [...Me],
        built: Pe()
      };
      return Qe.push(ge), ge.built.catch((() => {
        Qe.splice(Qe.indexOf(ge), 1)
      })), ge.built
    }
  },
  55265: (ee, Me, Pe) => {
    function Be() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Me = new Set;
      return (Pe, Be) => {
        Me.has(Pe) || (Me.add(Pe), console.warn(ee + Be))
      }
    }
    Pe.d(Me, {
      d: () => Be
    })
  },
  55323: (ee, Me, Pe) => {
    Pe.d(Me, {
      createLiteRendererAsync: () => zU,
      liteBabylonBackend: () => Ce,
      setPipelineFailureHook: () => QM
    });
    var Be = Pe(39666),
      fe = Pe(39990),
      Ee = Pe(40388),
      Ne = Pe(39730),
      Qe = Pe(40397);
    class Fe extends Qe.e {
      constructor() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        super(...Me), this.color = new Be.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: Me[0].oW().getUniqueId(),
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
          needAlphaBlendingForMesh: ee => ee.visibility < 1 || ee.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const ge = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      Ue = ee => 1 << ge.indexOf(ee),
      Ke = Ue("VERTEXCOLOR"),
      ke = Ue("INSTANCES"),
      ie = Ue("THIN_INSTANCES"),
      de = Ue("INSTANCESCOLOR"),
      me = Ue("FOG"),
      Oe = Ue("LITE_FRONT_LAYER");

    function Re(ee, Me, Pe, Be) {
      let fe = 0;
      return ee.isVerticesDataPresent("color") && (fe |= Ke), "none" !== Me && (fe |= ke), "thin" === Me && (fe |= ie, ee.isVerticesDataPresent("instanceColor") && (fe |= de)), Be.fogEnabled && ee.applyFog && 0 !== Be.fogMode && (fe |= me), Pe >= 1 && (fe |= Oe), fe
    }

    function ue(ee, Me) {
      ee.updateColor4("color", Me.color, Me.alpha)
    }
    var Ze = Pe(40327),
      Se = Pe(39804);
    var re = Pe(39738),
      Ie = Pe(39686),
      De = Pe(40307),
      be = Pe(40318),
      ve = Pe(39712),
      ne = Pe(39721),
      Ae = Pe(39734);
    const ae = Ie.d.GLSL;
    class oe {
      constructor(ee, Me) {
        this.name = ee, this.PO = Me, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.zW = {
          addOnce: ee => {
            this.disposers.push(ee)
          }
        }, this.uniqueId = Me.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      oW() {
        return this.PO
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
      needAlphaBlendingForMesh(ee) {
        return (0, ve.fb)(this.model, ee.visibility, ee.hasVertexAlpha)
      }
      needAlphaTestingForMesh(ee) {
        return (0, ve.gb)(this.model, ee.visibility, ee.hasVertexAlpha)
      }
      dispose() {
        (0, Se.i)(this);
        for (const ee of this.disposers.splice(0)) ee()
      }
      get model() {
        return (0, ve.pb)(this)
      }
    }
    const we = new WeakSet;

    function Je(ee) {
      return we.has(ee)
    }

    function Xe(ee) {
      we.add(ee)
    }
    const le = {
      create: (ee, Me) => ((0, re.l)(ee, new oe(ee.name, Me)), ne.b.defines()),
      write: () => {},
      addFeature: (ee, Me) => {
        const Pe = ee.mirror;
        Me.feature === be.i && Me.state.dirLightCount > 0 && (ee.disableLighting = !0, (0, ve.mb)(ee)), "BLOXD_LIGHTING" in Me.defines && (0, Se.g)(Pe), Me.feature === De.k && ((0, Ze.i)(Me.state, ae), function(ee, Me) {
          const Pe = ee.oW().xd();
          setTimeout((() => {
            Pe.atlasArrays(Me.sources).then((Pe => {
              (0, Ze.e)(ee, Me, Pe.map((ee => ({
                atlas: ee,
                layers: ee.layers
              }))), Pe[0].layerWidth, ae)
            })).catch((ee => {
              console.error("Failed to build the atlas's texture arrays", ee)
            }))
          }))
        }(Pe, Me.state))
      },
      texture: (ee, Me, Pe) => {
        let {
          data: Be,
          sets: fe
        } = Pe;
        var Ee;
        (Xe(ee), Be) && (ee.uvSet = null !== (Ee = null === fe || void 0 === fe ? void 0 : fe.coordinatesIndex) && void 0 !== Ee ? Ee : 0, (0, re.V)(ee.matrix, null !== fe && void 0 !== fe ? fe : {}))
      },
      cube: Xe,
      canvas: (ee, Me, Pe) => {
        let {
          width: Be,
          height: fe,
          mipmaps: Ee,
          samplingMode: Ne = Ae.f.trilinear,
          hasAlpha: Qe = !1,
          wrap: Fe = Ae.c.clamp
        } = Pe;
        const ge = function(ee) {
            return ee.getContext("2d", {
              willReadFrequently: !0
            }), ee
          }(ee.xd().createCanvas(Be, fe)),
          Ue = new Ae.h("2d", {
            kind: "canvas",
            width: Be,
            height: fe,
            canvas: ge
          }, {
            samplingMode: Ne,
            wrapU: Fe,
            wrapV: Fe,
            noMipmap: !Ee,
            invertY: !0
          });
        return Ue.hasAlpha = Qe, Xe(Ue), Ue
      }
    };
    var Ge = Pe(39822),
      Ve = Pe(39579);
    class ye {
      constructor(ee, Me, Pe) {
        this.engine = ee, this.clearColor = Me, this.ambientColor = Pe, this.onBeforeRenderObservable = new Ve.d, this.onBeforeCameraRenderObservable = new Ve.d, this.onAfterRenderObservable = new Ve.d, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.GJ = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      xd() {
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
      addPendingData(ee) {
        this.pending.push(ee)
      }
      removePendingData(ee) {
        const Me = this.pending.indexOf(ee); - 1 !== Me && this.pending.splice(Me, 1)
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

    function Le() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const Ce = {
      Vfe: Le,
      qFe: (ee, Me) => {
        const Pe = new ye(ee.engine, Be.d.FromArray(Me.clearColor), Be.Color3.FromArray(Me.ambientColor));
        (0, Ne.c)(le, Pe), ee.PO = Pe,
          function(ee, Me) {
            const Pe = Object.assign((0, Ge.h)(ee, "camera"), {
              layerMask: 268435455
            });
            ee.model.nodes.setWorldSource(Pe.row, ee.model.view.worldMatrix), ee.camera = Me.activeCamera = Pe
          }(ee, Pe), (0, fe.g)(ee, ((ee, Me, Pe) => (0, Ee.k)(ee, Me, Pe, Qe.e)))
      },
      YFe: () => {},
      setBabylonFog: () => {},
      pFe: Le,
      tFe: () => {},
      linesFromArrays: (ee, Me, Pe) => (0, Ee.k)(ee, Me, Pe, Fe),
      BO: () => {},
      hFe: Le
    };
    var We = Pe(55381),
      Ye = Pe(55391),
      Te = Pe(55401);
    class xe {
      constructor(ee) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const Me = new Promise((ee => {
          this.refused = ee
        }));
        this.deviceLost = Promise.race([ee, Me]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(ee) {
        (function(ee) {
          const {
            name: Me,
            message: Pe
          } = null !== ee && void 0 !== ee ? ee : {};
          return "InvalidStateError" === Me && "string" === typeof Pe && Pe.startsWith("GPUDevice.")
        })(ee) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: ee.message,
          framesRefused: !0
        }))
      }
    }
    var He = Pe(43944),
      qe = Pe(41330);

    function ze(ee) {
      return Math.max(4, 4 * Math.ceil(ee / 4))
    }

    function pe(ee, Me, Pe, Be) {
      const fe = ee.createBuffer({
        label: Be,
        size: ze(Me.byteLength),
        usage: Pe,
        mappedAtCreation: !0
      });
      return new Uint8Array(fe.getMappedRange(), 0, Me.byteLength).set(new Uint8Array(Me.buffer, Me.byteOffset, Me.byteLength)), fe.unmap(), fe
    }

    function ce(ee, Me) {
      return Math.floor(Math.log2(Math.max(ee, Me))) + 1
    }

    function je(ee, Me, Pe, Be, fe, Ee) {
      const Ne = ee.createTexture({
          label: Ee,
          size: {
            width: Pe,
            height: Be,
            depthOrArrayLayers: fe
          },
          format: "rgba8unorm",
          mipLevelCount: ce(Pe, Be),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        Qe = (Me, Pe, Be, Ee) => {
          ee.queue.writeTexture({
            texture: Ne,
            mipLevel: Pe
          }, Me, {
            bytesPerRow: 4 * Be,
            rowsPerImage: Ee
          }, {
            width: Be,
            height: Ee,
            depthOrArrayLayers: fe
          })
        };
      Qe(Me, 0, Pe, Be);
      let Fe = 1;
      for (const ge of function*(ee, Me, Pe, Be) {
          let fe = ee,
            Ee = Me,
            Ne = Pe;
          for (; Ee > 1 || Ne > 1;) {
            const ee = Math.max(1, Ee >> 1),
              Me = Math.max(1, Ne >> 1),
              Pe = new Uint8Array(ee * Me * Be * 4),
              Qe = 4 * Ee;
            let Fe = 0;
            for (let ge = 0; ge < Be; ge++) {
              const Be = ge * Qe * Ne;
              for (let ge = 0; ge < Me; ge++) {
                const Me = Be + Math.min(2 * ge, Ne - 1) * Qe,
                  Ue = Be + Math.min(2 * ge + 1, Ne - 1) * Qe;
                for (let Be = 0; Be < ee; Be++) {
                  const ee = 4 * Math.min(2 * Be, Ee - 1),
                    Ne = 4 * Math.min(2 * Be + 1, Ee - 1);
                  for (let Be = 0; Be < 4; Be++) Pe[Fe++] = fe[Me + ee + Be] + fe[Me + Ne + Be] + fe[Ue + ee + Be] + fe[Ue + Ne + Be] + 2 >> 2
                }
              }
            }
            yield {
              data: Pe,
              width: ee,
              height: Me
            }, fe = Pe, Ee = ee, Ne = Me
          }
        }(Me, Pe, Be, fe)) Qe(ge.data, Fe++, ge.width, ge.height);
      return Ne
    }
    const se = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function he(ee) {
      if (ee.startsWith("data:")) {
        const Me = ee.search(/[;,]/);
        return `data:${Me>5?ee.slice(5,Me):""} URL of ${ee.length} characters`
      }
      return ee.length > 80 ? `${ee.slice(0,80)}...` : ee
    }
    async function te(ee) {
      const Me = await fetch(ee);
      if (!Me.ok) throw new Error(`${he(ee)}: ${Me.status} ${Me.statusText}`);
      return createImageBitmap(await Me.blob(), se)
    }
    async function eM(ee) {
      const Me = await te(ee),
        Pe = new OffscreenCanvas(Me.width, Me.height),
        Be = Pe.getContext("2d", {
          willReadFrequently: !0
        });
      if (!Be) throw new Error("No 2D context to decode an image");
      Be.drawImage(Me, 0, 0);
      const {
        data: fe
      } = Be.getImageData(0, 0, Me.width, Me.height);
      return Me.close(), {
        pixels: new Uint8Array(fe.buffer, fe.byteOffset, fe.byteLength),
        width: Pe.width,
        height: Pe.height
      }
    }

    function MM(ee, Me) {
      return (0, He.f)(ee, Me.urls, (async () => {
        const Pe = await Promise.all(Me.urls.map((async (ee, Pe) => {
            var Be, fe, Ee, Ne, Qe;
            return null !== (Ne = null !== (fe = null === (Ee = Me.pixels) || void 0 === Ee ? void 0 : Ee[Pe]) && void 0 !== fe ? fe : null, Qe = Me.layerWidth, Be = null !== Ne && void 0 !== Ne && Ne.byteLength && Qe && Ne.byteLength % (Qe * Qe * 4) === 0 ? {
              pixels: Ne,
              layerWidth: Qe,
              layers: Ne.byteLength / (Qe * Qe * 4)
            } : null) && void 0 !== Be ? Be : await async function(ee) {
              const {
                pixels: Me,
                width: Pe
              } = await eM(ee);
              return {
                pixels: Me,
                layerWidth: Pe,
                layers: Me.byteLength / (Pe * Pe * 4)
              }
            }(ee)
          }))),
          Be = Pe[0].layerWidth;
        return (0, He.c)(Pe, Be, ee.limits.maxTextureArrayLayers).map(((Pe, fe) => {
          let {
            pixels: Ee,
            layers: Ne
          } = Pe;
          return {
            texture: je(ee, Ee, Be, Be, Ne, `atlas-${fe}-${he(Me.urls[0])}`),
            layerWidth: Be,
            layers: Ne
          }
        }))
      }))
    }
    const PM = new Map([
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
      BM = new Map([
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

    function fM(ee) {
      for (const Me of (0, qe.j)(ee))
        if (!BM.has((0, qe.h)(Me))) return !1;
      return !0
    }

    function EM(ee) {
      const Me = BM.get(ee);
      if (!Me) return null;
      const [Pe, Be, fe] = Me;
      return {
        srcFactor: PM.get(Pe),
        dstFactor: PM.get(Be),
        operation: fe
      }
    }
    let NM = null;

    function QM(ee) {
      NM = ee
    }
    const FM = new WeakSet;

    function gM(ee) {
      return FM.has(ee)
    }

    function UM(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var Ee;
      gM(ee) || (null === (Ee = NM) || void 0 === Ee || Ee(Me, Pe, Be, fe))
    }
    class KM {
      constructor(ee) {
        this.resources = ee, this.matrixKey = {
          TK: 0
        }, this.attributesKey = {
          TK: 0
        }, this.inputs = Object.create(null);
        for (let Me = 0; Me < 4; Me++) this.inputs[`world${Me}`] = new dM(this.matrixKey, 16 * Me, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(ee, Me) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, ee, !0), Me && this.resources.vertexBufferCreated(this.attributesKey, Me, !0)
      }
    }
    class kM extends KM {
      constructor(ee, Me, Pe) {
        super(ee), this.mesh = Me, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const Be = this.inputs;
        let fe = 0;
        for (const {
            size: Ne
          }
          of Pe) fe += Ne;
        for (const {
            name: Ne,
            offset: Qe,
            size: Fe,
            type: ge
          }
          of Pe) Be[Ne] = new dM(this.attributesKey, 4 * Qe, 4 * fe, Fe, !0, ge);
        this.rowStride = fe, ee.OMe.set(Me, this);
        const Ee = Me.isVerticesDataPresent;
        Me.isVerticesDataPresent = (ee, Pe) => ee in Be || Ee.call(Me, ee, Pe)
      }
      attach(ee, Me) {
        this.matrices = ee, this.attributes = Me, this.bind(ee, Me), this.mirror(ee, ee.length, ee.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      cMe(ee) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, ee ? 64 * ee : void 0)
      }
      jMe() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(ee, Me) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * ee, 16 * Me)
      }
      attributeRows(ee, Me) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, ee * this.rowStride, Me * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(ee, Me, Pe) {
        const Be = this.mesh._thinInstanceDataStorage;
        Be.matrixData = ee, Be.matrixBufferSize = Me, Be.worldMatrices = null, Be.instancesCount = Pe
      }
    }
    class iM extends KM {
      constructor(ee, Me, Pe) {
        var Be, fe, Ee, Ne;
        super(ee), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (Be = null === Pe || void 0 === Pe ? void 0 : Pe.interleavedKinds) && void 0 !== Be ? Be : null, this.offsets = null !== (fe = null === Pe || void 0 === Pe ? void 0 : Pe.interleavedOffsets) && void 0 !== fe ? fe : [], this.rowStride = null !== (Ee = null === Pe || void 0 === Pe ? void 0 : Pe.interleavedRowStride) && void 0 !== Ee ? Ee : 0, null === (Ne = this.layout) || void 0 === Ne || Ne.forEach(((ee, Me) => {
          this.inputs[ee] = new dM(this.attributesKey, 4 * this.offsets[Me], 4 * this.rowStride, Pe.strides[ee])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), ee.batchUploads.set(Me, this), Me.zW.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(ee) {
        const Me = this.packedBatch;
        return Me.renderSelf ? 0 === ee ? this.packedSource : Me.instances[ee - 1] : Me.instances[ee]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(ee, Me, Pe, Be) {
        const fe = (Me.renderSelf ? 1 : 0) + Me.rows.length;
        if (this.frame = Be, this.count = fe, this.packedSource = ee, this.packedBatch = Me, 0 === fe) return;
        if (ee.getWorldMatrix(), 16 * fe > this.matrices.length) {
          let ee = this.matrices.length / 16;
          for (; ee < fe;) ee *= 2;
          this.matrices = new Float32Array(16 * ee), this.attributes &&= new Float32Array(ee * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let Ee = 0;
        Me.renderSelf && this.packRow(Ee++, ee, Me.row, Pe);
        for (let Ne = 0; Ne < Me.rows.length; Ne++) this.packRow(Ee++, Me.instances[Ne], Me.rows[Ne], Pe);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * fe), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, fe * this.rowStride)
      }
      packRow(ee, Me, Pe, Be) {
        const fe = this.matrices;
        if (Pe < 0) fe.set(Me.getWorldMatrix().m, 16 * ee);
        else
          for (let ge = 0; ge < 16; ge++) fe[16 * ee + ge] = Be[16 * Pe + ge];
        const Ee = this.attributes;
        if (!Ee) return;
        const Ne = Me.VY,
          Qe = this.layout;
        for (let ge = 0; ge < Qe.length; ge++) {
          var Fe;
          const Me = null !== (Fe = Ne[Qe[ge]]) && void 0 !== Fe ? Fe : 0,
            Pe = ee * this.rowStride + this.offsets[ge];
          Me.toArray ? Me.toArray(Ee, Pe) : Me.copyToArray ? Me.copyToArray(Ee, Pe) : Ee[Pe] = Me
        }
      }
    }
    class dM {
      constructor(ee, Me, Pe, Be) {
        let fe = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = ee, this.byteOffset = Me, this.byteStride = Pe, this.size = Be, this.instanced = fe, this.type = Ee, this.normalized = Ne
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
    const mM = "CANVAS_ALPHA_ONE",
      OM = `override ${mM}: bool = false;`,
      RM = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function uM(ee, Me, Pe) {
      var Be;
      let fe = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : RM;
      const Ne = null !== (Be = Me._colorFormat) && void 0 !== Be ? Be : "bgra8unorm",
        Qe = fe ? 15 : 0;
      return Pe ? {
        ...ee,
        targets: [{
          format: Ne,
          blend: {
            color: Pe,
            alpha: Ee
          },
          writeMask: Qe
        }]
      } : {
        ...ee,
        constants: {
          ...ee.constants,
          [mM]: 1
        },
        targets: [{
          format: Ne,
          writeMask: Qe
        }]
      }
    }

    function ZM(ee, Me) {
      ee._renderables.push(Me)
    }

    function SM(ee) {
      return ee._device
    }

    function rM(ee) {
      var Me, Pe;
      return null !== (Me = null === (Pe = ee._frameGraph) || void 0 === Pe ? void 0 : Pe._tasks) && void 0 !== Me ? Me : []
    }

    function IM(ee) {
      return ee._currentEncoder
    }

    function DM(ee) {
      return ee.createBindGroupLayout({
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
    const bM = "greater-equal",
      vM = 2e5,
      nM = 1e5,
      AM = new WeakMap;

    function aM(ee, Me) {
      let Pe = AM.get(ee);
      if (!Pe) {
        Pe = {
          module: ee.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, AM.set(ee, Pe)
      }
      const Be = `${Me._colorFormat}|${Me._depthStencilFormat}|${Me._sampleCount}`;
      let fe = Pe.pipelines.get(Be);
      if (!fe) {
        var Ee;
        const {
          module: Ne
        } = Pe;
        fe = ee.createRenderPipeline({
          label: `placeholder ${Be}`,
          layout: ee.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: Ne,
            entryPoint: "v"
          },
          fragment: {
            module: Ne,
            entryPoint: "f",
            targets: [{
              format: null !== (Ee = Me._colorFormat) && void 0 !== Ee ? Ee : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: Me._depthStencilFormat ? {
            format: Me._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: Me._sampleCount
          }
        }), Pe.pipelines.set(Be, fe)
      }
      return fe
    }

    function oM(ee, Me, Pe) {
      const Be = Me.eye,
        fe = Me.viewMatrix;
      ee[0] = Be[0] + fe[2] * Pe, ee[1] = Be[1] + fe[6] * Pe, ee[2] = Be[2] + fe[10] * Pe
    }
    var wM = Pe(40451),
      JM = Pe(55265),
      XM = Pe(39693),
      lM = Pe(38744),
      GM = Pe(41356);
    const VM = Math.PI,
      yM = VM / 1.95,
      LM = [5e-4 / 94, 125e-7, 5e-4 / 18],
      CM = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((ee => {
        let [Me, Pe] = ee;
        return .434 * VM * Math.pow(2 * VM / Me, 2) * Pe
      }));

    function WM(ee, Me, Pe) {
      const {
        up: Be,
        mieDirectionalG: fe
      } = ee, Ee = 1 - xM(1 - Math.exp(Me[1] / 45e4), 0, 1), Ne = ee.rayleigh - (1 - Ee), Qe = Math.hypot(Me[0], Me[1], Me[2]), Fe = Qe > 0 ? 1 / Qe : 0, ge = Pe.sunDir;
      for (let ie = 0; ie < 3; ie++) ge[ie] = Me[ie] * Fe;
      const Ue = ge[0] * Be[0] + ge[1] * Be[1] + ge[2] * Be[2],
        Ke = 1e3 * Math.max(0, 1 - Math.exp(-(yM - Math.acos(xM(Ue, -1, 1))) / 1.5));
      Pe.sunE = Ke;
      const ke = .2 * ee.turbidity * 1e-17 * ee.mieCoefficient;
      for (let ie = 0; ie < 3; ie++) {
        const ee = LM[ie] * Ne,
          Me = CM[ie] * ke,
          Be = Ke / (ee + Me);
        Pe.inScatterR[ie] = ee * Be, Pe.inScatterM[ie] = Me * Be, Pe.extinctionBeta[ie] = 8400 * ee + 1250 * Me
      }
      return Pe.sunsetMix = xM(Math.pow(1 - Ue, 5), 0, 1), Pe.sunDiscE = 19e3 * Ke, Pe.mieScale = (1 - fe * fe) / (4 * VM), Pe.mieBase = 1 + fe * fe, Pe.mieSlope = 2 * fe, Pe
    }
    const YM = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const TM = 1 / function(ee) {
      const {
        A: Me,
        B: Pe,
        C: Be,
        D: fe,
        E: Ee,
        F: Ne
      } = YM;
      return (ee * (Me * ee + Be * Pe) + fe * Ee) / (ee * (Me * ee + Pe) + fe * Ne) - Ee / Ne
    }(1e3);

    function xM(ee, Me, Pe) {
      return Math.min(Math.max(ee, Me), Pe)
    }
    const HM = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      qM = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${HM};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      zM = qM.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function pM(ee, Me) {
      return Me ? `${Me}${ee[0].toUpperCase()}${ee.slice(1)}` : ee
    }

    function cM(ee) {
      return qM.replace(new RegExp(`\\b(${zM.join("|")})\\b`, "g"), (Me => pM(Me, ee)))
    }

    function jM(ee, Me, Pe) {
      return {
        position: Me,
        exposure: `${ee}.exposure`,
        turbidity: `${ee}.turbidity`,
        rayleigh: `${ee}.rayleigh`,
        zenithOffset: `${ee}.zenithOffset`,
        tint: Pe
      }
    }
    const sM = [128, 64],
      hM = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function tM(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !Be;
      const Ee = ee => pM(ee, Be),
        {
          position: Ne,
          exposure: Qe,
          turbidity: Fe,
          rayleigh: ge,
          zenithOffset: Ue,
          tint: Ke
        } = Me,
        ke = `let radiance = ${Ee("earthSkyRadiance")}(${Ee("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${Ue}), ${ee}.sun, ${ee}.up, ${Fe}, ${ge}, ${ee}.mieStrength, ${ee}.mieFocus));`;
      if (!fe) return `\tlet toSky = ${Ne} - ${ee}.viewFrom;\n\t${ke}\n\t${Pe} = ${Ee("earthSkyColour")}(radiance, ${Qe}) * ${Ke};\n`;
      const [ie, de] = sM, {
        texture: me,
        sampler: Oe
      } = !0 === fe ? hM : fe;
      return `\tlet toSky = ${Ne} - ${ee}.viewFrom;\n\tlet cosTheta = dot(toSky, ${ee}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${Ue};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${ee}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${me}, ${Oe}, (uv * vec2f(${ie-1}.0, ${de-1}.0) + 0.5) / vec2f(${ie}.0, ${de}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${Ee("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${ke}\n\t\tlutColour = ${Ee("earthSkyColour")}(radiance, ${Qe});\n\t}\n\t${Pe} = lutColour * ${Ke};\n`
    }

    function eP(ee, Me) {
      return `fn ${ee}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${Me}.y;\n\tlet fogEnd = ${Me}.z;\n\tlet fogDensity = ${Me}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${Me}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${Me}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${Me}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var MP = Pe(7852);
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

    function BP(ee, Me) {
      const Pe = new Map;
      let Be = 0;
      const fe = [],
        Ee = [],
        Ne = [];
      for (const ge of Me) {
        var Qe, Fe;
        const Me = null !== (Qe = ge.type.trim().split(/\s+/).pop()) && void 0 !== Qe ? Qe : ge.type,
          Ue = PP.get(Me);
        if (!Ue) throw new Error(`Lite: no uniform layout for ${ge.name}: ${ge.type}`);
        const Ke = null !== (Fe = ge.arraySize) && void 0 !== Fe ? Fe : 0,
          ke = Ke ? 4 : Ue.align;
        Be = Math.ceil(Be / ke) * ke;
        const ie = Ke ? 4 * Math.ceil(Ue.floats / 4) : Ue.floats;
        if (Pe.set(ge.name, {
            offset: Be,
            floats: Ue.floats,
            arraySize: Ke,
            stride: ie
          }), Ke && Ue.floats <= 2) {
          const Me = `${ee}_${Ne.length}_strided`;
          Ee.push(`struct ${Me} {\n\t@size(16) el: ${Ue.wgsl},\n}`), Ne.push(ge.name), fe.push(`\t@align(16) ${ge.name}: array<${Me}, ${Ke}>,`)
        } else Ke ? fe.push(`\t@align(16) ${ge.name}: array<${Ue.wgsl}, ${Ke}>,`) : fe.push(`\t${ge.name}: ${Ue.wgsl},`);
        Be += Ke ? ie * Ke : Ue.floats
      }
      return {
        slots: Pe,
        floats: Math.max(4, 4 * Math.ceil(Be / 4)),
        wgsl: `${Ee.join("\n")}\nstruct ${ee} {\n${fe.join("\n")}\n}\n`,
        stridedArrays: Ne
      }
    }
    const fP = [{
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
      EP = "BloxdSpSkyUniforms",
      NP = [{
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
      }, ...fP],
      QP = BP(EP, [...NP, {
        name: "sunDir",
        type: "vec3"
      }]),
      FP = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      gP = 0,
      UP = 1,
      KP = 2,
      kP = "bloxdSpSky",
      iP = "bloxdSpScatter",
      dP = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function mP(ee, Me) {
      const Pe = `${lM.g}.lit != 0u`,
        Be = {
          ...Me,
          luminance: `${ee}.exposure`,
          turbidity: `${ee}.turbidity`,
          rayleigh: `${ee}.rayleigh`,
          yCameraOffset: `${ee}.zenithOffset.y`,
          fogColour: `${ee}.fogColour`,
          sunOpacity: `${ee}.sunOpacity`,
          moonOpacity: `${ee}.moonOpacity`,
          starOpacity: `${ee}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${ee}.skyLightColour, ${Pe})`,
          ambientLightColour: `select(vec3f(1.0), ${ee}.ambientLightColour, ${Pe})`
        };
      return `BloxdSkyIn(${dP.map((ee=>Be[ee])).join(", ")})`
    }

    function OP(ee, Me, Pe) {
      const Be = function(ee, Me) {
          return {
            position: `${ee}.position`,
            exposure: `${ee}.luminance`,
            turbidity: `${ee}.turbidity`,
            rayleigh: `${ee}.rayleigh`,
            zenithOffset: `vec3f(${Me}.zenithOffset.x, ${ee}.yCameraOffset, ${Me}.zenithOffset.z)`,
            tint: `${ee}.tint`
          }
        }("bloxdSpIn", ee),
        fe = jM(ee, Be.position, Be.tint),
        Ee = Object.keys(Be).filter((ee => Be[ee] !== fe[ee])).map((ee => `all(vec3f(${Be[ee]}) == vec3f(${fe[ee]}))`)),
        Ne = tM(ee, fe, "let bloxdSpPlain", !0 === Pe ? "" : Me, Pe);
      return `fn ${MP.e}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${Ee.join(" && ")}) {\n${Ne.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${tM(ee,Be,"let bloxdSpColour",Me)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const RP = "bloxdSpSkyPixel";

    function uP(ee, Me) {
      return ee ? `\n\t${RP} = ${Me};\n` : ""
    }
    const ZP = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${kP}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${kP}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${kP}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${kP}.cubeLevel;\n`;

    function SP(ee, Me) {
      if (!ee) return "";
      const Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!Me) return `fn ${MP.e}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${MP.d}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${Pe}`;
      const Be = lM.d,
        fe = lM.u,
        Ee = kP;
      return `${QP.wgsl}@group(${Be}) @binding(${fe.lookup}) var ${FP.texture}: texture_2d<f32>;\n@group(${Be}) @binding(${fe.lookupSampler}) var ${FP.sampler}: sampler;\n@group(${Be}) @binding(${fe.uniform}) var<uniform> ${Ee}: ${EP};\n@group(${Be}) @binding(${fe.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${Be}) @binding(${fe.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${RP}: vec2f;\n${cM(iP)}${eP("bloxdSpSkyFog",`${Ee}.fogInfos`)}\n${OP(kP,iP,FP)}${Pe}fn ${MP.d}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${Ee}.kind == ${UP}.0) {\n${function(ee){return`\t\tlet bloxdSpFrom = ${kP}.viewFrom - ${kP}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${kP}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${kP}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${mP(kP,{position:`${kP}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:RP,tint:`${kP}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${ee}(bloxdSpIn).colour;\n`}(ee)}\t}\n\tif (${Ee}.kind == ${KP}.0) {\n${ZP}\t}\n\treturn ${Ee}.clear;\n}\n`
    }
    const rP = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function IP(ee, Me) {
      const Pe = new Map(Me),
        Be = [],
        fe = [],
        Ee = () => 0 === fe.length || fe[fe.length - 1].active;
      let Ne = null;
      const Qe = () => {
        const ee = [...Pe].filter((ee => {
            let [, Me] = ee;
            return !0 !== Me
          })),
          Me = ee.map((ee => {
            let [Me] = ee;
            return Me
          })).join("|");
        Ne = ee.length ? new RegExp(`\\b(${Me})\\b`, "g") : null
      };
      Qe();
      for (const Fe of ee.split("\n")) {
        const ee = rP.exec(Fe);
        if (!ee) {
          Ee() && Be.push(Ne ? DP(Fe, Ne, Pe) : Fe);
          continue
        }
        const Me = ee[1],
          ge = ee[2].trim();
        if ("ifdef" === Me || "ifndef" === Me || "if" === Me) {
          const ee = Ee(),
            Be = "if" === Me ? bP(ge, Pe) : Pe.has(ge) === ("ifdef" === Me);
          fe.push({
            active: ee && Be,
            parentActive: ee,
            taken: Be
          })
        } else if ("elif" === Me || "else" === Me) {
          const ee = fe[fe.length - 1];
          if (!ee) throw new Error(`#${Me} without #if`);
          const Be = !ee.taken && ("else" === Me || bP(ge, Pe));
          ee.active = ee.parentActive && Be, ee.taken = ee.taken || Be
        } else if ("endif" === Me) {
          if (!fe.pop()) throw new Error("#endif without #if")
        } else if (Ee()) {
          const [ee, ...Be] = ge.split(/\s+/);
          "undef" === Me ? Pe.delete(ee) : Pe.set(ee, !Be.length || Be.join(" ")), Qe()
        }
      }
      if (fe.length) throw new Error("Unterminated #if");
      return Be.join("\n")
    }

    function DP(ee, Me, Pe) {
      return ee.replace(Me, (ee => {
        const Me = Pe.get(ee);
        return "string" === typeof Me ? Me : ee
      }))
    }

    function bP(ee, Me) {
      var Pe;
      const Be = null !== (Pe = ee.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== Pe ? Pe : [];
      let fe = 0;
      const Ee = () => Be[fe],
        Ne = () => Be[fe++],
        Qe = ee => {
          const Pe = /^\d/.test(ee) ? ee : Me.get(ee);
          return "string" === typeof Pe ? parseInt(Pe) : Number.NaN
        },
        Fe = () => {
          const ee = Ne();
          if ("!" === ee) return !Fe();
          if ("(" === ee) {
            const ee = Ue();
            return Ne(), ee
          }
          if ("defined" === ee) {
            const ee = "(" === Ee();
            ee && Ne();
            const Pe = Ne();
            return ee && Ne(), Me.has(Pe)
          }
          const Pe = Ee();
          if ("==" === Pe || "!=" === Pe || ">" === Pe || "<" === Pe || ">=" === Pe || "<=" === Pe) {
            Ne();
            const Me = Qe(ee),
              Be = Qe(Ne());
            if (Number.isNaN(Me) || Number.isNaN(Be)) return !1;
            switch (Pe) {
              case "==":
                return Me === Be;
              case "!=":
                return Me !== Be;
              case ">":
                return Me > Be;
              case "<":
                return Me < Be;
              case ">=":
                return Me >= Be;
              default:
                return Me <= Be
            }
          }
          return Me.has(ee)
        },
        ge = () => {
          let ee = Fe();
          for (;
            "&&" === Ee();) {
            Ne();
            const Me = Fe();
            ee = ee && Me
          }
          return ee
        },
        Ue = () => {
          let ee = ge();
          for (;
            "||" === Ee();) {
            Ne();
            const Me = ge();
            ee = ee || Me
          }
          return ee
        },
        Ke = Ue();
      if (fe !== Be.length) throw new Error(`Cannot evaluate #if ${ee}`);
      return Ke
    }
    var vP = Pe(39788),
      nP = Pe(39883),
      AP = Pe(39890);
    const aP = 32,
      oP = [10, 3, 10],
      wP = [21, 7, 21],
      JP = wP[0] * wP[1] * wP[2],
      XP = 0,
      lP = 1,
      GP = 2,
      VP = 3,
      yP = 64,
      LP = 512,
      CP = 4 * JP,
      WP = 1536,
      YP = CP + JP * WP,
      TP = 1073741824,
      xP = YP + 1;

    function HP(ee, Me) {
      const Pe = ee % Me;
      return Pe < 0 ? Pe + Me : Pe
    }

    function qP(ee, Me, Pe) {
      return Be = HP(ee, wP[0]), fe = HP(Me, wP[1]), Ee = HP(Pe, wP[2]), Be + wP[0] * (fe + wP[1] * Ee);
      var Be, fe, Ee
    }

    function zP(ee, Me, Pe) {
      return ee + 8 * (Me + 8 * Pe)
    }

    function pP(ee, Me, Pe) {
      return ee + 4 * (Me + 4 * Pe)
    }
    const cP = 65535,
      jP = 0,
      sP = 1,
      hP = 2,
      tP = 3;

    function eB(ee) {
      return Math.ceil(ee * ee / 32)
    }
    const MB = 8192,
      PB = 1 << 18,
      BB = 65536,
      fB = 294912,
      EB = 128,
      NB = 4096,
      QB = 16,
      FB = 16385,
      gB = 81921,
      UB = 147457,
      KB = 4194304;
    const kB = [0, 0, 0],
      iB = [0, 0, 0];

    function dB(ee, Me, Pe, Be) {
      ! function(ee, Me, Pe) {
        const [Be, fe, Ee] = [ee[0], ee[1], ee[2]];
        let Ne, Qe, Fe;
        Math.abs(fe) < .99 ? (Ne = Ee, Qe = 0, Fe = -Be) : (Ne = -fe, Qe = Be, Fe = 0);
        const ge = Math.hypot(Ne, Qe, Fe);
        Me[0] = Ne / ge, Me[1] = Qe / ge, Me[2] = Fe / ge, Pe[0] = fe * Me[2] - Ee * Me[1], Pe[1] = Ee * Me[0] - Be * Me[2], Pe[2] = Be * Me[1] - fe * Me[0]
      }(Be, kB, iB);
      const fe = 1 / 32;
      for (const [Ee, Ne] of [
          [0, kB],
          [4, iB]
        ]) {
        for (let Pe = 0; Pe < 3; Pe++) ee[Me + Ee + Pe] = Ne[Pe] * fe;
        ee[Me + Ee + 3] = -(Ne[0] * Pe[0] + Ne[1] * Pe[1] + Ne[2] * Pe[2]) * fe
      }
    }
    class mB {
      constructor() {
        this.words = new Uint32Array(UB), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      kK(ee, Me) {
        this.parts = 0, this.refs = 0, this.view = ee, this.viewAt = Me;
        const Pe = ee[Me + 1] * ee[Me + 6] - ee[Me + 2] * ee[Me + 5],
          Be = ee[Me + 2] * ee[Me + 4] - ee[Me] * ee[Me + 6],
          fe = ee[Me] * ee[Me + 5] - ee[Me + 1] * ee[Me + 4],
          Ee = Math.hypot(Pe, Be, fe) || 1;
        this.light[0] = Pe / Ee, this.light[1] = Be / Ee, this.light[2] = fe / Ee
      }
      add(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= NB || ! function(ee, Me, Pe) {
            const Be = ee[Me],
              fe = ee[Me + 1],
              Ee = ee[Me + 2],
              Ne = ee[Me + 3],
              Qe = ee[Me + 4],
              Fe = ee[Me + 5],
              ge = ee[Me + 6],
              Ue = ee[Me + 7],
              Ke = ee[Me + 8],
              ke = ee[Me + 9],
              ie = ee[Me + 10],
              de = ee[Me + 11],
              me = ee[Me + 12],
              Oe = ee[Me + 13],
              Re = ee[Me + 14],
              ue = ee[Me + 15],
              Ze = Be * Fe - fe * Qe,
              Se = Be * ge - Ee * Qe,
              re = Be * Ue - Ne * Qe,
              Ie = fe * ge - Ee * Fe,
              De = fe * Ue - Ne * Fe,
              be = Ee * Ue - Ne * ge,
              ve = Ke * Oe - ke * me,
              ne = Ke * Re - ie * me,
              Ae = Ke * ue - de * me,
              ae = ke * Re - ie * Oe,
              oe = ke * ue - de * Oe,
              we = ie * ue - de * Re,
              Je = Ze * we - Se * oe + re * ae + Ie * Ae - De * ne + be * ve;
            if (!(Math.abs(Je) > 1e-12)) return !1;
            const Xe = 1 / Je;
            return Pe[0] = (Fe * we - ge * oe + Ue * ae) * Xe, Pe[1] = (Ee * oe - fe * we - Ne * ae) * Xe, Pe[2] = (Oe * be - Re * De + ue * Ie) * Xe, Pe[3] = (ie * De - ke * be - de * Ie) * Xe, Pe[4] = (ge * Ae - Qe * we - Ue * ne) * Xe, Pe[5] = (Be * we - Ee * Ae + Ne * ne) * Xe, Pe[6] = (Re * re - me * be - ue * Se) * Xe, Pe[7] = (Ke * be - ie * re + de * Se) * Xe, Pe[8] = (Qe * oe - Fe * Ae + Ue * ve) * Xe, Pe[9] = (fe * Ae - Be * oe - Ne * ve) * Xe, Pe[10] = (me * De - Oe * re + ue * Ze) * Xe, Pe[11] = (ke * re - Ke * De - de * Ze) * Xe, Pe[12] = (Fe * ne - Qe * ae - ge * ve) * Xe, Pe[13] = (Be * ae - fe * ne + Ee * ve) * Xe, Pe[14] = (Oe * Se - me * Ie - Re * Ze) * Xe, Pe[15] = (Ke * Ie - ke * Se + ie * Ze) * Xe, !0
          }(Me, Pe, this.inverse)) return;
        const {
          view: Be,
          viewAt: fe
        } = this, Ee = Pe;
        let Ne = 1 / 0,
          Qe = 1 / 0,
          Fe = -1 / 0,
          ge = -1 / 0,
          Ue = -1 / 0;
        const [Ke, ke, ie] = this.light;
        for (let re = 0; re < 8; re++) {
          const Pe = 1 & re ? ee.hi[0] : ee.lo[0],
            de = 2 & re ? ee.hi[1] : ee.lo[1],
            me = 4 & re ? ee.hi[2] : ee.lo[2],
            Oe = Pe * Me[Ee] + de * Me[Ee + 4] + me * Me[Ee + 8] + Me[Ee + 12],
            Re = Pe * Me[Ee + 1] + de * Me[Ee + 5] + me * Me[Ee + 9] + Me[Ee + 13],
            ue = Pe * Me[Ee + 2] + de * Me[Ee + 6] + me * Me[Ee + 10] + Me[Ee + 14],
            Ze = Be[fe] * Oe + Be[fe + 1] * Re + Be[fe + 2] * ue + Be[fe + 3],
            Se = Be[fe + 4] * Oe + Be[fe + 5] * Re + Be[fe + 6] * ue + Be[fe + 7];
          Ne = Math.min(Ne, Ze), Qe = Math.min(Qe, Se), Fe = Math.max(Fe, Ze), ge = Math.max(ge, Se), Ue = Math.max(Ue, Ke * Oe + ke * Re + ie * ue)
        }
        if (Fe < -1 || ge < -1 || Ne >= 1 || Qe >= 1) return;
        const de = this.parts++,
          me = this.rects;
        me[4 * de] = OB(Ne), me[4 * de + 1] = OB(Qe), me[4 * de + 2] = OB(Fe), me[4 * de + 3] = OB(ge);
        const Oe = this.inverse,
          {
            cell: Re,
            dims: ue,
            lo: Ze
          } = ee,
          Se = gB + de * QB;
        for (let re = 0; re < 3; re++) this.floats[Se + 4 * re] = Oe[re] / Re, this.floats[Se + 4 * re + 1] = Oe[4 + re] / Re, this.floats[Se + 4 * re + 2] = Oe[8 + re] / Re, this.floats[Se + 4 * re + 3] = (Oe[12 + re] - Ze[re]) / Re;
        this.words[Se + 12] = ee.at, this.floats[Se + 13] = Ue + .001 * (1 + Math.abs(Ue)), this.words[Se + 14] = ue[0] | ue[1] << 8 | ue[2] << 16
      }
      finish() {
        const ee = EB,
          {
            counts: Me,
            rects: Pe,
            words: Be
          } = this;
        Me.fill(0);
        let fe = 0,
          Ee = 0;
        for (; Ee < this.parts; Ee++) {
          const Be = 4 * Ee,
            Ne = (Pe[Be + 2] - Pe[Be] + 1) * (Pe[Be + 3] - Pe[Be + 1] + 1);
          if (fe + Ne > 65536) break;
          fe += Ne;
          for (let fe = Pe[Be + 1]; fe <= Pe[Be + 3]; fe++)
            for (let Ee = Pe[Be]; Ee <= Pe[Be + 2]; Ee++) Me[fe * ee + Ee]++
        }
        let Ne = 0;
        for (let Fe = 0; Fe < 16384; Fe++) Be[Fe] = Ne, Ne += Me[Fe], Me[Fe] = Be[Fe];
        Be[16384] = Ne;
        for (let Fe = 0; Fe < Ee; Fe++) {
          const fe = 4 * Fe;
          for (let Ee = Pe[fe + 1]; Ee <= Pe[fe + 3]; Ee++)
            for (let Ne = Pe[fe]; Ne <= Pe[fe + 2]; Ne++) Be[FB + Me[Ee * ee + Ne]++] = Fe
        }
        const Qe = this.floats;
        for (let Fe = 0; Fe < 16384; Fe++) {
          const ee = FB + Be[Fe],
            Me = ee + Math.min(Be[Fe + 1] - Be[Fe], 64);
          for (let Pe = ee + 1; Pe < Me; Pe++) {
            const Me = Be[Pe],
              fe = Qe[81934 + Me * QB];
            let Ee = Pe - 1;
            for (; Ee >= ee && Qe[81934 + Be[Ee] * QB] < fe; Ee--) Be[Ee + 1] = Be[Ee];
            Be[Ee + 1] = Me
          }
        }
        this.refs = fe
      }
    }

    function OB(ee) {
      return Math.min(127, Math.max(0, Math.floor((.5 * ee + .5) * EB)))
    }

    function RB(ee, Me, Pe, Be, fe) {
      for (let Ee = 0; Ee < 4; Ee++)
        for (let Ne = 0; Ne < 4; Ne++) fe[4 * Ee + Ne] = ee[Me + 4 * Ee] * Pe[Be + Ne] + ee[Me + 4 * Ee + 1] * Pe[Be + 4 + Ne] + ee[Me + 4 * Ee + 2] * Pe[Be + 8 + Ne] + ee[Me + 4 * Ee + 3] * Pe[Be + 12 + Ne]
    }

    function uB(ee, Me, Pe, Be, fe) {
      const Ee = ee[0] - Me,
        Ne = ee[1] - Pe,
        Qe = ee[2] - Be,
        Fe = ee[3] - Me,
        ge = ee[4] - Pe,
        Ue = ee[5] - Be,
        Ke = ee[6] - Me,
        ke = ee[7] - Pe,
        ie = ee[8] - Be;
      if (Math.min(Ee, Fe, Ke) > fe || Math.max(Ee, Fe, Ke) < -fe) return !1;
      if (Math.min(Ne, ge, ke) > fe || Math.max(Ne, ge, ke) < -fe) return !1;
      if (Math.min(Qe, Ue, ie) > fe || Math.max(Qe, Ue, ie) < -fe) return !1;
      const de = Fe - Ee,
        me = ge - Ne,
        Oe = Ue - Qe,
        Re = Ke - Fe,
        ue = ke - ge,
        Ze = ie - Ue,
        Se = me * Ze - Oe * ue,
        re = Oe * Re - de * Ze,
        Ie = de * ue - me * Re;
      if (Math.abs(Se * Ee + re * Ne + Ie * Qe) > fe * (Math.abs(Se) + Math.abs(re) + Math.abs(Ie))) return !1;
      const De = [de, me, Oe, Re, ue, Ze, Ee - Ke, Ne - ke, Qe - ie];
      for (let be = 0; be < 3; be++) {
        const ee = De[3 * be],
          Me = De[3 * be + 1],
          Pe = De[3 * be + 2];
        for (let Be = 0; Be < 3; Be++) {
          const de = 0 === Be ? 0 : 1 === Be ? Pe : -Me,
            me = 0 === Be ? -Pe : 1 === Be ? 0 : ee,
            Oe = 0 === Be ? Me : 1 === Be ? -ee : 0,
            Re = de * Ee + me * Ne + Oe * Qe,
            ue = de * Fe + me * ge + Oe * Ue,
            Ze = de * Ke + me * ke + Oe * ie,
            Se = fe * (Math.abs(de) + Math.abs(me) + Math.abs(Oe));
          if (Math.min(Re, ue, Ze) > Se || Math.max(Re, ue, Ze) < -Se) return !1
        }
      }
      return !0
    }
    const ZB = new Float32Array(1);
    new Uint32Array(ZB.buffer);
    var SB = Pe(41367);

    function rB(ee) {
      const [Me, Pe, Be] = SB.t;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${ee.group}) @binding(${ee.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${Me-1}, ${Pe-1}, ${Be-1});\n}\n`
    }

    function IB(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [fe, Ee, Ne] = wP, [Qe, Fe, ge] = oP, Ue = Math.log2(aP), Ke = Be ? "var<private> bloxdSpCrossed: bool;\n" : "", ke = Be ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${ee.group}) @binding(${ee.Hk}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${ee.group}) @binding(${ee.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${Pe?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${Ke}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${sP}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${hP}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${Pe?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${tP}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${fe}, ${Ee}, ${Ne});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${fe} * (s.y + ${Ee} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${Qe}, ${Fe}, ${ge}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${Ue}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${VP}u) {\n\t\treturn named && state == ${GP}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${CP}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${YP}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${Me?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${Me?`\t\tif (exits && step > 0 && step % ${vB} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${Ue}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${XP}u || kind == ${lP}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${GP}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${CP}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${ke}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const DB = {
      group: 0,
      uniform: 0,
      Hk: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function bB() {
      const ee = DB;
      return `${rB(ee)}${IB(ee,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${SB.c}>,\n}\n@group(${ee.group}) @binding(${ee.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${ee.group}) @binding(${ee.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${SB.l})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${SB.c}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${SB.d}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const vB = 2;
    const nB = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function AB(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const Be = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${Me.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        fe = "trace" === Pe || "lit" === Pe,
        Ee = "maskEdge" === Pe ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        Ne = fe ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${Me.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${Me.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===Pe?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${Ee};\n`,
        Qe = ee.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${fe?function(){const[ee,Me,Pe]=SB.t;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${ee}.0, ${Me}.0, ${Pe}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${Ne}}\n` : "",
        Fe = ee.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${Me.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${Me.renderOffset});\n}\n${function(ee){const[Me,Pe,Be]=SB.t;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${Me}.0, ${Pe}.0, ${Be}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${ee.eyePosition} - vec3f(bloxdSpLo - ${ee.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${ee.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(Me)}` : "";
      return `${Be}${Qe}${Fe}`
    }
    const aB = "bloxdSpOwnTexture";

    function oB(ee) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${ee.texture}) - 1u)))`
    }
    const wB = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((ee => {
        const Me = (ee, Me) => 0 === ee ? `-bloxdSpStep.${Me}` : 1 === ee ? "0.0" : `bloxdSpStep.${Me}`;
        return `vec2f(${Me(ee%3,"x")}, ${Me(Math.floor(ee/3),"y")})`
      })),
      JB = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const XB = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${wM.d.map((ee=>{let[Me,Pe]=ee;return`\tbloxdSpOut.${Me} = (bloxdSpWord & ${Pe}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function lB(ee) {
      return `bloxdSpFlags(${ee})`
    }
    const GB = `${lM.g}.eyePosition`;

    function VB(ee, Me, Pe, Be, fe) {
      const Ee = ee.indexOf(Me);
      if (Ee < 0 || ee.indexOf(Me, Ee + 1) >= 0) throw new Error(`Lite's ${fe} program changed at the shader pack ${Be} hook: ${Ee<0?"no":"more than one"} anchor (lite/${fe}ShaderPack.ts)`);
      return ee.slice(0, Ee) + Pe + ee.slice(Ee + Me.length)
    }

    function yB(ee) {
      return ee.sunShadow || ee.airShadow
    }

    function LB(ee, Me) {
      return Me && yB(ee)
    }
    const CB = {
      group: lM.d,
      ...lM.x
    };

    function WB(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!yB(ee)) return "";
      if (Me) {
        const Me = CB,
          fe = "trace" === Pe || "lit" === Pe;
        let Ee = "";
        ee.sunShadow && (Ee = fe ? `${IB(Me,!0,"lit"===Pe)}${Be=Me,`@group(${Be.group}) @binding(${Be.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${Be.group}) @binding(${Be.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(ee, Me, Pe) {
          const Be = `@group(${ee}) @binding(${Me}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return Pe ? `${Be}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${nB}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((ee=>`\t{\n\t\tlet o = vec2i(${ee});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : Be
        }(Me.group, lM.B, "maskEdge" === Pe));
        const Ne = {
          shadowDirection: `${lM.g}.shadowDirection`,
          renderOffset: `${lM.g}.renderOffset`,
          eyePosition: `${lM.g}.eyePosition`
        };
        return `${rB(Me)}${Ee}${function(ee){const[Me,Pe,Be]=SB.t;return`@group(${ee.group}) @binding(${ee.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${ee.group}) @binding(${ee.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${Me}.0, ${Pe}.0, ${Be}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(Me)}${AB(ee,Ne,Pe)}`
      }
      var Be;
      return `${ee.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${ee.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function YB(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!Me) return "";
      const Ee = (Ne = "fragmentInputs.vPositionW", Qe = ee.sunShadow ? {
        normal: Pe,
        flags: Be
      } : null, `\n\tbloxdSpShadowPosition = ${Ne};\n${Qe?`\tbloxdSpShadowNormal = normalize(${Qe.normal});\n\tbloxdSpShadowEmissive = (${Qe.flags} & ${wM.b.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${Qe.flags} & ${wM.e}u) != 0u;\n`:""}`);
      var Ne, Qe;
      return ee.sunShadow && ("mask" === fe || "maskEdge" === fe) ? `${Ee}${Fe="fragmentInputs.position",ge="maskEdge"===fe,`\n\tbloxdSpShadowPixel = vec2i(${Fe}.xy);\n${ge?`\tbloxdSpShadowZ = ${Fe}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${Fe}.z), dpdy(${Fe}.z));\n`:""}`}` : Ee;
      var Fe, ge
    }
    const TB = "bloxdSpTextureRotation",
      xB = "bloxdSpTextureLayers",
      HB = "bloxdSpOwnLayer",
      qB = `@group(${lM.d}) @binding(${lM.D}) var<storage, read> ${xB}: array<u32>;\n`;

    function zB(ee) {
      const Me = "vertexOutputs.vPackTexture";
      return `\t${Me} = ${xB}[min(u32(${ee}), arrayLength(&${xB}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${Me} |= select(0u, 0x80000000u, (${Me} & 0xffffu) == u32(${ee}) + 1u);\n`:""}`
    }

    function pB(ee) {
      return void 0 !== ee.uv
    }

    function cB(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Pe = function(ee) {
        if (!ee) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (pB(ee)) return function(ee) {
          const {
            texture: Me,
            cells: Pe,
            layers: Be
          } = ee, fe = `textureDimensions(${Me}, bloxdSpLevel)`, Ee = Pe ? `max(vec2u(vec2f(${fe}) / ${Pe}), vec2u(1u))` : fe, Ne = Pe ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Ee};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${Pe}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${Pe}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${Me}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${fe} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Ee};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${Me}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let Qe;
          if (Pe)
            if (1 === Be.length) Qe = `\treturn bloxdSpOwnTexel(${Be[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const ee = Be.length - 1;
              Qe = `\tvar bloxdSpColour = bloxdSpOwnTexel(${Be[ee]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let Me = ee - 1; Me >= 0; Me--) Qe += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${Be[Me]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              Qe += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else Qe = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${ee.id?`var<private> ${aB}: u32;\n`:""}${Ne}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${oB(ee)};\n\treturn ${Ee};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${ee.id?aB:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${oB(ee)};\n${Qe}}\n`
        }(ee);
        const Me = ee,
          Pe = ee => {
            const Pe = ee > 0 ? `bloxdSpLayer - ${Me.layers*ee}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${ee}, ${Me.sampler}, bloxdSpTurned, ${Pe}, round(bloxdSpMipLevel));`
          };
        let Be = "";
        for (let Ee = 0; Ee < Me.count - 1; Ee++) Be += `\tif (bloxdSpLayer < ${Me.layers*(Ee+1)}u) {\n\t\t${Pe(Ee)}\n\t}\n`;
        const fe = Me.ownLayer ? `var<private> ${aB}: u32;\nvar<private> ${HB}: f32;\n` : "";
        return `var<private> ${TB}: u32;\n${fe}${qB}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${TB} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${TB} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${TB} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${jB(Me)}${Be}\t${Pe(Me.count-1)}\n}\n`
      }(ee);
      return Me.includes("bloxdTexelNeighbourhood") ? `${Pe}${ee&&!pB(ee)?function(ee,Me,Pe){const Be=wB.map(((ee,Me)=>`\tlet bloxdSpTurned${Me} = bloxdSpTurn(bloxdSpUv + ${ee});\n`)),fe=(Me,Pe)=>{const Be=Me>0?`bloxdSpLayer - ${ee.layers*Me}u`:"bloxdSpLayer",fe=wB.map(((fe,Ee)=>`${Pe}\ttextureSampleLevel(textureAtlas${Me}, ${ee.sampler}, bloxdSpTurned${Ee}, ${Be}, bloxdSpLevel),\n`));return`${Pe}return array<vec4f, 9>(\n${fe.join("")}${Pe});\n`};let Ee="";for(let Ne=0;Ne<ee.count-1;Ne++)Ee+=`\
      tif(bloxdSpLayer < $ {
          ee.layers * (Ne + 1)
        }
        u) {
        \
        n$ {
          fe(Ne, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          Pe
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        JB
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        Be.join("")
      }
      $ {
        Me
      }
      $ {
        Ee
      }
      $ {
        fe(ee.count - 1, "\t")
      }
    }\
    n`}(ee,jB(ee),TB):function(){const ee=wB.map((ee=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      ee
    }, bloxdSpMipLevel), \n`));return`
    $ {
      JB
    }\
    treturn array < vec4f, 9 > (\n$ {
        ee.join("")
      }\
      t);\
    n
  }\
  n`}()}`: Pe
}

function jB(ee) {
  if (!ee.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const Me = ee.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return ee.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${HB}));\n\tif (bloxdSpTextureId != ${aB}) {${Me.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${Me}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function sB(ee, Me, Pe) {
  return !!ee.surface && "bloxdDefaultSurface" !== ee.surface && function(ee, Me) {
    return "liquid" === Me || !ee
  }(Me, Pe)
}

function hB(ee, Me) {
  return ee.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${Me.vertexLocalPosition}, ${lB(Me.vertexFlags)});\n\t\tlet bloxdSpVertex = ${ee.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function tB(ee, Me, Pe, Be, fe) {
  if (!ee.surface) return "";
  const Ee = (ee, Me) => `\n\tlet bloxdSpTexelUV = ${ee};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${Me}) - 1u));`;
  let Ne = "",
    Qe = "0u, 0u, vec2f(0.0), 0.0";
  const Fe = Be && pB(Be) ? Be : null,
    ge = Be && !pB(Be) ? Be : null;
  if (Fe) {
    Ne = `${Fe.id?`\n\tlet bloxdSpTexture = ${Fe.id};\n\t${aB} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${Fe.uv};${Ee(function(ee,Me){var Pe;return`${null!==(Pe=ee.levelUv)&&void 0!==Pe?Pe:ee.cells?`${Me} / ${ee.cells}`:Me} * vec2f(textureDimensions(${ee.texture}))`}(Fe,"bloxdSpUv"),Fe.texture)}`, Qe = (Fe.id ? `${aB}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (ge) {
    Ne = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${ge.ownLayer?`\n\t${TB} = (bloxdSpTexture >> 16u) & 3u;\n\t${aB} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${HB} = ${ge.ownLayer};`:`\n\t${TB} = bloxdSpTexture >> 16u;`}${Ee(`fragmentInputs.vMainUV1 * ${(0,vP.tb)(ge.width)}`,"textureAtlas0")}`, Qe = `bloxdSpTexture & 0xffffu, ${TB}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const Ue = fe.overlayColour,
    Ke = Ue ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    ke = "bloxdDefaultSurface" !== ee.surface || Ue ? `\n\tbaseColor = vec4f(${Ke}, baseColor.a);` : "",
    ie = sB(ee, Me, Pe) ? `\n\t${fe.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${Ne}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${fe.alpha}, ${fe.enchantTier}, ${fe.enchantColour}, ${fe.enchantSpeed}, ${null!==Ue&&void 0!==Ue?Ue:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${fe.normal}, ${fe.localPosition}, ${lB(fe.flags)}, ${Qe});\n\tlet bloxdSpSurface = ${ee.surface}(bloxdSpSurfaceIn);${ke}${ie}\n`
}
const ef = "bloxdSpLightIn";

function Mf(ee, Me, Pe, Be) {
  if (!ee.light) return "";
  const {
    lambert: fe,
    diffuse: Ee,
    emissive: Ne,
    ambient: Qe,
    fogColour: Fe,
    fogAlpha: ge,
    normal: Ue,
    glow: Ke
  } = Be, ke = [`${vP.h}.rgb`, `${vP.h}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", vP.f], ie = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function de(ee, Me) {
    return null === Ke ? ee : `mix(${ee}, ${Me}, ${Ke})`
  }
  const me = (Me ? ke.map(((ee, Me) => de(ee, ie[Me]))) : ie).join(", "),
    Oe = Pe ? de(fe, "0.0") : "0.0";
  return `\tvar ${ef} = BloxdLightIn(vec3f(0.0), ${Oe}, ${Ee}, ${de(Ne,"vec3f(1.0)")}, ${Qe}, ${me}, ${Fe}, ${ge}, fragmentInputs.vPositionW, ${Ue}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${ef}.litColour = bloxdLitColour(bloxdSpSurface, ${ef});\n`
}

function Pf(ee) {
  return ee.light ? `\n\t{\n\t\tlet bloxdSpLight = ${ee.light}(bloxdSpSurface, ${ef});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const Bf = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  ff = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  Ef = "\treturn color;\n}",
  Nf = {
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
const Qf = Object.freeze({});

function Ff(ee) {
  var Me;
  return !(null === (Me = (0, GM.d)(ee)) || void 0 === Me || !Me.sceneDepth)
}

function gf(ee) {
  const Me = (0, GM.d)(ee);
  return !!Me && sB(Me.hooks, Me.strict, Me.program)
}

function Uf(ee) {
  return ee.animated && Kf(ee).texel
}

function Kf(ee) {
  return (0, GM.c)(ee.packVariant, ee.liquid ? "liquid" : "terrain")
}

function kf(ee, Me, Pe, Be) {
  return VB(ee, Me, Pe, Be, "terrain")
}

function df(ee, Me, Pe) {
  let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const Ee = Kf(ee),
    {
      hooks: Ne
    } = Ee,
    Qe = LB(Ee, Be),
    Fe = "edge" === fe ? "maskEdge" : "plain" === fe ? "mask" : "trace",
    ge = hB(Ne, Nf);
  ge && (Me = kf(Me, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${ge}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const Ue = "atlas" === ee.texture ? {
      count: ee.atlasCount,
      layers: ee.atlasLayers,
      width: ee.Tee,
      sampler: "atlasSampler",
      frame: ee.animated ? Pe : null,
      ownLayer: Uf(ee) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    Ke = `${uP(Ee.sky,"fragmentInputs.position.xy")}${Ee.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${YB(Ee,Qe,Nf.normal,Nf.flags,Fe)}${tB(Ne,Ee.strict,Ee.program,Ue,Nf)}`;
  Ke && (Me = kf(Me, Bf, `${Bf.slice(0,-1)}${Ke}`, "surface"));
  const ke = Pf(Ne);
  ke && (Me = kf(Me, ff, `${Mf(Ne,ee.lighting,ee.dirLightCount>0,Nf)}${ff}`, "light input"), Me = kf(Me, Ef, `${ke.slice(1)}${Ef}`, "light"));
  const ie = `${Ee.sceneDepth?`@group(${lM.d}) @binding(${lM.t}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${GB};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${WB(Ee,Qe,Fe)}${SP(Ee.sky,!0,Ee.stars)}${cB(Ue,Ee.code)}`;
  return `${(0,lM.F)()}${ie}${XB}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${Ee.code}${Me}`
}
const mf = Ie.d.WGSL;

function Of(ee) {
  return void 0 !== ee.packVariant
}
const Rf = {
    ege: 0,
    Mge: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  uf = Rf.aoLevels + 4,
  Zf = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  Sf = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  rf = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  If = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  Df = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  bf = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  vf = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  nf = 0,
  Af = 3,
  af = 4,
  of = 5,
  wf = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${nP.c}, ${nP.c}, corner == 0u || corner == 3u);\n\tlet dv = select(-${nP.c}, ${nP.c}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  Jf = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((ee=>AP.b>>ee&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const Xf = {
  IK: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: ee => `animDataPerTex[${ee}]`
};

function lf(ee, Me) {
  let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xf;
  return `\n\tlet atlasIdxIn = ${ee};\n\tlet animTick = ${Pe.IK};\n\tlet animTickStride = ${Pe.stride};\n\tlet numAnimTextures = ${Pe.count};\n\t${(0,De.g)(Ie.d.WGSL,Pe.perTexture)}\n\t${Me}animLayer;\n`
}

function Gf(ee) {
  const Me = (Me, Pe) => {
    const Be = Me > 0 ? `fragmentInputs.texAtlasIndex - ${ee.atlasLayers.toFixed(1)} * ${Me.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${Pe?"textureSampleLevel":"textureSample"}(textureAtlas${Me}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${Be}))${Pe?", atlasLod":""})`
  };
  if (1 === ee.atlasCount) return `baseColor = ${Me(0,!1)};`;
  let Pe = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,vP.tb)(ee.Tee)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let Be = 0; Be < ee.atlasCount; Be++) {
    const fe = ee.atlasLayers * (Be + 1) - .5;
    Pe += `${Be>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,vP.tb)(fe)}) {\n\t\tbaseColor = ${Me(Be,!0)};\n\t}`
  }
  return Pe
}

function Vf(ee) {
  return `terrain-${ee.texture}${"atlas"===ee.texture?ee.atlasCount:""}${ee.animated?"-anim":""}${ee.alphaTest?"-test":""}${ee.lighting?"-lit":""}-dir${ee.dirLightCount}${ee.packed?"-packed":""}${Of(ee)?`-sp${ee.packVariant}`:""}${ee.liquid?"-liquid":""}${ee.resting?"-rest":""}`
}

function yf(ee) {
  let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const Be = function(ee) {
    let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const Pe = "none" !== ee.texture,
      Be = "atlas" === ee.texture,
      fe = ee.dirLightCount > 0,
      Ee = Of(ee);
    if (ee.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${ee.dirLightCount}`);
    let Ne = 1,
      Qe = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (Be) {
      ee.animated && (Qe += `@group(2) @binding(${Ne++}) var<storage, read> animDataPerTex: array<f32>;\n`), Qe += `@group(2) @binding(${Ne++}) var atlasSampler: sampler;\n`;
      for (let Me = 0; Me < ee.atlasCount; Me++) Qe += `@group(2) @binding(${Ne++}) var textureAtlas${Me}: texture_2d_array<f32>;\n`
    } else "single" === ee.texture && (Qe += `@group(2) @binding(${Ne++}) var diffuseSamplerSampler: sampler;\n`, Qe += `@group(2) @binding(${Ne++}) var diffuseSampler: texture_2d<f32>;\n`);
    const Fe = function(ee) {
        const Me = vf,
          Pe = "none" !== ee.texture,
          Be = "atlas" === ee.texture,
          fe = Of(ee),
          Ee = ee.dirLightCount > 0;
        return ee.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${Pe?"uv: vec2f,":""}\n\t${Be?"texAtlasIndices: f32,":""}\n\t${ee.lighting?"aPackedLightLevels: f32,":""}\n\t${fe?"blockFlagWords: vec2u,":""}\n}\n${wf}\n${Jf}\n${"single"===ee.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${Pe?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===ee.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${Be?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${ee.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${fe?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${Ee?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${Me.position}) position: vec3f,\n\t@location(${Me.normal}) normal: vec4f,\n\t@location(${Me.color}) color: vec4f,\n\t${Pe?`@location(${Me.uv}) uv: vec2f,`:""}\n\t${ee.lighting?`@location(${Me.packedLight}) aPackedLightLevels: f32,`:""}\n\t${fe?`@location(${Me.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: Ee ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(ee),
      ge = `\n${If}\n${Sf}\n${rf}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${Qe}\n${OM}\n${Fe.declarations}\nstruct Varyings {\n\t${"none"===Me?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${ee.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${fe?"@location(5) vTerrainLambert: f32,":""}\n\t${Pe?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${Be?"@location(7) texAtlasIndex: f32,":""}\n\t${ee.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${Ee?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${Ee&&Be?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${ee.resting?"":(0,vP.q)(mf)}\n${bf}\n\n@vertex\nfn mainVertex(${Fe.parameter}) -> Varyings {\n\t${Fe.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${Ee?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${wM.b.placed}u;`:""}\n\t${Ee&&Be?function(ee){return zB("vertexInputs.texAtlasIndices",Uf(ee)).trim()}(ee):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${ee.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${Pe?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${Be?function(ee){return ee?lf("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(ee.animated):""}\n\t${"single"===ee.texture&&ee.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,vP.hb)(mf)}\n\t${(0,vP.M)(mf,ee.dirLightCount)}\n\t${fe?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${ee.resting?"":Df}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${Be?Gf(ee):""}\n\t${"single"===ee.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${Pe?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${ee.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${fe?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${mM}));\n\t${Of(ee)?(0,vP.pb)(Ie.d.WGSL):(0,vP.X)(mf)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      Ue = new Set;
    ee.lighting && Ue.add("BLOXD_LIGHTING");
    fe && Ue.add("BLOXD_TERRAIN_DIRECTIONAL");
    return IP(ge, new Map([...Ue].map((ee => [ee, !0]))))
  }(ee, Pe);
  if (!Of(ee)) return Be;
  const fe = df(ee, Be, lf, Me, Pe);
  return "none" === Pe ? fe : `${fe}${function(ee){const Me="none"!==ee.texture&&ee.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${ee.resting?"":Df}\n\t${ee.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${Me&&"atlas"===ee.texture?Gf(ee):""}\n\t${Me&&"single"===ee.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${Me?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${wM.b.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(ee)}`
}
const Lf = [{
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
  Cf = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  Wf = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function Yf(ee, Me) {
  return `#if defined(${ee}) && ${ee}DIRECTUV == 0\nvarying v${Me}UV: vec2f;\n#endif`
}

function Tf(ee, Me, Pe) {
  return `#if defined(${ee}) && ${ee}DIRECTUV == 0\nif (uniforms.v${Me}Infos.x==0.)\n{vertexOutputs.v${Me}UV= (uniforms.${Pe}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${Me}UV= (uniforms.${Pe}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function xf(ee, Me, Pe) {
  return `#ifdef ${ee}\n#if ${ee}DIRECTUV == 1\n#define v${Me}UV vMainUV1\n#elif ${ee}DIRECTUV == 2\n#define v${Me}UV vMainUV2\n#else\nvarying v${Me}UV: vec2f;\n#endif\nvar ${Pe}SamplerSampler: sampler;\nvar ${Pe}Sampler: texture_2d<f32>;\n#endif`
}
const Hf = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  qf = 256,
  zf = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  pf = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  jf = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  sf = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  hf = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  tf = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  eE = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  ME = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${pf}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${Yf("OPACITY","Opacity")}\n${Yf("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${eE}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${jf}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${Tf("OPACITY","Opacity","opacity")}\n${Tf("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${sf}\n#define CUSTOM_VERTEX_MAIN_END\n${hf}\n}\n`;
const PE = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${xf("OPACITY","Opacity","opacity")}\n${xf("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${eE}\n${tf}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((ee,Me)=>function(ee){const Me=`
frame.lights[LITE_LIGHT$ {
    ee
  }
  _SLOT] `;return`
#ifdef LIGHT$ {
  ee
}\
nvar diffuse$ {
  ee
}: vec4f = $ {
  Me
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  ee
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  Me
}.vLightData, diffuse$ {
  ee
}.rgb, $ {
  Me
}.vLightSpecular.rgb, diffuse$ {
  ee
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(Me))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, BE = /^([gimus]+)!/, fE = new Set;

function EE(ee) {
  fE.has(ee) || (fE.add(ee), console.warn(`Lite: no place for plugin code at ${ee} in the standard shader: it is left out`))
}

function NE(ee, Me) {
  let Pe = ee;
  const Be = new Map;
  for (const [Ee, Ne] of Me) {
    var fe;
    Be.set(Ee, `${null!==(fe=Be.get(Ee))&&void 0!==fe?fe:""}${Ne}\n`)
  }
  for (const [Ee, Ne] of Be) {
    if (!Ee.startsWith("!")) {
      const ee = `#define ${Ee}`;
      if (!Pe.includes(ee)) {
        EE(Ee);
        continue
      }
      Pe = Pe.replace(ee, (() => `\n${Ne}\n${ee}`));
      continue
    }
    let ee = Ee.substring(1),
      Me = "g";
    if (ee.startsWith("!")) Me = "", ee = ee.substring(1);
    else {
      const Pe = BE.exec(ee);
      Pe && (Me = Pe[1], ee = ee.substring(Me.length + 1))
    }
    const Be = new RegExp(ee, Me.includes("g") ? Me : `${Me}g`);
    let fe = Be.exec(Pe);
    for (fe || EE(Ee); fe;) {
      const ee = fe,
        Me = Ne.replace(/\$(\d+)/g, ((Me, Pe) => Number(Pe) < ee.length ? ee[Number(Pe)] : ""));
      Pe = Pe.substring(0, ee.index) + Me + Pe.substring(ee.index + ee[0].length), Be.lastIndex = ee.index + Me.length, fe = Be.exec(Pe)
    }
  }
  return Pe
}
const QE = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  FE = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  gE = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function UE(ee) {
  const Me = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let Pe = ee.replace(QE, ((ee, Pe, Be, fe, Ee, Ne) => ("attribute" === Pe ? Me.attributes.push({
    name: Ee,
    type: Ne
  }) : void 0 === Pe ? Me.varyings.push({
    name: Ee,
    type: Ne,
    interpolation: kE(Ne, Be, fe)
  }) : Me.uniforms.push({
    name: Ee,
    type: KE(Ne)
  }), "")));
  return Pe = Pe.replace(FE, ((ee, Pe) => (Me.samplers.add(Pe), ""))), Pe = Pe.replace(gE, ((ee, Pe, Be) => (Me.textures.push({
    name: Pe,
    type: Be
  }), ""))), Me.body = Pe, Me
}

function KE(ee) {
  const Me = ee.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    Pe = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(Me);
  if (!Pe) throw new Error(`Lite: unsupported uniform type ${ee}`);
  return Pe
}

function kE(ee, Me, Pe) {
  return void 0 === Me && void 0 === Pe ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(ee.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === Me ? "@interpolate(flat) " : `@interpolate(${null!==Me&&void 0!==Me?Me:"perspective"}, ${null!==Pe&&void 0!==Pe?Pe:"center"}) `
}

function iE(ee) {
  return RE({
    defines: ee.defines,
    vertex: NE(ME, ee.vertexCode),
    fragment: NE(PE, ee.fragmentCode),
    members: [...Lf, ...ee.defines.has("OPACITY") ? Cf : [], ...ee.defines.has("EMISSIVE") ? Wf : [], ...ee.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function dE(ee) {
  const Me = ee.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (Me === ee) throw new Error("Lite: fragment main has no return");
  return Me
}
const mE = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${pf}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${jf}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${sf}\n${hf}\n}\n`,
  OE = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${tf}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function RE(ee) {
  const Me = ee.defines,
    Pe = UE(IP(ee.vertex, Me)),
    Be = UE(IP(ee.fragment, Me)),
    fe = new Map;
  for (const Ze of [...Pe.varyings, ...Be.varyings]) fe.has(Ze.name) || fe.set(Ze.name, Ze);
  const Ee = [...fe.values()].map(((ee, Me) => `\t@location(${Me}) ${ee.interpolation}${ee.name}: ${ee.type},`)),
    Ne = [...ee.members];
  for (const Ze of [...Pe.uniforms, ...Be.uniforms]) Ne.some((ee => ee.name === Ze.name)) || Ne.push(Ze);
  const Qe = BP(ee.structName, Ne),
    Fe = [],
    ge = [];
  let Ue = 1;
  const Ke = new Set;
  for (const Ze of [...Pe.textures, ...Be.textures]) {
    if (Ke.has(Ze.name)) continue;
    Ke.add(Ze.name);
    const ee = `${Ze.name}Sampler`,
      Me = Ue++,
      Pe = Ue++,
      Be = Ze.type.startsWith("texture_2d_array") ? "2d-array" : Ze.type.startsWith("texture_cube") ? "cube" : "2d";
    Fe.push({
      name: Ze.name,
      binding: Me,
      samplerBinding: Pe,
      dimension: Be
    }), ge.push(`@group(2) @binding(${Me}) var ${Ze.name}: ${Ze.type};`), ge.push(`@group(2) @binding(${Pe}) var ${ee}: sampler;`)
  }
  for (const Ze of [...Pe.samplers, ...Be.samplers])
    if (!Ke.has(Ze.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${Ze} has no texture`);
  const ke = [If, zf, Qe.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${ee.structName};`, ...ge].join("\n"),
    ie = Pe.attributes,
    de = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...Pe.attributes.map(((ee, Me) => `\t@location(${Me}) ${ee.name}: ${ee.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    me = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...Ee, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    Oe = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...Be.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...Ee, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", OM, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${mM}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    Re = ee => {
      for (const Me of Qe.stridedArrays) ee = ee.replace(new RegExp(`\\b${Me}\\s*\\[(.*?)\\]`, "g"), `${Me}[$1].el`);
      return ee
    };
  return {
    vertex: `${ke}\n${de}\n${me}\n${Re(Pe.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${ke}\n${Oe}\n${dE((ue=Re(Be.body),ue.includes("fragmentInputs.position")?ue.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):ue))}`,
    attributes: ie,
    material: Qe,
    textures: Fe
  };
  var ue
}
const uE = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  ZE = ee => ({
    name: ee,
    type: "vec3"
  }),
  SE = ee => ({
    name: ee,
    type: "float"
  }),
  rE = [ZE("viewFrom"), SE("exposureScale"), ZE("zenithOffset"), SE("fogOn"), ZE("up"), SE("ditherOn"), ZE("sun"), SE("turbidity"), ZE("tint"), SE("rayleigh"), ZE("sunDir"), SE("mieStrength"), ZE("inScatterR"), SE("mieFocus"), ZE("inScatterM"), SE("sunE"), ZE("extinctionBeta"), SE("sunsetMix"), SE("mieScale"), SE("mieBase"), SE("mieSlope"), SE("sunDiscE"), SE("exposure")],
  IE = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  DE = BP("EarthSkyUniforms", [...rE, SE("stars")]),
  bE = BP("EarthSkyUniforms", [...rE, ...fP]),
  vE = "starsCovered",
  nE = "EARTH_SKY_GATE_OPEN",
  AE = BP("EarthSkyUniforms", [...rE, SE(vE), ...fP]),
  aE = "cone",
  oE = {
    name: aE,
    type: "vec4",
    arraySize: 2
  },
  wE = BP("EarthSkyUniforms", [...rE, SE(vE), ...fP, oE]),
  JE = BP("EarthSkyUniforms", [...rE, SE("stars"), oE]),
  [XE, lE, GE, VE] = ["input.position.x", "input.position.y", `sky.${aE}[0]`, `sky.${aE}[1]`],
  yE = `dot(${VE}.yzw, vec3f(${XE}, ${lE}, 1.0))`,
  LE = `${yE} * abs(${yE}) > ${XE} * (${GE}.x * ${XE} + ${GE}.y * ${lE} + ${GE}.w) + ${lE} * (${GE}.z * ${lE} + ${VE}.x) + 1.0`;

function CE(ee) {
  return `${If}\n${zf}\n${ee.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const WE = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${uE.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  YE = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  TE = Object.entries(YM).map((ee => {
    let [Me, Pe] = ee;
    return `const TONE_${Me}: f32 = ${Pe};`
  })).join(" "),
  xE = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  HE = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  qE = `@group(2) @binding(${HE.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${HE.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function zE(ee, Me) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${HM};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${ee};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${Me};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function pE() {
  const [ee, Me] = sM;
  return `${DE.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${YE}\n${TE}\n${xE}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${zE("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${ee-1}.0, ${Me-1}.0))) * ${TM}, 1.0);\n}\n`
}
const cE = `@group(2) @binding(${IE.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${IE.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  jE = `override ${nE}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function sE(ee, Me) {
  let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${OM}\n${Me?cE:""}${YE}\n${qE}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${TE}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${xE}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${zE("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${TM};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${eP("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${ee}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===Me?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${mM}) { colour.a = ${Pe}; }\n\treturn colour;\n}\n`
}

function hE(ee) {
  return `earthSky-sp${ee}`
}

function tE(ee) {
  let {
    stars: Me = !0,
    cover: Pe = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === ee) {
    const ee = CE(DE),
      Pe = tM("sky", jM("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      Be = [HE, IE];
    return {
      vertex: ee + WE,
      fragment: ee + sE(Pe, Me ? "add" : "read"),
      attributes: [],
      material: DE,
      textures: Be
    }
  }
  const Be = (0, GM.c)(ee, "sky"),
    fe = Pe ? wE : Be.stars ? AE : bE,
    Ee = CE(fe),
    Ne = mP("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    Qe = `\tlet skyColour = ${Be.hooks.light}(${Ne}).colour;\n`,
    {
      scattering: Fe,
      defaultLight: ge
    } = {
      scattering: cM(iP),
      defaultLight: OP("sky", iP, !0)
    },
    Ue = Be.stars ? jE : "",
    Ke = `${nE} && sky.${vE} != 0.0`,
    ke = Pe ? `(${Ke}) || ${LE}` : Ke,
    ie = Be.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${ke})` : "1.0";
  return {
    vertex: Ee + WE,
    fragment: `${(0,lM.F)()}${Fe}${ge}${Ue}${Be.code}${Ee}${sE(Qe,null,ie)}`,
    attributes: [],
    material: fe,
    textures: [HE]
  }
}

function eN() {
  let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const Me = ee ? JE : DE,
    Pe = CE(Me);
  return {
    vertex: Pe + WE,
    fragment: Pe + `${cE}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${ee?`select(1.0, 0.0, ${LE})`:"1.0"});\n}\n`,
    attributes: [],
    material: Me,
    textures: [IE]
  }
}
const MN = {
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
class PN {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(ee, Me, Pe, Be, fe) {
    Pe !== this.pipeline && (ee.setPipeline(Pe), this.pipeline = Pe), ee.setBindGroup(1, Be, [fe]);
    const Ee = Me.material.bindGroup;
    Ee !== this.materialGroup && (ee.setBindGroup(2, Ee), this.materialGroup = Ee);
    const Ne = Me.program.packGroup;
    Ne && Ne !== this.packGroup && (ee.setBindGroup(lM.d, Ne), this.packGroup = Ne);
    const {
      vertexBuffers: Qe,
      vertexOffsets: Fe
    } = this;
    for (let ge = 0; ge < Me.vertexBuffers.length; ge++) Qe[ge] === Me.vertexBuffers[ge] && Fe[ge] === Me.vertexOffsets[ge] || (ee.setVertexBuffer(ge, Me.vertexBuffers[ge], Me.vertexOffsets[ge]), Qe[ge] = Me.vertexBuffers[ge], Fe[ge] = Me.vertexOffsets[ge]);
    Me.indexBuffer && Me.indexBuffer !== this.indexBuffer && (ee.setIndexBuffer(Me.indexBuffer, Me.indexFormat), this.indexBuffer = Me.indexBuffer)
  }
}
class BN {
  constructor(ee, Me, Pe, Be) {
    this.modelMeshes = ee, this.lMe = Me, this.maker = Pe, this.warnOnce = Be, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (ee, Me) => {
      (Me < -1 || Me > 1) && this.warnOnce(`group:${Me}`, `rendering group ${Me} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(ee) {
    this.collectGroup(ee, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(ee, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(ee, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.lMe.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(fN), this.transparentDraws.sort(EN)
  }
  collectGroup(ee, Me, Pe, Be, fe) {
    const Ee = this.modelMeshes.group(Me),
      Ne = this.lMe.group(Me),
      Qe = 0 === Me ? null === Ne || void 0 === Ne ? void 0 : Ne.opaque : void 0;
    this.collectList(ee, null === Ee || void 0 === Ee ? void 0 : Ee.opaque, Qe || null === Ne || void 0 === Ne ? void 0 : Ne.opaque, Me, !1, Pe, fe), Qe && (this.lMe.drawn += this.maker.bundleDraws(ee, Qe, Me)), this.collectList(ee, null === Ee || void 0 === Ee ? void 0 : Ee.alphaTest, void 0, Me, !1, Pe, fe), this.collectList(ee, null === Ee || void 0 === Ee ? void 0 : Ee.transparent, null === Ne || void 0 === Ne ? void 0 : Ne.transparent, Me, !0, Be, fe)
  }
  collectList(ee, Me, Pe, Be, fe, Ee, Ne) {
    var Qe;
    const Fe = Ee.length;
    Me && this.maker.pushDraws(ee, Me.units, Me.units.length, Be, fe, Ee, Me.rows), Pe && (this.lMe.drawn += this.maker.pushDraws(ee, Pe, Pe.length, Be, fe, Ee));
    const ge = fe ? null === (Qe = this.modelMeshes.group(Be)) || void 0 === Qe ? void 0 : Qe.text : void 0;
    ge && this.maker.pushDraws(ee, ge.units, ge.units.length, Be, !0, Ee, ge.rows), Ne && NN(Ee, Fe)
  }
}

function fN(ee, Me) {
  return ee.program.id - Me.program.id || ee.material.owner.uniqueId - Me.material.owner.uniqueId
}

function EN(ee, Me) {
  return ee.material.owner.uniqueId - Me.material.owner.uniqueId
}

function NN(ee, Me) {
  for (let Pe = Me + 1; Pe < ee.length; Pe++) {
    const Be = ee[Pe];
    let fe = Pe - 1;
    for (; fe >= Me && EN(ee[fe], Be) > 0; fe--) ee[fe + 1] = ee[fe];
    ee[fe + 1] = Be
  }
}
const QN = {};

function FN(ee) {
  return ee.hasThinInstances ? "thin" : ee.Pge || ee._userInstancedBuffersStorage ? "instanced" : "none"
}

function gN(ee, Me, Pe) {
  return ee ? (Pe._needUVs = !0, ee.optimizeUVAllocation && (0, Ae.y)(ee.matrix) ? (Pe[`${Me}DIRECTUV`] = ee.uvSet + 1, Pe[`MAINUV${ee.uvSet+1}`] = !0) : Pe[`${Me}DIRECTUV`] = 0, !0) : (Pe[`${Me}DIRECTUV`] = 0, !1)
}

function UN(ee) {
  const Me = new Map;
  for (const Pe in ee) {
    if (95 === Pe.charCodeAt(0)) continue;
    const Be = ee[Pe],
      fe = typeof Be;
    "number" === fe || "string" === fe ? Me.set(Pe, String(Be)) : Be && "function" !== fe && Me.set(Pe, !0)
  }
  return Me
}

function KN(ee) {
  let Me = "";
  for (const [Pe, Be] of ee) Me += !0 === Be ? `${Pe};` : `${Pe}=${Be};`;
  return Me
}

function kN(ee) {
  const Me = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: Pe
    }
    of ee.features)
    for (const ee in Pe) Me[ee] = Pe[ee];
  return Me
}

function iN(ee) {
  const Me = ee.parts.geometry;
  return null !== Me && void 0 !== Me && Me.live ? Me : null
}

function dN(ee) {
  var Me;
  return null !== (Me = iN(ee)) && void 0 !== Me ? Me : QN
}
class mN {
  constructor(ee, Me, Pe) {
    let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = ee, this.warnOnce = Me, this.programWithModel = Pe, this.packFailed = Be, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(ee, Me, Pe, Be, fe) {
    const Ee = Me.owner;
    let Ne = this.drawStates.get(Me);
    if (!Ne) {
      const ee = Me.parts.materials[Me.range];
      if (!ee) return this.warnOnce("model", `${Pe.name} on ${Ee.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      Ne = {
        defines: kN(ee),
        model: ee,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: fe,
        groupId: Be,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(Me, Ne)
    }
    if (this.programCurrent(Ne, Me, fe, Be)) return Ne.program;
    const {
      model: Qe
    } = Ne, Fe = dN(Me), ge = this.instanceLayout(Ee, fe), Ue = this.definesBits(Ee);
    if (!this.prepareModelDefines(ee, Ee, Qe, Ne.defines, Be, fe)) return null;
    Ne.instancing = fe, Ne.groupId = Be, Ne.modelVersion = Qe.version, Ne.geometry = Fe, Ne.instanceLayout = ge, Ne.definesBits = Ue;
    const Ke = KN(UN(Ne.defines));
    return Ke === Ne.definesKey && Ne.packVariant === this.modelPackVariant && Ne.program && !this.packFailed(Ne.program) || (Ne.definesKey = Ke, Ne.packVariant = this.modelPackVariant, Ne.program = this.programWithModel(Qe, Ne.defines, Ke)), Ne.program
  }
  programCurrent(ee, Me, Pe, Be) {
    return null !== ee.program && !this.packFailed(ee.program) && ee.instancing === Pe && ee.groupId === Be && this.definesHold(ee, Me, Pe)
  }
  definesHold(ee, Me, Pe) {
    return ee.modelVersion === ee.model.version && ee.geometry === dN(Me) && ee.instanceLayout === this.instanceLayout(Me.owner, Pe) && ee.definesBits === this.definesBits(Me.owner) && ee.packVariant === this.modelPackVariant
  }
  modelPackKind(ee) {
    var Me;
    return 0 === this.modelPackVariant ? null : null !== (Me = (0, ve.E)(ee, be.i.name)) && void 0 !== Me && Me.active ? "placed" : ee.item ? "item" : ee.lifeform ? "lifeform" : ee.box ? "box" : null
  }
  instanceLayout(ee, Me) {
    var Pe, Be, fe;
    return "thin" === Me ? null !== (fe = this.resources.OMe.get(ee)) && void 0 !== fe ? fe : null : "instanced" === Me && null !== (Pe = null === (Be = ee._userInstancedBuffersStorage) || void 0 === Be ? void 0 : Be.interleavedKinds) && void 0 !== Pe ? Pe : null
  }
  definesBits(ee) {
    const Me = this.view;
    return (ee.visibility < 1 ? 1 : 0) | (ee.hasVertexAlpha ? 2 : 0) | (ee.applyFog ? 4 : 0) | (ee.useVertexColors ? 8 : 0) | (ee.nonUniformScaling ? 16 : 0) | (Me.fogEnabled && 0 !== Me.fogMode ? 32 : 0) | (Me.lightsEnabled ? 64 : 0) | Me.lightCount << 7
  }
  prepareLightDefines(ee, Me, Pe) {
    let Be = 0;
    if (this.view.lightsEnabled && !Me) {
      const Me = Math.min(Pe, 4);
      for (; Be < this.view.lightCount && (ee[`LIGHT${Be}`] = !0, ee[`LITE_LIGHT${Be}_SLOT`] = Be, Be++, ee._needNormals = !0, Be !== Me););
    }
    for (let fe = Be; fe < 4; fe++) ee[`LIGHT${fe}`] = !1, ee[`LITE_LIGHT${fe}_SLOT`] = void 0
  }
  prepareModelDefines(ee, Me, Pe, Be, fe, Ee) {
    const {
      features: Ne
    } = Pe;
    Be._needNormals = !1, Be._needUVs = !1;
    const Qe = this.view;
    this.prepareLightDefines(Be, Pe.disableLighting, Pe.maxSimultaneousLights), Be.MAINUV1 = !1, Be.MAINUV2 = !1;
    const Fe = Pe.diffuseTexture;
    Fe ? (Be._needUVs = !0, Be.DIFFUSE = !0, Fe.optimizeUVAllocation && (0, Ae.y)(Fe.matrix) ? (Be.DIFFUSEDIRECTUV = Fe.uvSet + 1, Be[`MAINUV${Fe.uvSet+1}`] = !0) : Be.DIFFUSEDIRECTUV = 0, Fe.uvSet > 1 && this.warnOnce(`uvset:${Pe.name}`, `${Pe.name} samples UV set ${Fe.uvSet+1}, which is not supported`)) : (Be.DIFFUSE = !1, Be.DIFFUSEDIRECTUV = 0);
    const ge = Pe.opacityTexture,
      Ue = Pe.emissiveTexture;
    Be.OPACITY = gN(ge, "OPACITY", Be), Be.OPACITYRGB = null !== ge && ge.getAlphaFromRGB, Be.EMISSIVE = gN(Ue, "EMISSIVE", Be), (ge && ge.uvSet > 1 || Ue && Ue.uvSet > 1) && this.warnOnce(`uvset:${Pe.name}`, `${Pe.name} samples a UV set past 2, which is not supported`);
    const Ke = Pe.reflectionTexture,
      ke = null !== Ke;
    if (ke) {
      if (!this.resources.boundTexture(Ke)) return !1;
      Be._needNormals = !0
    }
    Be.REFLECTION = ke, Be.REFLECTIONMAP_3D = ke, Be.REFLECTIONMAP_SKYBOX = ke, Be.REFLECTIONMAP_OPPOSITEZ = ke && (ee.useRightHandedSystem ? !Ke.invertZ : Ke.invertZ), Be.ROUGHNESS = ke && Pe.roughness > 0, Be.REFLECTIONOVERALPHA = ke && Pe.useReflectionOverAlpha, Be.LITE_REFLECTION_LUMINANCE = ke && "cube" === Ke.source.kind && Ke.source.luminance, (Me.skeleton || Me.morphTargetManager) && this.warnOnce(`skin:${Me.name}`, `${Me.name} has bones or morph targets, which are not supported`), Be.FOG = Pe.fogEnabled && Me.applyFog && Qe.fogEnabled && 0 !== Qe.fogMode, Be.NONUNIFORMSCALING = Me.nonUniformScaling;
    const {
      visibility: ie,
      hasVertexAlpha: de
    } = Me;
    Be.ALPHATEST = (0, ve.gb)(Pe, ie, de), Be.ALPHAFROMDIFFUSE = (0, ve.wb)(Pe), Be.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== Pe.transparencyMode, Be.ALPHABLEND = null === Pe.transparencyMode || (0, ve.fb)(Pe, ie, de), Be.PREMULTIPLYALPHA = 7 === Pe.alphaMode || 8 === Pe.alphaMode, Be.EMISSIVEASILLUMINATION = Pe.useEmissiveAsIllumination, Be.LINKEMISSIVEWITHDIFFUSE = Pe.linkEmissiveWithDiffuse, Be.TWOSIDEDLIGHTING = !Pe.backFaceCulling && Pe.twoSidedLighting, Be.INSTANCES = "none" !== Ee, Be.THIN_INSTANCES = "thin" === Ee, Be.LITE_FRONT_LAYER = fe >= 1;
    for (const {
        feature: De,
        state: be,
        active: ve
      }
      of Ne) {
      var me, Oe;
      if (ve) null === (me = (Oe = (0, XM.h)(De)).prepareDefinesBeforeAttributes) || void 0 === me || me.call(Oe, be, Be, ee, Me)
    }
    this.modelPackKind(Pe) && (Be._needNormals = !0), Be.NORMAL = Be._needNormals && Me.isVerticesDataPresent("normal"), Be.UV1 = Be._needUVs && Me.isVerticesDataPresent("uv"), Be.UV2 = Be._needUVs && Me.isVerticesDataPresent("uv2");
    const Re = Me.useVertexColors && Me.isVerticesDataPresent("color");
    Be.VERTEXCOLOR = Re, Be.VERTEXALPHA = Me.hasVertexAlpha && Re, Be.INSTANCESCOLOR = "none" !== Ee && Me.isVerticesDataPresent("instanceColor");
    for (const {
        feature: De,
        state: be,
        active: ve
      }
      of Ne) {
      var ue, Ze;
      if (ve) null === (ue = (Ze = (0, XM.h)(De)).prepareDefines) || void 0 === ue || ue.call(Ze, be, Be, ee, Me, Pe)
    }
    const Se = ee.xd();
    for (const {
        feature: De,
        state: be,
        active: ve
      }
      of Ne) {
      var re, Ie;
      if (ve && !1 === (null === (re = (Ie = (0, XM.h)(De)).isReadyForSubMesh) || void 0 === re ? void 0 : re.call(Ie, be, Be, ee, Se))) return !1
    }
    return !0
  }
}

function ON(ee, Me, Pe) {
  return ee.codeVersion !== Me.version && function(ee, Me) {
    const Pe = [],
      Be = [];
    for (const {
        feature: ke,
        state: ie,
        active: de
      }
      of Me.features) {
      var fe, Ee, Ne, Qe;
      if (de) RN(null === (fe = (Ee = (0, XM.h)(ke)).getCustomCode) || void 0 === fe ? void 0 : fe.call(Ee, ie, "vertex", Ie.d.WGSL), Pe), RN(null === (Ne = (Qe = (0, XM.h)(ke)).getCustomCode) || void 0 === Ne ? void 0 : Ne.call(Qe, ie, "fragment", Ie.d.WGSL), Be)
    }
    const Fe = [];
    for (const {
        feature: ke,
        state: ie
      }
      of Me.features) {
      var ge, Ue;
      const ee = null === (ge = (Ue = (0, XM.h)(ke)).getUniforms) || void 0 === ge ? void 0 : ge.call(Ue, ie, Ie.d.WGSL);
      for (const Me of null !== (Ke = null === ee || void 0 === ee ? void 0 : ee.ubo) && void 0 !== Ke ? Ke : []) {
        var Ke;
        Me.size && Me.type && Fe.push({
          name: Me.name,
          type: Me.type,
          arraySize: Me.arraySize
        })
      }
    }
    ee.vertexCode = Pe, ee.fragmentCode = Be, ee.pluginUniforms = Fe, ee.codeKey = JSON.stringify([Pe, Be, Fe]), ee.codeVersion = Me.version
  }(ee, Me), `${Pe}#${ee.codeKey}`
}

function RN(ee, Me) {
  if (ee)
    for (const Pe in ee) ee[Pe] && Me.push([Pe, ee[Pe]])
}
const uN = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class ZN {
  constructor(ee) {
    this.warnOnce = ee, this.states = new Map
  }
  renderState(ee, Me, Pe, Be) {
    var fe;
    let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      Ne = null !== (fe = ee.sideOrientation) && void 0 !== fe ? fe : Me.sideOrientation;
    Me._getWorldMatrixDeterminant() < 0 && (Ne = 0 === Ne ? 1 : 0);
    const Qe = "triangle-list" === Ee,
      Fe = Pe ? ee.alphaMode : 0,
      ge = (!Pe || (0 === Fe || ee.forceDepthWrite)) && !ee.disableDepthWrite,
      Ue = Qe && ee.backFaceCulling ? ee.cullBackFaces ? "back" : "front" : "none",
      Ke = Qe && 0 !== Ne ? "ccw" : "cw",
      ke = ee.depthFunction,
      ie = Qe ? ee.zOffset : 0,
      de = Qe ? ee.zOffsetUnits : 0,
      me = !ee.disableColorWrite;
    return Be && Be.alphaMode === Fe && Be.depthWrite === ge && Be.depthFunction === ke && Be.cullMode === Ue && Be.frontFace === Ke && Be.zOffset === ie && Be.zOffsetUnits === de && Be.colourWrite === me && Be.topology === Ee ? Be : this.stateFor(Fe, ge, ke, Ue, Ke, ie, de, me, Ee)
  }
  stateFor(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
    const ge = `${ee}|${Me}|${Pe}|${Be}|${fe}|${Ee}|${Ne}|${Qe}|${Fe}`;
    let Ue = this.states.get(ge);
    if (!Ue) {
      var Ke;
      const ke = ee ? EM(ee) : null;
      ee && !ke && this.warnOnce(`alpha:${ee}`, `alpha mode ${ee} is not supported`), Ue = {
        key: ge,
        alphaMode: ee,
        depthFunction: Pe,
        zOffset: Ee,
        zOffsetUnits: Ne,
        topology: Fe,
        blend: ke,
        depthWrite: Me,
        depthCompare: Pe && null !== (Ke = uN.get(Pe)) && void 0 !== Ke ? Ke : null,
        cullMode: Be,
        frontFace: fe,
        depthBias: -Ne,
        depthBiasSlopeScale: -Ee,
        colourWrite: Qe
      }, this.states.set(ge, Ue)
    }
    return Ue
  }
}
var SN = Pe(39813);

function rN(ee) {
  if (!ee.frozen) return -1;
  let Me = ee.version;
  for (const {
      feature: Pe,
      state: Be,
      active: fe
    }
    of ee.features) {
    if (!fe || !Pe.bind) continue;
    const ee = (0, XM.h)(Pe).uniformsVersion;
    if (!ee) return -1;
    Me += ee(Be)
  }
  return Me
}
class IN {
  constructor(ee, Me, Pe) {
    this.slots = ee, this.data = Me, this.textures = Pe, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(ee, Me) {
    this.write4(ee, Me, 0, 0, 0, 1)
  }
  updateFloat2(ee, Me, Pe) {
    this.write4(ee, Me, Pe, 0, 0, 2)
  }
  updateFloat3(ee, Me, Pe, Be) {
    this.write4(ee, Me, Pe, Be, 0, 3)
  }
  updateFloat4(ee, Me, Pe, Be, fe) {
    this.write4(ee, Me, Pe, Be, fe, 4)
  }
  updateVector3(ee, Me) {
    this.write4(ee, Me.x, Me.y, Me.z, 0, 3)
  }
  updateVector4(ee, Me) {
    this.write4(ee, Me.x, Me.y, Me.z, Me.w, 4)
  }
  updateColor3(ee, Me) {
    this.write4(ee, Me.r, Me.g, Me.b, 0, 3)
  }
  updateColor4(ee, Me, Pe) {
    this.write4(ee, Me.r, Me.g, Me.b, Pe, 4)
  }
  updateFloatsFrom(ee, Me, Pe, Be) {
    const fe = this.slots.get(ee);
    if (!fe) return;
    const Ee = this.data,
      Ne = fe.offset;
    for (let Qe = 0; Qe < Be; Qe++) Ee[Ne + Qe] = Me[Pe + Qe]
  }
  updateFloat3TimesFloats(ee, Me, Pe, Be) {
    const fe = this.slots.get(ee);
    if (!fe) return;
    const Ee = this.data,
      Ne = fe.offset;
    Ee[Ne] = Me[Pe] * Be[0], Ee[Ne + 1] = Me[Pe + 1] * Be[1], Ee[Ne + 2] = Me[Pe + 2] * Be[2]
  }
  pMe(ee, Me) {
    const Pe = this.slots.get(ee);
    Pe && this.data.set(Me.m, Pe.offset)
  }
  updateMatrixFloats(ee, Me) {
    const Pe = this.slots.get(ee);
    Pe && this.data.set(Me, Pe.offset)
  }
  updateFloatArray(ee, Me) {
    const Pe = this.slots.get(ee);
    if (!Pe) return;
    if (!Pe.arraySize || Pe.stride === Pe.floats) return void this.data.set(Me, Pe.offset);
    const Be = Math.min(Me.length, Pe.floats * Pe.arraySize);
    for (let fe = 0; fe < Be; fe++) this.data[Pe.offset + Math.floor(fe / Pe.floats) * Pe.stride + fe % Pe.floats] = Me[fe]
  }
  updateArray(ee, Me) {
    this.updateFloatArray(ee, Me)
  }
  setTexture(ee, Me) {
    this.textures.set(ee, Me), this.expected.delete(ee)
  }
  expectTexture(ee) {
    this.textures.set(ee, null), this.expected.add(ee)
  }
  write4(ee, Me, Pe, Be, fe, Ee) {
    const Ne = this.slots.get(ee);
    if (!Ne) return;
    const Qe = this.data,
      Fe = Ne.offset;
    Qe[Fe] = Me, Ee > 1 && (Qe[Fe + 1] = Pe), Ee > 2 && (Qe[Fe + 2] = Be), Ee > 3 && (Qe[Fe + 3] = fe)
  }
}

function DN(ee, Me) {
  const Pe = Hf,
    Be = SN.j,
    fe = ee.lights,
    Ee = Math.min(ee.lightCount, 8);
  for (let Ne = 0; Ne < Ee; Ne++) {
    const ee = Pe.lights + Ne * Pe.lightStride,
      Ee = Ne * SN.c;
    Me[ee] = fe[Ee + Be.vector], Me[ee + 1] = fe[Ee + Be.vector + 1], Me[ee + 2] = fe[Ee + Be.vector + 2], Me[ee + 3] = fe[Ee + Be.kind] === SN.g.directional ? 1 : 0, Me[ee + 4] = fe[Ee + Be.diffuse], Me[ee + 5] = fe[Ee + Be.diffuse + 1], Me[ee + 6] = fe[Ee + Be.diffuse + 2], Me[ee + 7] = fe[Ee + Be.range], Me[ee + 8] = fe[Ee + Be.specular], Me[ee + 9] = fe[Ee + Be.specular + 1], Me[ee + 10] = fe[Ee + Be.specular + 2], Me[ee + 11] = fe[Ee + Be.range]
  }
  Me[Pe.fogInfos] = ee.fogMode, Me[Pe.fogInfos + 1] = ee.fogStart, Me[Pe.fogInfos + 2] = ee.fogEnd, Me[Pe.fogInfos + 3] = ee.fogDensity, Me[Pe.fogColour] = ee.fogColour[0], Me[Pe.fogColour + 1] = ee.fogColour[1], Me[Pe.fogColour + 2] = ee.fogColour[2], Me[Pe.outputHeight] = ee.renderHeight, Me[Pe.animTick] = ee.animTick, Me[Pe.timeMs] = ee.timeMs
}
class bN {
  constructor(ee) {
    this.instancesOf = ee
  }
  refreshModelUniforms(ee, Me, Pe, Be) {
    const fe = rN(Pe);
    if (fe >= 0 && fe === Me.heldVersion && Me.textures.get("diffuseSampler") === Pe.diffuseTexture && Me.textures.get("reflectionCubeSampler") === Pe.reflectionTexture && Me.textures.get("opacitySampler") === Pe.opacityTexture && Me.textures.get("emissiveSampler") === Pe.emissiveTexture) return !0;
    if (fe < 0)
      for (const Ee of this.instancesOf(Pe)) Ee.heldVersion = -1;
    return this.writeModelUniforms(ee, Me, Pe, Be), Me.heldVersion = fe, !1
  }
  writeModelUniforms(ee, Me, Pe, Be) {
    const {
      ubo: fe
    } = Me, Ee = Pe.diffuseTexture, Ne = Pe.diffuseColor;
    fe.updateFloat4("vDiffuseColor", Ne[0], Ne[1], Ne[2], Pe.alpha), Ee && (fe.updateFloat2("vDiffuseInfos", Ee.uvSet, Ee.level), fe.updateMatrixFloats("diffuseMatrix", Ee.matrix)), fe.updateFloat("alphaCutOff", Pe.alphaCutOff), fe.updateFloatsFrom("vEmissiveColor", Pe.emissiveColor, 0, 3), fe.updateFloat3TimesFloats("vAmbientColor", Be.ambientColour, 0, Pe.ambientColor);
    const Qe = Pe.specularColor;
    fe.updateFloat4("vSpecularColor", Qe[0], Qe[1], Qe[2], Pe.specularPower), fe.setTexture("diffuseSampler", Ee);
    const Fe = Pe.opacityTexture;
    Fe && (fe.updateFloat2("vOpacityInfos", Fe.uvSet, Fe.level), fe.updateMatrixFloats("opacityMatrix", Fe.matrix)), fe.setTexture("opacitySampler", Fe);
    const ge = Pe.emissiveTexture;
    ge && (fe.updateFloat2("vEmissiveInfos", ge.uvSet, ge.level), fe.updateMatrixFloats("emissiveMatrix", ge.matrix)), fe.setTexture("emissiveSampler", ge);
    const Ue = Pe.reflectionTexture;
    Ue && fe.updateMatrixFloats("reflectionMatrix", Ue.matrix), fe.updateFloat2("vReflectionInfos", Ue ? Ue.level * ee.iblIntensity : 0, Pe.roughness), fe.setTexture("reflectionCubeSampler", Ue);
    const Ke = ee.xd();
    for (const {
        feature: de,
        state: me,
        active: Oe
      }
      of Pe.features) {
      var ke, ie;
      if (Oe) null === (ke = (ie = (0, XM.h)(de)).bind) || void 0 === ke || ke.call(ie, me, fe, ee, Ke)
    }
  }
}

function vN(ee) {
  const Me = ee.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(Me) ? "u32" : /i32|^vec\di$/.test(Me) ? "i32" : "f32"
}

function nN(ee, Me) {
  const Pe = ee.getSize(),
    Be = vN(Me),
    fe = ee => 4 === Pe ? `${ee}x4` : 2 === Pe ? `${ee}x2` : null;
  if ("f32" === Be) {
    if (5126 === ee.type) return 1 === Pe ? "float32" : Pe >= 2 && Pe <= 4 ? `float32x${Pe}` : null;
    if (!ee.normalized) return null;
    switch (ee.type) {
      case 5121:
        return fe("unorm8");
      case 5120:
        return fe("snorm8");
      case 5123:
        return fe("unorm16");
      case 5122:
        return fe("snorm16")
    }
    return null
  }
  const Ee = "u32" === Be ? "uint" : "sint";
  switch (ee.type) {
    case 5125:
    case 5124:
      return 1 === Pe ? `${Ee}32` : Pe <= 4 ? `${Ee}32x${Pe}` : null;
    case 5121:
    case 5120:
      return fe(`${Ee}8`);
    case 5123:
    case 5122:
      return fe(`${Ee}16`)
  }
  return null
}

function AN(ee) {
  var Me;
  const Pe = /(8|16|32)(?:x(\d))?$/.exec(ee);
  return Pe ? Number(Pe[1]) / 8 * Number(null !== (Me = Pe[2]) && void 0 !== Me ? Me : 1) : 4
}
class aN {
  constructor(ee, Me, Pe) {
    this.resources = ee, this.limits = Me, this.warnOnce = Pe, this.layouts = new Map
  }
  resolveInputs(ee, Me, Pe, Be) {
    const fe = [],
      Ee = Pe.program.attributes,
      Ne = [];
    for (let Ue = 0; Ue < Ee.length; Ue++) {
      const Pe = Ee[Ue],
        Qe = Pe.optional ? null : this.resources.vertexInput(ee, Pe.name, Be);
      if (!Qe) {
        const ee = vN(Pe.type),
          Me = "u32" === ee ? "uint32x4" : "i32" === ee ? "sint32x4" : "float32x4";
        Ne.push(null);
        const Be = fe.find((ee => null === ee.data));
        Be ? Be.attributes.push({
          shaderLocation: Ue,
          offset: 0,
          format: Me
        }) : fe.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: Ue,
            offset: 0,
            format: Me
          }]
        });
        continue
      }
      const Fe = Qe.getBuffer();
      Ne.push(Qe);
      const ge = nN(Qe, Pe.type);
      if (!ge) return this.warnOnce(`format:${Me}:${Pe.name}`, `${Me}'s ${Pe.name} (type ${Qe.type}, size ${Qe.getSize()}) has no WebGPU vertex format`), null;
      const Ke = Qe.getIsInstanced() ? "instance" : "vertex",
        ke = Qe.byteStride,
        ie = AN(ge),
        de = fe.find((ee => ee.data === Fe && ee.stride === ke && ee.step === Ke && Qe.byteOffset >= ee.base && Qe.byteOffset - ee.base + ie <= ke));
      de ? de.attributes.push({
        shaderLocation: Ue,
        offset: Qe.byteOffset - de.base,
        format: ge
      }) : fe.push({
        data: Fe,
        base: Qe.byteOffset,
        stride: ke,
        step: Ke,
        attributes: [{
          shaderLocation: Ue,
          offset: 0,
          format: ge
        }]
      })
    }
    if (fe.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${Me}`, `${Me} needs ${fe.length} vertex buffers`), null;
    let Qe = "";
    for (const Ue of fe) {
      Qe += `${Ue.stride}${"instance"===Ue.step?"i":"v"}`;
      for (const ee of Ue.attributes) Qe += `,${ee.shaderLocation}:${ee.offset}:${ee.format}`;
      Qe += ";"
    }
    let Fe = this.layouts.get(Qe);
    Fe || (Fe = {
      key: Qe,
      buffers: fe.map((ee => ({
        arrayStride: ee.stride,
        stepMode: ee.step,
        attributes: ee.attributes
      }))),
      instanceEnds: fe.map((ee => {
        let Me = -1;
        if ("instance" === ee.step)
          for (const Pe of ee.attributes) Me = Math.max(Me, Pe.offset + AN(Pe.format));
        return Me
      }))
    }, this.layouts.set(Qe, Fe));
    const ge = fe.map((ee => ee.base));
    return {
      program: Pe,
      sources: Ne,
      layout: Fe,
      slotData: fe.map((ee => ee.data)),
      yMe: ge,
      buffers: [],
      offsets: ge,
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

function oN(ee, Me, Pe, Be) {
  const fe = Me.program.program.attributes;
  for (let Ee = 0; Ee < fe.length; Ee++) {
    if ((fe[Ee].optional ? null : Pe.vertexInput(ee, fe[Ee].name, Be)) !== Me.sources[Ee]) return !1
  }
  return !0
}
var wN = Pe(39545);
const JN = new wN.qd,
  XN = new wN.qd,
  lN = new wN.Quaternion,
  GN = new Float64Array(3),
  VN = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  yN = new WeakMap,
  LN = new Float64Array(16);

function CN(ee, Me, Pe) {
  var Be;
  const fe = Pe.worldMatrix;
  ee.updateFloat3("viewFrom", fe[12], fe[13], fe[14]), ee.updateFloatsFrom("zenithOffset", Me.cameraOffset, 0, 3), ee.updateFloatsFrom("up", Me.up, 0, 3), Me.luminance > 0 && yN.set(Me, Me.luminance);
  const Ee = null !== (Be = yN.get(Me)) && void 0 !== Be ? Be : 0;
  var Ne;
  ee.updateFloat("exposure", Ee), ee.updateFloat("exposureScale", Ee > 0 ? (Ne = Ee, Math.log2(2 / Math.pow(Ne, 4))) : 0), ee.updateFloat("turbidity", Me.turbidity), ee.updateFloat("rayleigh", Me.rayleigh), ee.updateFloat("mieStrength", Me.mieCoefficient), ee.updateFloat("mieFocus", Me.mieDirectionalG), ee.updateFloatsFrom("tint", Me.tint, 0, 3), ee.updateFloat("fogOn", Me.fog && Pe.fogEnabled && 0 !== Pe.fogMode ? 1 : 0), ee.updateFloat("ditherOn", Me.dithering ? 1 : 0);
  const Qe = Me.sunPosition;
  if (JN.set(Qe[0], Qe[1], Qe[2]), !Me.useSunPosition) {
    const ee = Math.PI * (Me.inclination - .5),
      Pe = 2 * Math.PI * (Me.azimuth - .5);
    JN.set(Me.distance * Math.cos(Pe) * Math.cos(ee), Me.distance * Math.sin(-ee), Me.distance * Math.sin(Pe) * Math.cos(ee)), wN.Quaternion.FromUnitVectorsToRef(wN.qd.UpReadOnly, XN.set(Me.up[0], Me.up[1], Me.up[2]), lN), JN.rotateByQuaternionToRef(lN, JN)
  }
  ee.updateVector3("sun", JN), GN[0] = JN.x, GN[1] = JN.y, GN[2] = JN.z;
  const Fe = WM(Me, GN, VN);
  ee.updateFloatsFrom("sunDir", Fe.sunDir, 0, 3), ee.updateFloat("sunE", Fe.sunE), ee.updateFloatsFrom("inScatterR", Fe.inScatterR, 0, 3), ee.updateFloatsFrom("inScatterM", Fe.inScatterM, 0, 3), ee.updateFloatsFrom("extinctionBeta", Fe.extinctionBeta, 0, 3), ee.updateFloat("sunsetMix", Fe.sunsetMix), ee.updateFloat("sunDiscE", Fe.sunDiscE), ee.updateFloat("mieScale", Fe.mieScale), ee.updateFloat("mieBase", Fe.mieBase), ee.updateFloat("mieSlope", Fe.mieSlope)
}

function WN(ee, Me) {
  const Pe = Me.fogEnabled && 0 !== Me.fogMode ? 1 : 0,
    Be = Me.fogColour;
  ee.updateFloat3("fogColour", Be[0] * Pe, Be[1] * Pe, Be[2] * Pe), ee.updateFloatsFrom("skyLightColour", Me.skyLightColour, 0, 3), ee.updateFloatsFrom("ambientLightColour", Me.ambientLightColour, 0, 3);
  const fe = Me.mfe;
  ee.updateFloat("sunOpacity", fe[0]), ee.updateFloat("moonOpacity", fe[1]), ee.updateFloat("starOpacity", fe[2])
}

function YN(ee, Me) {
  const Pe = LN;
  Pe[0] = Me.far, Pe[5] = Me.far, Pe[10] = Me.far, Pe[15] = 1;
  const Be = ee.infiniteDistance;
  for (let fe = 0; fe < 3; fe++) Pe[12 + fe] = ee.position[fe] + (Be ? Me.worldMatrix[12 + fe] : 0);
  return LN
}
var TN;
const xN = "earth-sky-lut",
  HN = new WeakMap;

function qN(ee) {
  let Me = HN.get(ee);
  if (!Me) {
    const Pe = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    Me = {
      view: ee.createTexture({
        label: xN,
        size: [...sM],
        format: "rgba16float",
        usage: Pe
      }).createView(),
      sampler: ee.createSampler({
        label: xN,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, HN.set(ee, Me)
  }
  return Me
}

function zN() {
  const {
    lookup: ee,
    lookupSampler: Me
  } = lM.u, Pe = GPUShaderStage.FRAGMENT;
  return [{
    binding: ee,
    visibility: Pe,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: Me,
    visibility: Pe,
    sampler: {
      type: "filtering"
    }
  }]
}

function pN(ee) {
  const {
    view: Me,
    sampler: Pe
  } = qN(ee), {
    lookup: Be,
    lookupSampler: fe
  } = lM.u;
  return [{
    binding: Be,
    resource: Me
  }, {
    binding: fe,
    resource: Pe
  }]
}
const cN = [...new Set((null !== (TN = pE().match(/\bsky\.\w+/g)) && void 0 !== TN ? TN : []).map((ee => ee.slice(4))))].map((ee => DE.slots.get(ee)));
class jN {
  constructor(ee, Me) {
    this.device = ee, this.handle = {}, this.drawn = new Float32Array(DE.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const Pe = qN(ee);
    this.target = Pe.view, Me.bindEngineTexture(this.handle, Pe), this.layout = ee.createBindGroupLayout({
      label: xN,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(ee, Me) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: Pe
    } = this;
    if (cN.every((Me => {
        let {
          offset: Be,
          floats: fe
        } = Me;
        for (let Ee = Be; Ee < Be + fe; Ee++)
          if (ee[Ee] !== Pe[Ee]) return !1;
        return !0
      }))) return;
    let Be = this.groups.get(Me);
    Be || (Be = this.device.createBindGroup({
      label: xN,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: Me
        }
      }]
    }), this.groups.set(Me, Be)), this.pending = {
      data: ee,
      group: Be
    }
  }
  encode(ee) {
    const {
      pending: Me,
      pipeline: Pe
    } = this;
    if (!Me || !Pe) return;
    this.pending = null, this.drawn.set(Me.data.subarray(0, this.drawn.length));
    const Be = ee.beginRenderPass({
      label: xN,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    Be.setPipeline(Pe), Be.setBindGroup(0, Me.group), Be.draw(3), Be.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const ee = this.device.createShaderModule({
      label: xN,
      code: pE()
    });
    this.device.createRenderPipelineAsync({
      label: xN,
      layout: this.device.createPipelineLayout({
        label: xN,
        bindGroupLayouts: [this.layout]
      }),
      vertex: {
        module: ee,
        entryPoint: "vs"
      },
      fragment: {
        module: ee,
        entryPoint: "fs",
        targets: [{
          format: "rgba16float"
        }]
      }
    }).then((ee => {
      this.pipeline = ee
    }), (ee => {
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", ee), UM(this.device, "mesh", xN, ee)
    }))
  }
}
var sN = Pe(39996),
  hN = Pe(39849);
const tN = new Float64Array(9),
  eQ = new Float64Array(3),
  MQ = new Float64Array(4);

function PQ(ee, Me) {
  return tN[3 * ee] * tN[3 * Me] + tN[3 * ee + 1] * tN[3 * Me + 1] + tN[3 * ee + 2] * tN[3 * Me + 2]
}

function BQ(ee, Me, Pe) {
  return eQ[ee] * eQ[Me] - PQ(ee, Me) / Pe
}

function fQ(ee, Me, Pe, Be, fe) {
  const Ee = Math.sqrt(Me * Me - ee * Pe),
    Ne = Math.floor((Me - Ee) / Pe) - 2,
    Qe = Math.ceil((Me + Ee) / Pe) + 2,
    Fe = Pe > 0 && Ne <= Qe;
  MQ[fe] = Fe ? Math.min(Math.max(Ne, 0), Be) : 0, MQ[fe + 1] = Fe ? Math.min(Math.max(Qe, 0), Be) : Be
}

function EQ(ee, Me, Pe, Be, fe, Ee) {
  ee[4 * Me] = Pe, ee[4 * Me + 1] = Be, ee[4 * Me + 2] = fe, ee[4 * Me + 3] = Ee
}

function NQ(ee, Me, Pe, Be, fe) {
  const Ee = Me;
  if (Ee[1] || Ee[3] || Ee[4] || Ee[7] || Ee[12] || Ee[13] || Ee[15] || !(Ee[0] && Ee[5] && Ee[11] && Be > 0 && fe > 0)) return !1;
  const Ne = 1 / Ee[11],
    Qe = 2 / (Ee[0] * Be),
    Fe = -2 / (Ee[5] * fe),
    ge = -(1 + Ee[8] * Ne) / Ee[0],
    Ue = (1 - Ee[9] * Ne) / Ee[5];
  for (let me = 0; me < 3; me++) tN[me] = Pe[me] * Qe, tN[3 + me] = Pe[4 + me] * Fe, tN[6 + me] = Pe[me] * ge + Pe[4 + me] * Ue + Pe[8 + me] * Ne;
  const Ke = PQ(2, 2),
    ke = Math.cos(ee.angle) * Math.sqrt(Ke);
  if (!(ke > 0)) return !1;
  const ie = ee.uniform,
    de = ee.screen;
  de[0] = PQ(0, 0) / Ke, de[1] = 2 * PQ(0, 1) / Ke, de[2] = PQ(1, 1) / Ke, de[3] = 2 * PQ(0, 2) / Ke, de[4] = 2 * PQ(1, 2) / Ke;
  for (let me = 0; me < 3; me++) eQ[me] = (tN[3 * me] * ie[0] + tN[3 * me + 1] * ie[1] + tN[3 * me + 2] * ie[2]) / ke, de[5 + me] = eQ[me];
  return function(ee, Me, Pe, Be) {
    const fe = BQ(0, 0, ee),
      Ee = BQ(0, 1, ee),
      Ne = BQ(1, 1, ee),
      Qe = BQ(0, 2, ee),
      Fe = BQ(1, 2, ee),
      ge = BQ(2, 2, ee),
      Ue = fe * Ne - Ee ** 2;
    fQ(Ne * ge - Fe ** 2, Ee * Fe - Qe * Ne, Ue, Me, 0), fQ(fe * ge - Qe ** 2, Ee * Qe - fe * Fe, Ue, Pe, 2);
    const Ke = MQ[0],
      ke = MQ[1],
      ie = MQ[2],
      de = MQ[3];
    EQ(Be, 0, 0, 0, Me, ie), EQ(Be, 1, 0, de, Me, Pe - de), EQ(Be, 2, 0, ie, Ke, de - ie), EQ(Be, 3, ke, ie, Me - ke, de - ie), EQ(Be, 4, Ke, ie, ke - Ke, de - ie)
  }(Ke, Be, fe, ee.cut), ee.width = Be, ee.height = fe, !0
}
class QQ {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function FQ(ee, Me, Pe, Be, fe) {
  const Ee = ee[Me + 12] - Pe[0],
    Ne = ee[Me + 13] - Pe[1],
    Qe = ee[Me + 14] - Pe[2],
    Fe = Math.hypot(Ee, Ne, Qe),
    ge = Math.hypot(ee[Me], ee[Me + 1], ee[Me + 2]),
    Ue = Math.hypot(ee[Me + 4], ee[Me + 5], ee[Me + 6]);
  return Fe > 0 && ge > 0 && Ue > 0 && (fe.angle = Math.atan(Math.hypot(ge, Ue) / (2 * Fe)) + Be, fe.pad = Be, fe.ringTan = 1.6 * Math.min(ge, Ue) / (2 * Fe), fe.uniform[0] = Ee / Fe, fe.uniform[1] = Ne / Fe, fe.uniform[2] = Qe / Fe, fe.uniform[3] = Math.cos(fe.angle), !0)
}

function gQ(ee, Me, Pe) {
  const Be = Math.min(Math.abs(ee[0]) * Me, Math.abs(ee[5]) * Pe) / 2;
  return Be > 0 ? Math.atan(1 / Be) : Math.PI / 2
}

function UQ(ee, Me) {
  const Pe = ee.angle + Me;
  return Me <= ee.pad && Pe < Math.PI / 2 && Math.tan(Pe) <= ee.ringTan
}

function KQ(ee, Me) {
  const Pe = ee.uniform,
    Be = -Math.sin(ee.angle);
  for (let fe = 8; fe < 24; fe += 4)
    if (Me[fe] * Pe[0] + Me[fe + 1] * Pe[1] + Me[fe + 2] * Pe[2] < Be) return !1;
  return !0
}
const kQ = (ee, Me) => ({
    srcFactor: ee,
    dstFactor: Me,
    operation: "add"
  }),
  iQ = new WeakMap,
  dQ = {
    color: MN.color,
    alpha: kQ("one", "one-minus-src-alpha")
  };
class mQ {
  constructor() {
    this.geometry = (0, hN.k)(function() {
      const ee = (0, sN.g)({
          width: 1,
          height: 1
        }),
        {
          positions: Me,
          normals: Pe,
          uvs: Be,
          indices: fe
        } = ee,
        Ee = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const Ne of [1, 1.6])
        for (let fe = 0; fe < 4; fe++) Me.push(ee.positions[3 * fe] * Ne, ee.positions[3 * fe + 1] * Ne, 0), Pe.push(0, 0, -1), Be.push((ee.uvs[2 * fe] - .5) * Ne + .5, (ee.uvs[2 * fe + 1] - .5) * Ne + .5), Ee.push(1, 1, 1, 0);
      for (let Ne = 0; Ne < 4; Ne++) {
        const ee = (Ne + 1) % 4;
        fe.push(4 + Ne, 8 + Ne, 8 + ee, 4 + Ne, 8 + ee, 4 + ee)
      }
      return {
        positions: Me,
        normals: Pe,
        uvs: Be,
        indices: fe,
        named: {
          color: Ee
        }
      }
    }()), this.cone = new QQ, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new QQ, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  ki(ee, Me, Pe) {
    this.projection.set(Pe.projectionMatrix);
    const Be = gQ(Pe.projectionMatrix, Pe.renderWidth, Pe.renderHeight),
      fe = this.eye;
    for (let Ne = 0; Ne < 3; Ne++) fe[Ne] = Pe.worldMatrix[12 + Ne];
    this.width = Pe.renderWidth, this.height = Pe.renderHeight, this.sighted = null;
    let Ee = null;
    for (const Ne of ee) {
      const ee = Ne.material.model,
        Qe = Ne.slotOffset / 4,
        Fe = this.spare;
      if (null !== ee && void 0 !== ee && ee.skyBody && ee.alpha * Me[Qe + 16] > 0 && (this.sighted ??= Ne, FQ(Me, Qe, fe, Be, Fe) && KQ(Fe, Pe.frustum) && UQ(Fe, Be))) {
        if (Ee) return null;
        Ee = Ne, this.spare = this.cone, this.cone = Fe, this.opaque = ee.alpha * Me[Qe + 16] >= 1
      }
    }
    return Ee && NQ(this.cone, Pe.projectionMatrix, Pe.worldMatrix, Pe.renderWidth, Pe.renderHeight) ? Ee : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(ee, Me, Pe) {
    const Be = this.madeOf;
    return Be[0] === ee && Be[1] === Me && Be[2] === Pe.program && Be[3] === Pe.state || (Be.splice(0, 4, ee, Me, Pe.program, Pe.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(ee, Me) {
    (this.building ? Me && this.complete : this.warmOn.has(ee)) ? this.warmOn.add(ee): (this.warmOn.delete(ee), this.cold = !0)
  }
  secondKey(ee) {
    let Me = this.secondKeys.get(ee);
    return Me || (Me = {}, this.secondKeys.set(ee, Me)), Me
  }
  warm(ee) {
    for (const Me of ee) this.warmDraw(Me)
  }
  warmDraw(ee) {
    let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    ee ? Me.push(ee) : this.complete = !1
  }
  set(ee, Me, Pe, Be, fe, Ee, Ne) {
    for (const Qe of ee) Qe === fe ? this.list.push(Ee, Ne) : this.list.push(Qe === ee[0] ? Me : Qe === Pe ? Be : Qe);
    this.twins.set(Me, ee[0]), this.needs.push(Me, ee[0]), Be && (this.twins.set(Be, Pe), this.needs.push(Be, Pe)), this.needs.push(Ee, Ne)
  }
  setNight(ee, Me, Pe, Be) {
    this.list.push(ee[0], Be, Me);
    for (const fe of ee) fe !== ee[0] && fe !== Me && fe !== Pe && this.list.push(fe);
    this.needs.push(ee[0], Me, Be)
  }
  draw(ee, Me) {
    if (0 === this.twins.size) return Me(this.list);
    const {
      cut: Pe,
      width: Be,
      height: fe
    } = this.cone, Ee = this.one;
    let Ne = 0;
    for (const Qe of this.list) {
      const Fe = this.twins.get(Qe);
      if (Ee[0] = Qe, Fe) {
        for (let Be = 0; Be < Pe.length; Be += 4) Pe[Be + 2] > 0 && Pe[Be + 3] > 0 && (ee.setScissorRect(Pe[Be], Pe[Be + 1], Pe[Be + 2], Pe[Be + 3]), Ee[0] = Be < 16 ? Fe : Qe, Ne += Me(Ee));
        ee.setScissorRect(0, 0, Be, fe)
      } else Ne += Me(Ee)
    }
    return Ne
  }
  fits(ee) {
    const {
      targetWidth: Me,
      targetHeight: Pe
    } = ee;
    return Me === this.cone.width && Pe === this.cone.height && UQ(this.cone, gQ(this.projection, Me, Pe))
  }
  aheadOn(ee) {
    return this.ahead && ee.targetWidth === this.width && ee.targetHeight === this.height
  }
}
class OQ {
  constructor(ee, Me) {
    this.device = ee, this.resources = Me, this.version = 0, this.data = new Float32Array(QP.floats), this.ubo = new IN(QP.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(ee, Me, Pe, Be) {
    var fe;
    if (! function(ee) {
        return !!ee && MP.b.some((Me => {
          var Pe;
          return !(null === (Pe = (0, GM.d)(ee.defineFor(Me))) || void 0 === Pe || !Pe.sky)
        }))
      }(Be)) return;
    const Ee = this.ubo;
    let Ne = gP;
    Me && (CN(Ee, Me, ee), WN(Ee, ee), Ee.updateFloat4("fogInfos", ee.fogMode, ee.fogStart, ee.fogEnd, ee.fogDensity), Ee.updateFloatsFrom("boxCentre", YN(Me, ee), 12, 3), Ee.updateFloat("boxHalf", ee.far / 2), Ne = UP);
    let Qe = null;
    !Me && Pe && (Qe = this.resources.boundTexture(Pe), Qe && (Ee.updateMatrixFloats("cubeMatrix", Pe.matrix), Ee.updateFloat("cubeLevel", Pe.level), Ee.updateFloat("cubeOppositeZ", Pe.invertZ ? 1 : 0), Ee.updateFloat("cubeLuminance", "cube" === Pe.source.kind && Pe.source.luminance ? 1 : 0), Ne = KP)), Ee.updateFloatsFrom("clear", ee.clearColour, 0, 3), Ee.updateFloat("kind", Ne), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (fe = Qe) && void 0 !== fe ? fe : this.standInCube())
  }
  entries() {
    var ee;
    const Me = lM.u,
      Pe = null !== (ee = this.cube) && void 0 !== ee ? ee : this.standInCube();
    return [{
      binding: Me.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: Me.cube,
      resource: Pe.view
    }, {
      binding: Me.sampler,
      resource: Pe.sampler
    }, ...pN(this.device)]
  }
  bindCube(ee) {
    var Me;
    (null === (Me = this.cube) || void 0 === Me ? void 0 : Me.view) === ee.view && this.cube.sampler === ee.sampler || (this.cube = ee, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * QP.floats,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.buffer
  }
  standInCube() {
    if (!this.standIn) {
      const ee = this.device.createTexture({
        label: "shader-pack-sky-stand-in",
        size: [1, 1, 6],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING,
        textureBindingViewDimension: "cube"
      });
      this.standIn = {
        view: ee.createView({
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
var RQ = Pe(41362);
const uQ = new WeakMap,
  ZQ = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  SQ = new WeakMap;

function rQ(ee) {
  let Me = SQ.get(ee);
  if (!Me) {
    const Pe = lM.r,
      Be = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      fe = ee.createTexture({
        label: "shader-pack-noise",
        size: [Pe, Pe],
        format: "rgba8unorm",
        usage: Be
      });
    ee.queue.writeTexture({
      texture: fe
    }, (0, lM.H)(), {
      bytesPerRow: 4 * Pe
    }, [Pe, Pe]);
    const Ee = ee.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    Me = {
      view: fe.createView(),
      sampler: Ee
    }, SQ.set(ee, Me)
  }
  return Me
}
const IQ = {
  tile: new WeakMap,
  reach: new WeakMap
};

function DQ(ee, Me) {
  let Pe = IQ[Me].get(ee);
  if (!Pe) {
    const Be = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [fe, Ee] = "tile" === Me ? ["sky-cells", "r32float"] : ["sky-cell-reach", RQ.j.reach.format];
    Pe = ee.createTexture({
      label: fe,
      size: [RQ.j.size, RQ.j.size],
      format: Ee,
      usage: Be
    }).createView(), IQ[Me].set(ee, Pe)
  }
  return Pe
}

function bQ(ee) {
  return DQ(ee, "tile")
}

function vQ(ee) {
  return DQ(ee, "reach")
}

function nQ(ee) {
  return `${ee.depth?"-depth":""}${ee.sunShadow?"-shadow":""}${ee.shadowMask?"-mask":""}${ee.sky?"-sky":""}${ee.noise?"-noise":""}${ee.cells?"-cells":""}${"reach"===ee.cells?"-reach":""}`
}

function AQ(ee) {
  let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${ee.depth||Me&&ee.shadowMask?"terrain-":""}shader-pack-inputs${nQ(ee)}`
}

function aQ(ee, Me) {
  let Pe = uQ.get(ee);
  Pe || (Pe = new Map, uQ.set(ee, Pe));
  const Be = nQ(Me);
  let fe = Pe.get(Be);
  if (!fe) {
    const Ee = [{
      binding: lM.b,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: lM.e
      }
    }, {
      binding: lM.D,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (Me.depth && Ee.push({
        binding: lM.t,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), Me.sunShadow && Ee.push(... function() {
        const ee = GPUShaderStage.FRAGMENT,
          Me = lM.x;
        return [{
          binding: Me.uniform,
          visibility: ee,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: Me.Hk,
          visibility: ee,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Me.special,
          visibility: ee,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Me.volume,
          visibility: ee,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: Me.sampler,
          visibility: ee,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: Me.entities,
          visibility: ee,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Me.entityGrids,
          visibility: ee,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), Me.shadowMask && Ee.push({
        binding: lM.B,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), Me.sky && Ee.push(... function() {
        const ee = GPUShaderStage.FRAGMENT,
          Me = lM.u;
        return [{
          binding: Me.uniform,
          visibility: ee,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * QP.floats
          }
        }, {
          binding: Me.cube,
          visibility: ee,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: Me.sampler,
          visibility: ee,
          sampler: {
            type: "filtering"
          }
        }, ...zN()]
      }()), Me.noise && Ee.push(... function() {
        const ee = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: lM.n.texture,
          visibility: ee,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: lM.n.sampler,
          visibility: ee,
          sampler: {
            type: "filtering"
          }
        }]
      }()), Me.cells) {
      const ee = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      Ee.push({
        binding: RQ.j.texture,
        visibility: ee,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === Me.cells && Ee.push({
        binding: RQ.j.reach.texture,
        visibility: ee,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    fe = ee.createBindGroupLayout({
      label: AQ(Me),
      entries: Ee
    }), Pe.set(Be, fe)
  }
  return fe
}

function oQ(ee) {
  return aQ(ee, ZQ)
}

function wQ(ee, Me) {
  if (!Me) return !1;
  const Pe = (0, GM.d)(ee);
  return !!Pe && LB(Pe, Me)
}

function JQ(ee) {
  var Me;
  return !(null === (Me = (0, GM.d)(ee)) || void 0 === Me || !Me.sky)
}

function XQ(ee) {
  var Me;
  return !(null === (Me = (0, GM.d)(ee)) || void 0 === Me || !Me.noise)
}

function lQ(ee) {
  const Me = (0, GM.d)(ee);
  return null !== Me && void 0 !== Me && Me.skyCellReach ? "reach" : !(null === Me || void 0 === Me || !Me.skyCells) && "tile"
}

function GQ(ee, Me) {
  let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!Of(Me)) return [];
  return [aQ(ee, {
    depth: Ff(Me.packVariant),
    sunShadow: wQ(Me.packVariant, Pe),
    shadowMask: Be,
    sky: JQ(Me.packVariant),
    noise: XQ(Me.packVariant),
    cells: lQ(Me.packVariant)
  })]
}
class VQ {
  constructor(ee, Me) {
    let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = ee, this.sunShadow = Pe, this.sky = Be, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(lM.e), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = ee.createBuffer({
      label: "shader-pack-inputs",
      size: lM.e,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const fe = (0, lM.E)(Me);
    this.textures = ee.createBuffer({
      label: "shader-pack-textures",
      size: fe.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), ee.queue.writeBuffer(this.textures, 0, fe), this.bindGroup = ee.createBindGroup({
      label: "shader-pack-inputs",
      layout: oQ(ee),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: lM.b,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: lM.D,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(ee, Me, Pe) {
    (0, lM.J)(this.data, {
      seconds: ee.seconds(),
      lit: Pe,
      renderOffset: ee.renderOffset(),
      sunDirection: ee.sunDirection(),
      eyePosition: Me,
      shadowDirection: ee.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(ee, Me) {
    var Pe;
    let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      fe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      Ee = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      Ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const Qe = Me ? this.sunShadow : null;
    if ((Me || Be) && !Qe) throw new Error("A shader pack program binds sun shadows on a page without them");
    const Fe = fe ? this.sky : null;
    if (fe && !Fe) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!ee && !Qe && !Fe && !Ee && !Ne) return this.bindGroup;
    ee && this.depthView !== ee && (this.depthView = ee, this.forgetGroups((ee => ee.depth))), Be && this.maskView !== Be && (this.maskView = Be, this.forgetGroups((ee => !!ee.shadowMask))), Fe && this.skyVersion !== Fe.version && (this.skyVersion = Fe.version, this.forgetGroups((ee => !!ee.sky)));
    const ge = (ee ? 1 : 0) | (Qe ? 2 : 0) | (Be ? 4 : 0) | (Fe ? 8 : 0) | (Ee ? 16 : 0) | (Ne ? 32 : 0) | ("reach" === Ne ? 64 : 0);
    let Ue = null === (Pe = this.partsBindGroups[ge]) || void 0 === Pe ? void 0 : Pe.group;
    if (!Ue) {
      const Me = {
          depth: !!ee,
          sunShadow: !!Qe,
          shadowMask: !!Be,
          sky: fe,
          noise: Ee,
          cells: Ne
        },
        Pe = this.entries();
      if (ee && Pe.push({
          binding: lM.t,
          resource: ee
        }), Qe && Pe.push(...Qe.entries()), Be && Pe.push({
          binding: lM.B,
          resource: Be
        }), Fe && Pe.push(...Fe.entries()), Ee) {
        const {
          view: ee,
          sampler: Me
        } = rQ(this.device);
        Pe.push({
          binding: lM.n.texture,
          resource: ee
        }, {
          binding: lM.n.sampler,
          resource: Me
        })
      }
      Ne && Pe.push({
        binding: RQ.j.texture,
        resource: bQ(this.device)
      }), "reach" === Ne && Pe.push({
        binding: RQ.j.reach.texture,
        resource: vQ(this.device)
      }), Ue = this.device.createBindGroup({
        label: AQ(Me, !0),
        layout: aQ(this.device, Me),
        entries: Pe
      }), this.partsBindGroups[ge] = {
        parts: Me,
        group: Ue
      }
    }
    return Ue
  }
  forgetGroups(ee) {
    for (const [Me, Pe] of this.partsBindGroups.entries()) Pe && ee(Pe.parts) && (this.partsBindGroups[Me] = void 0)
  }
  bind(ee, Me) {
    let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    ee.setBindGroup(lM.d, this.bindGroupFor(Me, Pe, Be, fe, Ee, Ne))
  }
}
const yQ = {
  name: "earthSky",
  uniqueId: -1
};
class LQ {
  constructor(ee, Me, Pe) {
    this.meshes = ee, this.device = Me, this.resources = Pe, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new mQ, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0
  }
  earthSkyProgramFor(ee) {
    const Me = this.plainEarthSky(ee);
    if (0 === this.skyPackVariant) return Me;
    const Pe = this.skyPackVariant,
      Be = hE(Pe),
      fe = this.meshes.programOnce(Be, Be, {
        ...ZQ,
        noise: XQ(Pe),
        cells: lQ(Pe)
      }, "the shader pack's sky program, so the sky draws without the pack", (() => tE(Pe)));
    return fe && !fe.failed ? fe : Me
  }
  plainEarthSky(ee) {
    return ee ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", tE(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", tE(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const ee = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(hE(this.skyPackVariant));
    return ee && !ee.failed ? ee.key : "earthSky"
  }
  pushEarthSky(ee, Me) {
    this.earthSkyLut ??= new jN(this.device, this.resources);
    const Pe = this.meshes.lists.skyDraws[0],
      Be = Pe && function(ee) {
        var Me;
        const Pe = ee.material.model,
          Be = null === Pe || void 0 === Pe ? void 0 : Pe.reflectionTexture,
          fe = null === (Me = ee.unit) || void 0 === Me ? void 0 : Me.owner;
        if (null === Pe || void 0 === Pe || !Pe.stars || !Be || "cube" !== Be.source.kind || !Be.source.luminance || Be.invertZ || !fe) return !1;
        return function(ee) {
          for (let Me = 0; Me < 16; Me++)
            if (ee[Me] !== (Me % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(Be.matrix) && fe.infiniteDistance && function(ee) {
          const Me = ee[0];
          return Me > 0 && ee[5] === Me && ee[10] === Me && 0 === ee[1] && 0 === ee[2] && 0 === ee[4] && 0 === ee[6] && 0 === ee[8] && 0 === ee[9]
        }(fe.getWorldMatrix().m) && !(Pe.fogEnabled && fe.applyFog)
      }(Pe) ? Pe : null;
    let fe = null;
    if (Be) {
      const ee = Be.material.model.reflectionTexture;
      fe = this.starsAt ??= {
        cube: ee,
        brightness: 0
      }, fe.cube = ee, fe.brightness = function(ee, Me) {
        var Pe, Be;
        const fe = ee.material.model;
        return fe.reflectionTexture.level * Me * fe.alpha * (null !== (Pe = null === (Be = ee.unit) || void 0 === Be ? void 0 : Be.owner.visibility) && void 0 !== Pe ? Pe : 1)
      }(Be, Me)
    }
    if (0 !== this.skyPackVariant) return void this.pushPackSky(ee, Be, fe);
    const Ee = !!fe && fe.brightness > 0,
      Ne = this.earthSkyDraw(this.earthSkyProgramFor(Ee), ee, fe);
    if (!Ne) return;
    this.placeEarthSky(Ne, ee);
    const Qe = this.meshes.compiling > 0 || !Ne.inputs.pipeline;
    !Ee && Qe ? this.standIn(Ne, this.plainEarthSky(!0), ee, fe) : Qe && this.earthSkyStarless && this.standIn(Ne, this.earthSkyStarless, ee, null), Be && this.meshes.lists.skyDraws.shift(), Ne.warms = Be, this.meshes.lists.skyDraws.unshift(Ne)
  }
  pushPackSky(ee, Me, Pe) {
    const Be = this.earthSkyProgramFor(!1),
      fe = Be.program.material.slots.has(vE),
      Ee = Me && Pe.brightness > 0 && fe ? this.starsProgram(!1) : null,
      Ne = Ee && this.earthSkyDraw(Ee, ee, Pe),
      Qe = this.earthSkyDraw(Be, ee, null);
    if (!Qe) return;
    const Fe = this.plainEarthSky(!1),
      ge = Be !== Fe && (this.meshes.compiling > 0 || !Qe.inputs.pipeline || this.meshes.awaitsCells(Be));
    if (this.placeEarthSky(Qe, ee), ge) {
      this.standIn(Qe, Fe, ee, null);
      const Pe = Me ? this.plainEarthSky(!0) : this.earthSkyProgram;
      Qe.whileCompiling && Pe && this.standIn(Qe.whileCompiling, Pe, ee, null)
    }
    const Ue = Ne && this.earthSkyDraw(Be, ee, null, !0);
    Ue && (Ue.slotOffset = Ne.slotOffset = Qe.slotOffset, Ue.whileCompiling = Qe, Ue.needs = Ne, Ne.whileCompiling = Me, Ne.needs = Ue, this.meshes.lists.skyDraws[0] = Ne), this.meshes.lists.skyDraws.unshift(Ue || Qe), fe && this.pushSkyBodyCover(ee, Be, Ue ? Ne : null, Pe)
  }
  pushSkyBodyCover(ee, Me, Pe, Be) {
    const fe = this.skyBodyCover,
      Ee = this.meshes.lists.skyDraws,
      Ne = fe.ki(Ee, this.meshes.meshSlots.data, this.meshes.view),
      Qe = fe.sighted;
    if (!Qe && !Be) return;
    if (this.coverProgram(Me), !Ne) {
      if (Qe && (fe.ahead = !0, fe.warming("ahead", Me, Qe))) {
        if (fe.warmDraw(this.bodyCoverDraw(Qe, Qe.program, 2)), this.ringedProgram(Qe)) {
          const Ee = this.coverDraws(ee, Me, Pe, Be, Qe);
          fe.warm(Pe ? Ee : [Ee[0], Ee[2], Ee[3]]), this.warmCoverGate(ee, Me, Pe)
        }
        Pe || this.warmDusk(ee, Me)
      }
      return
    }
    const Fe = null !== Pe && fe.opaque,
      ge = fe.warming(Fe ? "once" : Pe ? "pass" : "day", Me, Ne);
    if (Fe) {
      const Qe = this.bodyCoverDraw(Ne, Ne.program, 2);
      return void(Qe && (Qe.count = 6, fe.setNight(Ee, Pe, Ne, Qe), ge && this.ringedProgram(Ne) && (fe.warm(this.coverDraws(ee, Me, Pe, Be, Ne)), this.warmCoverGate(ee, Me, Pe))))
    }
    const Ue = this.coverDraws(ee, Me, Pe, Be, Ne),
      Ke = Ue[0],
      ke = Ue[1],
      ie = Ue[2],
      de = Ue[3];
    Ke && ie && de && (ke || !Pe) && (Ke.slotOffset = Ee[0].slotOffset, ke && (ke.slotOffset = Ke.slotOffset), fe.set(Ee, Ke, Pe, ke, Ne, ie, de), ge && (fe.warmDraw(this.bodyCoverDraw(Ne, Ne.program, 2)), this.warmCoverGate(ee, Me, Pe))), ge && !Pe && (fe.ahead ||= !this.ringedProgram(Ne), this.warmDusk(ee, Me))
  }
  warmCoverGate(ee, Me, Pe) {
    const Be = this.coverProgram(Me);
    this.skyBodyCover.warmDraw(Be && this.earthSkyDraw(Be, ee, null, null === Pe, this.skyBodyCover.cone.screen))
  }
  warmDusk(ee, Me) {
    const Pe = this.skyBodyCover;
    Pe.warmDraw(this.earthSkyDraw(this.starsProgram(!1), ee, null), Pe.dusk), Pe.warmDraw(this.earthSkyDraw(this.starsProgram(!0), ee, null, !1, Pe.cone.screen), Pe.dusk), Pe.warmDraw(this.earthSkyDraw(Me, ee, null, !0), Pe.dusk)
  }
  coverDraws(ee, Me, Pe, Be, fe) {
    const Ee = this.coverProgram(Me),
      Ne = this.skyBodyCover.cone.screen,
      Qe = this.coverMade;
    Qe[0] = Ee && this.earthSkyDraw(Ee, ee, null, null !== Pe, Ne), Qe[1] = Pe && this.earthSkyDraw(this.starsProgram(!0), ee, Be, !1, Ne);
    const Fe = this.ringedProgram(fe);
    return Qe[2] = Fe && this.bodyCoverDraw(fe, Fe, 0), Qe[3] = Fe && Qe[2] && this.bodyCoverDraw(fe, Fe, 1), Qe
  }
  coverProgram(ee) {
    var Me;
    if ((null === (Me = this.covered) || void 0 === Me ? void 0 : Me[0]) !== ee) {
      const Me = this.meshes.programOnce(`${ee.key}-cover`, `${ee.key}-cover`, ee.packParts, "the sky's cover of the sun and moon", (() => tE(this.skyPackVariant, {
        cover: !0
      })));
      this.covered = [ee, Me], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(ee) {
    return ee ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", eN(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", eN(), "earthSky")
  }
  ringedProgram(ee) {
    const Me = this.ringedPrograms.get(ee.program);
    if (void 0 !== Me) return Me;
    const Pe = this.meshes.drawDefines.drawStates.get(ee.unit);
    if (!Pe) return null;
    const Be = Pe.defines,
      fe = {
        ...Be,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      Ee = Be.ALPHABLEND && !(Be.ALPHATEST || Be.VERTEXCOLOR || Be.INSTANCES || Be.PREMULTIPLYALPHA) ? this.meshes.programWithModel(Pe.model, fe, KN(UN(fe))) : null;
    return this.ringedPrograms.set(ee.program, Ee), Ee
  }
  bodyCoverDraw(ee, Me, Pe) {
    const Be = this.skyBodyCover.geometry,
      fe = ee.material.model,
      Ee = this.meshes.modelInstance(fe, Me),
      Ne = Ee.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(ee.unit.owner.oW(), Ee, fe, this.meshes.view),
      Qe = 1 === Pe ? this.skyBodyCover.secondKey(Ee) : Ee,
      Fe = this.meshes.bindMaterial(Ee, Ne) && this.meshes.vertexInputs(Qe, Be, "skyBodyCover", Me, Be),
      ge = this.resources.modelIndex(Be),
      Ue = this.resources.gpuBuffer(ge);
    if (!Fe || !Ue) return null;
    const Ke = this.meshes.makeDraw(Me, Fe, function(ee) {
      let Me = iQ.get(ee);
      if (!Me) {
        const Pe = kQ("dst-alpha", "one-minus-dst-alpha");
        Me = [{
          ...ee,
          key: `${ee.key}|cover-body1`,
          blend: kQ("zero", "one"),
          blendAlpha: kQ("zero", "src-alpha")
        }, {
          ...ee,
          key: `${ee.key}|cover-body2`,
          blend: Pe,
          blendAlpha: kQ("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...ee,
          key: `${ee.key}|cover-night`,
          blend: Pe,
          blendAlpha: kQ("zero", "zero"),
          canvasAlphaOne: !0
        }], iQ.set(ee, Me)
      }
      return Me
    }(ee.state)[Pe], Ee, 1);
    return Ke.indexBuffer = Ue, Ke.indexFormat = this.resources.indexFormat(ge), Ke.count = 30, Ke.slotOffset = ee.slotOffset, Ke
  }
  placeEarthSky(ee, Me) {
    this.earthSkyLut.update(ee.material.data, ee.material.buffer);
    const Pe = YN(Me, this.meshes.view);
    ee.slotOffset = this.meshes.writeMeshSlot(Pe, 1), ee.whileCompiling = null, ee.warms = null
  }
  standIn(ee, Me, Pe, Be) {
    const fe = Me === ee.program ? null : this.earthSkyDraw(Me, Pe, Be);
    fe && (fe.slotOffset = ee.slotOffset, fe.whileCompiling = fe.needs = fe.warms = null, ee.whileCompiling = fe)
  }
  earthSkyDraw(ee, Me, Pe) {
    let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const Ee = Be ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let Ne = Ee.get(ee);
    Ne || (Ne = this.meshes.newMaterialInstance(yQ, null, ee), Ne.ubo.setTexture(HE.name, this.earthSkyLut.handle), Ee.set(ee, Ne)), CN(Ne.ubo, Me, this.meshes.view), fe && Ne.ubo.updateFloatsFrom(aE, fe, 0, 8), "earthSky" === ee.kind ? (Ne.ubo.updateFloat("stars", Pe ? Pe.brightness : 0), Ne.ubo.setTexture(IE.name, Pe ? Pe.cube : this.noStarsCube())) : (WN(Ne.ubo, this.meshes.view), Ne.ubo.updateFloat(vE, Be ? 1 : 0));
    const Qe = this.meshes.vertexInputs(Ne, yQ, "earthSky", ee, null);
    if (ee.failed || !Qe || !this.meshes.bindMaterial(Ne, !1)) return null;
    let Fe = Qe.state;
    if (!Fe)
      if (Fe = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), ee === this.earthSkyStarsOnly || ee === this.earthSkyStarsCover) {
        const {
          color: Me,
          alpha: Pe
        } = ee === this.earthSkyStarsOnly ? MN : dQ;
        Fe = {
          ...Fe,
          key: `${Fe.key}|stars`,
          blend: Me,
          blendAlpha: Pe
        }
      } else Be && (Fe = {
        ...Fe,
        key: `${Fe.key}|open`,
        gateOpen: !0
      });
    const ge = this.meshes.makeDraw(ee, Qe, Fe, Ne, 1);
    return ge.count = uE.length, ge
  }
  noStarsCube() {
    if (!this.noStars) {
      const ee = "earth-sky-no-stars",
        Me = this.device.createTexture({
          label: ee,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: Me.createView({
          dimension: "cube"
        }),
        sampler: this.device.createSampler({
          label: ee
        })
      })
    }
    return this.noStars
  }
}
const CQ = "sky-cells",
  WQ = new WeakMap;

function YQ(ee, Me) {
  return ee.createBindGroupLayout({
    label: CQ,
    entries: Me
  })
}
class TQ {
  constructor(ee) {
    this.device = ee, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const Me = GPUShaderStage.COMPUTE,
      {
        out: Pe
      } = RQ.j.bindings,
      Be = YQ(ee, [{
        binding: Pe,
        visibility: Me,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      fe = YQ(ee, [{
        binding: lM.b,
        visibility: Me,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: lM.n.texture,
        visibility: Me,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: lM.n.sampler,
        visibility: Me,
        sampler: {
          type: "filtering"
        }
      }]),
      Ee = YQ(ee, []);
    this.layout = ee.createPipelineLayout({
      label: CQ,
      bindGroupLayouts: [Be, Ee, Ee, fe]
    });
    const Ne = ee.createBuffer({
        label: CQ,
        size: lM.e,
        usage: GPUBufferUsage.UNIFORM
      }),
      Qe = rQ(ee);
    this.groups = {
      own: ee.createBindGroup({
        label: CQ,
        layout: Be,
        entries: [{
          binding: Pe,
          resource: bQ(ee)
        }]
      }),
      empty: ee.createBindGroup({
        label: CQ,
        layout: Ee,
        entries: []
      }),
      pack: ee.createBindGroup({
        label: CQ,
        layout: fe,
        entries: [{
          binding: lM.b,
          resource: {
            buffer: Ne
          }
        }, {
          binding: lM.n.texture,
          resource: Qe.view
        }, {
          binding: lM.n.sampler,
          resource: Qe.sampler
        }]
      })
    }
  }
  update(ee) {
    var Me, Pe;
    const Be = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.skyCellsCodeId()) && void 0 !== Me ? Me : 0;
    this.readsReach = 0 !== Be && !0 === (null === ee || void 0 === ee ? void 0 : ee.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), Be !== this.codeId && (this.codeId = Be, this.pipeline = null, this.failed = !1, 0 === Be || this.baked || this.build(Be));
    const fe = this.baked ? null : this.pipeline;
    (fe || (this.baked || this.failed) && this.reachDue && null !== (Pe = this.reach) && void 0 !== Pe && Pe.pipeline) && this.submit(fe), WQ.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
  }
  get baked() {
    return this.tile === this.codeId
  }
  get reachDue() {
    var ee;
    return this.readsReach && this.reached !== this.tile && !(null !== (ee = this.reach) && void 0 !== ee && ee.failed)
  }
  get reachCompiling() {
    return this.readsReach && !!this.reach && !this.reach.pipeline && !this.reach.failed
  }
  get compiling() {
    return 0 !== this.codeId && !this.baked && !this.pipeline && !this.failed || this.reachCompiling
  }
  submit(ee) {
    var Me;
    const {
      own: Pe,
      empty: Be,
      pack: fe
    } = this.groups, Ee = this.device.createCommandEncoder({
      label: CQ
    }), Ne = Ee.beginComputePass({
      label: CQ
    });
    ee && (Ne.setPipeline(ee), Ne.setBindGroup(0, Pe), Ne.setBindGroup(1, Be), Ne.setBindGroup(2, Be), Ne.setBindGroup(lM.d, fe), Ne.dispatchWorkgroups(RQ.j.workgroups, RQ.j.workgroups), this.tile = this.codeId);
    const Qe = this.reachDue ? null === (Me = this.reach) || void 0 === Me ? void 0 : Me.pipeline : null;
    Qe && (Ne.setPipeline(Qe), Ne.setBindGroup(0, this.reach.group), Ne.dispatchWorkgroups(RQ.j.reach.workgroups, RQ.j.reach.workgroups), this.reached = this.tile), Ne.end(), this.device.queue.submit([Ee.finish()])
  }
  build(ee) {
    const Me = (0, GM.d)(ee).code,
      Pe = this.device.createShaderModule({
        label: CQ,
        code: (0, lM.F)() + Me + RQ.e
      }),
      Be = RQ.j.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${CQ}-${Be}`,
      layout: this.layout,
      compute: {
        module: Pe,
        entryPoint: Be
      }
    }).then((Me => {
      this.codeId === ee && (this.pipeline = Me)
    }), (Me => {
      this.codeId === ee && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", Me), UM(this.device, "mesh", CQ, Me))
    }))
  }
  buildReach() {
    const {
      bindings: ee,
      entry: Me
    } = RQ.j.reach, Pe = GPUShaderStage.COMPUTE, Be = YQ(this.device, [{
      binding: ee.values,
      visibility: Pe,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: ee.out,
      visibility: Pe,
      storageTexture: {
        access: "write-only",
        format: RQ.j.reach.format
      }
    }]), fe = [{
      binding: ee.values,
      resource: bQ(this.device)
    }, {
      binding: ee.out,
      resource: vQ(this.device)
    }], Ee = {
      group: this.device.createBindGroup({
        label: CQ,
        layout: Be,
        entries: fe
      }),
      pipeline: null,
      failed: !1
    }, Ne = this.device.createShaderModule({
      label: `${CQ}-reach`,
      code: RQ.g
    }), Qe = this.device.createPipelineLayout({
      label: `${CQ}-reach`,
      bindGroupLayouts: [Be]
    });
    return this.device.createComputePipelineAsync({
      label: `${CQ}-${Me}`,
      layout: Qe,
      compute: {
        module: Ne,
        entryPoint: Me
      }
    }).then((ee => {
      Ee.pipeline = ee
    }), (ee => {
      Ee.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", ee), UM(this.device, "mesh", `${CQ}-reach`, ee)
    })), Ee
  }
}
const xQ = 64;
class HQ {
  constructor(ee, Me, Pe, Be) {
    this.device = ee, this.layout = Me, this.frameBuffer = Pe, this.label = Be, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(ee) {
    if (ee * xQ <= this.data.length) return !1;
    let Me = 2 * this.data.length;
    for (; ee * xQ > Me;) Me *= 2;
    const Pe = new Float32Array(Me);
    return Pe.set(this.data), this.data = Pe, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(ee, Me, Pe) {
    let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const fe = this.data,
      Ee = ee * xQ;
    let Ne = fe[Ee + 16] !== Pe;
    for (let Qe = 0; Qe < 16 && !Ne; Qe++) Ne = fe[Ee + Qe] !== Me[Be + Qe];
    if (Ne) {
      for (let ee = 0; ee < 16; ee++) fe[Ee + ee] = Me[Be + ee];
      fe[Ee + 16] = Pe
    }
    return Ne
  }
  upload(ee, Me) {
    this.device.queue.writeBuffer(this.buffer, ee * qf, this.data, ee * xQ, (Me - ee) * xQ)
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

function qQ(ee) {
  return ee.gpu[Ae.d.lite] ??= ee.materials.map(((Me, Pe) => ({
    parts: ee,
    range: Pe,
    owner: ee.owner
  })))
}

function zQ(ee) {
  var Me, Pe, Be;
  return null !== (Me = null !== (Pe = null === (Be = ee.parts.materials[ee.range]) || void 0 === Be ? void 0 : Be.mirror) && void 0 !== Pe ? Pe : ee.owner.material) && void 0 !== Me ? Me : null
}
const pQ = ["opaque", "alphaTest", "transparent", "text"];

function cQ(ee) {
  for (const Me of pQ) ee[Me].units.length = 0, ee[Me].rows.length = 0
}
class jQ {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, JM.d)("Lite: ")
  }
  attach(ee, Me) {
    this.model = ee, this.mirror = Me
  }
  get worlds() {
    return this.model.nodes.nK
  }
  get visibility() {
    return this.model.meshes.visibility
  }
  group(ee) {
    return this.groups.get(ee)
  }
  forEachGroup(ee) {
    this.groups.forEach(ee)
  }
  forEachSelected(ee) {
    for (const [Me, Pe] of this.groups)
      for (const Be of pQ)
        for (const fe of Pe[Be].units) ee(fe.owner, "text" === Be ? "transparent" : Be, Me)
  }
  select(ee, Me) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(cQ);
    const {
      model: Pe,
      mirror: Be
    } = this;
    if (!Pe || !Be || !ee) return;
    this.rows.length < Pe.nodes.TK && (this.rows = new Int32Array(Pe.nodes.TK));
    const fe = this.rows,
      Ee = Pe.meshes;
    for (let Qe = 0; Qe < Ee.looseCount; Qe++) {
      const ee = Ee.loose[Qe],
        Pe = Be.nodes[ee];
      Pe && !Pe.isBlocked && Pe.isEnabled() && !Pe.uK.hasAZeroComponent && Ee.selects(ee, Me.frustum) && (this.activate(Pe, ee), this.selectedCount++)
    }
    const Ne = Ee.selectTextPlanes(Me.frustum, fe);
    for (let Qe = 0; Qe < Ne; Qe++) {
      const Me = fe[Qe],
        Ee = Be.nodes[Me],
        Ne = Pe.meshes.parts[Me];
      if (!Ee.isVisible || !(Ee.visibility > 0) || 0 === (Ee.layerMask & ee.layerMask) || !Ne) continue;
      const Fe = this.groupOf(Pe.meshes.layer[Me]).text;
      for (const ee of qQ(Ne)) Fe.units.push(ee), Fe.rows.push(Me);
      this.selectedCount++
    }
  }
  instanceBatch(ee) {
    const Me = this.batchOf(ee);
    return Me.dispatched || (Me.dispatched = Me.renderSelf = !0, Me.row = this.rowOf(ee)), Me
  }
  rowOf(ee) {
    return ee.row
  }
  activate(ee, Me) {
    if (!ee.pW) {
      const Pe = ee;
      if (Pe.Pge) {
        const ee = this.batchOf(Pe);
        ee.dispatched = !0, ee.renderSelf = !0, ee.row = Me
      }
      return void this.dispatch(Pe, Me, Me)
    }
    const Pe = ee,
      Be = Pe.Bge;
    if (Be._getWorldMatrixDeterminant() >= 0 !== Pe._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${Be.name}`, `A mirrored InstancedMesh of ${Be.name} is not drawn yet`);
    const fe = this.batchOf(Be);
    fe.instances.push(Pe), fe.rows.push(Me), fe.dispatched || (fe.dispatched = !0, this.dispatch(Be, Me, this.rowOf(Be)))
  }
  batchOf(ee) {
    let Me = this.batches.get(ee);
    return Me || (Me = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(ee, Me)), Me.frame !== this.frame && (Me.frame = this.frame, Me.dispatched = !1, Me.renderSelf = !1, Me.instances.length = 0, Me.rows.length = 0), Me
  }
  dispatch(ee, Me, Pe) {
    const {
      layer: Be,
      parts: fe
    } = this.model.meshes;
    if (!fe[Me]) return;
    const Ee = this.groupOf(Be[Me]),
      Ne = ee;
    for (const Qe of qQ(fe[Me])) {
      const ee = zQ(Qe);
      if (!ee) continue;
      const Me = ee.needAlphaBlendingForMesh(Ne) ? Ee.transparent : ee.needAlphaTestingForMesh(Ne) ? Ee.alphaTest : Ee.opaque;
      Me.units.push(Qe), Me.rows.push(Pe)
    }
  }
  groupOf(ee) {
    let Me = this.groups.get(ee);
    return Me || (Me = {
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
    }, this.groups.set(ee, Me)), Me
  }
}

function sQ(ee) {
  ee.opaque.length = 0, ee.transparent.length = 0
}
class hQ {
  constructor() {
    this.Gg = new Map, this.enabled = [], this.groups = new Map, this.hU = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(ee) {
    if (this.Gg.has(ee)) return;
    const Me = {
      mesh: ee,
      observer: ee.onEffectiveEnabledStateChangedObservable.add((ee => {
        this.qD(Me, ee)
      })),
      index: -1,
      steady: null
    };
    this.Gg.set(ee, Me), this.qD(Me, ee.isEnabled())
  }
  remove(ee) {
    const Me = this.Gg.get(ee);
    Me && (Me.observer.remove(!0), this.qD(Me, !1), this.Gg.delete(ee))
  }
  dropSteady() {
    for (const ee of this.Gg.values()) ee.steady = null
  }
  base(ee) {
    return this.Gg.get(ee)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      Gg: this.Gg.size
    }
  }
  forEachSelected(ee) {
    for (const [Me, Pe] of this.groups) {
      for (const Be of Pe.opaque) ee(Be.owner, "opaque", Me);
      for (const Be of Pe.transparent) ee(Be.owner, "transparent", Me)
    }
    for (const Me of this.hU) ee(Me.mesh, "opaque", 0)
  }
  group(ee) {
    return this.groups.get(ee)
  }
  forEachGroup(ee) {
    this.groups.forEach(ee)
  }
  select(ee, Me) {
    if (this.drawn = 0, this.selected = 0, this.hU.length = 0, this.groups.forEach(sQ), !ee) return;
    const Pe = this.enabled;
    for (let Be = 0; Be < Pe.length; Be++) {
      const fe = Pe[Be];
      if (fe.steady && Me(fe, ee)) {
        this.selected++, this.hU.push(fe);
        continue
      }
      const Ee = fe.mesh;
      if (Ee.isBlocked || Ee.uK.hasAZeroComponent) continue;
      if (!Ee.isVisible || Ee.visibility <= 0 || 0 === (Ee.layerMask & ee.layerMask)) continue;
      if (Ee.Pge) {
        this.warned.has(Ee.name) || (this.warned.add(Ee.name), console.warn(`Lite: thin instance base ${Ee.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: Ne
      } = Ee;
      if (!Ne) continue;
      Ee.computeWorldMatrix(), this.selected++;
      const Qe = this.listsFor(Ee.renderingGroupId);
      for (const ee of qQ(Ne)) {
        const Me = zQ(ee);
        Me && (Me.needAlphaBlendingForMesh(Ee) ? Qe.transparent.push(ee) : Qe.opaque.push(ee))
      }
    }
  }
  qD(ee, Me) {
    if (Me === ee.index >= 0) return;
    ee.steady = null;
    const Pe = this.enabled;
    if (Me) ee.index = Pe.length, Pe.push(ee);
    else {
      const Me = Pe.pop();
      Me !== ee && (Pe[ee.index] = Me, Me.index = ee.index), ee.index = -1
    }
  }
  listsFor(ee) {
    let Me = this.groups.get(ee);
    return Me || (Me = {
      opaque: [],
      transparent: []
    }, this.groups.set(ee, Me)), Me
  }
}
var tQ = Pe(42361);
class eF {
  constructor() {
    this.bundle = null, this.stale = !0, this.Gg = new Set
  }
}
class MF {
  constructor(ee, Me, Pe) {
    this.device = ee, this.slots = Me, this.host = Pe, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new eF, this.tL = new eF, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new PN, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = ee => {
      ee.seen !== this.frame && (ee.draw && (ee.draw = null, this.args[5 * ee.slot + 1] = 0, this.argsDirty = !0, this.tL.stale ||= ee.tL), this.frame - ee.seen > 120 && (this.records.delete(ee.unit), this.freeSlots.push(ee.slot), ee.recorded && (this.bundleOf(ee).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(ee) {
      var Me, Pe;
      let Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Me = null === (Pe = globalThis.navigator) || void 0 === Pe ? void 0 : Pe.userAgent) && void 0 !== Me ? Me : "";
      const fe = ee.adapterInfo;
      return "intel" === (null === fe || void 0 === fe ? void 0 : fe.vendor) && "gen-12lp" === fe.architecture && Be.includes("Windows")
    }(ee), (0, tQ.J)(this.direct)
  }
  mJ() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, tQ.J)(this.directThisFrame)
  }
  add(ee, Me, Pe, Be) {
    let fe = this.records.get(ee);
    return fe || (fe = this.createRecord(ee), this.records.set(ee, fe)), fe.recorded && BF(fe, Me) || (this.bundleOf(fe).stale = !0), this.place(fe, Me, Pe, Be), fe
  }
  bundleOf(ee) {
    return ee.tL ? this.tL : this.main
  }
  addAgain(ee, Me, Pe, Be) {
    ee.recorded || (this.bundleOf(ee).stale = !0), this.place(ee, Me, Pe, Be)
  }
  place(ee, Me, Pe, Be) {
    ee.seen = this.frame, ee.tL && null === ee.draw && (this.tL.stale = !0), ee.draw = Me, this.drawn++, Pe && this.slots.write(ee.slot, Pe, Be) && (this.slotsFrom = Math.min(this.slotsFrom, ee.slot), this.slotsTo = Math.max(this.slotsTo, ee.slot));
    const fe = this.args,
      Ee = 5 * ee.slot;
    fe[Ee] === Me.count && fe[Ee + 1] === Me.instances && fe[Ee + 2] === Me.first || (fe[Ee] = Me.count, fe[Ee + 1] = Me.instances, fe[Ee + 2] = Me.first, this.argsDirty = !0, this.tL.stale ||= ee.tL)
  }
  RK() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(ee) {
    for (const Me of this.records.values()) Me.draw && Me.seen === this.frame && !Me.tL && ee(Me.draw, this.slots.data, Me.slot * qf / 4)
  }
  resourceDestroyed(ee) {
    this.main.stale ||= this.main.Gg.has(ee), this.tL.stale ||= this.tL.Gg.has(ee)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.tL.stale = !0
  }
  execute(ee, Me, Pe) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(ee, Me, Pe, "direct"), this.drawn;
    const Be = this.host.sceneGroup(Me);
    if (!Be) return this.main.bundle = null, this.tL.bundle = null, this.recordedSceneGroup = null, this.encode(ee, Me, Pe, "direct"), this.drawn;
    this.recordedTarget === Pe && this.recordedSceneGroup === Be || (this.recordedTarget = Pe, this.recordedSceneGroup = Be, this.main.stale = !0, this.tL.stale = !0);
    const fe = this.main,
      Ee = this.tL;
    let Ne = !1;
    !fe.stale && fe.bundle || (fe.bundle = this.record(Me, Pe, Be, "indirect"), Ne = !0);
    const Qe = (0, tQ.m)();
    return (Ee.stale || this.rangedEpoch !== Qe) && (this.rangedEpoch = Qe, Ee.bundle = this.drawsRanged() ? this.record(Me, Pe, Be, "tL") : this.noRangedBundle(), Ne = !0), Ne && (this.bundles = Ee.bundle ? [fe.bundle, Ee.bundle] : [fe.bundle]), ee.executeBundles(this.bundles), ee.setBindGroup(0, Be), this.drawn
  }
  record(ee, Me, Pe, Be) {
    const fe = this.device.createRenderBundleEncoder({
      label: "tL" === Be ? "thin-bases-ranged" : "thin-bases",
      colorFormats: ee._colorFormat ? [ee._colorFormat] : [],
      depthStencilFormat: ee._depthStencilFormat,
      sampleCount: ee._sampleCount
    });
    return fe.setBindGroup(0, Pe), this.encode(fe, ee, Me, Be), fe.finish()
  }
  noRangedBundle() {
    for (const ee of this.records.values()) ee.tL && (ee.recorded = !1);
    return this.tL.Gg.clear(), this.tL.stale = !1, null
  }
  drawsRanged() {
    for (const ee of this.records.values())
      if (ee.tL && ee.draw) return !0;
    return !1
  }
  encode(ee, Me, Pe, Be) {
    const fe = [];
    for (const Fe of this.records.values()) "direct" !== Be && Fe.tL !== ("tL" === Be) || (Fe.recorded = !1, Fe.draw && fe.push(Fe));
    fe.sort(fF);
    const Ee = "direct" === Be ? null : "tL" === Be ? this.tL : this.main;
    null === Ee || void 0 === Ee || Ee.Gg.clear(), this.binder.reset();
    let Ne = !1;
    for (const Fe of fe) {
      var Qe;
      const fe = Fe.draw,
        ge = this.host.pipelineFor(fe, Me, Pe);
      if (!ge) {
        this.host.pipelineCompiling(fe, Pe) ? Ne = !0 : Ee && this.keep(Fe, fe, Ee.Gg);
        continue
      }
      let Ue;
      if (Fe.tL && "indirect" !== Be) {
        const ee = Fe.unit.owner;
        Ue = "direct" === Be && (0, tQ.y)(ee) || (0, tQ.q)(ee) || void 0
      }
      if (Ee && this.keep(Fe, fe, Ee.Gg), 0 === (null === (Qe = Ue) || void 0 === Qe ? void 0 : Qe.count)) continue;
      this.binder.bind(ee, fe, ge, this.slots.bindGroup, Fe.slot * qf);
      const Ke = 5 * Fe.slot;
      if ("indirect" === Be) {
        fe.indexBuffer ? ee.drawIndexedIndirect(this.argsBuffer, 4 * Ke) : ee.drawIndirect(this.argsBuffer, 4 * Ke);
        continue
      }
      const ke = this.args;
      Ue ? PF(ee, null !== fe.indexBuffer, ke, Ke, Ue) : fe.indexBuffer ? ee.drawIndexed(ke[Ke], ke[Ke + 1], ke[Ke + 2], 0, 0) : ee.draw(ke[Ke], ke[Ke + 1], ke[Ke + 2], 0)
    }
    Ee && (Ee.stale = Ne)
  }
  keep(ee, Me, Pe) {
    ee.recorded = !0, ee.pipelineKey = Me.pipelineKey, ee.materialGroup = Me.material.bindGroup, ee.vertexBuffers.length = 0, ee.vertexBuffers.push(...Me.vertexBuffers), ee.vertexOffsets = Me.vertexOffsets, ee.indexBuffer = Me.indexBuffer, ee.indexFormat = Me.indexFormat;
    for (const Be of Me.vertexBuffers) Pe.add(Be);
    Me.indexBuffer && Pe.add(Me.indexBuffer), Pe.add(Me.material.buffer);
    for (const Be of Me.material.bound) Be && Pe.add(Be)
  }
  createRecord(ee) {
    let Me = this.freeSlots.pop();
    return void 0 === Me && (Me = this.slotCount++, this.grow()), {
      unit: ee,
      slot: Me,
      tL: void 0 !== (0, tQ.q)(ee.owner),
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
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.tL.stale = !0), 5 * this.slotCount > this.args.length) {
      const ee = new Uint32Array(2 * this.args.length);
      ee.set(this.args), this.args = ee, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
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

function PF(ee, Me, Pe, Be, fe) {
  const Ee = Pe[Be + 1],
    Ne = fe.data;
  for (let Qe = 0; Qe < fe.count; Qe++) {
    const fe = Math.min(Ne[2 * Qe], Ee),
      Fe = Math.min(Ne[2 * Qe + 1], Ee - fe);
    0 !== Fe && (Me ? ee.drawIndexed(Pe[Be], Fe, Pe[Be + 2], 0, fe) : ee.draw(Pe[Be], Fe, Pe[Be + 2], fe))
  }
}

function BF(ee, Me) {
  if (ee.pipelineKey !== Me.pipelineKey || ee.materialGroup !== Me.material.bindGroup || ee.indexBuffer !== Me.indexBuffer || ee.indexFormat !== Me.indexFormat || ee.vertexOffsets !== Me.vertexOffsets || ee.vertexBuffers.length !== Me.vertexBuffers.length) return !1;
  for (let Pe = 0; Pe < ee.vertexBuffers.length; Pe++)
    if (ee.vertexBuffers[Pe] !== Me.vertexBuffers[Pe]) return !1;
  return !0
}

function fF(ee, Me) {
  return fN(ee.draw, Me.draw)
}

function EF(ee, Me, Pe) {
  if (ee.gpuVersion === Me.gpuBuffersVersion) return !0;
  let Be;
  do {
    if (Be = Me.gpuBuffersVersion, !NF(ee, Me, Pe)) return !1
  } while (Me.gpuBuffersVersion !== Be);
  return ee.gpuVersion = Be, ee.fitInstances = 0, !0
}

function NF(ee, Me, Pe) {
  let Be = null;
  for (let Ee = 0; Ee < ee.slotData.length; Ee++) {
    var fe;
    const Ne = ee.slotData[Ee],
      Qe = Ne ? Me.gpuBuffer(Ne) : Pe;
    if (!Qe) return !1;
    Ne && ee.layout.instanceEnds[Ee] < 0 && Me.cover(Ne, Number.POSITIVE_INFINITY), ee.buffers[Ee] = Qe;
    const Fe = ee.yMe[Ee] + (Ne ? Me.gpuOffset(Ne) : 0);
    Fe !== (null !== (fe = Be) && void 0 !== fe ? fe : ee.offsets)[Ee] && (Be ??= ee.offsets.slice(), Be[Ee] = Fe), ee.ends[Ee] = Ne ? Me.gpuEnd(Ne) : Qe.size
  }
  return Be && (ee.offsets = Be), !0
}

function QF(ee, Me, Pe, Be) {
  if (Me <= ee.fitInstances) return null;
  const {
    layout: fe,
    ends: Ee,
    offsets: Ne,
    slotData: Qe,
    yMe: Fe
  } = ee;
  let ge = !1;
  for (let Ue = 0; Ue < fe.buffers.length; Ue++) {
    const ee = fe.instanceEnds[Ue];
    if (ee < 0) continue;
    const Be = (Me - 1) * fe.buffers[Ue].arrayStride + ee;
    if (Ee[Ue] - Ne[Ue] < Be) return {
      index: Ue,
      needed: Be
    };
    const Ke = Qe[Ue];
    Ke && Pe.cover(Ke, Fe[Ue] + Be) && (ge = !0)
  }
  return ge && EF(ee, Pe, Be), ee.fitInstances = Me, null
}
var FF = Pe(40303),
  gF = Pe(40331);
const UF = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  KF = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  kF = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  iF = "atlasIdxIn",
  dF = `((vertexInputs.aPackedLightLevels >> 16u) | ${wM.b.placed}u)`,
  mF = "u32(vertexInputs.aShaderPackItem.x)",
  OF = `${wM.b.lifeform}u`;

function RF(ee) {
  return "item" === ee.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const uF = "bloxdSpEnchant",
  ZF = "floor(finalWorld[3].xyz)";

function SF(ee, Me, Pe) {
  return "placed" === Me.kind && ee.reads[Pe].includes("bloxdFragmentBlockPosition")
}

function rF(ee, Me) {
  let [Pe, Be] = ee;
  return Pe === Me.point && Be === Me.code
}

function IF(ee, Me) {
  var Pe;
  return null === (Pe = ee.find((ee => ee[Me]))) || void 0 === Pe ? void 0 : Pe[Me]
}

function DF(ee, Me) {
  const Pe = IF(ee, "texture"),
    Be = IF(ee, "enchantTier"),
    fe = IF(ee, "glow"),
    Ee = IF(ee, "overlay"),
    Ne = Ee ? Me.filter((ee => rF(ee, Ee))).length : 0;
  return Ee && 1 === Ne ? {
    texture: Pe,
    overlay: Ee,
    enchantTier: Be,
    glow: fe
  } : {
    texture: Pe,
    enchantTier: Be,
    glow: fe
  }
}

function bF(ee) {
  if ("item" === ee.kind) {
    return {
      vertexFlags: `(${mF} & 0xffffu)`,
      varying: "vPackItem",
      value: mF,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return ee.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: dF,
    varying: "vPackFlags",
    value: dF,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function vF(ee) {
  return "lifeform" === ee.kind ? OF : "0u"
}

function nF(ee) {
  return !!ee.BLOXD_PLUGIN_ENCHANTMENT
}

function AF(ee, Me) {
  const {
    enchantTier: Pe
  } = Me;
  return Pe && nF(Me.defines) && "lifeform" === Me.kind && lF(ee, "enchantTier") ? Pe : null
}

function aF(ee, Me) {
  return nF(Me.defines) && lF(ee, "enchantSpeed")
}

function oF(ee) {
  const {
    overlay: Me,
    defines: Pe
  } = ee;
  if (!Me || !Pe.DIFFUSE) return null;
  const Be = Pe.VERTEXCOLOR || Pe.INSTANCESCOLOR && Pe.INSTANCES;
  return `vec4f(${Me.colour}.rgb * uniforms.vDiffuseInfos.y${Be?" * fragmentInputs.vColor.rgb":""}, ${Me.colour}.a)`
}
const wF = "fragmentInputs.vPackTexture";

function JF(ee) {
  const {
    atlas: Me,
    defines: Pe,
    texture: Be
  } = ee;
  if (Me || !Pe.DIFFUSE) return null;
  if (Be) return {
    texture: "diffuseSampler",
    ...Be
  };
  const fe = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===Pe.DIFFUSEDIRECTUV?"vMainUV1":2===Pe.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== ee.kind) return fe;
  if (!Pe.BLOXD_PLUGIN_ANIMATED) return {
    ...fe,
    id: wF
  };
  const Ee = Ie.d.WGSL,
    Ne = (0, Ie.yb)(Ee, "uAnimStatesNum"),
    Qe = (0, Ie.ab)(Ee, (0, FF.f)(Ee), Ne),
    Fe = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${Ne})`,
    layers: [Qe],
    uv: `vec2f(${Fe}.x, ${Fe}.y * ${Ne} - ${Qe})`,
    levelUv: Fe,
    id: wF
  }
}

function XF(ee, Me) {
  return "box" === Me.kind && !!ee.hooks.surface && null !== JF(Me)
}

function lF(ee, Me) {
  return ee.reads.fragment.includes(Me)
}

function GF(ee) {
  return !!ee.BLOXD_LIGHTING && !ee.BLOXD_UNLIT
}

function VF(ee, Me, Pe, Be) {
  const fe = ee.filter((ee => {
    let [Pe, Be] = ee;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === Pe && Be === Me
  }));
  if (1 !== fe.length) throw new Error(`A model program for shader packs has ${0===fe.length?"no":"more than one"} ${Be} code before fog (lite/modelShaderPack.ts)`);
  return ee.map((ee => ee === fe[0] ? [ee[0], Pe] : ee))
}

function yF(ee, Me, Pe, Be) {
  const {
    hooks: fe
  } = ee, {
    kind: Ee,
    defines: Ne
  } = Me, Qe = [...Pe];
  var Fe;
  Me.atlas && fe.surface && Qe.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", zB(iF)]), "item" === Ee && Qe.push(["CUSTOM_VERTEX_DEFINITIONS", (0, Ie.e)(Ie.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), XF(ee, Me) && Qe.push(["CUSTOM_VERTEX_DEFINITIONS", (0, Ie.e)(Ie.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (Fe = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${xB}[min(u32(${Fe}) - 1u, arrayLength(&${xB}) - 1u)], ${Fe} > 0.5);\n`)]);
  const ge = bF(Me);
  ge && (fe.surface || fe.light) && Qe.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${ge.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${ge.varying} = ${ge.value};`]);
  let Ue = Be;
  if (SF(ee, Me, "fragment") && (Qe.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${ZF});`]), Ue = [...Ue, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), lF(ee, "localPosition") && Qe.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${RF(Me)};`]), nF(Ne) && fe.surface) {
    aF(ee, Me) && Qe.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const Pe = AF(ee, Me);
    Pe && Qe.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${Pe});`]);
    const Be = (0, Ie.jb)(Ie.d.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    Ue = [...VF(Ue, (0, gF.k)(Ie.d.WGSL), Be, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, gF.e)(uF)]]
  }
  const {
    overlay: Ke
  } = Me;
  Ke && oF(Me) && fe.surface && (Ue = Ue.filter((ee => !rF(ee, Ke))));
  const ke = fe.light ? function(ee) {
    return "placed" === ee.kind ? {
      name: "terrain",
      engine: (0, vP.X)(Ie.d.WGSL),
      pack: (0, vP.pb)(Ie.d.WGSL)
    } : ee.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, vP.N)(Ie.d.WGSL),
      pack: (0, vP.kb)(Ie.d.WGSL)
    } : null
  }(Me) : null;
  if (ke && (Ue = VF(Ue, ke.engine, ke.pack, `${ke.name} light`), "placed" !== Ee && GF(Ne))) {
    const ee = Ne.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, Ie.yb)(Ie.d.WGSL, "uEntityLightLevels") : (0, Ie.Ib)(Ie.d.WGSL, "aLightLevels");
    Qe.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${vP.d}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, vP.ob)(Ie.d.WGSL, ee)])
  }
  return {
    vertexCode: Qe,
    fragmentCode: Ue
  }
}

function LF(ee, Me, Pe, Be) {
  return VB(ee, Me, Pe, Be, "model")
}
const CF = "\t@builtin(position) position: vec4f,\n";

function WF(ee, Me) {
  const Pe = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(ee)[0];
  return `${Pe}${Me}${ee.slice(Pe.length)}`
}

function YF(ee, Me, Pe) {
  let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: fe
  } = Me, Ee = LB(Me, Be), {
    kind: Ne,
    defines: Qe
  } = Pe, Fe = function(ee, Me) {
    var Pe, Be, fe, Ee;
    const {
      defines: Ne
    } = Me, Qe = bF(Me), Fe = !!Ne.FOG, ge = nF(Ne), Ue = null !== (Pe = null === Qe || void 0 === Qe ? void 0 : Qe.enchantTier) && void 0 !== Pe ? Pe : AF(ee, Me) ? "fragmentInputs.vPackEnchantTier" : "0u", Ke = "lifeform" === Me.kind && !Ne.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (Be = null === Qe || void 0 === Qe ? void 0 : Qe.vertexFlags) && void 0 !== Be ? Be : vF(Me),
      vertexLocalPosition: RF(Me),
      flags: null !== (fe = null === Qe || void 0 === Qe ? void 0 : Qe.flags) && void 0 !== fe ? fe : vF(Me),
      normal: "normalW",
      alpha: Ke ? "alpha * baseColor.a" : "alpha",
      alphaOut: Ke ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: Fe ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: Fe ? "1.0 - fog" : "0.0",
      enchantTier: Ue,
      enchantColour: ge ? `${uF}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: aF(ee, Me) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: lF(ee, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: oF(Me),
      glow: null !== (Ee = Me.glow) && void 0 !== Ee ? Ee : null
    }
  }(Me, Pe), ge = ee.material.slots.has("uAnimDataPerTex"), Ue = ee.textures.filter((ee => /^textureAtlas\d+$/.test(ee.name))).length, Ke = Pe.atlas && Ue > 0 ? {
    count: Ue,
    layers: Pe.atlas.layers,
    width: Pe.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: ge ? (Me, Pe) => lf(Me, Pe, function(ee) {
      const Me = ee.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        IK: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: ee => `uniforms.uAnimDataPerTex[${ee}]${Me}`
      }
    }(ee)) : null,
    ownLayer: ge && Me.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, ke = "placed" === Ne ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", ie = null !== Ke && void 0 !== Ke ? Ke : JF(Pe), de = function(ee, Pe, Be) {
    let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const Ee = `${WB(Me,Pe)}${SP(Me.sky,Be,Me.stars)}${fe}${cB(ee,Me.code)}`;
    return `${(0,lM.F)()}${Ee}${XB}${ke}${Me.code}`
  };
  let {
    vertex: me,
    fragment: Oe
  } = ee;
  null !== Ke && void 0 !== Ke && Ke.ownLayer && (me = LF(me, zB(iF).trim(), zB(iF, !0).trim(), "texture word"));
  const Re = hB(fe, Fe);
  if (Re) {
    const ee = SF(Me, Pe, "vertex") ? `\tbloxdSpCell = ${ZF};\n` : "";
    me = LF(me, UF, `${ee}${Re.slice(1)}${UF}`, "vertex")
  }
  const ue = `${uP(Me.sky,"input.position.xy")}${YB(Me,Ee,function(ee,Me){return Me.TWOSIDEDLIGHTING?ee:`select(-(${ee}), ${ee}, fragmentInputs.frontFacing)`}(Fe.normal,Qe),Fe.flags)}${tB(fe,Me.strict,Me.program,ie,Fe)}`;
  ue && (Oe = LF(Oe, KF, `${ue.slice(1)}${KF}`, "surface")), Ee && Me.sunShadow && !Qe.TWOSIDEDLIGHTING && (Oe = LF(Oe, CF, `${CF}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const Ze = Pf(fe);
  if (Ze) {
    const ee = Mf(fe, GF(Qe), !0, Fe);
    Oe = LF(Oe, kF, `${ee}${Ze.slice(1)}${kF}`, "light")
  }
  const Se = XF(Me, Pe) ? qB : "";
  return {
    ...ee,
    vertex: WF(me, de(Ke, !1, !1, Se)),
    fragment: WF(Oe, de(ie, Ee, !0))
  }
}
class TF {
  constructor(ee, Me) {
    this.resources = ee, this.epoch = Me, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const ee of this.instances.values()) ee.released = !0, this.resources.destroyBuffer(ee.buffer);
    this.instances.clear()
  }
}

function xF(ee) {
  return ee.failed && null !== ee.packGroup
}
class HF {
  constructor(ee, Me, Pe) {
    let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new hQ,
      fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new jQ;
    this.device = ee, this.resources = Me, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.lMe = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new PN, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new bN((ee => this.modelSlot(ee).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, JM.d)("Lite: "), this.renderStates = new ZN(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (ee, Me) => this.keepSteady(ee, Me), this.lists = void 0, this.slotCount = 0, this.lMe = Be, this.modelMeshes = fe, this.lists = new BN(fe, Be, this, this.warnOnce), this.earthSkyDraws = new LQ(this, ee, Me), this.drawDefines = new mN(Me, this.warnOnce, ((ee, Me, Pe) => this.programWithModel(ee, Me, Pe)), xF), this.vertexLayouts = new aN(Me, ee.limits, this.warnOnce), this.sceneLayout = DM(ee), this.frameLayout = ee.createBindGroupLayout({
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
    }), this.frameBuffer = ee.createBuffer({
      label: "meshes-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.meshSlots = new HQ(ee, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = ee.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new MF(ee, new HQ(ee, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (ee, Me, Pe) => this.pipelineFor(ee, Me, Pe),
      pipelineCompiling: (ee, Me) => !ee.program.failed && !1 !== this.pipelines.get(`${ee.pipelineKey}|${Me}`),
      sceneGroup: ee => {
        const Me = Pe(ee);
        return Me || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), Me
      }
    }), Me.onDestroy = ee => {
      this.thinBundle.resourceDestroyed(ee)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(ee, Me, Pe) {
    let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const fe = {
      order: ee,
      isTransparent: Me,
      _direct: !Me,
      bind: (ee, Me) => this.createBinding(fe, Me, Pe, Be)
    };
    return fe
  }
  get pipelinesCompiling() {
    var ee;
    return this.compiling + (null !== (ee = this.skyCells) && void 0 !== ee && ee.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(ee) {
    var Me;
    null === (Me = this.earthSkyDraws.earthSkyLut) || void 0 === Me || Me.encode(ee)
  }
  prepare(ee, Me, Pe) {
    var Be, fe, Ee;
    let Ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = Me, this.drawDefines.view = Me, this.thinBundle.mJ(), this.writeFrameUniforms();
    const Qe = null !== (Be = null === Ne || void 0 === Ne ? void 0 : Ne.defineFor("model")) && void 0 !== Be ? Be : 0;
    this.drawDefines.modelPackVariant = Qe, this.earthSkyDraws.skyPackVariant = null !== (fe = null === Ne || void 0 === Ne ? void 0 : Ne.defineFor("sky")) && void 0 !== fe ? fe : 0, !Ne || 0 === Qe && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new VQ(this.device, Ne.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(Ne, Me.eye, Ne.jm()), this.refreshSkyPackGroups()), (0 !== (null !== (Ee = null === Ne || void 0 === Ne ? void 0 : Ne.skyCellsCodeId()) && void 0 !== Ee ? Ee : 0) || this.skyCells) && (this.skyCells ??= new TQ(this.device), this.skyCells.update(Ne)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const Fe = ee.activeCamera;
    this.lMe.select(Fe, this.keepSteadyBase), this.modelMeshes.select(Fe, Me), this.lists.collect(ee), Pe && this.earthSkyDraws.pushEarthSky(Pe, ee.iblIntensity), this.thinBundle.RK(), this.uploadMeshSlots()
  }
  pushDraws(ee, Me, Pe, Be, fe, Ee) {
    let Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const Qe = Ee.length;
    for (let Fe = 0; Fe < Pe; Fe++) {
      const Pe = Me[Fe];
      let Qe = this.retainedDraw(ee, Pe, Be, fe);
      if (void 0 === Qe && (Qe = this.drawFor(ee, Pe, Be, fe), this.retain(Pe, Qe)), Qe) {
        const ee = Pe.owner,
          Me = Ne ? Ne[Fe] : -1;
        Qe.slotOffset = Me < 0 ? this.writeMeshSlot(ee.getWorldMatrix().m, ee.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[Me], 16 * Me), Ee.push(Qe)
      }
    }
    return Ee.length - Qe
  }
  bundleDraws(ee, Me, Pe) {
    let Be = 0;
    for (const fe of Me) {
      let Me = this.retainedDraw(ee, fe, Pe, !1);
      const Ee = void 0 !== Me;
      if (void 0 === Me && (Me = this.drawFor(ee, fe, Pe, !1), this.retain(fe, Me)), Me) {
        const ee = fe.owner,
          Pe = this.thinBundle.add(fe, Me, ee.getWorldMatrix().m, ee.visibility);
        Ee && this.steadyFrom(fe, Me, Pe), Be++
      }
    }
    return Be
  }
  steadyFrom(ee, Me, Pe) {
    const Be = ee.owner,
      fe = this.lMe.base(Be),
      Ee = Be.material,
      {
        drawState: Ne,
        instance: Qe
      } = Me.inputs.retained;
    if (!fe || !Ee || 1 !== ee.parts.materials.length || zQ(ee) !== Ee) return;
    const Fe = fe.steady ??= {
      unit: ee,
      material: Ee,
      visibility: 1,
      draw: Me,
      record: Pe,
      drawState: Ne,
      instance: Qe,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    Fe.unit = ee, Fe.material = Ee, Fe.visibility = Be.visibility, Fe.draw = Me, Fe.record = Pe, Fe.drawState = Ne, Fe.instance = Qe, Fe.bindGroup = Qe.bindGroup, Fe.gpuVersion = this.resources.gpuBuffersVersion, Fe.fitInstances = Me.inputs.fitInstances, Fe.worldFlag = Be.getWorldMatrix().updateFlag, Fe.handedFrame = this.frame
  }
  keepSteady(ee, Me) {
    const Pe = ee.steady;
    if (Pe.handedFrame !== this.frame - 1 || (this.frame + Pe.phase) % 8 === 0) return !1;
    const Be = ee.mesh,
      {
        unit: fe,
        draw: Ee,
        instance: Ne,
        drawState: Qe
      } = Pe,
      Fe = Be.forcedInstanceCount || Be.WMe;
    if (!Be.isVisible || Be.Pge || Be.visibility !== Pe.visibility || 0 === (Be.layerMask & Me.layerMask) || Be.material !== Pe.material || 0 !== Be.renderingGroupId || Be.hasVertexAlpha || !this.drawDefines.definesHold(Qe, fe, Qe.instancing) || Pe.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(Ee.inputs, fe, Qe.instancing, Ee.program) || Ee.program.failed || Ne.released || Fe <= 0 || Fe > Pe.fitInstances) return !1;
    if (Ne.frame !== this.frame && this.bindMaterial(Ne, this.modelUniforms.refreshModelUniforms(Be.oW(), Ne, Ne.model, this.view)), !Ne.bindable || Ne.bindGroup !== Pe.bindGroup) return !1;
    const ge = Be.computeWorldMatrix(),
      Ue = ge.updateFlag !== Pe.worldFlag;
    return Pe.worldFlag = ge.updateFlag, Ee.instances = Fe, this.thinBundle.addAgain(Pe.record, Ee, Ue ? ge.m : null, Pe.visibility), Pe.handedFrame = this.frame, this.lMe.drawn++, !0
  }
  retainedDraw(ee, Me, Pe, Be) {
    const fe = this.inputs.get(Me),
      Ee = null === fe || void 0 === fe ? void 0 : fe.retained;
    if (!fe || !Ee) return;
    const {
      drawState: Ne,
      program: Qe,
      instance: Fe,
      instancing: ge
    } = Ee, Ue = Me.owner;
    if (FN(Ue) !== ge) return;
    const Ke = this.instanceCount(Ue, ge);
    if (Ke <= 0) return null;
    if (Fe.released || Qe.failed || Ne.program !== Qe || !this.drawDefines.programCurrent(Ne, Me, ge, Pe) || !this.inputsStamped(fe, Me, ge, Qe) || Ue.isUnIndexed !== Ee.unIndexed || this.indexKey(Me) !== Ee.indexData) return;
    if (Ee.indexBuffer && Ee.gpuVersion !== this.resources.gpuBuffersVersion) {
      const ee = this.resources.gpuBuffer(Ee.indexData);
      if (!ee) return;
      Ee.indexBuffer = ee, Ee.gpuVersion = this.resources.gpuBuffersVersion
    }
    let ke = !1;
    if (Fe.frame !== this.frame && (ke = this.modelUniforms.refreshModelUniforms(ee, Fe, Fe.model, this.view)), !this.bindMaterial(Fe, ke) || !this.withGpuBuffers(fe) || !this.instanceBuffersFit(Ue.name, fe, Ke)) return null;
    const ie = this.makeDraw(Qe, fe, this.renderStates.renderState(Ne.model, Ue, Be, fe.state), Fe, Ke);
    return this.setRange(ie, Me, Ee.indexBuffer, Ee.indexData), ie
  }
  retain(ee, Me) {
    const Pe = this.drawDefines.drawStates.get(ee);
    if (!Me || !Pe || Pe.program !== Me.program) {
      const Me = this.inputs.get(ee);
      return void(Me && (Me.retained = null))
    }
    const Be = ee.owner,
      fe = Pe.instancing,
      Ee = this.indexKey(ee),
      Ne = Me.inputs.retained;
    Ne ? (Ne.drawState = Pe, Ne.instancing = fe, Ne.program = Me.program, Ne.instance = Me.material, Ne.indexData = Ee, Ne.unIndexed = Be.isUnIndexed, Ne.indexBuffer = Me.indexBuffer, Ne.gpuVersion = this.resources.gpuBuffersVersion) : Me.inputs.retained = {
      drawState: Pe,
      instancing: fe,
      program: Me.program,
      instance: Me.material,
      indexData: Ee,
      unIndexed: Be.isUnIndexed,
      indexBuffer: Me.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(ee, Me, Pe, Be) {
    const fe = Me.owner,
      Ee = zQ(Me);
    if (!Ee) return null;
    const Ne = Ee.getClassName();
    let Qe = null;
    if (function(ee) {
        return "LinesMesh" === ee.getClassName()
      }(fe)) {
      if (! function(ee) {
          return "ShaderMaterial" === ee.getClassName() && "color" === ee.shaderPath
        }(Ee)) return this.warnOnce(`lines:${Ne}`, `A LinesMesh with a ${Ne} is not drawn yet (${Ee.name})`), null;
      Qe = fe
    } else if ("StandardMaterial" !== Ne && "LiteMaterial" !== Ne) return this.warnOnce(`class:${Ne}`, `${Ne} is not drawn yet (${Ee.name})`), null;
    const Fe = FN(fe),
      ge = this.instanceCount(fe, Fe);
    if (ge <= 0) return null;
    const Ue = Qe ? this.lineProgramFor(fe, Pe, Fe) : this.drawDefines.programFor(ee, Me, Ee, Pe, Fe);
    if (!Ue || Ue.failed) return null;
    const Ke = Qe ? null : this.drawDefines.drawStates.get(Me).model,
      ke = Ke ? this.modelInstance(Ke, Ue) : this.materialInstance(fe, Ue);
    let ie = !1;
    if (ke.frame !== this.frame && (Qe ? ue(ke.ubo, Qe) : ie = this.modelUniforms.refreshModelUniforms(ee, ke, ke.model, this.view)), !this.bindMaterial(ke, ie)) return null;
    const de = this.meshInputs(Me, Ue, Fe);
    if (!de || !this.instanceBuffersFit(fe.name, de, ge)) return null;
    const me = this.indexKey(Me);
    let Oe = null;
    if (me && !fe.isUnIndexed && (Oe = this.resources.gpuBuffer(me), !Oe)) return null;
    const Re = this.renderStates.renderState(null !== Ke && void 0 !== Ke ? Ke : Ee, fe, Be, de.state, Qe ? "line-list" : "triangle-list"),
      Ze = this.makeDraw(Ue, de, Re, ke, ge);
    return this.setRange(Ze, Me, Oe, me), Ze
  }
  indexKey(ee) {
    const Me = iN(ee);
    return Me ? this.resources.modelIndex(Me) : null
  }
  setRange(ee, Me, Pe, Be) {
    Pe && (ee.indexBuffer = Pe, ee.indexFormat = this.resources.indexFormat(Be));
    const fe = 4 * Me.range + (Pe ? 0 : 2);
    ee.unit = Me, ee.first = Me.parts.OO[fe], ee.count = Me.parts.OO[fe + 1]
  }
  makeDraw(ee, Me, Pe, Be, fe) {
    Me.state !== Pe && (Me.state = Pe, Me.pipelineKey = `${ee.id}|${Me.layout.key}|${Pe.key}`, Me.pipeline = null);
    const Ee = Me.draw ??= {
      program: ee,
      inputs: Me,
      pipelineKey: "",
      layout: Me.layout,
      state: Pe,
      material: Be,
      slotOffset: 0,
      vertexBuffers: Me.buffers,
      vertexOffsets: Me.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: fe,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return Ee.program = ee, Ee.pipelineKey = Me.pipelineKey, Ee.state = Pe, Ee.material = Be, Ee.vertexOffsets = Me.offsets, Ee.indexBuffer = null, Ee.instances = fe, Ee
  }
  instanceCount(ee, Me) {
    switch (Me) {
      case "thin":
        return ee.forcedInstanceCount || ee.WMe;
      case "instanced":
        return this.prepareInstances(ee);
      case "none":
        return 1
    }
  }
  prepareInstances(ee) {
    const Me = function(ee, Me) {
      const Pe = Me._userInstancedBuffersStorage,
        Be = ee.batchUploads.get(Me);
      if (Be) {
        var fe;
        if (Be.layout === (null !== (fe = null === Pe || void 0 === Pe ? void 0 : Pe.interleavedKinds) && void 0 !== fe ? fe : null)) return Be;
        Be.release()
      }
      return new iM(ee, Me, Pe)
    }(this.resources, ee);
    return Me.frame !== this.frame && Me.pack(ee, this.modelMeshes.instanceBatch(ee), this.modelMeshes.worlds, this.frame), Me.count
  }
  programWithModel(ee, Me, Pe) {
    const Be = this.modelSlot(ee),
      fe = ON(Be, ee, Pe),
      Ee = this.drawDefines.modelPackKind(ee),
      Ne = Ee ? function(ee, Me, Pe, Be) {
        const fe = (0, ve.E)(ee, De.k.name),
          Ee = [];
        for (const {
            feature: Fe,
            state: ge,
            active: Ue
          }
          of ee.features) {
          var Ne, Qe;
          const ee = Ue ? null === (Ne = (Qe = (0, XM.h)(Fe)).rd) || void 0 === Ne ? void 0 : Ne.call(Qe, ge) : void 0;
          ee && Ee.push(ee)
        }
        return {
          kind: Me,
          atlas: null !== fe && void 0 !== fe && fe.active ? (0, De.e)(fe.state) : null,
          defines: Pe,
          ...DF(Ee, Be)
        }
      }(ee, Ee, Me, Be.fragmentCode) : null;
    if (Ne && function(ee) {
        const Me = ee.defines;
        return (null === ee.atlas || !!Me.DIFFUSE && 1 === Me.DIFFUSEDIRECTUV) && !!Me.NORMAL && !Me.REFLECTION && !Me.EMISSIVEASILLUMINATION && !Me.LINKEMISSIVEWITHDIFFUSE
      }(Ne)) {
      const Pe = this.modelPackProgram(ee, Me, `${fe}#${Ee}#sp${this.drawDefines.modelPackVariant}`, Be, Ne);
      if (Pe && !Pe.failed) return Pe
    }
    return this.programOnce(fe, "standard", null, `a program for ${ee.name}`, (() => iE({
      defines: UN(Me),
      vertexCode: Be.vertexCode,
      fragmentCode: Be.fragmentCode,
      pluginUniforms: Be.pluginUniforms
    })))
  }
  programOnce(ee, Me, Pe, Be, fe) {
    const Ee = this.programs.get(ee);
    if (Ee || this.unbuildable.has(ee)) return null !== Ee && void 0 !== Ee ? Ee : null;
    let Ne;
    try {
      Ne = fe()
    } catch (Qe) {
      return this.unbuildable.add(ee), this.warnOnce(`build:${ee}`, `could not build ${Be}: ${String(Qe)}`), null
    }
    return this.createProgram(ee, Ne, Me, Pe)
  }
  refreshSkyPackGroups() {
    const ee = this.shaderPackSky;
    if (!ee || ee.version === this.packSkyVersion) return;
    this.packSkyVersion = ee.version;
    let Me = !1;
    for (const Pe of this.programs.values()) {
      const ee = Pe.packParts;
      null !== ee && void 0 !== ee && ee.sky && (Pe.packGroup = this.packInputs.bindGroupFor(null, ee.sunShadow, null, ee.sky, ee.noise, ee.cells), Me = !0)
    }
    Me && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(ee, Me, Pe, Be, fe) {
    const Ee = this.drawDefines.modelPackVariant,
      Ne = {
        depth: !1,
        sunShadow: wQ(Ee, !!this.sunShadow),
        sky: JQ(Ee),
        noise: XQ(Ee),
        cells: lQ(Ee)
      };
    return this.programOnce(Pe, `standard-sp${Ee}`, Ne, `a shader pack program for ${ee.name}, which draws without the pack`, (() => {
      const ee = function(ee) {
          return (0, GM.c)(ee, "model")
        }(Ee),
        Pe = yF(ee, fe, Be.vertexCode, Be.fragmentCode);
      return YF(iE({
        defines: UN(Me),
        ...Pe,
        pluginUniforms: Be.pluginUniforms
      }), ee, fe, !!this.sunShadow)
    }))
  }
  lineProgramFor(ee, Me, Pe) {
    const Be = Re(ee, Pe, Me, this.view);
    let fe = this.linePrograms.get(Be);
    var Ee;
    return fe || (fe = this.createProgram(`lines#${Be}`, (Ee = function(ee) {
      const Me = new Map;
      for (let Pe = 0; Pe < ge.length; Pe++) ee & 1 << Pe && Me.set(ge[Pe], !0);
      return Me
    }(Be), RE({
      defines: Ee,
      vertex: mE,
      fragment: OE,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(Be, fe)), fe
  }
  createProgram(ee, Me, Pe) {
    let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const fe = this.nextProgramId++,
      Ee = `${Pe}-${fe}`,
      Ne = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      Qe = [{
        binding: 0,
        visibility: Ne,
        buffer: {
          type: "uniform"
        }
      }];
    for (const Ue of Me.textures) Qe.push({
      binding: Ue.binding,
      visibility: Ne,
      texture: {
        viewDimension: Ue.dimension
      }
    }), Qe.push({
      binding: Ue.samplerBinding,
      visibility: Ne,
      sampler: {}
    });
    const Fe = this.device.createBindGroupLayout({
        label: Ee,
        entries: Qe
      }),
      ge = {
        key: ee,
        id: fe,
        kind: Pe,
        program: Me,
        vertex: this.device.createShaderModule({
          label: `${Ee}-vertex`,
          code: Me.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${Ee}-fragment`,
          code: Me.fragment
        }),
        materialLayout: Fe,
        pipelineLayout: this.device.createPipelineLayout({
          label: Ee,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, Fe, ...Be ? [aQ(this.device, Be)] : []]
        }),
        packGroup: Be ? this.packInputs.bindGroupFor(null, Be.sunShadow, null, Be.sky, Be.noise, Be.cells) : null,
        packParts: Be,
        failed: !1
      };
    return this.programs.set(ee, ge), ge
  }
  writeFrameUniforms() {
    const ee = this.frameUniforms;
    DN(this.view, ee), this.device.queue.writeBuffer(this.frameBuffer, 0, ee)
  }
  materialInstance(ee, Me) {
    let Pe = this.materials.get(ee);
    if (!Pe) {
      const Me = new Map;
      this.materials.set(ee, Me);
      const {
        resources: Be,
        materials: fe
      } = this;
      ee.zW.addOnce((() => {
        for (const ee of Me.values()) ee.released = !0, Be.destroyBuffer(ee.buffer);
        fe.delete(ee)
      })), Pe = Me
    }
    let Be = Pe.get(Me.key);
    return Be || (Be = this.newMaterialInstance(ee, null, Me), Pe.set(Me.key, Be)), Be
  }
  modelInstance(ee, Me) {
    const Pe = this.modelSlot(ee);
    let Be = Pe.instances.get(Me.key);
    return Be || (Be = this.newMaterialInstance(ee, ee, Me), Pe.instances.set(Me.key, Be)), Be
  }
  modelSlot(ee) {
    var Me;
    let Pe = ee.gpu[Ae.d.lite];
    return (null === (Me = Pe) || void 0 === Me ? void 0 : Me.epoch) !== this.resources.epoch && (Pe = new TF(this.resources, this.resources.epoch), ee.gpu[Ae.d.lite] = Pe), Pe
  }
  newMaterialInstance(ee, Me, Pe) {
    const Be = Pe.program.material.floats,
      fe = new Float32Array(Be),
      Ee = new Map;
    return {
      owner: ee,
      model: Me,
      program: Pe,
      data: fe,
      uploaded: new Float32Array(Be).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${ee.name}-uniforms`,
        size: Math.max(16, 4 * Be),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: Ee,
      ubo: new IN(Pe.program.material.slots, fe, Ee),
      bindGroup: null,
      bound: new Array(2 * Pe.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(ee) {
    const {
      data: Me,
      uploaded: Pe
    } = ee;
    for (let Be = 0; Be < Me.length; Be++)
      if (Me[Be] !== Pe[Be]) return Pe.set(Me), void this.device.queue.writeBuffer(ee.buffer, 0, Me)
  }
  bindMaterial(ee, Me) {
    return ee.frame !== this.frame && (ee.frame = this.frame, Me || this.uploadIfChanged(ee), ee.bindable = this.bindTextures(ee)), ee.bindable
  }
  bindTextures(ee) {
    const {
      program: Me,
      bound: Pe
    } = ee, Be = Me.program.textures;
    let fe = !ee.bindGroup,
      Ee = !0;
    for (let Ne = 0; Ne < Be.length; Ne++) {
      const Me = ee.textures.get(Be[Ne].name),
        Qe = Me ? this.resources.boundTexture(Me) : null;
      Qe ? Pe[2 * Ne] === Qe.view && Pe[2 * Ne + 1] === Qe.sampler || (Pe[2 * Ne] = Qe.view, Pe[2 * Ne + 1] = Qe.sampler, fe = !0) : (Me || ee.ubo.expected.has(Be[Ne].name) || this.warnOnce(`texture:${ee.owner.name}:${Be[Ne].name}`, `${ee.owner.name} has no ${Be[Ne].name}`), Ee = !1)
    }
    if (!Ee) return fe && (ee.bindGroup = null), !1;
    if (fe) {
      const fe = [{
        binding: 0,
        resource: {
          buffer: ee.buffer
        }
      }];
      for (let ee = 0; ee < Be.length; ee++) fe.push({
        binding: Be[ee].binding,
        resource: Pe[2 * ee]
      }), fe.push({
        binding: Be[ee].samplerBinding,
        resource: Pe[2 * ee + 1]
      });
      ee.bindGroup = this.device.createBindGroup({
        label: `${ee.owner.name}-material`,
        layout: Me.materialLayout,
        entries: fe
      })
    }
    return !0
  }
  writeMeshSlot(ee, Me) {
    let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, ee, Me, Pe), this.slotCount++ * qf
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(ee, Me, Pe, Be, fe) {
    let Ee = this.inputs.get(ee);
    if (!Ee || Ee.program !== Be || !oN(Me, Ee, this.resources, fe)) {
      var Ne;
      if (Ee = null !== (Ne = this.vertexLayouts.resolveInputs(Me, Pe, Be, fe)) && void 0 !== Ne ? Ne : void 0, !Ee) return null;
      this.inputs.set(ee, Ee)
    }
    return this.withGpuBuffers(Ee)
  }
  meshInputs(ee, Me, Pe) {
    const Be = this.inputs.get(ee);
    if (Be && this.inputsStamped(Be, ee, Pe, Me)) return this.withGpuBuffers(Be);
    const fe = ee.owner,
      Ee = iN(ee),
      Ne = this.vertexInputs(ee, fe, fe.name, Me, Ee);
    return Ne && (Ne.geometry = dN(ee), Ne.instanceLayout = this.drawDefines.instanceLayout(fe, Pe)), Ne
  }
  inputsStamped(ee, Me, Pe, Be) {
    return function(ee, Me, Pe, Be) {
      return ee.program === Pe && ee.geometry === dN(Me) && ee.instanceLayout === Be
    }(ee, Me, Be, this.drawDefines.instanceLayout(Me.owner, Pe))
  }
  withGpuBuffers(ee) {
    return EF(ee, this.resources, this.zeroBuffer) ? ee : null
  }
  instanceBuffersFit(ee, Me, Pe) {
    const Be = QF(Me, Pe, this.resources, this.zeroBuffer);
    if (Be) {
      const fe = Me.ends[Be.index] - Me.offsets[Be.index] + Me.yMe[Be.index];
      return this.warnOnce(`overrun:${ee}`, `${ee} draws ${Pe} instances from a ${fe}-byte buffer (${Be.needed} needed)`), !1
    }
    return !0
  }
  createBinding(ee, Me, Pe, Be) {
    const fe = `${Me._colorFormat}|${Me._depthStencilFormat}|${Me._depthCompare}|${Me._sampleCount}`,
      Ee = aM(this.device, Me);
    if (ee === this.skyLastRenderable) {
      let Pe = null;
      return {
        renderable: ee,
        pipeline: Ee,
        draw: ee => Pe ? this.drawSky(ee, Me, fe, Pe) : 0,
        update: ee => {
          Pe = ee
        }
      }
    }
    return {
      renderable: ee,
      pipeline: Ee,
      draw: ee => (Be ? Be.execute(ee, Me, fe) : 0) + this.drawList(ee, Me, fe, Pe)
    }
  }
  drawSky(ee, Me, Pe, Be) {
    const fe = this.skyCovered(Me, Pe, Be),
      Ee = fe ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      Ne = Ee.length > 0;
    if (Ne) {
      var Qe;
      const Pe = (null !== (Qe = Me._depthCompare) && void 0 !== Qe ? Qe : bM).startsWith("greater") ? 0 : 1;
      ee.setViewport(0, 0, Be.targetWidth, Be.targetHeight, Pe, Pe)
    }
    const Fe = fe ? this.earthSkyDraws.skyBodyCover.draw(ee, (Be => this.drawList(ee, Me, Pe, Be))) : this.drawList(ee, Me, Pe, Ee);
    return Ne && ee.setViewport(0, 0, Be.targetWidth, Be.targetHeight, 0, 1), Fe
  }
  skyCovered(ee, Me, Pe) {
    const Be = this.earthSkyDraws.skyBodyCover,
      fe = Be.needs.length > 0 && Be.fits(Pe);
    if (!fe && !Be.aheadOn(Pe)) return !1;
    for (const Qe of this.lists.skyDraws) this.readyDraw(Qe, ee, Me);
    let Ee = fe;
    for (const Qe of Be.needs) Ee = null !== this.pipelineFor(Qe, ee, Me) && Ee;
    let Ne = !0;
    for (const Qe of Be.warms) Ne = this.settledOn(Qe, ee, Me) && Ne;
    for (const Qe of Be.dusk) Ne = this.settledOn(Qe, ee, Me) && Ne;
    return Be.warmedOn(Me, Ne), Ee
  }
  settledOn(ee, Me, Pe) {
    return null !== this.pipelineFor(ee, Me, Pe) || ee.program.failed || !1 === this.pipelines.get(`${ee.pipelineKey}|${Pe}`)
  }
  drawList(ee, Me, Pe, Be) {
    let fe = 0;
    const Ee = this.binder;
    Ee.reset();
    for (const Ne of Be) {
      const Be = this.readyDraw(Ne, Me, Pe);
      Be && (Ee.bind(ee, Be, Be.inputs.pipeline, this.meshSlots.bindGroup, Be.slotOffset), Be.indexBuffer ? ee.drawIndexed(Be.count, Be.instances, Be.first, 0, 0) : ee.draw(Be.count, Be.instances, Be.first, 0), fe++)
    }
    return fe
  }
  awaitsCells(ee) {
    var Me;
    return !(null === (Me = ee.packParts) || void 0 === Me || !Me.cells) && ! function(ee) {
      var Me;
      return null !== (Me = WQ.get(ee)) && void 0 !== Me && Me
    }(this.device)
  }
  readyDraw(ee, Me, Pe) {
    const Be = ee.whileCompiling && this.readyDraw(ee.whileCompiling, Me, Pe),
      fe = !!this.pipelineFor(ee, Me, Pe) && (!ee.needs || !!this.pipelineFor(ee.needs, Me, Pe));
    return ee.warms && this.pipelineFor(ee.warms, Me, Pe), fe ? ee : Be
  }
  pipelineFor(ee, Me, Pe) {
    var Be, fe;
    if (ee.program.failed) return null;
    const Ee = this.awaitsCells(ee.program),
      Ne = ee.inputs;
    if (Ne.pipeline && Ne.pipelineTarget === Pe) return Ee ? null : Ne.pipeline;
    const Qe = `${ee.pipelineKey}|${Pe}`,
      Fe = this.pipelines.get(Qe);
    if (void 0 !== Fe) return Fe && (Ne.pipeline = Fe, Ne.pipelineTarget = Pe), Ee ? null : Fe || null;
    this.pipelines.set(Qe, null);
    const {
      program: ge,
      layout: Ue,
      state: Ke
    } = ee;
    let ke;
    Ke.canvasAlphaOne && (ke = {
      [mM]: 1
    }), Ke.gateOpen && (ke = {
      ...ke,
      [nE]: 1
    });
    const ie = {
      label: `standard-${ge.id}`,
      layout: ge.pipelineLayout,
      vertex: {
        module: ge.vertex,
        entryPoint: "main",
        buffers: Ue.buffers
      },
      fragment: uM({
        module: ge.fragment,
        entryPoint: "main",
        constants: ke
      }, Me, Ke.blend, Ke.colourWrite, Ke.blendAlpha),
      depthStencil: Me._depthStencilFormat ? {
        format: Me._depthStencilFormat,
        depthCompare: null !== (Be = null !== (fe = Ke.depthCompare) && void 0 !== fe ? fe : Me._depthCompare) && void 0 !== Be ? Be : bM,
        depthWriteEnabled: Ke.depthWrite,
        depthBias: Ke.depthBias,
        depthBiasSlopeScale: Ke.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: Me._sampleCount
      },
      primitive: {
        topology: Ke.topology,
        frontFace: Ke.frontFace,
        cullMode: Ke.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(ie).then((ee => {
      this.compiling--, this.pipelines.set(Qe, ee)
    }), (ee => {
      this.compiling--, this.reportFailure(ge, Qe, ee)
    })), null
  }
  forEachSunShadowCaster(ee) {
    const Me = this.caster,
      Pe = (Pe, Be, fe) => {
        const Ee = Pe.unit && function(ee) {
          const Me = ee.material.model;
          return null !== Me && (Me.lifeform || Me.item) && Me.castsSunShadow && "triangle-list" === ee.state.topology
        }(Pe) ? iN(Pe.unit) : null;
        if (!Ee) return;
        const Ne = Pe.unit.owner;
        switch (Me.geometry = Ee, Me.skip = Ne.noSunShadowVertices, Me.indexed = null !== Pe.indexBuffer, Me.first = Pe.first, Me.count = Pe.count, Me.nK = Be, Me.worldAt = fe, Me.instances = null, Me.instanceCount = 1, Me.thin = !1, FN(Ne)) {
          case "thin": {
            const ee = Ne._thinInstanceDataStorage.matrixData;
            if (!ee) return;
            Me.instances = ee, Me.instanceCount = Math.min(Pe.instances, ee.length / 16), Me.thin = !0;
            break
          }
          case "instanced": {
            const ee = this.resources.batchUploads.get(Ne);
            if (!ee || ee.frame !== this.frame || !this.writeBatchCasters(ee)) return;
            break
          }
        }
        ee(Me)
      };
    for (const Be of this.lists.opaqueDraws) Pe(Be, this.meshSlots.data, Be.slotOffset / 4);
    this.thinBundle.forEachDrawn(Pe)
  }
  writeBatchCasters(ee) {
    const {
      caster: Me
    } = this, Pe = ee.packedMatrices, Be = ee.count;
    Me.instances = Pe, Me.instanceCount = Be;
    let fe = -1;
    for (let Ee = 0; Ee < Be; Ee++) {
      const Me = qF(ee.packedRowMesh(Ee));
      Me && fe < 0 ? (this.casterWorlds.length < 16 * Be && (this.casterWorlds = new Float32Array(Pe.length)), this.casterWorlds.set(Pe.subarray(0, 16 * Ee)), fe = Ee) : !Me && fe >= 0 && (this.casterWorlds.set(Pe.subarray(16 * Ee, 16 * Ee + 16), 16 * fe), fe++)
    }
    return fe >= 0 && (Me.instances = this.casterWorlds, Me.instanceCount = fe), Me.instanceCount > 0
  }
  async reportFailure(ee, Me, Pe) {
    const Be = [];
    let fe = !0;
    for (const [Ee, Ne] of [
        ["vertex", ee.vertex],
        ["fragment", ee.fragment]
      ]) {
      const ee = await Ne.getCompilationInfo();
      for (const Me of ee.messages) fe &&= "error" !== Me.type, Be.push(`${Ee}:${Me.lineNum}:${Me.linePos} ${Me.type}: ${Me.message}`)
    }
    if (fe && !ee.packGroup) return this.pipelines.set(Me, !1), console.error(`Lite: pipeline ${Me} failed`, Pe), void UM(this.device, "mesh", ee.kind, Pe);
    ee.failed || (ee.failed = !0, console.error(`Lite: program ${ee.id} failed`, Pe, Be.join("\n"), {
      program: ee.program,
      key: ee.key
    }), UM(this.device, "mesh", ee.kind, Pe, fe ? null : Be[0]))
  }
}

function qF(ee) {
  var Me, Pe;
  const Be = null === (Me = ee.VY) || void 0 === Me || null === (Pe = Me.aShaderPackItem) || void 0 === Pe ? void 0 : Pe.x;
  return void 0 !== Be && 0 !== (Be & wM.e)
}
var zF = Pe(55365),
  pF = Pe(55370),
  cF = Pe(55377),
  jF = Pe(55329);
const sF = [0, 3, 1, 4, 2, 5];

function hF(ee, Me, Pe, Be, fe) {
  const Ee = Pe[0].width;
  try {
    return fe ? function(ee, Me, Pe) {
      const Be = (0, jF.d)(ee, Pe, Pe, 6);
      for (let fe = 0; fe < 6; fe++)(0, jF.g)(ee, Be, fe, Me[sF[fe]], {
        invertY: !1
      });
      return Be.texture
    }(ee, Pe, Ee) : function(ee, Me, Pe, Be) {
      const fe = ee.createTexture({
        label: "sink-cube",
        size: {
          width: Pe,
          height: Pe,
          depthOrArrayLayers: 6
        },
        format: Be,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let Ee = 0; Ee < 6; Ee++) ee.queue.copyExternalImageToTexture({
        source: Me[sF[Ee]]
      }, {
        texture: fe,
        origin: {
          x: 0,
          y: 0,
          z: Ee
        }
      }, {
        width: Pe,
        height: Pe
      });
      return fe
    }(Me, Pe, Ee, 1 === Be ? "r8unorm" : "rgba8unorm")
  } finally {
    tF(Pe)
  }
}

function tF(ee) {
  for (const Me of null !== ee && void 0 !== ee ? ee : []) null === Me || void 0 === Me || Me.close()
}
async function eg(ee) {
  const Me = [],
    Pe = [];
  if (await Promise.all(ee.map(((ee, Be) => (Me[Be] = null, ee.then((ee => {
      Me[Be] = ee
    }), (ee => {
      Pe.push(ee)
    })))))), Pe.length > 0) throw tF(Me), Pe[0];
  return Me
}
class Mg {
  constructor(ee) {
    this.TK = ee, this.starts = [], this.lengths = [], this.used = 0, ee > 0 && (this.starts.push(0), this.lengths.push(ee))
  }
  allocate(ee) {
    const {
      starts: Me,
      lengths: Pe
    } = this;
    for (let Be = 0; Be < Me.length; Be++) {
      if (Pe[Be] < ee) continue;
      const fe = Me[Be];
      return Pe[Be] === ee ? (Me.splice(Be, 1), Pe.splice(Be, 1)) : (Me[Be] += ee, Pe[Be] -= ee), this.used += ee, fe
    }
    return -1
  }
  free(ee, Me) {
    this.used -= Me;
    const Pe = Math.min(ee + Me, this.TK);
    Pe > ee && this.release(ee, Pe - ee)
  }
  grow(ee) {
    const Me = this.TK;
    this.TK = ee, this.release(Me, ee - Me)
  }
  truncate(ee) {
    const {
      starts: Me,
      lengths: Pe
    } = this;
    for (let Be = Me.length - 1; Be >= 0 && Me[Be] + Pe[Be] > ee; Be--) Me[Be] >= ee ? (Me.splice(Be, 1), Pe.splice(Be, 1)) : Pe[Be] = ee - Me[Be];
    this.TK = ee
  }
  release(ee, Me) {
    const {
      starts: Pe,
      lengths: Be
    } = this;
    let fe = 0,
      Ee = Pe.length;
    for (; fe < Ee;) {
      const Me = fe + Ee >> 1;
      Pe[Me] < ee ? fe = Me + 1 : Ee = Me
    }
    const Ne = fe,
      Qe = Ne > 0 && Pe[Ne - 1] + Be[Ne - 1] === ee,
      Fe = Ne < Pe.length && ee + Me === Pe[Ne];
    Qe && Fe ? (Be[Ne - 1] += Me + Be[Ne], Pe.splice(Ne, 1), Be.splice(Ne, 1)) : Qe ? Be[Ne - 1] += Me : Fe ? (Pe[Ne] = ee, Be[Ne] += Me) : (Pe.splice(Ne, 0, ee), Be.splice(Ne, 0, Me))
  }
}
const Pg = 256;
class Bg {
  constructor(ee, Me) {
    let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = ee, this.onReplaced = Me, this.mergeGap = Pe, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.OO = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const fe = Math.max(Pg, Math.ceil(Be / Pg) * Pg);
    this.bytes = new Uint8Array(fe), this.words = new Uint32Array(this.bytes.buffer), this.OO = new Mg(fe / Pg)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(ee) {
    return Math.max(1, Math.ceil(ee / Pg)) * Pg
  }
  allocate(ee) {
    let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee;
    const Be = Bg.slotBytes(ee),
      fe = Be / Pg;
    let Ee = this.OO.allocate(fe);
    Ee < 0 && (this.grow(this.OO.TK + fe), Ee = this.OO.allocate(fe));
    const Ne = Ee * Pg;
    return this.growTo(Ne + Math.max(Pe, Be)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, Ne, Ne + Be), Me && this.bytes.set(new Uint8Array(Me.buffer, Me.byteOffset, Math.min(Me.byteLength, Be)), Ne), this.markDirty(Ne, Ne + Be), Ne
  }
  growTo(ee) {
    const Me = Math.ceil(ee / Pg);
    Me > this.OO.TK && this.grow(Me)
  }
  free(ee, Me) {
    this.freed.push(ee, Me)
  }
  write(ee, Me, Pe, Be) {
    let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (Be <= 0) return;
    Be <= 1024 && 0 === (3 & (ee | Pe | Be)) ? this.copyWords(ee >> 2, Me.buffer, Pe >> 2, Be >> 2) : this.bytes.set(new Uint8Array(Me.buffer, Pe, Be), ee);
    let Ee = ee + Be;
    if (fe) {
      const Me = ee + 4 * Math.ceil(Be / 4);
      this.bytes.fill(0, Ee, Me), Ee = Me
    }
    this.markDirty(ee, Ee)
  }
  copyWords(ee, Me, Pe, Be) {
    let fe = this.sourceWords.get(Me);
    fe || (fe = new Uint32Array(Me, 0, Me.byteLength >> 2), this.sourceWords.set(Me, fe));
    const Ee = this.words;
    for (let Ne = 0; Ne < Be; Ne++) Ee[ee + Ne] = fe[Pe + Ne]
  }
  move(ee, Me, Pe) {
    this.bytes.copyWithin(Me, ee, ee + Pe), this.markDirty(Me, Me + Pe)
  }
  flush() {
    for (const Me of this.retired) this.onReplaced(Me), Me.destroy();
    this.retired.length = 0;
    const ee = this.dirtyStarts.length;
    if (ee > 0) {
      const {
        dirtyStarts: Me,
        dirtyEnds: Pe,
        order: Be
      } = this;
      Be.length = ee;
      for (let Qe = 0; Qe < ee; Qe++) Be[Qe] = Qe;
      ee > 1 && Be.sort(((ee, Pe) => Me[ee] - Me[Pe]));
      const fe = this.mergeGap;
      let Ee = Me[Be[0]],
        Ne = Pe[Be[0]];
      for (let Qe = 1; Qe < ee; Qe++) {
        const ee = Be[Qe];
        Me[ee] - Ne <= fe ? Ne = Math.max(Ne, Pe[ee]) : (this.send(Ee, Ne), Ee = Me[ee], Ne = Pe[ee])
      }
      this.send(Ee, Ne), Me.length = 0, Pe.length = 0
    }
    this.holding = !1
  }
  RK() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const ee = this.freed;
    for (let Me = 0; Me < ee.length; Me += 2) this.OO.free(ee[Me] / Pg, ee[Me + 1] / Pg);
    ee.length = 0
  }
  send(ee, Me) {
    this.device.queue.writeBuffer(this.gpu, ee, this.bytes.buffer, ee, Me - ee);
    for (const Pe of this.replaced) {
      const Be = Math.min(Me, Pe.size);
      Be > ee && this.device.queue.writeBuffer(Pe, ee, this.bytes.buffer, ee, Be - ee)
    }
  }
  markDirty(ee, Me) {
    ee &= -4, Me = Me + 3 & -4, this.holding ? (this.dirtyStarts.push(ee), this.dirtyEnds.push(Me)) : this.send(ee, Me)
  }
  grow(ee) {
    const Me = this.OO.TK,
      Pe = Math.max(2 * Me, ee),
      Be = new Uint8Array(Pe * Pg);
    Be.set(this.bytes);
    const fe = this.gpu;
    this.gpu = this.createGpu(Be.byteLength), this.bytes = Be, this.words = new Uint32Array(Be.buffer), this.OO.grow(Pe), fe && (this.replaced.push(fe), this.onReplaced(fe)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, Me * Pg)
  }
  createGpu(ee) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: ee,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function fg(ee) {
  return Array.isArray(ee) ? new Float32Array(ee) : ee
}

function Eg(ee, Me, Pe, Be, fe) {
  const Ee = ze(fe),
    Ne = Math.min(fe, Be.byteLength);
  if (Ee === Ne && Be.byteOffset % 4 === 0) return void ee.queue.writeBuffer(Me, Pe, Be.buffer, Be.byteOffset, Ee);
  const Qe = new Uint8Array(Ee);
  Qe.set(new Uint8Array(Be.buffer, Be.byteOffset, Ne)), ee.queue.writeBuffer(Me, Pe, Qe)
}

function Ng(ee, Me, Pe) {
  const Be = "linear",
    fe = "nearest";
  let Ee = fe,
    Ne = fe,
    Qe = "nearest",
    Fe = !Me;
  switch (ee) {
    case 11:
      Ee = Be, Ne = Be;
      break;
    case 3:
      Ee = Be, Ne = Be, Qe = Me ? "linear" : "nearest";
      break;
    case 8:
      Qe = Me ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      Ne = Be;
      break;
    case 6:
      Ne = Be, Qe = Me ? "linear" : "nearest";
      break;
    case 7:
      Ne = Be, Fe = !0;
      break;
    case 9:
      Ee = Be;
      break;
    case 10:
      Ee = Be, Qe = Me ? "linear" : "nearest";
      break;
    case 2:
      Ee = Be, Ne = Be, Pe > 1 ? (Qe = "linear", Fe = !1) : Fe = !0;
      break;
    case 12:
      Ee = Be, Fe = !0;
      break;
    default:
      Fe = !0
  }
  return Pe > 1 && !Fe ? {
    magFilter: Be,
    minFilter: Be,
    mipmapFilter: "linear",
    maxAnisotropy: Pe
  } : {
    magFilter: Ee,
    minFilter: Ne,
    mipmapFilter: Qe,
    ...Fe ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function Qg(ee) {
  return 0 === ee ? "clamp-to-edge" : 2 === ee ? "mirror-repeat" : "repeat"
}
class Fg {
  constructor(ee, Me) {
    let {
      vertexArena: Pe = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = ee, this.device = Me, this.buffers = new WeakMap, this.OMe = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = Pe ? this.createArena() : null
  }
  createArena() {
    return new Bg(this.device, (ee => {
      var Me;
      null === (Me = this.onDestroy) || void 0 === Me || Me.call(this, ee), this.gpuBuffersVersion++
    }))
  }
  rebind(ee, Me) {
    this.engine = ee, this.device = Me, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const Pe of this.liveUploads) Pe.rebind();
    for (const Pe of this.rebindWaiters.splice(0)) Pe()
  }
  flushUploads() {
    var ee;
    null === (ee = this.arena) || void 0 === ee || ee.flush()
  }
  endUploadFrame() {
    var ee;
    null === (ee = this.arena) || void 0 === ee || ee.RK()
  }
  vertexBufferCreated(ee, Me, Pe) {
    let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Pe ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(ee);
    const fe = fg(Me);
    ee.TK = fe.byteLength, this.buffers.set(ee, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: Pe && null !== this.arena,
      pending: fe,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: Be
    })
  }
  vertexBufferUpdated(ee, Me) {
    let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      Be = arguments.length > 3 ? arguments[3] : void 0;
    const fe = this.buffers.get(ee);
    if (!fe) return;
    const Ee = fg(Me),
      Ne = void 0 === Be ? Ee.byteLength : Math.min(Be, Ee.byteLength);
    this.update(fe, Ee, Pe, Ne)
  }
  vertexBufferFloatsUpdated(ee, Me, Pe, Be) {
    const fe = this.buffers.get(ee);
    if (!fe) return;
    const Ee = Pe * Float32Array.BYTES_PER_ELEMENT,
      Ne = (Be - Pe) * Float32Array.BYTES_PER_ELEMENT;
    fe.slot >= 0 && Ne > 0 && Ee + Ne <= fe.size ? this.writeSlot(fe, Ee, Me, Me.byteOffset + Ee, Ne, !1) : fe.gpu && Ne > 0 && Ee + Ne <= fe.gpu.size ? this.device.queue.writeBuffer(fe.gpu, Ee, Me.buffer, Me.byteOffset + Ee, Ne) : this.update(fe, Me.subarray(Pe, Be), Ee, Ne)
  }
  indexBufferCreated(ee, Me) {
    let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(ee);
    const Be = function(ee) {
      if (ee instanceof Uint16Array || ee instanceof Uint32Array) return ee;
      for (let Me = 0; Me < ee.length; Me++)
        if (ee[Me] >= 65535) return new Uint32Array(ee);
      return new Uint16Array(ee)
    }(Me);
    ee.is32Bits = 4 === Be.BYTES_PER_ELEMENT, ee.TK = Be.byteLength, this.buffers.set(ee, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: Be,
      ownsPending: Be !== Me,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: Pe
    })
  }
  bufferDeleted(ee) {
    const Me = this.buffers.get(ee);
    null !== Me && void 0 !== Me && Me.gpu ? (this.destroyBuffer(Me.gpu), this.gpuBuffersVersion++) : Me && Me.slot >= 0 && (this.arena.free(Me.slot, Me.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(ee)
  }
  update(ee, Me, Pe, Be) {
    if (ee.slot >= 0) this.updateSlot(ee, Me, Pe, Be);
    else if (ee.gpu) {
      if (Pe + ze(Be) > ee.gpu.size) {
        const Me = this.device.createBuffer({
            label: ee.label,
            size: ze(Math.max(2 * ee.gpu.size, Pe + Be)),
            usage: ee.usage | GPUBufferUsage.COPY_SRC
          }),
          fe = this.device.createCommandEncoder();
        fe.copyBufferToBuffer(ee.gpu, 0, Me, 0, ee.gpu.size), this.device.queue.submit([fe.finish()]), this.destroyBuffer(ee.gpu), this.gpuBuffersVersion++, ee.gpu = Me
      }
      Eg(this.device, ee.gpu, Pe, Me, Be)
    } else {
      const Ee = new Uint8Array(Me.buffer, Me.byteOffset, Be),
        Ne = ee.pending;
      if (Ne && ee.ownsPending && Pe + Be <= Ne.byteLength) new Uint8Array(Ne.buffer, Ne.byteOffset, Ne.byteLength).set(Ee, Pe);
      else if (Ne && 0 === Pe && Be === Ne.byteLength && Me.byteLength === Be) ee.pending = Me, ee.ownsPending = !1;
      else {
        var fe;
        const Me = new Uint8Array(Math.max(null !== (fe = null === Ne || void 0 === Ne ? void 0 : Ne.byteLength) && void 0 !== fe ? fe : 0, Pe + Be));
        Ne && Me.set(new Uint8Array(Ne.buffer, Ne.byteOffset, Ne.byteLength)), Me.set(Ee, Pe), ee.pending = Me, ee.ownsPending = !0
      }
    }
  }
  updateSlot(ee, Me, Pe, Be) {
    const fe = this.arena;
    Pe + ze(Be) > ee.size && (ee.size = ze(Math.max(2 * ee.size, Pe + Be)), fe.growTo(ee.slot + ee.size), this.gpuBuffersVersion++), 0 === Be ? this.writeSlot(ee, Pe, Ug, 0, 4, !1) : this.writeSlot(ee, Pe, Me, Me.byteOffset, Be, !0)
  }
  writeSlot(ee, Me, Pe, Be, fe, Ee) {
    const Ne = Me + (Ee ? ze(fe) : fe);
    Ne > ee.slotBytes && this.moveSlot(ee, Ne), this.arena.write(ee.slot + Me, Pe, Be, fe, Ee)
  }
  moveSlot(ee, Me) {
    const Pe = this.arena,
      Be = Bg.slotBytes(Math.max(Me, Math.min(2 * ee.slotBytes, ee.size))),
      fe = Pe.allocate(Be, null, ee.size);
    Pe.move(ee.slot, fe, ee.slotBytes), Pe.free(ee.slot, ee.slotBytes), ee.slot = fe, ee.slotBytes = Be, this.gpuBuffersVersion++
  }
  cover(ee, Me) {
    const Pe = this.buffers.get(ee);
    if (!Pe || Pe.slot < 0) return !1;
    const Be = Math.min(Me, Pe.size);
    return !(Be <= Pe.slotBytes) && (this.moveSlot(Pe, Be), !0)
  }
  destroyBuffer(ee) {
    var Me;
    null === (Me = this.onDestroy) || void 0 === Me || Me.call(this, ee), ee.destroy()
  }
  gpuBuffer(ee) {
    const Me = this.buffers.get(ee);
    if (!Me) return null;
    if (Me.slot >= 0) return this.arena.buffer;
    if (Me.arena && Me.pending) {
      const ee = Me.pending,
        Pe = this.arena;
      return Me.size = ze(ee.byteLength), Me.slotBytes = Bg.slotBytes(function(ee) {
        const Me = new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength);
        let Pe = Me.length;
        if (ee.byteOffset % 4 === 0) {
          for (; Pe % 4 !== 0 && 0 === Me[Pe - 1];) Pe--;
          if (Pe % 4 === 0) {
            const Me = new Uint32Array(ee.buffer, ee.byteOffset, Pe / 4);
            let Be = Me.length;
            for (; Be > 0 && 0 === Me[Be - 1];) Be--;
            Pe = 4 * Be
          }
        }
        for (; Pe > 0 && 0 === Me[Pe - 1];) Pe--;
        return Pe
      }(ee)), Me.slot = Pe.allocate(Me.slotBytes, ee, Me.size), Me.pending = null, Pe.buffer
    }
    if (!Me.gpu && Me.pending) {
      const ee = Me.pending;
      Me.gpu = this.device.createBuffer({
        label: Me.label,
        size: ze(ee.byteLength),
        usage: Me.usage
      }), Eg(this.device, Me.gpu, 0, ee, ee.byteLength), Me.pending = null
    }
    return Me.gpu
  }
  gpuOffset(ee) {
    var Me, Pe;
    const Be = null !== (Me = null === (Pe = this.buffers.get(ee)) || void 0 === Pe ? void 0 : Pe.slot) && void 0 !== Me ? Me : -1;
    return Be < 0 ? 0 : Be
  }
  gpuEnd(ee) {
    var Me, Pe;
    const Be = this.buffers.get(ee);
    return Be ? Be.slot >= 0 ? Be.slot + Be.size : null !== (Me = null === (Pe = Be.gpu) || void 0 === Pe ? void 0 : Pe.size) && void 0 !== Me ? Me : 0 : 0
  }
  vertexInput(ee, Me, Pe) {
    var Be, fe, Ee, Ne;
    return null !== (Be = null !== (fe = Pe && this.modelInput(Pe, Me)) && void 0 !== fe ? fe : null === (Ee = null !== (Ne = this.OMe.get(ee)) && void 0 !== Ne ? Ne : this.batchUploads.get(ee)) || void 0 === Ee ? void 0 : Ee.inputs[Me]) && void 0 !== Be ? Be : null
  }
  modelInput(ee, Me) {
    const Pe = this.geometrySlot(ee);
    let Be = Pe.inputs.get(Me);
    if (void 0 === Be) {
      const fe = ee.vertexAttributes.find((ee => ee.kind === Me));
      Be = fe ? new dM(this.modelKey(Pe, fe.data, !1), fe.offset, fe.stride, fe.components, !1, fe.glType, fe.isNormalized) : null, Pe.inputs.set(Me, Be)
    }
    return Be
  }
  modelIndex(ee) {
    return ee.indexData && this.modelKey(this.geometrySlot(ee), ee.indexData, !0)
  }
  geometrySlot(ee) {
    var Me;
    let Pe = ee.gpu[Ae.d.lite];
    if ((null === (Me = Pe) || void 0 === Me ? void 0 : Me.epoch) !== this.epoch) {
      const Me = new Map,
        Be = () => {
          for (const ee of Me.values()) this.bufferDeleted(ee)
        },
        fe = ee => {
          const Pe = Me.get(ee);
          Pe && this.vertexBufferUpdated(Pe, ee)
        };
      Pe = {
        keys: Me,
        inputs: new Map,
        release: Be,
        updated: fe,
        epoch: this.epoch
      }, ee.gpu[Ae.d.lite] = Pe
    }
    return Pe
  }
  modelKey(ee, Me, Pe) {
    let Be = ee.keys.get(Me);
    if (!Be) {
      if (Pe) {
        const ee = {
          TK: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(ee, Me, "model-indices"), Be = ee
      } else Be = {
        TK: 0
      }, this.vertexBufferCreated(Be, Me, !1, "model-vertices");
      ee.keys.set(Me, Be)
    }
    return Be
  }
  indexFormat(ee) {
    return ee.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(ee, Me) {
    --ee.refs > 0 || (this.releaseTexture(ee), tF(ee.images), null !== Me && this.textures.delete(Me))
  }
  load(ee, Me) {
    const {
      epoch: Pe
    } = this, Be = Me.decoded = async function(ee) {
      if ("cube" === ee.kind) return async function(ee) {
        if (6 !== ee.length) throw new Error(`${ee.length} files where six faces were expected`);
        const Me = await eg(ee.map((ee => te(ee)))),
          Pe = Me[0].width;
        return eg(Me.map((async ee => {
          if (ee.width === Pe && ee.height === Pe) return ee;
          try {
            return await createImageBitmap(ee, {
              ...se,
              resizeWidth: Pe,
              resizeHeight: Pe
            })
          } finally {
            ee.close()
          }
        })))
      }(ee.files);
      if ("data" === ee.kind && ee.data) return [await createImageBitmap(new Blob([ee.data]), se)];
      return [await te(gg(ee))]
    }(ee.source).then((ee => {
      0 === Me.refs || Pe !== this.epoch ? tF(ee) : Me.images = ee
    }));
    this.track(Me, gg(ee.source), Be, (() => {
      Me.wanted && !Me.failed && Me.refs > 0 && this.upload(ee, Me)
    }))
  }
  canvasUpdated(ee, Me, Pe) {
    const {
      state: Be
    } = this.textureSlot(ee);
    Be.dynamicSource = {
      invertY: Me,
      premultiplied: Pe
    }, Be.dynamic && this.pushDynamic(ee.source, Be)
  }
  bindEngineTexture(ee, Me) {
    this.handleBindings.set(ee, Me)
  }
  async atlasArrays(ee) {
    const {
      device: Me,
      epoch: Pe
    } = this;
    let Be;
    try {
      Be = await MM(Me, ee)
    } catch (Ee) {
      if (Pe === this.epoch) {
        if (!gM(Me)) throw Ee;
        await new Promise((ee => {
          this.rebindWaiters.push(ee)
        }))
      }
      return this.atlasArrays(ee)
    }
    if (Be.forEach(((Me, Pe) => {
        this.atlasSources.has(Me) || this.atlasSources.set(Me, {
          sources: ee,
          index: Pe,
          stride: Be[0].layers
        })
      })), Pe !== this.epoch) return Be;
    const fe = (0, zF.d)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const Ne of Be) this.handleBindings.has(Ne) || this.handleBindings.set(Ne, {
      view: Ne.texture.createView({
        dimension: "2d-array"
      }),
      sampler: fe
    });
    return Be
  }
  boundTexture(ee) {
    const Me = this.handleBindings.get(ee);
    if (Me) return Me;
    const Pe = this.atlasSources.get(ee);
    if (Pe) return this.rebuildAtlas(ee, Pe), null;
    const Be = ee;
    if (Be.released) return null;
    const fe = this.textureSlot(Be, !0),
      {
        state: Ee
      } = fe;
    if (!Ee.view && (Ee.wanted = !0, Ee.loading || Ee.failed || this.upload(Be, Ee), !Ee.view)) return null;
    const Ne = this.chosenSampler(Be, fe),
      Qe = fe.bound;
    return Qe && Qe.view === Ee.view && Qe.sampler === Ne ? Qe : (fe.bound = {
      view: Ee.view,
      sampler: Ne
    }, fe.bound)
  }
  rebuildAtlas(ee, Me) {
    let {
      sources: Pe,
      index: Be,
      stride: fe
    } = Me;
    if (this.atlasRebuilds.has(ee)) return;
    this.atlasRebuilds.add(ee);
    const {
      epoch: Ee
    } = this;
    this.atlasArrays(Pe).then((Me => {
      Me[0].layers === fe && Me[Be] ? Ee === this.epoch && this.handleBindings.set(ee, this.handleBindings.get(Me[Be])) : console.error(`Lite: the new device splits the atlas ${he(Pe.urls[0])} into other arrays than its materials read`)
    }), (ee => {
      console.error(`Lite: could not build the atlas ${he(Pe.urls[0])} again on a new device`, ee)
    }))
  }
  textureLoaded(ee) {
    var Me, Pe;
    return null !== (Me = null === (Pe = this.heldSlot(ee)) || void 0 === Pe ? void 0 : Pe.state.decoded) && void 0 !== Me ? Me : null
  }
  textureFailed(ee) {
    var Me;
    return !0 === (null === (Me = this.heldSlot(ee)) || void 0 === Me ? void 0 : Me.state.failed)
  }
  heldSlot(ee) {
    const Me = ee.gpu[Ae.d.lite];
    return (null === Me || void 0 === Me ? void 0 : Me.epoch) === this.epoch ? Me : void 0
  }
  chosenSampler(ee, Me) {
    const {
      samplingMode: Pe,
      wrapU: Be,
      wrapV: fe
    } = ee.sampler, Ee = Me.state.hasMips, Ne = function(ee, Me) {
      const {
        bilinear: Pe,
        trilinear: Be
      } = Ae.f;
      return !Me && ee !== Pe || 11 !== ee && ee !== Be && ee !== Pe ? 1 : 4
    }(Pe, Ee), Qe = Me.sampler;
    if (Qe && Qe.samplingMode === Pe && Qe.hasMips === Ee && Qe.anisotropy === Ne && Qe.wrapU === Be && Qe.wrapV === fe) return Qe.sampler;
    const Fe = this.samplerFor(Pe, Ee, Ne, Be, fe);
    return Me.sampler = {
      samplingMode: Pe,
      hasMips: Ee,
      anisotropy: Ne,
      wrapU: Be,
      wrapV: fe,
      sampler: Fe
    }, Fe
  }
  releaseTexture(ee) {
    var Me, Pe;
    ee.view && (null === (Pe = this.onDestroy) || void 0 === Pe || Pe.call(this, ee.view));
    null === (Me = ee.destroy) || void 0 === Me || Me.call(ee)
  }
  textureSlot(ee) {
    let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const Pe = ee.gpu[Ae.d.lite];
    if ((null === Pe || void 0 === Pe ? void 0 : Pe.epoch) === this.epoch) return Pe;
    const Be = function(ee) {
      let {
        source: Me,
        sampler: Pe
      } = ee;
      return "canvas" === Me.kind ? null : `${Me.kind}|${gg(Me)}|${Pe.noMipmap}|${Pe.samplingMode}|${Pe.invertY}`
    }(ee);
    let fe = null === Be ? void 0 : this.textures.get(Be);
    var Ee;
    fe || (fe = {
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
      dynamicSource: null !== (Ee = null === Pe || void 0 === Pe ? void 0 : Pe.state.dynamicSource) && void 0 !== Ee ? Ee : null
    }, null !== Be && (this.textures.set(Be, fe), this.load(ee, fe), Me && !Pe && this.firstBindDecodes++));
    fe.refs++;
    const Ne = fe,
      {
        epoch: Qe
      } = this,
      Fe = {
        state: fe,
        bound: null,
        sampler: null,
        release: () => {
          Qe === this.epoch && this.releaseSlot(Ne, Be)
        },
        epoch: Qe
      };
    return ee.gpu[Ae.d.lite] = Fe, Fe
  }
  samplerFor(ee, Me, Pe, Be, fe) {
    const Ee = `${ee}|${Me}|${Pe}|${Be}|${fe}`;
    let Ne = this.samplers.get(Ee);
    if (!Ne) {
      const Qe = {
        ...Ng(ee, Me, Pe),
        addressModeU: Qg(Be),
        addressModeV: Qg(fe)
      };
      Ne = (0, zF.d)(this.engine, Qe), this.samplers.set(Ee, Ne)
    }
    return Ne
  }
  upload(ee, Me) {
    const {
      source: Pe,
      sampler: Be
    } = ee;
    Me.hasMips = !Be.noMipmap, "canvas" === Pe.kind ? this.createDynamic(Pe, Me) : "cube" === Pe.kind ? this.uploadCube(Me, Pe.luminance) : this.uploadImage(Me, !0 === Be.invertY, Pe.url)
  }
  uploadImage(ee, Me, Pe) {
    const [Be] = ee.images;
    ee.images = null;
    const {
      epoch: fe
    } = this, Ee = (0, pF.b)(this.engine, Be, {
      mipMaps: ee.hasMips,
      invertY: Me,
      srgb: !1
    }).then((Me => {
      Be.close(), 0 !== ee.refs && fe === this.epoch ? (ee.view = Me.view, ee.destroy = Me.texture.destroy.bind(Me.texture)) : Me.texture.destroy()
    }));
    this.track(ee, Pe, Ee)
  }
  track(ee, Me, Pe, Be) {
    const {
      epoch: fe
    } = this;
    ee.loading = !0, this.pending++, Pe.catch((Pe => {
      fe === this.epoch && (ee.failed = !0, console.warn(`Lite: could not load texture ${he(Me)}`, Pe))
    })).finally((() => {
      fe === this.epoch && (ee.loading = !1, this.pending--, null === Be || void 0 === Be || Be())
    }))
  }
  uploadCube(ee, Me) {
    const Pe = ee.images;
    ee.images = null;
    const Be = hF(this.engine, this.device, Pe, (0, Ae.r)(Me), ee.hasMips);
    ee.view = Be.createView({
      dimension: "cube"
    }), ee.destroy = () => {
      Be.destroy()
    }
  }
  createDynamic(ee, Me) {
    const {
      canvas: Pe
    } = ee, Be = (0, cF.d)(this.engine, Math.max(1, Pe.width), Math.max(1, Pe.height), {
      mipMaps: Me.hasMips,
      srgb: !1
    });
    Me.dynamic = Be, Me.view = Be.view, Me.destroy = () => {
      Be.texture.destroy()
    }, this.pushDynamic(ee, Me)
  }
  pushDynamic(ee, Me) {
    const Pe = Me.dynamicSource,
      Be = Me.dynamic,
      {
        canvas: fe
      } = ee;
    if (Pe && Be && 0 !== fe.width && 0 !== fe.height) return fe.width !== Be.width || fe.height !== Be.height ? (this.releaseTexture(Me), Me.dynamic = null, Me.view = null, void this.createDynamic(ee, Me)) : void(0, cF.h)(this.engine, Be, fe, {
      invertY: Pe.invertY,
      premultiplyAlpha: Pe.premultiplied
    })
  }
}

function gg(ee) {
  return "cube" === ee.kind ? ee.rootUrl : "canvas" === ee.kind ? "canvas" : ee.url
}
const Ug = new Uint8Array(4);
var Kg = Pe(41350);

function kg(ee) {
  const Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  ee._colorAttachment.storeOp = ee._targetSignature._sampleCount > 1 ? Me : "store";
  const Pe = ee._renderPassDescriptor.depthStencilAttachment;
  Pe && (Pe.depthStoreOp = Me, Pe.stencilStoreOp && (Pe.stencilStoreOp = Me))
}
var ig = Pe(40253),
  dg = Pe(39769),
  mg = Pe(39811),
  Og = Pe(39835),
  Rg = Pe(42367);
const ug = new Float64Array([1, 1, 1]),
  Zg = new Float64Array([0, 1, 0]),
  Sg = new Float64Array(4),
  rg = new Float32Array(16),
  Ig = new Float64Array(3),
  Dg = new Float64Array(4);

function bg(ee, Me, Pe) {
  ee.fov = Me.fov, ee.near = Me.near, ee.far = Me.far, ee.renderWidth = Pe.renderWidth, ee.renderHeight = Pe.renderHeight, (0, Og.y)(Me.holderRotation, 0, Sg, 0), (0, Og.d)(ug, 0, Sg, 0, Me.holderPosition, 0, rg);
  const Be = Me.mee;
  Ig[0] = Be[0], Ig[1] = Be[1], Ig[2] = Be[2] + 1;
  const fe = ee.viewMatrix;
  (0, Og.n)(Be, Ig, Zg, fe), (0, Og.j)(fe, 0, fe), (0, Og.r)(fe, rg, 0, fe), (0, Og.j)(fe, 0, fe);
  const Ee = ee.worldMatrix;
  (0, Og.j)(fe, 0, Ee), ee.eye[0] = Ee[12], ee.eye[1] = Ee[13], ee.eye[2] = Ee[14], Dg[0] = ee.fov, Dg[1] = ee.renderWidth / ee.renderHeight, Dg[2] = ee.near, Dg[3] = ee.far, (0, Og.u)(Dg, ee.projectionMatrix), (0, Og.r)(fe, ee.projectionMatrix, 0, ee.viewProjectionMatrix), (0, Rg.h)(ee.viewProjectionMatrix, ee.frustum)
}

function vg(ee, Me) {
  let Pe = ee.frustumPlanes;
  Pe || (Pe = ee.frustumPlanes = Array.from({
    length: 6
  }, (() => new ig.d(0, 0, 0, 0))));
  for (let Be = 0; Be < 6; Be++) {
    const ee = Pe[Be].normal;
    ee._x = Me[4 * Be], ee._y = Me[4 * Be + 1], ee._z = Me[4 * Be + 2], ee._isDirty = !0, Pe[Be].d = Me[4 * Be + 3]
  }
}

function ng(ee, Me) {
  const Pe = Me.clearColor;
  ee.clearColour[0] = Pe.r, ee.clearColour[1] = Pe.g, ee.clearColour[2] = Pe.b, ee.clearColour[3] = Pe.a;
  const Be = Me.ambientColor;
  ee.ambientColour[0] = Be.r, ee.ambientColour[1] = Be.g, ee.ambientColour[2] = Be.b, ee.animationRatio = Me.animationRatio, ee.frameId = Me.frameId, ee.version++
}

function Ag(ee, Me) {
  (0, mg.F)(Me, ee.skyLightColour, 0, ee.ambientLightColour, 0), ee.mfe.set(Me.mfe)
}

function ag(ee) {
  const Me = ee.model.view;
  return Me.animTick = (0, dg.i)(), Me.timeMs = performance.now(), ng(Me, ee.PO), ee.Ik.rd && Ag(Me, ee), ee.model.update(Me.frameId), Me
}

function og(ee) {
  const Me = ee.PO,
    {
      view: Pe,
      iee: Be
    } = ee.model;
  return bg(Pe, Be, Me.xd()), Me.onBeforeRenderObservable.notifyObservers(Me), vg(Me, Pe.frustum), Me.onBeforeCameraRenderObservable.notifyObservers(Me.activeCamera), ag(ee)
}
var wg = Pe(39912),
  Jg = Pe(40300);

function Xg(ee) {
  var Me, Pe;
  const Be = (0, ve.pb)(ee);
  if (!Be || Be.diffuseTexture && (0, Jg.e)(ee)) return null;
  const fe = null === (Me = (0, ve.E)(Be, De.k.name)) || void 0 === Me ? void 0 : Me.state,
    Ee = null === (Pe = (0, ve.E)(Be, FF.c.name)) || void 0 === Pe ? void 0 : Pe.state,
    Ne = new Float32Array(16);
  return function(ee, Me, Pe, Be, fe) {
    var Ee, Ne;
    const Qe = Zf;
    fe.set(ee.diffuseColor, Qe.diffuse), fe[Qe.diffuse + 3] = ee.alpha, fe.set(ee.ambientColor, Qe.ambientAndCutoff), fe[Qe.ambientAndCutoff + 3] = ee.alphaCutOff, fe.set(ee.emissiveColor, Qe.emissiveAndLevel), fe[Qe.emissiveAndLevel + 3] = null !== (Ee = null === (Ne = ee.diffuseTexture) || void 0 === Ne ? void 0 : Ne.level) && void 0 !== Ee ? Ee : 1, fe[Qe.anim + 3] = Be ? 1 : 0, null !== Me && void 0 !== Me && Me.animDataPerTex ? (fe[Qe.anim + 1] = dg.e, fe[Qe.anim + 2] = Me.animDataPerTex.length / 3 - 1) : Pe && (fe[Qe.anim + 1] = Pe.numAnimStates, fe[Qe.anim + 2] = Pe.ticksPerAnimState)
  }(Be, fe, Ee, (0, Jg.h)(ee), Ne), {
    model: Be,
    atlas: fe,
    texture: fe ? "atlas" : Be.diffuseTexture ? "single" : "none",
    animated: fe ? !!fe.animDataPerTex : !!Ee,
    liquid: (0, Jg.g)(ee),
    customRenderMat: (0, Jg.e)(ee),
    uniformData: Ne
  }
}
var lg = Pe(4157);
class Gg {
  constructor(ee) {
    this.units = ee, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
  }
  get ready() {
    return this.bufferReady && (!this.twin || this.twinReady)
  }
  destroy() {
    var ee;
    this.buffer.destroy(), null === (ee = this.twin) || void 0 === ee || ee.destroy()
  }
}
class Vg {
  constructor(ee, Me) {
    this.arena = ee, this.OO = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.OO = new Mg(Me);
    const Pe = new Gg(Me);
    Pe.buffer = this.createBuffer(Pe, !1), this.backings.push(Pe), this.refresh()
  }
  get TK() {
    return this.OO.TK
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
    let ee = 0;
    for (const Me of this.backings) ee += Me.units * (this.arena.unitBytes + (Me.twin ? this.arena.twinUnitBytes : 0));
    return ee
  }
  holds(ee) {
    return ee.start + ee.length <= this.usable
  }
  lost(ee) {
    return this.dropped || ee.start + ee.length > this.TK
  }
  write(ee, Me) {
    const {
      device: Pe,
      unitBytes: Be
    } = this.arena;
    for (const fe of this.backings) {
      const Ee = (fe.units - ee.start) * Be;
      Ee > 0 && Pe.queue.writeBuffer(fe.buffer, ee.start * Be, Me, 0, Math.min(Me.byteLength, Ee))
    }
  }
  writeLight(ee, Me) {
    const {
      device: Pe,
      twinUnitBytes: Be,
      verticesPerUnit: fe
    } = this.arena, {
      light: Ee,
      count: Ne
    } = this.arena.twinLight(Me, Math.min(Me.length, ee.length * fe));
    for (const Qe of this.backings) {
      Qe.twin || (Qe.twin = this.createBuffer(Qe, !0));
      const Me = (Qe.units - ee.start) * fe;
      Me > 0 && Pe.queue.writeBuffer(Qe.twin, ee.start * Be, Ee, 0, Math.min(Ne, Me))
    }
  }
  grow(ee) {
    this.arena.assertNotDrawing();
    const {
      device: Me,
      unitBytes: Pe,
      label: Be
    } = this.arena, fe = this.backings[this.backings.length - 1], Ee = new Gg(ee), Ne = Me.createCommandEncoder({
      label: `${Be}-grow`
    });
    Ee.buffer = this.createBuffer(Ee, !1), Ne.copyBufferToBuffer(fe.buffer, 0, Ee.buffer, 0, fe.units * Pe), fe.twin && (Ee.twin = this.createBuffer(Ee, !0), Ne.copyBufferToBuffer(fe.twin, 0, Ee.twin, 0, fe.units * this.arena.twinUnitBytes)), Me.queue.submit([Ne.finish()]), this.backings.push(Ee), this.OO.grow(ee)
  }
  retire() {
    this.dropped = !0, this.refresh()
  }
  drop() {
    if (!this.dropped) {
      this.dropped = !0;
      for (const ee of this.backings) ee.destroy();
      this.refresh(), this.arena.remove(this)
    }
  }
  createBuffer(ee, Me) {
    const {
      device: Pe,
      unitBytes: Be,
      twinUnitBytes: fe,
      usage: Ee,
      label: Ne
    } = this.arena;
    Pe.pushErrorScope("out-of-memory");
    const Qe = Pe.createBuffer({
      label: Me ? `${Ne}-light` : Ne,
      size: ee.units * (Me ? fe : Be),
      usage: (Me ? this.arena.twinUsage : Ee) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, Pe.popErrorScope().then((Pe => {
      this.arena.awaitingVerdict--, this.settle(ee, Me, !Pe, !0)
    }), (Pe => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${Ne} buffer, taken as failed: ${String(Pe)}`), this.settle(ee, Me, !1, !1)
    })), Qe
  }
  settle(ee, Me, Pe, Be) {
    const fe = this.backings.indexOf(ee);
    if (!(this.dropped || fe < 0)) {
      if (!Pe) {
        if (Be && this.arena.ranOutOfMemory(ee.units, ee.units * (Me ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === fe) return void this.drop();
        for (const ee of this.backings.splice(fe)) ee.destroy();
        return this.OO.truncate(this.backings[fe - 1].units), this.growable = !1, void this.promote()
      }
      Me ? ee.twinReady = !0 : (ee.bufferReady = !0, this.arena.allocatedBuffer(ee.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: ee
    } = this;
    let Me = 0;
    for (; Me + 1 < ee.length && ee[Me].ready && ee[Me + 1].ready;) Me++;
    for (const Pe of ee.splice(0, Me)) Pe.destroy();
    this.refresh()
  }
  refresh() {
    const ee = this.backings[0];
    this.buffer = ee.buffer, this.twin = ee.twinReady ? ee.twin : null, this.usable = !this.dropped && ee.bufferReady ? ee.units : 0
  }
}
class yg {
  constructor(ee, Me, Pe, Be) {
    let {
      verticesPerUnit: fe = 1,
      twinUsage: Ee = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = ee, this.unitBytes = Me, this.usage = Pe, this.label = Be, this.pages = [], this.mK = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, JM.d)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), Me % 4 !== 0) throw new Error(`${Be}: ${Me}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = fe, this.twinUsage = Ee, this.twinValueBytes = fe > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * fe
  }
  twinLight(ee, Me) {
    if (4 === this.twinValueBytes) return this.widened.length < Me && (this.widened = new Float32Array(Math.max(Me, 2 * this.widened.length))), this.widened.set(ee.subarray(0, Me)), {
      light: this.widened,
      count: Me
    };
    const Pe = Me % this.verticesPerUnit;
    if (0 === Pe) return {
      light: ee,
      count: Me
    };
    const Be = Me - Pe + this.verticesPerUnit;
    return this.padded.length < Be && (this.padded = new Uint16Array(Math.max(Be, 2 * this.padded.length))), this.padded.set(ee.subarray(0, Me)), this.padded.fill(0, Me, Be), {
      light: this.padded,
      count: Be
    }
  }
  allocate(ee) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), ee > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const fe of this.pages) {
      const Me = fe.OO.allocate(ee);
      if (Me >= 0) return {
        page: fe,
        start: Me,
        length: ee
      }
    }
    const Me = this.pages[this.pages.length - 1];
    if (null !== Me && void 0 !== Me && Me.canGrow) {
      const Pe = Math.min(this.ceiling, Math.max(2 * Me.TK, Me.TK + ee));
      if (Pe - Me.TK >= ee) return Me.grow(Pe), {
        page: Me,
        start: Me.OO.allocate(ee),
        length: ee
      }
    }
    Me && Me !== this.pages[0] && 0 === Me.OO.used && Me.drop();
    const Pe = Math.floor(1048576 / this.unitBytes),
      Be = new Vg(this, Math.max(ee, Math.min(this.ceiling, Pe)));
    return this.pages.push(Be), {
      page: Be,
      start: Be.OO.allocate(ee),
      length: ee
    }
  }
  free(ee) {
    this.assertNotDrawing();
    const {
      page: Me
    } = ee;
    Me.OO.free(ee.start, ee.length), 0 === Me.OO.used && Me !== this.pages[0] && Me !== this.pages[this.pages.length - 1] && Me.drop()
  }
  retire() {
    for (const ee of this.pages) ee.retire()
  }
  remove(ee) {
    const Me = this.pages.indexOf(ee);
    Me >= 0 && this.pages.splice(Me, 1)
  }
  ranOutOfMemory(ee, Me) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${Me}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, ee), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, ee) / 2));
    const Pe = performance.now();
    Pe >= this.shortageUntil && (this.forgetFailedAt = Pe + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = Pe + 1e3)
  }
  allocatedBuffer(ee) {
    ee >= this.failed && (this.failed = 1 / 0);
    const Me = Math.min(2 * ee, Math.floor((ee + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, Me))
  }
  stats() {
    let ee = 0,
      Me = 0,
      Pe = 0,
      Be = 0;
    for (const fe of this.pages) ee += fe.TK, Me += fe.OO.used, Pe += fe.hasTwin ? fe.TK * this.twinUnitBytes : 0, Be += fe.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: ee * this.unitBytes,
      usedBytes: Me * this.unitBytes,
      twinBytes: Pe,
      allocatedBytes: Be
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: ee,
      maxStorageBufferBindingSize: Me
    } = this.device.limits;
    let Pe = Math.floor(Math.min(67108864, ee) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (Pe = Math.min(Pe, Math.floor(Me / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (Pe = Math.min(Pe, Math.floor(Me / this.twinUnitBytes))), Pe
  }
}
const Lg = 16383;

function Cg(ee, Me, Pe, Be, fe) {
  let Ee = 0;
  for (let Ne = Pe; Ne < Be; Ne += Lg) ee.drawIndexed(6 * Math.min(Lg, Be - Ne), 1, 0, Me + 4 * Ne, fe), Ee++;
  return Ee
}
class Wg {
  constructor(ee, Me) {
    this.recordsGroup = Me, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const Pe = nP.d.strideWithoutAtlas;
    this.vertexArena = new yg(ee, Pe, GPUBufferUsage.VERTEX, `terrain-vertices-${Pe}`), this.quadArena = new yg(ee, wg.c, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const Be = (0, AP.c)(new Uint16Array(98298), Lg);
    this.quadPattern = ee.createBuffer({
      label: "terrain-quad-pattern",
      size: Be.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), ee.queue.writeBuffer(this.quadPattern, 0, Be)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  set(ee, Me) {
    const Pe = Me.packedVertices,
      Be = Pe ? this.quadArena.allocate(ee.faceCount) : this.vertexArena.allocate(ee.vertexCount);
    if (!Be) return !1;
    ee.vertices = Be;
    const fe = Pe ? new Uint8Array(Pe.buffer, Pe.byteOffset, Pe.byteLength) : new Uint8Array(Me.vertices);
    return Be.page.write(Be, fe), !0
  }
  setLight(ee, Me) {
    const {
      vertices: Pe
    } = ee;
    Pe && 0 !== Me.length && Pe.page.live && (Me.length < ee.vertexCount ? Pe.page.arena.warnOnce("shortLight", `a part's ${Me.length} light values are fewer than its ${ee.vertexCount} vertices, so its light is left as it was`) : (Pe.page.writeLight(Pe, Me), ee.lit = !0))
  }
  lightFullSky(ee, Me) {
    this.fullSky.length < Me && (this.fullSky = new Uint16Array(Math.max(Me, 4096)).fill(lg.g));
    for (const Pe of ee) {
      const ee = Pe.vertices;
      ee.page.live && (ee.page.writeLight(ee, this.fullSky), Pe.lit = !0)
    }
  }
  backed(ee) {
    const {
      vertices: Me
    } = ee;
    return !!Me && Me.page.holds(Me)
  }
  lost(ee) {
    const {
      vertices: Me
    } = ee;
    return !!Me && Me.page.lost(Me)
  }
  release(ee) {
    ee.vertices && ee.vertices.page.arena.free(ee.vertices), ee.vertices = null, ee.lit = !1
  }
  setDrawing(ee) {
    this.forgetBound()
  }
  draw(ee, Me, Pe) {
    let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Me.faceCount;
    const Ee = Me.vertices,
      Ne = Ee.page,
      Qe = Pe ? Ne.twin : null;
    if (!Ne.holds(Ee) || Pe && !Qe) return 0;
    const {
      verticesPerUnit: Fe
    } = Ne.arena;
    let ge = Ee.start * Fe;
    this.boundPattern || (ee.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const Ue = Be + fe;
    if (Fe > 1) return Ne.buffer === this.boundRecords && Qe === this.boundRecordsLight || (ee.setBindGroup(1, this.recordsGroup(Ne.buffer, Qe)), this.boundRecords = Ne.buffer, this.boundRecordsLight = Qe), Cg(ee, ge, Be, Ue, Me.slot);
    Ne.buffer !== this.boundVertices && (ee.setVertexBuffer(0, Ne.buffer), this.boundVertices = Ne.buffer), Qe && Qe !== this.boundLight && (ee.setVertexBuffer(1, Qe), this.boundLight = Qe);
    const Ke = Me.faceCount;
    return Ue <= Ke ? Cg(ee, ge, Be, Ue, Me.slot) : Cg(ee, ge, Be, Ke, Me.slot) + Cg(ee, ge, Math.max(Be, Ke) - Ke, Ue - Ke, Me.slot)
  }
  get buffersAwaitingVerdict() {
    let ee = 0;
    for (const Me of this.arenas()) ee += Me.awaitingVerdict;
    return ee
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class Yg {
  constructor(ee, Me, Pe, Be) {
    this.device = ee, this.splitBefore = Me, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = ee.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const fe = ee.createShaderModule({
      label: "scene-depth-copy",
      code: (Ee = Pe._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${Ee?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var Ee;
    ee.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: fe,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: fe,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((ee => {
      this.pipeline = ee, this.building = !1
    }), (ee => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", ee)
    })), Pe._executeWithTransmission = () => this.execute(Pe, Be)
  }
  get compiling() {
    return this.building
  }
  setWanted(ee) {
    this.wanted = ee
  }
  setPlanes(ee, Me) {
    ee === this.near && Me === this.far || (this.near = ee, this.far = Me, this.unproject[0] = ee / (Me - ee), this.unproject[1] = Me * ee / (Me - ee), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var ee, Me;
    return null !== (ee = null === (Me = this.copy) || void 0 === Me ? void 0 : Me.view) && void 0 !== ee ? ee : null
  }
  execute(ee, Me) {
    var Pe;
    null === (Pe = this.retired) || void 0 === Pe || Pe.destroy(), this.retired = null;
    const Be = IM(Me),
      fe = ee._transparentBindings,
      Ee = this.wanted && this.pipeline ? this.splitIndex(fe) : -1,
      Ne = ee._colorAttachment,
      Qe = Ne.resolveTarget;
    Ee >= 0 && (Ne.resolveTarget = void 0, kg(ee, !0));
    let Fe = Be.beginRenderPass(ee._renderPassDescriptor);
    Fe.setBindGroup(0, ee._sceneBG);
    let ge = this.drawList(Fe, Me, ee._opaqueBindings, 0, ee._opaqueBindings.length);
    if (ge += this.drawList(Fe, Me, ee._directBindings, 0, ee._directBindings.length), ge += this.drawList(Fe, Me, fe, 0, Ee >= 0 ? Ee : fe.length), Fe.end(), Ee < 0) return ge;
    kg(ee);
    const Ue = ee._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: Ke,
        stencilLoadOp: ke
      } = Ue,
      ie = Ne.loadOp;
    Ne.resolveTarget = Qe;
    try {
      this.copyDepth(Be, ee), Ne.loadOp = "load", Ue.depthLoadOp = "load", ke && (Ue.stencilLoadOp = "load"), Fe = Be.beginRenderPass(ee._renderPassDescriptor), Fe.setBindGroup(0, ee._sceneBG), ge += this.drawList(Fe, Me, fe, Ee, fe.length), Fe.end()
    } finally {
      Ne.loadOp = ie, Ue.depthLoadOp = Ke, Ue.stencilLoadOp = ke
    }
    return ge
  }
  splitIndex(ee) {
    for (let Me = 0; Me < ee.length; Me++)
      if (ee[Me].renderable === this.splitBefore) return Me;
    return -1
  }
  drawList(ee, Me, Pe, Be, fe) {
    let Ee = null,
      Ne = 0;
    for (let Qe = Be; Qe < fe; Qe++) {
      const Be = Pe[Qe],
        fe = Be.renderable.mesh;
      fe && !1 === fe.visible || (Be.pipeline !== Ee && (ee.setPipeline(Be.pipeline), Ee = Be.pipeline), Ne += Be.draw(ee, Me))
    }
    return Ne
  }
  copyDepth(ee, Me) {
    var Pe, Be;
    const fe = (null !== (Pe = Me._config.depth) && void 0 !== Pe ? Pe : Me._config.rt)._depthTexture,
      Ee = (null === (Be = this.copy) || void 0 === Be ? void 0 : Be.source) === fe ? this.copy : this.remakeCopy(fe),
      Ne = ee.beginRenderPass(Ee.pass);
    Ne.setPipeline(this.pipeline), Ne.setBindGroup(0, Ee.bindGroup), Ne.draw(3), Ne.end()
  }
  remakeCopy(ee) {
    var Me, Pe;
    this.retired = null !== (Me = null === (Pe = this.copy) || void 0 === Pe ? void 0 : Pe.texture) && void 0 !== Me ? Me : null;
    const Be = this.device.createTexture({
        label: "scene-depth",
        size: [ee.width, ee.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      fe = Be.createView(),
      Ee = this.device.createBindGroup({
        label: "scene-depth-copy",
        layout: this.pipeline.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: ee.createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.unprojectBuffer
          }
        }]
      }),
      Ne = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: fe,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: ee,
      texture: Be,
      view: fe,
      bindGroup: Ee,
      pass: Ne
    }, this.copy
  }
}
const Tg = "rgba8unorm";

function xg(ee) {
  return ee ? 15 : 1
}
class Hg {
  constructor(ee, Me, Pe, Be) {
    this.device = ee, this.terrain = Be, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = Me._targetSignature._sampleCount > 1, this.cameraBuffer = ee.createBuffer({
      label: "sun-shadow-mask-camera",
      size: 64,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.layout = ee.createBindGroupLayout({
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
    const fe = ee.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = ee.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: fe,
      entries: []
    });
    const Ee = ee.createShaderModule({
      label: "sun-shadow-mask",
      code: (Ne = this.edge, `${(0,lM.F)()}${WB({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${Ne?nB:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${xg(Ne)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${Ne?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var Ne;
    ee.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: ee.createPipelineLayout({
        bindGroupLayouts: [this.layout, fe, fe, aQ(ee, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: Ee,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: Ee,
        entryPoint: "maskFragment",
        targets: [{
          format: this.maskFormat
        }]
      }
    }).then((ee => {
      this.pipeline = ee, this.building = !1
    }), (ee => {
      this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", ee)
    }));
    const Qe = Me._executeWithTransmission;
    Me._executeWithTransmission = ee => this.execute(Me, Pe, (() => Qe ? Qe(ee) : function(ee, Me) {
      const Pe = IM(Me).beginRenderPass(ee._renderPassDescriptor);
      Pe.setBindGroup(0, ee._sceneBG);
      let Be = qg(Pe, Me, ee._opaqueBindings);
      return Be += qg(Pe, Me, ee._directBindings), Be += qg(Pe, Me, ee._transparentBindings), Pe.end(), Be
    }(Me, Pe)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var ee, Me;
    return null !== (ee = null === (Me = this.targets) || void 0 === Me ? void 0 : Me.maskView) && void 0 !== ee ? ee : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(ee) {
    ! function(ee, Me) {
      const Pe = ee.worldMatrix,
        Be = ee.projectionMatrix,
        fe = 1 / Be[0],
        Ee = 1 / Be[5],
        Ne = ee.far * ee.near / (ee.far - ee.near);
      Me[0] = ee.eye[0], Me[1] = ee.eye[1], Me[2] = ee.eye[2], Me[3] = 2 ** -23 / Ne, Me[4] = Pe[0] * fe, Me[5] = Pe[1] * fe, Me[6] = Pe[2] * fe, Me[7] = Ne, Me[8] = Pe[4] * Ee, Me[9] = Pe[5] * Ee, Me[10] = Pe[6] * Ee, Me[11] = ee.near / (ee.far - ee.near), Me[12] = Pe[8], Me[13] = Pe[9], Me[14] = Pe[10], Me[15] = 0
    }(ee, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(ee, Me, Pe) {
    if (this.retire(), !this.terrain.readsMask) return Pe();
    const Be = this.targetsFor(ee),
      fe = IM(Me),
      Ee = ee._renderPassDescriptor.depthStencilAttachment;
    this.edge || (Be.prepass.depthStencilAttachment.view = Ee.view);
    const Ne = this.terrain.drawPrepass(fe, Be.prepass, ee._sceneBG);
    if (0 === Ne) return Pe();
    if (this.trace(fe, Be), this.edge) return Ne + 1 + Pe();
    const {
      depthLoadOp: Qe,
      stencilLoadOp: Fe
    } = Ee;
    Ee.depthLoadOp = "load", Fe && (Ee.stencilLoadOp = "load");
    try {
      return Ne + 1 + Pe()
    } finally {
      Ee.depthLoadOp = Qe, Ee.stencilLoadOp = Fe
    }
  }
  trace(ee, Me) {
    const Pe = this.terrain.sunShadowGroup(),
      Be = ee.beginRenderPass(Me.trace);
    this.pipeline && Pe && (Be.setPipeline(this.pipeline), Be.setBindGroup(0, Me.bindGroup), Be.setBindGroup(1, this.empty), Be.setBindGroup(2, this.empty), Be.setBindGroup(3, Pe), Be.draw(3)), Be.end()
  }
  retire() {
    const ee = this.retired;
    var Me;
    ee && (ee.mask.destroy(), ee.normals.destroy(), null === (Me = ee.depth) || void 0 === Me || Me.destroy(), this.retired = null)
  }
  targetsFor(ee) {
    var Me, Pe;
    const Be = (null !== (Me = ee._config.depth) && void 0 !== Me ? Me : ee._config.rt)._depthTexture;
    return (null === (Pe = this.targets) || void 0 === Pe ? void 0 : Pe.source) === Be ? this.targets : this.remake(ee, Be)
  }
  remake(ee, Me) {
    var Pe;
    this.retired = this.targets;
    const Be = [Me.width, Me.height],
      fe = this.device.createTexture({
        label: "sun-shadow-mask",
        size: Be,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Ee = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: Be,
        format: Tg,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Ne = null !== (Pe = ee._targetSignature._depthStencilFormat) && void 0 !== Pe ? Pe : Me.format,
      Qe = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: Be,
        format: Ne,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      Fe = ee._renderPassDescriptor.depthStencilAttachment,
      ge = Ne.includes("stencil"),
      Ue = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: Ee.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: Qe ? Qe.createView() : Fe.view,
          depthClearValue: Fe.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...ge ? {
            stencilClearValue: Fe.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      Ke = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== Qe && void 0 !== Qe ? Qe : Me).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: Ee.createView()
        }]
      }),
      ke = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: fe.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [xg(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: Me,
      mask: fe,
      maskView: fe.createView(),
      normals: Ee,
      depth: Qe,
      bindGroup: Ke,
      prepass: Ue,
      trace: ke
    }, this.targets
  }
}

function qg(ee, Me, Pe) {
  let Be = null,
    fe = 0;
  for (const Ee of Pe) {
    const Pe = Ee.renderable.mesh;
    Pe && !1 === Pe.visible || (Ee.pipeline !== Be && (ee.setPipeline(Ee.pipeline), Be = Ee.pipeline), fe += Ee.draw(ee, Me))
  }
  return fe
}
const zg = 6e4,
  pg = {
    status: "ok"
  },
  cg = {
    status: "skipped"
  };
async function jg(ee, Me) {
  const {
    isCancelled: Pe
  } = ee;
  if (Pe()) return {
    status: "Le"
  };
  const {
    target: Be
  } = Me;
  if (!Be) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const fe = [],
    Ee = Promise.all(Array.from(new Set(ee.materials), (async Pe => {
      fe.push(await async function(ee, Me, Pe, Be) {
        const fe = {
          lighting: ee.lighting,
          dirLightCount: Math.min(ee.dirLightCount, 4),
          rd: ee.runtime
        };
        try {
          const Ee = Me.material(Be);
          return Ee && Of(Me.programKey(Ee, !1, fe)) ? (await Ee.ready, ee.isCancelled() ? pg : Ee.bindGroupLayout ? await async function(ee, Me, Pe, Be) {
            const {
              device: fe
            } = ee;
            let Ee, Ne;
            fe.pushErrorScope("validation");
            try {
              Ee = ee.pipelineBuild(Me, Pe, Be)
            } finally {
              Ne = fe.popErrorScope().catch((() => null))
            }
            const [Qe, Fe] = await Promise.all([Ne, Ee.built.then((() => null), (ee => null !== ee && void 0 !== ee ? ee : new Error("pipeline failed")))]);
            if (!Qe && !Fe) return pg;
            const ge = await sg(Ee.module),
              Ue = ge.length > 0 ? ge.map((ee => `${Ee.name} ${ee.lineNum}:${ee.linePos}: ${ee.message}`)).join("\n") : `${Ee.name}: ${hg(null!==Fe&&void 0!==Fe?Fe:Qe)}`;
            return {
              status: "failed",
              material: Me.model.name,
              message: Ue
            }
          }(Me, Ee, Me.programKey(Ee, "none" !== Ee.texture, fe), Pe): (console.warn(`Shader pack: skipped the compile check for "${Be.name}", whose textures failed to load`), cg)) : pg
        } catch (Ee) {
          return {
            status: "failed",
            material: Be.name,
            message: hg(Ee)
          }
        }
      }(ee, Me, Be, Pe))
    }))),
    Ne = function(ee, Me) {
      let Pe, Be, fe = !1;
      const Ee = new Promise((Ee => {
        var Ne;
        Pe = setTimeout((() => {
          Ee("timeout")
        }), null !== (Ne = Me.timeoutMs) && void 0 !== Ne ? Ne : zg), Be = setInterval((() => {
          Me.isCancelled() && Ee("Le")
        }), 50), ee.lost.then((() => {
          fe = !0, Ee("lost")
        }))
      }));
      return {
        signal: Ee,
        lost: () => fe,
        dispose: () => {
          clearTimeout(Pe), clearInterval(Be)
        }
      }
    }(Me.device, ee);
  let Qe;
  try {
    Qe = await Promise.race([Ee.then((() => "done")), Ne.signal])
  } finally {
    Ne.dispose()
  }
  if ("Le" === Qe || Pe()) return {
    status: "Le"
  };
  const Fe = fe.find((ee => "failed" === ee.status));
  return Fe && "lost" !== Qe && !Ne.lost() && await new Promise((ee => {
    setTimeout(ee, 0)
  })), "lost" === Qe || Ne.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : Fe ? {
    status: "failed",
    failure: {
      material: Fe.material,
      message: Fe.message
    }
  } : "timeout" === Qe ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(ge=ee.timeoutMs)&&void 0!==ge?ge:zg)/1e3} s`), {
    status: "skipped"
  }) : fe.some((ee => "skipped" === ee.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var ge
}
async function sg(ee) {
  if (!ee) return [];
  try {
    return (await ee.getCompilationInfo()).messages.filter((ee => "error" === ee.type))
  } catch {
    return []
  }
}

function hg(ee) {
  var Me;
  return null !== (Me = null === ee || void 0 === ee ? void 0 : ee.message) && void 0 !== Me ? Me : String(ee)
}

function tg(ee, Me, Pe, Be, fe) {
  Of(Me) ? sg(Be).then((Me => {
    const [Be] = Me;
    UM(ee, "terrain", Pe, fe, Be ? `${Be.lineNum}:${Be.linePos} error: ${Be.message}` : null)
  })) : UM(ee, "terrain", Pe, fe)
}
var eU = Pe(39919),
  MU = Pe(39929),
  PU = Pe(39940),
  BU = Pe(4146);

function fU(ee, Me, Pe, Be, fe) {
  const Ee = Math.hypot(Pe[0], Pe[1], Pe[2]);
  if (!(Ee > 0)) return;
  const Ne = [Pe[0] / Ee, Pe[1] / Ee, Pe[2] / Ee],
    Qe = [Math.floor(Me[0]), Math.floor(Me[1]), Math.floor(Me[2])],
    Fe = [0, 0, 0],
    ge = [1 / 0, 1 / 0, 1 / 0],
    Ue = [1 / 0, 1 / 0, 1 / 0];
  for (let ie = 0; ie < 3; ie++) Ne[ie] > 0 ? (Fe[ie] = 1, ge[ie] = (Qe[ie] + 1 - Me[ie]) / Ne[ie], Ue[ie] = 1 / Ne[ie]) : Ne[ie] < 0 && (Fe[ie] = -1, ge[ie] = (Qe[ie] - Me[ie]) / Ne[ie], Ue[ie] = -1 / Ne[ie]);
  const {
    UK: Ke
  } = ee;
  let ke = ee.R_(Qe[0], Qe[1], Qe[2]);
  for (;;) {
    const Me = ge[0] < ge[1] ? ge[0] < ge[2] ? 0 : 2 : ge[1] < ge[2] ? 1 : 2;
    if (ge[Me] > Be) return;
    const Pe = Fe[Me] > 0 ? Qe[Me] + 1 : Qe[Me];
    Qe[Me] += Fe[Me], ge[Me] += Ue[Me];
    const Ee = ee.R_(Qe[0], Qe[1], Qe[2]),
      Ne = Ee !== ke && !(ee.opaque[ke] && ee.opaque[Ee]);
    if (Ne) {
      const Be = [Qe[0], Qe[1], Qe[2]];
      Be[Me] = Pe;
      const Ee = Math.floor(Be[0] / Ke),
        Ne = Math.floor(Be[1] / Ke),
        Fe = Math.floor(Be[2] / Ke);
      !ee.isDrawn(Ee, Ne, Fe) && ee.hasParts(Ee, Ne, Fe) && fe.add(`${Ee},${Ne},${Fe}`)
    }
    if (Ne && ee.occluders[Ee]) return;
    ke = Ee
  }
}

function EU(ee, Me) {
  return ee.group - Me.group || ee.nearest - Me.nearest
}
class NU {
  constructor(ee, Me) {
    this.device = ee, this.nS = Me, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
  }
  createBuffer() {
    return this.device.createBuffer({
      label: "terrain-chunk-slots",
      size: this.data.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  allocate() {
    var ee;
    const Me = null !== (ee = this.free.pop()) && void 0 !== ee ? ee : this.next++;
    if (8 * Me >= this.data.length) {
      const ee = new Float32Array(2 * this.data.length);
      ee.set(this.data), this.data = ee, this.words = new Uint32Array(ee.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.nS()
    }
    return Me
  }
  release(ee) {
    this.free.push(ee)
  }
  set(ee, Me, Pe, Be, fe) {
    const Ee = 8 * ee + nf;
    this.data[Ee] = Me, this.data[Ee + 1] = Pe, this.data[Ee + 2] = Be, this.setVisibility(ee, fe)
  }
  setVisibility(ee, Me) {
    this.data[8 * ee + Af] = Me, this.markDirty(ee, ee)
  }
  setFaces(ee, Me, Pe) {
    const Be = 8 * ee;
    this.words[Be + af] = Me, this.words[Be + of] = Pe, this.markDirty(ee, ee)
  }
  markDirty(ee, Me) {
    this.dirtyMin = Math.min(this.dirtyMin, ee), this.dirtyMax = Math.max(this.dirtyMax, Me)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const QU = vf,
  FU = !0;
const gU = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: QU.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  UU = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class KU {
  constructor(ee) {
    this.device = ee, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(uf), this.dirLightUniforms = this.frameUniforms.subarray(Rf.dirLights, Rf.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, JM.d)(), this.faceGroups = !0, this.visibilityGraph = FU, this.visCull = FU, this.visCheck = !1, this.visCullMinDistance = PU.d, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new mU, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.rd = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new Wg(ee, ((ee, Me) => this.recordsGroup(ee, Me))), this.slots = new NU(ee, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = DM(ee), this.frameLayout = ee.createBindGroupLayout({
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
    }), this.frameBuffer = ee.createBuffer({
      label: "terrain-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = ee.createSampler({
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
      bind: (ee, Me) => this.createBinding(this.opaqueRenderable, Me, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (ee, Me) => this.createBinding(this.transparentRenderable, Me, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(ee, Me) {
    this.sceneDepth = new Yg(this.device, this.transparentRenderable, ee, Me)
  }
  createFrameBindGroup() {
    let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
          buffer: null !== ee && void 0 !== ee ? ee : this.slots.buffer
        }
      }, {
        binding: 3,
        resource: {
          buffer: null !== Me && void 0 !== Me ? Me : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(ee, Me) {
    const Pe = null !== Me && void 0 !== Me ? Me : ee;
    let Be = this.recordsGroups.get(Pe);
    return Be || (Be = this.createFrameBindGroup(ee, Me), this.recordsGroups.set(Pe, Be)), Be
  }
  setChunkMesh(ee, Me, Pe) {
    var Be;
    let fe = this.chunks.get(ee);
    fe ? this.geometry.release(fe) : (fe = {
      mesh: ee,
      slot: this.slots.allocate(),
      origin: [Pe[0], Pe[1], Pe[2]],
      material: null,
      vertices: null,
      lit: !1,
      faceCount: 0,
      vertexCount: 0,
      packed: !1,
      lostRemeshes: 0,
      lostRetryAt: 0,
      visibility: ee.visibility,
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
    }, this.chunks.set(ee, fe), this.writeSlot(fe)), fe.material = ee.material ? this.materialFor(ee.material) : null, fe.packed = !!Me.packedVertices, fe.vertexCount = (0, wg.d)(Me), fe.faceCount = fe.vertexCount / 4;
    const Ee = null !== (Be = Me.faceGroups) && void 0 !== Be ? Be : null;
    if (fe.faceGroups = Ee, Ee) {
      const ee = eU.m;
      fe.planePX = Ee[ee], fe.planeNX = Ee[ee + 1], fe.planePY = Ee[ee + 2], fe.planeNY = Ee[ee + 3], fe.planePZ = Ee[ee + 4], fe.planeNZ = Ee[ee + 5]
    }
    this.drawWhole(fe), 0 !== fe.faceCount && (this.geometry.set(fe, Me) ? (fe.packed && this.slots.setFaces(fe.slot, fe.vertices.start + fe.faceCount, fe.faceCount), Me.bd && this.setChunkMeshLight(ee, Me.bd)) : this.warnOnce("tooBig", `Lite terrain: a chunk of ${fe.vertexCount} vertices is more than a buffer may hold, and is left out.`))
  }
  setChunkMeshLight(ee, Me) {
    const Pe = this.chunks.get(ee);
    Pe && this.geometry.setLight(Pe, Me)
  }
  drawStats() {
    let ee = this.transparent.length;
    for (const Me of this.opaqueBatches) ee += Me.meshes.length;
    return {
      drawn: ee,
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
  removeChunkMesh(ee) {
    const Me = this.chunks.get(ee);
    Me && (this.geometry.release(Me), this.slots.release(Me.slot), this.chunks.delete(ee))
  }
  remeshLost(ee, Me) {
    this.geometry.release(Me), Me.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** Me.lostRemeshes++);
    const Pe = ee.nK,
      [Be, fe, Ee] = Pe.iEe(Me.origin[0], Me.origin[1], Me.origin[2]),
      Ne = Pe.Jm.Xm(Be, fe, Ee);
    Ne && (Ne.om = !0, Ne.Gm = !0, Pe.wm(Ne, !1))
  }
  chooseFaceRanges(ee, Me, Pe) {
    const Be = this.faceRanges;
    ee.faceMask = Pe, ee.rangeCount = (0, MU.l)(Me, Pe, Be), ee.first0 = Be[0], ee.count0 = Be[1], ee.first1 = Be[2], ee.count1 = Be[3]
  }
  drawWhole(ee) {
    ee.faceMask = -1, ee.faceEpoch = -1, ee.rangeCount = 1, ee.first0 = 0, ee.count0 = ee.faceCount
  }
  writeSlot(ee) {
    const [Me, Pe, Be] = this.originOffset;
    this.slots.set(ee.slot, ee.origin[0] - Me, ee.origin[1] - Pe, ee.origin[2] - Be, ee.visibility)
  }
  materialFor(ee) {
    const Me = this.materials.get(ee);
    if (Me) return Me;
    const Pe = Xg(ee);
    if (!Pe) return this.warnOnce(`material:${ee.name}`, `Lite terrain cannot draw material "${ee.name}"; its chunks are skipped.`), null;
    const {
      model: Be,
      atlas: fe,
      texture: Ee,
      animated: Ne,
      uniformData: Qe
    } = Pe, Fe = {
      id: this.materials.size,
      model: Be,
      texture: Ee,
      animated: Ne,
      uniformData: Qe,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${ee.name}`,
        size: Qe.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: Pe.liquid,
      customRenderMat: Pe.customRenderMat,
      atlasCount: 0,
      Tee: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(ee, Fe), this.device.queue.writeBuffer(Fe.uniformBuffer, 0, Qe), Fe.ready = this.createMaterialBindGroup(Fe, fe).catch((Me => {
      console.error(`Lite terrain failed to load the textures of material "${ee.name}"`, Me)
    })), Fe
  }
  materialLayout(ee) {
    const Me = function(ee) {
        const Me = ["uniforms"];
        if ("atlas" === ee.texture) {
          ee.animated && Me.push("animData"), Me.push("sampler");
          for (let Pe = 0; Pe < ee.atlasCount; Pe++) Me.push("textureArray")
        } else "single" === ee.texture && Me.push("sampler", "texture");
        return Me
      }(ee),
      Pe = Me.join(",");
    let Be = this.materialLayouts.get(Pe);
    if (!Be) {
      const ee = GPUShaderStage.FRAGMENT;
      Be = this.device.createBindGroupLayout({
        label: `terrain-material-${Pe}`,
        entries: Me.map(((Me, Pe) => {
          switch (Me) {
            case "uniforms":
              return {
                binding: Pe, visibility: GPUShaderStage.VERTEX | ee, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: Pe, visibility: GPUShaderStage.VERTEX | ee, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: Pe, visibility: ee, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: Pe, visibility: ee, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: Pe, visibility: ee, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(Pe, Be)
    }
    return Be
  }
  async createMaterialBindGroup(ee, Me) {
    const Pe = [{
      buffer: ee.uniformBuffer
    }];
    if (Me) {
      const Be = await MM(this.device, Me.sources);
      ee.atlasCount = Be.length, ee.Tee = Be[0].layerWidth, ee.atlasLayers = Be[0].layers, Me.animDataPerTex && Pe.push({
        buffer: pe(this.device, Float32Array.from(Me.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), Pe.push(this.sampler);
      for (const ee of Be) Pe.push(ee.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === ee.texture) {
      const {
        url: Me
      } = ee.model.diffuseTexture.source, {
        pixels: Be,
        width: fe,
        height: Ee
      } = await eM(Me);
      Pe.push(this.sampler), Pe.push(je(this.device, Be, fe, Ee, 1, `terrain-${Me}`).createView({
        dimension: "2d"
      }))
    }
    const Be = this.materialLayout(this.programKey(ee, !1));
    ee.bindGroupLayout = Be, ee.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${ee.model.name}`,
      layout: Be,
      entries: Pe.map(((ee, Me) => ({
        binding: Me,
        resource: ee
      })))
    })
  }
  programKey(ee, Me) {
    let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const Be = Pe ? Pe.lighting : this.lighting,
      fe = Pe ? Pe.rd : this.rd,
      Ee = {
        texture: ee.texture,
        atlasCount: ee.atlasCount,
        Tee: ee.Tee,
        atlasLayers: ee.atlasLayers,
        animated: ee.animated,
        alphaTest: ee.model.transparencyMode === ve.u.alphaTest,
        lighting: Be,
        dirLightCount: Pe ? Pe.dirLightCount : this.dirLightCount,
        packed: Me
      };
    if (!fe) return Ee;
    const Ne = this.shaderPackFields(ee, fe),
      Qe = "atlas" === ee.texture && ee.model.transparencyMode === ve.u.opaque && gf(Ne.packVariant);
    return {
      ...Ee,
      ...Ne,
      alphaTest: Ee.alphaTest || Qe
    }
  }
  shaderPackFields(ee, Me) {
    const Pe = this.packVariant(ee, Me);
    return void 0 === Pe ? Qf : {
      packVariant: Pe,
      liquid: ee.liquid
    }
  }
  packVariant(ee, Me) {
    return ee.customRenderMat ? void 0 : function(ee, Me) {
      const Pe = ee ? ee.defineFor(Me ? "liquid" : "terrain") : 0;
      return 0 === Pe ? void 0 : Pe
    }(Me, ee.liquid)
  }
  isBlended(ee) {
    return ee.model.transparencyMode === ve.u.alphaBlend
  }
  shaderModule(ee, Me) {
    let Pe = this.modules.get(ee);
    return Pe || (Pe = this.device.createShaderModule({
      label: Me,
      code: ee
    }), this.modules.set(ee, Pe)), Pe
  }
  pipelineFor(ee, Me, Pe) {
    let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!ee.bindGroupLayout) return null;
    if (!Be) return this.pipelineOf(ee, Me, Pe);
    const fe = this.pipelineIdNow(ee, Me, !0, Pe),
      Ee = this.pipelines.get(fe);
    if (Ee) return Ee;
    const Ne = this.pipelineOf(ee, Me, Pe);
    return Ne && void 0 === Ee && this.startPipeline(fe, ee, {
      ...this.programKey(ee, Me),
      resting: Be
    }, Pe), Ne
  }
  pipelineOf(ee, Me, Pe) {
    const Be = this.pipelineIdNow(ee, Me, !1, Pe),
      fe = this.pipelines.get(Be);
    return void 0 !== fe ? fe : (this.startPipeline(Be, ee, this.programKey(ee, Me), Pe), null)
  }
  pipelineIdNow(ee, Me, Pe, Be) {
    const {
      lighting: fe,
      dirLightCount: Ee
    } = this, {
      transparencyMode: Ne,
      backFaceCulling: Qe
    } = ee.model, Fe = this.packVariant(ee, this.rd), ge = (Me ? 2 : 0) + (Pe ? 1 : 0), Ue = ee.pipelineIds[ge];
    if (null !== Ue && Ue.lighting === fe && Ue.dirLightCount === Ee && Ue.packVariant === Fe && Ue.transparencyMode === Ne && Ue.cull === Qe && Ue.atlasCount === ee.atlasCount && Ue.Tee === ee.Tee && Ue.atlasLayers === ee.atlasLayers && Ue.colorFormat === Be._colorFormat && Ue.depthStencilFormat === Be._depthStencilFormat && Ue.sampleCount === Be._sampleCount) return Ue.id;
    const Ke = this.programKey(ee, Me),
      ke = this.pipelineId(ee, Pe ? {
        ...Ke,
        resting: Pe
      } : Ke, Be);
    return ee.pipelineIds[ge] = {
      id: ke,
      lighting: fe,
      dirLightCount: Ee,
      packVariant: Fe,
      transparencyMode: Ne,
      cull: Qe,
      atlasCount: ee.atlasCount,
      Tee: ee.Tee,
      atlasLayers: ee.atlasLayers,
      colorFormat: Be._colorFormat,
      depthStencilFormat: Be._depthStencilFormat,
      sampleCount: Be._sampleCount
    }, ke
  }
  pipelineId(ee, Me, Pe) {
    return kU(Me, this.isBlended(ee), ee.model.backFaceCulling, Pe)
  }
  pipelineBuild(ee, Me, Pe) {
    var Be;
    const fe = this.pipelineId(ee, Me, Pe);
    return null !== (Be = this.builds.get(fe)) && void 0 !== Be ? Be : this.startPipeline(fe, ee, Me, Pe)
  }
  startPipeline(ee, Me, Pe, Be) {
    var fe;
    this.pipelines.set(ee, null);
    const Ee = Vf(Pe),
      Ne = this.isBlended(Me),
      Qe = this.shadowMask && Be._depthStencilFormat ? function(ee, Me, Pe, Be) {
        if (void 0 === ee.packVariant || ee.liquid || Me) return "none";
        const fe = (0, GM.d)(ee.packVariant);
        return null === fe || void 0 === fe || !fe.sunShadow || !LB(fe, Pe) || fe.discards || ee.alphaTest && gf(ee.packVariant) ? "none" : Be ? "edge" : "plain"
      }(Pe, Ne, !!this.sunShadow, Be._sampleCount > 1) : "none";
    let Fe;
    try {
      Fe = yf(Pe, !!this.sunShadow, Qe)
    } catch (Oe) {
      if (!Of(Pe)) throw Oe;
      return this.failedPackBuild(ee, Pe, Ee, Oe)
    }
    const ge = this.shaderModule(Fe, Ee),
      Ue = [];
    Pe.packed || (Ue.push(function(ee, Me) {
      const Pe = [{
        shaderLocation: QU.position,
        offset: nP.d.Qe,
        format: "float32x3"
      }, {
        shaderLocation: QU.normal,
        offset: nP.d.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: QU.color,
        offset: nP.d.colorOffset,
        format: "unorm8x4"
      }];
      return ee && Pe.push({
        shaderLocation: QU.uv,
        offset: nP.d.uvOffset,
        format: "float32x2"
      }), Me && Pe.push({
        shaderLocation: QU.blockFlagWords,
        offset: nP.d.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: nP.d.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: Pe
      }
    }("none" !== Pe.texture, Of(Pe))), Pe.lighting && Ue.push(gU));
    const Ke = Me.model.backFaceCulling,
      ke = {
        label: Ee,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, Me.bindGroupLayout, ...GQ(this.device, Pe, !!this.sunShadow, "none" !== Qe)]
        }),
        vertex: {
          module: ge,
          entryPoint: "mainVertex",
          buffers: Ue
        },
        fragment: uM({
          module: ge,
          entryPoint: "mainFragment"
        }, Be, Ne ? UU : null),
        depthStencil: Be._depthStencilFormat ? {
          format: Be._depthStencilFormat,
          depthCompare: null !== (fe = Be._depthCompare) && void 0 !== fe ? fe : bM,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: Be._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: Ke ? "back" : "none"
        }
      },
      ie = Pe.resting ? 0 : 1;
    this.compiling += ie;
    const de = "none" === Qe ? this.device.createRenderPipelineAsync(ke) : this.startMaskPipelines(ge, ke, "edge" === Qe);
    de.then((Me => {
      this.compiling -= ie, this.pipelines.set(ee, Me)
    }), (ee => {
      this.compiling -= ie, console.error(`Lite terrain pipeline ${Ee} failed`, ee), tg(this.device, Pe, Ee, ge, ee)
    }));
    const me = {
      name: Ee,
      module: ge,
      built: de
    };
    return this.builds.set(ee, me), me
  }
  startMaskPipelines(ee, Me, Pe) {
    const Be = Me.depthStencil,
      fe = this.device.createRenderPipelineAsync(Pe ? Me : {
        ...Me,
        depthStencil: {
          ...Be,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      Ee = this.device.createRenderPipelineAsync({
        ...Me,
        label: `${Me.label}-prepass`,
        fragment: {
          module: ee,
          entryPoint: "prepassFragment",
          targets: [{
            format: Tg
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([fe, Ee]).then((ee => {
      let [Me, Pe] = ee;
      return this.prepassOf.set(Me, Pe), this.maskPipelines++, Me
    }))
  }
  failedPackBuild(ee, Me, Pe, Be) {
    console.error(`Lite terrain pipeline ${Pe} failed`, Be), tg(this.device, Me, Pe, null, Be);
    const fe = Promise.reject(Be);
    fe.catch((() => {}));
    const Ee = {
      name: Pe,
      module: null,
      built: fe
    };
    return this.builds.set(ee, Ee), Ee
  }
  checkShaderPack(ee) {
    return jg(ee, {
      device: this.device,
      target: this.target,
      material: ee => this.materialFor(ee),
      programKey: (ee, Me, Pe) => this.programKey(ee, Me, Pe),
      pipelineBuild: (ee, Me, Pe) => this.pipelineBuild(ee, Me, Pe)
    })
  }
  createBinding(ee, Me, Pe) {
    return this.target = Me, {
      renderable: ee,
      pipeline: aM(this.device, Me),
      draw: ee => {
        this.geometry.setDrawing(!0);
        try {
          return Pe ? this.drawTransparent(ee, Me) : this.drawOpaque(ee, Me)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(ee, Me) {
    var Pe, Be, fe, Ee;
    const {
      Ik: Ne
    } = ee;
    this.lighting = ee.jm;
    const Qe = (0, mg.z)(Me);
    this.dirLightCount = Math.min(Qe, 4), this.rd = null !== (Pe = Ne.rd) && void 0 !== Pe ? Pe : null, Qe > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(ee, Me), this.animateMaterials(Me.animTick);
    const Fe = Ne.Wk,
      ge = Fe[0] !== this.originOffset[0] || Fe[1] !== this.originOffset[1] || Fe[2] !== this.originOffset[2];
    ge && (this.originOffset[0] = Fe[0], this.originOffset[1] = Fe[1], this.originOffset[2] = Fe[2]);
    const Ue = Me.eye;
    this.eye[0] = Ue[0], this.eye[1] = Ue[1], this.eye[2] = Ue[2], this.writeShaderPackInputs();
    const Ke = Me.projectionMatrix,
      ke = 0 === Ke[15];
    let ie = 0;
    (ge || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: de
    } = this;
    oM(this.transparentRenderable._worldCenter, Me, nM), this.resetBatches(ke), this.transparent.length = 0, this.unlit.length = 0;
    const me = Ne.nK.KK,
      Oe = me / 2 * Math.sqrt(3);
    let Re = 0;
    const ue = !!this.rd && Ff(this.rd.defineFor("liquid"));
    let Ze = !1;
    const Se = null !== (Be = null === (fe = Ne.OJ) || void 0 === fe ? void 0 : fe.visibility) && void 0 !== Be ? Be : null,
      re = this.visCull && ke && 0 === this.compiling && null !== Se && Ne.nK.ZFe[0] >= this.visCullMinDistance ? this.target : null,
      Ie = this.visPassable,
      De = this.visCandidates,
      be = this.visCandidateBatches;
    Ie.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let ve = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let ne = 0;
    const Ae = (ee, Pe) => {
      if (!Pe) return this.transparent.push(ee), void(ne += 2 * ee.faceCount);
      if (null !== ee.faceGroups && Pe.faceCull) {
        if (0 === ie && (ie = (0, MU.b)(Ke, Me.renderWidth, Me.renderHeight), ie !== this.faceFocalPx && (this.faceFocalPx = ie, de = ++this.faceEpoch)), ee.faceEpoch !== de) {
          ee.faceEpoch = de;
          const Me = Math.sqrt(ee.distance) + Oe,
            Pe = (0, MU.g)(ee.planePX, ee.planeNX, ee.planePY, ee.planeNY, ee.planePZ, ee.planeNZ, this.eye[0] - (ee.origin[0] - this.originOffset[0]), this.eye[1] - (ee.origin[1] - this.originOffset[1]), this.eye[2] - (ee.origin[2] - this.originOffset[2]), (0, MU.f)(Me, ie));
          Pe !== ee.faceMask && this.chooseFaceRanges(ee, ee.faceGroups, Pe)
        }
        if (0 === ee.rangeCount) return
      } else - 1 !== ee.faceMask && this.drawWhole(ee);
      Pe.meshes.push(ee), ne += 2 * ((ee.rangeCount > 0 ? ee.count0 : 0) + (ee.rangeCount > 1 ? ee.count1 : 0))
    };
    for (const oe of this.chunks.values()) {
      ge && this.writeSlot(oe);
      const ee = oe.mesh.visibility;
      ee !== oe.visibility && (oe.visibility = ee, this.slots.setVisibility(oe.slot, ee));
      const {
        material: Pe
      } = oe;
      this.geometry.lost(oe) && performance.now() >= oe.lostRetryAt && this.remeshLost(Ne, oe);
      const Be = !(null === Pe || void 0 === Pe || !Pe.bindGroup) && this.geometry.backed(oe),
        fe = Be && this.lighting && !oe.vertices.page.twin;
      if (re && (Number.isNaN(oe.key) && (oe.ci = Math.floor(oe.origin[0] / me), oe.cj = Math.floor(oe.origin[1] / me), oe.ck = Math.floor(oe.origin[2] / me), oe.key = (0, BU.k)(oe.ci, oe.cj, oe.ck)), (!Be || ee < 1 || fe || !this.batchDraws(Pe, oe.packed, re)) && this.visSeeThrough(oe, re) && Ie.add(oe.key)), !Be) continue;
      fe || (oe.lostRemeshes = 0);
      const Ee = oe.origin[0] - this.originOffset[0],
        Qe = oe.origin[1] - this.originOffset[1],
        Fe = oe.origin[2] - this.originOffset[2];
      if (!(0, Rg.e)(Me.frustum, Ee, Qe, Fe, me)) continue;
      const Ue = Ee + me / 2 - this.eye[0],
        Ke = Qe + me / 2 - this.eye[1],
        ie = Fe + me / 2 - this.eye[2];
      if (oe.distance = Ue * Ue + Ke * Ke + ie * ie, this.lighting && !oe.lit && (Re = Math.max(Re, oe.vertexCount), this.unlit.push(oe)), fe) continue;
      const de = this.isBlended(Pe) ? null : this.batchFor(Pe, oe.packed, oe.vertices.page, 1 === ee, ke);
      re ? (De[ve] = oe, be[ve++] = de) : Ae(oe, de)
    }
    const ae = re ? this.sweepVisibility(ee, Me, Se) : null;
    null === (Ee = (0, tQ.A)(Ne)) || void 0 === Ee || Ee.update(Me.frustum, this.originOffset, me, ae);
    for (let oe = 0; oe < ve; oe++) {
      const ee = De[oe];
      !ae || ae.isDrawn(ee.ci, ee.cj, ee.ck) ? Ae(ee, be[oe]) : (this.visCulledParts++, this.visCulledTriangles += 2 * ee.faceCount)
    }
    for (const oe of this.transparent) Ze ||= ue && oe.material.liquid && !oe.material.customRenderMat;
    this.submittedTriangles = ne, ae && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(ee, Me, ae)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(Ze) : Ze && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && Re > 0 && this.geometry.lightFullSky(this.unlit, Re);
    for (const oe of this.opaqueBatches) this.chunkSorter.sort(oe.meshes, 1) || oe.meshes.sort(iU);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(dU)
  }
  sweepVisibility(ee, Me, Pe) {
    const {
      nK: Be
    } = ee.Ik, fe = Be.KK, Ee = this.visPassable, Ne = this.eye[0] + this.originOffset[0], Qe = this.eye[1] + this.originOffset[1], Fe = this.eye[2] + this.originOffset[2];
    if (!Pe.eyeClear(Ne, Qe, Fe, Me.near, Me.projectionMatrix, Be)) return null;
    const [ge, Ue] = Be.ZFe, Ke = Pe.update(Ne, Qe, Fe, fe, ge, Ue, Ee);
    return this.visSweeps = Pe.sweeps, Ke ? Pe : null
  }
  visSeeThrough(ee, Me) {
    const {
      material: Pe
    } = ee;
    return (!Pe || !this.isBlended(Pe)) && (ee.mesh.visibility < 1 || !(null !== Pe && void 0 !== Pe && Pe.bindGroup) || ee.faceCount > 0 && (!this.geometry.backed(ee) || this.lighting && !ee.vertices.page.twin) || !this.batchDraws(Pe, ee.packed, Me))
  }
  batchDraws(ee, Me, Pe) {
    var Be;
    const fe = Me ? 2 : 0;
    if (ee === this.visDrawsMaterial && function(ee, Me) {
        return 0 !== (ee & 1 << Me)
      }(this.visDrawsBits, fe)) return 0 !== (this.visDrawsBits & 2 << fe);
    let Ee = null !== (Be = this.visBatchDraws.get(ee)) && void 0 !== Be ? Be : 0;
    if (!(Ee & 1 << fe)) {
      Ee |= 1 << fe | (!!ee.bindGroupLayout && this.canDraw(ee, Me) && !!this.pipelines.get(this.pipelineIdNow(ee, Me, !1, Pe)) ? 2 << fe : 0), this.visBatchDraws.set(ee, Ee)
    }
    return this.visDrawsMaterial = ee, this.visDrawsBits = Ee, 0 !== (Ee & 2 << fe)
  }
  runVisCheck(ee, Me, Pe) {
    const {
      Ik: Be
    } = ee, {
      nK: fe
    } = Be, Ee = fe.KK, Ne = new Set;
    for (const ie of this.chunks.values()) Ne.add(ie.key);
    const Qe = wN.Matrix.FromArray(Me.viewProjectionMatrix).invert(),
      [Fe, ge, Ue] = this.originOffset,
      Ke = new wN.qd,
      ke = function(ee, Me, Pe, Be) {
        const fe = new Set;
        for (let Ee = 0; Ee < 27; Ee++)
          for (let Ne = 0; Ne < 48; Ne++) {
            const Qe = Pe((Ne + .5) / 48 * 2 - 1, (Ee + .5) / 27 * 2 - 1);
            fU(ee, Me, [Qe[0] - Me[0], Qe[1] - Me[1], Qe[2] - Me[2]], Be, fe)
          }
        return fe
      }({
        R_: (ee, Me, Pe) => fe.R_(ee, Me, Pe),
        occluders: Pe.occluders,
        opaque: Pe.opaque,
        UK: Ee,
        isDrawn: (ee, Me, Be) => Pe.isDrawn(ee, Me, Be),
        hasParts: (ee, Me, Pe) => Ne.has((0, BU.k)(ee, Me, Pe))
      }, [this.eye[0] + Fe, this.eye[1] + ge, this.eye[2] + Ue], ((ee, Me) => (wN.qd.TransformCoordinatesFromFloatsToRef(ee, Me, .5, Qe, Ke), [Ke.x + Fe, Ke.y + ge, Ke.z + Ue])), (fe.ZFe[0] + 1) * Ee);
    this.visViolations = ke.size;
    for (const ie of ke) this.warnOnce(`vis:${ie}`, `Lite terrain cave culling skipped chunk ${ie}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const ee = this.rd;
    !ee || 0 === ee.defineFor("terrain") && 0 === ee.defineFor("liquid") || (this.shaderPackInputs ??= new VQ(this.device, ee.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(ee, this.eye, this.lighting))
  }
  bindShaderPackInputs(ee, Me, Pe) {
    var Be, fe, Ee, Ne;
    let Qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const Fe = this.packVariant(Me, Pe);
    if (void 0 === Fe) return;
    this.shaderPackInputs || (this.shaderPackInputs = new VQ(this.device, Pe.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(Pe, this.eye, this.lighting));
    const ge = Ff(Fe) ? null !== (Be = null === (fe = this.sceneDepth) || void 0 === fe ? void 0 : fe.view) && void 0 !== Be ? Be : this.standIn() : null,
      Ue = Qe ? null !== (Ee = null === (Ne = this.shadowMask) || void 0 === Ne ? void 0 : Ne.view) && void 0 !== Ee ? Ee : this.standIn() : null;
    this.shaderPackInputs.bind(ee, ge, wQ(Fe, !!this.sunShadow), Ue, JQ(Fe), XQ(Fe), lQ(Fe))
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
    var ee, Me;
    return null !== (ee = null === (Me = this.shaderPackInputs) || void 0 === Me ? void 0 : Me.bindGroupFor(null, !0)) && void 0 !== ee ? ee : null
  }
  resetBatches(ee) {
    const Me = this.opaqueBatches;
    let Pe = 0;
    for (const Be of Me) Be.meshes.length > 0 && (Be.meshes.length = 0, Be.faceCull = this.batchFaceCull(Be.material, ee), Me[Pe++] = Be);
    Me.length = Pe
  }
  orderBatches() {
    const ee = this.opaqueBatches;
    for (let Me = 0; Me < ee.length; Me++) {
      const Pe = ee[Me];
      Pe.group = Me;
      for (let Be = 0; Be < Me; Be++) {
        const Me = ee[Be];
        if (Me.material === Pe.material && Me.packed === Pe.packed) {
          Pe.group = Me.group;
          break
        }
      }
      Pe.nearest = Pe.meshes.length > 0 ? Pe.meshes[0].distance : 1 / 0
    }
    ee.sort(EU)
  }
  batchFor(ee, Me, Pe, Be, fe) {
    for (const Ne of this.opaqueBatches)
      if (Ne.material === ee && Ne.packed === Me && Ne.page === Pe && Ne.resting === Be) return Ne;
    const Ee = {
      material: ee,
      packed: Me,
      page: Pe,
      resting: Be,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(ee, fe)
    };
    return this.opaqueBatches.push(Ee), Ee
  }
  batchFaceCull(ee, Me) {
    return !(!Me || !(0, eU.s)(ee.model)) && (!this.rd || ! function(ee) {
      var Me;
      return !(null === (Me = (0, GM.d)(ee)) || void 0 === Me || !Me.movesVertices)
    }(this.packVariant(ee, this.rd)))
  }
  writeFrameUniforms(ee, Me) {
    const Pe = this.frameUniforms,
      Be = Rf;
    if ((0, mg.C)(ee, Pe), Pe[Be.fogInfos] = Me.fogEnabled ? Me.fogMode : 0, Pe[Be.fogInfos + 1] = Me.fogStart, Pe[Be.fogInfos + 2] = Me.fogEnd, Pe[Be.fogInfos + 3] = Me.fogDensity, Pe.set(Me.fogColour, Be.fogColour), Pe[Be.outputHeight] = Me.renderHeight, Pe.set(Me.ambientColour, Be.sceneAmbient), (0, mg.v)(Me, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const Me = (0, wg.h)(ee.im, ee.Cd, ee.Wd);
      for (let ee = 0; ee < 4; ee++) Pe[Be.aoLevels + ee] = Me[ee] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, Pe)
  }
  animateMaterials(ee) {
    const Me = Zf.anim;
    for (const Pe of this.materials.values()) Pe.animated && (Pe.uniformData[Me] = ee, this.device.queue.writeBuffer(Pe.uniformBuffer, 4 * Me, Pe.uniformData, Me, 1))
  }
  canDraw(ee, Me) {
    return !("atlas" === ee.texture && !Me) || (this.warnOnce(`stride:${ee.id}`, `Lite terrain: material "${ee.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(ee, Me) {
    let Pe = 0;
    ee.setBindGroup(1, this.frameBindGroup);
    for (const Be of this.opaqueBatches) {
      if (!Be.meshes.length || !this.canDraw(Be.material, Be.packed)) continue;
      const fe = this.pipelineFor(Be.material, Be.packed, Me, Be.resting);
      fe && (ee.setPipeline(fe), ee.setBindGroup(2, Be.material.bindGroup), this.rd && this.bindShaderPackInputs(ee, Be.material, this.rd, this.prepassOf.has(fe)), Pe += this.drawBatch(ee, Be))
    }
    return Pe
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(ee, Me, Pe) {
    const Be = this.target,
      fe = this.rd;
    if (!Be || !fe || 0 === this.maskPipelines) return 0;
    let Ee = 0,
      Ne = null;
    this.geometry.setDrawing(!0);
    try {
      for (const Qe of this.opaqueBatches) {
        if (!Qe.meshes.length || !this.canDraw(Qe.material, Qe.packed)) continue;
        const Fe = this.pipelineFor(Qe.material, Qe.packed, Be, Qe.resting),
          ge = Fe && this.prepassOf.get(Fe);
        ge && (Ne || (Ne = ee.beginRenderPass(Me), Ne.setBindGroup(0, Pe), Ne.setBindGroup(1, this.frameBindGroup)), Ne.setPipeline(ge), Ne.setBindGroup(2, Qe.material.bindGroup), this.bindShaderPackInputs(Ne, Qe.material, fe, !0), Ee += this.drawBatch(Ne, Qe))
      }
    } finally {
      var Qe;
      null === (Qe = Ne) || void 0 === Qe || Qe.end(), this.geometry.setDrawing(!1)
    }
    return Ee
  }
  drawBatch(ee, Me) {
    let Pe = 0;
    for (const Be of Me.meshes) {
      const {
        rangeCount: Me
      } = Be;
      Me > 0 && (Pe += this.geometry.draw(ee, Be, this.lighting, Be.first0, Be.count0), Me > 1 && (Pe += this.geometry.draw(ee, Be, this.lighting, Be.first1, Be.count1)))
    }
    return Pe
  }
  drawTransparent(ee, Me) {
    let Pe = 0,
      Be = null,
      fe = null;
    ee.setBindGroup(1, this.frameBindGroup);
    for (const Ee of this.transparent) {
      const Ne = Ee.material;
      if (!this.canDraw(Ne, Ee.packed)) continue;
      const Qe = this.pipelineFor(Ne, Ee.packed, Me);
      Qe && (Qe !== Be && (ee.setPipeline(Qe), Be = Qe, this.rd && this.bindShaderPackInputs(ee, Ne, this.rd)), Ne !== fe && (ee.setBindGroup(2, Ne.bindGroup), fe = Ne), Pe += this.geometry.draw(ee, Ee, this.lighting))
    }
    return Pe
  }
}

function kU(ee, Me, Pe, Be) {
  return `${Vf(ee)}|${ee.atlasLayers}|${ee.Tee}|${Me}|${Pe}|${Be._colorFormat}|${Be._depthStencilFormat}|${Be._sampleCount}`
}

function iU(ee, Me) {
  return ee.distance - Me.distance
}

function dU(ee, Me) {
  return Me.distance - ee.distance
}
class mU {
  constructor() {
    this.left = []
  }
  sort(ee, Me) {
    for (let Pe = 0; Pe < ee.length; Pe++) {
      const Me = ee[Pe].distance;
      if (Me - Me !== 0) return !1
    }
    return this.sortRange(ee, 0, ee.length, Me), !0
  }
  sortRange(ee, Me, Pe, Be) {
    if (Pe - Me <= 16) {
      for (let fe = Me + 1; fe < Pe; fe++) {
        const Pe = ee[fe],
          Ee = Be * Pe.distance;
        let Ne = fe - 1;
        for (; Ne >= Me && Be * ee[Ne].distance > Ee; Ne--) ee[Ne + 1] = ee[Ne];
        ee[Ne + 1] = Pe
      }
      return
    }
    const fe = Me + Pe >>> 1;
    if (this.sortRange(ee, Me, fe, Be), this.sortRange(ee, fe, Pe, Be), Be * ee[fe - 1].distance <= Be * ee[fe].distance) return;
    const {
      left: Ee
    } = this, Ne = fe - Me;
    for (let Ue = 0; Ue < Ne; Ue++) Ee[Ue] = ee[Me + Ue];
    let Qe = 0,
      Fe = fe,
      ge = Me;
    for (; Qe < Ne && Fe < Pe;) ee[ge++] = Be * ee[Fe].distance < Be * Ee[Qe].distance ? ee[Fe++] : Ee[Qe++];
    for (; Qe < Ne;) ee[ge++] = Ee[Qe++]
  }
}
const OU = Math.ceil(102);

function RU(ee, Me, Pe, Be) {
  let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Me;
  const Ee = Math.min(Me, Pe),
    Ne = new Uint32Array(eB(Be));
  for (let Qe = 0; Qe < Be; Qe++) {
    const Me = Math.floor(Qe * Ee / Be),
      Pe = Math.max(Me + 1, Math.floor((Qe + 1) * Ee / Be));
    for (let Fe = 0; Fe < Be; Fe++) {
      const ge = Math.floor(Fe * Ee / Be),
        Ue = Math.max(ge + 1, Math.floor((Fe + 1) * Ee / Be));
      let Ke = 0;
      for (let Be = Me; Be < Pe; Be++)
        for (let Me = ge; Me < Ue; Me++) ee[Be * fe + Me] >= OU && Ke++;
      if (2 * Ke >= (Pe - Me) * (Ue - ge)) {
        const ee = Fe + Be * Qe;
        Ne[ee >>> 5] |= 1 << (31 & ee)
      }
    }
  }
  return Ne
}

function uU(ee) {
  return Math.max(1, Math.min(16, ee))
}
class ZU {
  constructor(ee, Me) {
    let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = ee, this.loadTexture = Me, this.warn = Pe, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(ee, Me) {
    return (ee.lq !== this.builtVersion || this.blockCaster.length !== Me) && (this.build(ee, Me), !0)
  }
  build(ee, Me) {
    this.builtVersion = ee.lq;
    const Pe = new Uint16Array(Me),
      Be = new Map;
    for (let fe = 1; fe < Me; fe++) {
      const Me = this.classify(ee, fe, Be);
      if (null === Me || Me === cP) {
        Pe[fe] = null === Me ? 0 : cP;
        continue
      }
      let Ee = this.byKey.get(Me.key);
      void 0 === Ee && (Ee = this.allocate(Me), this.byKey.set(Me.key, Ee)), Pe[fe] = Ee
    }
    this.blockCaster = Pe, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(ee, Me) {
    const Pe = ee.gMe[Me];
    if ("function" !== typeof Pe) return Pe;
    try {
      return Pe()
    } catch (Be) {
      return this.warnOnce(`Sun shadows: no caster option for block ${Me}: ${Be instanceof Error?Be.message:String(Be)}`), null
    }
  }
  classify(ee, Me, Pe) {
    const Be = this.option(ee, Me);
    if ("none" === Be) return null;
    if (Be && Be.planes.length > 0) {
      const ee = Be.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(ee)}`,
        planes: ee
      }
    }
    if (ee.ni[Me]) return null;
    const fe = ee.Ai[Me] ? ee.hq(Me) : null;
    if (fe && fe.length >= 6) {
      const ee = function(ee) {
        const Me = new Uint32Array(16);
        for (let Pe = 0; Pe + 6 <= ee.length; Pe += 6) {
          const Be = [0, 1, 2].map((Me => Math.max(0, Math.ceil(8 * ee[Pe + Me] - .5)))),
            fe = [0, 1, 2].map((Me => Math.min(7, Math.floor(8 * ee[Pe + Me + 3] - .5))));
          for (let ee = Be[2]; ee <= fe[2]; ee++)
            for (let Pe = Be[1]; Pe <= fe[1]; Pe++)
              for (let Ee = Be[0]; Ee <= fe[0]; Ee++) {
                const Be = Ee + 8 * (Pe + 8 * ee);
                Me[Be >>> 5] |= 1 << (31 & Be)
              }
        }
        return Me
      }(fe);
      return function(ee) {
        return ee.every((ee => 4294967295 === ee))
      }(ee) ? cP : ee.every((ee => 0 === ee)) ? null : {
        kind: "shape",
        key: `shape:${ee.join(",")}`,
        mask: ee
      }
    }
    if (ee.WG[Me] || !ee.dm[Me]) return null;
    const Ee = [0, 1, 2, 3, 4, 5].map((Be => {
      const fe = ee.Om[6 * Me + Be];
      let Ee = Pe.get(fe);
      return void 0 === Ee && (Ee = function(ee) {
        if (!ee || ee.Am) return null;
        const {
          Yee: Me,
          Tee: Pe,
          Wee: Be
        } = ee;
        if (!Me || !Pe || !(Pe > 0) || void 0 === Be || !(Be >= 0)) return null;
        const fe = Me[0],
          Ee = Pe * Pe * 4;
        if (!fe || fe.byteLength < Ee) return null;
        const Ne = Math.floor(fe.byteLength / Ee),
          Qe = Me[Math.floor(Be / Ne)];
        if (!Qe) return null;
        const Fe = new Uint8Array(Qe.buffer, Qe.byteOffset, Qe.byteLength),
          ge = Be % Ne * Ee;
        if (ge + Ee > Fe.length) return null;
        const Ue = new Uint8Array(Pe * Pe);
        let Ke = !1;
        for (let ke = 0; ke < Ue.length; ke++) Ue[ke] = Fe[ge + 4 * ke + 3], Ke ||= Ue[ke] < OU;
        return Ke ? {
          alpha: Ue,
          width: Pe
        } : null
      }(ee.nm(fe)), Pe.set(fe, Ee)), Ee
    }));
    if (Ee.every((ee => null === ee))) return cP;
    const Ne = uU(Math.max(...Ee.map((ee => {
        var Me;
        return null !== (Me = null === ee || void 0 === ee ? void 0 : ee.width) && void 0 !== Me ? Me : 1
      })))),
      Qe = new Uint32Array(eB(Ne)).fill(4294967295),
      Fe = Ee.map((ee => null === ee ? Qe : RU(ee.alpha, ee.width, ee.width, Ne)));
    return {
      kind: "cutout",
      key: `cutout:${Ne}:${Fe.map((ee=>ee.join(","))).join("|")}`,
      size: Ne,
      faces: Fe
    }
  }
  allocate(ee) {
    if (this.nextCaster >= MB) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const Me = this.nextCaster++;
    if (this.writeCaster(Me, jP, 0, 0, 0), "shape" === ee.kind) {
      const Pe = this.allocateMask(ee.mask.length);
      Pe >= 0 && (this.sink(Pe, ee.mask), this.writeCaster(Me, sP, Pe, 0, 8))
    } else if ("cutout" === ee.kind) {
      const Pe = eB(ee.size),
        Be = this.allocateMask(6 * Pe);
      if (Be >= 0) {
        const fe = new Uint32Array(6 * Pe);
        ee.faces.forEach(((ee, Me) => {
          fe.set(ee, Me * Pe)
        })), this.sink(Be, fe), this.writeCaster(Me, tP, Be, 0, ee.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(Me, ee.planes).finally((() => {
      this.planesLoading--
    })));
    return Me
  }
  async loadPlanes(ee, Me) {
    const Pe = await Promise.all(Me.map((ee => this.texture(ee.texture))));
    if (Pe.some((ee => null === ee))) return;
    const Be = Pe,
      fe = uU(Math.max(...Be.map((ee => Math.min(ee.width, ee.height))))),
      Ee = eB(fe),
      Ne = this.allocateMask(Me.length * (4 + Ee));
    if (Ne < 0) return;
    const Qe = new Uint32Array(Me.length * (4 + Ee)),
      Fe = 4 * Me.length;
    Me.forEach(((ee, Me) => {
      const Pe = Ne + Fe + Me * Ee;
      Qe.set(function(ee, Me) {
        const [Pe, Be] = ee.tangent, fe = Math.hypot(Pe, Be) || 1, Ee = Pe / fe, Ne = Be / fe, Qe = ee.centre[0] * Ne - ee.centre[1] * Ee, Fe = new Uint32Array(4);
        return new Float32Array(Fe.buffer, 0, 3).set([Ee, Ne, Qe]), Fe[3] = Me, Fe
      }(ee, Pe), 4 * Me), Qe.set(RU(Be[Me].alpha, Be[Me].width, Be[Me].height, fe), Fe + Me * Ee)
    })), this.sink(Ne, Qe), this.writeCaster(ee, hP, Ne, Me.length, fe)
  }
  texture(ee) {
    let Me = this.textures.get(ee);
    return Me || (Me = this.loadTexture(ee).catch((Me => (this.warn(`Sun shadows: no mask for ${ee}: ${Me instanceof Error?Me.message:String(Me)}`), null))), this.textures.set(ee, Me)), Me
  }
  allocateMask(ee) {
    if (this.nextMaskWord + ee > PB) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const Me = 32768 + this.nextMaskWord;
    return this.nextMaskWord += ee, Me
  }
  writeCaster(ee, Me, Pe, Be, fe) {
    this.sink(0 + 4 * ee, Uint32Array.of(Me, Pe, Be, fe))
  }
  warnOnce(ee) {
    this.warned.has(ee) || (this.warned.add(ee), this.warn(ee))
  }
}
var SU = Pe(4131);

function rU(ee) {
  return !ee.om && !ee.rG && !ee.Em
}

function IU() {
  return {
    bricks: new Uint32Array(WP),
    cells: new Uint16Array(32768),
    special: new Uint8Array(LP)
  }
}
class DU {
  constructor(ee, Me, Pe) {
    let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = ee, this.writeVoxels = Me, this.writePool = Pe, this.warn = Be, this.eyeChunk = null, this.slotChunk = new Array(JP).fill(null), this.slotVersion = new Float64Array(JP).fill(-1), this.slotPool = new Array(JP).fill(null), this.starved = new Uint8Array(JP), this.queue = [], this.queued = new Uint8Array(JP), this.queueSorted = !0, this.freePool = new Uint32Array(BB), this.freeCount = BB, this.casterTable = null, this.warnedPool = !1, this.scratch = IU(), this.victimScratch = IU(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * JP), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let fe = 0; fe < BB; fe++) this.freePool[fe] = 65535 - fe
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return BB - this.freeCount
  }
  chunkAdded(ee) {
    if (null === this.eyeChunk || !this.inRadius(ee.i, ee.j, ee.k)) return;
    const Me = qP(ee.i, ee.j, ee.k);
    this.slotChunk[Me] = ee, this.slotVersion[Me] = -1, this.enqueue(Me)
  }
  update(ee, Me, Pe) {
    const Be = this.casters.blockCaster;
    if (Be !== this.casterTable) {
      this.casterTable = Be;
      for (let ee = 0; ee < JP; ee++) this.slotVersion[ee] = -1, this.slotChunk[ee] && this.enqueue(ee)
    }
    const fe = Math.floor(ee[0] / 32),
      Ee = Math.floor(ee[1] / 32),
      Ne = Math.floor(ee[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== fe || this.eyeChunk[1] !== Ee || this.eyeChunk[2] !== Ne) && (this.eyeChunk = [fe, Ee, Ne], this.follow(Me), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let Qe = 0; Qe < JP; Qe++) {
      const ee = this.slotChunk[Qe];
      ee && (ee.mG || ee.Fm !== this.slotVersion[Qe]) && this.enqueue(Qe)
    }
    this.drain(Pe), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(ee, Me) {
    this.records.set(Me, 4 * ee), this.windowTopStale = !0, this.writeVoxels(4 * ee, Me)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const ee = this.records;
    let Me = -1 / 0;
    for (let Be = 0; Be < ee.length; Be += 4) {
      const Pe = 255 & ee[Be + 3];
      Pe !== GP && Pe !== VP || !this.inRadius(ee[Be], ee[Be + 1], ee[Be + 2]) || (Me = Math.max(Me, ee[Be + 1] * aP + (ee[Be + 3] >>> 8)))
    }
    const Pe = Me === -1 / 0 ? 1 : Me + TP;
    Pe !== this.windowTop[0] && (this.windowTop[0] = Pe, this.writeVoxels(YP, this.windowTop))
  }
  follow(ee) {
    const Me = this.eyeChunk,
      [Pe, Be, fe] = oP;
    for (let Ne = -fe; Ne <= fe; Ne++)
      for (let fe = -Be; fe <= Be; fe++)
        for (let Be = -Pe; Be <= Pe; Be++) {
          var Ee;
          const Pe = Me[0] + Be,
            Qe = Me[1] + fe,
            Fe = Me[2] + Ne,
            ge = qP(Pe, Qe, Fe),
            Ue = this.slotChunk[ge];
          if (Ue && !Ue.mG && Ue.i === Pe && Ue.j === Qe && Ue.k === Fe) continue;
          const Ke = null !== (Ee = ee(Pe, Qe, Fe)) && void 0 !== Ee ? Ee : null;
          Ue && (Ue.i !== Pe || Ue.j !== Qe || Ue.k !== Fe) && this.slotPool[ge] && (this.release(ge), this.record.fill(0), this.writeRecord(ge, this.record)), this.slotChunk[ge] = Ke, this.slotVersion[ge] = -1, (Ke || Ue) && this.enqueue(ge)
        }
  }
  requeueStarved() {
    for (let ee = 0; ee < JP; ee++) this.starved[ee] && this.slotChunk[ee] && this.enqueue(ee)
  }
  enqueue(ee) {
    this.queued[ee] || (this.queued[ee] = 1, this.queue.push(ee), this.queueSorted = !1)
  }
  drain(ee) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const ee = new Map;
      for (const Me of this.queue) ee.set(Me, this.slotDistance(Me));
      this.queue.sort(((Me, Pe) => ee.get(Pe) - ee.get(Me))), this.queueSorted = !0
    }
    const Me = performance.now();
    let Pe = 0;
    const Be = [];
    for (; this.queue.length > 0 && (0 === Pe || performance.now() - Me < ee);) {
      const ee = this.queue.pop(),
        Me = this.slotChunk[ee];
      !Me || Me.mG || rU(Me) ? (this.queued[ee] = 0, this.encodeSlot(ee), Pe++) : Be.push(ee)
    }
    for (let fe = Be.length - 1; fe >= 0; fe--) this.queue.push(Be[fe])
  }
  slotDistance(ee) {
    const Me = this.slotChunk[ee],
      Pe = this.eyeChunk;
    return Me ? Math.max(Math.abs(Me.i - Pe[0]), Math.abs(Me.j - Pe[1]), Math.abs(Me.k - Pe[2])) : 0
  }
  inRadius(ee, Me, Pe) {
    const Be = this.eyeChunk,
      [fe, Ee, Ne] = oP;
    return Math.abs(ee - Be[0]) <= fe && Math.abs(Me - Be[1]) <= Ee && Math.abs(Pe - Be[2]) <= Ne
  }
  release(ee) {
    const Me = this.slotPool[ee];
    if (Me) {
      for (let ee = Me.length - 1; ee >= 0; ee--) this.freePool[this.freeCount++] = Me[ee];
      this.slotPool[ee] = null
    }
  }
  encodeSlot(ee) {
    var Me, Pe, Be, fe, Ee;
    let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      Qe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const Fe = null !== (Me = null === (Pe = this.slotPool[ee]) || void 0 === Pe ? void 0 : Pe.length) && void 0 !== Me ? Me : 0;
    this.release(ee), this.starved[ee] = 0;
    const ge = this.slotChunk[ee],
      Ue = this.record;
    if (!ge || ge.mG || !ge.Hk) return this.slotChunk[ee] = null, this.slotVersion[ee] = -1, Ue.fill(0), this.writeRecord(ee, Ue), void(Fe > 0 && this.requeueStarved());
    this.slotVersion[ee] = ge.Fm;
    const Ke = this.encodeBricks(ge, ee, Ne, Qe);
    Ue[0] = ge.i, Ue[1] = ge.j, Ue[2] = ge.k, Ue[3] = Ke, this.writeRecord(ee, Ue), null === (Be = this.encoded) || void 0 === Be || Be.call(this, ge), Qe && (null !== (fe = null === (Ee = this.slotPool[ee]) || void 0 === Ee ? void 0 : Ee.length) && void 0 !== fe ? fe : 0) < Fe && this.requeueStarved()
  }
  encodeBricks(ee, Me, Pe, Be) {
    if (ee.Ad) return lP;
    const fe = this.casters.blockCaster,
      {
        data: Ee,
        stride: Ne,
        offset: Qe
      } = ee.Hk,
      [Fe, ge, Ue] = Ne,
      Ke = aP,
      {
        bricks: ke,
        cells: ie,
        special: de
      } = Pe;
    ke.fill(0), de.fill(0);
    let me = 0,
      Oe = 0,
      Re = 0;
    for (let ue = 0; ue < Ke; ue++) {
      const Me = ue >> 2,
        Pe = 3 & ue,
        Be = ee.qi[ue],
        Ne = Be === SU.e ? -1 : Be < fe.length ? fe[Be] : 0;
      if (0 !== Ne)
        for (let ee = 0; ee < Ke; ee++) {
          const Be = ee >> 2,
            Ze = 3 & ee;
          let Se = Qe + ee * Fe + ue * ge;
          for (let ee = 0; ee < Ke; ee++, Se += Ue) {
            let Qe = Ne;
            if (Qe < 0) {
              const ee = Ee[Se];
              if (Qe = ee < fe.length ? fe[ee] : 0, 0 === Qe) continue
            }
            const Fe = zP(Be, Me, ee >> 2),
              ge = pP(Ze, Pe, 3 & ee);
            ke[3 * Fe + (ge >>> 5)] |= 1 << (31 & ge), ie[Fe * yP + ge] = Qe, me++, Re = ue, Qe === cP ? Oe++ : de[Fe] = 1
          }
        }
    }
    return 0 === me ? lP : 32768 === Oe ? GP | Re << 8 : (this.writePoolEntries(Me, Pe, Be), this.writeVoxels(CP + Me * WP, ke), VP | Re << 8)
  }
  writePoolEntries(ee, Me, Pe) {
    const {
      bricks: Be,
      cells: fe,
      special: Ee
    } = Me, Ne = this.entry;
    let Qe = 0;
    for (let Ue = 0; Ue < LP; Ue++) Qe += Ee[Ue];
    if (0 === Qe) return;
    Pe && this.freeCount < Qe && this.evictBeyond(ee, Qe);
    const Fe = new Uint32Array(Pe ? Math.min(Qe, this.freeCount) : 0);
    let ge = 0;
    for (let Ue = 0; Ue < LP; Ue++) {
      if (!Ee[Ue]) continue;
      const Pe = 3 * Ue;
      if (ge === Fe.length) {
        this.dropSpecials(Me, Ue), this.starved[ee] = 1;
        continue
      }
      const Qe = this.freePool[--this.freeCount];
      Fe[ge++] = Qe;
      for (let ee = 0; ee < yP; ee++) {
        const Me = Be[Pe + (ee >>> 5)] >>> (31 & ee) & 1 ? fe[Ue * yP + ee] : 0;
        1 & ee ? Ne[ee >> 1] |= Me << 16 : Ne[ee >> 1] = Me
      }
      Be[Pe + 2] = Qe + 1, this.writePool(fB + 32 * Qe, Ne)
    }
    Fe.length > 0 && (this.slotPool[ee] = Fe)
  }
  evictBeyond(ee, Me) {
    const Pe = this.slotDistance(ee),
      Be = [];
    for (let fe = 0; fe < JP; fe++) fe !== ee && this.slotPool[fe] && this.slotDistance(fe) > Pe && Be.push(fe);
    Be.sort(((ee, Me) => this.slotDistance(Me) - this.slotDistance(ee)));
    for (const fe of Be) {
      if (this.freeCount >= Me) return;
      const ee = this.slotChunk[fe];
      ee && !ee.mG && ee.Hk && (ee.Fm === this.slotVersion[fe] || rU(ee)) && this.encodeSlot(fe, this.victimScratch, !1)
    }
  }
  dropSpecials(ee, Me) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const Pe = 3 * Me;
    for (let Be = 0; Be < yP; Be++) ee.cells[Me * yP + Be] !== cP && (ee.bricks[Pe + (Be >>> 5)] &= ~(1 << (31 & Be)))
  }
}
class bU {
  constructor(ee) {
    this.device = ee, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new mB, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.nK = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = ee.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = ee.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(ee, Me, Pe) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: Be
    } = this;
    Be.kK(ee, Me), Pe.forEachSunShadowCaster((ee => {
      this.add(ee)
    })), Be.finish();
    const fe = 0 === Be.parts;
    if (fe && this.uploadedEmpty) return;
    this.uploadedEmpty = fe;
    const {
      queue: Ee
    } = this.device, {
      words: Ne
    } = Be;
    Ee.writeBuffer(this.frameBuffer, 0, Ne, 0, 16385), Be.refs > 0 && Ee.writeBuffer(this.frameBuffer, 65540, Ne, FB, Be.refs), fe || Ee.writeBuffer(this.frameBuffer, 327684, Ne, gB, Be.parts * QB)
  }
  add(ee) {
    const Me = this.gridFor(ee);
    if (!Me) return;
    const {
      frame: Pe
    } = this, {
      nK: Be,
      worldAt: fe,
      instances: Ee,
      instanceCount: Ne,
      thin: Qe
    } = ee;
    if (Ee)
      for (let Fe = 0; Fe < Ne; Fe++) Qe ? (RB(Ee, 16 * Fe, Be, fe, this.nK), Pe.add(Me, this.nK)) : Pe.add(Me, Ee, 16 * Fe);
    else Pe.add(Me, Be, fe)
  }
  gridFor(ee) {
    let {
      geometry: Me,
      indexed: Pe,
      first: Be,
      count: fe,
      skip: Ee
    } = ee, Ne = this.grids.get(Me);
    Ne || (Ne = new Map, this.grids.set(Me, Ne));
    const Qe = `${Pe?Be:-1-Be}:${fe}:${null!==Ee&&void 0!==Ee?Ee:""}`;
    let Fe = Ne.get(Qe);
    if (void 0 !== Fe || this.gridsFull) return Fe;
    const ge = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = ge + 2;
    else if (ge > this.bakeDeadline) return;
    return Fe = this.bake(Me, Pe, Be, fe, Ee), void 0 !== Fe && Ne.set(Qe, Fe), Fe
  }
  bake(ee, Me, Pe, Be, fe) {
    const Ee = ee.vertexAttributes.find((ee => "position" === ee.kind)),
      Ne = Ee ? function(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Ee = ee => Me ? Me[Pe + ee] : Pe + ee,
          Ne = ee => null !== fe && [0, 1, 2].some((Me => {
            const Pe = Ee(ee + Me);
            return Pe >= fe[0] && Pe < fe[1]
          })),
          Qe = [1 / 0, 1 / 0, 1 / 0],
          Fe = [-1 / 0, -1 / 0, -1 / 0];
        for (let ue = 0; ue + 2 < Be; ue += 3)
          if (!Ne(ue))
            for (let Me = 0; Me < 3; Me++) {
              const Pe = Ee(ue + Me);
              for (let Me = 0; Me < 3; Me++) Qe[Me] = Math.min(Qe[Me], ee[3 * Pe + Me]), Fe[Me] = Math.max(Fe[Me], ee[3 * Pe + Me])
            }
        const ge = Math.max(Fe[0] - Qe[0], Fe[1] - Qe[1], Fe[2] - Qe[2]);
        if (!(ge > 0)) return null;
        const Ue = ge / 64,
          Ke = [0, 0, 0],
          ke = [0, 0, 0],
          ie = [0, 0, 0];
        for (let ue = 0; ue < 3; ue++) Ke[ue] = Math.min(65, Math.ceil((Fe[ue] - Qe[ue]) / Ue) + 1), ke[ue] = Qe[ue] - Ue / 2, ie[ue] = ke[ue] + Ke[ue] * Ue;
        const de = new Uint32Array(Math.ceil(Ke[0] * Ke[1] * Ke[2] / 32)),
          me = new Float64Array(9),
          Oe = [0, 0, 0],
          Re = [0, 0, 0];
        for (let ue = 0; ue + 2 < Be; ue += 3)
          if (!Ne(ue)) {
            for (let Me = 0; Me < 3; Me++) {
              const Pe = Ee(ue + Me);
              for (let Be = 0; Be < 3; Be++) me[3 * Me + Be] = ee[3 * Pe + Be]
            }
            for (let ee = 0; ee < 3; ee++) {
              const Me = Math.min(me[ee], me[3 + ee], me[6 + ee]),
                Pe = Math.max(me[ee], me[3 + ee], me[6 + ee]);
              Oe[ee] = Math.max(0, Math.floor((Me - ke[ee]) / Ue - 1e-6)), Re[ee] = Math.min(Ke[ee] - 1, Math.floor((Pe - ke[ee]) / Ue + 1e-6))
            }
            for (let ee = Oe[2]; ee <= Re[2]; ee++)
              for (let Me = Oe[1]; Me <= Re[1]; Me++)
                for (let Pe = Oe[0]; Pe <= Re[0]; Pe++)
                  if (uB(me, ke[0] + (Pe + .5) * Ue, ke[1] + (Me + .5) * Ue, ke[2] + (ee + .5) * Ue, Ue / 2)) {
                    const Be = Pe + Ke[0] * (Me + Ke[1] * ee);
                    de[Be >>> 5] |= 1 << (31 & Be)
                  }
          } return {
          words: de,
          lo: ke,
          hi: ie,
          cell: Ue,
          dims: Ke
        }
      }((0, hN.i)(Ee, ee.vertexCount), Me ? ee.indexData : null, Pe, Be, fe) : null;
    if (!Ne) return null;
    const {
      words: Qe,
      ...Fe
    } = Ne;
    if (this.gridTop + Qe.length > KB) return void(this.gridsFull = !0);
    const ge = this.gridTop;
    return this.gridTop += Qe.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * ge, Qe), {
      ...Fe,
      at: ge
    }
  }
}
const vU = Math.cos(1 * Math.PI / 180);

function nU(ee, Me) {
  return ee[0] * Me[0] + ee[1] * Me[1] + ee[2] * Me[2] < vU
}
async function AU(ee) {
  const {
    pixels: Me,
    width: Pe,
    height: Be
  } = await eM(ee), fe = new Uint8Array(Pe * Be);
  for (let Ee = 0; Ee < fe.length; Ee++) fe[Ee] = Me[4 * Ee + 3];
  return {
    width: Pe,
    height: Be,
    alpha: fe
  }
}
class aU {
  constructor(ee, Me) {
    this.device = ee, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(SB.p), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = ee.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = ee.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * xP,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = ee.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [Pe, Be, fe] = SB.t;
    this.volume = ee.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: Pe,
        height: Be,
        depthOrArrayLayers: fe
      },
      dimension: "3d",
      format: "rgba8unorm",
      usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
    }), this.volumeView = this.volume.createView({
      label: "sun-shadow-volume"
    }), this.volumeSampler = ee.createSampler({
      label: "sun-shadow-volume",
      magFilter: "linear",
      minFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat",
      addressModeW: "repeat"
    }), this.work = ee.createBuffer({
      label: "sun-shadow-volume-work",
      size: SB.p,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = Me ? new bU(ee) : null, this.entityStandIn = Me ? null : ee.createBuffer({
      label: "sun-shadow-entities-stand-in",
      size: 16,
      usage: GPUBufferUsage.STORAGE
    })
  }
  dispose() {
    var ee;
    null === (ee = this.stopWindow) || void 0 === ee || ee.call(this)
  }
  get tracesEntities() {
    return null !== this.entities
  }
  describePendingWork() {
    var ee, Me;
    const Pe = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || Pe.push("Lite sun shadow volume pipeline compiling");
    const Be = null !== (ee = null === (Me = this.casters) || void 0 === Me ? void 0 : Me.planesLoading) && void 0 !== ee ? ee : 0;
    return Be > 0 && Pe.push(`${Be} Lite sun shadow plane casters loading their textures`), Pe
  }
  entries() {
    var ee, Me, Pe, Be;
    const fe = lM.x;
    return [{
      binding: fe.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: fe.Hk,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: fe.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: fe.volume,
      resource: this.volumeView
    }, {
      binding: fe.sampler,
      resource: this.volumeSampler
    }, {
      binding: fe.entities,
      resource: {
        buffer: null !== (ee = null === (Me = this.entities) || void 0 === Me ? void 0 : Me.frameBuffer) && void 0 !== ee ? ee : this.entityStandIn
      }
    }, {
      binding: fe.entityGrids,
      resource: {
        buffer: null !== (Pe = null === (Be = this.entities) || void 0 === Be ? void 0 : Be.gridBuffer) && void 0 !== Pe ? Pe : this.entityStandIn
      }
    }]
  }
  prepare(ee, Me, Pe) {
    var Be;
    this.entitiesThisFrame = !1;
    const fe = null !== (Be = null === Pe || void 0 === Pe ? void 0 : Pe.sunShadowReach()) && void 0 !== Be ? Be : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!Pe || !fe.sunShadow && !fe.airShadow) return void(this.volumeHolds = null);
    if (ee.nK.KK !== aP) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${ee.nK.KK}; everything is lit.`)));
    const Ee = this.start(ee);
    this.casters.update(ee.EK, ee.EK.Ai.length);
    const Ne = ee.Wk;
    for (let ke = 0; ke < 3; ke++) this.eye[ke] = Me[ke] + Ne[ke];
    const Qe = (0, SB.B)(this.eye);
    this.staleNear = Qe;
    const Fe = ee.nK.Jm;
    Ee.update(this.eye, ((ee, Me, Pe) => Fe.Xm(ee, Me, Pe)), 1);
    const ge = (0, SB.u)(Pe.sunDirection()),
      Ue = Ee.eyeChunk,
      Ke = this.uniformInts;
    for (let ke = 0; ke < 3; ke++) Ke[ke] = Ue[ke], Ke[4 + ke] = Qe[ke];
    this.entitiesThisFrame = null !== this.entities && fe.sunShadow, this.entitiesThisFrame && dB(this.uniformFloats, 8, Me, ge), null !== this.volumeHolds && (this.castersWritten || nU(ge, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(Qe, ge, Ue)
  }
  markStale(ee) {
    const Me = this.staleNear,
      Pe = aP,
      Be = [ee.i * Pe, ee.j * Pe, ee.k * Pe];
    for (let Ee = 0; Ee < 3; Ee++)
      if (Be[Ee] + Pe <= Me[Ee] - Pe || Be[Ee] >= Me[Ee] + SB.t[Ee] + Pe) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const fe = this.stale;
    for (let Ee = 0; Ee < fe.length; Ee += 4)
      if (fe[Ee] === ee.i && fe[Ee + 1] === ee.j && fe[Ee + 2] === ee.k) return void(fe[Ee + 3] = this.swept);
    if (16 === fe.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    fe.push(ee.i, ee.j, ee.k, this.swept)
  }
  writeStale() {
    const ee = this.swept,
      Me = this.stale;
    this.staleAll && ee - this.staleAllSwept >= SB.h && (this.staleAll = !1, Me.length = 0);
    let Pe = 0;
    for (let fe = 0; fe < Me.length; fe += 4)
      if (ee - Me[fe + 3] < SB.h) {
        for (let ee = 0; ee < 4; ee++) Me[Pe + ee] = Me[fe + ee];
        Pe += 4
      } Me.length = Pe;
    const Be = this.uniformInts;
    Be[3] = this.staleAll ? 5 : Pe / 4;
    for (let fe = 0; fe < 4; fe++)
      for (let ee = 0; ee < 3; ee++) Be[16 + 4 * fe + ee] = 4 * fe < Pe ? Me[4 * fe + ee] * aP : 0
  }
  writeUniform() {
    const ee = this.uniformInts;
    let Me = this.uniformWritten;
    if (Me) {
      let Pe = !0;
      for (let Be = 0; Be < ee.length && Pe; Be++) Pe = ee[Be] === Me[Be];
      if (Pe) return
    }
    Me ??= this.uniformWritten = new Int32Array(ee.length), Me.set(ee), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(ee) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, ee)
  }
  computeVolume(ee, Me, Pe) {
    const Be = this.buildVolumePass();
    if (!Be) return void(this.volumeHolds = null);
    const fe = (0, SB.y)(this.volumeHolds, ee);
    this.volumeHolds = ee;
    const Ee = 1 === fe.length && fe[0].size.every(((ee, Me) => ee === SB.t[Me])),
      Ne = this.sweptChunk,
      Qe = this.sweptLight,
      Fe = Me[0] !== Qe[0] || Me[1] !== Qe[1] || Me[2] !== Qe[2],
      ge = Pe[0] !== Ne[0] || Pe[1] !== Ne[1] || Pe[2] !== Ne[2],
      Ue = Fe && nU(Me, Qe);
    if ((Ee || this.written || ge || Ue) && (this.fastLeft = SB.h), Ee || this.written || Fe || ge) {
      this.written = !1;
      for (let ee = 0; ee < 3; ee++) Ne[ee] = Pe[ee], Qe[ee] = Me[ee];
      this.sweepLeft = Ee ? 0 : SB.h
    }
    if (Ee ? this.swept += SB.h : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, fe.push(...(0, SB.C)(ee, this.slice)), this.slice = (this.slice + 1) % SB.h, this.swept++), 0 === fe.length) return;
    const Ke = (0, SB.E)(this.workData, Me, fe);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const ke = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      ie = ke.beginComputePass({
        label: "sun-shadow-volume"
      });
    ie.setPipeline(Be.pipeline), ie.setBindGroup(DB.group, Be.bindGroup), ie.dispatchWorkgroups(Math.ceil(Ke / SB.l)), ie.end(), this.device.queue.submit([ke.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const ee = DB,
      Me = GPUShaderStage.COMPUTE,
      Pe = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: ee.uniform,
          visibility: Me,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: ee.Hk,
          visibility: Me,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ee.special,
          visibility: Me,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ee.work,
          visibility: Me,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: ee.volume,
          visibility: Me,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      Be = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: Pe,
        entries: [{
          binding: ee.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: ee.Hk,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: ee.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: ee.work,
          resource: {
            buffer: this.work
          }
        }, {
          binding: ee.volume,
          resource: this.volumeView
        }]
      });
    return this.device.createComputePipelineAsync({
      label: "sun-shadow-volume",
      layout: this.device.createPipelineLayout({
        label: "sun-shadow-volume",
        bindGroupLayouts: [Pe]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: bB()
        }),
        entryPoint: "main"
      }
    }).then((ee => {
      this.volumePass = {
        pipeline: ee,
        bindGroup: Be
      }
    }), (ee => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(ee)}`)
    })), null
  }
  start(ee) {
    if (this.window) return this.window;
    const Me = (ee, Me) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * ee, Me)
    };
    this.casters = new ZU(((ee, Pe) => {
      this.castersWritten = !0, Me(ee, Pe)
    }), AU);
    const Pe = new DU(this.casters, ((ee, Me) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * ee, Me)
    }), Me);
    Pe.encoded = ee => {
      this.markStale(ee)
    };
    const Be = ee => {
      Pe.chunkAdded(ee)
    };
    return ee.nK.on("chunkAdded", Be), this.stopWindow = () => {
      ee.nK.removeListener("chunkAdded", Be)
    }, this.window = Pe, Pe
  }
}
var oU = Pe(41304),
  wU = Pe(41309);
const JU = 0,
  XU = 3,
  lU = 4,
  GU = 5;

function VU(ee, Me, Pe, Be) {
  ee.drawOffset(Me, Be + JU), Me[Be + XU] = ee.drawTime(), Pe[Be + lU] = ee.ring.drawStart(), Pe[Be + GU] = ee.ring.drawCount()
}
const yU = `\n${If}\n\nconst MAX_STOPS = ${wU.b}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${wU.b/4}>,\n\tcolor1: array<vec4f, ${wU.b}>,\n\tcolor2: array<vec4f, ${wU.b}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${wU.b}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${wU.b}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var LU = Pe(55274);
class CU {
  constructor(ee, Me, Pe, Be) {
    this.device = ee, this.system = Me, this.frameIndex = Pe, this.bindings = Be, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, LU.g)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (ee, Me) => {
      this.device.queue.writeBuffer(this.ring, ee * wU.d * 4, this.system.ring.records, ee * wU.d, (Me - ee) * wU.d)
    };
    const {
      name: fe
    } = Me;
    this.ring = ee.createBuffer({
      label: `particles-${fe}`,
      size: Me.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = ee.createBuffer({
      label: `particles-uniforms-${fe}`,
      size: 4 * wU.l,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(ee) {
    const Me = (0, LU.d)(this.system, this.uniformBits, ee);
    Me && (this.uniformBits = Me, this.device.queue.writeBuffer(this.uniforms, 0, Me))
  }
  bind() {
    const {
      system: ee
    } = this, Me = this.texture;
    (0, LU.j)(ee, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${ee.name}`,
      size: [wU.h, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * wU.h
    }, [wU.h, 1]));
    const Pe = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === Me.view && this.boundSampler === Me.sampler && this.boundRamp === Pe || (this.boundView = Me.view, this.boundSampler = Me.sampler, this.boundRamp = Pe, this.bindGroup = this.device.createBindGroup({
      label: `particles-${ee.name}`,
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
        resource: Me.sampler
      }, {
        binding: 3,
        resource: Me.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: Pe
      }]
    }))
  }
  destroy() {
    var ee;
    this.ring.destroy(), this.uniforms.destroy(), null === (ee = this.ramp) || void 0 === ee || ee.destroy()
  }
}
class WU {
  constructor(ee, Me) {
    this.device = ee, this.resources = Me, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, JM.d)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (ee, Me) => (this.bindTarget(Me), {
        renderable: this.renderable,
        pipeline: aM(this.device, Me),
        draw: ee => Me === this.preparedTarget ? this.draw(ee) : 0
      })
    }
  }
  rebind(ee) {
    this.device = ee, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [Me, Pe] of this.systems) {
      const Be = new CU(ee, Me, Pe.frameIndex, this.bindings),
        fe = Me.ring.drawCount();
      fe > 0 && Be.upload(0, fe), this.systems.set(Me, Be)
    }
  }
  build() {
    const {
      device: ee
    } = this, Me = ee.createBindGroupLayout({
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
    this.frameLayout = ee.createBindGroupLayout({
      label: "particles-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "uniform",
          hasDynamicOffset: !0
        }
      }]
    }), this.pipelineLayout = ee.createPipelineLayout({
      bindGroupLayouts: [DM(ee), Me, this.frameLayout]
    }), this.module = ee.createShaderModule({
      label: "particles",
      code: yU
    });
    const Pe = ee.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    ee.queue.writeTexture({
      texture: Pe
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: Me,
      rampSampler: ee.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: Pe.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get Ege() {
    return this.systems.size
  }
  reset() {
    for (const ee of this.systems.keys()) ee.reset()
  }
  describePendingWork() {
    return (0, oU.h)(this.systems.keys(), "Lite")
  }
  aY(ee, Me) {
    const Pe = new oU.d(ee, Me, this);
    return this.systems.set(Pe, new CU(this.device, Pe, this.allocateFrameIndex(), this.bindings)), Pe
  }
  QPe(ee, Me) {
    for (const Pe of this.systems.keys()) Pe.QPe(ee, Me)
  }
  canDraw(ee) {
    const Me = this.systems.get(ee),
      Pe = ee.texture ? this.resources.boundTexture(ee.texture) : null;
    if (!Me || !Pe || !this.targetPipelines) return !1;
    if (Me.texture = Pe, Me.pipelines.length = 0, !fM(ee.blendMode)) return this.warnOnce(`blend:${ee.blendMode}`, `particle blend mode ${ee.blendMode} is not drawn (${ee.name})`), !0;
    const Be = (0, qe.j)(ee.blendMode);
    for (const fe of Be) {
      const ee = this.pipelineFor(fe);
      if (!1 === ee) return Me.pipelines.length = 0, !0;
      ee && Me.pipelines.push(ee)
    }
    return Me.pipelines.length === Be.length
  }
  disposeStopped(ee) {
    ee.dispose()
  }
  remove(ee) {
    const Me = this.systems.get(ee);
    Me && (this.systems.delete(ee), Me.destroy(), this.freeFrameIndices.push(Me.frameIndex))
  }
  prepare(ee) {
    const Me = ee.animationRatio || 1;
    oM(this.renderable._worldCenter, ee, vM), this.preparedTarget = this.target, this.draws.length = 0;
    let Pe = 0;
    for (const Be of this.systems.values()) {
      const ee = Be.system;
      if (!ee.animateIfActive(Me)) continue;
      if (ee.ring.takeUploads(Be.upload), !ee.hasLiveParticles() || 0 === Be.pipelines.length) continue;
      Be.writeUniforms(this.warnOnce), Be.bind();
      const fe = 64 * Be.frameIndex;
      Be.count = ee.ring.drawCount(), VU(ee, this.frameData, this.frameBits, fe), Pe = Math.max(Pe, fe + 64), this.draws.push(Be)
    }
    Pe > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, Pe)
  }
  draw(ee) {
    let Me = 0,
      Pe = null;
    for (const Be of this.draws) {
      ee.setBindGroup(1, Be.bindGroup), ee.setBindGroup(2, this.frameBindGroup, [256 * Be.frameIndex]);
      for (const fe of Be.pipelines) fe !== Pe && (ee.setPipeline(fe), Pe = fe), ee.draw(4, Be.count), Me++
    }
    return Me
  }
  bindTarget(ee) {
    this.target = ee;
    const Me = `${ee._colorFormat}|${ee._depthStencilFormat}|${ee._depthCompare}|${ee._sampleCount}`;
    let Pe = this.pipelines.get(Me);
    Pe || (Pe = new Map, this.pipelines.set(Me, Pe)), this.targetPipelines = Pe
  }
  pipelineFor(ee) {
    var Me;
    const Pe = this.targetPipelines,
      Be = Pe.get(ee);
    if (void 0 !== Be) return Be;
    Pe.set(ee, null);
    const fe = this.target,
      Ee = ee === qe.c,
      Ne = null !== (Me = fe._depthCompare) && void 0 !== Me ? Me : bM,
      {
        device: Qe
      } = this;
    return Qe.createRenderPipelineAsync({
      label: `particles-${ee}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: uM({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: Ee ? 1 : 0
        }
      }, fe, EM((0, qe.h)(ee))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: fe._depthStencilFormat ? {
        format: fe._depthStencilFormat,
        depthCompare: Ne,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: fe._sampleCount
      }
    }).then((Me => {
      Pe.set(ee, Me)
    }), (Me => {
      Pe.set(ee, !1), console.error("Lite particle pipeline failed", Me), UM(Qe, "particles", `blend-${ee}`, Me)
    })), null
  }
  allocateFrameIndex() {
    const ee = this.freeFrameIndices.pop();
    if (void 0 !== ee) return ee;
    const Me = this.nextFrameIndex++;
    if (64 * (Me + 1) > this.frameData.length) {
      const ee = new Float32Array(2 * this.frameData.length);
      ee.set(this.frameData), this.frameData = ee, this.frameBits = new Uint32Array(ee.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return Me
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
class YU {
  constructor(ee, Me, Pe, Be, fe) {
    this.lite = ee, this.canvas = Me, this.info = Pe, this.resources = fe, this.XEe = !1, this.needPOTTextures = !1, this.iMe = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = Me.width, this.renderHeight = Me.height, this.caps = {
      maxTextureSize: Be.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: Be.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(ee) {
    this.lite = ee, (0, We.l)(ee, this.renderWidth, this.renderHeight)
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
  setSize(ee, Me) {
    if (this.renderWidth === ee && this.renderHeight === Me) return !1;
    const Pe = this.renderWidth,
      Be = this.renderHeight;
    this.renderWidth = ee, this.renderHeight = Me;
    const fe = this.lite;
    if (null === fe) return !0;
    try {
      (0, We.l)(fe, ee, Me)
    } catch (Ee) {
      if (Ee instanceof DOMException && "InvalidStateError" === Ee.name) {
        this.renderWidth = Pe, this.renderHeight = Be;
        try {
          (0, We.l)(fe, Pe, Be)
        } catch {
          this.canvas.width = Pe, this.canvas.height = Be
        }
        return console.warn("WebGPU could not allocate render targets for resize", ee, Me, Ee.message), !1
      }
      throw Ee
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
  mJ() {
    const ee = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : ee - this.lastFrameTime, this.lastFrameTime = ee
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(ee, Me) {
    const Pe = document.createElement("canvas");
    return Pe.width = ee, Pe.height = Me, Pe
  }
  OMe(ee, Me) {
    var Pe;
    return null !== (Pe = this.resources.OMe.get(ee)) && void 0 !== Pe ? Pe : new kM(this.resources, ee, Me)
  }
  atlasArrays(ee) {
    return this.resources.atlasArrays(ee)
  }
}
class TU {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(ee) {
    this.fov = ee.fov, this.nearPlane = ee.near, this.farPlane = ee.far;
    const Me = ee.worldMatrix;
    for (let Pe = 0; Pe < 16; Pe++)
      if (this.worldMatrix[Pe] !== Me[Pe]) return this.worldMatrix.set(Me), void this.worldMatrixVersion++
  }
}
class xU {
  constructor(ee, Me, Pe, Be) {
    this.canvas = Me, this.options = Pe, this.hBe = void 0, this.backendName = "WebGPU (Lite)", this.lMe = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new TU, this.lastFrameTime = 0, this.engine = void 0, this.PO = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.SK = null, this.firstTerrain = null, this.trialFrames = 0, this.install(ee);
    const {
      resources: fe,
      meshes: Ee
    } = ee;
    this.resources = fe, this.particles = ee.particles, this.hBe = new YU(ee.engine, Me, Be, ee.device.limits, fe), (0, Ae.x)({
      Gg: ee => {
        Je(ee) && fe.textureSlot(ee)
      },
      loaded: ee => Je(ee) ? fe.textureLoaded(ee) : null,
      canvasUpdated: (ee, Me, Pe) => {
        Je(ee) && fe.canvasUpdated(ee, Me, Pe)
      }
    }), this.lMe = Ee.lMe, this.modelMeshes = Ee.modelMeshes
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
  install(ee) {
    this.engine = ee.engine, this.PO = ee.PO, this.sceneTask = ee.sceneTask, this.device = ee.device, this.liteTerrain = ee.terrain, this.meshes = ee.meshes, this.sunShadow = ee.sunShadow, this.shaderPackSky = ee.shaderPackSky;
    const Me = new xe(ee.device.lost);
    this.refusals = Me, Me.deviceLost.then((() => {
      var Me;
      Me = ee.device, FM.add(Me)
    })), ee.PO.camera = this.camera
  }
  async rebuild() {
    var ee, Me, Pe, Be, fe;
    const Ee = await pU();
    this.halted = !0, this.liteTerrain.retire(), null === (ee = this.sunShadow) || void 0 === ee || ee.dispose(), this.hBe.detach();
    try {
      (0, Ye.c)(this.engine)
    } catch (Ue) {
      console.warn("Lite: disposing the lost device's engine threw", Ue)
    }
    const Ne = {
        width: this.hBe.renderWidth,
        height: this.hBe.renderHeight
      },
      Qe = await cU(this.canvas, this.options, Ne, Ee),
      Fe = SM(Qe),
      ge = jU(Fe);
    try {
      this.resources.rebind(Qe, Fe), this.particles.rebind(Fe), this.lMe.dropSteady();
      const ee = {
          resources: this.resources,
          particles: this.particles,
          lMe: this.lMe,
          modelMeshes: this.modelMeshes
        },
        Me = await sU(Qe, Fe, this.options, ee),
        Pe = ge();
      if (null !== Pe) throw new Error(`WebGPU device lost while Lite was rebuilding (${Pe.reason}): ${Pe.message}`);
      const {
        r: Be,
        g: fe,
        b: Ee
      } = this.PO.clearColor;
      this.install(Me), this.setClearColour(Be, fe, Ee), this.hBe.rebind(Qe)
    } catch (Ue) {
      throw Fe.destroy(), Ue
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (Me = this.SK) || void 0 === Me || Me.resize(), null === (Pe = this.SK) || void 0 === Pe || null === (Be = Pe.Ik) || void 0 === Be || null === (fe = Be.OJ) || void 0 === fe || fe.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((ee, Me) => {
      this.firstTerrain = {
        drawn: ee,
        failed: Me
      }
    }))
  }
  get castsEntitySunShadows() {
    var ee, Me;
    return null !== (ee = null === (Me = this.sunShadow) || void 0 === Me ? void 0 : Me.tracesEntities) && void 0 !== ee && ee
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(ee) {
    this.SK = ee, this.modelMeshes.attach(ee.model, ee.sceneMirror);
    const Me = ee.PO;
    this.setClearColour(Me.clearColor.r, Me.clearColor.g, Me.clearColor.b), Me.draw = () => {
      this.drawFrame(ee, Me)
    }
  }
  get mK() {
    return !this.refusals.lost && !this.halted
  }
  render(ee) {
    if (this.mK) {
      try {
        this.hBe.mJ(), ee.PO.render()
      } catch (Me) {
        throw this.refusals.frameFailed(Me), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(Me), this.firstTerrain = null), Me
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
    var ee, Me, Pe, Be;
    const fe = [...this.particles.describePendingWork(), ...null !== (ee = null === (Me = this.sunShadow) || void 0 === Me ? void 0 : Me.describePendingWork()) && void 0 !== ee ? ee : []],
      Ee = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (Pe = this.terrain.sceneDepth) && void 0 !== Pe && Pe.compiling ? 1 : 0) + (null !== (Be = this.terrain.shadowMask) && void 0 !== Be && Be.compiling ? 1 : 0);
    Ee > 0 && fe.push(`${Ee} Lite pipelines compiling`);
    const Ne = this.terrain.buffersAwaitingVerdict;
    Ne > 0 && fe.push(`${Ne} Lite terrain buffers awaiting their out-of-memory verdict`);
    const Qe = this.resources.texturesLoading;
    return Qe > 0 && fe.push(`${Qe} Lite textures loading`), fe
  }
  prepareTexture(ee) {
    return null !== this.resources.boundTexture(ee) || this.resources.textureFailed(ee)
  }
  drawFrame(ee, Me) {
    var Pe, Be, fe, Ee, Ne, Qe, Fe;
    const ge = og(ee);
    this.camera.copyFromView(ge), this.setClearColour(ge.clearColour[0], ge.clearColour[1], ge.clearColour[2]), null === (Pe = this.sunShadow) || void 0 === Pe || Pe.prepare(ee.Ik, ge.eye, null !== (Be = ee.Ik.rd) && void 0 !== Be ? Be : null), this.shaderPackSky.prepare(ge, ee.model.earthSky, ee.model.skyCube, null !== (fe = ee.Ik.rd) && void 0 !== fe ? fe : null), this.terrain.prepare(ee, ge), null === (Ee = this.terrain.sceneDepth) || void 0 === Ee || Ee.setPlanes(ge.near, ge.far), null === (Ne = this.terrain.shadowMask) || void 0 === Ne || Ne.prepare(ge), kg(this.sceneTask), this.meshes.prepare(Me, ge, ee.model.earthSky, null !== (Qe = ee.Ik.rd) && void 0 !== Qe ? Qe : null), this.particles.prepare(ge);
    const Ue = performance.now();
    this.resources.flushUploads(), null === (Fe = this.sunShadow) || void 0 === Fe || Fe.traceEntities(this.meshes);
    try {
      (0, We.k)(this.engine, this.lastFrameTime > 0 ? Ue - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = Ue, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(Ue), this.firstTerrain = null)
  }
  setClearColour(ee, Me, Pe) {
    const Be = this.PO.clearColor;
    Be.r = ee, Be.g = Me, Be.b = Pe, Be.a = 1
  }
}

function HU(ee) {
  const Me = {};
  for (const Pe in ee.limits) {
    const Be = ee.limits[Pe];
    "number" === typeof Be && (Me[Pe] = Be)
  }
  return Me
}
const qU = "WebGPU device lost while Lite was starting";
async function zU(ee, Me) {
  const Pe = await pU(),
    Be = Pe.info,
    fe = {
      vendor: (null === Be || void 0 === Be ? void 0 : Be.vendor) || "unknown vendor",
      renderer: (null === Be || void 0 === Be ? void 0 : Be.architecture) || "unknown renderer",
      version: (null === Be || void 0 === Be ? void 0 : Be.description) || "unknown version"
    };
  ee.style.background = "black";
  const Ee = await cU(ee, Me, Me.bufferSize, Pe),
    Ne = SM(Ee),
    Qe = jU(Ne);
  try {
    const Pe = new xU(await sU(Ee, Ne, Me, null), ee, Me, fe),
      Be = Qe();
    if (null !== Be) {
      const {
        reason: ee,
        message: Me
      } = Be;
      throw Object.assign(new Error(`${qU} (${ee}): ${Me}`), {
        fallbackReason: qU
      })
    }
    return Pe
  } catch (Fe) {
    throw Ne.destroy(), null === Qe() ? Fe : (0, Kg.g)(Fe, "device")
  }
}
async function pU() {
  const ee = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!ee) throw (0, Kg.g)(new Error("No WebGPU adapter"), "no_adapter");
  return ee
}
async function cU(ee, Me, Pe, Be) {
  let fe;
  try {
    fe = await (0, We.f)(ee, {
      msaaSamples: Me.YC ? 4 : 1,
      requiredLimits: HU(Be),
      alphaMode: "premultiplied"
    })
  } catch (Ne) {
    throw (0, Kg.g)(Ne, "#47" === (null === (Ee = Ne) || void 0 === Ee ? void 0 : Ee.message) ? "no_adapter" : "device")
  }
  var Ee;
  return null !== Pe && (0, We.l)(fe, Pe.width, Pe.height), fe
}

function jU(ee) {
  let Me = null;
  return ee.lost.then((ee => {
    Me = ee, console.error(`WebGPU device lost (${ee.reason}): ${ee.message}`)
  })), () => Me
}
async function sU(ee, Me, Pe, Be) {
  var fe, Ee;
  let {
    sceneDepth: Ne,
    sunShadow: Qe
  } = Pe;
  const Fe = (0, Te.d)(ee),
    ge = null !== (fe = null === Be || void 0 === Be ? void 0 : Be.resources) && void 0 !== fe ? fe : new Fg(ee, Me),
    Ue = new KU(Me),
    Ke = new HF(Me, ge, (ee => function(ee, Me) {
      for (const Be of rM(ee)) {
        var Pe;
        if (Be._targetSignature === Me) return null !== (Pe = Be._sceneBG) && void 0 !== Pe ? Pe : null
      }
      return null
    }(Fe, ee)), null === Be || void 0 === Be ? void 0 : Be.lMe, null === Be || void 0 === Be ? void 0 : Be.modelMeshes),
    ke = null !== (Ee = null === Be || void 0 === Be ? void 0 : Be.particles) && void 0 !== Ee ? Ee : new WU(Me, ge);
  for (const Oe of function(ee, Me, Pe) {
      return [Me.opaqueRenderable, ee.opaqueRenderable, ee.skyLastRenderable, Pe.renderable, Me.transparentRenderable, ee.transparentRenderable, ee.frontRenderable]
    }(Ke, Ue, ke)) ZM(Fe, Oe);
  ! function(ee, Me) {
    ee._prePasses.push({
      execute: ee => (Me(ee), 0)
    })
  }(Fe, (ee => {
    Ke.encodeEarthSkyLut(ee)
  }));
  const ie = function(ee) {
    for (const Me of rM(ee))
      if ("PO" === Me.name) return Me;
    throw new Error("Lite: the scene has no render task named scene")
  }(Fe);
  Ne && Ue.installSceneDepth(ie, ee);
  const de = Qe ? new aU(Me, Qe.entities) : null;
  Ue.sunShadow = de, de && null !== Qe && void 0 !== Qe && Qe.entities && (Ue.shadowMask = new Hg(Me, ie, ee, Ue)), Ke.sunShadow = de;
  const me = new OQ(Me, ge);
  return Ue.shaderPackSky = me, Ke.shaderPackSky = me, await (0, Te.h)(Fe), {
    engine: ee,
    PO: Fe,
    sceneTask: ie,
    device: Me,
    terrain: Ue,
    meshes: Ke,
    sunShadow: de,
    shaderPackSky: me,
    resources: ge,
    particles: ke
  }
}
}, 38744: (ee, Me, Pe) => {
  Pe.d(Me, {
    B: () => Fe,
    D: () => Ne,
    E: () => Ze,
    F: () => Oe,
    H: () => Re,
    J: () => ue,
    b: () => fe,
    d: () => Be,
    e: () => me,
    g: () => ie,
    k: () => Se,
    n: () => Ue,
    r: () => Ke,
    t: () => Ee,
    u: () => ge,
    x: () => Qe
  });
  const Be = 3,
    fe = 0,
    Ee = 1,
    Ne = 2,
    Qe = {
      uniform: 3,
      Hk: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    Fe = 10,
    ge = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    Ue = {
      texture: 14,
      sampler: 15
    },
    Ke = 256,
    ke = "BloxdPackInputs",
    ie = "bloxdPackInputs",
    de = [{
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
    me = 80;

  function Oe() {
    const ee = de.map((ee => {
        let {
          name: Me,
          type: Pe
        } = ee;
        return `    ${Me}: ${Pe},\n`
      })).join(""),
      Me = `@group(${Be})`,
      Pe = Ue;
    return `struct ${ke} {\n${ee}}\n${Me} @binding(${fe}) var<uniform> ${ie}: ${ke};\n${Me} @binding(${Pe.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Me} @binding(${Pe.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function Re() {
    const ee = new Uint8Array(Ke * Ke * 4);
    for (let Me = 0; Me < ee.length; Me++) {
      let Pe = Me ^ Me >>> 16;
      Pe = Math.imul(Pe, 2146121005), Pe ^= Pe >>> 15, Pe = Math.imul(Pe, 2221713035), ee[Me] = (Pe ^ Pe >>> 16) >>> 24
    }
    return ee
  }

  function ue(ee, Me) {
    const Pe = new DataView(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, me),
      [Be, fe, Ee, Ne, Qe, Fe] = de;
    Pe.setFloat32(Be.offset, Me.seconds, !0), Pe.setUint32(fe.offset, Me.lit ? 1 : 0, !0);
    for (let ge = 0; ge < 3; ge++) Pe.setInt32(Ee.offset + 4 * ge, Me.renderOffset[ge], !0), Pe.setFloat32(Ne.offset + 4 * ge, Me.sunDirection[ge], !0), Pe.setFloat32(Qe.offset + 4 * ge, Me.eyePosition[ge], !0), Pe.setFloat32(Fe.offset + 4 * ge, Me.shadowDirection[ge], !0)
  }

  function Ze(ee) {
    const Me = new Uint32Array(Math.max(1, ee.length));
    return ee.forEach(((ee, Pe) => {
      let {
        id: Be,
        rotation: fe
      } = ee;
      Me[Pe] = 65535 & Be | (3 & fe) << 16
    })), Me
  }
  const Se = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);