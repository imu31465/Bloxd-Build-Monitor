export const id = 277;
export const ids = [277];
export const modules = {
  57435: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ne,
      e: () => ne,
      i: () => Re,
      j: () => re
    });
    var le = je(41040),
      Me = je(42697),
      ae = je(42693);

    function Re(ee, Qe, je, le) {
      const Me = ae.p;
      Qe.fill(0), ee.gravity.toArray(Qe, Me.gravity), ee.colorDead.toArray(Qe, Me.colorDead), je[Me.ramp] = ee.useRampGradients ? 1 : 0;
      const Re = ee.getColorGradients(),
        ne = ie(ee, Re, "colour", le);
      je[Me.colorCount] = ne;
      for (let ae = 0; ae < ne; ae++) {
        var Ye;
        const ee = Re[Ae(Re, ae)];
        Qe[Me.colorPositions + ae] = ee.gradient, ee.color1.toArray(Qe, Me.color1 + 4 * ae), (null !== (Ye = ee.color2) && void 0 !== Ye ? Ye : ee.color1).toArray(Qe, Me.color2 + 4 * ae)
      }
      const re = ee.getVelocityGradients(),
        oe = ie(ee, re, "TN", le);
      je[Me.velocityCount] = oe;
      for (let ae = 0; ae < oe; ae++) me(Qe, Me.TN + 4 * ae, re[Ae(re, ae)]);
      const Ke = ee.useRampGradients ? ee.getColorRemapGradients() : null,
        we = ie(ee, Ke, "colour remap", le);
      je[Me.remapCount] = we;
      for (let ae = 0; ae < we; ae++) me(Qe, Me.remap + 4 * ae, Ke[Ae(Ke, ae)])
    }

    function ne() {
      return {
        key: [],
        texels: new Uint8Array(4 * ae.h)
      }
    }
    const Ye = [];

    function re(ee, Qe) {
      return oe(ee, Ye), !Pe(Ye, Qe.key) && (Qe.key.length = 0, Qe.key.push(...Ye), Qe.key.length > 0 && function(ee, Qe) {
        for (let je = 0; je < ae.h; je++) Me.h.GetCurrentGradient(je / ae.h, ee, ((ee, Qe, je) => {
          le.Color3.LerpToRef(ee.color, Qe.color, je, Ke)
        })), Qe[4 * je] = 255 * Ke.r, Qe[4 * je + 1] = 255 * Ke.g, Qe[4 * je + 2] = 255 * Ke.b, Qe[4 * je + 3] = 255
      }(ee.getRampGradients(), Qe.texels), !0)
    }

    function oe(ee, Qe) {
      Qe.length = 0;
      const je = ee.useRampGradients ? ee.getRampGradients() : null;
      if (null !== je && void 0 !== je && je.length) {
        Qe.push(je.length);
        for (const ee of je) Qe.push(ee.gradient, ee.color.r, ee.color.g, ee.color.b)
      }
    }
    const Ke = new le.Color3;

    function ie(ee, Qe, je, le) {
      return Qe ? Qe.length > ae.b ? (le(`particleStops:${je}`, `GPU particles use the first 2 and last ${ae.b-2} of more than ${ae.b} ${je} gradient stops (${ee.name})`), ae.b) : Qe.length : 0
    }

    function Ae(ee, Qe) {
      return Qe < 2 || ee.length <= ae.b ? Qe : ee.length - ae.b + Qe
    }
    const we = new Float32Array(ae.l),
      fe = new Uint32Array(we.buffer);

    function Ne(ee, Qe, je) {
      return Re(ee, we, fe, je), Qe && Pe(fe, Qe) ? null : fe.slice()
    }

    function Pe(ee, Qe) {
      if (ee.length !== Qe.length) return !1;
      for (let je = 0; je < ee.length; je++)
        if (ee[je] !== Qe[je]) return !1;
      return !0
    }

    function me(ee, Qe, je) {
      var le;
      ee[Qe] = je.gradient, ee[Qe + 1] = je.factor1, ee[Qe + 2] = null !== (le = je.factor2) && void 0 !== le ? le : je.factor1
    }
  },
  45572: (ee, Qe, je) => {
    function le(ee, Qe, je) {
      const le = Qe * Qe * 4,
        Me = ee[0].layers,
        ae = Me * (ee.length - 1) + ee[ee.length - 1].layers,
        Re = new Uint8Array(ae * le);
      ee.forEach(((Qe, je) => {
        const ae = je + 1 < ee.length ? Math.min(Qe.layers, Me) : Qe.layers;
        Re.set(new Uint8Array(Qe.pixels.buffer, Qe.pixels.byteOffset, ae * le), je * Me * le)
      }));
      const ne = Math.max(1, Math.min(ae, je || ae));
      if (ne === ae) return [{
        pixels: Re,
        layers: ae
      }];
      const Ye = [];
      for (let re = 0; re < ae; re += ne) {
        const ee = Math.min(ae, re + ne);
        Ye.push({
          pixels: Re.slice(re * le, ee * le),
          layers: ee - re
        })
      }
      return Ye
    }
    je.d(Qe, {
      c: () => le,
      f: () => ae
    });
    const Me = new WeakMap;

    function ae(ee, Qe, je) {
      var le, ae;
      const Re = null !== (le = Me.get(ee)) && void 0 !== le ? le : new Map;
      Me.set(ee, Re);
      const ne = null !== (ae = Re.get(Qe[0])) && void 0 !== ae ? ae : [];
      Re.set(Qe[0], ne);
      const Ye = ne.find((ee => ee.urls.length === Qe.length && ee.urls.every(((ee, je) => ee === Qe[je]))));
      if (Ye) return Ye.built;
      const re = {
        urls: [...Qe],
        built: je()
      };
      return ne.push(re), re.built.catch((() => {
        ne.splice(ne.indexOf(re), 1)
      })), re.built
    }
  },
  57433: (ee, Qe, je) => {
    function le() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Qe = new Set;
      return (je, le) => {
        Qe.has(je) || (Qe.add(je), console.warn(ee + le))
      }
    }
    je.d(Qe, {
      c: () => le
    })
  },
  57479: (ee, Qe, je) => {
    je.d(Qe, {
      createLiteRendererAsync: () => Vo,
      liteBabylonBackend: () => Ie,
      setPipelineFailureHook: () => nQ
    });
    var le = je(41040),
      Me = je(41367),
      ae = je(41784),
      Re = je(41094),
      ne = je(41798);
    class Ye extends ne.d {
      constructor() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        super(...Qe), this.color = new le.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: Qe[0].yE().getUniqueId(),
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
    const re = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      oe = ee => 1 << re.indexOf(ee),
      Ke = oe("VERTEXCOLOR"),
      ie = oe("INSTANCES"),
      Ae = oe("THIN_INSTANCES"),
      we = oe("INSTANCESCOLOR"),
      fe = oe("FOG"),
      Ne = oe("LITE_FRONT_LAYER");

    function Pe(ee, Qe, je, le) {
      let Me = 0;
      return ee.isVerticesDataPresent("color") && (Me |= Ke), "none" !== Qe && (Me |= ie), "thin" === Qe && (Me |= Ae, ee.isVerticesDataPresent("instanceColor") && (Me |= we)), le.fogEnabled && ee.applyFog && 0 !== le.fogMode && (Me |= fe), je >= 1 && (Me |= Ne), Me
    }

    function me(ee, Qe) {
      ee.updateColor4("color", Qe.color, Qe.alpha)
    }
    var pe = je(41717),
      ce = je(41186);
    var ve = je(41113),
      Se = je(41069),
      he = je(41696),
      Ge = je(41708),
      Fe = je(41087),
      ge = je(41092),
      te = je(41099);
    const Be = Se.c.GLSL;
    class ze {
      constructor(ee, Qe) {
        this.name = ee, this.KN = Qe, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.sE = {
          addOnce: ee => {
            this.disposers.push(ee)
          }
        }, this.uniqueId = Qe.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      yE() {
        return this.KN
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
        return (0, Fe.Z)(this.model, ee.visibility, ee.hasVertexAlpha)
      }
      needAlphaTestingForMesh(ee) {
        return (0, Fe._)(this.model, ee.visibility, ee.hasVertexAlpha)
      }
      dispose() {
        (0, ce.k)(this);
        for (const ee of this.disposers.splice(0)) ee()
      }
      get model() {
        return (0, Fe.fb)(this)
      }
    }
    const Le = new WeakSet;

    function Te(ee) {
      return Le.has(ee)
    }

    function Ue(ee) {
      Le.add(ee)
    }
    const qe = {
      create: (ee, Qe) => ((0, ve.p)(ee, new ze(ee.name, Qe)), ge.b.defines()),
      write: () => {},
      addFeature: (ee, Qe) => {
        const je = ee.mirror;
        Qe.feature === Ge.g && Qe.state.dirLightCount > 0 && (ee.disableLighting = !0, (0, Fe.bb)(ee)), "BLOXD_LIGHTING" in Qe.defines && (0, ce.i)(je), Qe.feature === he.g && ((0, pe.l)(Qe.state, Be), function(ee, Qe) {
          const je = ee.yE().Dw();
          setTimeout((() => {
            je.atlasArrays(Qe.sources).then((je => {
              (0, pe.c)(ee, Qe, je.map((ee => ({
                atlas: ee,
                layers: ee.layers
              }))), je[0].layerWidth, Be)
            })).catch((ee => {
              console.error("Failed to build the atlas's texture arrays", ee)
            }))
          }))
        }(je, Qe.state))
      },
      texture: (ee, Qe, je) => {
        let {
          data: le,
          sets: Me
        } = je;
        var ae;
        (Ue(ee), le) && (ee.uvSet = null !== (ae = null === Me || void 0 === Me ? void 0 : Me.coordinatesIndex) && void 0 !== ae ? ae : 0, (0, ve.V)(ee.matrix, null !== Me && void 0 !== Me ? Me : {}))
      },
      cube: Ue,
      canvas: (ee, Qe, je) => {
        let {
          width: le,
          height: Me,
          mipmaps: ae,
          samplingMode: Re = te.h.trilinear,
          hasAlpha: ne = !1,
          wrap: Ye = te.c.clamp
        } = je;
        const re = function(ee) {
            return ee.getContext("2d", {
              willReadFrequently: !0
            }), ee
          }(ee.Dw().createCanvas(le, Me)),
          oe = new te.k("2d", {
            kind: "canvas",
            width: le,
            height: Me,
            canvas: re
          }, {
            samplingMode: Re,
            wrapU: Ye,
            wrapV: Ye,
            noMipmap: !ae,
            invertY: !0
          });
        return oe.hasAlpha = ne, Ue(oe), oe
      }
    };
    var Je = je(41208),
      We = je(40942);
    class Ce {
      constructor(ee, Qe, je) {
        this.engine = ee, this.clearColor = Qe, this.ambientColor = je, this.onBeforeRenderObservable = new We.e, this.onBeforeCameraRenderObservable = new We.e, this.onAfterRenderObservable = new We.e, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.pT = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      Dw() {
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
        const Qe = this.pending.indexOf(ee); - 1 !== Qe && this.pending.splice(Qe, 1)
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

    function ye() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const Ie = {
      Eae: ye,
      Aoe: (ee, Qe) => {
        const je = new Ce(ee.engine, le.e.FromArray(Qe.clearColor), le.Color3.FromArray(Qe.ambientColor));
        (0, Re.d)(qe, je), ee.KN = je,
          function(ee, Qe) {
            const je = Object.assign((0, Je.i)(ee, "camera"), {
              layerMask: 268435455
            });
            ee.model.nodes.setWorldSource(je.row, ee.model.view.worldMatrix), ee.camera = Qe.activeCamera = je
          }(ee, je), (0, Me.i)(ee, ((ee, Qe, je) => (0, ae.h)(ee, Qe, je, ne.d)))
      },
      roe: () => {},
      setBabylonFog: () => {},
      Noe: ye,
      coe: () => {},
      linesFromArrays: (ee, Qe, je) => (0, ae.h)(ee, Qe, je, Ye),
      iN: () => {},
      poe: ye
    };
    var He = je(57536),
      se = je(57541),
      be = je(57549);
    class de {
      constructor(ee) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const Qe = new Promise((ee => {
          this.refused = ee
        }));
        this.deviceLost = Promise.race([ee, Qe]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(ee) {
        (function(ee) {
          const {
            name: Qe,
            message: je
          } = null !== ee && void 0 !== ee ? ee : {};
          return "InvalidStateError" === Qe && "string" === typeof je && je.startsWith("GPUDevice.")
        })(ee) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: ee.message,
          framesRefused: !0
        }))
      }
    }
    var ke = je(45572),
      Oe = je(42714);

    function Xe(ee) {
      return Math.max(4, 4 * Math.ceil(ee / 4))
    }

    function xe(ee, Qe, je, le) {
      const Me = ee.createBuffer({
        label: le,
        size: Xe(Qe.byteLength),
        usage: je,
        mappedAtCreation: !0
      });
      return new Uint8Array(Me.getMappedRange(), 0, Qe.byteLength).set(new Uint8Array(Qe.buffer, Qe.byteOffset, Qe.byteLength)), Me.unmap(), Me
    }

    function Ee(ee, Qe) {
      return Math.floor(Math.log2(Math.max(ee, Qe))) + 1
    }

    function Ve(ee, Qe, je, le, Me, ae) {
      const Re = ee.createTexture({
          label: ae,
          size: {
            width: je,
            height: le,
            depthOrArrayLayers: Me
          },
          format: "rgba8unorm",
          mipLevelCount: Ee(je, le),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        ne = (Qe, je, le, ae) => {
          ee.queue.writeTexture({
            texture: Re,
            mipLevel: je
          }, Qe, {
            bytesPerRow: 4 * le,
            rowsPerImage: ae
          }, {
            width: le,
            height: ae,
            depthOrArrayLayers: Me
          })
        };
      ne(Qe, 0, je, le);
      let Ye = 1;
      for (const re of function*(ee, Qe, je, le) {
          let Me = ee,
            ae = Qe,
            Re = je;
          for (; ae > 1 || Re > 1;) {
            const ee = Math.max(1, ae >> 1),
              Qe = Math.max(1, Re >> 1),
              je = new Uint8Array(ee * Qe * le * 4),
              ne = 4 * ae;
            let Ye = 0;
            for (let re = 0; re < le; re++) {
              const le = re * ne * Re;
              for (let re = 0; re < Qe; re++) {
                const Qe = le + Math.min(2 * re, Re - 1) * ne,
                  oe = le + Math.min(2 * re + 1, Re - 1) * ne;
                for (let le = 0; le < ee; le++) {
                  const ee = 4 * Math.min(2 * le, ae - 1),
                    Re = 4 * Math.min(2 * le + 1, ae - 1);
                  for (let le = 0; le < 4; le++) je[Ye++] = Me[Qe + ee + le] + Me[Qe + Re + le] + Me[oe + ee + le] + Me[oe + Re + le] + 2 >> 2
                }
              }
            }
            yield {
              data: je,
              width: ee,
              height: Qe
            }, Me = je, ae = ee, Re = Qe
          }
        }(Qe, je, le, Me)) ne(re.data, Ye++, re.width, re.height);
      return Re
    }
    const ue = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function Ze(ee) {
      if (ee.startsWith("data:")) {
        const Qe = ee.search(/[;,]/);
        return `data:${Qe>5?ee.slice(5,Qe):""} URL of ${ee.length} characters`
      }
      return ee.length > 80 ? `${ee.slice(0,80)}...` : ee
    }
    async function De(ee) {
      const Qe = await fetch(ee);
      if (!Qe.ok) throw new Error(`${Ze(ee)}: ${Qe.status} ${Qe.statusText}`);
      return createImageBitmap(await Qe.blob(), ue)
    }
    async function eQ(ee) {
      const Qe = await De(ee),
        je = new OffscreenCanvas(Qe.width, Qe.height),
        le = je.getContext("2d", {
          willReadFrequently: !0
        });
      if (!le) throw new Error("No 2D context to decode an image");
      le.drawImage(Qe, 0, 0);
      const {
        data: Me
      } = le.getImageData(0, 0, Qe.width, Qe.height);
      return Qe.close(), {
        pixels: new Uint8Array(Me.buffer, Me.byteOffset, Me.byteLength),
        width: je.width,
        height: je.height
      }
    }

    function QQ(ee, Qe) {
      return (0, ke.f)(ee, Qe.urls, (async () => {
        const je = await Promise.all(Qe.urls.map((async (ee, je) => {
            var le, Me, ae, Re, ne;
            return null !== (Re = null !== (Me = null === (ae = Qe.pixels) || void 0 === ae ? void 0 : ae[je]) && void 0 !== Me ? Me : null, ne = Qe.layerWidth, le = null !== Re && void 0 !== Re && Re.byteLength && ne && Re.byteLength % (ne * ne * 4) === 0 ? {
              pixels: Re,
              layerWidth: ne,
              layers: Re.byteLength / (ne * ne * 4)
            } : null) && void 0 !== le ? le : await async function(ee) {
              const {
                pixels: Qe,
                width: je
              } = await eQ(ee);
              return {
                pixels: Qe,
                layerWidth: je,
                layers: Qe.byteLength / (je * je * 4)
              }
            }(ee)
          }))),
          le = je[0].layerWidth;
        return (0, ke.c)(je, le, ee.limits.maxTextureArrayLayers).map(((je, Me) => {
          let {
            pixels: ae,
            layers: Re
          } = je;
          return {
            texture: Ve(ee, ae, le, le, Re, `atlas-${Me}-${Ze(Qe.urls[0])}`),
            layerWidth: le,
            layers: Re
          }
        }))
      }))
    }
    const jQ = new Map([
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
      lQ = new Map([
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

    function MQ(ee) {
      for (const Qe of (0, Oe.j)(ee))
        if (!lQ.has((0, Oe.f)(Qe))) return !1;
      return !0
    }

    function aQ(ee) {
      const Qe = lQ.get(ee);
      if (!Qe) return null;
      const [je, le, Me] = Qe;
      return {
        srcFactor: jQ.get(je),
        dstFactor: jQ.get(le),
        operation: Me
      }
    }
    let RQ = null;

    function nQ(ee) {
      RQ = ee
    }
    const YQ = new WeakSet;

    function rQ(ee) {
      return YQ.has(ee)
    }

    function oQ(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var ae;
      rQ(ee) || (null === (ae = RQ) || void 0 === ae || ae(Qe, je, le, Me))
    }
    class KQ {
      constructor(ee) {
        this.resources = ee, this.matrixKey = {
          capacity: 0
        }, this.attributesKey = {
          capacity: 0
        }, this.inputs = Object.create(null);
        for (let Qe = 0; Qe < 4; Qe++) this.inputs[`world${Qe}`] = new wQ(this.matrixKey, 16 * Qe, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(ee, Qe) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, ee, !0), Qe && this.resources.vertexBufferCreated(this.attributesKey, Qe, !0)
      }
    }
    class iQ extends KQ {
      constructor(ee, Qe, je) {
        super(ee), this.mesh = Qe, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const le = this.inputs;
        let Me = 0;
        for (const {
            size: Re
          }
          of je) Me += Re;
        for (const {
            name: Re,
            offset: ne,
            size: Ye,
            type: re
          }
          of je) le[Re] = new wQ(this.attributesKey, 4 * ne, 4 * Me, Ye, !0, re);
        this.rowStride = Me, ee.vje.set(Qe, this);
        const ae = Qe.isVerticesDataPresent;
        Qe.isVerticesDataPresent = (ee, je) => ee in le || ae.call(Qe, ee, je)
      }
      attach(ee, Qe) {
        this.matrices = ee, this.attributes = Qe, this.bind(ee, Qe), this.mirror(ee, ee.length, ee.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      Dje(ee) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, ee ? 64 * ee : void 0)
      }
      Qle() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(ee, Qe) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * ee, 16 * Qe)
      }
      attributeRows(ee, Qe) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, ee * this.rowStride, Qe * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(ee, Qe, je) {
        const le = this.mesh._thinInstanceDataStorage;
        le.matrixData = ee, le.matrixBufferSize = Qe, le.worldMatrices = null, le.instancesCount = je
      }
    }
    class AQ extends KQ {
      constructor(ee, Qe, je) {
        var le, Me, ae, Re;
        super(ee), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (le = null === je || void 0 === je ? void 0 : je.interleavedKinds) && void 0 !== le ? le : null, this.offsets = null !== (Me = null === je || void 0 === je ? void 0 : je.interleavedOffsets) && void 0 !== Me ? Me : [], this.rowStride = null !== (ae = null === je || void 0 === je ? void 0 : je.interleavedRowStride) && void 0 !== ae ? ae : 0, null === (Re = this.layout) || void 0 === Re || Re.forEach(((ee, Qe) => {
          this.inputs[ee] = new wQ(this.attributesKey, 4 * this.offsets[Qe], 4 * this.rowStride, je.strides[ee])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), ee.batchUploads.set(Qe, this), Qe.sE.addOnce((() => {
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
        const Qe = this.packedBatch;
        return Qe.renderSelf ? 0 === ee ? this.packedSource : Qe.instances[ee - 1] : Qe.instances[ee]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(ee, Qe, je, le) {
        const Me = (Qe.renderSelf ? 1 : 0) + Qe.rows.length;
        if (this.frame = le, this.count = Me, this.packedSource = ee, this.packedBatch = Qe, 0 === Me) return;
        if (ee.getWorldMatrix(), 16 * Me > this.matrices.length) {
          let ee = this.matrices.length / 16;
          for (; ee < Me;) ee *= 2;
          this.matrices = new Float32Array(16 * ee), this.attributes &&= new Float32Array(ee * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let ae = 0;
        Qe.renderSelf && this.packRow(ae++, ee, Qe.row, je);
        for (let Re = 0; Re < Qe.rows.length; Re++) this.packRow(ae++, Qe.instances[Re], Qe.rows[Re], je);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * Me), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, Me * this.rowStride)
      }
      packRow(ee, Qe, je, le) {
        const Me = this.matrices;
        if (je < 0) Me.set(Qe.getWorldMatrix().m, 16 * ee);
        else
          for (let re = 0; re < 16; re++) Me[16 * ee + re] = le[16 * je + re];
        const ae = this.attributes;
        if (!ae) return;
        const Re = Qe.eZ,
          ne = this.layout;
        for (let re = 0; re < ne.length; re++) {
          var Ye;
          const Qe = null !== (Ye = Re[ne[re]]) && void 0 !== Ye ? Ye : 0,
            je = ee * this.rowStride + this.offsets[re];
          Qe.toArray ? Qe.toArray(ae, je) : Qe.copyToArray ? Qe.copyToArray(ae, je) : ae[je] = Qe
        }
      }
    }
    class wQ {
      constructor(ee, Qe, je, le) {
        let Me = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = ee, this.byteOffset = Qe, this.byteStride = je, this.size = le, this.instanced = Me, this.type = ae, this.normalized = Re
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
    const fQ = "CANVAS_ALPHA_ONE",
      NQ = `override ${fQ}: bool = false;`,
      PQ = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function mQ(ee, Qe, je) {
      var le;
      let Me = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : PQ;
      const Re = null !== (le = Qe._colorFormat) && void 0 !== le ? le : "bgra8unorm",
        ne = Me ? 15 : 0;
      return je ? {
        ...ee,
        targets: [{
          format: Re,
          blend: {
            color: je,
            alpha: ae
          },
          writeMask: ne
        }]
      } : {
        ...ee,
        constants: {
          ...ee.constants,
          [fQ]: 1
        },
        targets: [{
          format: Re,
          writeMask: ne
        }]
      }
    }

    function pQ(ee, Qe) {
      ee._renderables.push(Qe)
    }

    function cQ(ee) {
      return ee._device
    }

    function vQ(ee) {
      var Qe, je;
      return null !== (Qe = null === (je = ee._frameGraph) || void 0 === je ? void 0 : je._tasks) && void 0 !== Qe ? Qe : []
    }

    function SQ(ee) {
      return ee._currentEncoder
    }

    function hQ(ee) {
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
    const GQ = "greater-equal",
      FQ = 2e5,
      gQ = 1e5,
      tQ = new WeakMap;

    function BQ(ee, Qe) {
      let je = tQ.get(ee);
      if (!je) {
        je = {
          module: ee.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, tQ.set(ee, je)
      }
      const le = `${Qe._colorFormat}|${Qe._depthStencilFormat}|${Qe._sampleCount}`;
      let Me = je.pipelines.get(le);
      if (!Me) {
        var ae;
        const {
          module: Re
        } = je;
        Me = ee.createRenderPipeline({
          label: `placeholder ${le}`,
          layout: ee.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: Re,
            entryPoint: "v"
          },
          fragment: {
            module: Re,
            entryPoint: "f",
            targets: [{
              format: null !== (ae = Qe._colorFormat) && void 0 !== ae ? ae : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: Qe._depthStencilFormat ? {
            format: Qe._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: Qe._sampleCount
          }
        }), je.pipelines.set(le, Me)
      }
      return Me
    }

    function zQ(ee, Qe, je) {
      const le = Qe.eye,
        Me = Qe.viewMatrix;
      ee[0] = le[0] + Me[2] * je, ee[1] = le[1] + Me[6] * je, ee[2] = le[2] + Me[10] * je
    }
    var LQ = je(41829),
      TQ = je(57433),
      UQ = je(41077),
      qQ = je(39769),
      JQ = je(42738);
    const WQ = Math.PI,
      CQ = WQ / 1.95,
      yQ = [5e-4 / 94, 125e-7, 5e-4 / 18],
      IQ = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((ee => {
        let [Qe, je] = ee;
        return .434 * WQ * Math.pow(2 * WQ / Qe, 2) * je
      }));

    function HQ(ee, Qe, je) {
      const {
        up: le,
        mieDirectionalG: Me
      } = ee, ae = 1 - dQ(1 - Math.exp(Qe[1] / 45e4), 0, 1), Re = ee.rayleigh - (1 - ae), ne = Math.hypot(Qe[0], Qe[1], Qe[2]), Ye = ne > 0 ? 1 / ne : 0, re = je.sunDir;
      for (let Ae = 0; Ae < 3; Ae++) re[Ae] = Qe[Ae] * Ye;
      const oe = re[0] * le[0] + re[1] * le[1] + re[2] * le[2],
        Ke = 1e3 * Math.max(0, 1 - Math.exp(-(CQ - Math.acos(dQ(oe, -1, 1))) / 1.5));
      je.sunE = Ke;
      const ie = .2 * ee.turbidity * 1e-17 * ee.mieCoefficient;
      for (let Ae = 0; Ae < 3; Ae++) {
        const ee = yQ[Ae] * Re,
          Qe = IQ[Ae] * ie,
          le = Ke / (ee + Qe);
        je.inScatterR[Ae] = ee * le, je.inScatterM[Ae] = Qe * le, je.extinctionBeta[Ae] = 8400 * ee + 1250 * Qe
      }
      return je.sunsetMix = dQ(Math.pow(1 - oe, 5), 0, 1), je.sunDiscE = 19e3 * Ke, je.mieScale = (1 - Me * Me) / (4 * WQ), je.mieBase = 1 + Me * Me, je.mieSlope = 2 * Me, je
    }
    const sQ = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const bQ = 1 / function(ee) {
      const {
        A: Qe,
        B: je,
        C: le,
        D: Me,
        E: ae,
        F: Re
      } = sQ;
      return (ee * (Qe * ee + le * je) + Me * ae) / (ee * (Qe * ee + je) + Me * Re) - ae / Re
    }(1e3);

    function dQ(ee, Qe, je) {
      return Math.min(Math.max(ee, Qe), je)
    }
    const kQ = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      OQ = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${kQ};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      XQ = OQ.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function xQ(ee, Qe) {
      return Qe ? `${Qe}${ee[0].toUpperCase()}${ee.slice(1)}` : ee
    }

    function EQ(ee) {
      return OQ.replace(new RegExp(`\\b(${XQ.join("|")})\\b`, "g"), (Qe => xQ(Qe, ee)))
    }

    function VQ(ee, Qe, je) {
      return {
        position: Qe,
        exposure: `${ee}.exposure`,
        turbidity: `${ee}.turbidity`,
        rayleigh: `${ee}.rayleigh`,
        zenithOffset: `${ee}.zenithOffset`,
        tint: je
      }
    }
    const uQ = [128, 64],
      ZQ = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function DQ(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !le;
      const ae = ee => xQ(ee, le),
        {
          position: Re,
          exposure: ne,
          turbidity: Ye,
          rayleigh: re,
          zenithOffset: oe,
          tint: Ke
        } = Qe,
        ie = `let radiance = ${ae("earthSkyRadiance")}(${ae("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${oe}), ${ee}.sun, ${ee}.up, ${Ye}, ${re}, ${ee}.mieStrength, ${ee}.mieFocus));`;
      if (!Me) return `\tlet toSky = ${Re} - ${ee}.viewFrom;\n\t${ie}\n\t${je} = ${ae("earthSkyColour")}(radiance, ${ne}) * ${Ke};\n`;
      const [Ae, we] = uQ, {
        texture: fe,
        sampler: Ne
      } = !0 === Me ? ZQ : Me;
      return `\tlet toSky = ${Re} - ${ee}.viewFrom;\n\tlet cosTheta = dot(toSky, ${ee}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${oe};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${ee}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${fe}, ${Ne}, (uv * vec2f(${Ae-1}.0, ${we-1}.0) + 0.5) / vec2f(${Ae}.0, ${we}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${ae("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${ie}\n\t\tlutColour = ${ae("earthSkyColour")}(radiance, ${ne});\n\t}\n\t${je} = lutColour * ${Ke};\n`
    }

    function ej(ee, Qe) {
      return `fn ${ee}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${Qe}.y;\n\tlet fogEnd = ${Qe}.z;\n\tlet fogDensity = ${Qe}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${Qe}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${Qe}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${Qe}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var Qj = je(8677);
    const jj = new Map([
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

    function lj(ee, Qe) {
      const je = new Map;
      let le = 0;
      const Me = [],
        ae = [],
        Re = [];
      for (const re of Qe) {
        var ne, Ye;
        const Qe = null !== (ne = re.type.trim().split(/\s+/).pop()) && void 0 !== ne ? ne : re.type,
          oe = jj.get(Qe);
        if (!oe) throw new Error(`Lite: no uniform layout for ${re.name}: ${re.type}`);
        const Ke = null !== (Ye = re.arraySize) && void 0 !== Ye ? Ye : 0,
          ie = Ke ? 4 : oe.align;
        le = Math.ceil(le / ie) * ie;
        const Ae = Ke ? 4 * Math.ceil(oe.floats / 4) : oe.floats;
        if (je.set(re.name, {
            offset: le,
            floats: oe.floats,
            arraySize: Ke,
            stride: Ae
          }), Ke && oe.floats <= 2) {
          const Qe = `${ee}_${Re.length}_strided`;
          ae.push(`struct ${Qe} {\n\t@size(16) el: ${oe.wgsl},\n}`), Re.push(re.name), Me.push(`\t@align(16) ${re.name}: array<${Qe}, ${Ke}>,`)
        } else Ke ? Me.push(`\t@align(16) ${re.name}: array<${oe.wgsl}, ${Ke}>,`) : Me.push(`\t${re.name}: ${oe.wgsl},`);
        le += Ke ? Ae * Ke : oe.floats
      }
      return {
        slots: je,
        floats: Math.max(4, 4 * Math.ceil(le / 4)),
        wgsl: `${ae.join("\n")}\nstruct ${ee} {\n${Me.join("\n")}\n}\n`,
        stridedArrays: Re
      }
    }
    const Mj = [{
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
      aj = "BloxdSpSkyUniforms",
      Rj = [{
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
      }, ...Mj],
      nj = lj(aj, [...Rj, {
        name: "sunDir",
        type: "vec3"
      }]),
      Yj = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      rj = 0,
      oj = 1,
      Kj = 2,
      ij = "bloxdSpSky",
      Aj = "bloxdSpScatter",
      wj = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function fj(ee, Qe) {
      const je = `${qQ.l}.lit != 0u`,
        le = {
          ...Qe,
          luminance: `${ee}.exposure`,
          turbidity: `${ee}.turbidity`,
          rayleigh: `${ee}.rayleigh`,
          yCameraOffset: `${ee}.zenithOffset.y`,
          fogColour: `${ee}.fogColour`,
          sunOpacity: `${ee}.sunOpacity`,
          moonOpacity: `${ee}.moonOpacity`,
          starOpacity: `${ee}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${ee}.skyLightColour, ${je})`,
          ambientLightColour: `select(vec3f(1.0), ${ee}.ambientLightColour, ${je})`
        };
      return `BloxdSkyIn(${wj.map((ee=>le[ee])).join(", ")})`
    }

    function Nj(ee, Qe, je) {
      const le = function(ee, Qe) {
          return {
            position: `${ee}.position`,
            exposure: `${ee}.luminance`,
            turbidity: `${ee}.turbidity`,
            rayleigh: `${ee}.rayleigh`,
            zenithOffset: `vec3f(${Qe}.zenithOffset.x, ${ee}.yCameraOffset, ${Qe}.zenithOffset.z)`,
            tint: `${ee}.tint`
          }
        }("bloxdSpIn", ee),
        Me = VQ(ee, le.position, le.tint),
        ae = Object.keys(le).filter((ee => le[ee] !== Me[ee])).map((ee => `all(vec3f(${le[ee]}) == vec3f(${Me[ee]}))`)),
        Re = DQ(ee, Me, "let bloxdSpPlain", !0 === je ? "" : Qe, je);
      return `fn ${Qj.k}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${ae.join(" && ")}) {\n${Re.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${DQ(ee,le,"let bloxdSpColour",Qe)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const Pj = "bloxdSpSkyPixel";

    function mj(ee, Qe) {
      return ee ? `\n\t${Pj} = ${Qe};\n` : ""
    }
    const pj = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${ij}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${ij}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${ij}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${ij}.cubeLevel;\n`;

    function cj(ee, Qe) {
      if (!ee) return "";
      const je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!Qe) return `fn ${Qj.k}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${Qj.h}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${je}`;
      const le = qQ.f,
        Me = qQ.y,
        ae = ij;
      return `${nj.wgsl}@group(${le}) @binding(${Me.lookup}) var ${Yj.texture}: texture_2d<f32>;\n@group(${le}) @binding(${Me.lookupSampler}) var ${Yj.sampler}: sampler;\n@group(${le}) @binding(${Me.uniform}) var<uniform> ${ae}: ${aj};\n@group(${le}) @binding(${Me.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${le}) @binding(${Me.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${Pj}: vec2f;\n${EQ(Aj)}${ej("bloxdSpSkyFog",`${ae}.fogInfos`)}\n${Nj(ij,Aj,Yj)}${je}fn ${Qj.h}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${ae}.kind == ${oj}.0) {\n${function(ee){return`\t\tlet bloxdSpFrom = ${ij}.viewFrom - ${ij}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${ij}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${ij}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${fj(ij,{position:`${ij}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:Pj,tint:`${ij}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${ee}(bloxdSpIn).colour;\n`}(ee)}\t}\n\tif (${ae}.kind == ${Kj}.0) {\n${pj}\t}\n\treturn ${ae}.clear;\n}\n`
    }
    const vj = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function Sj(ee, Qe) {
      const je = new Map(Qe),
        le = [],
        Me = [],
        ae = () => 0 === Me.length || Me[Me.length - 1].active;
      let Re = null;
      const ne = () => {
        const ee = [...je].filter((ee => {
            let [, Qe] = ee;
            return !0 !== Qe
          })),
          Qe = ee.map((ee => {
            let [Qe] = ee;
            return Qe
          })).join("|");
        Re = ee.length ? new RegExp(`\\b(${Qe})\\b`, "g") : null
      };
      ne();
      for (const Ye of ee.split("\n")) {
        const ee = vj.exec(Ye);
        if (!ee) {
          ae() && le.push(Re ? hj(Ye, Re, je) : Ye);
          continue
        }
        const Qe = ee[1],
          re = ee[2].trim();
        if ("ifdef" === Qe || "ifndef" === Qe || "if" === Qe) {
          const ee = ae(),
            le = "if" === Qe ? Gj(re, je) : je.has(re) === ("ifdef" === Qe);
          Me.push({
            active: ee && le,
            parentActive: ee,
            taken: le
          })
        } else if ("elif" === Qe || "else" === Qe) {
          const ee = Me[Me.length - 1];
          if (!ee) throw new Error(`#${Qe} without #if`);
          const le = !ee.taken && ("else" === Qe || Gj(re, je));
          ee.active = ee.parentActive && le, ee.taken = ee.taken || le
        } else if ("endif" === Qe) {
          if (!Me.pop()) throw new Error("#endif without #if")
        } else if (ae()) {
          const [ee, ...le] = re.split(/\s+/);
          "undef" === Qe ? je.delete(ee) : je.set(ee, !le.length || le.join(" ")), ne()
        }
      }
      if (Me.length) throw new Error("Unterminated #if");
      return le.join("\n")
    }

    function hj(ee, Qe, je) {
      return ee.replace(Qe, (ee => {
        const Qe = je.get(ee);
        return "string" === typeof Qe ? Qe : ee
      }))
    }

    function Gj(ee, Qe) {
      var je;
      const le = null !== (je = ee.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== je ? je : [];
      let Me = 0;
      const ae = () => le[Me],
        Re = () => le[Me++],
        ne = ee => {
          const je = /^\d/.test(ee) ? ee : Qe.get(ee);
          return "string" === typeof je ? parseInt(je) : Number.NaN
        },
        Ye = () => {
          const ee = Re();
          if ("!" === ee) return !Ye();
          if ("(" === ee) {
            const ee = oe();
            return Re(), ee
          }
          if ("defined" === ee) {
            const ee = "(" === ae();
            ee && Re();
            const je = Re();
            return ee && Re(), Qe.has(je)
          }
          const je = ae();
          if ("==" === je || "!=" === je || ">" === je || "<" === je || ">=" === je || "<=" === je) {
            Re();
            const Qe = ne(ee),
              le = ne(Re());
            if (Number.isNaN(Qe) || Number.isNaN(le)) return !1;
            switch (je) {
              case "==":
                return Qe === le;
              case "!=":
                return Qe !== le;
              case ">":
                return Qe > le;
              case "<":
                return Qe < le;
              case ">=":
                return Qe >= le;
              default:
                return Qe <= le
            }
          }
          return Qe.has(ee)
        },
        re = () => {
          let ee = Ye();
          for (;
            "&&" === ae();) {
            Re();
            const Qe = Ye();
            ee = ee && Qe
          }
          return ee
        },
        oe = () => {
          let ee = re();
          for (;
            "||" === ae();) {
            Re();
            const Qe = re();
            ee = ee || Qe
          }
          return ee
        },
        Ke = oe();
      if (Me !== le.length) throw new Error(`Cannot evaluate #if ${ee}`);
      return Ke
    }
    var Fj = je(41175),
      gj = je(41276),
      tj = je(41285);
    const Bj = 32,
      zj = [10, 3, 10],
      Lj = [21, 7, 21],
      Tj = Lj[0] * Lj[1] * Lj[2],
      Uj = 0,
      qj = 1,
      Jj = 2,
      Wj = 3,
      Cj = 64,
      yj = 512,
      Ij = 4 * Tj,
      Hj = 1536,
      sj = Ij + Tj * Hj,
      bj = 1073741824,
      dj = sj + 1;

    function kj(ee, Qe) {
      const je = ee % Qe;
      return je < 0 ? je + Qe : je
    }

    function Oj(ee, Qe, je) {
      return le = kj(ee, Lj[0]), Me = kj(Qe, Lj[1]), ae = kj(je, Lj[2]), le + Lj[0] * (Me + Lj[1] * ae);
      var le, Me, ae
    }

    function Xj(ee, Qe, je) {
      return ee + 8 * (Qe + 8 * je)
    }

    function xj(ee, Qe, je) {
      return ee + 4 * (Qe + 4 * je)
    }
    const Ej = 65535,
      Vj = 0,
      uj = 1,
      Zj = 2,
      Dj = 3;

    function el(ee) {
      return Math.ceil(ee * ee / 32)
    }
    const Ql = 8192,
      jl = 1 << 18,
      ll = 65536,
      Ml = 294912,
      al = 128,
      Rl = 4096,
      nl = 16,
      Yl = 16385,
      rl = 81921,
      ol = 147457,
      Kl = 4194304;
    const il = [0, 0, 0],
      Al = [0, 0, 0];

    function wl(ee, Qe, je, le) {
      ! function(ee, Qe, je) {
        const [le, Me, ae] = [ee[0], ee[1], ee[2]];
        let Re, ne, Ye;
        Math.abs(Me) < .99 ? (Re = ae, ne = 0, Ye = -le) : (Re = -Me, ne = le, Ye = 0);
        const re = Math.hypot(Re, ne, Ye);
        Qe[0] = Re / re, Qe[1] = ne / re, Qe[2] = Ye / re, je[0] = Me * Qe[2] - ae * Qe[1], je[1] = ae * Qe[0] - le * Qe[2], je[2] = le * Qe[1] - Me * Qe[0]
      }(le, il, Al);
      const Me = 1 / 32;
      for (const [ae, Re] of [
          [0, il],
          [4, Al]
        ]) {
        for (let je = 0; je < 3; je++) ee[Qe + ae + je] = Re[je] * Me;
        ee[Qe + ae + 3] = -(Re[0] * je[0] + Re[1] * je[1] + Re[2] * je[2]) * Me
      }
    }
    class fl {
      constructor() {
        this.words = new Uint32Array(ol), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      zK(ee, Qe) {
        this.parts = 0, this.refs = 0, this.view = ee, this.viewAt = Qe;
        const je = ee[Qe + 1] * ee[Qe + 6] - ee[Qe + 2] * ee[Qe + 5],
          le = ee[Qe + 2] * ee[Qe + 4] - ee[Qe] * ee[Qe + 6],
          Me = ee[Qe] * ee[Qe + 5] - ee[Qe + 1] * ee[Qe + 4],
          ae = Math.hypot(je, le, Me) || 1;
        this.light[0] = je / ae, this.light[1] = le / ae, this.light[2] = Me / ae
      }
      add(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= Rl || ! function(ee, Qe, je) {
            const le = ee[Qe],
              Me = ee[Qe + 1],
              ae = ee[Qe + 2],
              Re = ee[Qe + 3],
              ne = ee[Qe + 4],
              Ye = ee[Qe + 5],
              re = ee[Qe + 6],
              oe = ee[Qe + 7],
              Ke = ee[Qe + 8],
              ie = ee[Qe + 9],
              Ae = ee[Qe + 10],
              we = ee[Qe + 11],
              fe = ee[Qe + 12],
              Ne = ee[Qe + 13],
              Pe = ee[Qe + 14],
              me = ee[Qe + 15],
              pe = le * Ye - Me * ne,
              ce = le * re - ae * ne,
              ve = le * oe - Re * ne,
              Se = Me * re - ae * Ye,
              he = Me * oe - Re * Ye,
              Ge = ae * oe - Re * re,
              Fe = Ke * Ne - ie * fe,
              ge = Ke * Pe - Ae * fe,
              te = Ke * me - we * fe,
              Be = ie * Pe - Ae * Ne,
              ze = ie * me - we * Ne,
              Le = Ae * me - we * Pe,
              Te = pe * Le - ce * ze + ve * Be + Se * te - he * ge + Ge * Fe;
            if (!(Math.abs(Te) > 1e-12)) return !1;
            const Ue = 1 / Te;
            return je[0] = (Ye * Le - re * ze + oe * Be) * Ue, je[1] = (ae * ze - Me * Le - Re * Be) * Ue, je[2] = (Ne * Ge - Pe * he + me * Se) * Ue, je[3] = (Ae * he - ie * Ge - we * Se) * Ue, je[4] = (re * te - ne * Le - oe * ge) * Ue, je[5] = (le * Le - ae * te + Re * ge) * Ue, je[6] = (Pe * ve - fe * Ge - me * ce) * Ue, je[7] = (Ke * Ge - Ae * ve + we * ce) * Ue, je[8] = (ne * ze - Ye * te + oe * Fe) * Ue, je[9] = (Me * te - le * ze - Re * Fe) * Ue, je[10] = (fe * he - Ne * ve + me * pe) * Ue, je[11] = (ie * ve - Ke * he - we * pe) * Ue, je[12] = (Ye * ge - ne * Be - re * Fe) * Ue, je[13] = (le * Be - Me * ge + ae * Fe) * Ue, je[14] = (Ne * ce - fe * Se - Pe * pe) * Ue, je[15] = (Ke * Se - ie * ce + Ae * pe) * Ue, !0
          }(Qe, je, this.inverse)) return;
        const {
          view: le,
          viewAt: Me
        } = this, ae = je;
        let Re = 1 / 0,
          ne = 1 / 0,
          Ye = -1 / 0,
          re = -1 / 0,
          oe = -1 / 0;
        const [Ke, ie, Ae] = this.light;
        for (let ve = 0; ve < 8; ve++) {
          const je = 1 & ve ? ee.hi[0] : ee.lo[0],
            we = 2 & ve ? ee.hi[1] : ee.lo[1],
            fe = 4 & ve ? ee.hi[2] : ee.lo[2],
            Ne = je * Qe[ae] + we * Qe[ae + 4] + fe * Qe[ae + 8] + Qe[ae + 12],
            Pe = je * Qe[ae + 1] + we * Qe[ae + 5] + fe * Qe[ae + 9] + Qe[ae + 13],
            me = je * Qe[ae + 2] + we * Qe[ae + 6] + fe * Qe[ae + 10] + Qe[ae + 14],
            pe = le[Me] * Ne + le[Me + 1] * Pe + le[Me + 2] * me + le[Me + 3],
            ce = le[Me + 4] * Ne + le[Me + 5] * Pe + le[Me + 6] * me + le[Me + 7];
          Re = Math.min(Re, pe), ne = Math.min(ne, ce), Ye = Math.max(Ye, pe), re = Math.max(re, ce), oe = Math.max(oe, Ke * Ne + ie * Pe + Ae * me)
        }
        if (Ye < -1 || re < -1 || Re >= 1 || ne >= 1) return;
        const we = this.parts++,
          fe = this.rects;
        fe[4 * we] = Nl(Re), fe[4 * we + 1] = Nl(ne), fe[4 * we + 2] = Nl(Ye), fe[4 * we + 3] = Nl(re);
        const Ne = this.inverse,
          {
            cell: Pe,
            dims: me,
            lo: pe
          } = ee,
          ce = rl + we * nl;
        for (let ve = 0; ve < 3; ve++) this.floats[ce + 4 * ve] = Ne[ve] / Pe, this.floats[ce + 4 * ve + 1] = Ne[4 + ve] / Pe, this.floats[ce + 4 * ve + 2] = Ne[8 + ve] / Pe, this.floats[ce + 4 * ve + 3] = (Ne[12 + ve] - pe[ve]) / Pe;
        this.words[ce + 12] = ee.at, this.floats[ce + 13] = oe + .001 * (1 + Math.abs(oe)), this.words[ce + 14] = me[0] | me[1] << 8 | me[2] << 16
      }
      finish() {
        const ee = al,
          {
            counts: Qe,
            rects: je,
            words: le
          } = this;
        Qe.fill(0);
        let Me = 0,
          ae = 0;
        for (; ae < this.parts; ae++) {
          const le = 4 * ae,
            Re = (je[le + 2] - je[le] + 1) * (je[le + 3] - je[le + 1] + 1);
          if (Me + Re > 65536) break;
          Me += Re;
          for (let Me = je[le + 1]; Me <= je[le + 3]; Me++)
            for (let ae = je[le]; ae <= je[le + 2]; ae++) Qe[Me * ee + ae]++
        }
        let Re = 0;
        for (let Ye = 0; Ye < 16384; Ye++) le[Ye] = Re, Re += Qe[Ye], Qe[Ye] = le[Ye];
        le[16384] = Re;
        for (let Ye = 0; Ye < ae; Ye++) {
          const Me = 4 * Ye;
          for (let ae = je[Me + 1]; ae <= je[Me + 3]; ae++)
            for (let Re = je[Me]; Re <= je[Me + 2]; Re++) le[Yl + Qe[ae * ee + Re]++] = Ye
        }
        const ne = this.floats;
        for (let Ye = 0; Ye < 16384; Ye++) {
          const ee = Yl + le[Ye],
            Qe = ee + Math.min(le[Ye + 1] - le[Ye], 64);
          for (let je = ee + 1; je < Qe; je++) {
            const Qe = le[je],
              Me = ne[81934 + Qe * nl];
            let ae = je - 1;
            for (; ae >= ee && ne[81934 + le[ae] * nl] < Me; ae--) le[ae + 1] = le[ae];
            le[ae + 1] = Qe
          }
        }
        this.refs = Me
      }
    }

    function Nl(ee) {
      return Math.min(127, Math.max(0, Math.floor((.5 * ee + .5) * al)))
    }

    function Pl(ee, Qe, je, le, Me) {
      for (let ae = 0; ae < 4; ae++)
        for (let Re = 0; Re < 4; Re++) Me[4 * ae + Re] = ee[Qe + 4 * ae] * je[le + Re] + ee[Qe + 4 * ae + 1] * je[le + 4 + Re] + ee[Qe + 4 * ae + 2] * je[le + 8 + Re] + ee[Qe + 4 * ae + 3] * je[le + 12 + Re]
    }

    function ml(ee, Qe, je, le, Me) {
      const ae = ee[0] - Qe,
        Re = ee[1] - je,
        ne = ee[2] - le,
        Ye = ee[3] - Qe,
        re = ee[4] - je,
        oe = ee[5] - le,
        Ke = ee[6] - Qe,
        ie = ee[7] - je,
        Ae = ee[8] - le;
      if (Math.min(ae, Ye, Ke) > Me || Math.max(ae, Ye, Ke) < -Me) return !1;
      if (Math.min(Re, re, ie) > Me || Math.max(Re, re, ie) < -Me) return !1;
      if (Math.min(ne, oe, Ae) > Me || Math.max(ne, oe, Ae) < -Me) return !1;
      const we = Ye - ae,
        fe = re - Re,
        Ne = oe - ne,
        Pe = Ke - Ye,
        me = ie - re,
        pe = Ae - oe,
        ce = fe * pe - Ne * me,
        ve = Ne * Pe - we * pe,
        Se = we * me - fe * Pe;
      if (Math.abs(ce * ae + ve * Re + Se * ne) > Me * (Math.abs(ce) + Math.abs(ve) + Math.abs(Se))) return !1;
      const he = [we, fe, Ne, Pe, me, pe, ae - Ke, Re - ie, ne - Ae];
      for (let Ge = 0; Ge < 3; Ge++) {
        const ee = he[3 * Ge],
          Qe = he[3 * Ge + 1],
          je = he[3 * Ge + 2];
        for (let le = 0; le < 3; le++) {
          const we = 0 === le ? 0 : 1 === le ? je : -Qe,
            fe = 0 === le ? -je : 1 === le ? 0 : ee,
            Ne = 0 === le ? Qe : 1 === le ? -ee : 0,
            Pe = we * ae + fe * Re + Ne * ne,
            me = we * Ye + fe * re + Ne * oe,
            pe = we * Ke + fe * ie + Ne * Ae,
            ce = Me * (Math.abs(we) + Math.abs(fe) + Math.abs(Ne));
          if (Math.min(Pe, me, pe) > ce || Math.max(Pe, me, pe) < -ce) return !1
        }
      }
      return !0
    }
    const pl = new Float32Array(1);
    new Uint32Array(pl.buffer);
    var cl = je(42753);

    function vl(ee) {
      const [Qe, je, le] = cl.o;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${ee.group}) @binding(${ee.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${Qe-1}, ${je-1}, ${le-1});\n}\n`
    }

    function Sl(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Me, ae, Re] = Lj, [ne, Ye, re] = zj, oe = Math.log2(Bj), Ke = le ? "var<private> bloxdSpCrossed: bool;\n" : "", ie = le ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${ee.group}) @binding(${ee.wA}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${ee.group}) @binding(${ee.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${je?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${Ke}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${uj}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${Zj}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${je?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${Dj}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${Me}, ${ae}, ${Re});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${Me} * (s.y + ${ae} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${ne}, ${Ye}, ${re}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${oe}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${Wj}u) {\n\t\treturn named && state == ${Jj}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${Ij}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${sj}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${Qe?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${Qe?`\t\tif (exits && step > 0 && step % ${Fl} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${oe}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${Uj}u || kind == ${qj}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${Jj}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${Ij}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${ie}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const hl = {
      group: 0,
      uniform: 0,
      wA: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function Gl() {
      const ee = hl;
      return `${vl(ee)}${Sl(ee,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${cl.c}>,\n}\n@group(${ee.group}) @binding(${ee.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${ee.group}) @binding(${ee.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${cl.j})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${cl.c}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${cl.g}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const Fl = 2;
    const gl = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function tl(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const le = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${Qe.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        Me = "trace" === je || "lit" === je,
        ae = "maskEdge" === je ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        Re = Me ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${Qe.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${Qe.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===je?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${ae};\n`,
        ne = ee.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${Me?function(){const[ee,Qe,je]=cl.o;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${ee}.0, ${Qe}.0, ${je}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${Re}}\n` : "",
        Ye = ee.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${Qe.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${Qe.renderOffset});\n}\n${function(ee){const[Qe,je,le]=cl.o;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${Qe}.0, ${je}.0, ${le}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${ee.eyePosition} - vec3f(bloxdSpLo - ${ee.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${ee.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(Qe)}` : "";
      return `${le}${ne}${Ye}`
    }
    const Bl = "bloxdSpOwnTexture";

    function zl(ee) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${ee.texture}) - 1u)))`
    }
    const Ll = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((ee => {
        const Qe = (ee, Qe) => 0 === ee ? `-bloxdSpStep.${Qe}` : 1 === ee ? "0.0" : `bloxdSpStep.${Qe}`;
        return `vec2f(${Qe(ee%3,"x")}, ${Qe(Math.floor(ee/3),"y")})`
      })),
      Tl = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const Ul = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${LQ.e.map((ee=>{let[Qe,je]=ee;return`\tbloxdSpOut.${Qe} = (bloxdSpWord & ${je}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function ql(ee) {
      return `bloxdSpFlags(${ee})`
    }
    const Jl = `${qQ.l}.eyePosition`;

    function Wl(ee, Qe, je, le, Me) {
      const ae = ee.indexOf(Qe);
      if (ae < 0 || ee.indexOf(Qe, ae + 1) >= 0) throw new Error(`Lite's ${Me} program changed at the shader pack ${le} hook: ${ae<0?"no":"more than one"} anchor (lite/${Me}ShaderPack.ts)`);
      return ee.slice(0, ae) + je + ee.slice(ae + Qe.length)
    }

    function Cl(ee) {
      return ee.sunShadow || ee.airShadow
    }

    function yl(ee, Qe) {
      return Qe && Cl(ee)
    }
    const Il = {
      group: qQ.f,
      ...qQ.A
    };

    function Hl(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!Cl(ee)) return "";
      if (Qe) {
        const Qe = Il,
          Me = "trace" === je || "lit" === je;
        let ae = "";
        ee.sunShadow && (ae = Me ? `${Sl(Qe,!0,"lit"===je)}${le=Qe,`@group(${le.group}) @binding(${le.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${le.group}) @binding(${le.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(ee, Qe, je) {
          const le = `@group(${ee}) @binding(${Qe}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return je ? `${le}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${gl}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((ee=>`\t{\n\t\tlet o = vec2i(${ee});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : le
        }(Qe.group, qQ.C, "maskEdge" === je));
        const Re = {
          shadowDirection: `${qQ.l}.shadowDirection`,
          renderOffset: `${qQ.l}.renderOffset`,
          eyePosition: `${qQ.l}.eyePosition`
        };
        return `${vl(Qe)}${ae}${function(ee){const[Qe,je,le]=cl.o;return`@group(${ee.group}) @binding(${ee.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${ee.group}) @binding(${ee.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${Qe}.0, ${je}.0, ${le}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(Qe)}${tl(ee,Re,je)}`
      }
      var le;
      return `${ee.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${ee.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function sl(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!Qe) return "";
      const ae = (Re = "fragmentInputs.vPositionW", ne = ee.sunShadow ? {
        normal: je,
        flags: le
      } : null, `\n\tbloxdSpShadowPosition = ${Re};\n${ne?`\tbloxdSpShadowNormal = normalize(${ne.normal});\n\tbloxdSpShadowEmissive = (${ne.flags} & ${LQ.c.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${ne.flags} & ${LQ.g}u) != 0u;\n`:""}`);
      var Re, ne;
      return ee.sunShadow && ("mask" === Me || "maskEdge" === Me) ? `${ae}${Ye="fragmentInputs.position",re="maskEdge"===Me,`\n\tbloxdSpShadowPixel = vec2i(${Ye}.xy);\n${re?`\tbloxdSpShadowZ = ${Ye}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${Ye}.z), dpdy(${Ye}.z));\n`:""}`}` : ae;
      var Ye, re
    }
    const bl = "bloxdSpTextureRotation",
      dl = "bloxdSpTextureLayers",
      kl = "bloxdSpOwnLayer",
      Ol = `@group(${qQ.f}) @binding(${qQ.E}) var<storage, read> ${dl}: array<u32>;\n`;

    function Xl(ee) {
      const Qe = "vertexOutputs.vPackTexture";
      return `\t${Qe} = ${dl}[min(u32(${ee}), arrayLength(&${dl}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${Qe} |= select(0u, 0x80000000u, (${Qe} & 0xffffu) == u32(${ee}) + 1u);\n`:""}`
    }

    function xl(ee) {
      return void 0 !== ee.uv
    }

    function El(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const je = function(ee) {
        if (!ee) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (xl(ee)) return function(ee) {
          const {
            texture: Qe,
            cells: je,
            layers: le
          } = ee, Me = `textureDimensions(${Qe}, bloxdSpLevel)`, ae = je ? `max(vec2u(vec2f(${Me}) / ${je}), vec2u(1u))` : Me, Re = je ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${ae};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${je}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${je}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${Qe}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${Me} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${ae};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${Qe}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let ne;
          if (je)
            if (1 === le.length) ne = `\treturn bloxdSpOwnTexel(${le[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const ee = le.length - 1;
              ne = `\tvar bloxdSpColour = bloxdSpOwnTexel(${le[ee]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let Qe = ee - 1; Qe >= 0; Qe--) ne += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${le[Qe]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              ne += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else ne = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${ee.id?`var<private> ${Bl}: u32;\n`:""}${Re}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${zl(ee)};\n\treturn ${ae};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${ee.id?Bl:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${zl(ee)};\n${ne}}\n`
        }(ee);
        const Qe = ee,
          je = ee => {
            const je = ee > 0 ? `bloxdSpLayer - ${Qe.layers*ee}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${ee}, ${Qe.sampler}, bloxdSpTurned, ${je}, round(bloxdSpMipLevel));`
          };
        let le = "";
        for (let ae = 0; ae < Qe.count - 1; ae++) le += `\tif (bloxdSpLayer < ${Qe.layers*(ae+1)}u) {\n\t\t${je(ae)}\n\t}\n`;
        const Me = Qe.ownLayer ? `var<private> ${Bl}: u32;\nvar<private> ${kl}: f32;\n` : "";
        return `var<private> ${bl}: u32;\n${Me}${Ol}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${bl} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${bl} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${bl} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${Vl(Qe)}${le}\t${je(Qe.count-1)}\n}\n`
      }(ee);
      return Qe.includes("bloxdTexelNeighbourhood") ? `${je}${ee&&!xl(ee)?function(ee,Qe,je){const le=Ll.map(((ee,Qe)=>`\tlet bloxdSpTurned${Qe} = bloxdSpTurn(bloxdSpUv + ${ee});\n`)),Me=(Qe,je)=>{const le=Qe>0?`bloxdSpLayer - ${ee.layers*Qe}u`:"bloxdSpLayer",Me=Ll.map(((Me,ae)=>`${je}\ttextureSampleLevel(textureAtlas${Qe}, ${ee.sampler}, bloxdSpTurned${ae}, ${le}, bloxdSpLevel),\n`));return`${je}return array<vec4f, 9>(\n${Me.join("")}${je});\n`};let ae="";for(let Re=0;Re<ee.count-1;Re++)ae+=`\
      tif(bloxdSpLayer < $ {
          ee.layers * (Re + 1)
        }
        u) {
        \
        n$ {
          Me(Re, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          je
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        Tl
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        le.join("")
      }
      $ {
        Qe
      }
      $ {
        ae
      }
      $ {
        Me(ee.count - 1, "\t")
      }
    }\
    n`}(ee,Vl(ee),bl):function(){const ee=Ll.map((ee=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      ee
    }, bloxdSpMipLevel), \n`));return`
    $ {
      Tl
    }\
    treturn array < vec4f, 9 > (\n$ {
        ee.join("")
      }\
      t);\
    n
  }\
  n`}()}`: je
}

function Vl(ee) {
  if (!ee.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const Qe = ee.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return ee.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${kl}));\n\tif (bloxdSpTextureId != ${Bl}) {${Qe.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${Qe}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function ul(ee, Qe, je) {
  return !!ee.surface && "bloxdDefaultSurface" !== ee.surface && function(ee, Qe) {
    return "liquid" === Qe || !ee
  }(Qe, je)
}

function Zl(ee, Qe) {
  return ee.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${Qe.vertexLocalPosition}, ${ql(Qe.vertexFlags)});\n\t\tlet bloxdSpVertex = ${ee.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function Dl(ee, Qe, je, le, Me) {
  if (!ee.surface) return "";
  const ae = (ee, Qe) => `\n\tlet bloxdSpTexelUV = ${ee};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${Qe}) - 1u));`;
  let Re = "",
    ne = "0u, 0u, vec2f(0.0), 0.0";
  const Ye = le && xl(le) ? le : null,
    re = le && !xl(le) ? le : null;
  if (Ye) {
    Re = `${Ye.id?`\n\tlet bloxdSpTexture = ${Ye.id};\n\t${Bl} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${Ye.uv};${ae(function(ee,Qe){var je;return`${null!==(je=ee.levelUv)&&void 0!==je?je:ee.cells?`${Qe} / ${ee.cells}`:Qe} * vec2f(textureDimensions(${ee.texture}))`}(Ye,"bloxdSpUv"),Ye.texture)}`, ne = (Ye.id ? `${Bl}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (re) {
    Re = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${re.ownLayer?`\n\t${bl} = (bloxdSpTexture >> 16u) & 3u;\n\t${Bl} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${kl} = ${re.ownLayer};`:`\n\t${bl} = bloxdSpTexture >> 16u;`}${ae(`fragmentInputs.vMainUV1 * ${(0,Fj.sb)(re.width)}`,"textureAtlas0")}`, ne = `bloxdSpTexture & 0xffffu, ${bl}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const oe = Me.overlayColour,
    Ke = oe ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    ie = "bloxdDefaultSurface" !== ee.surface || oe ? `\n\tbaseColor = vec4f(${Ke}, baseColor.a);` : "",
    Ae = ul(ee, Qe, je) ? `\n\t${Me.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${Re}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${Me.alpha}, ${Me.enchantTier}, ${Me.enchantColour}, ${Me.enchantSpeed}, ${null!==oe&&void 0!==oe?oe:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${Me.normal}, ${Me.localPosition}, ${ql(Me.flags)}, ${ne});\n\tlet bloxdSpSurface = ${ee.surface}(bloxdSpSurfaceIn);${ie}${Ae}\n`
}
const eM = "bloxdSpLightIn";

function QM(ee, Qe, je, le) {
  if (!ee.light) return "";
  const {
    lambert: Me,
    diffuse: ae,
    emissive: Re,
    ambient: ne,
    fogColour: Ye,
    fogAlpha: re,
    normal: oe,
    glow: Ke
  } = le, ie = [`${Fj.i}.rgb`, `${Fj.i}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", Fj.h], Ae = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function we(ee, Qe) {
    return null === Ke ? ee : `mix(${ee}, ${Qe}, ${Ke})`
  }
  const fe = (Qe ? ie.map(((ee, Qe) => we(ee, Ae[Qe]))) : Ae).join(", "),
    Ne = je ? we(Me, "0.0") : "0.0";
  return `\tvar ${eM} = BloxdLightIn(vec3f(0.0), ${Ne}, ${ae}, ${we(Re,"vec3f(1.0)")}, ${ne}, ${fe}, ${Ye}, ${re}, fragmentInputs.vPositionW, ${oe}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${eM}.litColour = bloxdLitColour(bloxdSpSurface, ${eM});\n`
}

function jM(ee) {
  return ee.light ? `\n\t{\n\t\tlet bloxdSpLight = ${ee.light}(bloxdSpSurface, ${eM});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const lM = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  MM = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  aM = "\treturn color;\n}",
  RM = {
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
const nM = Object.freeze({});

function YM(ee) {
  var Qe;
  return !(null === (Qe = (0, JQ.g)(ee)) || void 0 === Qe || !Qe.sceneDepth)
}

function rM(ee) {
  const Qe = (0, JQ.g)(ee);
  return !!Qe && ul(Qe.hooks, Qe.strict, Qe.program)
}

function oM(ee) {
  return ee.animated && KM(ee).texel
}

function KM(ee) {
  return (0, JQ.d)(ee.packVariant, ee.liquid ? "liquid" : "terrain")
}

function iM(ee, Qe, je, le) {
  return Wl(ee, Qe, je, le, "terrain")
}

function AM(ee, Qe, je) {
  let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const ae = KM(ee),
    {
      hooks: Re
    } = ae,
    ne = yl(ae, le),
    Ye = "edge" === Me ? "maskEdge" : "plain" === Me ? "mask" : "trace",
    re = Zl(Re, RM);
  re && (Qe = iM(Qe, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${re}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const oe = "atlas" === ee.texture ? {
      count: ee.atlasCount,
      layers: ee.atlasLayers,
      width: ee.eje,
      sampler: "atlasSampler",
      frame: ee.animated ? je : null,
      ownLayer: oM(ee) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    Ke = `${mj(ae.sky,"fragmentInputs.position.xy")}${ae.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${sl(ae,ne,RM.normal,RM.flags,Ye)}${Dl(Re,ae.strict,ae.program,oe,RM)}`;
  Ke && (Qe = iM(Qe, lM, `${lM.slice(0,-1)}${Ke}`, "surface"));
  const ie = jM(Re);
  ie && (Qe = iM(Qe, MM, `${QM(Re,ee.lighting,ee.dirLightCount>0,RM)}${MM}`, "light input"), Qe = iM(Qe, aM, `${ie.slice(1)}${aM}`, "light"));
  const Ae = `${ae.sceneDepth?`@group(${qQ.f}) @binding(${qQ.x}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${Jl};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${Hl(ae,ne,Ye)}${cj(ae.sky,!0,ae.stars)}${El(oe,ae.code)}`;
  return `${(0,qQ.J)()}${Ae}${Ul}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${ae.code}${Qe}`
}
const wM = Se.c.WGSL;

function fM(ee) {
  return void 0 !== ee.packVariant
}
const NM = {
    voe: 0,
    Soe: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  PM = NM.aoLevels + 4,
  mM = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  pM = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  cM = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  vM = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  SM = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  hM = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  GM = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  FM = 0,
  gM = 3,
  tM = 4,
  BM = 5,
  zM = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${gj.e}, ${gj.e}, corner == 0u || corner == 3u);\n\tlet dv = select(-${gj.e}, ${gj.e}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  LM = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((ee=>tj.b>>ee&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const TM = {
  IK: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: ee => `animDataPerTex[${ee}]`
};

function UM(ee, Qe) {
  let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TM;
  return `\n\tlet atlasIdxIn = ${ee};\n\tlet animTick = ${je.IK};\n\tlet animTickStride = ${je.stride};\n\tlet numAnimTextures = ${je.count};\n\t${(0,he.f)(Se.c.WGSL,je.perTexture)}\n\t${Qe}animLayer;\n`
}

function qM(ee) {
  const Qe = (Qe, je) => {
    const le = Qe > 0 ? `fragmentInputs.texAtlasIndex - ${ee.atlasLayers.toFixed(1)} * ${Qe.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${je?"textureSampleLevel":"textureSample"}(textureAtlas${Qe}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${le}))${je?", atlasLod":""})`
  };
  if (1 === ee.atlasCount) return `baseColor = ${Qe(0,!1)};`;
  let je = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,Fj.sb)(ee.eje)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let le = 0; le < ee.atlasCount; le++) {
    const Me = ee.atlasLayers * (le + 1) - .5;
    je += `${le>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,Fj.sb)(Me)}) {\n\t\tbaseColor = ${Qe(le,!0)};\n\t}`
  }
  return je
}

function JM(ee) {
  return `terrain-${ee.texture}${"atlas"===ee.texture?ee.atlasCount:""}${ee.animated?"-anim":""}${ee.alphaTest?"-test":""}${ee.lighting?"-lit":""}-dir${ee.dirLightCount}${ee.packed?"-packed":""}${fM(ee)?`-sp${ee.packVariant}`:""}${ee.liquid?"-liquid":""}${ee.resting?"-rest":""}`
}

function WM(ee) {
  let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const le = function(ee) {
    let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const je = "none" !== ee.texture,
      le = "atlas" === ee.texture,
      Me = ee.dirLightCount > 0,
      ae = fM(ee);
    if (ee.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${ee.dirLightCount}`);
    let Re = 1,
      ne = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (le) {
      ee.animated && (ne += `@group(2) @binding(${Re++}) var<storage, read> animDataPerTex: array<f32>;\n`), ne += `@group(2) @binding(${Re++}) var atlasSampler: sampler;\n`;
      for (let Qe = 0; Qe < ee.atlasCount; Qe++) ne += `@group(2) @binding(${Re++}) var textureAtlas${Qe}: texture_2d_array<f32>;\n`
    } else "single" === ee.texture && (ne += `@group(2) @binding(${Re++}) var diffuseSamplerSampler: sampler;\n`, ne += `@group(2) @binding(${Re++}) var diffuseSampler: texture_2d<f32>;\n`);
    const Ye = function(ee) {
        const Qe = GM,
          je = "none" !== ee.texture,
          le = "atlas" === ee.texture,
          Me = fM(ee),
          ae = ee.dirLightCount > 0;
        return ee.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${je?"uv: vec2f,":""}\n\t${le?"texAtlasIndices: f32,":""}\n\t${ee.lighting?"aPackedLightLevels: f32,":""}\n\t${Me?"blockFlagWords: vec2u,":""}\n}\n${zM}\n${LM}\n${"single"===ee.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${je?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===ee.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${le?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${ee.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${Me?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${ae?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${Qe.position}) position: vec3f,\n\t@location(${Qe.normal}) normal: vec4f,\n\t@location(${Qe.color}) color: vec4f,\n\t${je?`@location(${Qe.uv}) uv: vec2f,`:""}\n\t${ee.lighting?`@location(${Qe.packedLight}) aPackedLightLevels: f32,`:""}\n\t${Me?`@location(${Qe.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: ae ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(ee),
      re = `\n${vM}\n${pM}\n${cM}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${ne}\n${NQ}\n${Ye.declarations}\nstruct Varyings {\n\t${"none"===Qe?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${ee.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${Me?"@location(5) vTerrainLambert: f32,":""}\n\t${je?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${le?"@location(7) texAtlasIndex: f32,":""}\n\t${ee.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${ae?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${ae&&le?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${ee.resting?"":(0,Fj.q)(wM)}\n${hM}\n\n@vertex\nfn mainVertex(${Ye.parameter}) -> Varyings {\n\t${Ye.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${ae?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${LQ.c.placed}u;`:""}\n\t${ae&&le?function(ee){return Xl("vertexInputs.texAtlasIndices",oM(ee)).trim()}(ee):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${ee.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${je?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${le?function(ee){return ee?UM("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(ee.animated):""}\n\t${"single"===ee.texture&&ee.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,Fj.bb)(wM)}\n\t${(0,Fj.I)(wM,ee.dirLightCount)}\n\t${Me?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${ee.resting?"":SM}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${le?qM(ee):""}\n\t${"single"===ee.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${je?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${ee.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${Me?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${fQ}));\n\t${fM(ee)?(0,Fj.kb)(Se.c.WGSL):(0,Fj.U)(wM)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      oe = new Set;
    ee.lighting && oe.add("BLOXD_LIGHTING");
    Me && oe.add("BLOXD_TERRAIN_DIRECTIONAL");
    return Sj(re, new Map([...oe].map((ee => [ee, !0]))))
  }(ee, je);
  if (!fM(ee)) return le;
  const Me = AM(ee, le, UM, Qe, je);
  return "none" === je ? Me : `${Me}${function(ee){const Qe="none"!==ee.texture&&ee.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${ee.resting?"":SM}\n\t${ee.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${Qe&&"atlas"===ee.texture?qM(ee):""}\n\t${Qe&&"single"===ee.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${Qe?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${LQ.c.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(ee)}`
}
const CM = [{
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
  yM = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  IM = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function HM(ee, Qe) {
  return `#if defined(${ee}) && ${ee}DIRECTUV == 0\nvarying v${Qe}UV: vec2f;\n#endif`
}

function sM(ee, Qe, je) {
  return `#if defined(${ee}) && ${ee}DIRECTUV == 0\nif (uniforms.v${Qe}Infos.x==0.)\n{vertexOutputs.v${Qe}UV= (uniforms.${je}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${Qe}UV= (uniforms.${je}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function bM(ee, Qe, je) {
  return `#ifdef ${ee}\n#if ${ee}DIRECTUV == 1\n#define v${Qe}UV vMainUV1\n#elif ${ee}DIRECTUV == 2\n#define v${Qe}UV vMainUV2\n#else\nvarying v${Qe}UV: vec2f;\n#endif\nvar ${je}SamplerSampler: sampler;\nvar ${je}Sampler: texture_2d<f32>;\n#endif`
}
const dM = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  kM = 256,
  OM = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  XM = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  xM = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  EM = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  VM = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  uM = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  ZM = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  DM = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${XM}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${HM("OPACITY","Opacity")}\n${HM("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${ZM}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${xM}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${sM("OPACITY","Opacity","opacity")}\n${sM("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${EM}\n#define CUSTOM_VERTEX_MAIN_END\n${VM}\n}\n`;
const ea = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${bM("OPACITY","Opacity","opacity")}\n${bM("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${ZM}\n${uM}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((ee,Qe)=>function(ee){const Qe=`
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
  Qe
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  ee
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  Qe
}.vLightData, diffuse$ {
  ee
}.rgb, $ {
  Qe
}.vLightSpecular.rgb, diffuse$ {
  ee
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(Qe))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, Qa = /^([gimus]+)!/, ja = new Set;

function la(ee) {
  ja.has(ee) || (ja.add(ee), console.warn(`Lite: no place for plugin code at ${ee} in the standard shader: it is left out`))
}

function Ma(ee, Qe) {
  let je = ee;
  const le = new Map;
  for (const [ae, Re] of Qe) {
    var Me;
    le.set(ae, `${null!==(Me=le.get(ae))&&void 0!==Me?Me:""}${Re}\n`)
  }
  for (const [ae, Re] of le) {
    if (!ae.startsWith("!")) {
      const ee = `#define ${ae}`;
      if (!je.includes(ee)) {
        la(ae);
        continue
      }
      je = je.replace(ee, (() => `\n${Re}\n${ee}`));
      continue
    }
    let ee = ae.substring(1),
      Qe = "g";
    if (ee.startsWith("!")) Qe = "", ee = ee.substring(1);
    else {
      const je = Qa.exec(ee);
      je && (Qe = je[1], ee = ee.substring(Qe.length + 1))
    }
    const le = new RegExp(ee, Qe.includes("g") ? Qe : `${Qe}g`);
    let Me = le.exec(je);
    for (Me || la(ae); Me;) {
      const ee = Me,
        Qe = Re.replace(/\$(\d+)/g, ((Qe, je) => Number(je) < ee.length ? ee[Number(je)] : ""));
      je = je.substring(0, ee.index) + Qe + je.substring(ee.index + ee[0].length), le.lastIndex = ee.index + Qe.length, Me = le.exec(je)
    }
  }
  return je
}
const aa = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  Ra = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  na = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function Ya(ee) {
  const Qe = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let je = ee.replace(aa, ((ee, je, le, Me, ae, Re) => ("attribute" === je ? Qe.attributes.push({
    name: ae,
    type: Re
  }) : void 0 === je ? Qe.varyings.push({
    name: ae,
    type: Re,
    interpolation: oa(Re, le, Me)
  }) : Qe.uniforms.push({
    name: ae,
    type: ra(Re)
  }), "")));
  return je = je.replace(Ra, ((ee, je) => (Qe.samplers.add(je), ""))), je = je.replace(na, ((ee, je, le) => (Qe.textures.push({
    name: je,
    type: le
  }), ""))), Qe.body = je, Qe
}

function ra(ee) {
  const Qe = ee.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    je = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(Qe);
  if (!je) throw new Error(`Lite: unsupported uniform type ${ee}`);
  return je
}

function oa(ee, Qe, je) {
  return void 0 === Qe && void 0 === je ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(ee.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === Qe ? "@interpolate(flat) " : `@interpolate(${null!==Qe&&void 0!==Qe?Qe:"perspective"}, ${null!==je&&void 0!==je?je:"center"}) `
}

function Ka(ee) {
  return fa({
    defines: ee.defines,
    vertex: Ma(DM, ee.vertexCode),
    fragment: Ma(ea, ee.fragmentCode),
    members: [...CM, ...ee.defines.has("OPACITY") ? yM : [], ...ee.defines.has("EMISSIVE") ? IM : [], ...ee.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function ia(ee) {
  const Qe = ee.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (Qe === ee) throw new Error("Lite: fragment main has no return");
  return Qe
}
const Aa = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${XM}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${xM}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${EM}\n${VM}\n}\n`,
  wa = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${uM}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function fa(ee) {
  const Qe = ee.defines,
    je = Ya(Sj(ee.vertex, Qe)),
    le = Ya(Sj(ee.fragment, Qe)),
    Me = new Map;
  for (const pe of [...je.varyings, ...le.varyings]) Me.has(pe.name) || Me.set(pe.name, pe);
  const ae = [...Me.values()].map(((ee, Qe) => `\t@location(${Qe}) ${ee.interpolation}${ee.name}: ${ee.type},`)),
    Re = [...ee.members];
  for (const pe of [...je.uniforms, ...le.uniforms]) Re.some((ee => ee.name === pe.name)) || Re.push(pe);
  const ne = lj(ee.structName, Re),
    Ye = [],
    re = [];
  let oe = 1;
  const Ke = new Set;
  for (const pe of [...je.textures, ...le.textures]) {
    if (Ke.has(pe.name)) continue;
    Ke.add(pe.name);
    const ee = `${pe.name}Sampler`,
      Qe = oe++,
      je = oe++,
      le = pe.type.startsWith("texture_2d_array") ? "2d-array" : pe.type.startsWith("texture_cube") ? "cube" : "2d";
    Ye.push({
      name: pe.name,
      binding: Qe,
      samplerBinding: je,
      dimension: le
    }), re.push(`@group(2) @binding(${Qe}) var ${pe.name}: ${pe.type};`), re.push(`@group(2) @binding(${je}) var ${ee}: sampler;`)
  }
  for (const pe of [...je.samplers, ...le.samplers])
    if (!Ke.has(pe.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${pe} has no texture`);
  const ie = [vM, OM, ne.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${ee.structName};`, ...re].join("\n"),
    Ae = je.attributes,
    we = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...je.attributes.map(((ee, Qe) => `\t@location(${Qe}) ${ee.name}: ${ee.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    fe = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...ae, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    Ne = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...le.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...ae, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", NQ, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${fQ}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    Pe = ee => {
      for (const Qe of ne.stridedArrays) ee = ee.replace(new RegExp(`\\b${Qe}\\s*\\[(.*?)\\]`, "g"), `${Qe}[$1].el`);
      return ee
    };
  return {
    vertex: `${ie}\n${we}\n${fe}\n${Pe(je.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${ie}\n${Ne}\n${ia((me=Pe(le.body),me.includes("fragmentInputs.position")?me.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):me))}`,
    attributes: Ae,
    material: ne,
    textures: Ye
  };
  var me
}
const Na = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  Pa = ee => ({
    name: ee,
    type: "vec3"
  }),
  ma = ee => ({
    name: ee,
    type: "float"
  }),
  pa = [Pa("viewFrom"), ma("exposureScale"), Pa("zenithOffset"), ma("fogOn"), Pa("up"), ma("ditherOn"), Pa("sun"), ma("turbidity"), Pa("tint"), ma("rayleigh"), Pa("sunDir"), ma("mieStrength"), Pa("inScatterR"), ma("mieFocus"), Pa("inScatterM"), ma("sunE"), Pa("extinctionBeta"), ma("sunsetMix"), ma("mieScale"), ma("mieBase"), ma("mieSlope"), ma("sunDiscE"), ma("exposure")],
  ca = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  va = lj("EarthSkyUniforms", [...pa, ma("stars")]),
  Sa = lj("EarthSkyUniforms", [...pa, ...Mj]),
  ha = "starsCovered",
  Ga = "EARTH_SKY_GATE_OPEN",
  Fa = lj("EarthSkyUniforms", [...pa, ma(ha), ...Mj]),
  ga = "cone",
  ta = {
    name: ga,
    type: "vec4",
    arraySize: 2
  },
  Ba = lj("EarthSkyUniforms", [...pa, ma(ha), ...Mj, ta]),
  za = lj("EarthSkyUniforms", [...pa, ma("stars"), ta]),
  [La, Ta, Ua, qa] = ["input.position.x", "input.position.y", `sky.${ga}[0]`, `sky.${ga}[1]`],
  Ja = `dot(${qa}.yzw, vec3f(${La}, ${Ta}, 1.0))`,
  Wa = `${Ja} * abs(${Ja}) > ${La} * (${Ua}.x * ${La} + ${Ua}.y * ${Ta} + ${Ua}.w) + ${Ta} * (${Ua}.z * ${Ta} + ${qa}.x) + 1.0`;

function Ca(ee) {
  return `${vM}\n${OM}\n${ee.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const ya = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${Na.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  Ia = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  Ha = Object.entries(sQ).map((ee => {
    let [Qe, je] = ee;
    return `const TONE_${Qe}: f32 = ${je};`
  })).join(" "),
  sa = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  ba = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  da = `@group(2) @binding(${ba.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${ba.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function ka(ee, Qe) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${kQ};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${ee};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${Qe};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function Oa() {
  const [ee, Qe] = uQ;
  return `${va.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${Ia}\n${Ha}\n${sa}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${ka("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${ee-1}.0, ${Qe-1}.0))) * ${bQ}, 1.0);\n}\n`
}
const Xa = `@group(2) @binding(${ca.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${ca.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  xa = `override ${Ga}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function Ea(ee, Qe) {
  let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${NQ}\n${Qe?Xa:""}${Ia}\n${da}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${Ha}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${sa}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${ka("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${bQ};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${ej("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${ee}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===Qe?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${fQ}) { colour.a = ${je}; }\n\treturn colour;\n}\n`
}

function Va(ee) {
  return `earthSky-sp${ee}`
}

function ua(ee) {
  let {
    stars: Qe = !0,
    cover: je = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === ee) {
    const ee = Ca(va),
      je = DQ("sky", VQ("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      le = [ba, ca];
    return {
      vertex: ee + ya,
      fragment: ee + Ea(je, Qe ? "add" : "read"),
      attributes: [],
      material: va,
      textures: le
    }
  }
  const le = (0, JQ.d)(ee, "sky"),
    Me = je ? Ba : le.stars ? Fa : Sa,
    ae = Ca(Me),
    Re = fj("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    ne = `\tlet skyColour = ${le.hooks.light}(${Re}).colour;\n`,
    {
      scattering: Ye,
      defaultLight: re
    } = {
      scattering: EQ(Aj),
      defaultLight: Nj("sky", Aj, !0)
    },
    oe = le.stars ? xa : "",
    Ke = `${Ga} && sky.${ha} != 0.0`,
    ie = je ? `(${Ke}) || ${Wa}` : Ke,
    Ae = le.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${ie})` : "1.0";
  return {
    vertex: ae + ya,
    fragment: `${(0,qQ.J)()}${Ye}${re}${oe}${le.code}${ae}${Ea(ne,null,Ae)}`,
    attributes: [],
    material: Me,
    textures: [ba]
  }
}

function Za() {
  let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const Qe = ee ? za : va,
    je = Ca(Qe);
  return {
    vertex: je + ya,
    fragment: je + `${Xa}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${ee?`select(1.0, 0.0, ${Wa})`:"1.0"});\n}\n`,
    attributes: [],
    material: Qe,
    textures: [ca]
  }
}
const Da = {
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
class eR {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(ee, Qe, je, le, Me) {
    je !== this.pipeline && (ee.setPipeline(je), this.pipeline = je), ee.setBindGroup(1, le, [Me]);
    const ae = Qe.material.bindGroup;
    ae !== this.materialGroup && (ee.setBindGroup(2, ae), this.materialGroup = ae);
    const Re = Qe.program.packGroup;
    Re && Re !== this.packGroup && (ee.setBindGroup(qQ.f, Re), this.packGroup = Re);
    const {
      vertexBuffers: ne,
      vertexOffsets: Ye
    } = this;
    for (let re = 0; re < Qe.vertexBuffers.length; re++) ne[re] === Qe.vertexBuffers[re] && Ye[re] === Qe.vertexOffsets[re] || (ee.setVertexBuffer(re, Qe.vertexBuffers[re], Qe.vertexOffsets[re]), ne[re] = Qe.vertexBuffers[re], Ye[re] = Qe.vertexOffsets[re]);
    Qe.indexBuffer && Qe.indexBuffer !== this.indexBuffer && (ee.setIndexBuffer(Qe.indexBuffer, Qe.indexFormat), this.indexBuffer = Qe.indexBuffer)
  }
}
class QR {
  constructor(ee, Qe, je, le) {
    this.modelMeshes = ee, this.Ije = Qe, this.maker = je, this.warnOnce = le, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (ee, Qe) => {
      (Qe < -1 || Qe > 1) && this.warnOnce(`group:${Qe}`, `rendering group ${Qe} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(ee) {
    this.collectGroup(ee, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(ee, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(ee, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.Ije.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(jR), this.transparentDraws.sort(lR)
  }
  collectGroup(ee, Qe, je, le, Me) {
    const ae = this.modelMeshes.group(Qe),
      Re = this.Ije.group(Qe),
      ne = 0 === Qe ? null === Re || void 0 === Re ? void 0 : Re.opaque : void 0;
    this.collectList(ee, null === ae || void 0 === ae ? void 0 : ae.opaque, ne || null === Re || void 0 === Re ? void 0 : Re.opaque, Qe, !1, je, Me), ne && (this.Ije.drawn += this.maker.bundleDraws(ee, ne, Qe)), this.collectList(ee, null === ae || void 0 === ae ? void 0 : ae.alphaTest, void 0, Qe, !1, je, Me), this.collectList(ee, null === ae || void 0 === ae ? void 0 : ae.transparent, null === Re || void 0 === Re ? void 0 : Re.transparent, Qe, !0, le, Me)
  }
  collectList(ee, Qe, je, le, Me, ae, Re) {
    var ne;
    const Ye = ae.length;
    Qe && this.maker.pushDraws(ee, Qe.units, Qe.units.length, le, Me, ae, Qe.rows), je && (this.Ije.drawn += this.maker.pushDraws(ee, je, je.length, le, Me, ae));
    const re = Me ? null === (ne = this.modelMeshes.group(le)) || void 0 === ne ? void 0 : ne.text : void 0;
    re && this.maker.pushDraws(ee, re.units, re.units.length, le, !0, ae, re.rows), Re && MR(ae, Ye)
  }
}

function jR(ee, Qe) {
  return ee.program.id - Qe.program.id || ee.material.owner.uniqueId - Qe.material.owner.uniqueId
}

function lR(ee, Qe) {
  return ee.material.owner.uniqueId - Qe.material.owner.uniqueId
}

function MR(ee, Qe) {
  for (let je = Qe + 1; je < ee.length; je++) {
    const le = ee[je];
    let Me = je - 1;
    for (; Me >= Qe && lR(ee[Me], le) > 0; Me--) ee[Me + 1] = ee[Me];
    ee[Me + 1] = le
  }
}
const aR = {};

function RR(ee) {
  return ee.hasThinInstances ? "thin" : ee.Goe || ee._userInstancedBuffersStorage ? "instanced" : "none"
}

function nR(ee, Qe, je) {
  return ee ? (je._needUVs = !0, ee.optimizeUVAllocation && (0, te.I)(ee.matrix) ? (je[`${Qe}DIRECTUV`] = ee.uvSet + 1, je[`MAINUV${ee.uvSet+1}`] = !0) : je[`${Qe}DIRECTUV`] = 0, !0) : (je[`${Qe}DIRECTUV`] = 0, !1)
}

function YR(ee) {
  const Qe = new Map;
  for (const je in ee) {
    if (95 === je.charCodeAt(0)) continue;
    const le = ee[je],
      Me = typeof le;
    "number" === Me || "string" === Me ? Qe.set(je, String(le)) : le && "function" !== Me && Qe.set(je, !0)
  }
  return Qe
}

function rR(ee) {
  let Qe = "";
  for (const [je, le] of ee) Qe += !0 === le ? `${je};` : `${je}=${le};`;
  return Qe
}

function oR(ee) {
  const Qe = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: je
    }
    of ee.features)
    for (const ee in je) Qe[ee] = je[ee];
  return Qe
}

function KR(ee) {
  const Qe = ee.parts.geometry;
  return null !== Qe && void 0 !== Qe && Qe.live ? Qe : null
}

function iR(ee) {
  var Qe;
  return null !== (Qe = KR(ee)) && void 0 !== Qe ? Qe : aR
}
class AR {
  constructor(ee, Qe, je) {
    let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = ee, this.warnOnce = Qe, this.programWithModel = je, this.packFailed = le, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(ee, Qe, je, le, Me) {
    const ae = Qe.owner;
    let Re = this.drawStates.get(Qe);
    if (!Re) {
      const ee = Qe.parts.materials[Qe.range];
      if (!ee) return this.warnOnce("model", `${je.name} on ${ae.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      Re = {
        defines: oR(ee),
        model: ee,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: Me,
        groupId: le,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(Qe, Re)
    }
    if (this.programCurrent(Re, Qe, Me, le)) return Re.program;
    const {
      model: ne
    } = Re, Ye = iR(Qe), re = this.instanceLayout(ae, Me), oe = this.definesBits(ae);
    if (!this.prepareModelDefines(ee, ae, ne, Re.defines, le, Me)) return null;
    Re.instancing = Me, Re.groupId = le, Re.modelVersion = ne.version, Re.geometry = Ye, Re.instanceLayout = re, Re.definesBits = oe;
    const Ke = rR(YR(Re.defines));
    return Ke === Re.definesKey && Re.packVariant === this.modelPackVariant && Re.program && !this.packFailed(Re.program) || (Re.definesKey = Ke, Re.packVariant = this.modelPackVariant, Re.program = this.programWithModel(ne, Re.defines, Ke)), Re.program
  }
  programCurrent(ee, Qe, je, le) {
    return null !== ee.program && !this.packFailed(ee.program) && ee.instancing === je && ee.groupId === le && this.definesHold(ee, Qe, je)
  }
  definesHold(ee, Qe, je) {
    return ee.modelVersion === ee.model.version && ee.geometry === iR(Qe) && ee.instanceLayout === this.instanceLayout(Qe.owner, je) && ee.definesBits === this.definesBits(Qe.owner) && ee.packVariant === this.modelPackVariant
  }
  modelPackKind(ee) {
    var Qe;
    return 0 === this.modelPackVariant ? null : null !== (Qe = (0, Fe.w)(ee, Ge.g.name)) && void 0 !== Qe && Qe.active ? "placed" : ee.item ? "item" : ee.lifeform ? "lifeform" : ee.box ? "box" : null
  }
  instanceLayout(ee, Qe) {
    var je, le, Me;
    return "thin" === Qe ? null !== (Me = this.resources.vje.get(ee)) && void 0 !== Me ? Me : null : "instanced" === Qe && null !== (je = null === (le = ee._userInstancedBuffersStorage) || void 0 === le ? void 0 : le.interleavedKinds) && void 0 !== je ? je : null
  }
  definesBits(ee) {
    const Qe = this.view;
    return (ee.visibility < 1 ? 1 : 0) | (ee.hasVertexAlpha ? 2 : 0) | (ee.applyFog ? 4 : 0) | (ee.useVertexColors ? 8 : 0) | (ee.nonUniformScaling ? 16 : 0) | (Qe.fogEnabled && 0 !== Qe.fogMode ? 32 : 0) | (Qe.lightsEnabled ? 64 : 0) | Qe.lightCount << 7
  }
  prepareLightDefines(ee, Qe, je) {
    let le = 0;
    if (this.view.lightsEnabled && !Qe) {
      const Qe = Math.min(je, 4);
      for (; le < this.view.lightCount && (ee[`LIGHT${le}`] = !0, ee[`LITE_LIGHT${le}_SLOT`] = le, le++, ee._needNormals = !0, le !== Qe););
    }
    for (let Me = le; Me < 4; Me++) ee[`LIGHT${Me}`] = !1, ee[`LITE_LIGHT${Me}_SLOT`] = void 0
  }
  prepareModelDefines(ee, Qe, je, le, Me, ae) {
    const {
      features: Re
    } = je;
    le._needNormals = !1, le._needUVs = !1;
    const ne = this.view;
    this.prepareLightDefines(le, je.disableLighting, je.maxSimultaneousLights), le.MAINUV1 = !1, le.MAINUV2 = !1;
    const Ye = je.diffuseTexture;
    Ye ? (le._needUVs = !0, le.DIFFUSE = !0, Ye.optimizeUVAllocation && (0, te.I)(Ye.matrix) ? (le.DIFFUSEDIRECTUV = Ye.uvSet + 1, le[`MAINUV${Ye.uvSet+1}`] = !0) : le.DIFFUSEDIRECTUV = 0, Ye.uvSet > 1 && this.warnOnce(`uvset:${je.name}`, `${je.name} samples UV set ${Ye.uvSet+1}, which is not supported`)) : (le.DIFFUSE = !1, le.DIFFUSEDIRECTUV = 0);
    const re = je.opacityTexture,
      oe = je.emissiveTexture;
    le.OPACITY = nR(re, "OPACITY", le), le.OPACITYRGB = null !== re && re.getAlphaFromRGB, le.EMISSIVE = nR(oe, "EMISSIVE", le), (re && re.uvSet > 1 || oe && oe.uvSet > 1) && this.warnOnce(`uvset:${je.name}`, `${je.name} samples a UV set past 2, which is not supported`);
    const Ke = je.reflectionTexture,
      ie = null !== Ke;
    if (ie) {
      if (!this.resources.boundTexture(Ke)) return !1;
      le._needNormals = !0
    }
    le.REFLECTION = ie, le.REFLECTIONMAP_3D = ie, le.REFLECTIONMAP_SKYBOX = ie, le.REFLECTIONMAP_OPPOSITEZ = ie && (ee.useRightHandedSystem ? !Ke.invertZ : Ke.invertZ), le.ROUGHNESS = ie && je.roughness > 0, le.REFLECTIONOVERALPHA = ie && je.useReflectionOverAlpha, le.LITE_REFLECTION_LUMINANCE = ie && "cube" === Ke.source.kind && Ke.source.luminance, (Qe.skeleton || Qe.morphTargetManager) && this.warnOnce(`skin:${Qe.name}`, `${Qe.name} has bones or morph targets, which are not supported`), le.FOG = je.fogEnabled && Qe.applyFog && ne.fogEnabled && 0 !== ne.fogMode, le.NONUNIFORMSCALING = Qe.nonUniformScaling;
    const {
      visibility: Ae,
      hasVertexAlpha: we
    } = Qe;
    le.ALPHATEST = (0, Fe._)(je, Ae, we), le.ALPHAFROMDIFFUSE = (0, Fe.mb)(je), le.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== je.transparencyMode, le.ALPHABLEND = null === je.transparencyMode || (0, Fe.Z)(je, Ae, we), le.PREMULTIPLYALPHA = 7 === je.alphaMode || 8 === je.alphaMode, le.EMISSIVEASILLUMINATION = je.useEmissiveAsIllumination, le.LINKEMISSIVEWITHDIFFUSE = je.linkEmissiveWithDiffuse, le.TWOSIDEDLIGHTING = !je.backFaceCulling && je.twoSidedLighting, le.INSTANCES = "none" !== ae, le.THIN_INSTANCES = "thin" === ae, le.LITE_FRONT_LAYER = Me >= 1;
    for (const {
        feature: he,
        state: Ge,
        active: Fe
      }
      of Re) {
      var fe, Ne;
      if (Fe) null === (fe = (Ne = (0, UQ.g)(he)).prepareDefinesBeforeAttributes) || void 0 === fe || fe.call(Ne, Ge, le, ee, Qe)
    }
    this.modelPackKind(je) && (le._needNormals = !0), le.NORMAL = le._needNormals && Qe.isVerticesDataPresent("normal"), le.UV1 = le._needUVs && Qe.isVerticesDataPresent("uv"), le.UV2 = le._needUVs && Qe.isVerticesDataPresent("uv2");
    const Pe = Qe.useVertexColors && Qe.isVerticesDataPresent("color");
    le.VERTEXCOLOR = Pe, le.VERTEXALPHA = Qe.hasVertexAlpha && Pe, le.INSTANCESCOLOR = "none" !== ae && Qe.isVerticesDataPresent("instanceColor");
    for (const {
        feature: he,
        state: Ge,
        active: Fe
      }
      of Re) {
      var me, pe;
      if (Fe) null === (me = (pe = (0, UQ.g)(he)).prepareDefines) || void 0 === me || me.call(pe, Ge, le, ee, Qe, je)
    }
    const ce = ee.Dw();
    for (const {
        feature: he,
        state: Ge,
        active: Fe
      }
      of Re) {
      var ve, Se;
      if (Fe && !1 === (null === (ve = (Se = (0, UQ.g)(he)).isReadyForSubMesh) || void 0 === ve ? void 0 : ve.call(Se, Ge, le, ee, ce))) return !1
    }
    return !0
  }
}

function wR(ee, Qe, je) {
  return ee.codeVersion !== Qe.version && function(ee, Qe) {
    const je = [],
      le = [];
    for (const {
        feature: ie,
        state: Ae,
        active: we
      }
      of Qe.features) {
      var Me, ae, Re, ne;
      if (we) fR(null === (Me = (ae = (0, UQ.g)(ie)).getCustomCode) || void 0 === Me ? void 0 : Me.call(ae, Ae, "vertex", Se.c.WGSL), je), fR(null === (Re = (ne = (0, UQ.g)(ie)).getCustomCode) || void 0 === Re ? void 0 : Re.call(ne, Ae, "fragment", Se.c.WGSL), le)
    }
    const Ye = [];
    for (const {
        feature: ie,
        state: Ae
      }
      of Qe.features) {
      var re, oe;
      const ee = null === (re = (oe = (0, UQ.g)(ie)).getUniforms) || void 0 === re ? void 0 : re.call(oe, Ae, Se.c.WGSL);
      for (const Qe of null !== (Ke = null === ee || void 0 === ee ? void 0 : ee.ubo) && void 0 !== Ke ? Ke : []) {
        var Ke;
        Qe.size && Qe.type && Ye.push({
          name: Qe.name,
          type: Qe.type,
          arraySize: Qe.arraySize
        })
      }
    }
    ee.vertexCode = je, ee.fragmentCode = le, ee.pluginUniforms = Ye, ee.codeKey = JSON.stringify([je, le, Ye]), ee.codeVersion = Qe.version
  }(ee, Qe), `${je}#${ee.codeKey}`
}

function fR(ee, Qe) {
  if (ee)
    for (const je in ee) ee[je] && Qe.push([je, ee[je]])
}
const NR = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class PR {
  constructor(ee) {
    this.warnOnce = ee, this.states = new Map
  }
  renderState(ee, Qe, je, le) {
    var Me;
    let ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      Re = null !== (Me = ee.sideOrientation) && void 0 !== Me ? Me : Qe.sideOrientation;
    Qe._getWorldMatrixDeterminant() < 0 && (Re = 0 === Re ? 1 : 0);
    const ne = "triangle-list" === ae,
      Ye = je ? ee.alphaMode : 0,
      re = (!je || (0 === Ye || ee.forceDepthWrite)) && !ee.disableDepthWrite,
      oe = ne && ee.backFaceCulling ? ee.cullBackFaces ? "back" : "front" : "none",
      Ke = ne && 0 !== Re ? "ccw" : "cw",
      ie = ee.depthFunction,
      Ae = ne ? ee.zOffset : 0,
      we = ne ? ee.zOffsetUnits : 0,
      fe = !ee.disableColorWrite;
    return le && le.alphaMode === Ye && le.depthWrite === re && le.depthFunction === ie && le.cullMode === oe && le.frontFace === Ke && le.zOffset === Ae && le.zOffsetUnits === we && le.colourWrite === fe && le.topology === ae ? le : this.stateFor(Ye, re, ie, oe, Ke, Ae, we, fe, ae)
  }
  stateFor(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
    const re = `${ee}|${Qe}|${je}|${le}|${Me}|${ae}|${Re}|${ne}|${Ye}`;
    let oe = this.states.get(re);
    if (!oe) {
      var Ke;
      const ie = ee ? aQ(ee) : null;
      ee && !ie && this.warnOnce(`alpha:${ee}`, `alpha mode ${ee} is not supported`), oe = {
        key: re,
        alphaMode: ee,
        depthFunction: je,
        zOffset: ae,
        zOffsetUnits: Re,
        topology: Ye,
        blend: ie,
        depthWrite: Qe,
        depthCompare: je && null !== (Ke = NR.get(je)) && void 0 !== Ke ? Ke : null,
        cullMode: le,
        frontFace: Me,
        depthBias: -Re,
        depthBiasSlopeScale: -ae,
        colourWrite: ne
      }, this.states.set(re, oe)
    }
    return oe
  }
}
var mR = je(41199);

function pR(ee) {
  if (!ee.frozen) return -1;
  let Qe = ee.version;
  for (const {
      feature: je,
      state: le,
      active: Me
    }
    of ee.features) {
    if (!Me || !je.bind) continue;
    const ee = (0, UQ.g)(je).uniformsVersion;
    if (!ee) return -1;
    Qe += ee(le)
  }
  return Qe
}
class cR {
  constructor(ee, Qe, je) {
    this.slots = ee, this.data = Qe, this.textures = je, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(ee, Qe) {
    this.write4(ee, Qe, 0, 0, 0, 1)
  }
  updateFloat2(ee, Qe, je) {
    this.write4(ee, Qe, je, 0, 0, 2)
  }
  updateFloat3(ee, Qe, je, le) {
    this.write4(ee, Qe, je, le, 0, 3)
  }
  updateFloat4(ee, Qe, je, le, Me) {
    this.write4(ee, Qe, je, le, Me, 4)
  }
  updateVector3(ee, Qe) {
    this.write4(ee, Qe.x, Qe.y, Qe.z, 0, 3)
  }
  updateVector4(ee, Qe) {
    this.write4(ee, Qe.x, Qe.y, Qe.z, Qe.w, 4)
  }
  updateColor3(ee, Qe) {
    this.write4(ee, Qe.r, Qe.g, Qe.b, 0, 3)
  }
  updateColor4(ee, Qe, je) {
    this.write4(ee, Qe.r, Qe.g, Qe.b, je, 4)
  }
  updateFloatsFrom(ee, Qe, je, le) {
    const Me = this.slots.get(ee);
    if (!Me) return;
    const ae = this.data,
      Re = Me.offset;
    for (let ne = 0; ne < le; ne++) ae[Re + ne] = Qe[je + ne]
  }
  updateFloat3TimesFloats(ee, Qe, je, le) {
    const Me = this.slots.get(ee);
    if (!Me) return;
    const ae = this.data,
      Re = Me.offset;
    ae[Re] = Qe[je] * le[0], ae[Re + 1] = Qe[je + 1] * le[1], ae[Re + 2] = Qe[je + 2] * le[2]
  }
  Zje(ee, Qe) {
    const je = this.slots.get(ee);
    je && this.data.set(Qe.m, je.offset)
  }
  updateMatrixFloats(ee, Qe) {
    const je = this.slots.get(ee);
    je && this.data.set(Qe, je.offset)
  }
  updateFloatArray(ee, Qe) {
    const je = this.slots.get(ee);
    if (!je) return;
    if (!je.arraySize || je.stride === je.floats) return void this.data.set(Qe, je.offset);
    const le = Math.min(Qe.length, je.floats * je.arraySize);
    for (let Me = 0; Me < le; Me++) this.data[je.offset + Math.floor(Me / je.floats) * je.stride + Me % je.floats] = Qe[Me]
  }
  updateArray(ee, Qe) {
    this.updateFloatArray(ee, Qe)
  }
  setTexture(ee, Qe) {
    this.textures.set(ee, Qe), this.expected.delete(ee)
  }
  expectTexture(ee) {
    this.textures.set(ee, null), this.expected.add(ee)
  }
  write4(ee, Qe, je, le, Me, ae) {
    const Re = this.slots.get(ee);
    if (!Re) return;
    const ne = this.data,
      Ye = Re.offset;
    ne[Ye] = Qe, ae > 1 && (ne[Ye + 1] = je), ae > 2 && (ne[Ye + 2] = le), ae > 3 && (ne[Ye + 3] = Me)
  }
}

function vR(ee, Qe) {
  const je = dM,
    le = mR.g,
    Me = ee.lights,
    ae = Math.min(ee.lightCount, 8);
  for (let Re = 0; Re < ae; Re++) {
    const ee = je.lights + Re * je.lightStride,
      ae = Re * mR.b;
    Qe[ee] = Me[ae + le.vector], Qe[ee + 1] = Me[ae + le.vector + 1], Qe[ee + 2] = Me[ae + le.vector + 2], Qe[ee + 3] = Me[ae + le.kind] === mR.e.directional ? 1 : 0, Qe[ee + 4] = Me[ae + le.diffuse], Qe[ee + 5] = Me[ae + le.diffuse + 1], Qe[ee + 6] = Me[ae + le.diffuse + 2], Qe[ee + 7] = Me[ae + le.range], Qe[ee + 8] = Me[ae + le.specular], Qe[ee + 9] = Me[ae + le.specular + 1], Qe[ee + 10] = Me[ae + le.specular + 2], Qe[ee + 11] = Me[ae + le.range]
  }
  Qe[je.fogInfos] = ee.fogMode, Qe[je.fogInfos + 1] = ee.fogStart, Qe[je.fogInfos + 2] = ee.fogEnd, Qe[je.fogInfos + 3] = ee.fogDensity, Qe[je.fogColour] = ee.fogColour[0], Qe[je.fogColour + 1] = ee.fogColour[1], Qe[je.fogColour + 2] = ee.fogColour[2], Qe[je.outputHeight] = ee.renderHeight, Qe[je.animTick] = ee.animTick, Qe[je.timeMs] = ee.timeMs
}
class SR {
  constructor(ee) {
    this.instancesOf = ee
  }
  refreshModelUniforms(ee, Qe, je, le) {
    const Me = pR(je);
    if (Me >= 0 && Me === Qe.heldVersion && Qe.textures.get("diffuseSampler") === je.diffuseTexture && Qe.textures.get("reflectionCubeSampler") === je.reflectionTexture && Qe.textures.get("opacitySampler") === je.opacityTexture && Qe.textures.get("emissiveSampler") === je.emissiveTexture) return !0;
    if (Me < 0)
      for (const ae of this.instancesOf(je)) ae.heldVersion = -1;
    return this.writeModelUniforms(ee, Qe, je, le), Qe.heldVersion = Me, !1
  }
  writeModelUniforms(ee, Qe, je, le) {
    const {
      ubo: Me
    } = Qe, ae = je.diffuseTexture, Re = je.diffuseColor;
    Me.updateFloat4("vDiffuseColor", Re[0], Re[1], Re[2], je.alpha), ae && (Me.updateFloat2("vDiffuseInfos", ae.uvSet, ae.level), Me.updateMatrixFloats("diffuseMatrix", ae.matrix)), Me.updateFloat("alphaCutOff", je.alphaCutOff), Me.updateFloatsFrom("vEmissiveColor", je.emissiveColor, 0, 3), Me.updateFloat3TimesFloats("vAmbientColor", le.ambientColour, 0, je.ambientColor);
    const ne = je.specularColor;
    Me.updateFloat4("vSpecularColor", ne[0], ne[1], ne[2], je.specularPower), Me.setTexture("diffuseSampler", ae);
    const Ye = je.opacityTexture;
    Ye && (Me.updateFloat2("vOpacityInfos", Ye.uvSet, Ye.level), Me.updateMatrixFloats("opacityMatrix", Ye.matrix)), Me.setTexture("opacitySampler", Ye);
    const re = je.emissiveTexture;
    re && (Me.updateFloat2("vEmissiveInfos", re.uvSet, re.level), Me.updateMatrixFloats("emissiveMatrix", re.matrix)), Me.setTexture("emissiveSampler", re);
    const oe = je.reflectionTexture;
    oe && Me.updateMatrixFloats("reflectionMatrix", oe.matrix), Me.updateFloat2("vReflectionInfos", oe ? oe.level * ee.iblIntensity : 0, je.roughness), Me.setTexture("reflectionCubeSampler", oe);
    const Ke = ee.Dw();
    for (const {
        feature: we,
        state: fe,
        active: Ne
      }
      of je.features) {
      var ie, Ae;
      if (Ne) null === (ie = (Ae = (0, UQ.g)(we)).bind) || void 0 === ie || ie.call(Ae, fe, Me, ee, Ke)
    }
  }
}

function hR(ee) {
  const Qe = ee.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(Qe) ? "u32" : /i32|^vec\di$/.test(Qe) ? "i32" : "f32"
}

function GR(ee, Qe) {
  const je = ee.getSize(),
    le = hR(Qe),
    Me = ee => 4 === je ? `${ee}x4` : 2 === je ? `${ee}x2` : null;
  if ("f32" === le) {
    if (5126 === ee.type) return 1 === je ? "float32" : je >= 2 && je <= 4 ? `float32x${je}` : null;
    if (!ee.normalized) return null;
    switch (ee.type) {
      case 5121:
        return Me("unorm8");
      case 5120:
        return Me("snorm8");
      case 5123:
        return Me("unorm16");
      case 5122:
        return Me("snorm16")
    }
    return null
  }
  const ae = "u32" === le ? "uint" : "sint";
  switch (ee.type) {
    case 5125:
    case 5124:
      return 1 === je ? `${ae}32` : je <= 4 ? `${ae}32x${je}` : null;
    case 5121:
    case 5120:
      return Me(`${ae}8`);
    case 5123:
    case 5122:
      return Me(`${ae}16`)
  }
  return null
}

function FR(ee) {
  var Qe;
  const je = /(8|16|32)(?:x(\d))?$/.exec(ee);
  return je ? Number(je[1]) / 8 * Number(null !== (Qe = je[2]) && void 0 !== Qe ? Qe : 1) : 4
}
class gR {
  constructor(ee, Qe, je) {
    this.resources = ee, this.limits = Qe, this.warnOnce = je, this.layouts = new Map
  }
  resolveInputs(ee, Qe, je, le) {
    const Me = [],
      ae = je.program.attributes,
      Re = [];
    for (let oe = 0; oe < ae.length; oe++) {
      const je = ae[oe],
        ne = je.optional ? null : this.resources.vertexInput(ee, je.name, le);
      if (!ne) {
        const ee = hR(je.type),
          Qe = "u32" === ee ? "uint32x4" : "i32" === ee ? "sint32x4" : "float32x4";
        Re.push(null);
        const le = Me.find((ee => null === ee.data));
        le ? le.attributes.push({
          shaderLocation: oe,
          offset: 0,
          format: Qe
        }) : Me.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: oe,
            offset: 0,
            format: Qe
          }]
        });
        continue
      }
      const Ye = ne.getBuffer();
      Re.push(ne);
      const re = GR(ne, je.type);
      if (!re) return this.warnOnce(`format:${Qe}:${je.name}`, `${Qe}'s ${je.name} (type ${ne.type}, size ${ne.getSize()}) has no WebGPU vertex format`), null;
      const Ke = ne.getIsInstanced() ? "instance" : "vertex",
        ie = ne.byteStride,
        Ae = FR(re),
        we = Me.find((ee => ee.data === Ye && ee.stride === ie && ee.step === Ke && ne.byteOffset >= ee.base && ne.byteOffset - ee.base + Ae <= ie));
      we ? we.attributes.push({
        shaderLocation: oe,
        offset: ne.byteOffset - we.base,
        format: re
      }) : Me.push({
        data: Ye,
        base: ne.byteOffset,
        stride: ie,
        step: Ke,
        attributes: [{
          shaderLocation: oe,
          offset: 0,
          format: re
        }]
      })
    }
    if (Me.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${Qe}`, `${Qe} needs ${Me.length} vertex buffers`), null;
    let ne = "";
    for (const oe of Me) {
      ne += `${oe.stride}${"instance"===oe.step?"i":"v"}`;
      for (const ee of oe.attributes) ne += `,${ee.shaderLocation}:${ee.offset}:${ee.format}`;
      ne += ";"
    }
    let Ye = this.layouts.get(ne);
    Ye || (Ye = {
      key: ne,
      buffers: Me.map((ee => ({
        arrayStride: ee.stride,
        stepMode: ee.step,
        attributes: ee.attributes
      }))),
      instanceEnds: Me.map((ee => {
        let Qe = -1;
        if ("instance" === ee.step)
          for (const je of ee.attributes) Qe = Math.max(Qe, je.offset + FR(je.format));
        return Qe
      }))
    }, this.layouts.set(ne, Ye));
    const re = Me.map((ee => ee.base));
    return {
      program: je,
      sources: Re,
      layout: Ye,
      slotData: Me.map((ee => ee.data)),
      mI: re,
      buffers: [],
      offsets: re,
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

function tR(ee, Qe, je, le) {
  const Me = Qe.program.program.attributes;
  for (let ae = 0; ae < Me.length; ae++) {
    if ((Me[ae].optional ? null : je.vertexInput(ee, Me[ae].name, le)) !== Qe.sources[ae]) return !1
  }
  return !0
}
var BR = je(40907);
const zR = new BR.Qf,
  LR = new BR.Qf,
  TR = new BR.Quaternion,
  UR = new Float64Array(3),
  qR = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  JR = new WeakMap,
  WR = new Float64Array(16);

function CR(ee, Qe, je) {
  var le;
  const Me = je.worldMatrix;
  ee.updateFloat3("viewFrom", Me[12], Me[13], Me[14]), ee.updateFloatsFrom("zenithOffset", Qe.cameraOffset, 0, 3), ee.updateFloatsFrom("up", Qe.up, 0, 3), Qe.luminance > 0 && JR.set(Qe, Qe.luminance);
  const ae = null !== (le = JR.get(Qe)) && void 0 !== le ? le : 0;
  var Re;
  ee.updateFloat("exposure", ae), ee.updateFloat("exposureScale", ae > 0 ? (Re = ae, Math.log2(2 / Math.pow(Re, 4))) : 0), ee.updateFloat("turbidity", Qe.turbidity), ee.updateFloat("rayleigh", Qe.rayleigh), ee.updateFloat("mieStrength", Qe.mieCoefficient), ee.updateFloat("mieFocus", Qe.mieDirectionalG), ee.updateFloatsFrom("tint", Qe.tint, 0, 3), ee.updateFloat("fogOn", Qe.fog && je.fogEnabled && 0 !== je.fogMode ? 1 : 0), ee.updateFloat("ditherOn", Qe.dithering ? 1 : 0);
  const ne = Qe.sunPosition;
  if (zR.set(ne[0], ne[1], ne[2]), !Qe.useSunPosition) {
    const ee = Math.PI * (Qe.inclination - .5),
      je = 2 * Math.PI * (Qe.azimuth - .5);
    zR.set(Qe.distance * Math.cos(je) * Math.cos(ee), Qe.distance * Math.sin(-ee), Qe.distance * Math.sin(je) * Math.cos(ee)), BR.Quaternion.FromUnitVectorsToRef(BR.Qf.UpReadOnly, LR.set(Qe.up[0], Qe.up[1], Qe.up[2]), TR), zR.rotateByQuaternionToRef(TR, zR)
  }
  ee.updateVector3("sun", zR), UR[0] = zR.x, UR[1] = zR.y, UR[2] = zR.z;
  const Ye = HQ(Qe, UR, qR);
  ee.updateFloatsFrom("sunDir", Ye.sunDir, 0, 3), ee.updateFloat("sunE", Ye.sunE), ee.updateFloatsFrom("inScatterR", Ye.inScatterR, 0, 3), ee.updateFloatsFrom("inScatterM", Ye.inScatterM, 0, 3), ee.updateFloatsFrom("extinctionBeta", Ye.extinctionBeta, 0, 3), ee.updateFloat("sunsetMix", Ye.sunsetMix), ee.updateFloat("sunDiscE", Ye.sunDiscE), ee.updateFloat("mieScale", Ye.mieScale), ee.updateFloat("mieBase", Ye.mieBase), ee.updateFloat("mieSlope", Ye.mieSlope)
}

function yR(ee, Qe) {
  const je = Qe.fogEnabled && 0 !== Qe.fogMode ? 1 : 0,
    le = Qe.fogColour;
  ee.updateFloat3("fogColour", le[0] * je, le[1] * je, le[2] * je), ee.updateFloatsFrom("skyLightColour", Qe.skyLightColour, 0, 3), ee.updateFloatsFrom("ambientLightColour", Qe.ambientLightColour, 0, 3);
  const Me = Qe.Fae;
  ee.updateFloat("sunOpacity", Me[0]), ee.updateFloat("moonOpacity", Me[1]), ee.updateFloat("starOpacity", Me[2])
}

function IR(ee, Qe) {
  const je = WR;
  je[0] = Qe.far, je[5] = Qe.far, je[10] = Qe.far, je[15] = 1;
  const le = ee.infiniteDistance;
  for (let Me = 0; Me < 3; Me++) je[12 + Me] = ee.position[Me] + (le ? Qe.worldMatrix[12 + Me] : 0);
  return WR
}
var HR;
const sR = "earth-sky-lut",
  bR = new WeakMap;

function dR(ee) {
  let Qe = bR.get(ee);
  if (!Qe) {
    const je = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    Qe = {
      view: ee.createTexture({
        label: sR,
        size: [...uQ],
        format: "rgba16float",
        usage: je
      }).createView(),
      sampler: ee.createSampler({
        label: sR,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, bR.set(ee, Qe)
  }
  return Qe
}

function kR() {
  const {
    lookup: ee,
    lookupSampler: Qe
  } = qQ.y, je = GPUShaderStage.FRAGMENT;
  return [{
    binding: ee,
    visibility: je,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: Qe,
    visibility: je,
    sampler: {
      type: "filtering"
    }
  }]
}

function OR(ee) {
  const {
    view: Qe,
    sampler: je
  } = dR(ee), {
    lookup: le,
    lookupSampler: Me
  } = qQ.y;
  return [{
    binding: le,
    resource: Qe
  }, {
    binding: Me,
    resource: je
  }]
}
const XR = [...new Set((null !== (HR = Oa().match(/\bsky\.\w+/g)) && void 0 !== HR ? HR : []).map((ee => ee.slice(4))))].map((ee => va.slots.get(ee)));
class xR {
  constructor(ee, Qe) {
    this.device = ee, this.handle = {}, this.drawn = new Float32Array(va.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const je = dR(ee);
    this.target = je.view, Qe.bindEngineTexture(this.handle, je), this.layout = ee.createBindGroupLayout({
      label: sR,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(ee, Qe) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: je
    } = this;
    if (XR.every((Qe => {
        let {
          offset: le,
          floats: Me
        } = Qe;
        for (let ae = le; ae < le + Me; ae++)
          if (ee[ae] !== je[ae]) return !1;
        return !0
      }))) return;
    let le = this.groups.get(Qe);
    le || (le = this.device.createBindGroup({
      label: sR,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: Qe
        }
      }]
    }), this.groups.set(Qe, le)), this.pending = {
      data: ee,
      group: le
    }
  }
  encode(ee) {
    const {
      pending: Qe,
      pipeline: je
    } = this;
    if (!Qe || !je) return;
    this.pending = null, this.drawn.set(Qe.data.subarray(0, this.drawn.length));
    const le = ee.beginRenderPass({
      label: sR,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    le.setPipeline(je), le.setBindGroup(0, Qe.group), le.draw(3), le.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const ee = this.device.createShaderModule({
      label: sR,
      code: Oa()
    });
    this.device.createRenderPipelineAsync({
      label: sR,
      layout: this.device.createPipelineLayout({
        label: sR,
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
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", ee), oQ(this.device, "mesh", sR, ee)
    }))
  }
}
var ER = je(41369),
  VR = je(41238);
const uR = new Float64Array(9),
  ZR = new Float64Array(3),
  DR = new Float64Array(4);

function en(ee, Qe) {
  return uR[3 * ee] * uR[3 * Qe] + uR[3 * ee + 1] * uR[3 * Qe + 1] + uR[3 * ee + 2] * uR[3 * Qe + 2]
}

function Qn(ee, Qe, je) {
  return ZR[ee] * ZR[Qe] - en(ee, Qe) / je
}

function jn(ee, Qe, je, le, Me) {
  const ae = Math.sqrt(Qe * Qe - ee * je),
    Re = Math.floor((Qe - ae) / je) - 2,
    ne = Math.ceil((Qe + ae) / je) + 2,
    Ye = je > 0 && Re <= ne;
  DR[Me] = Ye ? Math.min(Math.max(Re, 0), le) : 0, DR[Me + 1] = Ye ? Math.min(Math.max(ne, 0), le) : le
}

function Mn(ee, Qe, je, le, Me, ae) {
  ee[4 * Qe] = je, ee[4 * Qe + 1] = le, ee[4 * Qe + 2] = Me, ee[4 * Qe + 3] = ae
}

function an(ee, Qe, je, le, Me) {
  const ae = Qe;
  if (ae[1] || ae[3] || ae[4] || ae[7] || ae[12] || ae[13] || ae[15] || !(ae[0] && ae[5] && ae[11] && le > 0 && Me > 0)) return !1;
  const Re = 1 / ae[11],
    ne = 2 / (ae[0] * le),
    Ye = -2 / (ae[5] * Me),
    re = -(1 + ae[8] * Re) / ae[0],
    oe = (1 - ae[9] * Re) / ae[5];
  for (let fe = 0; fe < 3; fe++) uR[fe] = je[fe] * ne, uR[3 + fe] = je[4 + fe] * Ye, uR[6 + fe] = je[fe] * re + je[4 + fe] * oe + je[8 + fe] * Re;
  const Ke = en(2, 2),
    ie = Math.cos(ee.angle) * Math.sqrt(Ke);
  if (!(ie > 0)) return !1;
  const Ae = ee.uniform,
    we = ee.screen;
  we[0] = en(0, 0) / Ke, we[1] = 2 * en(0, 1) / Ke, we[2] = en(1, 1) / Ke, we[3] = 2 * en(0, 2) / Ke, we[4] = 2 * en(1, 2) / Ke;
  for (let fe = 0; fe < 3; fe++) ZR[fe] = (uR[3 * fe] * Ae[0] + uR[3 * fe + 1] * Ae[1] + uR[3 * fe + 2] * Ae[2]) / ie, we[5 + fe] = ZR[fe];
  return function(ee, Qe, je, le) {
    const Me = Qn(0, 0, ee),
      ae = Qn(0, 1, ee),
      Re = Qn(1, 1, ee),
      ne = Qn(0, 2, ee),
      Ye = Qn(1, 2, ee),
      re = Qn(2, 2, ee),
      oe = Me * Re - ae ** 2;
    jn(Re * re - Ye ** 2, ae * Ye - ne * Re, oe, Qe, 0), jn(Me * re - ne ** 2, ae * ne - Me * Ye, oe, je, 2);
    const Ke = DR[0],
      ie = DR[1],
      Ae = DR[2],
      we = DR[3];
    Mn(le, 0, 0, 0, Qe, Ae), Mn(le, 1, 0, we, Qe, je - we), Mn(le, 2, 0, Ae, Ke, we - Ae), Mn(le, 3, ie, Ae, Qe - ie, we - Ae), Mn(le, 4, Ke, Ae, ie - Ke, we - Ae)
  }(Ke, le, Me, ee.cut), ee.width = le, ee.height = Me, !0
}
class Rn {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function nn(ee, Qe, je, le, Me) {
  const ae = ee[Qe + 12] - je[0],
    Re = ee[Qe + 13] - je[1],
    ne = ee[Qe + 14] - je[2],
    Ye = Math.hypot(ae, Re, ne),
    re = Math.hypot(ee[Qe], ee[Qe + 1], ee[Qe + 2]),
    oe = Math.hypot(ee[Qe + 4], ee[Qe + 5], ee[Qe + 6]);
  return Ye > 0 && re > 0 && oe > 0 && (Me.angle = Math.atan(Math.hypot(re, oe) / (2 * Ye)) + le, Me.pad = le, Me.ringTan = 1.6 * Math.min(re, oe) / (2 * Ye), Me.uniform[0] = ae / Ye, Me.uniform[1] = Re / Ye, Me.uniform[2] = ne / Ye, Me.uniform[3] = Math.cos(Me.angle), !0)
}

function Yn(ee, Qe, je) {
  const le = Math.min(Math.abs(ee[0]) * Qe, Math.abs(ee[5]) * je) / 2;
  return le > 0 ? Math.atan(1 / le) : Math.PI / 2
}

function rn(ee, Qe) {
  const je = ee.angle + Qe;
  return Qe <= ee.pad && je < Math.PI / 2 && Math.tan(je) <= ee.ringTan
}

function Kn(ee, Qe) {
  const je = ee.uniform,
    le = -Math.sin(ee.angle);
  for (let Me = 8; Me < 24; Me += 4)
    if (Qe[Me] * je[0] + Qe[Me + 1] * je[1] + Qe[Me + 2] * je[2] < le) return !1;
  return !0
}
const An = (ee, Qe) => ({
    srcFactor: ee,
    dstFactor: Qe,
    operation: "add"
  }),
  wn = new WeakMap,
  fn = {
    color: Da.color,
    alpha: An("one", "one-minus-src-alpha")
  };
class Nn {
  constructor() {
    this.geometry = (0, VR.h)(function() {
      const ee = (0, ER.k)({
          width: 1,
          height: 1
        }),
        {
          positions: Qe,
          normals: je,
          uvs: le,
          indices: Me
        } = ee,
        ae = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const Re of [1, 1.6])
        for (let Me = 0; Me < 4; Me++) Qe.push(ee.positions[3 * Me] * Re, ee.positions[3 * Me + 1] * Re, 0), je.push(0, 0, -1), le.push((ee.uvs[2 * Me] - .5) * Re + .5, (ee.uvs[2 * Me + 1] - .5) * Re + .5), ae.push(1, 1, 1, 0);
      for (let Re = 0; Re < 4; Re++) {
        const ee = (Re + 1) % 4;
        Me.push(4 + Re, 8 + Re, 8 + ee, 4 + Re, 8 + ee, 4 + ee)
      }
      return {
        positions: Qe,
        normals: je,
        uvs: le,
        indices: Me,
        named: {
          color: ae
        }
      }
    }()), this.cone = new Rn, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new Rn, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  UA(ee, Qe, je) {
    this.projection.set(je.projectionMatrix);
    const le = Yn(je.projectionMatrix, je.renderWidth, je.renderHeight),
      Me = this.eye;
    for (let Re = 0; Re < 3; Re++) Me[Re] = je.worldMatrix[12 + Re];
    this.width = je.renderWidth, this.height = je.renderHeight, this.sighted = null;
    let ae = null;
    for (const Re of ee) {
      const ee = Re.material.model,
        ne = Re.slotOffset / 4,
        Ye = this.spare;
      if (null !== ee && void 0 !== ee && ee.skyBody && ee.alpha * Qe[ne + 16] > 0 && (this.sighted ??= Re, nn(Qe, ne, Me, le, Ye) && Kn(Ye, je.frustum) && rn(Ye, le))) {
        if (ae) return null;
        ae = Re, this.spare = this.cone, this.cone = Ye, this.opaque = ee.alpha * Qe[ne + 16] >= 1
      }
    }
    return ae && an(this.cone, je.projectionMatrix, je.worldMatrix, je.renderWidth, je.renderHeight) ? ae : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(ee, Qe, je) {
    const le = this.madeOf;
    return le[0] === ee && le[1] === Qe && le[2] === je.program && le[3] === je.state || (le.splice(0, 4, ee, Qe, je.program, je.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(ee, Qe) {
    (this.building ? Qe && this.complete : this.warmOn.has(ee)) ? this.warmOn.add(ee): (this.warmOn.delete(ee), this.cold = !0)
  }
  secondKey(ee) {
    let Qe = this.secondKeys.get(ee);
    return Qe || (Qe = {}, this.secondKeys.set(ee, Qe)), Qe
  }
  warm(ee) {
    for (const Qe of ee) this.warmDraw(Qe)
  }
  warmDraw(ee) {
    let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    ee ? Qe.push(ee) : this.complete = !1
  }
  set(ee, Qe, je, le, Me, ae, Re) {
    for (const ne of ee) ne === Me ? this.list.push(ae, Re) : this.list.push(ne === ee[0] ? Qe : ne === je ? le : ne);
    this.twins.set(Qe, ee[0]), this.needs.push(Qe, ee[0]), le && (this.twins.set(le, je), this.needs.push(le, je)), this.needs.push(ae, Re)
  }
  setNight(ee, Qe, je, le) {
    this.list.push(ee[0], le, Qe);
    for (const Me of ee) Me !== ee[0] && Me !== Qe && Me !== je && this.list.push(Me);
    this.needs.push(ee[0], Qe, le)
  }
  draw(ee, Qe) {
    if (0 === this.twins.size) return Qe(this.list);
    const {
      cut: je,
      width: le,
      height: Me
    } = this.cone, ae = this.one;
    let Re = 0;
    for (const ne of this.list) {
      const Ye = this.twins.get(ne);
      if (ae[0] = ne, Ye) {
        for (let le = 0; le < je.length; le += 4) je[le + 2] > 0 && je[le + 3] > 0 && (ee.setScissorRect(je[le], je[le + 1], je[le + 2], je[le + 3]), ae[0] = le < 16 ? Ye : ne, Re += Qe(ae));
        ee.setScissorRect(0, 0, le, Me)
      } else Re += Qe(ae)
    }
    return Re
  }
  fits(ee) {
    const {
      targetWidth: Qe,
      targetHeight: je
    } = ee;
    return Qe === this.cone.width && je === this.cone.height && rn(this.cone, Yn(this.projection, Qe, je))
  }
  aheadOn(ee) {
    return this.ahead && ee.targetWidth === this.width && ee.targetHeight === this.height
  }
}
class Pn {
  constructor(ee, Qe) {
    this.device = ee, this.resources = Qe, this.version = 0, this.data = new Float32Array(nj.floats), this.ubo = new cR(nj.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(ee, Qe, je, le) {
    var Me;
    if (! function(ee) {
        return !!ee && Qj.e.some((Qe => {
          var je;
          return !(null === (je = (0, JQ.g)(ee.defineFor(Qe))) || void 0 === je || !je.sky)
        }))
      }(le)) return;
    const ae = this.ubo;
    let Re = rj;
    Qe && (CR(ae, Qe, ee), yR(ae, ee), ae.updateFloat4("fogInfos", ee.fogMode, ee.fogStart, ee.fogEnd, ee.fogDensity), ae.updateFloatsFrom("boxCentre", IR(Qe, ee), 12, 3), ae.updateFloat("boxHalf", ee.far / 2), Re = oj);
    let ne = null;
    !Qe && je && (ne = this.resources.boundTexture(je), ne && (ae.updateMatrixFloats("cubeMatrix", je.matrix), ae.updateFloat("cubeLevel", je.level), ae.updateFloat("cubeOppositeZ", je.invertZ ? 1 : 0), ae.updateFloat("cubeLuminance", "cube" === je.source.kind && je.source.luminance ? 1 : 0), Re = Kj)), ae.updateFloatsFrom("clear", ee.clearColour, 0, 3), ae.updateFloat("kind", Re), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (Me = ne) && void 0 !== Me ? Me : this.standInCube())
  }
  entries() {
    var ee;
    const Qe = qQ.y,
      je = null !== (ee = this.cube) && void 0 !== ee ? ee : this.standInCube();
    return [{
      binding: Qe.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: Qe.cube,
      resource: je.view
    }, {
      binding: Qe.sampler,
      resource: je.sampler
    }, ...OR(this.device)]
  }
  bindCube(ee) {
    var Qe;
    (null === (Qe = this.cube) || void 0 === Qe ? void 0 : Qe.view) === ee.view && this.cube.sampler === ee.sampler || (this.cube = ee, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * nj.floats,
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
var mn = je(42746);
const pn = new WeakMap,
  cn = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  vn = new WeakMap;

function Sn(ee) {
  let Qe = vn.get(ee);
  if (!Qe) {
    const je = qQ.v,
      le = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      Me = ee.createTexture({
        label: "shader-pack-noise",
        size: [je, je],
        format: "rgba8unorm",
        usage: le
      });
    ee.queue.writeTexture({
      texture: Me
    }, (0, qQ.M)(), {
      bytesPerRow: 4 * je
    }, [je, je]);
    const ae = ee.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    Qe = {
      view: Me.createView(),
      sampler: ae
    }, vn.set(ee, Qe)
  }
  return Qe
}
const hn = {
  tile: new WeakMap,
  reach: new WeakMap
};

function Gn(ee, Qe) {
  let je = hn[Qe].get(ee);
  if (!je) {
    const le = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [Me, ae] = "tile" === Qe ? ["sky-cells", "r32float"] : ["sky-cell-reach", mn.i.reach.format];
    je = ee.createTexture({
      label: Me,
      size: [mn.i.size, mn.i.size],
      format: ae,
      usage: le
    }).createView(), hn[Qe].set(ee, je)
  }
  return je
}

function Fn(ee) {
  return Gn(ee, "tile")
}

function gn(ee) {
  return Gn(ee, "reach")
}

function tn(ee) {
  return `${ee.depth?"-depth":""}${ee.sunShadow?"-shadow":""}${ee.shadowMask?"-mask":""}${ee.sky?"-sky":""}${ee.noise?"-noise":""}${ee.cells?"-cells":""}${"reach"===ee.cells?"-reach":""}`
}

function Bn(ee) {
  let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${ee.depth||Qe&&ee.shadowMask?"terrain-":""}shader-pack-inputs${tn(ee)}`
}

function zn(ee, Qe) {
  let je = pn.get(ee);
  je || (je = new Map, pn.set(ee, je));
  const le = tn(Qe);
  let Me = je.get(le);
  if (!Me) {
    const ae = [{
      binding: qQ.c,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: qQ.i
      }
    }, {
      binding: qQ.E,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (Qe.depth && ae.push({
        binding: qQ.x,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), Qe.sunShadow && ae.push(... function() {
        const ee = GPUShaderStage.FRAGMENT,
          Qe = qQ.A;
        return [{
          binding: Qe.uniform,
          visibility: ee,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: Qe.wA,
          visibility: ee,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Qe.special,
          visibility: ee,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Qe.volume,
          visibility: ee,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: Qe.sampler,
          visibility: ee,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: Qe.entities,
          visibility: ee,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Qe.entityGrids,
          visibility: ee,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), Qe.shadowMask && ae.push({
        binding: qQ.C,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), Qe.sky && ae.push(... function() {
        const ee = GPUShaderStage.FRAGMENT,
          Qe = qQ.y;
        return [{
          binding: Qe.uniform,
          visibility: ee,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * nj.floats
          }
        }, {
          binding: Qe.cube,
          visibility: ee,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: Qe.sampler,
          visibility: ee,
          sampler: {
            type: "filtering"
          }
        }, ...kR()]
      }()), Qe.noise && ae.push(... function() {
        const ee = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: qQ.r.texture,
          visibility: ee,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: qQ.r.sampler,
          visibility: ee,
          sampler: {
            type: "filtering"
          }
        }]
      }()), Qe.cells) {
      const ee = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      ae.push({
        binding: mn.i.texture,
        visibility: ee,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === Qe.cells && ae.push({
        binding: mn.i.reach.texture,
        visibility: ee,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    Me = ee.createBindGroupLayout({
      label: Bn(Qe),
      entries: ae
    }), je.set(le, Me)
  }
  return Me
}

function Ln(ee) {
  return zn(ee, cn)
}

function Tn(ee, Qe) {
  if (!Qe) return !1;
  const je = (0, JQ.g)(ee);
  return !!je && yl(je, Qe)
}

function Un(ee) {
  var Qe;
  return !(null === (Qe = (0, JQ.g)(ee)) || void 0 === Qe || !Qe.sky)
}

function qn(ee) {
  var Qe;
  return !(null === (Qe = (0, JQ.g)(ee)) || void 0 === Qe || !Qe.noise)
}

function Jn(ee) {
  const Qe = (0, JQ.g)(ee);
  return null !== Qe && void 0 !== Qe && Qe.skyCellReach ? "reach" : !(null === Qe || void 0 === Qe || !Qe.skyCells) && "tile"
}

function Wn(ee, Qe) {
  let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!fM(Qe)) return [];
  return [zn(ee, {
    depth: YM(Qe.packVariant),
    sunShadow: Tn(Qe.packVariant, je),
    shadowMask: le,
    sky: Un(Qe.packVariant),
    noise: qn(Qe.packVariant),
    cells: Jn(Qe.packVariant)
  })]
}
class Cn {
  constructor(ee, Qe) {
    let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = ee, this.sunShadow = je, this.sky = le, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(qQ.i), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = ee.createBuffer({
      label: "shader-pack-inputs",
      size: qQ.i,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const Me = (0, qQ.F)(Qe);
    this.textures = ee.createBuffer({
      label: "shader-pack-textures",
      size: Me.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), ee.queue.writeBuffer(this.textures, 0, Me), this.bindGroup = ee.createBindGroup({
      label: "shader-pack-inputs",
      layout: Ln(ee),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: qQ.c,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: qQ.E,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(ee, Qe, je) {
    (0, qQ.N)(this.data, {
      seconds: ee.seconds(),
      lit: je,
      renderOffset: ee.renderOffset(),
      sunDirection: ee.sunDirection(),
      eyePosition: Qe,
      shadowDirection: ee.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(ee, Qe) {
    var je;
    let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      ae = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      Re = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const ne = Qe ? this.sunShadow : null;
    if ((Qe || le) && !ne) throw new Error("A shader pack program binds sun shadows on a page without them");
    const Ye = Me ? this.sky : null;
    if (Me && !Ye) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!ee && !ne && !Ye && !ae && !Re) return this.bindGroup;
    ee && this.depthView !== ee && (this.depthView = ee, this.forgetGroups((ee => ee.depth))), le && this.maskView !== le && (this.maskView = le, this.forgetGroups((ee => !!ee.shadowMask))), Ye && this.skyVersion !== Ye.version && (this.skyVersion = Ye.version, this.forgetGroups((ee => !!ee.sky)));
    const re = (ee ? 1 : 0) | (ne ? 2 : 0) | (le ? 4 : 0) | (Ye ? 8 : 0) | (ae ? 16 : 0) | (Re ? 32 : 0) | ("reach" === Re ? 64 : 0);
    let oe = null === (je = this.partsBindGroups[re]) || void 0 === je ? void 0 : je.group;
    if (!oe) {
      const Qe = {
          depth: !!ee,
          sunShadow: !!ne,
          shadowMask: !!le,
          sky: Me,
          noise: ae,
          cells: Re
        },
        je = this.entries();
      if (ee && je.push({
          binding: qQ.x,
          resource: ee
        }), ne && je.push(...ne.entries()), le && je.push({
          binding: qQ.C,
          resource: le
        }), Ye && je.push(...Ye.entries()), ae) {
        const {
          view: ee,
          sampler: Qe
        } = Sn(this.device);
        je.push({
          binding: qQ.r.texture,
          resource: ee
        }, {
          binding: qQ.r.sampler,
          resource: Qe
        })
      }
      Re && je.push({
        binding: mn.i.texture,
        resource: Fn(this.device)
      }), "reach" === Re && je.push({
        binding: mn.i.reach.texture,
        resource: gn(this.device)
      }), oe = this.device.createBindGroup({
        label: Bn(Qe, !0),
        layout: zn(this.device, Qe),
        entries: je
      }), this.partsBindGroups[re] = {
        parts: Qe,
        group: oe
      }
    }
    return oe
  }
  forgetGroups(ee) {
    for (const [Qe, je] of this.partsBindGroups.entries()) je && ee(je.parts) && (this.partsBindGroups[Qe] = void 0)
  }
  bind(ee, Qe) {
    let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    ee.setBindGroup(qQ.f, this.bindGroupFor(Qe, je, le, Me, ae, Re))
  }
}
const yn = {
  name: "earthSky",
  uniqueId: -1
};
class In {
  constructor(ee, Qe, je) {
    this.meshes = ee, this.device = Qe, this.resources = je, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new Nn, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0
  }
  packSkyProgram() {
    const ee = this.skyPackVariant,
      Qe = Va(ee),
      je = this.meshes.programOnce(Qe, Qe, {
        ...cn,
        noise: qn(ee),
        cells: Jn(ee)
      }, "the shader pack's sky program, so the sky draws without the pack", (() => ua(ee)));
    return je && !je.failed ? je : this.plainEarthSky(!1)
  }
  plainEarthSky(ee) {
    return ee ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", ua(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", ua(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const ee = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(Va(this.skyPackVariant));
    return ee && !ee.failed ? ee.key : "earthSky"
  }
  pushEarthSky(ee, Qe) {
    this.earthSkyLut ??= new xR(this.device, this.resources);
    const je = this.meshes.lists.skyDraws[0],
      le = je && function(ee) {
        var Qe;
        const je = ee.material.model,
          le = null === je || void 0 === je ? void 0 : je.reflectionTexture,
          Me = null === (Qe = ee.unit) || void 0 === Qe ? void 0 : Qe.owner;
        if (null === je || void 0 === je || !je.stars || !le || "cube" !== le.source.kind || !le.source.luminance || le.invertZ || !Me) return !1;
        return function(ee) {
          for (let Qe = 0; Qe < 16; Qe++)
            if (ee[Qe] !== (Qe % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(le.matrix) && Me.infiniteDistance && function(ee) {
          const Qe = ee[0];
          return Qe > 0 && ee[5] === Qe && ee[10] === Qe && 0 === ee[1] && 0 === ee[2] && 0 === ee[4] && 0 === ee[6] && 0 === ee[8] && 0 === ee[9]
        }(Me.getWorldMatrix().m) && !(je.fogEnabled && Me.applyFog)
      }(je) ? je : null;
    let Me = null;
    if (le) {
      const ee = le.material.model.reflectionTexture;
      Me = this.starsAt ??= {
        cube: ee,
        brightness: 0
      }, Me.cube = ee, Me.brightness = function(ee, Qe) {
        var je, le;
        const Me = ee.material.model;
        return Me.reflectionTexture.level * Qe * Me.alpha * (null !== (je = null === (le = ee.unit) || void 0 === le ? void 0 : le.owner.visibility) && void 0 !== je ? je : 1)
      }(le, Qe)
    }
    if (0 !== this.skyPackVariant) return void this.pushPackSky(ee, le, Me);
    const ae = !!Me && Me.brightness > 0,
      Re = this.earthSkyDraw(this.plainEarthSky(ae), ee, Me);
    if (!Re) return;
    this.placeEarthSky(Re, ee);
    const ne = this.meshes.compiling > 0 || !Re.inputs.pipeline;
    !ae && ne ? this.standIn(Re, this.plainEarthSky(!0), ee, Me) : ne && this.earthSkyStarless && this.standIn(Re, this.earthSkyStarless, ee, null), le && this.meshes.lists.skyDraws.shift(), Re.warms = le, this.meshes.lists.skyDraws.unshift(Re)
  }
  pushPackSky(ee, Qe, je) {
    const le = this.packSkyProgram(),
      Me = le.program.material.slots.has(ha),
      ae = Qe && je.brightness > 0 && Me ? this.starsProgram(!1) : null,
      Re = ae && this.earthSkyDraw(ae, ee, je),
      ne = this.earthSkyDraw(le, ee, null);
    if (!ne) return;
    this.placeEarthSky(ne, ee);
    const Ye = Re && this.earthSkyDraw(le, ee, null, !0);
    Ye && (Ye.slotOffset = Re.slotOffset = ne.slotOffset, Ye.whileCompiling = ne, Ye.needs = Re, Re.whileCompiling = Qe, Re.needs = Ye, this.meshes.lists.skyDraws[0] = Re), this.meshes.lists.skyDraws.unshift(Ye || ne), Me && this.pushSkyBodyCover(ee, le, Ye ? Re : null, je)
  }
  pushSkyBodyCover(ee, Qe, je, le) {
    const Me = this.skyBodyCover,
      ae = this.meshes.lists.skyDraws,
      Re = Me.UA(ae, this.meshes.meshSlots.data, this.meshes.view),
      ne = Me.sighted;
    if (!ne && !le) return;
    if (this.coverProgram(Qe), !Re) {
      if (ne && (Me.ahead = !0, Me.warming("ahead", Qe, ne))) {
        if (Me.warmDraw(this.bodyCoverDraw(ne, ne.program, 2)), this.ringedProgram(ne)) {
          const ae = this.coverDraws(ee, Qe, je, le, ne);
          Me.warm(je ? ae : [ae[0], ae[2], ae[3]]), this.warmCoverGate(ee, Qe, je)
        }
        je || this.warmDusk(ee, Qe)
      }
      return
    }
    const Ye = null !== je && Me.opaque,
      re = Me.warming(Ye ? "once" : je ? "pass" : "day", Qe, Re);
    if (Ye) {
      const ne = this.bodyCoverDraw(Re, Re.program, 2);
      return void(ne && (ne.count = 6, Me.setNight(ae, je, Re, ne), re && this.ringedProgram(Re) && (Me.warm(this.coverDraws(ee, Qe, je, le, Re)), this.warmCoverGate(ee, Qe, je))))
    }
    const oe = this.coverDraws(ee, Qe, je, le, Re),
      Ke = oe[0],
      ie = oe[1],
      Ae = oe[2],
      we = oe[3];
    Ke && Ae && we && (ie || !je) && (Ke.slotOffset = ae[0].slotOffset, ie && (ie.slotOffset = Ke.slotOffset), Me.set(ae, Ke, je, ie, Re, Ae, we), re && (Me.warmDraw(this.bodyCoverDraw(Re, Re.program, 2)), this.warmCoverGate(ee, Qe, je))), re && !je && (Me.ahead ||= !this.ringedProgram(Re), this.warmDusk(ee, Qe))
  }
  warmCoverGate(ee, Qe, je) {
    const le = this.coverProgram(Qe);
    this.skyBodyCover.warmDraw(le && this.earthSkyDraw(le, ee, null, null === je, this.skyBodyCover.cone.screen))
  }
  warmDusk(ee, Qe) {
    const je = this.skyBodyCover;
    je.warmDraw(this.earthSkyDraw(this.starsProgram(!1), ee, null), je.dusk), je.warmDraw(this.earthSkyDraw(this.starsProgram(!0), ee, null, !1, je.cone.screen), je.dusk), je.warmDraw(this.earthSkyDraw(Qe, ee, null, !0), je.dusk)
  }
  coverDraws(ee, Qe, je, le, Me) {
    const ae = this.coverProgram(Qe),
      Re = this.skyBodyCover.cone.screen,
      ne = this.coverMade;
    ne[0] = ae && this.earthSkyDraw(ae, ee, null, null !== je, Re), ne[1] = je && this.earthSkyDraw(this.starsProgram(!0), ee, le, !1, Re);
    const Ye = this.ringedProgram(Me);
    return ne[2] = Ye && this.bodyCoverDraw(Me, Ye, 0), ne[3] = Ye && ne[2] && this.bodyCoverDraw(Me, Ye, 1), ne
  }
  coverProgram(ee) {
    var Qe;
    if ((null === (Qe = this.covered) || void 0 === Qe ? void 0 : Qe[0]) !== ee) {
      const Qe = this.meshes.programOnce(`${ee.key}-cover`, `${ee.key}-cover`, ee.packParts, "the sky's cover of the sun and moon", (() => ua(this.skyPackVariant, {
        cover: !0
      })));
      this.covered = [ee, Qe], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(ee) {
    return ee ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", Za(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", Za(), "earthSky")
  }
  ringedProgram(ee) {
    const Qe = this.ringedPrograms.get(ee.program);
    if (void 0 !== Qe) return Qe;
    const je = this.meshes.drawDefines.drawStates.get(ee.unit);
    if (!je) return null;
    const le = je.defines,
      Me = {
        ...le,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      ae = le.ALPHABLEND && !(le.ALPHATEST || le.VERTEXCOLOR || le.INSTANCES || le.PREMULTIPLYALPHA) ? this.meshes.programWithModel(je.model, Me, rR(YR(Me))) : null;
    return this.ringedPrograms.set(ee.program, ae), ae
  }
  bodyCoverDraw(ee, Qe, je) {
    const le = this.skyBodyCover.geometry,
      Me = ee.material.model,
      ae = this.meshes.modelInstance(Me, Qe),
      Re = ae.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(ee.unit.owner.yE(), ae, Me, this.meshes.view),
      ne = 1 === je ? this.skyBodyCover.secondKey(ae) : ae,
      Ye = this.meshes.bindMaterial(ae, Re) && this.meshes.vertexInputs(ne, le, "skyBodyCover", Qe, le),
      re = this.resources.modelIndex(le),
      oe = this.resources.gpuBuffer(re);
    if (!Ye || !oe) return null;
    const Ke = this.meshes.makeDraw(Qe, Ye, function(ee) {
      let Qe = wn.get(ee);
      if (!Qe) {
        const je = An("dst-alpha", "one-minus-dst-alpha");
        Qe = [{
          ...ee,
          key: `${ee.key}|cover-body1`,
          blend: An("zero", "one"),
          blendAlpha: An("zero", "src-alpha")
        }, {
          ...ee,
          key: `${ee.key}|cover-body2`,
          blend: je,
          blendAlpha: An("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...ee,
          key: `${ee.key}|cover-night`,
          blend: je,
          blendAlpha: An("zero", "zero"),
          canvasAlphaOne: !0
        }], wn.set(ee, Qe)
      }
      return Qe
    }(ee.state)[je], ae, 1);
    return Ke.indexBuffer = oe, Ke.indexFormat = this.resources.indexFormat(re), Ke.count = 30, Ke.slotOffset = ee.slotOffset, Ke
  }
  placeEarthSky(ee, Qe) {
    this.earthSkyLut.update(ee.material.data, ee.material.buffer);
    const je = IR(Qe, this.meshes.view);
    ee.slotOffset = this.meshes.writeMeshSlot(je, 1), ee.whileCompiling = null, ee.warms = null
  }
  standIn(ee, Qe, je, le) {
    const Me = Qe === ee.program ? null : this.earthSkyDraw(Qe, je, le);
    Me && (Me.slotOffset = ee.slotOffset, Me.whileCompiling = Me.needs = Me.warms = null, ee.whileCompiling = Me)
  }
  earthSkyDraw(ee, Qe, je) {
    let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const ae = le ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let Re = ae.get(ee);
    Re || (Re = this.meshes.newMaterialInstance(yn, null, ee), Re.ubo.setTexture(ba.name, this.earthSkyLut.handle), ae.set(ee, Re)), CR(Re.ubo, Qe, this.meshes.view), Me && Re.ubo.updateFloatsFrom(ga, Me, 0, 8), "earthSky" === ee.kind ? (Re.ubo.updateFloat("stars", je ? je.brightness : 0), Re.ubo.setTexture(ca.name, je ? je.cube : this.noStarsCube())) : (yR(Re.ubo, this.meshes.view), Re.ubo.updateFloat(ha, le ? 1 : 0));
    const ne = this.meshes.vertexInputs(Re, yn, "earthSky", ee, null);
    if (ee.failed || !ne || !this.meshes.bindMaterial(Re, !1)) return null;
    let Ye = ne.state;
    if (!Ye)
      if (Ye = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), ee === this.earthSkyStarsOnly || ee === this.earthSkyStarsCover) {
        const {
          color: Qe,
          alpha: je
        } = ee === this.earthSkyStarsOnly ? Da : fn;
        Ye = {
          ...Ye,
          key: `${Ye.key}|stars`,
          blend: Qe,
          blendAlpha: je
        }
      } else le && (Ye = {
        ...Ye,
        key: `${Ye.key}|open`,
        gateOpen: !0
      });
    const re = this.meshes.makeDraw(ee, ne, Ye, Re, 1);
    return re.count = Na.length, re
  }
  noStarsCube() {
    if (!this.noStars) {
      const ee = "earth-sky-no-stars",
        Qe = this.device.createTexture({
          label: ee,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: Qe.createView({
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
const Hn = "sky-cells",
  sn = new WeakMap;

function bn(ee, Qe) {
  return ee.createBindGroupLayout({
    label: Hn,
    entries: Qe
  })
}
class dn {
  constructor(ee) {
    this.device = ee, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const Qe = GPUShaderStage.COMPUTE,
      {
        out: je
      } = mn.i.bindings,
      le = bn(ee, [{
        binding: je,
        visibility: Qe,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      Me = bn(ee, [{
        binding: qQ.c,
        visibility: Qe,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: qQ.r.texture,
        visibility: Qe,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: qQ.r.sampler,
        visibility: Qe,
        sampler: {
          type: "filtering"
        }
      }]),
      ae = bn(ee, []);
    this.layout = ee.createPipelineLayout({
      label: Hn,
      bindGroupLayouts: [le, ae, ae, Me]
    });
    const Re = ee.createBuffer({
        label: Hn,
        size: qQ.i,
        usage: GPUBufferUsage.UNIFORM
      }),
      ne = Sn(ee);
    this.groups = {
      own: ee.createBindGroup({
        label: Hn,
        layout: le,
        entries: [{
          binding: je,
          resource: Fn(ee)
        }]
      }),
      empty: ee.createBindGroup({
        label: Hn,
        layout: ae,
        entries: []
      }),
      pack: ee.createBindGroup({
        label: Hn,
        layout: Me,
        entries: [{
          binding: qQ.c,
          resource: {
            buffer: Re
          }
        }, {
          binding: qQ.r.texture,
          resource: ne.view
        }, {
          binding: qQ.r.sampler,
          resource: ne.sampler
        }]
      })
    }
  }
  update(ee) {
    var Qe, je;
    const le = null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.skyCellsCodeId()) && void 0 !== Qe ? Qe : 0;
    this.readsReach = 0 !== le && !0 === (null === ee || void 0 === ee ? void 0 : ee.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), le !== this.codeId && (this.codeId = le, this.pipeline = null, this.failed = !1, 0 === le || this.baked || this.build(le));
    const Me = this.baked ? null : this.pipeline;
    (Me || (this.baked || this.failed) && this.reachDue && null !== (je = this.reach) && void 0 !== je && je.pipeline) && this.submit(Me), sn.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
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
    var Qe;
    const {
      own: je,
      empty: le,
      pack: Me
    } = this.groups, ae = this.device.createCommandEncoder({
      label: Hn
    }), Re = ae.beginComputePass({
      label: Hn
    });
    ee && (Re.setPipeline(ee), Re.setBindGroup(0, je), Re.setBindGroup(1, le), Re.setBindGroup(2, le), Re.setBindGroup(qQ.f, Me), Re.dispatchWorkgroups(mn.i.workgroups, mn.i.workgroups), this.tile = this.codeId);
    const ne = this.reachDue ? null === (Qe = this.reach) || void 0 === Qe ? void 0 : Qe.pipeline : null;
    ne && (Re.setPipeline(ne), Re.setBindGroup(0, this.reach.group), Re.dispatchWorkgroups(mn.i.reach.workgroups, mn.i.reach.workgroups), this.reached = this.tile), Re.end(), this.device.queue.submit([ae.finish()])
  }
  build(ee) {
    const Qe = (0, JQ.g)(ee).code,
      je = this.device.createShaderModule({
        label: Hn,
        code: (0, qQ.J)() + Qe + mn.d
      }),
      le = mn.i.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${Hn}-${le}`,
      layout: this.layout,
      compute: {
        module: je,
        entryPoint: le
      }
    }).then((Qe => {
      this.codeId === ee && (this.pipeline = Qe)
    }), (Qe => {
      this.codeId === ee && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", Qe), oQ(this.device, "mesh", Hn, Qe))
    }))
  }
  buildReach() {
    const {
      bindings: ee,
      entry: Qe
    } = mn.i.reach, je = GPUShaderStage.COMPUTE, le = bn(this.device, [{
      binding: ee.values,
      visibility: je,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: ee.out,
      visibility: je,
      storageTexture: {
        access: "write-only",
        format: mn.i.reach.format
      }
    }]), Me = [{
      binding: ee.values,
      resource: Fn(this.device)
    }, {
      binding: ee.out,
      resource: gn(this.device)
    }], ae = {
      group: this.device.createBindGroup({
        label: Hn,
        layout: le,
        entries: Me
      }),
      pipeline: null,
      failed: !1
    }, Re = this.device.createShaderModule({
      label: `${Hn}-reach`,
      code: mn.h
    }), ne = this.device.createPipelineLayout({
      label: `${Hn}-reach`,
      bindGroupLayouts: [le]
    });
    return this.device.createComputePipelineAsync({
      label: `${Hn}-${Qe}`,
      layout: ne,
      compute: {
        module: Re,
        entryPoint: Qe
      }
    }).then((ee => {
      ae.pipeline = ee
    }), (ee => {
      ae.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", ee), oQ(this.device, "mesh", `${Hn}-reach`, ee)
    })), ae
  }
}
const kn = 64;
class On {
  constructor(ee, Qe, je, le) {
    this.device = ee, this.layout = Qe, this.frameBuffer = je, this.label = le, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(ee) {
    if (ee * kn <= this.data.length) return !1;
    let Qe = 2 * this.data.length;
    for (; ee * kn > Qe;) Qe *= 2;
    const je = new Float32Array(Qe);
    return je.set(this.data), this.data = je, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(ee, Qe, je) {
    let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const Me = this.data,
      ae = ee * kn;
    let Re = Me[ae + 16] !== je;
    for (let ne = 0; ne < 16 && !Re; ne++) Re = Me[ae + ne] !== Qe[le + ne];
    if (Re) {
      for (let ee = 0; ee < 16; ee++) Me[ae + ee] = Qe[le + ee];
      Me[ae + 16] = je
    }
    return Re
  }
  upload(ee, Qe) {
    this.device.queue.writeBuffer(this.buffer, ee * kM, this.data, ee * kn, (Qe - ee) * kn)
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

function Xn(ee) {
  return ee.gpu[te.g.lite] ??= ee.materials.map(((Qe, je) => ({
    parts: ee,
    range: je,
    owner: ee.owner
  })))
}

function xn(ee) {
  var Qe, je, le;
  return null !== (Qe = null !== (je = null === (le = ee.parts.materials[ee.range]) || void 0 === le ? void 0 : le.mirror) && void 0 !== je ? je : ee.owner.material) && void 0 !== Qe ? Qe : null
}
const En = ["opaque", "alphaTest", "transparent", "text"];

function Vn(ee) {
  for (const Qe of En) ee[Qe].units.length = 0, ee[Qe].rows.length = 0
}
class un {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, TQ.c)("Lite: ")
  }
  attach(ee, Qe) {
    this.model = ee, this.mirror = Qe
  }
  get worlds() {
    return this.model.nodes.dK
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
    for (const [Qe, je] of this.groups)
      for (const le of En)
        for (const Me of je[le].units) ee(Me.owner, "text" === le ? "transparent" : le, Qe)
  }
  select(ee, Qe) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(Vn);
    const {
      model: je,
      mirror: le
    } = this;
    if (!je || !le || !ee) return;
    this.rows.length < je.nodes.capacity && (this.rows = new Int32Array(je.nodes.capacity));
    const Me = this.rows,
      ae = je.meshes;
    for (let ne = 0; ne < ae.looseCount; ne++) {
      const ee = ae.loose[ne],
        je = le.nodes[ee];
      je && !je.isBlocked && je.isEnabled() && !je.JK.hasAZeroComponent && ae.selects(ee, Qe.frustum) && (this.activate(je, ee), this.selectedCount++)
    }
    const Re = ae.selectTextPlanes(Qe.frustum, Me);
    for (let ne = 0; ne < Re; ne++) {
      const Qe = Me[ne],
        ae = le.nodes[Qe],
        Re = je.meshes.parts[Qe];
      if (!ae.isVisible || !(ae.visibility > 0) || 0 === (ae.layerMask & ee.layerMask) || !Re) continue;
      const Ye = this.groupOf(je.meshes.layer[Qe]).text;
      for (const ee of Xn(Re)) Ye.units.push(ee), Ye.rows.push(Qe);
      this.selectedCount++
    }
  }
  instanceBatch(ee) {
    const Qe = this.batchOf(ee);
    return Qe.dispatched || (Qe.dispatched = Qe.renderSelf = !0, Qe.row = this.rowOf(ee)), Qe
  }
  rowOf(ee) {
    return ee.row
  }
  activate(ee, Qe) {
    if (!ee.OE) {
      const je = ee;
      if (je.Goe) {
        const ee = this.batchOf(je);
        ee.dispatched = !0, ee.renderSelf = !0, ee.row = Qe
      }
      return void this.dispatch(je, Qe, Qe)
    }
    const je = ee,
      le = je.Foe;
    if (le._getWorldMatrixDeterminant() >= 0 !== je._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${le.name}`, `A mirrored InstancedMesh of ${le.name} is not drawn yet`);
    const Me = this.batchOf(le);
    Me.instances.push(je), Me.rows.push(Qe), Me.dispatched || (Me.dispatched = !0, this.dispatch(le, Qe, this.rowOf(le)))
  }
  batchOf(ee) {
    let Qe = this.batches.get(ee);
    return Qe || (Qe = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(ee, Qe)), Qe.frame !== this.frame && (Qe.frame = this.frame, Qe.dispatched = !1, Qe.renderSelf = !1, Qe.instances.length = 0, Qe.rows.length = 0), Qe
  }
  dispatch(ee, Qe, je) {
    const {
      layer: le,
      parts: Me
    } = this.model.meshes;
    if (!Me[Qe]) return;
    const ae = this.groupOf(le[Qe]),
      Re = ee;
    for (const ne of Xn(Me[Qe])) {
      const ee = xn(ne);
      if (!ee) continue;
      const Qe = ee.needAlphaBlendingForMesh(Re) ? ae.transparent : ee.needAlphaTestingForMesh(Re) ? ae.alphaTest : ae.opaque;
      Qe.units.push(ne), Qe.rows.push(je)
    }
  }
  groupOf(ee) {
    let Qe = this.groups.get(ee);
    return Qe || (Qe = {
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
    }, this.groups.set(ee, Qe)), Qe
  }
}

function Zn(ee) {
  ee.opaque.length = 0, ee.transparent.length = 0
}
class Dn {
  constructor() {
    this.held = new Map, this.enabled = [], this.groups = new Map, this.fK = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(ee) {
    if (this.held.has(ee)) return;
    const Qe = {
      mesh: ee,
      observer: ee.onEffectiveEnabledStateChangedObservable.add((ee => {
        this.sG(Qe, ee)
      })),
      index: -1,
      steady: null
    };
    this.held.set(ee, Qe), this.sG(Qe, ee.isEnabled())
  }
  remove(ee) {
    const Qe = this.held.get(ee);
    Qe && (Qe.observer.remove(!0), this.sG(Qe, !1), this.held.delete(ee))
  }
  dropSteady() {
    for (const ee of this.held.values()) ee.steady = null
  }
  base(ee) {
    return this.held.get(ee)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      held: this.held.size
    }
  }
  forEachSelected(ee) {
    for (const [Qe, je] of this.groups) {
      for (const le of je.opaque) ee(le.owner, "opaque", Qe);
      for (const le of je.transparent) ee(le.owner, "transparent", Qe)
    }
    for (const Qe of this.fK) ee(Qe.mesh, "opaque", 0)
  }
  group(ee) {
    return this.groups.get(ee)
  }
  forEachGroup(ee) {
    this.groups.forEach(ee)
  }
  select(ee, Qe) {
    if (this.drawn = 0, this.selected = 0, this.fK.length = 0, this.groups.forEach(Zn), !ee) return;
    const je = this.enabled;
    for (let le = 0; le < je.length; le++) {
      const Me = je[le];
      if (Me.steady && Qe(Me, ee)) {
        this.selected++, this.fK.push(Me);
        continue
      }
      const ae = Me.mesh;
      if (ae.isBlocked || ae.JK.hasAZeroComponent) continue;
      if (!ae.isVisible || ae.visibility <= 0 || 0 === (ae.layerMask & ee.layerMask)) continue;
      if (ae.Goe) {
        this.warned.has(ae.name) || (this.warned.add(ae.name), console.warn(`Lite: thin instance base ${ae.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: Re
      } = ae;
      if (!Re) continue;
      ae.computeWorldMatrix(), this.selected++;
      const ne = this.listsFor(ae.renderingGroupId);
      for (const ee of Xn(Re)) {
        const Qe = xn(ee);
        Qe && (Qe.needAlphaBlendingForMesh(ae) ? ne.transparent.push(ee) : ne.opaque.push(ee))
      }
    }
  }
  sG(ee, Qe) {
    if (Qe === ee.index >= 0) return;
    ee.steady = null;
    const je = this.enabled;
    if (Qe) ee.index = je.length, je.push(ee);
    else {
      const Qe = je.pop();
      Qe !== ee && (je[ee.index] = Qe, Qe.index = ee.index), ee.index = -1
    }
  }
  listsFor(ee) {
    let Qe = this.groups.get(ee);
    return Qe || (Qe = {
      opaque: [],
      transparent: []
    }, this.groups.set(ee, Qe)), Qe
  }
}
var eY = je(43808);
class QY {
  constructor() {
    this.bundle = null, this.stale = !0, this.held = new Set
  }
}
class jY {
  constructor(ee, Qe, je) {
    this.device = ee, this.slots = Qe, this.host = je, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new QY, this.iH = new QY, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new eR, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = ee => {
      ee.seen !== this.frame && (ee.draw && (ee.draw = null, this.args[5 * ee.slot + 1] = 0, this.argsDirty = !0, this.iH.stale ||= ee.iH), this.frame - ee.seen > 120 && (this.records.delete(ee.unit), this.freeSlots.push(ee.slot), ee.recorded && (this.bundleOf(ee).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(ee) {
      var Qe, je;
      let le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Qe = null === (je = globalThis.navigator) || void 0 === je ? void 0 : je.userAgent) && void 0 !== Qe ? Qe : "";
      const Me = ee.adapterInfo;
      return "intel" === (null === Me || void 0 === Me ? void 0 : Me.vendor) && "gen-12lp" === Me.architecture && le.includes("Windows")
    }(ee), (0, eY.z)(this.direct)
  }
  eT() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, eY.z)(this.directThisFrame)
  }
  add(ee, Qe, je, le) {
    let Me = this.records.get(ee);
    return Me || (Me = this.createRecord(ee), this.records.set(ee, Me)), Me.recorded && MY(Me, Qe) || (this.bundleOf(Me).stale = !0), this.place(Me, Qe, je, le), Me
  }
  bundleOf(ee) {
    return ee.iH ? this.iH : this.main
  }
  addAgain(ee, Qe, je, le) {
    ee.recorded || (this.bundleOf(ee).stale = !0), this.place(ee, Qe, je, le)
  }
  place(ee, Qe, je, le) {
    ee.seen = this.frame, ee.iH && null === ee.draw && (this.iH.stale = !0), ee.draw = Qe, this.drawn++, je && this.slots.write(ee.slot, je, le) && (this.slotsFrom = Math.min(this.slotsFrom, ee.slot), this.slotsTo = Math.max(this.slotsTo, ee.slot));
    const Me = this.args,
      ae = 5 * ee.slot;
    Me[ae] === Qe.count && Me[ae + 1] === Qe.instances && Me[ae + 2] === Qe.first || (Me[ae] = Qe.count, Me[ae + 1] = Qe.instances, Me[ae + 2] = Qe.first, this.argsDirty = !0, this.iH.stale ||= ee.iH)
  }
  qK() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(ee) {
    for (const Qe of this.records.values()) Qe.draw && Qe.seen === this.frame && !Qe.iH && ee(Qe.draw, this.slots.data, Qe.slot * kM / 4)
  }
  resourceDestroyed(ee) {
    this.main.stale ||= this.main.held.has(ee), this.iH.stale ||= this.iH.held.has(ee)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.iH.stale = !0
  }
  execute(ee, Qe, je) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(ee, Qe, je, "direct"), this.drawn;
    const le = this.host.sceneGroup(Qe);
    if (!le) return this.main.bundle = null, this.iH.bundle = null, this.recordedSceneGroup = null, this.encode(ee, Qe, je, "direct"), this.drawn;
    this.recordedTarget === je && this.recordedSceneGroup === le || (this.recordedTarget = je, this.recordedSceneGroup = le, this.main.stale = !0, this.iH.stale = !0);
    const Me = this.main,
      ae = this.iH;
    let Re = !1;
    !Me.stale && Me.bundle || (Me.bundle = this.record(Qe, je, le, "indirect"), Re = !0);
    const ne = (0, eY.i)();
    return (ae.stale || this.rangedEpoch !== ne) && (this.rangedEpoch = ne, ae.bundle = this.drawsRanged() ? this.record(Qe, je, le, "iH") : this.noRangedBundle(), Re = !0), Re && (this.bundles = ae.bundle ? [Me.bundle, ae.bundle] : [Me.bundle]), ee.executeBundles(this.bundles), ee.setBindGroup(0, le), this.drawn
  }
  record(ee, Qe, je, le) {
    const Me = this.device.createRenderBundleEncoder({
      label: "iH" === le ? "thin-bases-ranged" : "thin-bases",
      colorFormats: ee._colorFormat ? [ee._colorFormat] : [],
      depthStencilFormat: ee._depthStencilFormat,
      sampleCount: ee._sampleCount
    });
    return Me.setBindGroup(0, je), this.encode(Me, ee, Qe, le), Me.finish()
  }
  noRangedBundle() {
    for (const ee of this.records.values()) ee.iH && (ee.recorded = !1);
    return this.iH.held.clear(), this.iH.stale = !1, null
  }
  drawsRanged() {
    for (const ee of this.records.values())
      if (ee.iH && ee.draw) return !0;
    return !1
  }
  encode(ee, Qe, je, le) {
    const Me = [];
    for (const Ye of this.records.values()) "direct" !== le && Ye.iH !== ("iH" === le) || (Ye.recorded = !1, Ye.draw && Me.push(Ye));
    Me.sort(aY);
    const ae = "direct" === le ? null : "iH" === le ? this.iH : this.main;
    null === ae || void 0 === ae || ae.held.clear(), this.binder.reset();
    let Re = !1;
    for (const Ye of Me) {
      var ne;
      const Me = Ye.draw,
        re = this.host.pipelineFor(Me, Qe, je);
      if (!re) {
        this.host.pipelineCompiling(Me, je) ? Re = !0 : ae && this.keep(Ye, Me, ae.held);
        continue
      }
      let oe;
      if (Ye.iH && "indirect" !== le) {
        const ee = Ye.unit.owner;
        oe = "direct" === le && (0, eY.o)(ee) || (0, eY.k)(ee) || void 0
      }
      if (ae && this.keep(Ye, Me, ae.held), 0 === (null === (ne = oe) || void 0 === ne ? void 0 : ne.count)) continue;
      this.binder.bind(ee, Me, re, this.slots.bindGroup, Ye.slot * kM);
      const Ke = 5 * Ye.slot;
      if ("indirect" === le) {
        Me.indexBuffer ? ee.drawIndexedIndirect(this.argsBuffer, 4 * Ke) : ee.drawIndirect(this.argsBuffer, 4 * Ke);
        continue
      }
      const ie = this.args;
      oe ? lY(ee, null !== Me.indexBuffer, ie, Ke, oe) : Me.indexBuffer ? ee.drawIndexed(ie[Ke], ie[Ke + 1], ie[Ke + 2], 0, 0) : ee.draw(ie[Ke], ie[Ke + 1], ie[Ke + 2], 0)
    }
    ae && (ae.stale = Re)
  }
  keep(ee, Qe, je) {
    ee.recorded = !0, ee.pipelineKey = Qe.pipelineKey, ee.materialGroup = Qe.material.bindGroup, ee.vertexBuffers.length = 0, ee.vertexBuffers.push(...Qe.vertexBuffers), ee.vertexOffsets = Qe.vertexOffsets, ee.indexBuffer = Qe.indexBuffer, ee.indexFormat = Qe.indexFormat;
    for (const le of Qe.vertexBuffers) je.add(le);
    Qe.indexBuffer && je.add(Qe.indexBuffer), je.add(Qe.material.buffer);
    for (const le of Qe.material.bound) le && je.add(le)
  }
  createRecord(ee) {
    let Qe = this.freeSlots.pop();
    return void 0 === Qe && (Qe = this.slotCount++, this.grow()), {
      unit: ee,
      slot: Qe,
      iH: void 0 !== (0, eY.k)(ee.owner),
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
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.iH.stale = !0), 5 * this.slotCount > this.args.length) {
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

function lY(ee, Qe, je, le, Me) {
  const ae = je[le + 1],
    Re = Me.data;
  for (let ne = 0; ne < Me.count; ne++) {
    const Me = Math.min(Re[2 * ne], ae),
      Ye = Math.min(Re[2 * ne + 1], ae - Me);
    0 !== Ye && (Qe ? ee.drawIndexed(je[le], Ye, je[le + 2], 0, Me) : ee.draw(je[le], Ye, je[le + 2], Me))
  }
}

function MY(ee, Qe) {
  if (ee.pipelineKey !== Qe.pipelineKey || ee.materialGroup !== Qe.material.bindGroup || ee.indexBuffer !== Qe.indexBuffer || ee.indexFormat !== Qe.indexFormat || ee.vertexOffsets !== Qe.vertexOffsets || ee.vertexBuffers.length !== Qe.vertexBuffers.length) return !1;
  for (let je = 0; je < ee.vertexBuffers.length; je++)
    if (ee.vertexBuffers[je] !== Qe.vertexBuffers[je]) return !1;
  return !0
}

function aY(ee, Qe) {
  return jR(ee.draw, Qe.draw)
}

function RY(ee, Qe, je) {
  if (ee.gpuVersion === Qe.gpuBuffersVersion) return !0;
  let le;
  do {
    if (le = Qe.gpuBuffersVersion, !nY(ee, Qe, je)) return !1
  } while (Qe.gpuBuffersVersion !== le);
  return ee.gpuVersion = le, ee.fitInstances = 0, !0
}

function nY(ee, Qe, je) {
  let le = null;
  for (let ae = 0; ae < ee.slotData.length; ae++) {
    var Me;
    const Re = ee.slotData[ae],
      ne = Re ? Qe.gpuBuffer(Re) : je;
    if (!ne) return !1;
    Re && ee.layout.instanceEnds[ae] < 0 && Qe.cover(Re, Number.POSITIVE_INFINITY), ee.buffers[ae] = ne;
    const Ye = ee.mI[ae] + (Re ? Qe.gpuOffset(Re) : 0);
    Ye !== (null !== (Me = le) && void 0 !== Me ? Me : ee.offsets)[ae] && (le ??= ee.offsets.slice(), le[ae] = Ye), ee.ends[ae] = Re ? Qe.gpuEnd(Re) : ne.size
  }
  return le && (ee.offsets = le), !0
}

function YY(ee, Qe, je, le) {
  if (Qe <= ee.fitInstances) return null;
  const {
    layout: Me,
    ends: ae,
    offsets: Re,
    slotData: ne,
    mI: Ye
  } = ee;
  let re = !1;
  for (let oe = 0; oe < Me.buffers.length; oe++) {
    const ee = Me.instanceEnds[oe];
    if (ee < 0) continue;
    const le = (Qe - 1) * Me.buffers[oe].arrayStride + ee;
    if (ae[oe] - Re[oe] < le) return {
      index: oe,
      needed: le
    };
    const Ke = ne[oe];
    Ke && je.cover(Ke, Ye[oe] + le) && (re = !0)
  }
  return re && RY(ee, je, le), ee.fitInstances = Qe, null
}
var rY = je(41692),
  oY = je(41725);
const KY = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  iY = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  AY = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  wY = "atlasIdxIn",
  fY = `((vertexInputs.aPackedLightLevels >> 16u) | ${LQ.c.placed}u)`,
  NY = "u32(vertexInputs.aShaderPackItem.x)",
  PY = `${LQ.c.lifeform}u`;

function mY(ee) {
  return "item" === ee.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const pY = "bloxdSpEnchant",
  cY = "floor(finalWorld[3].xyz)";

function vY(ee, Qe, je) {
  return "placed" === Qe.kind && ee.reads[je].includes("bloxdFragmentBlockPosition")
}

function SY(ee, Qe) {
  let [je, le] = ee;
  return je === Qe.point && le === Qe.code
}

function hY(ee, Qe) {
  var je;
  return null === (je = ee.find((ee => ee[Qe]))) || void 0 === je ? void 0 : je[Qe]
}

function GY(ee, Qe) {
  const je = hY(ee, "texture"),
    le = hY(ee, "enchantTier"),
    Me = hY(ee, "glow"),
    ae = hY(ee, "overlay"),
    Re = ae ? Qe.filter((ee => SY(ee, ae))).length : 0;
  return ae && 1 === Re ? {
    texture: je,
    overlay: ae,
    enchantTier: le,
    glow: Me
  } : {
    texture: je,
    enchantTier: le,
    glow: Me
  }
}

function FY(ee) {
  if ("item" === ee.kind) {
    return {
      vertexFlags: `(${NY} & 0xffffu)`,
      varying: "vPackItem",
      value: NY,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return ee.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: fY,
    varying: "vPackFlags",
    value: fY,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function gY(ee) {
  return "lifeform" === ee.kind ? PY : "0u"
}

function tY(ee) {
  return !!ee.BLOXD_PLUGIN_ENCHANTMENT
}

function BY(ee, Qe) {
  const {
    enchantTier: je
  } = Qe;
  return je && tY(Qe.defines) && "lifeform" === Qe.kind && JY(ee, "enchantTier") ? je : null
}

function zY(ee, Qe) {
  return tY(Qe.defines) && JY(ee, "enchantSpeed")
}

function LY(ee) {
  const {
    overlay: Qe,
    defines: je
  } = ee;
  if (!Qe || !je.DIFFUSE) return null;
  const le = je.VERTEXCOLOR || je.INSTANCESCOLOR && je.INSTANCES;
  return `vec4f(${Qe.colour}.rgb * uniforms.vDiffuseInfos.y${le?" * fragmentInputs.vColor.rgb":""}, ${Qe.colour}.a)`
}
const TY = "fragmentInputs.vPackTexture";

function UY(ee) {
  const {
    atlas: Qe,
    defines: je,
    texture: le
  } = ee;
  if (Qe || !je.DIFFUSE) return null;
  if (le) return {
    texture: "diffuseSampler",
    ...le
  };
  const Me = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===je.DIFFUSEDIRECTUV?"vMainUV1":2===je.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== ee.kind) return Me;
  if (!je.BLOXD_PLUGIN_ANIMATED) return {
    ...Me,
    id: TY
  };
  const ae = Se.c.WGSL,
    Re = (0, Se.pb)(ae, "uAnimStatesNum"),
    ne = (0, Se.Z)(ae, (0, rY.d)(ae), Re),
    Ye = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${Re})`,
    layers: [ne],
    uv: `vec2f(${Ye}.x, ${Ye}.y * ${Re} - ${ne})`,
    levelUv: Ye,
    id: TY
  }
}

function qY(ee, Qe) {
  return "box" === Qe.kind && !!ee.hooks.surface && null !== UY(Qe)
}

function JY(ee, Qe) {
  return ee.reads.fragment.includes(Qe)
}

function WY(ee) {
  return !!ee.BLOXD_LIGHTING && !ee.BLOXD_UNLIT
}

function CY(ee, Qe, je, le) {
  const Me = ee.filter((ee => {
    let [je, le] = ee;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === je && le === Qe
  }));
  if (1 !== Me.length) throw new Error(`A model program for shader packs has ${0===Me.length?"no":"more than one"} ${le} code before fog (lite/modelShaderPack.ts)`);
  return ee.map((ee => ee === Me[0] ? [ee[0], je] : ee))
}

function yY(ee, Qe, je, le) {
  const {
    hooks: Me
  } = ee, {
    kind: ae,
    defines: Re
  } = Qe, ne = [...je];
  var Ye;
  Qe.atlas && Me.surface && ne.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", Xl(wY)]), "item" === ae && ne.push(["CUSTOM_VERTEX_DEFINITIONS", (0, Se.e)(Se.c.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), qY(ee, Qe) && ne.push(["CUSTOM_VERTEX_DEFINITIONS", (0, Se.e)(Se.c.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (Ye = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${dl}[min(u32(${Ye}) - 1u, arrayLength(&${dl}) - 1u)], ${Ye} > 0.5);\n`)]);
  const re = FY(Qe);
  re && (Me.surface || Me.light) && ne.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${re.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${re.varying} = ${re.value};`]);
  let oe = le;
  if (vY(ee, Qe, "fragment") && (ne.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${cY});`]), oe = [...oe, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), JY(ee, "localPosition") && ne.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${mY(Qe)};`]), tY(Re) && Me.surface) {
    zY(ee, Qe) && ne.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const je = BY(ee, Qe);
    je && ne.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${je});`]);
    const le = (0, Se.ib)(Se.c.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    oe = [...CY(oe, (0, oY.i)(Se.c.WGSL), le, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, oY.b)(pY)]]
  }
  const {
    overlay: Ke
  } = Qe;
  Ke && LY(Qe) && Me.surface && (oe = oe.filter((ee => !SY(ee, Ke))));
  const ie = Me.light ? function(ee) {
    return "placed" === ee.kind ? {
      name: "terrain",
      engine: (0, Fj.U)(Se.c.WGSL),
      pack: (0, Fj.kb)(Se.c.WGSL)
    } : ee.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, Fj.L)(Se.c.WGSL),
      pack: (0, Fj.gb)(Se.c.WGSL)
    } : null
  }(Qe) : null;
  if (ie && (oe = CY(oe, ie.engine, ie.pack, `${ie.name} light`), "placed" !== ae && WY(Re))) {
    const ee = Re.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, Se.pb)(Se.c.WGSL, "uEntityLightLevels") : (0, Se.vb)(Se.c.WGSL, "aLightLevels");
    ne.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${Fj.b}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, Fj.ib)(Se.c.WGSL, ee)])
  }
  return {
    vertexCode: ne,
    fragmentCode: oe
  }
}

function IY(ee, Qe, je, le) {
  return Wl(ee, Qe, je, le, "model")
}
const HY = "\t@builtin(position) position: vec4f,\n";

function sY(ee, Qe) {
  const je = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(ee)[0];
  return `${je}${Qe}${ee.slice(je.length)}`
}

function bY(ee, Qe, je) {
  let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: Me
  } = Qe, ae = yl(Qe, le), {
    kind: Re,
    defines: ne
  } = je, Ye = function(ee, Qe) {
    var je, le, Me, ae;
    const {
      defines: Re
    } = Qe, ne = FY(Qe), Ye = !!Re.FOG, re = tY(Re), oe = null !== (je = null === ne || void 0 === ne ? void 0 : ne.enchantTier) && void 0 !== je ? je : BY(ee, Qe) ? "fragmentInputs.vPackEnchantTier" : "0u", Ke = "lifeform" === Qe.kind && !Re.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (le = null === ne || void 0 === ne ? void 0 : ne.vertexFlags) && void 0 !== le ? le : gY(Qe),
      vertexLocalPosition: mY(Qe),
      flags: null !== (Me = null === ne || void 0 === ne ? void 0 : ne.flags) && void 0 !== Me ? Me : gY(Qe),
      normal: "normalW",
      alpha: Ke ? "alpha * baseColor.a" : "alpha",
      alphaOut: Ke ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: Ye ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: Ye ? "1.0 - fog" : "0.0",
      enchantTier: oe,
      enchantColour: re ? `${pY}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: zY(ee, Qe) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: JY(ee, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: LY(Qe),
      glow: null !== (ae = Qe.glow) && void 0 !== ae ? ae : null
    }
  }(Qe, je), re = ee.material.slots.has("uAnimDataPerTex"), oe = ee.textures.filter((ee => /^textureAtlas\d+$/.test(ee.name))).length, Ke = je.atlas && oe > 0 ? {
    count: oe,
    layers: je.atlas.layers,
    width: je.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: re ? (Qe, je) => UM(Qe, je, function(ee) {
      const Qe = ee.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        IK: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: ee => `uniforms.uAnimDataPerTex[${ee}]${Qe}`
      }
    }(ee)) : null,
    ownLayer: re && Qe.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, ie = "placed" === Re ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", Ae = null !== Ke && void 0 !== Ke ? Ke : UY(je), we = function(ee, je, le) {
    let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const ae = `${Hl(Qe,je)}${cj(Qe.sky,le,Qe.stars)}${Me}${El(ee,Qe.code)}`;
    return `${(0,qQ.J)()}${ae}${Ul}${ie}${Qe.code}`
  };
  let {
    vertex: fe,
    fragment: Ne
  } = ee;
  null !== Ke && void 0 !== Ke && Ke.ownLayer && (fe = IY(fe, Xl(wY).trim(), Xl(wY, !0).trim(), "texture word"));
  const Pe = Zl(Me, Ye);
  if (Pe) {
    const ee = vY(Qe, je, "vertex") ? `\tbloxdSpCell = ${cY};\n` : "";
    fe = IY(fe, KY, `${ee}${Pe.slice(1)}${KY}`, "vertex")
  }
  const me = `${mj(Qe.sky,"input.position.xy")}${sl(Qe,ae,function(ee,Qe){return Qe.TWOSIDEDLIGHTING?ee:`select(-(${ee}), ${ee}, fragmentInputs.frontFacing)`}(Ye.normal,ne),Ye.flags)}${Dl(Me,Qe.strict,Qe.program,Ae,Ye)}`;
  me && (Ne = IY(Ne, iY, `${me.slice(1)}${iY}`, "surface")), ae && Qe.sunShadow && !ne.TWOSIDEDLIGHTING && (Ne = IY(Ne, HY, `${HY}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const pe = jM(Me);
  if (pe) {
    const ee = QM(Me, WY(ne), !0, Ye);
    Ne = IY(Ne, AY, `${ee}${pe.slice(1)}${AY}`, "light")
  }
  const ce = qY(Qe, je) ? Ol : "";
  return {
    ...ee,
    vertex: sY(fe, we(Ke, !1, !1, ce)),
    fragment: sY(Ne, we(Ae, ae, !0))
  }
}
class dY {
  constructor(ee, Qe) {
    this.resources = ee, this.epoch = Qe, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const ee of this.instances.values()) ee.released = !0, this.resources.destroyBuffer(ee.buffer);
    this.instances.clear()
  }
}

function kY(ee) {
  return ee.failed && null !== ee.packGroup
}
class OY {
  constructor(ee, Qe, je) {
    let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Dn,
      Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new un;
    this.device = ee, this.resources = Qe, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.Ije = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new eR, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new SR((ee => this.modelSlot(ee).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, TQ.c)("Lite: "), this.renderStates = new PR(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (ee, Qe) => this.keepSteady(ee, Qe), this.lists = void 0, this.slotCount = 0, this.Ije = le, this.modelMeshes = Me, this.lists = new QR(Me, le, this, this.warnOnce), this.earthSkyDraws = new In(this, ee, Qe), this.drawDefines = new AR(Qe, this.warnOnce, ((ee, Qe, je) => this.programWithModel(ee, Qe, je)), kY), this.vertexLayouts = new gR(Qe, ee.limits, this.warnOnce), this.sceneLayout = hQ(ee), this.frameLayout = ee.createBindGroupLayout({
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
    }), this.meshSlots = new On(ee, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = ee.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new jY(ee, new On(ee, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (ee, Qe, je) => this.pipelineFor(ee, Qe, je),
      pipelineCompiling: (ee, Qe) => !ee.program.failed && !1 !== this.pipelines.get(`${ee.pipelineKey}|${Qe}`),
      sceneGroup: ee => {
        const Qe = je(ee);
        return Qe || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), Qe
      }
    }), Qe.onDestroy = ee => {
      this.thinBundle.resourceDestroyed(ee)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(ee, Qe, je) {
    let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const Me = {
      order: ee,
      isTransparent: Qe,
      _direct: !Qe,
      bind: (ee, Qe) => this.createBinding(Me, Qe, je, le)
    };
    return Me
  }
  get pipelinesCompiling() {
    var ee;
    return this.compiling + (null !== (ee = this.skyCells) && void 0 !== ee && ee.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(ee) {
    var Qe;
    null === (Qe = this.earthSkyDraws.earthSkyLut) || void 0 === Qe || Qe.encode(ee)
  }
  prepare(ee, Qe, je) {
    var le, Me, ae;
    let Re = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = Qe, this.drawDefines.view = Qe, this.thinBundle.eT(), this.writeFrameUniforms();
    const ne = null !== (le = null === Re || void 0 === Re ? void 0 : Re.defineFor("model")) && void 0 !== le ? le : 0;
    this.drawDefines.modelPackVariant = ne, this.earthSkyDraws.skyPackVariant = null !== (Me = null === Re || void 0 === Re ? void 0 : Re.defineFor("sky")) && void 0 !== Me ? Me : 0, !Re || 0 === ne && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new Cn(this.device, Re.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(Re, Qe.eye, Re.RN()), this.refreshSkyPackGroups()), (0 !== (null !== (ae = null === Re || void 0 === Re ? void 0 : Re.skyCellsCodeId()) && void 0 !== ae ? ae : 0) || this.skyCells) && (this.skyCells ??= new dn(this.device), this.skyCells.update(Re)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const Ye = ee.activeCamera;
    this.Ije.select(Ye, this.keepSteadyBase), this.modelMeshes.select(Ye, Qe), this.lists.collect(ee), je && this.earthSkyDraws.pushEarthSky(je, ee.iblIntensity), this.thinBundle.qK(), this.uploadMeshSlots()
  }
  pushDraws(ee, Qe, je, le, Me, ae) {
    let Re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const ne = ae.length;
    for (let Ye = 0; Ye < je; Ye++) {
      const je = Qe[Ye];
      let ne = this.retainedDraw(ee, je, le, Me);
      if (void 0 === ne && (ne = this.drawFor(ee, je, le, Me), this.retain(je, ne)), ne) {
        const ee = je.owner,
          Qe = Re ? Re[Ye] : -1;
        ne.slotOffset = Qe < 0 ? this.writeMeshSlot(ee.getWorldMatrix().m, ee.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[Qe], 16 * Qe), ae.push(ne)
      }
    }
    return ae.length - ne
  }
  bundleDraws(ee, Qe, je) {
    let le = 0;
    for (const Me of Qe) {
      let Qe = this.retainedDraw(ee, Me, je, !1);
      const ae = void 0 !== Qe;
      if (void 0 === Qe && (Qe = this.drawFor(ee, Me, je, !1), this.retain(Me, Qe)), Qe) {
        const ee = Me.owner,
          je = this.thinBundle.add(Me, Qe, ee.getWorldMatrix().m, ee.visibility);
        ae && this.steadyFrom(Me, Qe, je), le++
      }
    }
    return le
  }
  steadyFrom(ee, Qe, je) {
    const le = ee.owner,
      Me = this.Ije.base(le),
      ae = le.material,
      {
        drawState: Re,
        instance: ne
      } = Qe.inputs.retained;
    if (!Me || !ae || 1 !== ee.parts.materials.length || xn(ee) !== ae) return;
    const Ye = Me.steady ??= {
      unit: ee,
      material: ae,
      visibility: 1,
      draw: Qe,
      record: je,
      drawState: Re,
      instance: ne,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    Ye.unit = ee, Ye.material = ae, Ye.visibility = le.visibility, Ye.draw = Qe, Ye.record = je, Ye.drawState = Re, Ye.instance = ne, Ye.bindGroup = ne.bindGroup, Ye.gpuVersion = this.resources.gpuBuffersVersion, Ye.fitInstances = Qe.inputs.fitInstances, Ye.worldFlag = le.getWorldMatrix().updateFlag, Ye.handedFrame = this.frame
  }
  keepSteady(ee, Qe) {
    const je = ee.steady;
    if (je.handedFrame !== this.frame - 1 || (this.frame + je.phase) % 8 === 0) return !1;
    const le = ee.mesh,
      {
        unit: Me,
        draw: ae,
        instance: Re,
        drawState: ne
      } = je,
      Ye = le.forcedInstanceCount || le.kje;
    if (!le.isVisible || le.Goe || le.visibility !== je.visibility || 0 === (le.layerMask & Qe.layerMask) || le.material !== je.material || 0 !== le.renderingGroupId || le.hasVertexAlpha || !this.drawDefines.definesHold(ne, Me, ne.instancing) || je.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(ae.inputs, Me, ne.instancing, ae.program) || ae.program.failed || Re.released || Ye <= 0 || Ye > je.fitInstances) return !1;
    if (Re.frame !== this.frame && this.bindMaterial(Re, this.modelUniforms.refreshModelUniforms(le.yE(), Re, Re.model, this.view)), !Re.bindable || Re.bindGroup !== je.bindGroup) return !1;
    const re = le.computeWorldMatrix(),
      oe = re.updateFlag !== je.worldFlag;
    return je.worldFlag = re.updateFlag, ae.instances = Ye, this.thinBundle.addAgain(je.record, ae, oe ? re.m : null, je.visibility), je.handedFrame = this.frame, this.Ije.drawn++, !0
  }
  retainedDraw(ee, Qe, je, le) {
    const Me = this.inputs.get(Qe),
      ae = null === Me || void 0 === Me ? void 0 : Me.retained;
    if (!Me || !ae) return;
    const {
      drawState: Re,
      program: ne,
      instance: Ye,
      instancing: re
    } = ae, oe = Qe.owner;
    if (RR(oe) !== re) return;
    const Ke = this.instanceCount(oe, re);
    if (Ke <= 0) return null;
    if (Ye.released || ne.failed || Re.program !== ne || !this.drawDefines.programCurrent(Re, Qe, re, je) || !this.inputsStamped(Me, Qe, re, ne) || oe.isUnIndexed !== ae.unIndexed || this.indexKey(Qe) !== ae.indexData) return;
    if (ae.indexBuffer && ae.gpuVersion !== this.resources.gpuBuffersVersion) {
      const ee = this.resources.gpuBuffer(ae.indexData);
      if (!ee) return;
      ae.indexBuffer = ee, ae.gpuVersion = this.resources.gpuBuffersVersion
    }
    let ie = !1;
    if (Ye.frame !== this.frame && (ie = this.modelUniforms.refreshModelUniforms(ee, Ye, Ye.model, this.view)), !this.bindMaterial(Ye, ie) || !this.withGpuBuffers(Me) || !this.instanceBuffersFit(oe.name, Me, Ke)) return null;
    const Ae = this.makeDraw(ne, Me, this.renderStates.renderState(Re.model, oe, le, Me.state), Ye, Ke);
    return this.setRange(Ae, Qe, ae.indexBuffer, ae.indexData), Ae
  }
  retain(ee, Qe) {
    const je = this.drawDefines.drawStates.get(ee);
    if (!Qe || !je || je.program !== Qe.program) {
      const Qe = this.inputs.get(ee);
      return void(Qe && (Qe.retained = null))
    }
    const le = ee.owner,
      Me = je.instancing,
      ae = this.indexKey(ee),
      Re = Qe.inputs.retained;
    Re ? (Re.drawState = je, Re.instancing = Me, Re.program = Qe.program, Re.instance = Qe.material, Re.indexData = ae, Re.unIndexed = le.isUnIndexed, Re.indexBuffer = Qe.indexBuffer, Re.gpuVersion = this.resources.gpuBuffersVersion) : Qe.inputs.retained = {
      drawState: je,
      instancing: Me,
      program: Qe.program,
      instance: Qe.material,
      indexData: ae,
      unIndexed: le.isUnIndexed,
      indexBuffer: Qe.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(ee, Qe, je, le) {
    const Me = Qe.owner,
      ae = xn(Qe);
    if (!ae) return null;
    const Re = ae.getClassName();
    let ne = null;
    if (function(ee) {
        return "LinesMesh" === ee.getClassName()
      }(Me)) {
      if (! function(ee) {
          return "ShaderMaterial" === ee.getClassName() && "color" === ee.shaderPath
        }(ae)) return this.warnOnce(`lines:${Re}`, `A LinesMesh with a ${Re} is not drawn yet (${ae.name})`), null;
      ne = Me
    } else if ("StandardMaterial" !== Re && "LiteMaterial" !== Re) return this.warnOnce(`class:${Re}`, `${Re} is not drawn yet (${ae.name})`), null;
    const Ye = RR(Me),
      re = this.instanceCount(Me, Ye);
    if (re <= 0) return null;
    const oe = ne ? this.lineProgramFor(Me, je, Ye) : this.drawDefines.programFor(ee, Qe, ae, je, Ye);
    if (!oe || oe.failed) return null;
    const Ke = ne ? null : this.drawDefines.drawStates.get(Qe).model,
      ie = Ke ? this.modelInstance(Ke, oe) : this.materialInstance(Me, oe);
    let Ae = !1;
    if (ie.frame !== this.frame && (ne ? me(ie.ubo, ne) : Ae = this.modelUniforms.refreshModelUniforms(ee, ie, ie.model, this.view)), !this.bindMaterial(ie, Ae)) return null;
    const we = this.meshInputs(Qe, oe, Ye);
    if (!we || !this.instanceBuffersFit(Me.name, we, re)) return null;
    const fe = this.indexKey(Qe);
    let Ne = null;
    if (fe && !Me.isUnIndexed && (Ne = this.resources.gpuBuffer(fe), !Ne)) return null;
    const Pe = this.renderStates.renderState(null !== Ke && void 0 !== Ke ? Ke : ae, Me, le, we.state, ne ? "line-list" : "triangle-list"),
      pe = this.makeDraw(oe, we, Pe, ie, re);
    return this.setRange(pe, Qe, Ne, fe), pe
  }
  indexKey(ee) {
    const Qe = KR(ee);
    return Qe ? this.resources.modelIndex(Qe) : null
  }
  setRange(ee, Qe, je, le) {
    je && (ee.indexBuffer = je, ee.indexFormat = this.resources.indexFormat(le));
    const Me = 4 * Qe.range + (je ? 0 : 2);
    ee.unit = Qe, ee.first = Qe.parts.tN[Me], ee.count = Qe.parts.tN[Me + 1]
  }
  makeDraw(ee, Qe, je, le, Me) {
    Qe.state !== je && (Qe.state = je, Qe.pipelineKey = `${ee.id}|${Qe.layout.key}|${je.key}`, Qe.pipeline = null);
    const ae = Qe.draw ??= {
      program: ee,
      inputs: Qe,
      pipelineKey: "",
      layout: Qe.layout,
      state: je,
      material: le,
      slotOffset: 0,
      vertexBuffers: Qe.buffers,
      vertexOffsets: Qe.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: Me,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return ae.program = ee, ae.pipelineKey = Qe.pipelineKey, ae.state = je, ae.material = le, ae.vertexOffsets = Qe.offsets, ae.indexBuffer = null, ae.instances = Me, ae
  }
  instanceCount(ee, Qe) {
    switch (Qe) {
      case "thin":
        return ee.forcedInstanceCount || ee.kje;
      case "instanced":
        return this.prepareInstances(ee);
      case "none":
        return 1
    }
  }
  prepareInstances(ee) {
    const Qe = function(ee, Qe) {
      const je = Qe._userInstancedBuffersStorage,
        le = ee.batchUploads.get(Qe);
      if (le) {
        var Me;
        if (le.layout === (null !== (Me = null === je || void 0 === je ? void 0 : je.interleavedKinds) && void 0 !== Me ? Me : null)) return le;
        le.release()
      }
      return new AQ(ee, Qe, je)
    }(this.resources, ee);
    return Qe.frame !== this.frame && Qe.pack(ee, this.modelMeshes.instanceBatch(ee), this.modelMeshes.worlds, this.frame), Qe.count
  }
  programWithModel(ee, Qe, je) {
    const le = this.modelSlot(ee),
      Me = wR(le, ee, je),
      ae = this.drawDefines.modelPackKind(ee),
      Re = ae ? function(ee, Qe, je, le) {
        const Me = (0, Fe.w)(ee, he.g.name),
          ae = [];
        for (const {
            feature: Ye,
            state: re,
            active: oe
          }
          of ee.features) {
          var Re, ne;
          const ee = oe ? null === (Re = (ne = (0, UQ.g)(Ye)).Uw) || void 0 === Re ? void 0 : Re.call(ne, re) : void 0;
          ee && ae.push(ee)
        }
        return {
          kind: Qe,
          atlas: null !== Me && void 0 !== Me && Me.active ? (0, he.d)(Me.state) : null,
          defines: je,
          ...GY(ae, le)
        }
      }(ee, ae, Qe, le.fragmentCode) : null;
    if (Re && function(ee) {
        const Qe = ee.defines;
        return (null === ee.atlas || !!Qe.DIFFUSE && 1 === Qe.DIFFUSEDIRECTUV) && !!Qe.NORMAL && !Qe.REFLECTION && !Qe.EMISSIVEASILLUMINATION && !Qe.LINKEMISSIVEWITHDIFFUSE
      }(Re)) {
      const je = this.modelPackProgram(ee, Qe, `${Me}#${ae}#sp${this.drawDefines.modelPackVariant}`, le, Re);
      if (je && !je.failed) return je
    }
    return this.programOnce(Me, "standard", null, `a program for ${ee.name}`, (() => Ka({
      defines: YR(Qe),
      vertexCode: le.vertexCode,
      fragmentCode: le.fragmentCode,
      pluginUniforms: le.pluginUniforms
    })))
  }
  programOnce(ee, Qe, je, le, Me) {
    const ae = this.programs.get(ee);
    if (ae || this.unbuildable.has(ee)) return null !== ae && void 0 !== ae ? ae : null;
    let Re;
    try {
      Re = Me()
    } catch (ne) {
      return this.unbuildable.add(ee), this.warnOnce(`build:${ee}`, `could not build ${le}: ${String(ne)}`), null
    }
    return this.createProgram(ee, Re, Qe, je)
  }
  refreshSkyPackGroups() {
    const ee = this.shaderPackSky;
    if (!ee || ee.version === this.packSkyVersion) return;
    this.packSkyVersion = ee.version;
    let Qe = !1;
    for (const je of this.programs.values()) {
      const ee = je.packParts;
      null !== ee && void 0 !== ee && ee.sky && (je.packGroup = this.packInputs.bindGroupFor(null, ee.sunShadow, null, ee.sky, ee.noise, ee.cells), Qe = !0)
    }
    Qe && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(ee, Qe, je, le, Me) {
    const ae = this.drawDefines.modelPackVariant,
      Re = {
        depth: !1,
        sunShadow: Tn(ae, !!this.sunShadow),
        sky: Un(ae),
        noise: qn(ae),
        cells: Jn(ae)
      };
    return this.programOnce(je, `standard-sp${ae}`, Re, `a shader pack program for ${ee.name}, which draws without the pack`, (() => {
      const ee = function(ee) {
          return (0, JQ.d)(ee, "model")
        }(ae),
        je = yY(ee, Me, le.vertexCode, le.fragmentCode);
      return bY(Ka({
        defines: YR(Qe),
        ...je,
        pluginUniforms: le.pluginUniforms
      }), ee, Me, !!this.sunShadow)
    }))
  }
  lineProgramFor(ee, Qe, je) {
    const le = Pe(ee, je, Qe, this.view);
    let Me = this.linePrograms.get(le);
    var ae;
    return Me || (Me = this.createProgram(`lines#${le}`, (ae = function(ee) {
      const Qe = new Map;
      for (let je = 0; je < re.length; je++) ee & 1 << je && Qe.set(re[je], !0);
      return Qe
    }(le), fa({
      defines: ae,
      vertex: Aa,
      fragment: wa,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(le, Me)), Me
  }
  createProgram(ee, Qe, je) {
    let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const Me = this.nextProgramId++,
      ae = `${je}-${Me}`,
      Re = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      ne = [{
        binding: 0,
        visibility: Re,
        buffer: {
          type: "uniform"
        }
      }];
    for (const oe of Qe.textures) ne.push({
      binding: oe.binding,
      visibility: Re,
      texture: {
        viewDimension: oe.dimension
      }
    }), ne.push({
      binding: oe.samplerBinding,
      visibility: Re,
      sampler: {}
    });
    const Ye = this.device.createBindGroupLayout({
        label: ae,
        entries: ne
      }),
      re = {
        key: ee,
        id: Me,
        kind: je,
        program: Qe,
        vertex: this.device.createShaderModule({
          label: `${ae}-vertex`,
          code: Qe.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${ae}-fragment`,
          code: Qe.fragment
        }),
        materialLayout: Ye,
        pipelineLayout: this.device.createPipelineLayout({
          label: ae,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, Ye, ...le ? [zn(this.device, le)] : []]
        }),
        packGroup: le ? this.packInputs.bindGroupFor(null, le.sunShadow, null, le.sky, le.noise, le.cells) : null,
        packParts: le,
        failed: !1
      };
    return this.programs.set(ee, re), re
  }
  writeFrameUniforms() {
    const ee = this.frameUniforms;
    vR(this.view, ee), this.device.queue.writeBuffer(this.frameBuffer, 0, ee)
  }
  materialInstance(ee, Qe) {
    let je = this.materials.get(ee);
    if (!je) {
      const Qe = new Map;
      this.materials.set(ee, Qe);
      const {
        resources: le,
        materials: Me
      } = this;
      ee.sE.addOnce((() => {
        for (const ee of Qe.values()) ee.released = !0, le.destroyBuffer(ee.buffer);
        Me.delete(ee)
      })), je = Qe
    }
    let le = je.get(Qe.key);
    return le || (le = this.newMaterialInstance(ee, null, Qe), je.set(Qe.key, le)), le
  }
  modelInstance(ee, Qe) {
    const je = this.modelSlot(ee);
    let le = je.instances.get(Qe.key);
    return le || (le = this.newMaterialInstance(ee, ee, Qe), je.instances.set(Qe.key, le)), le
  }
  modelSlot(ee) {
    var Qe;
    let je = ee.gpu[te.g.lite];
    return (null === (Qe = je) || void 0 === Qe ? void 0 : Qe.epoch) !== this.resources.epoch && (je = new dY(this.resources, this.resources.epoch), ee.gpu[te.g.lite] = je), je
  }
  newMaterialInstance(ee, Qe, je) {
    const le = je.program.material.floats,
      Me = new Float32Array(le),
      ae = new Map;
    return {
      owner: ee,
      model: Qe,
      program: je,
      data: Me,
      uploaded: new Float32Array(le).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${ee.name}-uniforms`,
        size: Math.max(16, 4 * le),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: ae,
      ubo: new cR(je.program.material.slots, Me, ae),
      bindGroup: null,
      bound: new Array(2 * je.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(ee) {
    const {
      data: Qe,
      uploaded: je
    } = ee;
    for (let le = 0; le < Qe.length; le++)
      if (Qe[le] !== je[le]) return je.set(Qe), void this.device.queue.writeBuffer(ee.buffer, 0, Qe)
  }
  bindMaterial(ee, Qe) {
    return ee.frame !== this.frame && (ee.frame = this.frame, Qe || this.uploadIfChanged(ee), ee.bindable = this.bindTextures(ee)), ee.bindable
  }
  bindTextures(ee) {
    const {
      program: Qe,
      bound: je
    } = ee, le = Qe.program.textures;
    let Me = !ee.bindGroup,
      ae = !0;
    for (let Re = 0; Re < le.length; Re++) {
      const Qe = ee.textures.get(le[Re].name),
        ne = Qe ? this.resources.boundTexture(Qe) : null;
      ne ? je[2 * Re] === ne.view && je[2 * Re + 1] === ne.sampler || (je[2 * Re] = ne.view, je[2 * Re + 1] = ne.sampler, Me = !0) : (Qe || ee.ubo.expected.has(le[Re].name) || this.warnOnce(`texture:${ee.owner.name}:${le[Re].name}`, `${ee.owner.name} has no ${le[Re].name}`), ae = !1)
    }
    if (!ae) return Me && (ee.bindGroup = null), !1;
    if (Me) {
      const Me = [{
        binding: 0,
        resource: {
          buffer: ee.buffer
        }
      }];
      for (let ee = 0; ee < le.length; ee++) Me.push({
        binding: le[ee].binding,
        resource: je[2 * ee]
      }), Me.push({
        binding: le[ee].samplerBinding,
        resource: je[2 * ee + 1]
      });
      ee.bindGroup = this.device.createBindGroup({
        label: `${ee.owner.name}-material`,
        layout: Qe.materialLayout,
        entries: Me
      })
    }
    return !0
  }
  writeMeshSlot(ee, Qe) {
    let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, ee, Qe, je), this.slotCount++ * kM
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(ee, Qe, je, le, Me) {
    let ae = this.inputs.get(ee);
    if (!ae || ae.program !== le || !tR(Qe, ae, this.resources, Me)) {
      var Re;
      if (ae = null !== (Re = this.vertexLayouts.resolveInputs(Qe, je, le, Me)) && void 0 !== Re ? Re : void 0, !ae) return null;
      this.inputs.set(ee, ae)
    }
    return this.withGpuBuffers(ae)
  }
  meshInputs(ee, Qe, je) {
    const le = this.inputs.get(ee);
    if (le && this.inputsStamped(le, ee, je, Qe)) return this.withGpuBuffers(le);
    const Me = ee.owner,
      ae = KR(ee),
      Re = this.vertexInputs(ee, Me, Me.name, Qe, ae);
    return Re && (Re.geometry = iR(ee), Re.instanceLayout = this.drawDefines.instanceLayout(Me, je)), Re
  }
  inputsStamped(ee, Qe, je, le) {
    return function(ee, Qe, je, le) {
      return ee.program === je && ee.geometry === iR(Qe) && ee.instanceLayout === le
    }(ee, Qe, le, this.drawDefines.instanceLayout(Qe.owner, je))
  }
  withGpuBuffers(ee) {
    return RY(ee, this.resources, this.zeroBuffer) ? ee : null
  }
  instanceBuffersFit(ee, Qe, je) {
    const le = YY(Qe, je, this.resources, this.zeroBuffer);
    if (le) {
      const Me = Qe.ends[le.index] - Qe.offsets[le.index] + Qe.mI[le.index];
      return this.warnOnce(`overrun:${ee}`, `${ee} draws ${je} instances from a ${Me}-byte buffer (${le.needed} needed)`), !1
    }
    return !0
  }
  createBinding(ee, Qe, je, le) {
    const Me = `${Qe._colorFormat}|${Qe._depthStencilFormat}|${Qe._depthCompare}|${Qe._sampleCount}`,
      ae = BQ(this.device, Qe);
    if (ee === this.skyLastRenderable) {
      let je = null;
      return {
        renderable: ee,
        pipeline: ae,
        draw: ee => je ? this.drawSky(ee, Qe, Me, je) : 0,
        update: ee => {
          je = ee
        }
      }
    }
    return {
      renderable: ee,
      pipeline: ae,
      draw: ee => (le ? le.execute(ee, Qe, Me) : 0) + this.drawList(ee, Qe, Me, je)
    }
  }
  drawSky(ee, Qe, je, le) {
    const Me = this.skyCovered(Qe, je, le),
      ae = Me ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      Re = ae.length > 0;
    if (Re) {
      var ne;
      const je = (null !== (ne = Qe._depthCompare) && void 0 !== ne ? ne : GQ).startsWith("greater") ? 0 : 1;
      ee.setViewport(0, 0, le.targetWidth, le.targetHeight, je, je)
    }
    const Ye = Me ? this.earthSkyDraws.skyBodyCover.draw(ee, (le => this.drawList(ee, Qe, je, le))) : this.drawList(ee, Qe, je, ae);
    return Re && ee.setViewport(0, 0, le.targetWidth, le.targetHeight, 0, 1), Ye
  }
  skyCovered(ee, Qe, je) {
    const le = this.earthSkyDraws.skyBodyCover,
      Me = le.needs.length > 0 && le.fits(je);
    if (!Me && !le.aheadOn(je)) return !1;
    for (const ne of this.lists.skyDraws) this.readyDraw(ne, ee, Qe);
    let ae = Me;
    for (const ne of le.needs) ae = null !== this.pipelineFor(ne, ee, Qe) && ae;
    let Re = !0;
    for (const ne of le.warms) Re = this.settledOn(ne, ee, Qe) && Re;
    for (const ne of le.dusk) Re = this.settledOn(ne, ee, Qe) && Re;
    return le.warmedOn(Qe, Re), ae
  }
  settledOn(ee, Qe, je) {
    return null !== this.pipelineFor(ee, Qe, je) || ee.program.failed || !1 === this.pipelines.get(`${ee.pipelineKey}|${je}`)
  }
  drawList(ee, Qe, je, le) {
    let Me = 0;
    const ae = this.binder;
    ae.reset();
    for (const Re of le) {
      const le = this.readyDraw(Re, Qe, je);
      le && (ae.bind(ee, le, le.inputs.pipeline, this.meshSlots.bindGroup, le.slotOffset), le.indexBuffer ? ee.drawIndexed(le.count, le.instances, le.first, 0, 0) : ee.draw(le.count, le.instances, le.first, 0), Me++)
    }
    return Me
  }
  awaitsCells(ee) {
    var Qe;
    return !(null === (Qe = ee.packParts) || void 0 === Qe || !Qe.cells) && ! function(ee) {
      var Qe;
      return null !== (Qe = sn.get(ee)) && void 0 !== Qe && Qe
    }(this.device)
  }
  readyDraw(ee, Qe, je) {
    const le = ee.whileCompiling && this.readyDraw(ee.whileCompiling, Qe, je),
      Me = !!this.pipelineFor(ee, Qe, je) && (!ee.needs || !!this.pipelineFor(ee.needs, Qe, je));
    return ee.warms && this.pipelineFor(ee.warms, Qe, je), Me ? ee : le
  }
  pipelineFor(ee, Qe, je) {
    var le, Me;
    if (ee.program.failed) return null;
    const ae = this.awaitsCells(ee.program),
      Re = ee.inputs;
    if (Re.pipeline && Re.pipelineTarget === je) return ae ? null : Re.pipeline;
    const ne = `${ee.pipelineKey}|${je}`,
      Ye = this.pipelines.get(ne);
    if (void 0 !== Ye) return Ye && (Re.pipeline = Ye, Re.pipelineTarget = je), ae ? null : Ye || null;
    this.pipelines.set(ne, null);
    const {
      program: re,
      layout: oe,
      state: Ke
    } = ee;
    let ie;
    Ke.canvasAlphaOne && (ie = {
      [fQ]: 1
    }), Ke.gateOpen && (ie = {
      ...ie,
      [Ga]: 1
    });
    const Ae = {
      label: `standard-${re.id}`,
      layout: re.pipelineLayout,
      vertex: {
        module: re.vertex,
        entryPoint: "main",
        buffers: oe.buffers
      },
      fragment: mQ({
        module: re.fragment,
        entryPoint: "main",
        constants: ie
      }, Qe, Ke.blend, Ke.colourWrite, Ke.blendAlpha),
      depthStencil: Qe._depthStencilFormat ? {
        format: Qe._depthStencilFormat,
        depthCompare: null !== (le = null !== (Me = Ke.depthCompare) && void 0 !== Me ? Me : Qe._depthCompare) && void 0 !== le ? le : GQ,
        depthWriteEnabled: Ke.depthWrite,
        depthBias: Ke.depthBias,
        depthBiasSlopeScale: Ke.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: Qe._sampleCount
      },
      primitive: {
        topology: Ke.topology,
        frontFace: Ke.frontFace,
        cullMode: Ke.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(Ae).then((ee => {
      this.compiling--, this.pipelines.set(ne, ee)
    }), (ee => {
      this.compiling--, this.reportFailure(re, ne, ee)
    })), null
  }
  forEachSunShadowCaster(ee) {
    const Qe = this.caster,
      je = (je, le, Me) => {
        const ae = je.unit && function(ee) {
          const Qe = ee.material.model;
          return null !== Qe && (Qe.lifeform || Qe.item) && Qe.castsSunShadow && "triangle-list" === ee.state.topology
        }(je) ? KR(je.unit) : null;
        if (!ae) return;
        const Re = je.unit.owner;
        switch (Qe.geometry = ae, Qe.skip = Re.noSunShadowVertices, Qe.indexed = null !== je.indexBuffer, Qe.first = je.first, Qe.count = je.count, Qe.dK = le, Qe.worldAt = Me, Qe.instances = null, Qe.instanceCount = 1, Qe.thin = !1, RR(Re)) {
          case "thin": {
            const ee = Re._thinInstanceDataStorage.matrixData;
            if (!ee) return;
            Qe.instances = ee, Qe.instanceCount = Math.min(je.instances, ee.length / 16), Qe.thin = !0;
            break
          }
          case "instanced": {
            const ee = this.resources.batchUploads.get(Re);
            if (!ee || ee.frame !== this.frame || !this.writeBatchCasters(ee)) return;
            break
          }
        }
        ee(Qe)
      };
    for (const le of this.lists.opaqueDraws) je(le, this.meshSlots.data, le.slotOffset / 4);
    this.thinBundle.forEachDrawn(je)
  }
  writeBatchCasters(ee) {
    const {
      caster: Qe
    } = this, je = ee.packedMatrices, le = ee.count;
    Qe.instances = je, Qe.instanceCount = le;
    let Me = -1;
    for (let ae = 0; ae < le; ae++) {
      const Qe = XY(ee.packedRowMesh(ae));
      Qe && Me < 0 ? (this.casterWorlds.length < 16 * le && (this.casterWorlds = new Float32Array(je.length)), this.casterWorlds.set(je.subarray(0, 16 * ae)), Me = ae) : !Qe && Me >= 0 && (this.casterWorlds.set(je.subarray(16 * ae, 16 * ae + 16), 16 * Me), Me++)
    }
    return Me >= 0 && (Qe.instances = this.casterWorlds, Qe.instanceCount = Me), Qe.instanceCount > 0
  }
  async reportFailure(ee, Qe, je) {
    const le = [];
    let Me = !0;
    for (const [ae, Re] of [
        ["vertex", ee.vertex],
        ["fragment", ee.fragment]
      ]) {
      const ee = await Re.getCompilationInfo();
      for (const Qe of ee.messages) Me &&= "error" !== Qe.type, le.push(`${ae}:${Qe.lineNum}:${Qe.linePos} ${Qe.type}: ${Qe.message}`)
    }
    if (Me && !ee.packGroup) return this.pipelines.set(Qe, !1), console.error(`Lite: pipeline ${Qe} failed`, je), void oQ(this.device, "mesh", ee.kind, je);
    ee.failed || (ee.failed = !0, console.error(`Lite: program ${ee.id} failed`, je, le.join("\n"), {
      program: ee.program,
      key: ee.key
    }), oQ(this.device, "mesh", ee.kind, je, Me ? null : le[0]))
  }
}

function XY(ee) {
  var Qe, je;
  const le = null === (Qe = ee.eZ) || void 0 === Qe || null === (je = Qe.aShaderPackItem) || void 0 === je ? void 0 : je.x;
  return void 0 !== le && 0 !== (le & LQ.g)
}
var xY = je(57523),
  EY = je(57529),
  VY = je(57531),
  uY = je(57488);
const ZY = [0, 3, 1, 4, 2, 5];

function DY(ee, Qe, je, le, Me) {
  const ae = je[0].width;
  try {
    return Me ? function(ee, Qe, je) {
      const le = (0, uY.d)(ee, je, je, 6);
      for (let Me = 0; Me < 6; Me++)(0, uY.e)(ee, le, Me, Qe[ZY[Me]], {
        invertY: !1
      });
      return le.texture
    }(ee, je, ae) : function(ee, Qe, je, le) {
      const Me = ee.createTexture({
        label: "sink-cube",
        size: {
          width: je,
          height: je,
          depthOrArrayLayers: 6
        },
        format: le,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let ae = 0; ae < 6; ae++) ee.queue.copyExternalImageToTexture({
        source: Qe[ZY[ae]]
      }, {
        texture: Me,
        origin: {
          x: 0,
          y: 0,
          z: ae
        }
      }, {
        width: je,
        height: je
      });
      return Me
    }(Qe, je, ae, 1 === le ? "r8unorm" : "rgba8unorm")
  } finally {
    er(je)
  }
}

function er(ee) {
  for (const Qe of null !== ee && void 0 !== ee ? ee : []) null === Qe || void 0 === Qe || Qe.close()
}
async function Qr(ee) {
  const Qe = [],
    je = [];
  if (await Promise.all(ee.map(((ee, le) => (Qe[le] = null, ee.then((ee => {
      Qe[le] = ee
    }), (ee => {
      je.push(ee)
    })))))), je.length > 0) throw er(Qe), je[0];
  return Qe
}
class jr {
  constructor(ee) {
    this.capacity = ee, this.starts = [], this.lengths = [], this.used = 0, ee > 0 && (this.starts.push(0), this.lengths.push(ee))
  }
  allocate(ee) {
    let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.capacity;
    const {
      starts: je,
      lengths: le
    } = this;
    for (let Me = 0; Me < je.length && je[Me] + ee <= Qe; Me++) {
      if (le[Me] < ee) continue;
      const Qe = je[Me];
      return le[Me] === ee ? (je.splice(Me, 1), le.splice(Me, 1)) : (je[Me] += ee, le[Me] -= ee), this.used += ee, Qe
    }
    return -1
  }
  free(ee, Qe) {
    this.used -= Qe;
    const je = Math.min(ee + Qe, this.capacity);
    je > ee && this.release(ee, je - ee)
  }
  take(ee, Qe) {
    const {
      starts: je,
      lengths: le
    } = this;
    let Me = je.length - 1;
    for (; Me >= 0 && je[Me] > ee;) Me--;
    if (Me < 0 || ee + Qe > je[Me] + le[Me]) throw new Error(`RangeAllocator: [${ee}, ${ee+Qe}) is not free`);
    const ae = je[Me] + le[Me];
    je[Me] === ee ? ae === ee + Qe ? (je.splice(Me, 1), le.splice(Me, 1)) : (je[Me] = ee + Qe, le[Me] = ae - ee - Qe) : (le[Me] = ee - je[Me], ae > ee + Qe && (je.splice(Me + 1, 0, ee + Qe), le.splice(Me + 1, 0, ae - ee - Qe))), this.used += Qe
  }
  grow(ee) {
    const Qe = this.capacity;
    this.capacity = ee, this.release(Qe, ee - Qe)
  }
  truncate(ee) {
    const {
      starts: Qe,
      lengths: je
    } = this;
    for (let le = Qe.length - 1; le >= 0 && Qe[le] + je[le] > ee; le--) Qe[le] >= ee ? (Qe.splice(le, 1), je.splice(le, 1)) : je[le] = ee - Qe[le];
    this.capacity = ee
  }
  release(ee, Qe) {
    const {
      starts: je,
      lengths: le
    } = this;
    let Me = 0,
      ae = je.length;
    for (; Me < ae;) {
      const Qe = Me + ae >> 1;
      je[Qe] < ee ? Me = Qe + 1 : ae = Qe
    }
    const Re = Me,
      ne = Re > 0 && je[Re - 1] + le[Re - 1] === ee,
      Ye = Re < je.length && ee + Qe === je[Re];
    ne && Ye ? (le[Re - 1] += Qe + le[Re], je.splice(Re, 1), le.splice(Re, 1)) : ne ? le[Re - 1] += Qe : Ye ? (je[Re] = ee, le[Re] += Qe) : (je.splice(Re, 0, ee), le.splice(Re, 0, Qe))
  }
}
const lr = 256;
class Mr {
  constructor(ee, Qe) {
    let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = ee, this.onReplaced = Qe, this.mergeGap = je, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.tN = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const Me = Math.max(lr, Math.ceil(le / lr) * lr);
    this.bytes = new Uint8Array(Me), this.words = new Uint32Array(this.bytes.buffer), this.tN = new jr(Me / lr)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(ee) {
    return Math.max(1, Math.ceil(ee / lr)) * lr
  }
  allocate(ee) {
    let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee;
    const le = Mr.slotBytes(ee),
      Me = le / lr;
    let ae = this.tN.allocate(Me);
    ae < 0 && (this.grow(this.tN.capacity + Me), ae = this.tN.allocate(Me));
    const Re = ae * lr;
    return this.growTo(Re + Math.max(je, le)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, Re, Re + le), Qe && this.bytes.set(new Uint8Array(Qe.buffer, Qe.byteOffset, Math.min(Qe.byteLength, le)), Re), this.markDirty(Re, Re + le), Re
  }
  growTo(ee) {
    const Qe = Math.ceil(ee / lr);
    Qe > this.tN.capacity && this.grow(Qe)
  }
  free(ee, Qe) {
    this.freed.push(ee, Qe)
  }
  write(ee, Qe, je, le) {
    let Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (le <= 0) return;
    le <= 1024 && 0 === (3 & (ee | je | le)) ? this.copyWords(ee >> 2, Qe.buffer, je >> 2, le >> 2) : this.bytes.set(new Uint8Array(Qe.buffer, je, le), ee);
    let ae = ee + le;
    if (Me) {
      const Qe = ee + 4 * Math.ceil(le / 4);
      this.bytes.fill(0, ae, Qe), ae = Qe
    }
    this.markDirty(ee, ae)
  }
  copyWords(ee, Qe, je, le) {
    let Me = this.sourceWords.get(Qe);
    Me || (Me = new Uint32Array(Qe, 0, Qe.byteLength >> 2), this.sourceWords.set(Qe, Me));
    const ae = this.words;
    for (let Re = 0; Re < le; Re++) ae[ee + Re] = Me[je + Re]
  }
  move(ee, Qe, je) {
    this.bytes.copyWithin(Qe, ee, ee + je), this.markDirty(Qe, Qe + je)
  }
  flush() {
    for (const Qe of this.retired) this.onReplaced(Qe), Qe.destroy();
    this.retired.length = 0;
    const ee = this.dirtyStarts.length;
    if (ee > 0) {
      const {
        dirtyStarts: Qe,
        dirtyEnds: je,
        order: le
      } = this;
      le.length = ee;
      for (let ne = 0; ne < ee; ne++) le[ne] = ne;
      ee > 1 && le.sort(((ee, je) => Qe[ee] - Qe[je]));
      const Me = this.mergeGap;
      let ae = Qe[le[0]],
        Re = je[le[0]];
      for (let ne = 1; ne < ee; ne++) {
        const ee = le[ne];
        Qe[ee] - Re <= Me ? Re = Math.max(Re, je[ee]) : (this.send(ae, Re), ae = Qe[ee], Re = je[ee])
      }
      this.send(ae, Re), Qe.length = 0, je.length = 0
    }
    this.holding = !1
  }
  qK() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const ee = this.freed;
    for (let Qe = 0; Qe < ee.length; Qe += 2) this.tN.free(ee[Qe] / lr, ee[Qe + 1] / lr);
    ee.length = 0
  }
  send(ee, Qe) {
    this.device.queue.writeBuffer(this.gpu, ee, this.bytes.buffer, ee, Qe - ee);
    for (const je of this.replaced) {
      const le = Math.min(Qe, je.size);
      le > ee && this.device.queue.writeBuffer(je, ee, this.bytes.buffer, ee, le - ee)
    }
  }
  markDirty(ee, Qe) {
    ee &= -4, Qe = Qe + 3 & -4, this.holding ? (this.dirtyStarts.push(ee), this.dirtyEnds.push(Qe)) : this.send(ee, Qe)
  }
  grow(ee) {
    const Qe = this.tN.capacity,
      je = Math.max(2 * Qe, ee),
      le = new Uint8Array(je * lr);
    le.set(this.bytes);
    const Me = this.gpu;
    this.gpu = this.createGpu(le.byteLength), this.bytes = le, this.words = new Uint32Array(le.buffer), this.tN.grow(je), Me && (this.replaced.push(Me), this.onReplaced(Me)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, Qe * lr)
  }
  createGpu(ee) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: ee,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function ar(ee) {
  return Array.isArray(ee) ? new Float32Array(ee) : ee
}

function Rr(ee, Qe, je, le, Me) {
  const ae = Xe(Me),
    Re = Math.min(Me, le.byteLength);
  if (ae === Re && le.byteOffset % 4 === 0) return void ee.queue.writeBuffer(Qe, je, le.buffer, le.byteOffset, ae);
  const ne = new Uint8Array(ae);
  ne.set(new Uint8Array(le.buffer, le.byteOffset, Re)), ee.queue.writeBuffer(Qe, je, ne)
}

function nr(ee, Qe, je) {
  const le = "linear",
    Me = "nearest";
  let ae = Me,
    Re = Me,
    ne = "nearest",
    Ye = !Qe;
  switch (ee) {
    case 11:
      ae = le, Re = le;
      break;
    case 3:
      ae = le, Re = le, ne = Qe ? "linear" : "nearest";
      break;
    case 8:
      ne = Qe ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      Re = le;
      break;
    case 6:
      Re = le, ne = Qe ? "linear" : "nearest";
      break;
    case 7:
      Re = le, Ye = !0;
      break;
    case 9:
      ae = le;
      break;
    case 10:
      ae = le, ne = Qe ? "linear" : "nearest";
      break;
    case 2:
      ae = le, Re = le, je > 1 ? (ne = "linear", Ye = !1) : Ye = !0;
      break;
    case 12:
      ae = le, Ye = !0;
      break;
    default:
      Ye = !0
  }
  return je > 1 && !Ye ? {
    magFilter: le,
    minFilter: le,
    mipmapFilter: "linear",
    maxAnisotropy: je
  } : {
    magFilter: ae,
    minFilter: Re,
    mipmapFilter: ne,
    ...Ye ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function Yr(ee) {
  return 0 === ee ? "clamp-to-edge" : 2 === ee ? "mirror-repeat" : "repeat"
}
class rr {
  constructor(ee, Qe) {
    let {
      vertexArena: je = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = ee, this.device = Qe, this.buffers = new WeakMap, this.vje = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = je ? this.createArena() : null
  }
  createArena() {
    return new Mr(this.device, (ee => {
      var Qe;
      null === (Qe = this.onDestroy) || void 0 === Qe || Qe.call(this, ee), this.gpuBuffersVersion++
    }))
  }
  rebind(ee, Qe) {
    this.engine = ee, this.device = Qe, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const je of this.liveUploads) je.rebind();
    for (const je of this.rebindWaiters.splice(0)) je()
  }
  flushUploads() {
    var ee;
    null === (ee = this.arena) || void 0 === ee || ee.flush()
  }
  endUploadFrame() {
    var ee;
    null === (ee = this.arena) || void 0 === ee || ee.qK()
  }
  vertexBufferCreated(ee, Qe, je) {
    let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : je ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(ee);
    const Me = ar(Qe);
    ee.capacity = Me.byteLength, this.buffers.set(ee, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: je && null !== this.arena,
      pending: Me,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: le
    })
  }
  vertexBufferUpdated(ee, Qe) {
    let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      le = arguments.length > 3 ? arguments[3] : void 0;
    const Me = this.buffers.get(ee);
    if (!Me) return;
    const ae = ar(Qe),
      Re = void 0 === le ? ae.byteLength : Math.min(le, ae.byteLength);
    this.update(Me, ae, je, Re)
  }
  vertexBufferFloatsUpdated(ee, Qe, je, le) {
    const Me = this.buffers.get(ee);
    if (!Me) return;
    const ae = je * Float32Array.BYTES_PER_ELEMENT,
      Re = (le - je) * Float32Array.BYTES_PER_ELEMENT;
    Me.slot >= 0 && Re > 0 && ae + Re <= Me.size ? this.writeSlot(Me, ae, Qe, Qe.byteOffset + ae, Re, !1) : Me.gpu && Re > 0 && ae + Re <= Me.gpu.size ? this.device.queue.writeBuffer(Me.gpu, ae, Qe.buffer, Qe.byteOffset + ae, Re) : this.update(Me, Qe.subarray(je, le), ae, Re)
  }
  indexBufferCreated(ee, Qe) {
    let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(ee);
    const le = function(ee) {
      if (ee instanceof Uint16Array || ee instanceof Uint32Array) return ee;
      for (let Qe = 0; Qe < ee.length; Qe++)
        if (ee[Qe] >= 65535) return new Uint32Array(ee);
      return new Uint16Array(ee)
    }(Qe);
    ee.is32Bits = 4 === le.BYTES_PER_ELEMENT, ee.capacity = le.byteLength, this.buffers.set(ee, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: le,
      ownsPending: le !== Qe,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: je
    })
  }
  bufferDeleted(ee) {
    const Qe = this.buffers.get(ee);
    null !== Qe && void 0 !== Qe && Qe.gpu ? (this.destroyBuffer(Qe.gpu), this.gpuBuffersVersion++) : Qe && Qe.slot >= 0 && (this.arena.free(Qe.slot, Qe.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(ee)
  }
  update(ee, Qe, je, le) {
    if (ee.slot >= 0) this.updateSlot(ee, Qe, je, le);
    else if (ee.gpu) {
      if (je + Xe(le) > ee.gpu.size) {
        const Qe = this.device.createBuffer({
            label: ee.label,
            size: Xe(Math.max(2 * ee.gpu.size, je + le)),
            usage: ee.usage | GPUBufferUsage.COPY_SRC
          }),
          Me = this.device.createCommandEncoder();
        Me.copyBufferToBuffer(ee.gpu, 0, Qe, 0, ee.gpu.size), this.device.queue.submit([Me.finish()]), this.destroyBuffer(ee.gpu), this.gpuBuffersVersion++, ee.gpu = Qe
      }
      Rr(this.device, ee.gpu, je, Qe, le)
    } else {
      const ae = new Uint8Array(Qe.buffer, Qe.byteOffset, le),
        Re = ee.pending;
      if (Re && ee.ownsPending && je + le <= Re.byteLength) new Uint8Array(Re.buffer, Re.byteOffset, Re.byteLength).set(ae, je);
      else if (Re && 0 === je && le === Re.byteLength && Qe.byteLength === le) ee.pending = Qe, ee.ownsPending = !1;
      else {
        var Me;
        const Qe = new Uint8Array(Math.max(null !== (Me = null === Re || void 0 === Re ? void 0 : Re.byteLength) && void 0 !== Me ? Me : 0, je + le));
        Re && Qe.set(new Uint8Array(Re.buffer, Re.byteOffset, Re.byteLength)), Qe.set(ae, je), ee.pending = Qe, ee.ownsPending = !0
      }
    }
  }
  updateSlot(ee, Qe, je, le) {
    const Me = this.arena;
    je + Xe(le) > ee.size && (ee.size = Xe(Math.max(2 * ee.size, je + le)), Me.growTo(ee.slot + ee.size), this.gpuBuffersVersion++), 0 === le ? this.writeSlot(ee, je, Kr, 0, 4, !1) : this.writeSlot(ee, je, Qe, Qe.byteOffset, le, !0)
  }
  writeSlot(ee, Qe, je, le, Me, ae) {
    const Re = Qe + (ae ? Xe(Me) : Me);
    Re > ee.slotBytes && this.moveSlot(ee, Re), this.arena.write(ee.slot + Qe, je, le, Me, ae)
  }
  moveSlot(ee, Qe) {
    const je = this.arena,
      le = Mr.slotBytes(Math.max(Qe, Math.min(2 * ee.slotBytes, ee.size))),
      Me = je.allocate(le, null, ee.size);
    je.move(ee.slot, Me, ee.slotBytes), je.free(ee.slot, ee.slotBytes), ee.slot = Me, ee.slotBytes = le, this.gpuBuffersVersion++
  }
  cover(ee, Qe) {
    const je = this.buffers.get(ee);
    if (!je || je.slot < 0) return !1;
    const le = Math.min(Qe, je.size);
    return !(le <= je.slotBytes) && (this.moveSlot(je, le), !0)
  }
  destroyBuffer(ee) {
    var Qe;
    null === (Qe = this.onDestroy) || void 0 === Qe || Qe.call(this, ee), ee.destroy()
  }
  gpuBuffer(ee) {
    const Qe = this.buffers.get(ee);
    if (!Qe) return null;
    if (Qe.slot >= 0) return this.arena.buffer;
    if (Qe.arena && Qe.pending) {
      const ee = Qe.pending,
        je = this.arena;
      return Qe.size = Xe(ee.byteLength), Qe.slotBytes = Mr.slotBytes(function(ee) {
        const Qe = new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength);
        let je = Qe.length;
        if (ee.byteOffset % 4 === 0) {
          for (; je % 4 !== 0 && 0 === Qe[je - 1];) je--;
          if (je % 4 === 0) {
            const Qe = new Uint32Array(ee.buffer, ee.byteOffset, je / 4);
            let le = Qe.length;
            for (; le > 0 && 0 === Qe[le - 1];) le--;
            je = 4 * le
          }
        }
        for (; je > 0 && 0 === Qe[je - 1];) je--;
        return je
      }(ee)), Qe.slot = je.allocate(Qe.slotBytes, ee, Qe.size), Qe.pending = null, je.buffer
    }
    if (!Qe.gpu && Qe.pending) {
      const ee = Qe.pending;
      Qe.gpu = this.device.createBuffer({
        label: Qe.label,
        size: Xe(ee.byteLength),
        usage: Qe.usage
      }), Rr(this.device, Qe.gpu, 0, ee, ee.byteLength), Qe.pending = null
    }
    return Qe.gpu
  }
  gpuOffset(ee) {
    var Qe, je;
    const le = null !== (Qe = null === (je = this.buffers.get(ee)) || void 0 === je ? void 0 : je.slot) && void 0 !== Qe ? Qe : -1;
    return le < 0 ? 0 : le
  }
  gpuEnd(ee) {
    var Qe, je;
    const le = this.buffers.get(ee);
    return le ? le.slot >= 0 ? le.slot + le.size : null !== (Qe = null === (je = le.gpu) || void 0 === je ? void 0 : je.size) && void 0 !== Qe ? Qe : 0 : 0
  }
  vertexInput(ee, Qe, je) {
    var le, Me, ae, Re;
    return null !== (le = null !== (Me = je && this.modelInput(je, Qe)) && void 0 !== Me ? Me : null === (ae = null !== (Re = this.vje.get(ee)) && void 0 !== Re ? Re : this.batchUploads.get(ee)) || void 0 === ae ? void 0 : ae.inputs[Qe]) && void 0 !== le ? le : null
  }
  modelInput(ee, Qe) {
    const je = this.geometrySlot(ee);
    let le = je.inputs.get(Qe);
    if (void 0 === le) {
      const Me = ee.vertexAttributes.find((ee => ee.kind === Qe));
      le = Me ? new wQ(this.modelKey(je, Me.data, !1), Me.offset, Me.stride, Me.components, !1, Me.glType, Me.isNormalized) : null, je.inputs.set(Qe, le)
    }
    return le
  }
  modelIndex(ee) {
    return ee.indexData && this.modelKey(this.geometrySlot(ee), ee.indexData, !0)
  }
  geometrySlot(ee) {
    var Qe;
    let je = ee.gpu[te.g.lite];
    if ((null === (Qe = je) || void 0 === Qe ? void 0 : Qe.epoch) !== this.epoch) {
      const Qe = new Map,
        le = () => {
          for (const ee of Qe.values()) this.bufferDeleted(ee)
        },
        Me = ee => {
          const je = Qe.get(ee);
          je && this.vertexBufferUpdated(je, ee)
        };
      je = {
        keys: Qe,
        inputs: new Map,
        release: le,
        updated: Me,
        epoch: this.epoch
      }, ee.gpu[te.g.lite] = je
    }
    return je
  }
  modelKey(ee, Qe, je) {
    let le = ee.keys.get(Qe);
    if (!le) {
      if (je) {
        const ee = {
          capacity: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(ee, Qe, "model-indices"), le = ee
      } else le = {
        capacity: 0
      }, this.vertexBufferCreated(le, Qe, !1, "model-vertices");
      ee.keys.set(Qe, le)
    }
    return le
  }
  indexFormat(ee) {
    return ee.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(ee, Qe) {
    --ee.refs > 0 || (this.releaseTexture(ee), er(ee.images), null !== Qe && this.textures.delete(Qe))
  }
  load(ee, Qe) {
    const {
      epoch: je
    } = this, le = Qe.decoded = async function(ee) {
      if ("cube" === ee.kind) return async function(ee) {
        if (6 !== ee.length) throw new Error(`${ee.length} files where six faces were expected`);
        const Qe = await Qr(ee.map((ee => De(ee)))),
          je = Qe[0].width;
        return Qr(Qe.map((async ee => {
          if (ee.width === je && ee.height === je) return ee;
          try {
            return await createImageBitmap(ee, {
              ...ue,
              resizeWidth: je,
              resizeHeight: je
            })
          } finally {
            ee.close()
          }
        })))
      }(ee.files);
      if ("data" === ee.kind && ee.data) return [await createImageBitmap(new Blob([ee.data]), ue)];
      return [await De(or(ee))]
    }(ee.source).then((ee => {
      0 === Qe.refs || je !== this.epoch ? er(ee) : Qe.images = ee
    }));
    this.track(Qe, or(ee.source), le, (() => {
      Qe.wanted && !Qe.failed && Qe.refs > 0 && this.upload(ee, Qe)
    }))
  }
  canvasUpdated(ee, Qe, je) {
    const {
      state: le
    } = this.textureSlot(ee);
    le.dynamicSource = {
      invertY: Qe,
      premultiplied: je
    }, le.dynamic && this.pushDynamic(ee.source, le)
  }
  bindEngineTexture(ee, Qe) {
    this.handleBindings.set(ee, Qe)
  }
  async atlasArrays(ee) {
    const {
      device: Qe,
      epoch: je
    } = this;
    let le;
    try {
      le = await QQ(Qe, ee)
    } catch (ae) {
      if (je === this.epoch) {
        if (!rQ(Qe)) throw ae;
        await new Promise((ee => {
          this.rebindWaiters.push(ee)
        }))
      }
      return this.atlasArrays(ee)
    }
    if (le.forEach(((Qe, je) => {
        this.atlasSources.has(Qe) || this.atlasSources.set(Qe, {
          sources: ee,
          index: je,
          stride: le[0].layers
        })
      })), je !== this.epoch) return le;
    const Me = (0, xY.d)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const Re of le) this.handleBindings.has(Re) || this.handleBindings.set(Re, {
      view: Re.texture.createView({
        dimension: "2d-array"
      }),
      sampler: Me
    });
    return le
  }
  boundTexture(ee) {
    const Qe = this.handleBindings.get(ee);
    if (Qe) return Qe;
    const je = this.atlasSources.get(ee);
    if (je) return this.rebuildAtlas(ee, je), null;
    const le = ee;
    if (le.released) return null;
    const Me = this.textureSlot(le, !0),
      {
        state: ae
      } = Me;
    if (!ae.view && (ae.wanted = !0, ae.loading || ae.failed || this.upload(le, ae), !ae.view)) return null;
    const Re = this.chosenSampler(le, Me),
      ne = Me.bound;
    return ne && ne.view === ae.view && ne.sampler === Re ? ne : (Me.bound = {
      view: ae.view,
      sampler: Re
    }, Me.bound)
  }
  rebuildAtlas(ee, Qe) {
    let {
      sources: je,
      index: le,
      stride: Me
    } = Qe;
    if (this.atlasRebuilds.has(ee)) return;
    this.atlasRebuilds.add(ee);
    const {
      epoch: ae
    } = this;
    this.atlasArrays(je).then((Qe => {
      Qe[0].layers === Me && Qe[le] ? ae === this.epoch && this.handleBindings.set(ee, this.handleBindings.get(Qe[le])) : console.error(`Lite: the new device splits the atlas ${Ze(je.urls[0])} into other arrays than its materials read`)
    }), (ee => {
      console.error(`Lite: could not build the atlas ${Ze(je.urls[0])} again on a new device`, ee)
    }))
  }
  textureLoaded(ee) {
    var Qe, je;
    return null !== (Qe = null === (je = this.heldSlot(ee)) || void 0 === je ? void 0 : je.state.decoded) && void 0 !== Qe ? Qe : null
  }
  textureFailed(ee) {
    var Qe;
    return !0 === (null === (Qe = this.heldSlot(ee)) || void 0 === Qe ? void 0 : Qe.state.failed)
  }
  heldSlot(ee) {
    const Qe = ee.gpu[te.g.lite];
    return (null === Qe || void 0 === Qe ? void 0 : Qe.epoch) === this.epoch ? Qe : void 0
  }
  chosenSampler(ee, Qe) {
    const {
      samplingMode: je,
      wrapU: le,
      wrapV: Me
    } = ee.sampler, ae = Qe.state.hasMips, Re = function(ee, Qe) {
      const {
        bilinear: je,
        trilinear: le
      } = te.h;
      return !Qe && ee !== je || 11 !== ee && ee !== le && ee !== je ? 1 : 4
    }(je, ae), ne = Qe.sampler;
    if (ne && ne.samplingMode === je && ne.hasMips === ae && ne.anisotropy === Re && ne.wrapU === le && ne.wrapV === Me) return ne.sampler;
    const Ye = this.samplerFor(je, ae, Re, le, Me);
    return Qe.sampler = {
      samplingMode: je,
      hasMips: ae,
      anisotropy: Re,
      wrapU: le,
      wrapV: Me,
      sampler: Ye
    }, Ye
  }
  releaseTexture(ee) {
    var Qe, je;
    ee.view && (null === (je = this.onDestroy) || void 0 === je || je.call(this, ee.view));
    null === (Qe = ee.destroy) || void 0 === Qe || Qe.call(ee)
  }
  textureSlot(ee) {
    let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const je = ee.gpu[te.g.lite];
    if ((null === je || void 0 === je ? void 0 : je.epoch) === this.epoch) return je;
    const le = function(ee) {
      let {
        source: Qe,
        sampler: je
      } = ee;
      return "canvas" === Qe.kind ? null : `${Qe.kind}|${or(Qe)}|${je.noMipmap}|${je.samplingMode}|${je.invertY}`
    }(ee);
    let Me = null === le ? void 0 : this.textures.get(le);
    var ae;
    Me || (Me = {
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
      dynamicSource: null !== (ae = null === je || void 0 === je ? void 0 : je.state.dynamicSource) && void 0 !== ae ? ae : null
    }, null !== le && (this.textures.set(le, Me), this.load(ee, Me), Qe && !je && this.firstBindDecodes++));
    Me.refs++;
    const Re = Me,
      {
        epoch: ne
      } = this,
      Ye = {
        state: Me,
        bound: null,
        sampler: null,
        release: () => {
          ne === this.epoch && this.releaseSlot(Re, le)
        },
        epoch: ne
      };
    return ee.gpu[te.g.lite] = Ye, Ye
  }
  samplerFor(ee, Qe, je, le, Me) {
    const ae = `${ee}|${Qe}|${je}|${le}|${Me}`;
    let Re = this.samplers.get(ae);
    if (!Re) {
      const ne = {
        ...nr(ee, Qe, je),
        addressModeU: Yr(le),
        addressModeV: Yr(Me)
      };
      Re = (0, xY.d)(this.engine, ne), this.samplers.set(ae, Re)
    }
    return Re
  }
  upload(ee, Qe) {
    const {
      source: je,
      sampler: le
    } = ee;
    Qe.hasMips = !le.noMipmap, "canvas" === je.kind ? this.createDynamic(je, Qe) : "cube" === je.kind ? this.uploadCube(Qe, je.luminance) : this.uploadImage(Qe, !0 === le.invertY, je.url)
  }
  uploadImage(ee, Qe, je) {
    const [le] = ee.images;
    ee.images = null;
    const {
      epoch: Me
    } = this, ae = (0, EY.d)(this.engine, le, {
      mipMaps: ee.hasMips,
      invertY: Qe,
      srgb: !1
    }).then((Qe => {
      le.close(), 0 !== ee.refs && Me === this.epoch ? (ee.view = Qe.view, ee.destroy = Qe.texture.destroy.bind(Qe.texture)) : Qe.texture.destroy()
    }));
    this.track(ee, je, ae)
  }
  track(ee, Qe, je, le) {
    const {
      epoch: Me
    } = this;
    ee.loading = !0, this.pending++, je.catch((je => {
      Me === this.epoch && (ee.failed = !0, console.warn(`Lite: could not load texture ${Ze(Qe)}`, je), (0, te.T)(Qe, je))
    })).finally((() => {
      Me === this.epoch && (ee.loading = !1, this.pending--, null === le || void 0 === le || le())
    }))
  }
  uploadCube(ee, Qe) {
    const je = ee.images;
    ee.images = null;
    const le = DY(this.engine, this.device, je, (0, te.x)(Qe), ee.hasMips);
    ee.view = le.createView({
      dimension: "cube"
    }), ee.destroy = () => {
      le.destroy()
    }
  }
  createDynamic(ee, Qe) {
    const {
      canvas: je
    } = ee, le = (0, VY.e)(this.engine, Math.max(1, je.width), Math.max(1, je.height), {
      mipMaps: Qe.hasMips,
      srgb: !1
    });
    Qe.dynamic = le, Qe.view = le.view, Qe.destroy = () => {
      le.texture.destroy()
    }, this.pushDynamic(ee, Qe)
  }
  pushDynamic(ee, Qe) {
    const je = Qe.dynamicSource,
      le = Qe.dynamic,
      {
        canvas: Me
      } = ee;
    if (je && le && 0 !== Me.width && 0 !== Me.height) return Me.width !== le.width || Me.height !== le.height ? (this.releaseTexture(Qe), Qe.dynamic = null, Qe.view = null, void this.createDynamic(ee, Qe)) : void(0, VY.g)(this.engine, le, Me, {
      invertY: je.invertY,
      premultiplyAlpha: je.premultiplied
    })
  }
}

function or(ee) {
  return "cube" === ee.kind ? ee.rootUrl : "canvas" === ee.kind ? "canvas" : ee.url
}
const Kr = new Uint8Array(4);
var ir = je(42736);

function Ar(ee) {
  const Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  ee._colorAttachment.storeOp = ee._targetSignature._sampleCount > 1 ? Qe : "store";
  const je = ee._renderPassDescriptor.depthStencilAttachment;
  je && (je.depthStoreOp = Qe, je.stencilStoreOp && (je.stencilStoreOp = Qe))
}
var wr = je(41618),
  fr = je(41158),
  Nr = je(41193),
  Pr = je(41231),
  mr = je(43812);
const pr = new Float64Array([1, 1, 1]),
  cr = new Float64Array([0, 1, 0]),
  vr = new Float64Array(4),
  Sr = new Float32Array(16),
  hr = new Float64Array(3),
  Gr = new Float64Array(4);

function Fr(ee, Qe, je) {
  ee.fov = Qe.fov, ee.near = Qe.near, ee.far = Qe.far, ee.renderWidth = je.renderWidth, ee.renderHeight = je.renderHeight, (0, Pr.r)(Qe.holderRotation, 0, vr, 0), (0, Pr.e)(pr, 0, vr, 0, Qe.holderPosition, 0, Sr);
  const le = Qe.LQe;
  hr[0] = le[0], hr[1] = le[1], hr[2] = le[2] + 1;
  const Me = ee.viewMatrix;
  (0, Pr.k)(le, hr, cr, Me), (0, Pr.j)(Me, 0, Me), (0, Pr.n)(Me, Sr, 0, Me), (0, Pr.j)(Me, 0, Me);
  const ae = ee.worldMatrix;
  (0, Pr.j)(Me, 0, ae), ee.eye[0] = ae[12], ee.eye[1] = ae[13], ee.eye[2] = ae[14], Gr[0] = ee.fov, Gr[1] = ee.renderWidth / ee.renderHeight, Gr[2] = ee.near, Gr[3] = ee.far, (0, Pr.q)(Gr, ee.projectionMatrix), (0, Pr.n)(Me, ee.projectionMatrix, 0, ee.viewProjectionMatrix), (0, mr.c)(ee.viewProjectionMatrix, ee.frustum)
}

function gr(ee, Qe) {
  let je = ee.frustumPlanes;
  je || (je = ee.frustumPlanes = Array.from({
    length: 6
  }, (() => new wr.c(0, 0, 0, 0))));
  for (let le = 0; le < 6; le++) {
    const ee = je[le].normal;
    ee._x = Qe[4 * le], ee._y = Qe[4 * le + 1], ee._z = Qe[4 * le + 2], ee._isDirty = !0, je[le].d = Qe[4 * le + 3]
  }
}

function tr(ee, Qe) {
  const je = Qe.clearColor;
  ee.clearColour[0] = je.r, ee.clearColour[1] = je.g, ee.clearColour[2] = je.b, ee.clearColour[3] = je.a;
  const le = Qe.ambientColor;
  ee.ambientColour[0] = le.r, ee.ambientColour[1] = le.g, ee.ambientColour[2] = le.b, ee.animationRatio = Qe.animationRatio, ee.frameId = Qe.frameId, ee.version++
}

function Br(ee, Qe) {
  (0, Nr.H)(Qe, ee.skyLightColour, 0, ee.ambientLightColour, 0), ee.Fae.set(Qe.Fae)
}

function zr(ee) {
  const Qe = ee.model.view;
  return Qe.animTick = (0, fr.f)(), Qe.timeMs = performance.now(), tr(Qe, ee.KN), ee.xi.Uw && Br(Qe, ee), ee.model.update(Qe.frameId), Qe
}

function Lr(ee) {
  const Qe = ee.KN,
    {
      view: je,
      zQe: le
    } = ee.model;
  return Fr(je, le, Qe.Dw()), Qe.onBeforeRenderObservable.notifyObservers(Qe), gr(Qe, je.frustum), Qe.onBeforeCameraRenderObservable.notifyObservers(Qe.activeCamera), zr(ee)
}
var Tr = je(41293),
  Ur = je(41687);

function qr(ee) {
  var Qe, je;
  const le = (0, Fe.fb)(ee);
  if (!le || le.diffuseTexture && (0, Ur.k)(ee)) return null;
  const Me = null === (Qe = (0, Fe.w)(le, he.g.name)) || void 0 === Qe ? void 0 : Qe.state,
    ae = null === (je = (0, Fe.w)(le, rY.b.name)) || void 0 === je ? void 0 : je.state,
    Re = new Float32Array(16);
  return function(ee, Qe, je, le, Me) {
    var ae, Re;
    const ne = mM;
    Me.set(ee.diffuseColor, ne.diffuse), Me[ne.diffuse + 3] = ee.alpha, Me.set(ee.ambientColor, ne.ambientAndCutoff), Me[ne.ambientAndCutoff + 3] = ee.alphaCutOff, Me.set(ee.emissiveColor, ne.emissiveAndLevel), Me[ne.emissiveAndLevel + 3] = null !== (ae = null === (Re = ee.diffuseTexture) || void 0 === Re ? void 0 : Re.level) && void 0 !== ae ? ae : 1, Me[ne.anim + 3] = le ? 1 : 0, null !== Qe && void 0 !== Qe && Qe.animDataPerTex ? (Me[ne.anim + 1] = fr.b, Me[ne.anim + 2] = Qe.animDataPerTex.length / 3 - 1) : je && (Me[ne.anim + 1] = je.numAnimStates, Me[ne.anim + 2] = je.ticksPerAnimState)
  }(le, Me, ae, (0, Ur.q)(ee), Re), {
    model: le,
    atlas: Me,
    texture: Me ? "atlas" : le.diffuseTexture ? "single" : "none",
    animated: Me ? !!Me.animDataPerTex : !!ae,
    liquid: (0, Ur.m)(ee),
    customRenderMat: (0, Ur.k)(ee),
    uniformData: Re
  }
}
var Jr = je(5091);
class Wr {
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
class Cr {
  constructor(ee, Qe) {
    this.arena = ee, this.tN = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.tN = new jr(Qe);
    const je = new Wr(Qe);
    je.buffer = this.createBuffer(je, !1), this.backings.push(je), this.refresh()
  }
  get capacity() {
    return this.tN.capacity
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
    for (const Qe of this.backings) ee += Qe.units * (this.arena.unitBytes + (Qe.twin ? this.arena.twinUnitBytes : 0));
    return ee
  }
  holds(ee) {
    return ee.start + ee.length <= this.usable
  }
  bindable(ee) {
    return !ee || !!this.twin
  }
  draws(ee, Qe) {
    return this.holds(ee) && this.bindable(Qe)
  }
  lost(ee) {
    return this.dropped || ee.start + ee.length > this.capacity
  }
  write(ee, Qe) {
    const {
      device: je,
      unitBytes: le
    } = this.arena;
    for (const Me of this.backings) {
      const ae = (Me.units - ee.start) * le;
      ae > 0 && je.queue.writeBuffer(Me.buffer, ee.start * le, Qe, 0, Math.min(Qe.byteLength, ae))
    }
  }
  writeLight(ee, Qe) {
    const {
      device: je,
      twinUnitBytes: le,
      verticesPerUnit: Me
    } = this.arena, {
      light: ae,
      count: Re
    } = this.arena.twinLight(Qe, Math.min(Qe.length, ee.length * Me));
    for (const ne of this.backings) {
      ne.twin || (ne.twin = this.createBuffer(ne, !0));
      const Qe = (ne.units - ee.start) * Me;
      Qe > 0 && je.queue.writeBuffer(ne.twin, ee.start * le, ae, 0, Math.min(Re, Qe))
    }
  }
  grow(ee) {
    this.arena.assertNotDrawing();
    const {
      device: Qe,
      unitBytes: je,
      label: le
    } = this.arena, Me = this.backings[this.backings.length - 1], ae = new Wr(ee), Re = Qe.createCommandEncoder({
      label: `${le}-grow`
    });
    ae.buffer = this.createBuffer(ae, !1), Re.copyBufferToBuffer(Me.buffer, 0, ae.buffer, 0, Me.units * je), Me.twin && (ae.twin = this.createBuffer(ae, !0), Re.copyBufferToBuffer(Me.twin, 0, ae.twin, 0, Me.units * this.arena.twinUnitBytes)), Qe.queue.submit([Re.finish()]), this.backings.push(ae), this.tN.grow(ee)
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
  createBuffer(ee, Qe) {
    const {
      device: je,
      unitBytes: le,
      twinUnitBytes: Me,
      usage: ae,
      label: Re
    } = this.arena;
    je.pushErrorScope("out-of-memory");
    const ne = je.createBuffer({
      label: Qe ? `${Re}-light` : Re,
      size: ee.units * (Qe ? Me : le),
      usage: (Qe ? this.arena.twinUsage : ae) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, je.popErrorScope().then((je => {
      this.arena.awaitingVerdict--, this.settle(ee, Qe, !je, !0)
    }), (je => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${Re} buffer, taken as failed: ${String(je)}`), this.settle(ee, Qe, !1, !1)
    })), ne
  }
  settle(ee, Qe, je, le) {
    const Me = this.backings.indexOf(ee);
    if (!(this.dropped || Me < 0)) {
      if (!je) {
        if (le && this.arena.ranOutOfMemory(ee.units, ee.units * (Qe ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === Me) return void this.drop();
        for (const ee of this.backings.splice(Me)) ee.destroy();
        return this.tN.truncate(this.backings[Me - 1].units), this.growable = !1, void this.promote()
      }
      Qe ? ee.twinReady = !0 : (ee.bufferReady = !0, this.arena.allocatedBuffer(ee.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: ee
    } = this;
    let Qe = 0;
    for (; Qe + 1 < ee.length && ee[Qe].ready && ee[Qe + 1].ready;) Qe++;
    for (const je of ee.splice(0, Qe)) je.destroy();
    this.refresh()
  }
  refresh() {
    const ee = this.backings[0];
    this.buffer = ee.buffer, this.twin = ee.twinReady ? ee.twin : null, this.usable = !this.dropped && ee.bufferReady ? ee.units : 0
  }
}
class yr {
  constructor(ee, Qe, je, le) {
    let {
      verticesPerUnit: Me = 1,
      twinUsage: ae = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = ee, this.unitBytes = Qe, this.usage = je, this.label = le, this.pages = [], this.UK = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, TQ.c)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), Qe % 4 !== 0) throw new Error(`${le}: ${Qe}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = Me, this.twinUsage = ae, this.twinValueBytes = Me > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * Me
  }
  twinLight(ee, Qe) {
    if (4 === this.twinValueBytes) return this.widened.length < Qe && (this.widened = new Float32Array(Math.max(Qe, 2 * this.widened.length))), this.widened.set(ee.subarray(0, Qe)), {
      light: this.widened,
      count: Qe
    };
    const je = Qe % this.verticesPerUnit;
    if (0 === je) return {
      light: ee,
      count: Qe
    };
    const le = Qe - je + this.verticesPerUnit;
    return this.padded.length < le && (this.padded = new Uint16Array(Math.max(le, 2 * this.padded.length))), this.padded.set(ee.subarray(0, Qe)), this.padded.fill(0, Qe, le), {
      light: this.padded,
      count: le
    }
  }
  allocate(ee) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), ee > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const Me of this.pages) {
      const Qe = Me.tN.allocate(ee);
      if (Qe >= 0) return {
        page: Me,
        start: Qe,
        length: ee
      }
    }
    const Qe = this.pages[this.pages.length - 1];
    if (null !== Qe && void 0 !== Qe && Qe.canGrow) {
      const je = Math.min(this.ceiling, Math.max(2 * Qe.capacity, Qe.capacity + ee));
      if (je - Qe.capacity >= ee) return Qe.grow(je), {
        page: Qe,
        start: Qe.tN.allocate(ee),
        length: ee
      }
    }
    Qe && Qe !== this.pages[0] && 0 === Qe.tN.used && Qe.drop();
    const je = Math.floor(1048576 / this.unitBytes),
      le = new Cr(this, Math.max(ee, Math.min(this.ceiling, je)));
    return this.pages.push(le), {
      page: le,
      start: le.tN.allocate(ee),
      length: ee
    }
  }
  free(ee) {
    this.assertNotDrawing(), ee.page.tN.free(ee.start, ee.length), this.dropIfEmpty(ee.page)
  }
  reallocate(ee, Qe, je) {
    if (this.assertNotDrawing(), !ee.page.draws(ee, je)) {
      this.free(ee);
      const je = this.allocate(Qe);
      return je && {
        range: je,
        fK: !1
      }
    }
    if (ee.page.tN.free(ee.start, ee.length), Qe <= this.limit)
      for (const Me of this.pages) {
        const le = Me.bindable(je) ? Me.tN.allocate(Qe, Me.usable) : -1;
        if (le >= 0) return this.dropIfEmpty(ee.page), {
          range: {
            page: Me,
            start: le,
            length: Qe
          },
          fK: !1
        }
      }
    ee.page.tN.take(ee.start, ee.length);
    const le = this.allocate(Qe);
    return !le || le.page.draws(le, je) ? (this.free(ee), le && {
      range: le,
      fK: !1
    }) : {
      range: le,
      fK: !0
    }
  }
  dropIfEmpty(ee) {
    0 === ee.tN.used && ee !== this.pages[0] && ee !== this.pages[this.pages.length - 1] && ee.drop()
  }
  retire() {
    for (const ee of this.pages) ee.retire()
  }
  remove(ee) {
    const Qe = this.pages.indexOf(ee);
    Qe >= 0 && this.pages.splice(Qe, 1)
  }
  ranOutOfMemory(ee, Qe) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${Qe}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, ee), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, ee) / 2));
    const je = performance.now();
    je >= this.shortageUntil && (this.forgetFailedAt = je + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = je + 1e3)
  }
  allocatedBuffer(ee) {
    ee >= this.failed && (this.failed = 1 / 0);
    const Qe = Math.min(2 * ee, Math.floor((ee + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, Qe))
  }
  stats() {
    let ee = 0,
      Qe = 0,
      je = 0,
      le = 0;
    for (const Me of this.pages) ee += Me.capacity, Qe += Me.tN.used, je += Me.hasTwin ? Me.capacity * this.twinUnitBytes : 0, le += Me.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: ee * this.unitBytes,
      usedBytes: Qe * this.unitBytes,
      twinBytes: je,
      allocatedBytes: le
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: ee,
      maxStorageBufferBindingSize: Qe
    } = this.device.limits;
    let je = Math.floor(Math.min(67108864, ee) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (je = Math.min(je, Math.floor(Qe / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (je = Math.min(je, Math.floor(Qe / this.twinUnitBytes))), je
  }
}
const Ir = 16383;

function Hr(ee, Qe, je, le, Me) {
  let ae = 0;
  for (let Re = je; Re < le; Re += Ir) ee.drawIndexed(6 * Math.min(Ir, le - Re), 1, 0, Qe + 4 * Re, Me), ae++;
  return ae
}
class sr {
  constructor(ee, Qe) {
    this.recordsGroup = Qe, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const je = gj.h.strideWithoutAtlas;
    this.vertexArena = new yr(ee, je, GPUBufferUsage.VERTEX, `terrain-vertices-${je}`), this.quadArena = new yr(ee, Tr.b, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const le = (0, tj.f)(new Uint16Array(98298), Ir);
    this.quadPattern = ee.createBuffer({
      label: "terrain-quad-pattern",
      size: le.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), ee.queue.writeBuffer(this.quadPattern, 0, le)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  replace(ee, Qe, je, le, Me) {
    const ae = Qe.packedVertices,
      Re = ae ? this.quadArena : this.vertexArena,
      ne = ae ? je : le,
      Ye = ee.vertices;
    let re;
    if (Ye && Ye.page.arena === Re) re = Re.reallocate(Ye, ne, Me);
    else {
      const ee = Re.allocate(ne),
        Qe = !!ee && !!Ye && Ye.page.draws(Ye, Me) && !ee.page.draws(ee, Me);
      !Qe && Ye && Ye.page.arena.free(Ye), re = ee && {
        range: ee,
        fK: Qe
      }
    }
    if (!re) return ee.vertices = null, ee.lit = !1, "tooBig";
    const {
      range: oe
    } = re, Ke = ae ? new Uint8Array(ae.buffer, ae.byteOffset, ae.byteLength) : new Uint8Array(Qe.vertices);
    return oe.page.write(oe, Ke), re.fK ? oe : (ee.vertices = oe, ee.lit = !1, "placed")
  }
  setLight(ee, Qe) {
    const {
      vertices: je
    } = ee;
    je && 0 !== Qe.length && je.page.live && (Qe.length < ee.vertexCount ? je.page.arena.warnOnce("shortLight", `a part's ${Qe.length} light values are fewer than its ${ee.vertexCount} vertices, so its light is left as it was`) : (je.page.writeLight(je, Qe), ee.lit = !0))
  }
  lightFullSky(ee, Qe) {
    this.fullSky.length < Qe && (this.fullSky = new Uint16Array(Math.max(Qe, 4096)).fill(Jr.i));
    for (const je of ee) {
      const ee = je.vertices;
      ee.page.live && (ee.page.writeLight(ee, this.fullSky), je.lit = !0)
    }
  }
  backed(ee) {
    const {
      vertices: Qe
    } = ee;
    return !!Qe && Qe.page.holds(Qe)
  }
  lost(ee) {
    const {
      vertices: Qe
    } = ee;
    return !!Qe && Qe.page.lost(Qe)
  }
  release(ee) {
    ee.vertices && ee.vertices.page.arena.free(ee.vertices), ee.vertices = null, ee.lit = !1
  }
  setDrawing(ee) {
    this.forgetBound()
  }
  draw(ee, Qe, je) {
    let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qe.faceCount;
    const ae = Qe.vertices,
      Re = ae.page,
      ne = je ? Re.twin : null;
    if (!Re.holds(ae) || je && !ne) return 0;
    const {
      verticesPerUnit: Ye
    } = Re.arena;
    let re = ae.start * Ye;
    this.boundPattern || (ee.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const oe = le + Me;
    if (Ye > 1) return Re.buffer === this.boundRecords && ne === this.boundRecordsLight || (ee.setBindGroup(1, this.recordsGroup(Re.buffer, ne)), this.boundRecords = Re.buffer, this.boundRecordsLight = ne), Hr(ee, re, le, oe, Qe.slot);
    Re.buffer !== this.boundVertices && (ee.setVertexBuffer(0, Re.buffer), this.boundVertices = Re.buffer), ne && ne !== this.boundLight && (ee.setVertexBuffer(1, ne), this.boundLight = ne);
    const Ke = Qe.faceCount;
    return oe <= Ke ? Hr(ee, re, le, oe, Qe.slot) : Hr(ee, re, le, Ke, Qe.slot) + Hr(ee, re, Math.max(le, Ke) - Ke, oe - Ke, Qe.slot)
  }
  get buffersAwaitingVerdict() {
    let ee = 0;
    for (const Qe of this.arenas()) ee += Qe.awaitingVerdict;
    return ee
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class br {
  constructor(ee, Qe, je, le) {
    this.device = ee, this.splitBefore = Qe, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = ee.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const Me = ee.createShaderModule({
      label: "scene-depth-copy",
      code: (ae = je._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${ae?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var ae;
    ee.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: Me,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: Me,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((ee => {
      this.pipeline = ee, this.building = !1
    }), (ee => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", ee)
    })), je._executeWithTransmission = () => this.execute(je, le)
  }
  get compiling() {
    return this.building
  }
  setWanted(ee) {
    this.wanted = ee
  }
  setPlanes(ee, Qe) {
    ee === this.near && Qe === this.far || (this.near = ee, this.far = Qe, this.unproject[0] = ee / (Qe - ee), this.unproject[1] = Qe * ee / (Qe - ee), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var ee, Qe;
    return null !== (ee = null === (Qe = this.copy) || void 0 === Qe ? void 0 : Qe.view) && void 0 !== ee ? ee : null
  }
  execute(ee, Qe) {
    var je;
    null === (je = this.retired) || void 0 === je || je.destroy(), this.retired = null;
    const le = SQ(Qe),
      Me = ee._transparentBindings,
      ae = this.wanted && this.pipeline ? this.splitIndex(Me) : -1,
      Re = ee._colorAttachment,
      ne = Re.resolveTarget;
    ae >= 0 && (Re.resolveTarget = void 0, Ar(ee, !0));
    let Ye = le.beginRenderPass(ee._renderPassDescriptor);
    Ye.setBindGroup(0, ee._sceneBG);
    let re = this.drawList(Ye, Qe, ee._opaqueBindings, 0, ee._opaqueBindings.length);
    if (re += this.drawList(Ye, Qe, ee._directBindings, 0, ee._directBindings.length), re += this.drawList(Ye, Qe, Me, 0, ae >= 0 ? ae : Me.length), Ye.end(), ae < 0) return re;
    Ar(ee);
    const oe = ee._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: Ke,
        stencilLoadOp: ie
      } = oe,
      Ae = Re.loadOp;
    Re.resolveTarget = ne;
    try {
      this.copyDepth(le, ee), Re.loadOp = "load", oe.depthLoadOp = "load", ie && (oe.stencilLoadOp = "load"), Ye = le.beginRenderPass(ee._renderPassDescriptor), Ye.setBindGroup(0, ee._sceneBG), re += this.drawList(Ye, Qe, Me, ae, Me.length), Ye.end()
    } finally {
      Re.loadOp = Ae, oe.depthLoadOp = Ke, oe.stencilLoadOp = ie
    }
    return re
  }
  splitIndex(ee) {
    for (let Qe = 0; Qe < ee.length; Qe++)
      if (ee[Qe].renderable === this.splitBefore) return Qe;
    return -1
  }
  drawList(ee, Qe, je, le, Me) {
    let ae = null,
      Re = 0;
    for (let ne = le; ne < Me; ne++) {
      const le = je[ne],
        Me = le.renderable.mesh;
      Me && !1 === Me.visible || (le.pipeline !== ae && (ee.setPipeline(le.pipeline), ae = le.pipeline), Re += le.draw(ee, Qe))
    }
    return Re
  }
  copyDepth(ee, Qe) {
    var je, le;
    const Me = (null !== (je = Qe._config.depth) && void 0 !== je ? je : Qe._config.rt)._depthTexture,
      ae = (null === (le = this.copy) || void 0 === le ? void 0 : le.source) === Me ? this.copy : this.remakeCopy(Me),
      Re = ee.beginRenderPass(ae.pass);
    Re.setPipeline(this.pipeline), Re.setBindGroup(0, ae.bindGroup), Re.draw(3), Re.end()
  }
  remakeCopy(ee) {
    var Qe, je;
    this.retired = null !== (Qe = null === (je = this.copy) || void 0 === je ? void 0 : je.texture) && void 0 !== Qe ? Qe : null;
    const le = this.device.createTexture({
        label: "scene-depth",
        size: [ee.width, ee.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Me = le.createView(),
      ae = this.device.createBindGroup({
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
      Re = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: Me,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: ee,
      texture: le,
      view: Me,
      bindGroup: ae,
      pass: Re
    }, this.copy
  }
}
const dr = "rgba8unorm";

function kr(ee) {
  return ee ? 15 : 1
}
class Or {
  constructor(ee, Qe, je, le) {
    this.device = ee, this.terrain = le, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = Qe._targetSignature._sampleCount > 1, this.cameraBuffer = ee.createBuffer({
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
    const Me = ee.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = ee.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: Me,
      entries: []
    });
    const ae = ee.createShaderModule({
      label: "sun-shadow-mask",
      code: (Re = this.edge, `${(0,qQ.J)()}${Hl({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${Re?gl:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${kr(Re)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${Re?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var Re;
    ee.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: ee.createPipelineLayout({
        bindGroupLayouts: [this.layout, Me, Me, zn(ee, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: ae,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: ae,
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
    const ne = Qe._executeWithTransmission;
    Qe._executeWithTransmission = ee => this.execute(Qe, je, (() => ne ? ne(ee) : function(ee, Qe) {
      const je = SQ(Qe).beginRenderPass(ee._renderPassDescriptor);
      je.setBindGroup(0, ee._sceneBG);
      let le = Xr(je, Qe, ee._opaqueBindings);
      return le += Xr(je, Qe, ee._directBindings), le += Xr(je, Qe, ee._transparentBindings), je.end(), le
    }(Qe, je)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var ee, Qe;
    return null !== (ee = null === (Qe = this.targets) || void 0 === Qe ? void 0 : Qe.maskView) && void 0 !== ee ? ee : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(ee) {
    ! function(ee, Qe) {
      const je = ee.worldMatrix,
        le = ee.projectionMatrix,
        Me = 1 / le[0],
        ae = 1 / le[5],
        Re = ee.far * ee.near / (ee.far - ee.near);
      Qe[0] = ee.eye[0], Qe[1] = ee.eye[1], Qe[2] = ee.eye[2], Qe[3] = 2 ** -23 / Re, Qe[4] = je[0] * Me, Qe[5] = je[1] * Me, Qe[6] = je[2] * Me, Qe[7] = Re, Qe[8] = je[4] * ae, Qe[9] = je[5] * ae, Qe[10] = je[6] * ae, Qe[11] = ee.near / (ee.far - ee.near), Qe[12] = je[8], Qe[13] = je[9], Qe[14] = je[10], Qe[15] = 0
    }(ee, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(ee, Qe, je) {
    if (this.retire(), !this.terrain.readsMask) return je();
    const le = this.targetsFor(ee),
      Me = SQ(Qe),
      ae = ee._renderPassDescriptor.depthStencilAttachment;
    this.edge || (le.prepass.depthStencilAttachment.view = ae.view);
    const Re = this.terrain.drawPrepass(Me, le.prepass, ee._sceneBG);
    if (0 === Re) return je();
    if (this.trace(Me, le), this.edge) return Re + 1 + je();
    const {
      depthLoadOp: ne,
      stencilLoadOp: Ye
    } = ae;
    ae.depthLoadOp = "load", Ye && (ae.stencilLoadOp = "load");
    try {
      return Re + 1 + je()
    } finally {
      ae.depthLoadOp = ne, ae.stencilLoadOp = Ye
    }
  }
  trace(ee, Qe) {
    const je = this.terrain.sunShadowGroup(),
      le = ee.beginRenderPass(Qe.trace);
    this.pipeline && je && (le.setPipeline(this.pipeline), le.setBindGroup(0, Qe.bindGroup), le.setBindGroup(1, this.empty), le.setBindGroup(2, this.empty), le.setBindGroup(3, je), le.draw(3)), le.end()
  }
  retire() {
    const ee = this.retired;
    var Qe;
    ee && (ee.mask.destroy(), ee.normals.destroy(), null === (Qe = ee.depth) || void 0 === Qe || Qe.destroy(), this.retired = null)
  }
  targetsFor(ee) {
    var Qe, je;
    const le = (null !== (Qe = ee._config.depth) && void 0 !== Qe ? Qe : ee._config.rt)._depthTexture;
    return (null === (je = this.targets) || void 0 === je ? void 0 : je.source) === le ? this.targets : this.remake(ee, le)
  }
  remake(ee, Qe) {
    var je;
    this.retired = this.targets;
    const le = [Qe.width, Qe.height],
      Me = this.device.createTexture({
        label: "sun-shadow-mask",
        size: le,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      ae = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: le,
        format: dr,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Re = null !== (je = ee._targetSignature._depthStencilFormat) && void 0 !== je ? je : Qe.format,
      ne = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: le,
        format: Re,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      Ye = ee._renderPassDescriptor.depthStencilAttachment,
      re = Re.includes("stencil"),
      oe = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: ae.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: ne ? ne.createView() : Ye.view,
          depthClearValue: Ye.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...re ? {
            stencilClearValue: Ye.stencilClearValue,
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
          resource: (null !== ne && void 0 !== ne ? ne : Qe).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: ae.createView()
        }]
      }),
      ie = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: Me.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [kr(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: Qe,
      mask: Me,
      maskView: Me.createView(),
      normals: ae,
      depth: ne,
      bindGroup: Ke,
      prepass: oe,
      trace: ie
    }, this.targets
  }
}

function Xr(ee, Qe, je) {
  let le = null,
    Me = 0;
  for (const ae of je) {
    const je = ae.renderable.mesh;
    je && !1 === je.visible || (ae.pipeline !== le && (ee.setPipeline(ae.pipeline), le = ae.pipeline), Me += ae.draw(ee, Qe))
  }
  return Me
}
const xr = 6e4,
  Er = {
    status: "ok"
  },
  Vr = {
    status: "skipped"
  };
async function ur(ee, Qe) {
  const {
    isCancelled: je
  } = ee;
  if (je()) return {
    status: "sj"
  };
  const {
    target: le
  } = Qe;
  if (!le) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const Me = [],
    ae = Promise.all(Array.from(new Set(ee.materials), (async je => {
      Me.push(await async function(ee, Qe, je, le) {
        const Me = {
          lighting: ee.lighting,
          dirLightCount: Math.min(ee.dirLightCount, 4),
          Uw: ee.runtime
        };
        try {
          const ae = Qe.material(le);
          return ae && fM(Qe.programKey(ae, !1, Me)) ? (await ae.ready, ee.isCancelled() ? Er : ae.bindGroupLayout ? await async function(ee, Qe, je, le) {
            const {
              device: Me
            } = ee;
            let ae, Re;
            Me.pushErrorScope("validation");
            try {
              ae = ee.pipelineBuild(Qe, je, le)
            } finally {
              Re = Me.popErrorScope().catch((() => null))
            }
            const [ne, Ye] = await Promise.all([Re, ae.built.then((() => null), (ee => null !== ee && void 0 !== ee ? ee : new Error("pipeline failed")))]);
            if (!ne && !Ye) return Er;
            const re = await Zr(ae.module),
              oe = re.length > 0 ? re.map((ee => `${ae.name} ${ee.lineNum}:${ee.linePos}: ${ee.message}`)).join("\n") : `${ae.name}: ${Dr(null!==Ye&&void 0!==Ye?Ye:ne)}`;
            return {
              status: "failed",
              material: Qe.model.name,
              message: oe
            }
          }(Qe, ae, Qe.programKey(ae, "none" !== ae.texture, Me), je): (console.warn(`Shader pack: skipped the compile check for "${le.name}", whose textures failed to load`), Vr)) : Er
        } catch (ae) {
          return {
            status: "failed",
            material: le.name,
            message: Dr(ae)
          }
        }
      }(ee, Qe, le, je))
    }))),
    Re = function(ee, Qe) {
      let je, le, Me = !1;
      const ae = new Promise((ae => {
        var Re;
        je = setTimeout((() => {
          ae("timeout")
        }), null !== (Re = Qe.timeoutMs) && void 0 !== Re ? Re : xr), le = setInterval((() => {
          Qe.isCancelled() && ae("sj")
        }), 50), ee.lost.then((() => {
          Me = !0, ae("lost")
        }))
      }));
      return {
        signal: ae,
        lost: () => Me,
        dispose: () => {
          clearTimeout(je), clearInterval(le)
        }
      }
    }(Qe.device, ee);
  let ne;
  try {
    ne = await Promise.race([ae.then((() => "done")), Re.signal])
  } finally {
    Re.dispose()
  }
  if ("sj" === ne || je()) return {
    status: "sj"
  };
  const Ye = Me.find((ee => "failed" === ee.status));
  return Ye && "lost" !== ne && !Re.lost() && await new Promise((ee => {
    setTimeout(ee, 0)
  })), "lost" === ne || Re.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : Ye ? {
    status: "failed",
    failure: {
      material: Ye.material,
      message: Ye.message
    }
  } : "timeout" === ne ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(re=ee.timeoutMs)&&void 0!==re?re:xr)/1e3} s`), {
    status: "skipped"
  }) : Me.some((ee => "skipped" === ee.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var re
}
async function Zr(ee) {
  if (!ee) return [];
  try {
    return (await ee.getCompilationInfo()).messages.filter((ee => "error" === ee.type))
  } catch {
    return []
  }
}

function Dr(ee) {
  var Qe;
  return null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.message) && void 0 !== Qe ? Qe : String(ee)
}

function eo(ee, Qe, je, le, Me) {
  fM(Qe) ? Zr(le).then((Qe => {
    const [le] = Qe;
    oQ(ee, "terrain", je, Me, le ? `${le.lineNum}:${le.linePos} error: ${le.message}` : null)
  })) : oQ(ee, "terrain", je, Me)
}
var Qo = je(41299),
  jo = je(41305),
  Mo = je(41322),
  ao = je(5080);

function Ro(ee, Qe, je, le, Me) {
  const ae = Math.hypot(je[0], je[1], je[2]);
  if (!(ae > 0)) return;
  const Re = [je[0] / ae, je[1] / ae, je[2] / ae],
    ne = [Math.floor(Qe[0]), Math.floor(Qe[1]), Math.floor(Qe[2])],
    Ye = [0, 0, 0],
    re = [1 / 0, 1 / 0, 1 / 0],
    oe = [1 / 0, 1 / 0, 1 / 0];
  for (let Ae = 0; Ae < 3; Ae++) Re[Ae] > 0 ? (Ye[Ae] = 1, re[Ae] = (ne[Ae] + 1 - Qe[Ae]) / Re[Ae], oe[Ae] = 1 / Re[Ae]) : Re[Ae] < 0 && (Ye[Ae] = -1, re[Ae] = (ne[Ae] - Qe[Ae]) / Re[Ae], oe[Ae] = -1 / Re[Ae]);
  const {
    tK: Ke
  } = ee;
  let ie = ee.wee(ne[0], ne[1], ne[2]);
  for (;;) {
    const Qe = re[0] < re[1] ? re[0] < re[2] ? 0 : 2 : re[1] < re[2] ? 1 : 2;
    if (re[Qe] > le) return;
    const je = Ye[Qe] > 0 ? ne[Qe] + 1 : ne[Qe];
    ne[Qe] += Ye[Qe], re[Qe] += oe[Qe];
    const ae = ee.wee(ne[0], ne[1], ne[2]),
      Re = ae !== ie && !(ee.opaque[ie] && ee.opaque[ae]);
    if (Re) {
      const le = [ne[0], ne[1], ne[2]];
      le[Qe] = je;
      const ae = Math.floor(le[0] / Ke),
        Re = Math.floor(le[1] / Ke),
        Ye = Math.floor(le[2] / Ke);
      !ee.isDrawn(ae, Re, Ye) && ee.hasParts(ae, Re, Ye) && Me.add(`${ae},${Re},${Ye}`)
    }
    if (Re && ee.occluders[ae]) return;
    ie = ae
  }
}

function no(ee, Qe) {
  return ee.group - Qe.group || ee.nearest - Qe.nearest
}
class Yo {
  constructor(ee, Qe) {
    this.device = ee, this.kS = Qe, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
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
    const Qe = null !== (ee = this.free.pop()) && void 0 !== ee ? ee : this.next++;
    if (8 * Qe >= this.data.length) {
      const ee = new Float32Array(2 * this.data.length);
      ee.set(this.data), this.data = ee, this.words = new Uint32Array(ee.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.kS()
    }
    return Qe
  }
  release(ee) {
    this.free.push(ee)
  }
  set(ee, Qe, je, le, Me) {
    const ae = 8 * ee + FM;
    this.data[ae] = Qe, this.data[ae + 1] = je, this.data[ae + 2] = le, this.setVisibility(ee, Me)
  }
  setVisibility(ee, Qe) {
    this.data[8 * ee + gM] = Qe, this.markDirty(ee, ee)
  }
  setFaces(ee, Qe, je) {
    const le = 8 * ee;
    this.words[le + tM] = Qe, this.words[le + BM] = je, this.markDirty(ee, ee)
  }
  markDirty(ee, Qe) {
    this.dirtyMin = Math.min(this.dirtyMin, ee), this.dirtyMax = Math.max(this.dirtyMax, Qe)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const ro = GM,
  oo = !0;
const Ko = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: ro.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  io = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class Ao {
  constructor(ee) {
    this.device = ee, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(PM), this.dirLightUniforms = this.frameUniforms.subarray(NM.dirLights, NM.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, TQ.c)(), this.faceGroups = !0, this.visibilityGraph = oo, this.visCull = oo, this.visCheck = !1, this.visCullMinDistance = Mo.e, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new Po, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.Uw = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new sr(ee, ((ee, Qe) => this.recordsGroup(ee, Qe))), this.slots = new Yo(ee, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = hQ(ee), this.frameLayout = ee.createBindGroupLayout({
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
      bind: (ee, Qe) => this.createBinding(this.opaqueRenderable, Qe, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (ee, Qe) => this.createBinding(this.transparentRenderable, Qe, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(ee, Qe) {
    this.sceneDepth = new br(this.device, this.transparentRenderable, ee, Qe)
  }
  createFrameBindGroup() {
    let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
          buffer: null !== Qe && void 0 !== Qe ? Qe : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(ee, Qe) {
    const je = null !== Qe && void 0 !== Qe ? Qe : ee;
    let le = this.recordsGroups.get(je);
    return le || (le = this.createFrameBindGroup(ee, Qe), this.recordsGroups.set(je, le)), le
  }
  setChunkMesh(ee, Qe, je) {
    var le;
    let Me = this.chunks.get(ee);
    Me ? (this.dropPending(Me), this.remeshOwed.delete(Me)) : (Me = {
      mesh: ee,
      slot: this.slots.allocate(),
      origin: [je[0], je[1], je[2]],
      material: null,
      vertices: null,
      lit: !1,
      faceCount: 0,
      vertexCount: 0,
      packed: !1,
      lostRemeshes: 0,
      pendingLosses: 0,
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
    }, this.chunks.set(ee, Me), this.writeSlot(Me));
    const ae = (0, Tr.f)(Qe),
      Re = {
        material: ee.material ? this.materialFor(ee.material) : null,
        packed: !!Qe.packedVertices,
        vertexCount: ae,
        faceCount: ae / 4,
        faceGroups: null !== (le = Qe.faceGroups) && void 0 !== le ? le : null
      };
    if (0 === Re.faceCount) return this.geometry.release(Me), void this.setShape(Me, Re);
    const ne = this.geometry.replace(Me, Qe, Re.faceCount, ae, this.lighting);
    if ("tooBig" === ne) return this.setShape(Me, Re), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${Me.vertexCount} vertices is more than a buffer may hold, and is left out.`);
    "placed" === ne ? (Me.pendingLosses = 0, this.setShape(Me, Re), this.setFaces(Me)) : this.pending.set(Me, {
      ...Re,
      slot: Me.slot,
      vertices: ne,
      lit: !1
    }), Qe.Ww && this.setChunkMeshLight(ee, Qe.Ww)
  }
  setChunkMeshLight(ee, Qe) {
    const je = this.chunks.get(ee);
    var le;
    je && this.geometry.setLight(null !== (le = this.pending.get(je)) && void 0 !== le ? le : je, Qe)
  }
  setShape(ee, Qe) {
    ee.material = Qe.material, ee.packed = Qe.packed, ee.vertexCount = Qe.vertexCount, ee.faceCount = Qe.faceCount;
    const {
      faceGroups: je
    } = Qe;
    if (ee.faceGroups = je, je) {
      const Qe = Qo.o;
      ee.planePX = je[Qe], ee.planeNX = je[Qe + 1], ee.planePY = je[Qe + 2], ee.planeNY = je[Qe + 3], ee.planePZ = je[Qe + 4], ee.planeNZ = je[Qe + 5]
    }
    this.drawWhole(ee)
  }
  setFaces(ee) {
    ee.packed && this.slots.setFaces(ee.slot, ee.vertices.start + ee.faceCount, ee.faceCount)
  }
  dropPending(ee) {
    const Qe = this.pending.get(ee);
    Qe && (this.geometry.release(Qe), this.pending.delete(ee))
  }
  settlePending(ee, Qe) {
    const je = Qe.vertices,
      {
        page: le
      } = je;
    le.lost(je) ? (this.dropPending(ee), this.remeshOwed.add(ee)) : le.draws(je, this.lighting) ? (ee.pendingLosses = 0, this.geometry.release(ee), this.pending.delete(ee), this.setShape(ee, Qe), ee.vertices = je, ee.lit = Qe.lit, this.setFaces(ee)) : this.lighting && !Qe.lit && this.geometry.lightFullSky([Qe], Qe.vertexCount)
  }
  drawStats() {
    let ee = this.transparent.length;
    for (const Qe of this.opaqueBatches) ee += Qe.meshes.length;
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
    const Qe = this.chunks.get(ee);
    Qe && (this.dropPending(Qe), this.remeshOwed.delete(Qe), this.geometry.release(Qe), this.slots.release(Qe.slot), this.chunks.delete(ee))
  }
  remeshLost(ee, Qe) {
    this.geometry.release(Qe), this.remesh(ee, Qe, Qe.lostRemeshes++)
  }
  remesh(ee, Qe, je) {
    Qe.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** je);
    const le = ee.dK,
      [Me, ae, Re] = le.hRe(Qe.origin[0], Qe.origin[1], Qe.origin[2]),
      ne = le.bf.df(Me, ae, Re);
    ne && (ne.Hf = !0, ne.Xf = !0, le.sf(ne, !1))
  }
  chooseFaceRanges(ee, Qe, je) {
    const le = this.faceRanges;
    ee.faceMask = je, ee.rangeCount = (0, jo.m)(Qe, je, le), ee.first0 = le[0], ee.count0 = le[1], ee.first1 = le[2], ee.count1 = le[3]
  }
  drawWhole(ee) {
    ee.faceMask = -1, ee.faceEpoch = -1, ee.rangeCount = 1, ee.first0 = 0, ee.count0 = ee.faceCount
  }
  writeSlot(ee) {
    const [Qe, je, le] = this.originOffset;
    this.slots.set(ee.slot, ee.origin[0] - Qe, ee.origin[1] - je, ee.origin[2] - le, ee.visibility)
  }
  materialFor(ee) {
    const Qe = this.materials.get(ee);
    if (Qe) return Qe;
    const je = qr(ee);
    if (!je) return this.warnOnce(`material:${ee.name}`, `Lite terrain cannot draw material "${ee.name}"; its chunks are skipped.`), null;
    const {
      model: le,
      atlas: Me,
      texture: ae,
      animated: Re,
      uniformData: ne
    } = je, Ye = {
      id: this.materials.size,
      model: le,
      texture: ae,
      animated: Re,
      uniformData: ne,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${ee.name}`,
        size: ne.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: je.liquid,
      customRenderMat: je.customRenderMat,
      atlasCount: 0,
      eje: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(ee, Ye), this.device.queue.writeBuffer(Ye.uniformBuffer, 0, ne), Ye.ready = this.createMaterialBindGroup(Ye, Me).catch((Qe => {
      console.error(`Lite terrain failed to load the textures of material "${ee.name}"`, Qe)
    })), Ye
  }
  materialLayout(ee) {
    const Qe = function(ee) {
        const Qe = ["uniforms"];
        if ("atlas" === ee.texture) {
          ee.animated && Qe.push("animData"), Qe.push("sampler");
          for (let je = 0; je < ee.atlasCount; je++) Qe.push("textureArray")
        } else "single" === ee.texture && Qe.push("sampler", "texture");
        return Qe
      }(ee),
      je = Qe.join(",");
    let le = this.materialLayouts.get(je);
    if (!le) {
      const ee = GPUShaderStage.FRAGMENT;
      le = this.device.createBindGroupLayout({
        label: `terrain-material-${je}`,
        entries: Qe.map(((Qe, je) => {
          switch (Qe) {
            case "uniforms":
              return {
                binding: je, visibility: GPUShaderStage.VERTEX | ee, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: je, visibility: GPUShaderStage.VERTEX | ee, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: je, visibility: ee, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: je, visibility: ee, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: je, visibility: ee, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(je, le)
    }
    return le
  }
  async createMaterialBindGroup(ee, Qe) {
    const je = [{
      buffer: ee.uniformBuffer
    }];
    if (Qe) {
      const le = await QQ(this.device, Qe.sources);
      ee.atlasCount = le.length, ee.eje = le[0].layerWidth, ee.atlasLayers = le[0].layers, Qe.animDataPerTex && je.push({
        buffer: xe(this.device, Float32Array.from(Qe.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), je.push(this.sampler);
      for (const ee of le) je.push(ee.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === ee.texture) {
      const {
        url: Qe
      } = ee.model.diffuseTexture.source, {
        pixels: le,
        width: Me,
        height: ae
      } = await eQ(Qe);
      je.push(this.sampler), je.push(Ve(this.device, le, Me, ae, 1, `terrain-${Qe}`).createView({
        dimension: "2d"
      }))
    }
    const le = this.materialLayout(this.programKey(ee, !1));
    ee.bindGroupLayout = le, ee.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${ee.model.name}`,
      layout: le,
      entries: je.map(((ee, Qe) => ({
        binding: Qe,
        resource: ee
      })))
    })
  }
  programKey(ee, Qe) {
    let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const le = je ? je.lighting : this.lighting,
      Me = je ? je.Uw : this.Uw,
      ae = {
        texture: ee.texture,
        atlasCount: ee.atlasCount,
        eje: ee.eje,
        atlasLayers: ee.atlasLayers,
        animated: ee.animated,
        alphaTest: ee.model.transparencyMode === Fe.o.alphaTest,
        lighting: le,
        dirLightCount: je ? je.dirLightCount : this.dirLightCount,
        packed: Qe
      };
    if (!Me) return ae;
    const Re = this.shaderPackFields(ee, Me),
      ne = "atlas" === ee.texture && ee.model.transparencyMode === Fe.o.opaque && rM(Re.packVariant);
    return {
      ...ae,
      ...Re,
      alphaTest: ae.alphaTest || ne
    }
  }
  shaderPackFields(ee, Qe) {
    const je = this.packVariant(ee, Qe);
    return void 0 === je ? nM : {
      packVariant: je,
      liquid: ee.liquid
    }
  }
  packVariant(ee, Qe) {
    return ee.customRenderMat ? void 0 : function(ee, Qe) {
      const je = ee ? ee.defineFor(Qe ? "liquid" : "terrain") : 0;
      return 0 === je ? void 0 : je
    }(Qe, ee.liquid)
  }
  isBlended(ee) {
    return ee.model.transparencyMode === Fe.o.alphaBlend
  }
  shaderModule(ee, Qe) {
    let je = this.modules.get(ee);
    return je || (je = this.device.createShaderModule({
      label: Qe,
      code: ee
    }), this.modules.set(ee, je)), je
  }
  pipelineFor(ee, Qe, je) {
    let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!ee.bindGroupLayout) return null;
    if (!le) return this.pipelineOf(ee, Qe, je);
    const Me = this.pipelineIdNow(ee, Qe, !0, je),
      ae = this.pipelines.get(Me);
    if (ae) return ae;
    const Re = this.pipelineOf(ee, Qe, je);
    return Re && void 0 === ae && this.startPipeline(Me, ee, {
      ...this.programKey(ee, Qe),
      resting: le
    }, je), Re
  }
  pipelineOf(ee, Qe, je) {
    const le = this.pipelineIdNow(ee, Qe, !1, je),
      Me = this.pipelines.get(le);
    return void 0 !== Me ? Me : (this.startPipeline(le, ee, this.programKey(ee, Qe), je), null)
  }
  pipelineIdNow(ee, Qe, je, le) {
    const {
      lighting: Me,
      dirLightCount: ae
    } = this, {
      transparencyMode: Re,
      backFaceCulling: ne
    } = ee.model, Ye = this.packVariant(ee, this.Uw), re = (Qe ? 2 : 0) + (je ? 1 : 0), oe = ee.pipelineIds[re];
    if (null !== oe && oe.lighting === Me && oe.dirLightCount === ae && oe.packVariant === Ye && oe.transparencyMode === Re && oe.cull === ne && oe.atlasCount === ee.atlasCount && oe.eje === ee.eje && oe.atlasLayers === ee.atlasLayers && oe.colorFormat === le._colorFormat && oe.depthStencilFormat === le._depthStencilFormat && oe.sampleCount === le._sampleCount) return oe.id;
    const Ke = this.programKey(ee, Qe),
      ie = this.pipelineId(ee, je ? {
        ...Ke,
        resting: je
      } : Ke, le);
    return ee.pipelineIds[re] = {
      id: ie,
      lighting: Me,
      dirLightCount: ae,
      packVariant: Ye,
      transparencyMode: Re,
      cull: ne,
      atlasCount: ee.atlasCount,
      eje: ee.eje,
      atlasLayers: ee.atlasLayers,
      colorFormat: le._colorFormat,
      depthStencilFormat: le._depthStencilFormat,
      sampleCount: le._sampleCount
    }, ie
  }
  pipelineId(ee, Qe, je) {
    return wo(Qe, this.isBlended(ee), ee.model.backFaceCulling, je)
  }
  pipelineBuild(ee, Qe, je) {
    var le;
    const Me = this.pipelineId(ee, Qe, je);
    return null !== (le = this.builds.get(Me)) && void 0 !== le ? le : this.startPipeline(Me, ee, Qe, je)
  }
  startPipeline(ee, Qe, je, le) {
    var Me;
    this.pipelines.set(ee, null);
    const ae = JM(je),
      Re = this.isBlended(Qe),
      ne = this.shadowMask && le._depthStencilFormat ? function(ee, Qe, je, le) {
        if (void 0 === ee.packVariant || ee.liquid || Qe) return "none";
        const Me = (0, JQ.g)(ee.packVariant);
        return null === Me || void 0 === Me || !Me.sunShadow || !yl(Me, je) || Me.discards || ee.alphaTest && rM(ee.packVariant) ? "none" : le ? "edge" : "plain"
      }(je, Re, !!this.sunShadow, le._sampleCount > 1) : "none";
    let Ye;
    try {
      Ye = WM(je, !!this.sunShadow, ne)
    } catch (Ne) {
      if (!fM(je)) throw Ne;
      return this.failedPackBuild(ee, je, ae, Ne)
    }
    const re = this.shaderModule(Ye, ae),
      oe = [];
    je.packed || (oe.push(function(ee, Qe) {
      const je = [{
        shaderLocation: ro.position,
        offset: gj.h.Qa,
        format: "float32x3"
      }, {
        shaderLocation: ro.normal,
        offset: gj.h.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: ro.color,
        offset: gj.h.colorOffset,
        format: "unorm8x4"
      }];
      return ee && je.push({
        shaderLocation: ro.uv,
        offset: gj.h.uvOffset,
        format: "float32x2"
      }), Qe && je.push({
        shaderLocation: ro.blockFlagWords,
        offset: gj.h.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: gj.h.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: je
      }
    }("none" !== je.texture, fM(je))), je.lighting && oe.push(Ko));
    const Ke = Qe.model.backFaceCulling,
      ie = {
        label: ae,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, Qe.bindGroupLayout, ...Wn(this.device, je, !!this.sunShadow, "none" !== ne)]
        }),
        vertex: {
          module: re,
          entryPoint: "mainVertex",
          buffers: oe
        },
        fragment: mQ({
          module: re,
          entryPoint: "mainFragment"
        }, le, Re ? io : null),
        depthStencil: le._depthStencilFormat ? {
          format: le._depthStencilFormat,
          depthCompare: null !== (Me = le._depthCompare) && void 0 !== Me ? Me : GQ,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: le._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: Ke ? "back" : "none"
        }
      },
      Ae = je.resting ? 0 : 1;
    this.compiling += Ae;
    const we = "none" === ne ? this.device.createRenderPipelineAsync(ie) : this.startMaskPipelines(re, ie, "edge" === ne);
    we.then((Qe => {
      this.compiling -= Ae, this.pipelines.set(ee, Qe)
    }), (ee => {
      this.compiling -= Ae, console.error(`Lite terrain pipeline ${ae} failed`, ee), eo(this.device, je, ae, re, ee)
    }));
    const fe = {
      name: ae,
      module: re,
      built: we
    };
    return this.builds.set(ee, fe), fe
  }
  startMaskPipelines(ee, Qe, je) {
    const le = Qe.depthStencil,
      Me = this.device.createRenderPipelineAsync(je ? Qe : {
        ...Qe,
        depthStencil: {
          ...le,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      ae = this.device.createRenderPipelineAsync({
        ...Qe,
        label: `${Qe.label}-prepass`,
        fragment: {
          module: ee,
          entryPoint: "prepassFragment",
          targets: [{
            format: dr
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([Me, ae]).then((ee => {
      let [Qe, je] = ee;
      return this.prepassOf.set(Qe, je), this.maskPipelines++, Qe
    }))
  }
  failedPackBuild(ee, Qe, je, le) {
    console.error(`Lite terrain pipeline ${je} failed`, le), eo(this.device, Qe, je, null, le);
    const Me = Promise.reject(le);
    Me.catch((() => {}));
    const ae = {
      name: je,
      module: null,
      built: Me
    };
    return this.builds.set(ee, ae), ae
  }
  checkShaderPack(ee) {
    return ur(ee, {
      device: this.device,
      target: this.target,
      material: ee => this.materialFor(ee),
      programKey: (ee, Qe, je) => this.programKey(ee, Qe, je),
      pipelineBuild: (ee, Qe, je) => this.pipelineBuild(ee, Qe, je)
    })
  }
  createBinding(ee, Qe, je) {
    return this.target = Qe, {
      renderable: ee,
      pipeline: BQ(this.device, Qe),
      draw: ee => {
        this.geometry.setDrawing(!0);
        try {
          return je ? this.drawTransparent(ee, Qe) : this.drawOpaque(ee, Qe)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(ee, Qe) {
    var je, le, Me, ae;
    const {
      xi: Re
    } = ee;
    this.lighting = ee.RN;
    const ne = (0, Nr.C)(Qe);
    this.dirLightCount = Math.min(ne, 4), this.Uw = null !== (je = Re.Uw) && void 0 !== je ? je : null, ne > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(ee, Qe), this.animateMaterials(Qe.animTick);
    const Ye = Re.oA,
      re = Ye[0] !== this.originOffset[0] || Ye[1] !== this.originOffset[1] || Ye[2] !== this.originOffset[2];
    re && (this.originOffset[0] = Ye[0], this.originOffset[1] = Ye[1], this.originOffset[2] = Ye[2]);
    const oe = Qe.eye;
    this.eye[0] = oe[0], this.eye[1] = oe[1], this.eye[2] = oe[2], this.writeShaderPackInputs();
    const Ke = Qe.projectionMatrix,
      ie = 0 === Ke[15];
    let Ae = 0;
    (re || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: we
    } = this;
    zQ(this.transparentRenderable._worldCenter, Qe, gQ), this.resetBatches(ie), this.transparent.length = 0, this.unlit.length = 0;
    const fe = Re.dK.BK,
      Ne = fe / 2 * Math.sqrt(3);
    let Pe = 0;
    const me = !!this.Uw && YM(this.Uw.defineFor("liquid"));
    let pe = !1;
    const ce = null !== (le = null === (Me = Re.jT) || void 0 === Me ? void 0 : Me.visibility) && void 0 !== le ? le : null,
      ve = this.visCull && ie && 0 === this.compiling && null !== ce && Re.dK.Ire[0] >= this.visCullMinDistance ? this.target : null,
      Se = this.visPassable,
      he = this.visCandidates,
      Ge = this.visCandidateBatches;
    Se.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let Fe = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let ge = 0;
    const te = (ee, je) => {
      if (!je) return this.transparent.push(ee), void(ge += 2 * ee.faceCount);
      if (null !== ee.faceGroups && je.faceCull) {
        if (0 === Ae && (Ae = (0, jo.b)(Ke, Qe.renderWidth, Qe.renderHeight), Ae !== this.faceFocalPx && (this.faceFocalPx = Ae, we = ++this.faceEpoch)), ee.faceEpoch !== we) {
          ee.faceEpoch = we;
          const Qe = Math.sqrt(ee.distance) + Ne,
            je = (0, jo.j)(ee.planePX, ee.planeNX, ee.planePY, ee.planeNY, ee.planePZ, ee.planeNZ, this.eye[0] - (ee.origin[0] - this.originOffset[0]), this.eye[1] - (ee.origin[1] - this.originOffset[1]), this.eye[2] - (ee.origin[2] - this.originOffset[2]), (0, jo.f)(Qe, Ae));
          je !== ee.faceMask && this.chooseFaceRanges(ee, ee.faceGroups, je)
        }
        if (0 === ee.rangeCount) return
      } else - 1 !== ee.faceMask && this.drawWhole(ee);
      je.meshes.push(ee), ge += 2 * ((ee.rangeCount > 0 ? ee.count0 : 0) + (ee.rangeCount > 1 ? ee.count1 : 0))
    };
    for (const [ze, Le] of this.pending) this.settlePending(ze, Le);
    for (const ze of this.remeshOwed) performance.now() >= ze.lostRetryAt && (this.remeshOwed.delete(ze), this.remesh(Re, ze, ze.pendingLosses++));
    for (const ze of this.chunks.values()) {
      re && this.writeSlot(ze);
      const ee = ze.mesh.visibility;
      ee !== ze.visibility && (ze.visibility = ee, this.slots.setVisibility(ze.slot, ee));
      const {
        material: je
      } = ze;
      this.geometry.lost(ze) && performance.now() >= ze.lostRetryAt && this.remeshLost(Re, ze);
      const le = !(null === je || void 0 === je || !je.bindGroup) && this.geometry.backed(ze),
        Me = le && this.lighting && !ze.vertices.page.twin;
      if (ve && (Number.isNaN(ze.key) && (ze.ci = Math.floor(ze.origin[0] / fe), ze.cj = Math.floor(ze.origin[1] / fe), ze.ck = Math.floor(ze.origin[2] / fe), ze.key = (0, ao.k)(ze.ci, ze.cj, ze.ck)), (!le || ee < 1 || Me || !this.batchDraws(je, ze.packed, ve)) && this.visSeeThrough(ze, ve) && Se.add(ze.key)), !le) continue;
      Me || (ze.lostRemeshes = 0);
      const ae = ze.origin[0] - this.originOffset[0],
        ne = ze.origin[1] - this.originOffset[1],
        Ye = ze.origin[2] - this.originOffset[2];
      if (!(0, mr.b)(Qe.frustum, ae, ne, Ye, fe)) continue;
      const oe = ae + fe / 2 - this.eye[0],
        Ke = ne + fe / 2 - this.eye[1],
        Ae = Ye + fe / 2 - this.eye[2];
      if (ze.distance = oe * oe + Ke * Ke + Ae * Ae, this.lighting && !ze.lit && (Pe = Math.max(Pe, ze.vertexCount), this.unlit.push(ze)), Me) continue;
      const we = this.isBlended(je) ? null : this.batchFor(je, ze.packed, ze.vertices.page, 1 === ee, ie);
      ve ? (he[Fe] = ze, Ge[Fe++] = we) : te(ze, we)
    }
    const Be = ve ? this.sweepVisibility(ee, Qe, ce) : null;
    null === (ae = (0, eY.p)(Re)) || void 0 === ae || ae.update(Qe.frustum, this.originOffset, fe, Be);
    for (let ze = 0; ze < Fe; ze++) {
      const ee = he[ze];
      !Be || Be.isDrawn(ee.ci, ee.cj, ee.ck) ? te(ee, Ge[ze]) : (this.visCulledParts++, this.visCulledTriangles += 2 * ee.faceCount)
    }
    for (const ze of this.transparent) pe ||= me && ze.material.liquid && !ze.material.customRenderMat;
    this.submittedTriangles = ge, Be && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(ee, Qe, Be)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(pe) : pe && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && Pe > 0 && this.geometry.lightFullSky(this.unlit, Pe);
    for (const ze of this.opaqueBatches) this.chunkSorter.sort(ze.meshes, 1) || ze.meshes.sort(fo);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(No)
  }
  sweepVisibility(ee, Qe, je) {
    const {
      dK: le
    } = ee.xi, Me = le.BK, ae = this.visPassable, Re = this.eye[0] + this.originOffset[0], ne = this.eye[1] + this.originOffset[1], Ye = this.eye[2] + this.originOffset[2];
    if (!je.eyeClear(Re, ne, Ye, Qe.near, Qe.projectionMatrix, le)) return null;
    const [re, oe] = le.Ire, Ke = je.update(Re, ne, Ye, Me, re, oe, ae);
    return this.visSweeps = je.sweeps, Ke ? je : null
  }
  visSeeThrough(ee, Qe) {
    const {
      material: je
    } = ee;
    return (!je || !this.isBlended(je)) && (ee.mesh.visibility < 1 || !(null !== je && void 0 !== je && je.bindGroup) || ee.faceCount > 0 && (!this.geometry.backed(ee) || this.lighting && !ee.vertices.page.twin) || !this.batchDraws(je, ee.packed, Qe))
  }
  batchDraws(ee, Qe, je) {
    var le;
    const Me = Qe ? 2 : 0;
    if (ee === this.visDrawsMaterial && function(ee, Qe) {
        return 0 !== (ee & 1 << Qe)
      }(this.visDrawsBits, Me)) return 0 !== (this.visDrawsBits & 2 << Me);
    let ae = null !== (le = this.visBatchDraws.get(ee)) && void 0 !== le ? le : 0;
    if (!(ae & 1 << Me)) {
      ae |= 1 << Me | (!!ee.bindGroupLayout && this.canDraw(ee, Qe) && !!this.pipelines.get(this.pipelineIdNow(ee, Qe, !1, je)) ? 2 << Me : 0), this.visBatchDraws.set(ee, ae)
    }
    return this.visDrawsMaterial = ee, this.visDrawsBits = ae, 0 !== (ae & 2 << Me)
  }
  runVisCheck(ee, Qe, je) {
    const {
      xi: le
    } = ee, {
      dK: Me
    } = le, ae = Me.BK, Re = new Set;
    for (const Ae of this.chunks.values()) Re.add(Ae.key);
    const ne = BR.Matrix.FromArray(Qe.viewProjectionMatrix).invert(),
      [Ye, re, oe] = this.originOffset,
      Ke = new BR.Qf,
      ie = function(ee, Qe, je, le) {
        const Me = new Set;
        for (let ae = 0; ae < 27; ae++)
          for (let Re = 0; Re < 48; Re++) {
            const ne = je((Re + .5) / 48 * 2 - 1, (ae + .5) / 27 * 2 - 1);
            Ro(ee, Qe, [ne[0] - Qe[0], ne[1] - Qe[1], ne[2] - Qe[2]], le, Me)
          }
        return Me
      }({
        wee: (ee, Qe, je) => Me.wee(ee, Qe, je),
        occluders: je.occluders,
        opaque: je.opaque,
        tK: ae,
        isDrawn: (ee, Qe, le) => je.isDrawn(ee, Qe, le),
        hasParts: (ee, Qe, je) => Re.has((0, ao.k)(ee, Qe, je))
      }, [this.eye[0] + Ye, this.eye[1] + re, this.eye[2] + oe], ((ee, Qe) => (BR.Qf.TransformCoordinatesFromFloatsToRef(ee, Qe, .5, ne, Ke), [Ke.x + Ye, Ke.y + re, Ke.z + oe])), (Me.Ire[0] + 1) * ae);
    this.visViolations = ie.size;
    for (const Ae of ie) this.warnOnce(`vis:${Ae}`, `Lite terrain cave culling skipped chunk ${Ae}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const ee = this.Uw;
    !ee || 0 === ee.defineFor("terrain") && 0 === ee.defineFor("liquid") || (this.shaderPackInputs ??= new Cn(this.device, ee.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(ee, this.eye, this.lighting))
  }
  bindShaderPackInputs(ee, Qe, je) {
    var le, Me, ae, Re;
    let ne = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const Ye = this.packVariant(Qe, je);
    if (void 0 === Ye) return;
    this.shaderPackInputs || (this.shaderPackInputs = new Cn(this.device, je.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(je, this.eye, this.lighting));
    const re = YM(Ye) ? null !== (le = null === (Me = this.sceneDepth) || void 0 === Me ? void 0 : Me.view) && void 0 !== le ? le : this.standIn() : null,
      oe = ne ? null !== (ae = null === (Re = this.shadowMask) || void 0 === Re ? void 0 : Re.view) && void 0 !== ae ? ae : this.standIn() : null;
    this.shaderPackInputs.bind(ee, re, Tn(Ye, !!this.sunShadow), oe, Un(Ye), qn(Ye), Jn(Ye))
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
    var ee, Qe;
    return null !== (ee = null === (Qe = this.shaderPackInputs) || void 0 === Qe ? void 0 : Qe.bindGroupFor(null, !0)) && void 0 !== ee ? ee : null
  }
  resetBatches(ee) {
    const Qe = this.opaqueBatches;
    let je = 0;
    for (const le of Qe) le.meshes.length > 0 && (le.meshes.length = 0, le.faceCull = this.batchFaceCull(le.material, ee), Qe[je++] = le);
    Qe.length = je
  }
  orderBatches() {
    const ee = this.opaqueBatches;
    for (let Qe = 0; Qe < ee.length; Qe++) {
      const je = ee[Qe];
      je.group = Qe;
      for (let le = 0; le < Qe; le++) {
        const Qe = ee[le];
        if (Qe.material === je.material && Qe.packed === je.packed) {
          je.group = Qe.group;
          break
        }
      }
      je.nearest = je.meshes.length > 0 ? je.meshes[0].distance : 1 / 0
    }
    ee.sort(no)
  }
  batchFor(ee, Qe, je, le, Me) {
    for (const Re of this.opaqueBatches)
      if (Re.material === ee && Re.packed === Qe && Re.page === je && Re.resting === le) return Re;
    const ae = {
      material: ee,
      packed: Qe,
      page: je,
      resting: le,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(ee, Me)
    };
    return this.opaqueBatches.push(ae), ae
  }
  batchFaceCull(ee, Qe) {
    return !(!Qe || !(0, Qo.u)(ee.model)) && (!this.Uw || ! function(ee) {
      var Qe;
      return !(null === (Qe = (0, JQ.g)(ee)) || void 0 === Qe || !Qe.movesVertices)
    }(this.packVariant(ee, this.Uw)))
  }
  writeFrameUniforms(ee, Qe) {
    const je = this.frameUniforms,
      le = NM;
    if ((0, Nr.F)(ee, je), je[le.fogInfos] = Qe.fogEnabled ? Qe.fogMode : 0, je[le.fogInfos + 1] = Qe.fogStart, je[le.fogInfos + 2] = Qe.fogEnd, je[le.fogInfos + 3] = Qe.fogDensity, je.set(Qe.fogColour, le.fogColour), je[le.outputHeight] = Qe.renderHeight, je.set(Qe.ambientColour, le.sceneAmbient), (0, Nr.u)(Qe, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const Qe = (0, Tr.j)(ee.Gf, ee.Ew, ee.Vw);
      for (let ee = 0; ee < 4; ee++) je[le.aoLevels + ee] = Qe[ee] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, je)
  }
  animateMaterials(ee) {
    const Qe = mM.anim;
    for (const je of this.materials.values()) je.animated && (je.uniformData[Qe] = ee, this.device.queue.writeBuffer(je.uniformBuffer, 4 * Qe, je.uniformData, Qe, 1))
  }
  canDraw(ee, Qe) {
    return !("atlas" === ee.texture && !Qe) || (this.warnOnce(`stride:${ee.id}`, `Lite terrain: material "${ee.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(ee, Qe) {
    let je = 0;
    ee.setBindGroup(1, this.frameBindGroup);
    for (const le of this.opaqueBatches) {
      if (!le.meshes.length || !this.canDraw(le.material, le.packed)) continue;
      const Me = this.pipelineFor(le.material, le.packed, Qe, le.resting);
      Me && (ee.setPipeline(Me), ee.setBindGroup(2, le.material.bindGroup), this.Uw && this.bindShaderPackInputs(ee, le.material, this.Uw, this.prepassOf.has(Me)), je += this.drawBatch(ee, le))
    }
    return je
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(ee, Qe, je) {
    const le = this.target,
      Me = this.Uw;
    if (!le || !Me || 0 === this.maskPipelines) return 0;
    let ae = 0,
      Re = null;
    this.geometry.setDrawing(!0);
    try {
      for (const ne of this.opaqueBatches) {
        if (!ne.meshes.length || !this.canDraw(ne.material, ne.packed)) continue;
        const Ye = this.pipelineFor(ne.material, ne.packed, le, ne.resting),
          re = Ye && this.prepassOf.get(Ye);
        re && (Re || (Re = ee.beginRenderPass(Qe), Re.setBindGroup(0, je), Re.setBindGroup(1, this.frameBindGroup)), Re.setPipeline(re), Re.setBindGroup(2, ne.material.bindGroup), this.bindShaderPackInputs(Re, ne.material, Me, !0), ae += this.drawBatch(Re, ne))
      }
    } finally {
      var ne;
      null === (ne = Re) || void 0 === ne || ne.end(), this.geometry.setDrawing(!1)
    }
    return ae
  }
  drawBatch(ee, Qe) {
    let je = 0;
    for (const le of Qe.meshes) {
      const {
        rangeCount: Qe
      } = le;
      Qe > 0 && (je += this.geometry.draw(ee, le, this.lighting, le.first0, le.count0), Qe > 1 && (je += this.geometry.draw(ee, le, this.lighting, le.first1, le.count1)))
    }
    return je
  }
  drawTransparent(ee, Qe) {
    let je = 0,
      le = null,
      Me = null;
    ee.setBindGroup(1, this.frameBindGroup);
    for (const ae of this.transparent) {
      const Re = ae.material;
      if (!this.canDraw(Re, ae.packed)) continue;
      const ne = this.pipelineFor(Re, ae.packed, Qe);
      ne && (ne !== le && (ee.setPipeline(ne), le = ne, this.Uw && this.bindShaderPackInputs(ee, Re, this.Uw)), Re !== Me && (ee.setBindGroup(2, Re.bindGroup), Me = Re), je += this.geometry.draw(ee, ae, this.lighting))
    }
    return je
  }
}

function wo(ee, Qe, je, le) {
  return `${JM(ee)}|${ee.atlasLayers}|${ee.eje}|${Qe}|${je}|${le._colorFormat}|${le._depthStencilFormat}|${le._sampleCount}`
}

function fo(ee, Qe) {
  return ee.distance - Qe.distance
}

function No(ee, Qe) {
  return Qe.distance - ee.distance
}
class Po {
  constructor() {
    this.left = []
  }
  sort(ee, Qe) {
    for (let je = 0; je < ee.length; je++) {
      const Qe = ee[je].distance;
      if (Qe - Qe !== 0) return !1
    }
    return this.sortRange(ee, 0, ee.length, Qe), !0
  }
  sortRange(ee, Qe, je, le) {
    if (je - Qe <= 16) {
      for (let Me = Qe + 1; Me < je; Me++) {
        const je = ee[Me],
          ae = le * je.distance;
        let Re = Me - 1;
        for (; Re >= Qe && le * ee[Re].distance > ae; Re--) ee[Re + 1] = ee[Re];
        ee[Re + 1] = je
      }
      return
    }
    const Me = Qe + je >>> 1;
    if (this.sortRange(ee, Qe, Me, le), this.sortRange(ee, Me, je, le), le * ee[Me - 1].distance <= le * ee[Me].distance) return;
    const {
      left: ae
    } = this, Re = Me - Qe;
    for (let oe = 0; oe < Re; oe++) ae[oe] = ee[Qe + oe];
    let ne = 0,
      Ye = Me,
      re = Qe;
    for (; ne < Re && Ye < je;) ee[re++] = le * ee[Ye].distance < le * ae[ne].distance ? ee[Ye++] : ae[ne++];
    for (; ne < Re;) ee[re++] = ae[ne++]
  }
}
const mo = Math.ceil(102);

function po(ee, Qe, je, le) {
  let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qe;
  const ae = Math.min(Qe, je),
    Re = new Uint32Array(el(le));
  for (let ne = 0; ne < le; ne++) {
    const Qe = Math.floor(ne * ae / le),
      je = Math.max(Qe + 1, Math.floor((ne + 1) * ae / le));
    for (let Ye = 0; Ye < le; Ye++) {
      const re = Math.floor(Ye * ae / le),
        oe = Math.max(re + 1, Math.floor((Ye + 1) * ae / le));
      let Ke = 0;
      for (let le = Qe; le < je; le++)
        for (let Qe = re; Qe < oe; Qe++) ee[le * Me + Qe] >= mo && Ke++;
      if (2 * Ke >= (je - Qe) * (oe - re)) {
        const ee = Ye + le * ne;
        Re[ee >>> 5] |= 1 << (31 & ee)
      }
    }
  }
  return Re
}

function co(ee) {
  return Math.max(1, Math.min(16, ee))
}
class vo {
  constructor(ee, Qe) {
    let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = ee, this.loadTexture = Qe, this.warn = je, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(ee, Qe) {
    return (ee.L_ !== this.builtVersion || this.blockCaster.length !== Qe) && (this.build(ee, Qe), !0)
  }
  build(ee, Qe) {
    this.builtVersion = ee.L_;
    const je = new Uint16Array(Qe),
      le = new Map;
    for (let Me = 1; Me < Qe; Me++) {
      const Qe = this.classify(ee, Me, le);
      if (null === Qe || Qe === Ej) {
        je[Me] = null === Qe ? 0 : Ej;
        continue
      }
      let ae = this.byKey.get(Qe.key);
      void 0 === ae && (ae = this.allocate(Qe), this.byKey.set(Qe.key, ae)), je[Me] = ae
    }
    this.blockCaster = je, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(ee, Qe) {
    const je = ee.wje[Qe];
    if ("function" !== typeof je) return je;
    try {
      return je()
    } catch (le) {
      return this.warnOnce(`Sun shadows: no caster option for block ${Qe}: ${le instanceof Error?le.message:String(le)}`), null
    }
  }
  classify(ee, Qe, je) {
    const le = this.option(ee, Qe);
    if ("none" === le) return null;
    if (le && le.planes.length > 0) {
      const ee = le.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(ee)}`,
        planes: ee
      }
    }
    if (ee.OA[Qe]) return null;
    const Me = ee.XA[Qe] ? ee.U_(Qe) : null;
    if (Me && Me.length >= 6) {
      const ee = function(ee) {
        const Qe = new Uint32Array(16);
        for (let je = 0; je + 6 <= ee.length; je += 6) {
          const le = [0, 1, 2].map((Qe => Math.max(0, Math.ceil(8 * ee[je + Qe] - .5)))),
            Me = [0, 1, 2].map((Qe => Math.min(7, Math.floor(8 * ee[je + Qe + 3] - .5))));
          for (let ee = le[2]; ee <= Me[2]; ee++)
            for (let je = le[1]; je <= Me[1]; je++)
              for (let ae = le[0]; ae <= Me[0]; ae++) {
                const le = ae + 8 * (je + 8 * ee);
                Qe[le >>> 5] |= 1 << (31 & le)
              }
        }
        return Qe
      }(Me);
      return function(ee) {
        return ee.every((ee => 4294967295 === ee))
      }(ee) ? Ej : ee.every((ee => 0 === ee)) ? null : {
        kind: "shape",
        key: `shape:${ee.join(",")}`,
        mask: ee
      }
    }
    if (ee.LJ[Qe] || !ee.Ff[Qe]) return null;
    const ae = [0, 1, 2, 3, 4, 5].map((le => {
      const Me = ee.gf[6 * Qe + le];
      let ae = je.get(Me);
      return void 0 === ae && (ae = function(ee) {
        if (!ee || ee.Cf) return null;
        const {
          DQe: Qe,
          eje: je,
          ZQe: le
        } = ee;
        if (!Qe || !je || !(je > 0) || void 0 === le || !(le >= 0)) return null;
        const Me = Qe[0],
          ae = je * je * 4;
        if (!Me || Me.byteLength < ae) return null;
        const Re = Math.floor(Me.byteLength / ae),
          ne = Qe[Math.floor(le / Re)];
        if (!ne) return null;
        const Ye = new Uint8Array(ne.buffer, ne.byteOffset, ne.byteLength),
          re = le % Re * ae;
        if (re + ae > Ye.length) return null;
        const oe = new Uint8Array(je * je);
        let Ke = !1;
        for (let ie = 0; ie < oe.length; ie++) oe[ie] = Ye[re + 4 * ie + 3], Ke ||= oe[ie] < mo;
        return Ke ? {
          alpha: oe,
          width: je
        } : null
      }(ee.Wf(Me)), je.set(Me, ae)), ae
    }));
    if (ae.every((ee => null === ee))) return Ej;
    const Re = co(Math.max(...ae.map((ee => {
        var Qe;
        return null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.width) && void 0 !== Qe ? Qe : 1
      })))),
      ne = new Uint32Array(el(Re)).fill(4294967295),
      Ye = ae.map((ee => null === ee ? ne : po(ee.alpha, ee.width, ee.width, Re)));
    return {
      kind: "cutout",
      key: `cutout:${Re}:${Ye.map((ee=>ee.join(","))).join("|")}`,
      size: Re,
      faces: Ye
    }
  }
  allocate(ee) {
    if (this.nextCaster >= Ql) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const Qe = this.nextCaster++;
    if (this.writeCaster(Qe, Vj, 0, 0, 0), "shape" === ee.kind) {
      const je = this.allocateMask(ee.mask.length);
      je >= 0 && (this.sink(je, ee.mask), this.writeCaster(Qe, uj, je, 0, 8))
    } else if ("cutout" === ee.kind) {
      const je = el(ee.size),
        le = this.allocateMask(6 * je);
      if (le >= 0) {
        const Me = new Uint32Array(6 * je);
        ee.faces.forEach(((ee, Qe) => {
          Me.set(ee, Qe * je)
        })), this.sink(le, Me), this.writeCaster(Qe, Dj, le, 0, ee.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(Qe, ee.planes).finally((() => {
      this.planesLoading--
    })));
    return Qe
  }
  async loadPlanes(ee, Qe) {
    const je = await Promise.all(Qe.map((ee => this.texture(ee.texture))));
    if (je.some((ee => null === ee))) return;
    const le = je,
      Me = co(Math.max(...le.map((ee => Math.min(ee.width, ee.height))))),
      ae = el(Me),
      Re = this.allocateMask(Qe.length * (4 + ae));
    if (Re < 0) return;
    const ne = new Uint32Array(Qe.length * (4 + ae)),
      Ye = 4 * Qe.length;
    Qe.forEach(((ee, Qe) => {
      const je = Re + Ye + Qe * ae;
      ne.set(function(ee, Qe) {
        const [je, le] = ee.tangent, Me = Math.hypot(je, le) || 1, ae = je / Me, Re = le / Me, ne = ee.centre[0] * Re - ee.centre[1] * ae, Ye = new Uint32Array(4);
        return new Float32Array(Ye.buffer, 0, 3).set([ae, Re, ne]), Ye[3] = Qe, Ye
      }(ee, je), 4 * Qe), ne.set(po(le[Qe].alpha, le[Qe].width, le[Qe].height, Me), Ye + Qe * ae)
    })), this.sink(Re, ne), this.writeCaster(ee, Zj, Re, Qe.length, Me)
  }
  texture(ee) {
    let Qe = this.textures.get(ee);
    return Qe || (Qe = this.loadTexture(ee).catch((Qe => (this.warn(`Sun shadows: no mask for ${ee}: ${Qe instanceof Error?Qe.message:String(Qe)}`), null))), this.textures.set(ee, Qe)), Qe
  }
  allocateMask(ee) {
    if (this.nextMaskWord + ee > jl) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const Qe = 32768 + this.nextMaskWord;
    return this.nextMaskWord += ee, Qe
  }
  writeCaster(ee, Qe, je, le, Me) {
    this.sink(0 + 4 * ee, Uint32Array.of(Qe, je, le, Me))
  }
  warnOnce(ee) {
    this.warned.has(ee) || (this.warned.add(ee), this.warn(ee))
  }
}
var So = je(5064);

function ho(ee) {
  return !ee.Hf && !ee.Fq && !ee.ff
}

function Go() {
  return {
    bricks: new Uint32Array(Hj),
    cells: new Uint16Array(32768),
    special: new Uint8Array(yj)
  }
}
class Fo {
  constructor(ee, Qe, je) {
    let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = ee, this.writeVoxels = Qe, this.writePool = je, this.warn = le, this.eyeChunk = null, this.slotChunk = new Array(Tj).fill(null), this.slotVersion = new Float64Array(Tj).fill(-1), this.slotPool = new Array(Tj).fill(null), this.starved = new Uint8Array(Tj), this.queue = [], this.queued = new Uint8Array(Tj), this.queueSorted = !0, this.freePool = new Uint32Array(ll), this.freeCount = ll, this.casterTable = null, this.warnedPool = !1, this.scratch = Go(), this.victimScratch = Go(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * Tj), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let Me = 0; Me < ll; Me++) this.freePool[Me] = 65535 - Me
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return ll - this.freeCount
  }
  chunkAdded(ee) {
    if (null === this.eyeChunk || !this.inRadius(ee.i, ee.j, ee.k)) return;
    const Qe = Oj(ee.i, ee.j, ee.k);
    this.slotChunk[Qe] = ee, this.slotVersion[Qe] = -1, this.enqueue(Qe)
  }
  update(ee, Qe, je) {
    const le = this.casters.blockCaster;
    if (le !== this.casterTable) {
      this.casterTable = le;
      for (let ee = 0; ee < Tj; ee++) this.slotVersion[ee] = -1, this.slotChunk[ee] && this.enqueue(ee)
    }
    const Me = Math.floor(ee[0] / 32),
      ae = Math.floor(ee[1] / 32),
      Re = Math.floor(ee[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== Me || this.eyeChunk[1] !== ae || this.eyeChunk[2] !== Re) && (this.eyeChunk = [Me, ae, Re], this.follow(Qe), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let ne = 0; ne < Tj; ne++) {
      const ee = this.slotChunk[ne];
      ee && (ee.mq || ee.mf !== this.slotVersion[ne]) && this.enqueue(ne)
    }
    this.drain(je), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(ee, Qe) {
    this.records.set(Qe, 4 * ee), this.windowTopStale = !0, this.writeVoxels(4 * ee, Qe)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const ee = this.records;
    let Qe = -1 / 0;
    for (let le = 0; le < ee.length; le += 4) {
      const je = 255 & ee[le + 3];
      je !== Jj && je !== Wj || !this.inRadius(ee[le], ee[le + 1], ee[le + 2]) || (Qe = Math.max(Qe, ee[le + 1] * Bj + (ee[le + 3] >>> 8)))
    }
    const je = Qe === -1 / 0 ? 1 : Qe + bj;
    je !== this.windowTop[0] && (this.windowTop[0] = je, this.writeVoxels(sj, this.windowTop))
  }
  follow(ee) {
    const Qe = this.eyeChunk,
      [je, le, Me] = zj;
    for (let Re = -Me; Re <= Me; Re++)
      for (let Me = -le; Me <= le; Me++)
        for (let le = -je; le <= je; le++) {
          var ae;
          const je = Qe[0] + le,
            ne = Qe[1] + Me,
            Ye = Qe[2] + Re,
            re = Oj(je, ne, Ye),
            oe = this.slotChunk[re];
          if (oe && !oe.mq && oe.i === je && oe.j === ne && oe.k === Ye) continue;
          const Ke = null !== (ae = ee(je, ne, Ye)) && void 0 !== ae ? ae : null;
          oe && (oe.i !== je || oe.j !== ne || oe.k !== Ye) && this.slotPool[re] && (this.release(re), this.record.fill(0), this.writeRecord(re, this.record)), this.slotChunk[re] = Ke, this.slotVersion[re] = -1, (Ke || oe) && this.enqueue(re)
        }
  }
  requeueStarved() {
    for (let ee = 0; ee < Tj; ee++) this.starved[ee] && this.slotChunk[ee] && this.enqueue(ee)
  }
  enqueue(ee) {
    this.queued[ee] || (this.queued[ee] = 1, this.queue.push(ee), this.queueSorted = !1)
  }
  drain(ee) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const ee = new Map;
      for (const Qe of this.queue) ee.set(Qe, this.slotDistance(Qe));
      this.queue.sort(((Qe, je) => ee.get(je) - ee.get(Qe))), this.queueSorted = !0
    }
    const Qe = performance.now();
    let je = 0;
    const le = [];
    for (; this.queue.length > 0 && (0 === je || performance.now() - Qe < ee);) {
      const ee = this.queue.pop(),
        Qe = this.slotChunk[ee];
      !Qe || Qe.mq || ho(Qe) ? (this.queued[ee] = 0, this.encodeSlot(ee), je++) : le.push(ee)
    }
    for (let Me = le.length - 1; Me >= 0; Me--) this.queue.push(le[Me])
  }
  slotDistance(ee) {
    const Qe = this.slotChunk[ee],
      je = this.eyeChunk;
    return Qe ? Math.max(Math.abs(Qe.i - je[0]), Math.abs(Qe.j - je[1]), Math.abs(Qe.k - je[2])) : 0
  }
  inRadius(ee, Qe, je) {
    const le = this.eyeChunk,
      [Me, ae, Re] = zj;
    return Math.abs(ee - le[0]) <= Me && Math.abs(Qe - le[1]) <= ae && Math.abs(je - le[2]) <= Re
  }
  release(ee) {
    const Qe = this.slotPool[ee];
    if (Qe) {
      for (let ee = Qe.length - 1; ee >= 0; ee--) this.freePool[this.freeCount++] = Qe[ee];
      this.slotPool[ee] = null
    }
  }
  encodeSlot(ee) {
    var Qe, je, le, Me, ae;
    let Re = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const Ye = null !== (Qe = null === (je = this.slotPool[ee]) || void 0 === je ? void 0 : je.length) && void 0 !== Qe ? Qe : 0;
    this.release(ee), this.starved[ee] = 0;
    const re = this.slotChunk[ee],
      oe = this.record;
    if (!re || re.mq || !re.wA) return this.slotChunk[ee] = null, this.slotVersion[ee] = -1, oe.fill(0), this.writeRecord(ee, oe), void(Ye > 0 && this.requeueStarved());
    this.slotVersion[ee] = re.mf;
    const Ke = this.encodeBricks(re, ee, Re, ne);
    oe[0] = re.i, oe[1] = re.j, oe[2] = re.k, oe[3] = Ke, this.writeRecord(ee, oe), null === (le = this.encoded) || void 0 === le || le.call(this, re), ne && (null !== (Me = null === (ae = this.slotPool[ee]) || void 0 === ae ? void 0 : ae.length) && void 0 !== Me ? Me : 0) < Ye && this.requeueStarved()
  }
  encodeBricks(ee, Qe, je, le) {
    if (ee.yw) return qj;
    const Me = this.casters.blockCaster,
      {
        data: ae,
        stride: Re,
        offset: ne
      } = ee.wA,
      [Ye, re, oe] = Re,
      Ke = Bj,
      {
        bricks: ie,
        cells: Ae,
        special: we
      } = je;
    ie.fill(0), we.fill(0);
    let fe = 0,
      Ne = 0,
      Pe = 0;
    for (let me = 0; me < Ke; me++) {
      const Qe = me >> 2,
        je = 3 & me,
        le = ee.rw[me],
        Re = le === So.g ? -1 : le < Me.length ? Me[le] : 0;
      if (0 !== Re)
        for (let ee = 0; ee < Ke; ee++) {
          const le = ee >> 2,
            pe = 3 & ee;
          let ce = ne + ee * Ye + me * re;
          for (let ee = 0; ee < Ke; ee++, ce += oe) {
            let ne = Re;
            if (ne < 0) {
              const ee = ae[ce];
              if (ne = ee < Me.length ? Me[ee] : 0, 0 === ne) continue
            }
            const Ye = Xj(le, Qe, ee >> 2),
              re = xj(pe, je, 3 & ee);
            ie[3 * Ye + (re >>> 5)] |= 1 << (31 & re), Ae[Ye * Cj + re] = ne, fe++, Pe = me, ne === Ej ? Ne++ : we[Ye] = 1
          }
        }
    }
    return 0 === fe ? qj : 32768 === Ne ? Jj | Pe << 8 : (this.writePoolEntries(Qe, je, le), this.writeVoxels(Ij + Qe * Hj, ie), Wj | Pe << 8)
  }
  writePoolEntries(ee, Qe, je) {
    const {
      bricks: le,
      cells: Me,
      special: ae
    } = Qe, Re = this.entry;
    let ne = 0;
    for (let oe = 0; oe < yj; oe++) ne += ae[oe];
    if (0 === ne) return;
    je && this.freeCount < ne && this.evictBeyond(ee, ne);
    const Ye = new Uint32Array(je ? Math.min(ne, this.freeCount) : 0);
    let re = 0;
    for (let oe = 0; oe < yj; oe++) {
      if (!ae[oe]) continue;
      const je = 3 * oe;
      if (re === Ye.length) {
        this.dropSpecials(Qe, oe), this.starved[ee] = 1;
        continue
      }
      const ne = this.freePool[--this.freeCount];
      Ye[re++] = ne;
      for (let ee = 0; ee < Cj; ee++) {
        const Qe = le[je + (ee >>> 5)] >>> (31 & ee) & 1 ? Me[oe * Cj + ee] : 0;
        1 & ee ? Re[ee >> 1] |= Qe << 16 : Re[ee >> 1] = Qe
      }
      le[je + 2] = ne + 1, this.writePool(Ml + 32 * ne, Re)
    }
    Ye.length > 0 && (this.slotPool[ee] = Ye)
  }
  evictBeyond(ee, Qe) {
    const je = this.slotDistance(ee),
      le = [];
    for (let Me = 0; Me < Tj; Me++) Me !== ee && this.slotPool[Me] && this.slotDistance(Me) > je && le.push(Me);
    le.sort(((ee, Qe) => this.slotDistance(Qe) - this.slotDistance(ee)));
    for (const Me of le) {
      if (this.freeCount >= Qe) return;
      const ee = this.slotChunk[Me];
      ee && !ee.mq && ee.wA && (ee.mf === this.slotVersion[Me] || ho(ee)) && this.encodeSlot(Me, this.victimScratch, !1)
    }
  }
  dropSpecials(ee, Qe) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const je = 3 * Qe;
    for (let le = 0; le < Cj; le++) ee.cells[Qe * Cj + le] !== Ej && (ee.bricks[je + (le >>> 5)] &= ~(1 << (31 & le)))
  }
}
class go {
  constructor(ee) {
    this.device = ee, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new fl, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.dK = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = ee.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = ee.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(ee, Qe, je) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: le
    } = this;
    le.zK(ee, Qe), je.forEachSunShadowCaster((ee => {
      this.add(ee)
    })), le.finish();
    const Me = 0 === le.parts;
    if (Me && this.uploadedEmpty) return;
    this.uploadedEmpty = Me;
    const {
      queue: ae
    } = this.device, {
      words: Re
    } = le;
    ae.writeBuffer(this.frameBuffer, 0, Re, 0, 16385), le.refs > 0 && ae.writeBuffer(this.frameBuffer, 65540, Re, Yl, le.refs), Me || ae.writeBuffer(this.frameBuffer, 327684, Re, rl, le.parts * nl)
  }
  add(ee) {
    const Qe = this.gridFor(ee);
    if (!Qe) return;
    const {
      frame: je
    } = this, {
      dK: le,
      worldAt: Me,
      instances: ae,
      instanceCount: Re,
      thin: ne
    } = ee;
    if (ae)
      for (let Ye = 0; Ye < Re; Ye++) ne ? (Pl(ae, 16 * Ye, le, Me, this.dK), je.add(Qe, this.dK)) : je.add(Qe, ae, 16 * Ye);
    else je.add(Qe, le, Me)
  }
  gridFor(ee) {
    let {
      geometry: Qe,
      indexed: je,
      first: le,
      count: Me,
      skip: ae
    } = ee, Re = this.grids.get(Qe);
    Re || (Re = new Map, this.grids.set(Qe, Re));
    const ne = `${je?le:-1-le}:${Me}:${null!==ae&&void 0!==ae?ae:""}`;
    let Ye = Re.get(ne);
    if (void 0 !== Ye || this.gridsFull) return Ye;
    const re = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = re + 2;
    else if (re > this.bakeDeadline) return;
    return Ye = this.bake(Qe, je, le, Me, ae), void 0 !== Ye && Re.set(ne, Ye), Ye
  }
  bake(ee, Qe, je, le, Me) {
    const ae = ee.vertexAttributes.find((ee => "position" === ee.kind)),
      Re = ae ? function(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const ae = ee => Qe ? Qe[je + ee] : je + ee,
          Re = ee => null !== Me && [0, 1, 2].some((Qe => {
            const je = ae(ee + Qe);
            return je >= Me[0] && je < Me[1]
          })),
          ne = [1 / 0, 1 / 0, 1 / 0],
          Ye = [-1 / 0, -1 / 0, -1 / 0];
        for (let me = 0; me + 2 < le; me += 3)
          if (!Re(me))
            for (let Qe = 0; Qe < 3; Qe++) {
              const je = ae(me + Qe);
              for (let Qe = 0; Qe < 3; Qe++) ne[Qe] = Math.min(ne[Qe], ee[3 * je + Qe]), Ye[Qe] = Math.max(Ye[Qe], ee[3 * je + Qe])
            }
        const re = Math.max(Ye[0] - ne[0], Ye[1] - ne[1], Ye[2] - ne[2]);
        if (!(re > 0)) return null;
        const oe = re / 64,
          Ke = [0, 0, 0],
          ie = [0, 0, 0],
          Ae = [0, 0, 0];
        for (let me = 0; me < 3; me++) Ke[me] = Math.min(65, Math.ceil((Ye[me] - ne[me]) / oe) + 1), ie[me] = ne[me] - oe / 2, Ae[me] = ie[me] + Ke[me] * oe;
        const we = new Uint32Array(Math.ceil(Ke[0] * Ke[1] * Ke[2] / 32)),
          fe = new Float64Array(9),
          Ne = [0, 0, 0],
          Pe = [0, 0, 0];
        for (let me = 0; me + 2 < le; me += 3)
          if (!Re(me)) {
            for (let Qe = 0; Qe < 3; Qe++) {
              const je = ae(me + Qe);
              for (let le = 0; le < 3; le++) fe[3 * Qe + le] = ee[3 * je + le]
            }
            for (let ee = 0; ee < 3; ee++) {
              const Qe = Math.min(fe[ee], fe[3 + ee], fe[6 + ee]),
                je = Math.max(fe[ee], fe[3 + ee], fe[6 + ee]);
              Ne[ee] = Math.max(0, Math.floor((Qe - ie[ee]) / oe - 1e-6)), Pe[ee] = Math.min(Ke[ee] - 1, Math.floor((je - ie[ee]) / oe + 1e-6))
            }
            for (let ee = Ne[2]; ee <= Pe[2]; ee++)
              for (let Qe = Ne[1]; Qe <= Pe[1]; Qe++)
                for (let je = Ne[0]; je <= Pe[0]; je++)
                  if (ml(fe, ie[0] + (je + .5) * oe, ie[1] + (Qe + .5) * oe, ie[2] + (ee + .5) * oe, oe / 2)) {
                    const le = je + Ke[0] * (Qe + Ke[1] * ee);
                    we[le >>> 5] |= 1 << (31 & le)
                  }
          } return {
          words: we,
          lo: ie,
          hi: Ae,
          cell: oe,
          dims: Ke
        }
      }((0, VR.f)(ae, ee.vertexCount), Qe ? ee.indexData : null, je, le, Me) : null;
    if (!Re) return null;
    const {
      words: ne,
      ...Ye
    } = Re;
    if (this.gridTop + ne.length > Kl) return void(this.gridsFull = !0);
    const re = this.gridTop;
    return this.gridTop += ne.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * re, ne), {
      ...Ye,
      at: re
    }
  }
}
const to = Math.cos(1 * Math.PI / 180);

function Bo(ee, Qe) {
  return ee[0] * Qe[0] + ee[1] * Qe[1] + ee[2] * Qe[2] < to
}
async function zo(ee) {
  const {
    pixels: Qe,
    width: je,
    height: le
  } = await eQ(ee), Me = new Uint8Array(je * le);
  for (let ae = 0; ae < Me.length; ae++) Me[ae] = Qe[4 * ae + 3];
  return {
    width: je,
    height: le,
    alpha: Me
  }
}
class Lo {
  constructor(ee, Qe) {
    this.device = ee, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(cl.m), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = ee.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = ee.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * dj,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = ee.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [je, le, Me] = cl.o;
    this.volume = ee.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: je,
        height: le,
        depthOrArrayLayers: Me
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
      size: cl.m,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = Qe ? new go(ee) : null, this.entityStandIn = Qe ? null : ee.createBuffer({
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
    var ee, Qe;
    const je = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || je.push("Lite sun shadow volume pipeline compiling");
    const le = null !== (ee = null === (Qe = this.casters) || void 0 === Qe ? void 0 : Qe.planesLoading) && void 0 !== ee ? ee : 0;
    return le > 0 && je.push(`${le} Lite sun shadow plane casters loading their textures`), je
  }
  entries() {
    var ee, Qe, je, le;
    const Me = qQ.A;
    return [{
      binding: Me.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: Me.wA,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: Me.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: Me.volume,
      resource: this.volumeView
    }, {
      binding: Me.sampler,
      resource: this.volumeSampler
    }, {
      binding: Me.entities,
      resource: {
        buffer: null !== (ee = null === (Qe = this.entities) || void 0 === Qe ? void 0 : Qe.frameBuffer) && void 0 !== ee ? ee : this.entityStandIn
      }
    }, {
      binding: Me.entityGrids,
      resource: {
        buffer: null !== (je = null === (le = this.entities) || void 0 === le ? void 0 : le.gridBuffer) && void 0 !== je ? je : this.entityStandIn
      }
    }]
  }
  prepare(ee, Qe, je) {
    var le;
    this.entitiesThisFrame = !1;
    const Me = null !== (le = null === je || void 0 === je ? void 0 : je.sunShadowReach()) && void 0 !== le ? le : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!je || !Me.sunShadow && !Me.airShadow) return void(this.volumeHolds = null);
    if (ee.dK.BK !== Bj) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${ee.dK.BK}; everything is lit.`)));
    const ae = this.start(ee);
    this.casters.update(ee.SK, ee.SK.XA.length);
    const Re = ee.oA;
    for (let ie = 0; ie < 3; ie++) this.eye[ie] = Qe[ie] + Re[ie];
    const ne = (0, cl.u)(this.eye);
    this.staleNear = ne;
    const Ye = ee.dK.bf;
    ae.update(this.eye, ((ee, Qe, je) => Ye.df(ee, Qe, je)), 1);
    const re = (0, cl.p)(je.sunDirection()),
      oe = ae.eyeChunk,
      Ke = this.uniformInts;
    for (let ie = 0; ie < 3; ie++) Ke[ie] = oe[ie], Ke[4 + ie] = ne[ie];
    this.entitiesThisFrame = null !== this.entities && Me.sunShadow, this.entitiesThisFrame && wl(this.uniformFloats, 8, Qe, re), null !== this.volumeHolds && (this.castersWritten || Bo(re, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(ne, re, oe)
  }
  markStale(ee) {
    const Qe = this.staleNear,
      je = Bj,
      le = [ee.i * je, ee.j * je, ee.k * je];
    for (let ae = 0; ae < 3; ae++)
      if (le[ae] + je <= Qe[ae] - je || le[ae] >= Qe[ae] + cl.o[ae] + je) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const Me = this.stale;
    for (let ae = 0; ae < Me.length; ae += 4)
      if (Me[ae] === ee.i && Me[ae + 1] === ee.j && Me[ae + 2] === ee.k) return void(Me[ae + 3] = this.swept);
    if (16 === Me.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    Me.push(ee.i, ee.j, ee.k, this.swept)
  }
  writeStale() {
    const ee = this.swept,
      Qe = this.stale;
    this.staleAll && ee - this.staleAllSwept >= cl.i && (this.staleAll = !1, Qe.length = 0);
    let je = 0;
    for (let Me = 0; Me < Qe.length; Me += 4)
      if (ee - Qe[Me + 3] < cl.i) {
        for (let ee = 0; ee < 4; ee++) Qe[je + ee] = Qe[Me + ee];
        je += 4
      } Qe.length = je;
    const le = this.uniformInts;
    le[3] = this.staleAll ? 5 : je / 4;
    for (let Me = 0; Me < 4; Me++)
      for (let ee = 0; ee < 3; ee++) le[16 + 4 * Me + ee] = 4 * Me < je ? Qe[4 * Me + ee] * Bj : 0
  }
  writeUniform() {
    const ee = this.uniformInts;
    let Qe = this.uniformWritten;
    if (Qe) {
      let je = !0;
      for (let le = 0; le < ee.length && je; le++) je = ee[le] === Qe[le];
      if (je) return
    }
    Qe ??= this.uniformWritten = new Int32Array(ee.length), Qe.set(ee), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(ee) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, ee)
  }
  computeVolume(ee, Qe, je) {
    const le = this.buildVolumePass();
    if (!le) return void(this.volumeHolds = null);
    const Me = (0, cl.t)(this.volumeHolds, ee);
    this.volumeHolds = ee;
    const ae = 1 === Me.length && Me[0].size.every(((ee, Qe) => ee === cl.o[Qe])),
      Re = this.sweptChunk,
      ne = this.sweptLight,
      Ye = Qe[0] !== ne[0] || Qe[1] !== ne[1] || Qe[2] !== ne[2],
      re = je[0] !== Re[0] || je[1] !== Re[1] || je[2] !== Re[2],
      oe = Ye && Bo(Qe, ne);
    if ((ae || this.written || re || oe) && (this.fastLeft = cl.i), ae || this.written || Ye || re) {
      this.written = !1;
      for (let ee = 0; ee < 3; ee++) Re[ee] = je[ee], ne[ee] = Qe[ee];
      this.sweepLeft = ae ? 0 : cl.i
    }
    if (ae ? this.swept += cl.i : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, Me.push(...(0, cl.w)(ee, this.slice)), this.slice = (this.slice + 1) % cl.i, this.swept++), 0 === Me.length) return;
    const Ke = (0, cl.x)(this.workData, Qe, Me);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const ie = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      Ae = ie.beginComputePass({
        label: "sun-shadow-volume"
      });
    Ae.setPipeline(le.pipeline), Ae.setBindGroup(hl.group, le.bindGroup), Ae.dispatchWorkgroups(Math.ceil(Ke / cl.j)), Ae.end(), this.device.queue.submit([ie.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const ee = hl,
      Qe = GPUShaderStage.COMPUTE,
      je = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: ee.uniform,
          visibility: Qe,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: ee.wA,
          visibility: Qe,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ee.special,
          visibility: Qe,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ee.work,
          visibility: Qe,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: ee.volume,
          visibility: Qe,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      le = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: je,
        entries: [{
          binding: ee.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: ee.wA,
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
        bindGroupLayouts: [je]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: Gl()
        }),
        entryPoint: "main"
      }
    }).then((ee => {
      this.volumePass = {
        pipeline: ee,
        bindGroup: le
      }
    }), (ee => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(ee)}`)
    })), null
  }
  start(ee) {
    if (this.window) return this.window;
    const Qe = (ee, Qe) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * ee, Qe)
    };
    this.casters = new vo(((ee, je) => {
      this.castersWritten = !0, Qe(ee, je)
    }), zo);
    const je = new Fo(this.casters, ((ee, Qe) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * ee, Qe)
    }), Qe);
    je.encoded = ee => {
      this.markStale(ee)
    };
    const le = ee => {
      je.chunkAdded(ee)
    };
    return ee.dK.on("chunkAdded", le), this.stopWindow = () => {
      ee.dK.removeListener("chunkAdded", le)
    }, this.window = je, je
  }
}
var To = je(42689),
  Uo = je(42693);
const qo = 0,
  Jo = 3,
  Wo = 4,
  Co = 5;

function yo(ee, Qe, je, le) {
  ee.drawOffset(Qe, le + qo), Qe[le + Jo] = ee.drawTime(), je[le + Wo] = ee.ring.drawStart(), je[le + Co] = ee.ring.drawCount()
}
const Io = `\n${vM}\n\nconst MAX_STOPS = ${Uo.b}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${Uo.b/4}>,\n\tcolor1: array<vec4f, ${Uo.b}>,\n\tcolor2: array<vec4f, ${Uo.b}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${Uo.b}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${Uo.b}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var Ho = je(57435);
class so {
  constructor(ee, Qe, je, le) {
    this.device = ee, this.system = Qe, this.frameIndex = je, this.bindings = le, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, Ho.e)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (ee, Qe) => {
      this.device.queue.writeBuffer(this.ring, ee * Uo.c * 4, this.system.ring.records, ee * Uo.c, (Qe - ee) * Uo.c)
    };
    const {
      name: Me
    } = Qe;
    this.ring = ee.createBuffer({
      label: `particles-${Me}`,
      size: Qe.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = ee.createBuffer({
      label: `particles-uniforms-${Me}`,
      size: 4 * Uo.l,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(ee) {
    const Qe = (0, Ho.d)(this.system, this.uniformBits, ee);
    Qe && (this.uniformBits = Qe, this.device.queue.writeBuffer(this.uniforms, 0, Qe))
  }
  bind() {
    const {
      system: ee
    } = this, Qe = this.texture;
    (0, Ho.j)(ee, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${ee.name}`,
      size: [Uo.h, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * Uo.h
    }, [Uo.h, 1]));
    const je = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === Qe.view && this.boundSampler === Qe.sampler && this.boundRamp === je || (this.boundView = Qe.view, this.boundSampler = Qe.sampler, this.boundRamp = je, this.bindGroup = this.device.createBindGroup({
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
        resource: Qe.sampler
      }, {
        binding: 3,
        resource: Qe.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: je
      }]
    }))
  }
  destroy() {
    var ee;
    this.ring.destroy(), this.uniforms.destroy(), null === (ee = this.ramp) || void 0 === ee || ee.destroy()
  }
}
class bo {
  constructor(ee, Qe) {
    this.device = ee, this.resources = Qe, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, TQ.c)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (ee, Qe) => (this.bindTarget(Qe), {
        renderable: this.renderable,
        pipeline: BQ(this.device, Qe),
        draw: ee => Qe === this.preparedTarget ? this.draw(ee) : 0
      })
    }
  }
  rebind(ee) {
    this.device = ee, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [Qe, je] of this.systems) {
      const le = new so(ee, Qe, je.frameIndex, this.bindings),
        Me = Qe.ring.drawCount();
      Me > 0 && le.upload(0, Me), this.systems.set(Qe, le)
    }
  }
  build() {
    const {
      device: ee
    } = this, Qe = ee.createBindGroupLayout({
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
      bindGroupLayouts: [hQ(ee), Qe, this.frameLayout]
    }), this.module = ee.createShaderModule({
      label: "particles",
      code: Io
    });
    const je = ee.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    ee.queue.writeTexture({
      texture: je
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: Qe,
      rampSampler: ee.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: je.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get zoe() {
    return this.systems.size
  }
  reset() {
    for (const ee of this.systems.keys()) ee.reset()
  }
  describePendingWork() {
    return (0, To.d)(this.systems.keys(), "Lite")
  }
  JV(ee, Qe) {
    const je = new To.c(ee, Qe, this);
    return this.systems.set(je, new so(this.device, je, this.allocateFrameIndex(), this.bindings)), je
  }
  wle(ee, Qe) {
    for (const je of this.systems.keys()) je.wle(ee, Qe)
  }
  canDraw(ee) {
    const Qe = this.systems.get(ee),
      je = ee.texture ? this.resources.boundTexture(ee.texture) : null;
    if (!Qe || !je || !this.targetPipelines) return !1;
    if (Qe.texture = je, Qe.pipelines.length = 0, !MQ(ee.blendMode)) return this.warnOnce(`blend:${ee.blendMode}`, `particle blend mode ${ee.blendMode} is not drawn (${ee.name})`), !0;
    const le = (0, Oe.j)(ee.blendMode);
    for (const Me of le) {
      const ee = this.pipelineFor(Me);
      if (!1 === ee) return Qe.pipelines.length = 0, !0;
      ee && Qe.pipelines.push(ee)
    }
    return Qe.pipelines.length === le.length
  }
  disposeStopped(ee) {
    ee.dispose()
  }
  remove(ee) {
    const Qe = this.systems.get(ee);
    Qe && (this.systems.delete(ee), Qe.destroy(), this.freeFrameIndices.push(Qe.frameIndex))
  }
  prepare(ee) {
    const Qe = ee.animationRatio || 1;
    zQ(this.renderable._worldCenter, ee, FQ), this.preparedTarget = this.target, this.draws.length = 0;
    let je = 0;
    for (const le of this.systems.values()) {
      const ee = le.system;
      if (!ee.animateIfActive(Qe)) continue;
      if (ee.ring.takeUploads(le.upload), !ee.hasLiveParticles() || 0 === le.pipelines.length) continue;
      le.writeUniforms(this.warnOnce), le.bind();
      const Me = 64 * le.frameIndex;
      le.count = ee.ring.drawCount(), yo(ee, this.frameData, this.frameBits, Me), je = Math.max(je, Me + 64), this.draws.push(le)
    }
    je > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, je)
  }
  draw(ee) {
    let Qe = 0,
      je = null;
    for (const le of this.draws) {
      ee.setBindGroup(1, le.bindGroup), ee.setBindGroup(2, this.frameBindGroup, [256 * le.frameIndex]);
      for (const Me of le.pipelines) Me !== je && (ee.setPipeline(Me), je = Me), ee.draw(4, le.count), Qe++
    }
    return Qe
  }
  bindTarget(ee) {
    this.target = ee;
    const Qe = `${ee._colorFormat}|${ee._depthStencilFormat}|${ee._depthCompare}|${ee._sampleCount}`;
    let je = this.pipelines.get(Qe);
    je || (je = new Map, this.pipelines.set(Qe, je)), this.targetPipelines = je
  }
  pipelineFor(ee) {
    var Qe;
    const je = this.targetPipelines,
      le = je.get(ee);
    if (void 0 !== le) return le;
    je.set(ee, null);
    const Me = this.target,
      ae = ee === Oe.d,
      Re = null !== (Qe = Me._depthCompare) && void 0 !== Qe ? Qe : GQ,
      {
        device: ne
      } = this;
    return ne.createRenderPipelineAsync({
      label: `particles-${ee}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: mQ({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: ae ? 1 : 0
        }
      }, Me, aQ((0, Oe.f)(ee))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: Me._depthStencilFormat ? {
        format: Me._depthStencilFormat,
        depthCompare: Re,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: Me._sampleCount
      }
    }).then((Qe => {
      je.set(ee, Qe)
    }), (Qe => {
      je.set(ee, !1), console.error("Lite particle pipeline failed", Qe), oQ(ne, "particles", `blend-${ee}`, Qe)
    })), null
  }
  allocateFrameIndex() {
    const ee = this.freeFrameIndices.pop();
    if (void 0 !== ee) return ee;
    const Qe = this.nextFrameIndex++;
    if (64 * (Qe + 1) > this.frameData.length) {
      const ee = new Float32Array(2 * this.frameData.length);
      ee.set(this.frameData), this.frameData = ee, this.frameBits = new Uint32Array(ee.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return Qe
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
class ko {
  constructor(ee, Qe, je, le, Me) {
    this.lite = ee, this.canvas = Qe, this.info = je, this.resources = Me, this.kRe = !1, this.needPOTTextures = !1, this.mje = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = Qe.width, this.renderHeight = Qe.height, this.caps = {
      maxTextureSize: le.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: le.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(ee) {
    this.lite = ee, (0, He.m)(ee, this.renderWidth, this.renderHeight)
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
  setSize(ee, Qe) {
    if (this.renderWidth === ee && this.renderHeight === Qe) return !1;
    const je = this.renderWidth,
      le = this.renderHeight;
    this.renderWidth = ee, this.renderHeight = Qe;
    const Me = this.lite;
    if (null === Me) return !0;
    try {
      (0, He.m)(Me, ee, Qe)
    } catch (ae) {
      if (ae instanceof DOMException && "InvalidStateError" === ae.name) {
        this.renderWidth = je, this.renderHeight = le;
        try {
          (0, He.m)(Me, je, le)
        } catch {
          this.canvas.width = je, this.canvas.height = le
        }
        return console.warn("WebGPU could not allocate render targets for resize", ee, Qe, ae.message), !1
      }
      throw ae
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
  eT() {
    const ee = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : ee - this.lastFrameTime, this.lastFrameTime = ee
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(ee, Qe) {
    const je = document.createElement("canvas");
    return je.width = ee, je.height = Qe, je
  }
  vje(ee, Qe) {
    var je;
    return null !== (je = this.resources.vje.get(ee)) && void 0 !== je ? je : new iQ(this.resources, ee, Qe)
  }
  atlasArrays(ee) {
    return this.resources.atlasArrays(ee)
  }
}
class Oo {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(ee) {
    this.fov = ee.fov, this.nearPlane = ee.near, this.farPlane = ee.far;
    const Qe = ee.worldMatrix;
    for (let je = 0; je < 16; je++)
      if (this.worldMatrix[je] !== Qe[je]) return this.worldMatrix.set(Qe), void this.worldMatrixVersion++
  }
}
class Xo {
  constructor(ee, Qe, je, le) {
    this.canvas = Qe, this.options = je, this.oae = void 0, this.backendName = "WebGPU (Lite)", this.Ije = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new Oo, this.lastFrameTime = 0, this.engine = void 0, this.KN = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.CK = null, this.firstTerrain = null, this.trialFrames = 0, this.install(ee);
    const {
      resources: Me,
      meshes: ae
    } = ee;
    this.resources = Me, this.particles = ee.particles, this.oae = new ko(ee.engine, Qe, le, ee.device.limits, Me), (0, te.G)({
      held: ee => {
        Te(ee) && Me.textureSlot(ee)
      },
      loaded: ee => Te(ee) ? Me.textureLoaded(ee) : null,
      canvasUpdated: (ee, Qe, je) => {
        Te(ee) && Me.canvasUpdated(ee, Qe, je)
      }
    }), this.Ije = ae.Ije, this.modelMeshes = ae.modelMeshes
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
    this.engine = ee.engine, this.KN = ee.KN, this.sceneTask = ee.sceneTask, this.device = ee.device, this.liteTerrain = ee.terrain, this.meshes = ee.meshes, this.sunShadow = ee.sunShadow, this.shaderPackSky = ee.shaderPackSky;
    const Qe = new de(ee.device.lost);
    this.refusals = Qe, Qe.deviceLost.then((() => {
      var Qe;
      Qe = ee.device, YQ.add(Qe)
    })), ee.KN.camera = this.camera
  }
  async rebuild() {
    var ee, Qe, je, le, Me;
    const ae = await uo();
    this.halted = !0, this.liteTerrain.retire(), null === (ee = this.sunShadow) || void 0 === ee || ee.dispose(), this.oae.detach();
    try {
      (0, se.b)(this.engine)
    } catch (oe) {
      console.warn("Lite: disposing the lost device's engine threw", oe)
    }
    const Re = {
        width: this.oae.renderWidth,
        height: this.oae.renderHeight
      },
      ne = await Zo(this.canvas, this.options, Re, ae),
      Ye = cQ(ne),
      re = Do(Ye);
    try {
      this.resources.rebind(ne, Ye), this.particles.rebind(Ye), this.Ije.dropSteady();
      const ee = {
          resources: this.resources,
          particles: this.particles,
          Ije: this.Ije,
          modelMeshes: this.modelMeshes
        },
        Qe = await eK(ne, Ye, this.options, ee),
        je = re();
      if (null !== je) throw new Error(`WebGPU device lost while Lite was rebuilding (${je.reason}): ${je.message}`);
      const {
        r: le,
        g: Me,
        b: ae
      } = this.KN.clearColor;
      this.install(Qe), this.setClearColour(le, Me, ae), this.oae.rebind(ne)
    } catch (oe) {
      throw Ye.destroy(), oe
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (Qe = this.CK) || void 0 === Qe || Qe.resize(), null === (je = this.CK) || void 0 === je || null === (le = je.xi) || void 0 === le || null === (Me = le.jT) || void 0 === Me || Me.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((ee, Qe) => {
      this.firstTerrain = {
        drawn: ee,
        failed: Qe
      }
    }))
  }
  get castsEntitySunShadows() {
    var ee, Qe;
    return null !== (ee = null === (Qe = this.sunShadow) || void 0 === Qe ? void 0 : Qe.tracesEntities) && void 0 !== ee && ee
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(ee) {
    this.CK = ee, this.modelMeshes.attach(ee.model, ee.sceneMirror);
    const Qe = ee.KN;
    this.setClearColour(Qe.clearColor.r, Qe.clearColor.g, Qe.clearColor.b), Qe.draw = () => {
      this.drawFrame(ee, Qe)
    }
  }
  get UK() {
    return !this.refusals.lost && !this.halted
  }
  render(ee) {
    if (this.UK) {
      try {
        this.oae.eT(), ee.KN.render()
      } catch (Qe) {
        throw this.refusals.frameFailed(Qe), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(Qe), this.firstTerrain = null), Qe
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
    var ee, Qe, je, le;
    const Me = [...this.particles.describePendingWork(), ...null !== (ee = null === (Qe = this.sunShadow) || void 0 === Qe ? void 0 : Qe.describePendingWork()) && void 0 !== ee ? ee : []],
      ae = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (je = this.terrain.sceneDepth) && void 0 !== je && je.compiling ? 1 : 0) + (null !== (le = this.terrain.shadowMask) && void 0 !== le && le.compiling ? 1 : 0);
    ae > 0 && Me.push(`${ae} Lite pipelines compiling`);
    const Re = this.terrain.buffersAwaitingVerdict;
    Re > 0 && Me.push(`${Re} Lite terrain buffers awaiting their out-of-memory verdict`);
    const ne = this.resources.texturesLoading;
    return ne > 0 && Me.push(`${ne} Lite textures loading`), Me
  }
  prepareTexture(ee) {
    return null !== this.resources.boundTexture(ee) || this.resources.textureFailed(ee)
  }
  drawFrame(ee, Qe) {
    var je, le, Me, ae, Re, ne, Ye;
    const re = Lr(ee);
    this.camera.copyFromView(re), this.setClearColour(re.clearColour[0], re.clearColour[1], re.clearColour[2]), null === (je = this.sunShadow) || void 0 === je || je.prepare(ee.xi, re.eye, null !== (le = ee.xi.Uw) && void 0 !== le ? le : null), this.shaderPackSky.prepare(re, ee.model.earthSky, ee.model.skyCube, null !== (Me = ee.xi.Uw) && void 0 !== Me ? Me : null), this.terrain.prepare(ee, re), null === (ae = this.terrain.sceneDepth) || void 0 === ae || ae.setPlanes(re.near, re.far), null === (Re = this.terrain.shadowMask) || void 0 === Re || Re.prepare(re), Ar(this.sceneTask), this.meshes.prepare(Qe, re, ee.model.earthSky, null !== (ne = ee.xi.Uw) && void 0 !== ne ? ne : null), this.particles.prepare(re);
    const oe = performance.now();
    this.resources.flushUploads(), null === (Ye = this.sunShadow) || void 0 === Ye || Ye.traceEntities(this.meshes);
    try {
      (0, He.k)(this.engine, this.lastFrameTime > 0 ? oe - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = oe, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(oe), this.firstTerrain = null)
  }
  setClearColour(ee, Qe, je) {
    const le = this.KN.clearColor;
    le.r = ee, le.g = Qe, le.b = je, le.a = 1
  }
}

function xo(ee) {
  const Qe = {};
  for (const je in ee.limits) {
    const le = ee.limits[je];
    "number" === typeof le && (Qe[je] = le)
  }
  return Qe
}
const Eo = "WebGPU device lost while Lite was starting";
async function Vo(ee, Qe) {
  const je = await uo(),
    le = je.info,
    Me = {
      vendor: (null === le || void 0 === le ? void 0 : le.vendor) || "unknown vendor",
      renderer: (null === le || void 0 === le ? void 0 : le.architecture) || "unknown renderer",
      version: (null === le || void 0 === le ? void 0 : le.description) || "unknown version"
    };
  ee.style.background = "black";
  const ae = await Zo(ee, Qe, Qe.bufferSize, je),
    Re = cQ(ae),
    ne = Do(Re);
  try {
    const je = new Xo(await eK(ae, Re, Qe, null), ee, Qe, Me),
      le = ne();
    if (null !== le) {
      const {
        reason: ee,
        message: Qe
      } = le;
      throw Object.assign(new Error(`${Eo} (${ee}): ${Qe}`), {
        fallbackReason: Eo
      })
    }
    return je
  } catch (Ye) {
    throw Re.destroy(), null === ne() ? Ye : (0, ir.g)(Ye, "device")
  }
}
async function uo() {
  const ee = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!ee) throw (0, ir.g)(new Error("No WebGPU adapter"), "no_adapter");
  return ee
}
async function Zo(ee, Qe, je, le) {
  let Me;
  try {
    Me = await (0, He.d)(ee, {
      msaaSamples: Qe.Xk ? 4 : 1,
      requiredLimits: xo(le),
      alphaMode: "premultiplied"
    })
  } catch (Re) {
    throw (0, ir.g)(Re, "#47" === (null === (ae = Re) || void 0 === ae ? void 0 : ae.message) ? "no_adapter" : "device")
  }
  var ae;
  return null !== je && (0, He.m)(Me, je.width, je.height), Me
}

function Do(ee) {
  let Qe = null;
  return ee.lost.then((ee => {
    Qe = ee, console.error(`WebGPU device lost (${ee.reason}): ${ee.message}`)
  })), () => Qe
}
async function eK(ee, Qe, je, le) {
  var Me, ae;
  let {
    sceneDepth: Re,
    sunShadow: ne
  } = je;
  const Ye = (0, be.c)(ee),
    re = null !== (Me = null === le || void 0 === le ? void 0 : le.resources) && void 0 !== Me ? Me : new rr(ee, Qe),
    oe = new Ao(Qe),
    Ke = new OY(Qe, re, (ee => function(ee, Qe) {
      for (const le of vQ(ee)) {
        var je;
        if (le._targetSignature === Qe) return null !== (je = le._sceneBG) && void 0 !== je ? je : null
      }
      return null
    }(Ye, ee)), null === le || void 0 === le ? void 0 : le.Ije, null === le || void 0 === le ? void 0 : le.modelMeshes),
    ie = null !== (ae = null === le || void 0 === le ? void 0 : le.particles) && void 0 !== ae ? ae : new bo(Qe, re);
  for (const Ne of function(ee, Qe, je) {
      return [Qe.opaqueRenderable, ee.opaqueRenderable, ee.skyLastRenderable, je.renderable, Qe.transparentRenderable, ee.transparentRenderable, ee.frontRenderable]
    }(Ke, oe, ie)) pQ(Ye, Ne);
  ! function(ee, Qe) {
    ee._prePasses.push({
      execute: ee => (Qe(ee), 0)
    })
  }(Ye, (ee => {
    Ke.encodeEarthSkyLut(ee)
  }));
  const Ae = function(ee) {
    for (const Qe of vQ(ee))
      if ("KN" === Qe.name) return Qe;
    throw new Error("Lite: the scene has no render task named scene")
  }(Ye);
  Re && oe.installSceneDepth(Ae, ee);
  const we = ne ? new Lo(Qe, ne.entities) : null;
  oe.sunShadow = we, we && null !== ne && void 0 !== ne && ne.entities && (oe.shadowMask = new Or(Qe, Ae, ee, oe)), Ke.sunShadow = we;
  const fe = new Pn(Qe, re);
  return oe.shaderPackSky = fe, Ke.shaderPackSky = fe, await (0, be.g)(Ye), {
    engine: ee,
    KN: Ye,
    sceneTask: Ae,
    device: Qe,
    terrain: oe,
    meshes: Ke,
    sunShadow: we,
    shaderPackSky: fe,
    resources: re,
    particles: ie
  }
}
}, 39769: (ee, Qe, je) => {
  je.d(Qe, {
    A: () => ne,
    C: () => Ye,
    E: () => Re,
    F: () => pe,
    J: () => Ne,
    M: () => Pe,
    N: () => me,
    c: () => Me,
    f: () => le,
    i: () => fe,
    l: () => Ae,
    n: () => ce,
    r: () => oe,
    v: () => Ke,
    x: () => ae,
    y: () => re
  });
  const le = 3,
    Me = 0,
    ae = 1,
    Re = 2,
    ne = {
      uniform: 3,
      wA: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    Ye = 10,
    re = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    oe = {
      texture: 14,
      sampler: 15
    },
    Ke = 256,
    ie = "BloxdPackInputs",
    Ae = "bloxdPackInputs",
    we = [{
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
    fe = 80;

  function Ne() {
    const ee = we.map((ee => {
        let {
          name: Qe,
          type: je
        } = ee;
        return `    ${Qe}: ${je},\n`
      })).join(""),
      Qe = `@group(${le})`,
      je = oe;
    return `struct ${ie} {\n${ee}}\n${Qe} @binding(${Me}) var<uniform> ${Ae}: ${ie};\n${Qe} @binding(${je.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Qe} @binding(${je.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function Pe() {
    const ee = new Uint8Array(Ke * Ke * 4);
    for (let Qe = 0; Qe < ee.length; Qe++) {
      let je = Qe ^ Qe >>> 16;
      je = Math.imul(je, 2146121005), je ^= je >>> 15, je = Math.imul(je, 2221713035), ee[Qe] = (je ^ je >>> 16) >>> 24
    }
    return ee
  }

  function me(ee, Qe) {
    const je = new DataView(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, fe),
      [le, Me, ae, Re, ne, Ye] = we;
    je.setFloat32(le.offset, Qe.seconds, !0), je.setUint32(Me.offset, Qe.lit ? 1 : 0, !0);
    for (let re = 0; re < 3; re++) je.setInt32(ae.offset + 4 * re, Qe.renderOffset[re], !0), je.setFloat32(Re.offset + 4 * re, Qe.sunDirection[re], !0), je.setFloat32(ne.offset + 4 * re, Qe.eyePosition[re], !0), je.setFloat32(Ye.offset + 4 * re, Qe.shadowDirection[re], !0)
  }

  function pe(ee) {
    const Qe = new Uint32Array(Math.max(1, ee.length));
    return ee.forEach(((ee, je) => {
      let {
        id: le,
        rotation: Me
      } = ee;
      Qe[je] = 65535 & le | (3 & Me) << 16
    })), Qe
  }
  const ce = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);