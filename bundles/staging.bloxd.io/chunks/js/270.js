export const id = 270;
export const ids = [270];
export const modules = {
  56519: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => is,
      f: () => gs,
      i: () => bs,
      l: () => Fs
    });
    var Ps = qs(40192),
      as = qs(41815),
      Ys = qs(41813);

    function bs(ss, Ms, qs, Ps) {
      const as = Ys.t;
      Ms.fill(0), ss.gravity.toArray(Ms, as.gravity), ss.colorDead.toArray(Ms, as.colorDead), qs[as.ramp] = ss.useRampGradients ? 1 : 0;
      const bs = ss.getColorGradients(),
        gs = ds(ss, bs, "colour", Ps);
      qs[as.colorCount] = gs;
      for (let Ys = 0; Ys < gs; Ys++) {
        var vs;
        const ss = bs[os(bs, Ys)];
        Ms[as.colorPositions + Ys] = ss.gradient, ss.color1.toArray(Ms, as.color1 + 4 * Ys), (null !== (vs = ss.color2) && void 0 !== vs ? vs : ss.color1).toArray(Ms, as.color2 + 4 * Ys)
      }
      const Fs = ss.getVelocityGradients(),
        zs = ds(ss, Fs, "WJ", Ps);
      qs[as.velocityCount] = zs;
      for (let Ys = 0; Ys < zs; Ys++) ts(Ms, as.WJ + 4 * Ys, Fs[os(Fs, Ys)]);
      const Xs = ss.useRampGradients ? ss.getColorRemapGradients() : null,
        Bs = ds(ss, Xs, "colour remap", Ps);
      qs[as.remapCount] = Bs;
      for (let Ys = 0; Ys < Bs; Ys++) ts(Ms, as.remap + 4 * Ys, Xs[os(Xs, Ys)])
    }

    function gs() {
      return {
        key: [],
        texels: new Uint8Array(4 * Ys.k)
      }
    }
    const vs = [];

    function Fs(ss, Ms) {
      return zs(ss, vs), !Ds(vs, Ms.key) && (Ms.key.length = 0, Ms.key.push(...vs), Ms.key.length > 0 && function(ss, Ms) {
        for (let qs = 0; qs < Ys.k; qs++) as.k.GetCurrentGradient(qs / Ys.k, ss, ((ss, Ms, qs) => {
          Ps.Color3.LerpToRef(ss.color, Ms.color, qs, Xs)
        })), Ms[4 * qs] = 255 * Xs.r, Ms[4 * qs + 1] = 255 * Xs.g, Ms[4 * qs + 2] = 255 * Xs.b, Ms[4 * qs + 3] = 255
      }(ss.getRampGradients(), Ms.texels), !0)
    }

    function zs(ss, Ms) {
      Ms.length = 0;
      const qs = ss.useRampGradients ? ss.getRampGradients() : null;
      if (null !== qs && void 0 !== qs && qs.length) {
        Ms.push(qs.length);
        for (const ss of qs) Ms.push(ss.gradient, ss.color.r, ss.color.g, ss.color.b)
      }
    }
    const Xs = new Ps.Color3;

    function ds(ss, Ms, qs, Ps) {
      return Ms ? Ms.length > Ys.c ? (Ps(`particleStops:${qs}`, `GPU particles use the first 2 and last ${Ys.c-2} of more than ${Ys.c} ${qs} gradient stops (${ss.name})`), Ys.c) : Ms.length : 0
    }

    function os(ss, Ms) {
      return Ms < 2 || ss.length <= Ys.c ? Ms : ss.length - Ys.c + Ms
    }
    const Bs = new Float32Array(Ys.o),
      Os = new Uint32Array(Bs.buffer);

    function is(ss, Ms, qs) {
      return bs(ss, Bs, Os, qs), Ms && Ds(Os, Ms) ? null : Os.slice()
    }

    function Ds(ss, Ms) {
      if (ss.length !== Ms.length) return !1;
      for (let qs = 0; qs < ss.length; qs++)
        if (ss[qs] !== Ms[qs]) return !1;
      return !0
    }

    function ts(ss, Ms, qs) {
      var Ps;
      ss[Ms] = qs.gradient, ss[Ms + 1] = qs.factor1, ss[Ms + 2] = null !== (Ps = qs.factor2) && void 0 !== Ps ? Ps : qs.factor1
    }
  },
  44635: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs) {
      const Ps = Ms * Ms * 4,
        as = ss[0].layers,
        Ys = as * (ss.length - 1) + ss[ss.length - 1].layers,
        bs = new Uint8Array(Ys * Ps);
      ss.forEach(((Ms, qs) => {
        const Ys = qs + 1 < ss.length ? Math.min(Ms.layers, as) : Ms.layers;
        bs.set(new Uint8Array(Ms.pixels.buffer, Ms.pixels.byteOffset, Ys * Ps), qs * as * Ps)
      }));
      const gs = Math.max(1, Math.min(Ys, qs || Ys));
      if (gs === Ys) return [{
        pixels: bs,
        layers: Ys
      }];
      const vs = [];
      for (let Fs = 0; Fs < Ys; Fs += gs) {
        const ss = Math.min(Ys, Fs + gs);
        vs.push({
          pixels: bs.slice(Fs * Ps, ss * Ps),
          layers: ss - Fs
        })
      }
      return vs
    }
    qs.d(Ms, {
      d: () => Ps,
      h: () => Ys
    });
    const as = new WeakMap;

    function Ys(ss, Ms, qs) {
      var Ps, Ys;
      const bs = null !== (Ps = as.get(ss)) && void 0 !== Ps ? Ps : new Map;
      as.set(ss, bs);
      const gs = null !== (Ys = bs.get(Ms[0])) && void 0 !== Ys ? Ys : [];
      bs.set(Ms[0], gs);
      const vs = gs.find((ss => ss.urls.length === Ms.length && ss.urls.every(((ss, qs) => ss === Ms[qs]))));
      if (vs) return vs.built;
      const Fs = {
        urls: [...Ms],
        built: qs()
      };
      return gs.push(Fs), Fs.built.catch((() => {
        gs.splice(gs.indexOf(Fs), 1)
      })), Fs.built
    }
  },
  56516: (ss, Ms, qs) => {
    function Ps() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Ms = new Set;
      return (qs, Ps) => {
        Ms.has(qs) || (Ms.add(qs), console.warn(ss + Ps))
      }
    }
    qs.d(Ms, {
      b: () => Ps
    })
  },
  56573: (ss, Ms, qs) => {
    qs.d(Ms, {
      createLiteRendererAsync: () => Nz,
      liteBabylonBackend: () => fs,
      setPipelineFailureHook: () => FM
    });
    var Ps = qs(40192),
      as = qs(40529),
      Ys = qs(40940),
      bs = qs(40253),
      gs = qs(40954);
    class vs extends gs.d {
      constructor() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        super(...Ms), this.color = new Ps.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: Ms[0].kN().getUniqueId(),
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
          needAlphaBlendingForMesh: ss => ss.visibility < 1 || ss.hasVertexAlpha,
          needAlphaTestingForMesh: () => !1,
          dispose: () => {}
        }
      }
      getClassName() {
        return "LinesMesh"
      }
    }
    const Fs = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      zs = ss => 1 << Fs.indexOf(ss),
      Xs = zs("VERTEXCOLOR"),
      ds = zs("INSTANCES"),
      os = zs("THIN_INSTANCES"),
      Bs = zs("INSTANCESCOLOR"),
      Os = zs("FOG"),
      is = zs("LITE_FRONT_LAYER");

    function Ds(ss, Ms, qs, Ps) {
      let as = 0;
      return ss.isVerticesDataPresent("color") && (as |= Xs), "none" !== Ms && (as |= ds), "thin" === Ms && (as |= os, ss.isVerticesDataPresent("instanceColor") && (as |= Bs)), Ps.fogEnabled && ss.applyFog && 0 !== Ps.fogMode && (as |= Os), qs >= 1 && (as |= is), as
    }

    function ts(ss, Ms) {
      ss.updateColor4("color", Ms.color, Ms.alpha)
    }
    var Gs = qs(40883),
      Zs = qs(40341);
    var Us = qs(40267),
      Qs = qs(40215),
      Ws = qs(40868),
      Es = qs(40880),
      cs = qs(40248),
      Ss = qs(40251),
      ps = qs(40260);
    const Hs = Qs.e.GLSL;
    class Ks {
      constructor(ss, Ms) {
        this.name = ss, this.mO = Ms, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.lN = {
          addOnce: ss => {
            this.disposers.push(ss)
          }
        }, this.uniqueId = Ms.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      kN() {
        return this.mO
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
      needAlphaBlendingForMesh(ss) {
        return (0, cs.T)(this.model, ss.visibility, ss.hasVertexAlpha)
      }
      needAlphaTestingForMesh(ss) {
        return (0, cs.W)(this.model, ss.visibility, ss.hasVertexAlpha)
      }
      dispose() {
        (0, Zs.i)(this);
        for (const ss of this.disposers.splice(0)) ss()
      }
      get model() {
        return (0, cs.eb)(this)
      }
    }
    const ns = new WeakSet;

    function Is(ss) {
      return ns.has(ss)
    }

    function ks(ss) {
      ns.add(ss)
    }
    const xs = {
      create: (ss, Ms) => ((0, Us.s)(ss, new Ks(ss.name, Ms)), Ss.c.defines()),
      write: () => {},
      addFeature: (ss, Ms) => {
        const qs = ss.mirror;
        Ms.feature === Es.i && Ms.state.dirLightCount > 0 && (ss.disableLighting = !0, (0, cs.bb)(ss)), "BLOXD_LIGHTING" in Ms.defines && (0, Zs.h)(qs), Ms.feature === Ws.l && ((0, Gs.l)(Ms.state, Hs), function(ss, Ms) {
          const qs = ss.kN().hB();
          setTimeout((() => {
            qs.atlasArrays(Ms.sources).then((qs => {
              (0, Gs.d)(ss, Ms, qs.map((ss => ({
                atlas: ss,
                layers: ss.layers
              }))), qs[0].layerWidth, Hs)
            })).catch((ss => {
              console.error("Failed to build the atlas's texture arrays", ss)
            }))
          }))
        }(qs, Ms.state))
      },
      texture: (ss, Ms, qs) => {
        let {
          data: Ps,
          sets: as
        } = qs;
        var Ys;
        (ks(ss), Ps) && (ss.uvSet = null !== (Ys = null === as || void 0 === as ? void 0 : as.coordinatesIndex) && void 0 !== Ys ? Ys : 0, (0, Us.W)(ss.matrix, null !== as && void 0 !== as ? as : {}))
      },
      cube: ks,
      canvas: (ss, Ms, qs) => {
        let {
          width: Ps,
          height: as,
          mipmaps: Ys,
          samplingMode: bs = ps.k.trilinear,
          hasAlpha: gs = !1,
          wrap: vs = ps.d.clamp
        } = qs;
        const Fs = function(ss) {
            return ss.getContext("2d", {
              willReadFrequently: !0
            }), ss
          }(ss.hB().createCanvas(Ps, as)),
          zs = new ps.n("2d", {
            kind: "canvas",
            width: Ps,
            height: as,
            canvas: Fs
          }, {
            samplingMode: bs,
            wrapU: vs,
            wrapV: vs,
            noMipmap: !Ys,
            invertY: !0
          });
        return zs.hasAlpha = gs, ks(zs), zs
      }
    };
    var Ls = qs(40356),
      Ts = qs(40093);
    class ls {
      constructor(ss, Ms, qs) {
        this.engine = ss, this.clearColor = Ms, this.ambientColor = qs, this.onBeforeRenderObservable = new Ts.d, this.onBeforeCameraRenderObservable = new Ts.d, this.onAfterRenderObservable = new Ts.d, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.DH = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      hB() {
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
      addPendingData(ss) {
        this.pending.push(ss)
      }
      removePendingData(ss) {
        const Ms = this.pending.indexOf(ss); - 1 !== Ms && this.pending.splice(Ms, 1)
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

    function As() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const fs = {
      rYs: As,
      Ozs: (ss, Ms) => {
        const qs = new ls(ss.engine, Ps.c.FromArray(Ms.clearColor), Ps.Color3.FromArray(Ms.ambientColor));
        (0, bs.c)(xs, qs), ss.mO = qs,
          function(ss, Ms) {
            const qs = Object.assign((0, Ls.f)(ss, "camera"), {
              layerMask: 268435455
            });
            ss.model.nodes.setWorldSource(qs.row, ss.model.view.worldMatrix), ss.camera = Ms.activeCamera = qs
          }(ss, qs), (0, as.f)(ss, ((ss, Ms, qs) => (0, Ys.i)(ss, Ms, qs, gs.d)))
      },
      Xzs: () => {},
      setBabylonFog: () => {},
      izs: As,
      Qzs: () => {},
      linesFromArrays: (ss, Ms, qs) => (0, Ys.i)(ss, Ms, qs, vs),
      sJ: () => {},
      Uzs: As
    };
    var Rs = qs(56625),
      ys = qs(56635),
      Cs = qs(56650);
    class es {
      constructor(ss) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const Ms = new Promise((ss => {
          this.refused = ss
        }));
        this.deviceLost = Promise.race([ss, Ms]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(ss) {
        (function(ss) {
          const {
            name: Ms,
            message: qs
          } = null !== ss && void 0 !== ss ? ss : {};
          return "InvalidStateError" === Ms && "string" === typeof qs && qs.startsWith("GPUDevice.")
        })(ss) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: ss.message,
          framesRefused: !0
        }))
      }
    }
    var hs = qs(44635),
      Ns = qs(41822);

    function us(ss) {
      return Math.max(4, 4 * Math.ceil(ss / 4))
    }

    function Vs(ss, Ms, qs, Ps) {
      const as = ss.createBuffer({
        label: Ps,
        size: us(Ms.byteLength),
        usage: qs,
        mappedAtCreation: !0
      });
      return new Uint8Array(as.getMappedRange(), 0, Ms.byteLength).set(new Uint8Array(Ms.buffer, Ms.byteOffset, Ms.byteLength)), as.unmap(), as
    }

    function ws(ss, Ms) {
      return Math.floor(Math.log2(Math.max(ss, Ms))) + 1
    }

    function rs(ss, Ms, qs, Ps, as, Ys) {
      const bs = ss.createTexture({
          label: Ys,
          size: {
            width: qs,
            height: Ps,
            depthOrArrayLayers: as
          },
          format: "rgba8unorm",
          mipLevelCount: ws(qs, Ps),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        gs = (Ms, qs, Ps, Ys) => {
          ss.queue.writeTexture({
            texture: bs,
            mipLevel: qs
          }, Ms, {
            bytesPerRow: 4 * Ps,
            rowsPerImage: Ys
          }, {
            width: Ps,
            height: Ys,
            depthOrArrayLayers: as
          })
        };
      gs(Ms, 0, qs, Ps);
      let vs = 1;
      for (const Fs of function*(ss, Ms, qs, Ps) {
          let as = ss,
            Ys = Ms,
            bs = qs;
          for (; Ys > 1 || bs > 1;) {
            const ss = Math.max(1, Ys >> 1),
              Ms = Math.max(1, bs >> 1),
              qs = new Uint8Array(ss * Ms * Ps * 4),
              gs = 4 * Ys;
            let vs = 0;
            for (let Fs = 0; Fs < Ps; Fs++) {
              const Ps = Fs * gs * bs;
              for (let Fs = 0; Fs < Ms; Fs++) {
                const Ms = Ps + Math.min(2 * Fs, bs - 1) * gs,
                  zs = Ps + Math.min(2 * Fs + 1, bs - 1) * gs;
                for (let Ps = 0; Ps < ss; Ps++) {
                  const ss = 4 * Math.min(2 * Ps, Ys - 1),
                    bs = 4 * Math.min(2 * Ps + 1, Ys - 1);
                  for (let Ps = 0; Ps < 4; Ps++) qs[vs++] = as[Ms + ss + Ps] + as[Ms + bs + Ps] + as[zs + ss + Ps] + as[zs + bs + Ps] + 2 >> 2
                }
              }
            }
            yield {
              data: qs,
              width: ss,
              height: Ms
            }, as = qs, Ys = ss, bs = Ms
          }
        }(Ms, qs, Ps, as)) gs(Fs.data, vs++, Fs.width, Fs.height);
      return bs
    }
    const ms = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function sM(ss) {
      if (ss.startsWith("data:")) {
        const Ms = ss.search(/[;,]/);
        return `data:${Ms>5?ss.slice(5,Ms):""} URL of ${ss.length} characters`
      }
      return ss.length > 80 ? `${ss.slice(0,80)}...` : ss
    }
    async function MM(ss) {
      const Ms = await fetch(ss);
      if (!Ms.ok) throw new Error(`${sM(ss)}: ${Ms.status} ${Ms.statusText}`);
      return createImageBitmap(await Ms.blob(), ms)
    }
    async function qM(ss) {
      const Ms = await MM(ss),
        qs = new OffscreenCanvas(Ms.width, Ms.height),
        Ps = qs.getContext("2d", {
          willReadFrequently: !0
        });
      if (!Ps) throw new Error("No 2D context to decode an image");
      Ps.drawImage(Ms, 0, 0);
      const {
        data: as
      } = Ps.getImageData(0, 0, Ms.width, Ms.height);
      return Ms.close(), {
        pixels: new Uint8Array(as.buffer, as.byteOffset, as.byteLength),
        width: qs.width,
        height: qs.height
      }
    }

    function PM(ss, Ms) {
      return (0, hs.h)(ss, Ms.urls, (async () => {
        const qs = await Promise.all(Ms.urls.map((async (ss, qs) => {
            var Ps, as, Ys, bs, gs;
            return null !== (bs = null !== (as = null === (Ys = Ms.pixels) || void 0 === Ys ? void 0 : Ys[qs]) && void 0 !== as ? as : null, gs = Ms.layerWidth, Ps = null !== bs && void 0 !== bs && bs.byteLength && gs && bs.byteLength % (gs * gs * 4) === 0 ? {
              pixels: bs,
              layerWidth: gs,
              layers: bs.byteLength / (gs * gs * 4)
            } : null) && void 0 !== Ps ? Ps : await async function(ss) {
              const {
                pixels: Ms,
                width: qs
              } = await qM(ss);
              return {
                pixels: Ms,
                layerWidth: qs,
                layers: Ms.byteLength / (qs * qs * 4)
              }
            }(ss)
          }))),
          Ps = qs[0].layerWidth;
        return (0, hs.d)(qs, Ps, ss.limits.maxTextureArrayLayers).map(((qs, as) => {
          let {
            pixels: Ys,
            layers: bs
          } = qs;
          return {
            texture: rs(ss, Ys, Ps, Ps, bs, `atlas-${as}-${sM(Ms.urls[0])}`),
            layerWidth: Ps,
            layers: bs
          }
        }))
      }))
    }
    const aM = new Map([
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
      YM = new Map([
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

    function bM(ss) {
      for (const Ms of (0, Ns.m)(ss))
        if (!YM.has((0, Ns.i)(Ms))) return !1;
      return !0
    }

    function gM(ss) {
      const Ms = YM.get(ss);
      if (!Ms) return null;
      const [qs, Ps, as] = Ms;
      return {
        srcFactor: aM.get(qs),
        dstFactor: aM.get(Ps),
        operation: as
      }
    }
    let vM = null;

    function FM(ss) {
      vM = ss
    }
    const zM = new WeakSet;

    function XM(ss) {
      return zM.has(ss)
    }

    function dM(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var Ys;
      XM(ss) || (null === (Ys = vM) || void 0 === Ys || Ys(Ms, qs, Ps, as))
    }
    class oM {
      constructor(ss) {
        this.resources = ss, this.matrixKey = {
          capacity: 0
        }, this.attributesKey = {
          capacity: 0
        }, this.inputs = Object.create(null);
        for (let Ms = 0; Ms < 4; Ms++) this.inputs[`world${Ms}`] = new JM(this.matrixKey, 16 * Ms, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(ss, Ms) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, ss, !0), Ms && this.resources.vertexBufferCreated(this.attributesKey, Ms, !0)
      }
    }
    class BM extends oM {
      constructor(ss, Ms, qs) {
        super(ss), this.mesh = Ms, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const Ps = this.inputs;
        let as = 0;
        for (const {
            size: bs
          }
          of qs) as += bs;
        for (const {
            name: bs,
            offset: gs,
            size: vs,
            type: Fs
          }
          of qs) Ps[bs] = new JM(this.attributesKey, 4 * gs, 4 * as, vs, !0, Fs);
        this.rowStride = as, ss.Zqs.set(Ms, this);
        const Ys = Ms.isVerticesDataPresent;
        Ms.isVerticesDataPresent = (ss, qs) => ss in Ps || Ys.call(Ms, ss, qs)
      }
      attach(ss, Ms) {
        this.matrices = ss, this.attributes = Ms, this.bind(ss, Ms), this.mirror(ss, ss.length, ss.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      mqs(ss) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, ss ? 64 * ss : void 0)
      }
      sPs() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(ss, Ms) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * ss, 16 * Ms)
      }
      attributeRows(ss, Ms) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, ss * this.rowStride, Ms * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(ss, Ms, qs) {
        const Ps = this.mesh._thinInstanceDataStorage;
        Ps.matrixData = ss, Ps.matrixBufferSize = Ms, Ps.worldMatrices = null, Ps.instancesCount = qs
      }
    }
    class OM extends oM {
      constructor(ss, Ms, qs) {
        var Ps, as, Ys, bs;
        super(ss), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (Ps = null === qs || void 0 === qs ? void 0 : qs.interleavedKinds) && void 0 !== Ps ? Ps : null, this.offsets = null !== (as = null === qs || void 0 === qs ? void 0 : qs.interleavedOffsets) && void 0 !== as ? as : [], this.rowStride = null !== (Ys = null === qs || void 0 === qs ? void 0 : qs.interleavedRowStride) && void 0 !== Ys ? Ys : 0, null === (bs = this.layout) || void 0 === bs || bs.forEach(((ss, Ms) => {
          this.inputs[ss] = new JM(this.attributesKey, 4 * this.offsets[Ms], 4 * this.rowStride, qs.strides[ss])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), ss.batchUploads.set(Ms, this), Ms.lN.addOnce((() => {
          this.release()
        }))
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      get packedMatrices() {
        return this.matrices
      }
      packedRowMesh(ss) {
        const Ms = this.packedBatch;
        return Ms.renderSelf ? 0 === ss ? this.packedSource : Ms.instances[ss - 1] : Ms.instances[ss]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(ss, Ms, qs, Ps) {
        const as = (Ms.renderSelf ? 1 : 0) + Ms.rows.length;
        if (this.frame = Ps, this.count = as, this.packedSource = ss, this.packedBatch = Ms, 0 === as) return;
        if (ss.getWorldMatrix(), 16 * as > this.matrices.length) {
          let ss = this.matrices.length / 16;
          for (; ss < as;) ss *= 2;
          this.matrices = new Float32Array(16 * ss), this.attributes &&= new Float32Array(ss * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let Ys = 0;
        Ms.renderSelf && this.packRow(Ys++, ss, Ms.row, qs);
        for (let bs = 0; bs < Ms.rows.length; bs++) this.packRow(Ys++, Ms.instances[bs], Ms.rows[bs], qs);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * as), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, as * this.rowStride)
      }
      packRow(ss, Ms, qs, Ps) {
        const as = this.matrices;
        if (qs < 0) as.set(Ms.getWorldMatrix().m, 16 * ss);
        else
          for (let Fs = 0; Fs < 16; Fs++) as[16 * ss + Fs] = Ps[16 * qs + Fs];
        const Ys = this.attributes;
        if (!Ys) return;
        const bs = Ms.Gw,
          gs = this.layout;
        for (let Fs = 0; Fs < gs.length; Fs++) {
          var vs;
          const Ms = null !== (vs = bs[gs[Fs]]) && void 0 !== vs ? vs : 0,
            qs = ss * this.rowStride + this.offsets[Fs];
          Ms.toArray ? Ms.toArray(Ys, qs) : Ms.copyToArray ? Ms.copyToArray(Ys, qs) : Ys[qs] = Ms
        }
      }
    }
    class JM {
      constructor(ss, Ms, qs, Ps) {
        let as = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = ss, this.byteOffset = Ms, this.byteStride = qs, this.size = Ps, this.instanced = as, this.type = Ys, this.normalized = bs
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
    const iM = "CANVAS_ALPHA_ONE",
      DM = `override ${iM}: bool = false;`,
      tM = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function GM(ss, Ms, qs) {
      var Ps;
      let as = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tM;
      const bs = null !== (Ps = Ms._colorFormat) && void 0 !== Ps ? Ps : "bgra8unorm",
        gs = as ? 15 : 0;
      return qs ? {
        ...ss,
        targets: [{
          format: bs,
          blend: {
            color: qs,
            alpha: Ys
          },
          writeMask: gs
        }]
      } : {
        ...ss,
        constants: {
          ...ss.constants,
          [iM]: 1
        },
        targets: [{
          format: bs,
          writeMask: gs
        }]
      }
    }

    function ZM(ss, Ms) {
      ss._renderables.push(Ms)
    }

    function UM(ss) {
      return ss._device
    }

    function QM(ss) {
      var Ms, qs;
      return null !== (Ms = null === (qs = ss._frameGraph) || void 0 === qs ? void 0 : qs._tasks) && void 0 !== Ms ? Ms : []
    }

    function WM(ss) {
      return ss._currentEncoder
    }

    function EM(ss) {
      return ss.createBindGroupLayout({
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
    const cM = "greater-equal",
      SM = 2e5,
      pM = 1e5,
      HM = new WeakMap;

    function KM(ss, Ms) {
      let qs = HM.get(ss);
      if (!qs) {
        qs = {
          module: ss.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, HM.set(ss, qs)
      }
      const Ps = `${Ms._colorFormat}|${Ms._depthStencilFormat}|${Ms._sampleCount}`;
      let as = qs.pipelines.get(Ps);
      if (!as) {
        var Ys;
        const {
          module: bs
        } = qs;
        as = ss.createRenderPipeline({
          label: `placeholder ${Ps}`,
          layout: ss.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: bs,
            entryPoint: "v"
          },
          fragment: {
            module: bs,
            entryPoint: "f",
            targets: [{
              format: null !== (Ys = Ms._colorFormat) && void 0 !== Ys ? Ys : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: Ms._depthStencilFormat ? {
            format: Ms._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: Ms._sampleCount
          }
        }), qs.pipelines.set(Ps, as)
      }
      return as
    }

    function nM(ss, Ms, qs) {
      const Ps = Ms.eye,
        as = Ms.viewMatrix;
      ss[0] = Ps[0] + as[2] * qs, ss[1] = Ps[1] + as[6] * qs, ss[2] = Ps[2] + as[10] * qs
    }
    var IM = qs(40994),
      kM = qs(56516),
      xM = qs(40229),
      LM = qs(39036),
      TM = qs(41853);
    const lM = Math.PI,
      AM = lM / 1.95,
      fM = [5e-4 / 94, 125e-7, 5e-4 / 18],
      RM = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((ss => {
        let [Ms, qs] = ss;
        return .434 * lM * Math.pow(2 * lM / Ms, 2) * qs
      }));

    function yM(ss, Ms, qs) {
      const {
        up: Ps,
        mieDirectionalG: as
      } = ss, Ys = 1 - hM(1 - Math.exp(Ms[1] / 45e4), 0, 1), bs = ss.rayleigh - (1 - Ys), gs = Math.hypot(Ms[0], Ms[1], Ms[2]), vs = gs > 0 ? 1 / gs : 0, Fs = qs.sunDir;
      for (let os = 0; os < 3; os++) Fs[os] = Ms[os] * vs;
      const zs = Fs[0] * Ps[0] + Fs[1] * Ps[1] + Fs[2] * Ps[2],
        Xs = 1e3 * Math.max(0, 1 - Math.exp(-(AM - Math.acos(hM(zs, -1, 1))) / 1.5));
      qs.sunE = Xs;
      const ds = .2 * ss.turbidity * 1e-17 * ss.mieCoefficient;
      for (let os = 0; os < 3; os++) {
        const ss = fM[os] * bs,
          Ms = RM[os] * ds,
          Ps = Xs / (ss + Ms);
        qs.inScatterR[os] = ss * Ps, qs.inScatterM[os] = Ms * Ps, qs.extinctionBeta[os] = 8400 * ss + 1250 * Ms
      }
      return qs.sunsetMix = hM(Math.pow(1 - zs, 5), 0, 1), qs.sunDiscE = 19e3 * Xs, qs.mieScale = (1 - as * as) / (4 * lM), qs.mieBase = 1 + as * as, qs.mieSlope = 2 * as, qs
    }
    const CM = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const eM = 1 / function(ss) {
      const {
        A: Ms,
        B: qs,
        C: Ps,
        D: as,
        E: Ys,
        F: bs
      } = CM;
      return (ss * (Ms * ss + Ps * qs) + as * Ys) / (ss * (Ms * ss + qs) + as * bs) - Ys / bs
    }(1e3);

    function hM(ss, Ms, qs) {
      return Math.min(Math.max(ss, Ms), qs)
    }
    const NM = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      uM = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${NM};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      VM = uM.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function wM(ss, Ms) {
      return Ms ? `${Ms}${ss[0].toUpperCase()}${ss.slice(1)}` : ss
    }

    function rM(ss) {
      return uM.replace(new RegExp(`\\b(${VM.join("|")})\\b`, "g"), (Ms => wM(Ms, ss)))
    }

    function jM(ss, Ms, qs) {
      return {
        position: Ms,
        exposure: `${ss}.exposure`,
        turbidity: `${ss}.turbidity`,
        rayleigh: `${ss}.rayleigh`,
        zenithOffset: `${ss}.zenithOffset`,
        tint: qs
      }
    }
    const mM = [128, 64],
      sq = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function Mq(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !Ps;
      const Ys = ss => wM(ss, Ps),
        {
          position: bs,
          exposure: gs,
          turbidity: vs,
          rayleigh: Fs,
          zenithOffset: zs,
          tint: Xs
        } = Ms,
        ds = `let radiance = ${Ys("earthSkyRadiance")}(${Ys("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${zs}), ${ss}.sun, ${ss}.up, ${vs}, ${Fs}, ${ss}.mieStrength, ${ss}.mieFocus));`;
      if (!as) return `\tlet toSky = ${bs} - ${ss}.viewFrom;\n\t${ds}\n\t${qs} = ${Ys("earthSkyColour")}(radiance, ${gs}) * ${Xs};\n`;
      const [os, Bs] = mM, {
        texture: Os,
        sampler: is
      } = !0 === as ? sq : as;
      return `\tlet toSky = ${bs} - ${ss}.viewFrom;\n\tlet cosTheta = dot(toSky, ${ss}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${zs};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${ss}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${Os}, ${is}, (uv * vec2f(${os-1}.0, ${Bs-1}.0) + 0.5) / vec2f(${os}.0, ${Bs}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${Ys("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${ds}\n\t\tlutColour = ${Ys("earthSkyColour")}(radiance, ${gs});\n\t}\n\t${qs} = lutColour * ${Xs};\n`
    }

    function qq(ss, Ms) {
      return `fn ${ss}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${Ms}.y;\n\tlet fogEnd = ${Ms}.z;\n\tlet fogDensity = ${Ms}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${Ms}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${Ms}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${Ms}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var Pq = qs(8346);
    const aq = new Map([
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

    function Yq(ss, Ms) {
      const qs = new Map;
      let Ps = 0;
      const as = [],
        Ys = [],
        bs = [];
      for (const Fs of Ms) {
        var gs, vs;
        const Ms = null !== (gs = Fs.type.trim().split(/\s+/).pop()) && void 0 !== gs ? gs : Fs.type,
          zs = aq.get(Ms);
        if (!zs) throw new Error(`Lite: no uniform layout for ${Fs.name}: ${Fs.type}`);
        const Xs = null !== (vs = Fs.arraySize) && void 0 !== vs ? vs : 0,
          ds = Xs ? 4 : zs.align;
        Ps = Math.ceil(Ps / ds) * ds;
        const os = Xs ? 4 * Math.ceil(zs.floats / 4) : zs.floats;
        if (qs.set(Fs.name, {
            offset: Ps,
            floats: zs.floats,
            arraySize: Xs,
            stride: os
          }), Xs && zs.floats <= 2) {
          const Ms = `${ss}_${bs.length}_strided`;
          Ys.push(`struct ${Ms} {\n\t@size(16) el: ${zs.wgsl},\n}`), bs.push(Fs.name), as.push(`\t@align(16) ${Fs.name}: array<${Ms}, ${Xs}>,`)
        } else Xs ? as.push(`\t@align(16) ${Fs.name}: array<${zs.wgsl}, ${Xs}>,`) : as.push(`\t${Fs.name}: ${zs.wgsl},`);
        Ps += Xs ? os * Xs : zs.floats
      }
      return {
        slots: qs,
        floats: Math.max(4, 4 * Math.ceil(Ps / 4)),
        wgsl: `${Ys.join("\n")}\nstruct ${ss} {\n${as.join("\n")}\n}\n`,
        stridedArrays: bs
      }
    }
    const bq = [{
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
      gq = "BloxdSpSkyUniforms",
      vq = [{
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
      }, ...bq],
      Fq = Yq(gq, [...vq, {
        name: "sunDir",
        type: "vec3"
      }]),
      zq = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      Xq = 0,
      dq = 1,
      oq = 2,
      Bq = "bloxdSpSky",
      Oq = "bloxdSpScatter",
      Jq = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function iq(ss, Ms) {
      const qs = `${LM.f}.lit != 0u`,
        Ps = {
          ...Ms,
          luminance: `${ss}.exposure`,
          turbidity: `${ss}.turbidity`,
          rayleigh: `${ss}.rayleigh`,
          yCameraOffset: `${ss}.zenithOffset.y`,
          fogColour: `${ss}.fogColour`,
          sunOpacity: `${ss}.sunOpacity`,
          moonOpacity: `${ss}.moonOpacity`,
          starOpacity: `${ss}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${ss}.skyLightColour, ${qs})`,
          ambientLightColour: `select(vec3f(1.0), ${ss}.ambientLightColour, ${qs})`
        };
      return `BloxdSkyIn(${Jq.map((ss=>Ps[ss])).join(", ")})`
    }

    function Dq(ss, Ms, qs) {
      const Ps = function(ss, Ms) {
          return {
            position: `${ss}.position`,
            exposure: `${ss}.luminance`,
            turbidity: `${ss}.turbidity`,
            rayleigh: `${ss}.rayleigh`,
            zenithOffset: `vec3f(${Ms}.zenithOffset.x, ${ss}.yCameraOffset, ${Ms}.zenithOffset.z)`,
            tint: `${ss}.tint`
          }
        }("bloxdSpIn", ss),
        as = jM(ss, Ps.position, Ps.tint),
        Ys = Object.keys(Ps).filter((ss => Ps[ss] !== as[ss])).map((ss => `all(vec3f(${Ps[ss]}) == vec3f(${as[ss]}))`)),
        bs = Mq(ss, as, "let bloxdSpPlain", !0 === qs ? "" : Ms, qs);
      return `fn ${Pq.e}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${Ys.join(" && ")}) {\n${bs.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${Mq(ss,Ps,"let bloxdSpColour",Ms)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const tq = "bloxdSpSkyPixel";

    function Gq(ss, Ms) {
      return ss ? `\n\t${tq} = ${Ms};\n` : ""
    }
    const Zq = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${Bq}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${Bq}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${Bq}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${Bq}.cubeLevel;\n`;

    function Uq(ss, Ms) {
      if (!ss) return "";
      const qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!Ms) return `fn ${Pq.e}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${Pq.c}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${qs}`;
      const Ps = LM.c,
        as = LM.q,
        Ys = Bq;
      return `${Fq.wgsl}@group(${Ps}) @binding(${as.lookup}) var ${zq.texture}: texture_2d<f32>;\n@group(${Ps}) @binding(${as.lookupSampler}) var ${zq.sampler}: sampler;\n@group(${Ps}) @binding(${as.uniform}) var<uniform> ${Ys}: ${gq};\n@group(${Ps}) @binding(${as.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${Ps}) @binding(${as.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${tq}: vec2f;\n${rM(Oq)}${qq("bloxdSpSkyFog",`${Ys}.fogInfos`)}\n${Dq(Bq,Oq,zq)}${qs}fn ${Pq.c}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${Ys}.kind == ${dq}.0) {\n${function(ss){return`\t\tlet bloxdSpFrom = ${Bq}.viewFrom - ${Bq}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${Bq}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${Bq}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${iq(Bq,{position:`${Bq}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:tq,tint:`${Bq}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${ss}(bloxdSpIn).colour;\n`}(ss)}\t}\n\tif (${Ys}.kind == ${oq}.0) {\n${Zq}\t}\n\treturn ${Ys}.clear;\n}\n`
    }
    const Qq = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function Wq(ss, Ms) {
      const qs = new Map(Ms),
        Ps = [],
        as = [],
        Ys = () => 0 === as.length || as[as.length - 1].active;
      let bs = null;
      const gs = () => {
        const ss = [...qs].filter((ss => {
            let [, Ms] = ss;
            return !0 !== Ms
          })),
          Ms = ss.map((ss => {
            let [Ms] = ss;
            return Ms
          })).join("|");
        bs = ss.length ? new RegExp(`\\b(${Ms})\\b`, "g") : null
      };
      gs();
      for (const vs of ss.split("\n")) {
        const ss = Qq.exec(vs);
        if (!ss) {
          Ys() && Ps.push(bs ? Eq(vs, bs, qs) : vs);
          continue
        }
        const Ms = ss[1],
          Fs = ss[2].trim();
        if ("ifdef" === Ms || "ifndef" === Ms || "if" === Ms) {
          const ss = Ys(),
            Ps = "if" === Ms ? cq(Fs, qs) : qs.has(Fs) === ("ifdef" === Ms);
          as.push({
            active: ss && Ps,
            parentActive: ss,
            taken: Ps
          })
        } else if ("elif" === Ms || "else" === Ms) {
          const ss = as[as.length - 1];
          if (!ss) throw new Error(`#${Ms} without #if`);
          const Ps = !ss.taken && ("else" === Ms || cq(Fs, qs));
          ss.active = ss.parentActive && Ps, ss.taken = ss.taken || Ps
        } else if ("endif" === Ms) {
          if (!as.pop()) throw new Error("#endif without #if")
        } else if (Ys()) {
          const [ss, ...Ps] = Fs.split(/\s+/);
          "undef" === Ms ? qs.delete(ss) : qs.set(ss, !Ps.length || Ps.join(" ")), gs()
        }
      }
      if (as.length) throw new Error("Unterminated #if");
      return Ps.join("\n")
    }

    function Eq(ss, Ms, qs) {
      return ss.replace(Ms, (ss => {
        const Ms = qs.get(ss);
        return "string" === typeof Ms ? Ms : ss
      }))
    }

    function cq(ss, Ms) {
      var qs;
      const Ps = null !== (qs = ss.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== qs ? qs : [];
      let as = 0;
      const Ys = () => Ps[as],
        bs = () => Ps[as++],
        gs = ss => {
          const qs = /^\d/.test(ss) ? ss : Ms.get(ss);
          return "string" === typeof qs ? parseInt(qs) : Number.NaN
        },
        vs = () => {
          const ss = bs();
          if ("!" === ss) return !vs();
          if ("(" === ss) {
            const ss = zs();
            return bs(), ss
          }
          if ("defined" === ss) {
            const ss = "(" === Ys();
            ss && bs();
            const qs = bs();
            return ss && bs(), Ms.has(qs)
          }
          const qs = Ys();
          if ("==" === qs || "!=" === qs || ">" === qs || "<" === qs || ">=" === qs || "<=" === qs) {
            bs();
            const Ms = gs(ss),
              Ps = gs(bs());
            if (Number.isNaN(Ms) || Number.isNaN(Ps)) return !1;
            switch (qs) {
              case "==":
                return Ms === Ps;
              case "!=":
                return Ms !== Ps;
              case ">":
                return Ms > Ps;
              case "<":
                return Ms < Ps;
              case ">=":
                return Ms >= Ps;
              default:
                return Ms <= Ps
            }
          }
          return Ms.has(ss)
        },
        Fs = () => {
          let ss = vs();
          for (;
            "&&" === Ys();) {
            bs();
            const Ms = vs();
            ss = ss && Ms
          }
          return ss
        },
        zs = () => {
          let ss = Fs();
          for (;
            "||" === Ys();) {
            bs();
            const Ms = Fs();
            ss = ss || Ms
          }
          return ss
        },
        Xs = zs();
      if (as !== Ps.length) throw new Error(`Cannot evaluate #if ${ss}`);
      return Xs
    }
    var Sq = qs(40325),
      pq = qs(40439),
      Hq = qs(40445);
    const Kq = 32,
      nq = [10, 3, 10],
      Iq = [21, 7, 21],
      kq = Iq[0] * Iq[1] * Iq[2],
      xq = 0,
      Lq = 1,
      Tq = 2,
      lq = 3,
      Aq = 64,
      fq = 512,
      Rq = 4 * kq,
      yq = 1536,
      Cq = Rq + kq * yq,
      eq = 1073741824,
      hq = Cq + 1;

    function Nq(ss, Ms) {
      const qs = ss % Ms;
      return qs < 0 ? qs + Ms : qs
    }

    function uq(ss, Ms, qs) {
      return Ps = Nq(ss, Iq[0]), as = Nq(Ms, Iq[1]), Ys = Nq(qs, Iq[2]), Ps + Iq[0] * (as + Iq[1] * Ys);
      var Ps, as, Ys
    }

    function Vq(ss, Ms, qs) {
      return ss + 8 * (Ms + 8 * qs)
    }

    function wq(ss, Ms, qs) {
      return ss + 4 * (Ms + 4 * qs)
    }
    const rq = 65535,
      jq = 0,
      mq = 1,
      sP = 2,
      MP = 3;

    function qP(ss) {
      return Math.ceil(ss * ss / 32)
    }
    const PP = 8192,
      aP = 1 << 18,
      YP = 65536,
      bP = 294912,
      gP = 128,
      vP = 4096,
      FP = 16,
      zP = 16385,
      XP = 81921,
      dP = 147457,
      oP = 4194304;
    const BP = [0, 0, 0],
      OP = [0, 0, 0];

    function JP(ss, Ms, qs, Ps) {
      ! function(ss, Ms, qs) {
        const [Ps, as, Ys] = [ss[0], ss[1], ss[2]];
        let bs, gs, vs;
        Math.abs(as) < .99 ? (bs = Ys, gs = 0, vs = -Ps) : (bs = -as, gs = Ps, vs = 0);
        const Fs = Math.hypot(bs, gs, vs);
        Ms[0] = bs / Fs, Ms[1] = gs / Fs, Ms[2] = vs / Fs, qs[0] = as * Ms[2] - Ys * Ms[1], qs[1] = Ys * Ms[0] - Ps * Ms[2], qs[2] = Ps * Ms[1] - as * Ms[0]
      }(Ps, BP, OP);
      const as = 1 / 32;
      for (const [Ys, bs] of [
          [0, BP],
          [4, OP]
        ]) {
        for (let qs = 0; qs < 3; qs++) ss[Ms + Ys + qs] = bs[qs] * as;
        ss[Ms + Ys + 3] = -(bs[0] * qs[0] + bs[1] * qs[1] + bs[2] * qs[2]) * as
      }
    }
    class iP {
      constructor() {
        this.words = new Uint32Array(dP), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      vX(ss, Ms) {
        this.parts = 0, this.refs = 0, this.view = ss, this.viewAt = Ms;
        const qs = ss[Ms + 1] * ss[Ms + 6] - ss[Ms + 2] * ss[Ms + 5],
          Ps = ss[Ms + 2] * ss[Ms + 4] - ss[Ms] * ss[Ms + 6],
          as = ss[Ms] * ss[Ms + 5] - ss[Ms + 1] * ss[Ms + 4],
          Ys = Math.hypot(qs, Ps, as) || 1;
        this.light[0] = qs / Ys, this.light[1] = Ps / Ys, this.light[2] = as / Ys
      }
      add(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= vP || ! function(ss, Ms, qs) {
            const Ps = ss[Ms],
              as = ss[Ms + 1],
              Ys = ss[Ms + 2],
              bs = ss[Ms + 3],
              gs = ss[Ms + 4],
              vs = ss[Ms + 5],
              Fs = ss[Ms + 6],
              zs = ss[Ms + 7],
              Xs = ss[Ms + 8],
              ds = ss[Ms + 9],
              os = ss[Ms + 10],
              Bs = ss[Ms + 11],
              Os = ss[Ms + 12],
              is = ss[Ms + 13],
              Ds = ss[Ms + 14],
              ts = ss[Ms + 15],
              Gs = Ps * vs - as * gs,
              Zs = Ps * Fs - Ys * gs,
              Us = Ps * zs - bs * gs,
              Qs = as * Fs - Ys * vs,
              Ws = as * zs - bs * vs,
              Es = Ys * zs - bs * Fs,
              cs = Xs * is - ds * Os,
              Ss = Xs * Ds - os * Os,
              ps = Xs * ts - Bs * Os,
              Hs = ds * Ds - os * is,
              Ks = ds * ts - Bs * is,
              ns = os * ts - Bs * Ds,
              Is = Gs * ns - Zs * Ks + Us * Hs + Qs * ps - Ws * Ss + Es * cs;
            if (!(Math.abs(Is) > 1e-12)) return !1;
            const ks = 1 / Is;
            return qs[0] = (vs * ns - Fs * Ks + zs * Hs) * ks, qs[1] = (Ys * Ks - as * ns - bs * Hs) * ks, qs[2] = (is * Es - Ds * Ws + ts * Qs) * ks, qs[3] = (os * Ws - ds * Es - Bs * Qs) * ks, qs[4] = (Fs * ps - gs * ns - zs * Ss) * ks, qs[5] = (Ps * ns - Ys * ps + bs * Ss) * ks, qs[6] = (Ds * Us - Os * Es - ts * Zs) * ks, qs[7] = (Xs * Es - os * Us + Bs * Zs) * ks, qs[8] = (gs * Ks - vs * ps + zs * cs) * ks, qs[9] = (as * ps - Ps * Ks - bs * cs) * ks, qs[10] = (Os * Ws - is * Us + ts * Gs) * ks, qs[11] = (ds * Us - Xs * Ws - Bs * Gs) * ks, qs[12] = (vs * Ss - gs * Hs - Fs * cs) * ks, qs[13] = (Ps * Hs - as * Ss + Ys * cs) * ks, qs[14] = (is * Zs - Os * Qs - Ds * Gs) * ks, qs[15] = (Xs * Qs - ds * Zs + os * Gs) * ks, !0
          }(Ms, qs, this.inverse)) return;
        const {
          view: Ps,
          viewAt: as
        } = this, Ys = qs;
        let bs = 1 / 0,
          gs = 1 / 0,
          vs = -1 / 0,
          Fs = -1 / 0,
          zs = -1 / 0;
        const [Xs, ds, os] = this.light;
        for (let Us = 0; Us < 8; Us++) {
          const qs = 1 & Us ? ss.hi[0] : ss.lo[0],
            Bs = 2 & Us ? ss.hi[1] : ss.lo[1],
            Os = 4 & Us ? ss.hi[2] : ss.lo[2],
            is = qs * Ms[Ys] + Bs * Ms[Ys + 4] + Os * Ms[Ys + 8] + Ms[Ys + 12],
            Ds = qs * Ms[Ys + 1] + Bs * Ms[Ys + 5] + Os * Ms[Ys + 9] + Ms[Ys + 13],
            ts = qs * Ms[Ys + 2] + Bs * Ms[Ys + 6] + Os * Ms[Ys + 10] + Ms[Ys + 14],
            Gs = Ps[as] * is + Ps[as + 1] * Ds + Ps[as + 2] * ts + Ps[as + 3],
            Zs = Ps[as + 4] * is + Ps[as + 5] * Ds + Ps[as + 6] * ts + Ps[as + 7];
          bs = Math.min(bs, Gs), gs = Math.min(gs, Zs), vs = Math.max(vs, Gs), Fs = Math.max(Fs, Zs), zs = Math.max(zs, Xs * is + ds * Ds + os * ts)
        }
        if (vs < -1 || Fs < -1 || bs >= 1 || gs >= 1) return;
        const Bs = this.parts++,
          Os = this.rects;
        Os[4 * Bs] = DP(bs), Os[4 * Bs + 1] = DP(gs), Os[4 * Bs + 2] = DP(vs), Os[4 * Bs + 3] = DP(Fs);
        const is = this.inverse,
          {
            cell: Ds,
            dims: ts,
            lo: Gs
          } = ss,
          Zs = XP + Bs * FP;
        for (let Us = 0; Us < 3; Us++) this.floats[Zs + 4 * Us] = is[Us] / Ds, this.floats[Zs + 4 * Us + 1] = is[4 + Us] / Ds, this.floats[Zs + 4 * Us + 2] = is[8 + Us] / Ds, this.floats[Zs + 4 * Us + 3] = (is[12 + Us] - Gs[Us]) / Ds;
        this.words[Zs + 12] = ss.at, this.floats[Zs + 13] = zs + .001 * (1 + Math.abs(zs)), this.words[Zs + 14] = ts[0] | ts[1] << 8 | ts[2] << 16
      }
      finish() {
        const ss = gP,
          {
            counts: Ms,
            rects: qs,
            words: Ps
          } = this;
        Ms.fill(0);
        let as = 0,
          Ys = 0;
        for (; Ys < this.parts; Ys++) {
          const Ps = 4 * Ys,
            bs = (qs[Ps + 2] - qs[Ps] + 1) * (qs[Ps + 3] - qs[Ps + 1] + 1);
          if (as + bs > 65536) break;
          as += bs;
          for (let as = qs[Ps + 1]; as <= qs[Ps + 3]; as++)
            for (let Ys = qs[Ps]; Ys <= qs[Ps + 2]; Ys++) Ms[as * ss + Ys]++
        }
        let bs = 0;
        for (let vs = 0; vs < 16384; vs++) Ps[vs] = bs, bs += Ms[vs], Ms[vs] = Ps[vs];
        Ps[16384] = bs;
        for (let vs = 0; vs < Ys; vs++) {
          const as = 4 * vs;
          for (let Ys = qs[as + 1]; Ys <= qs[as + 3]; Ys++)
            for (let bs = qs[as]; bs <= qs[as + 2]; bs++) Ps[zP + Ms[Ys * ss + bs]++] = vs
        }
        const gs = this.floats;
        for (let vs = 0; vs < 16384; vs++) {
          const ss = zP + Ps[vs],
            Ms = ss + Math.min(Ps[vs + 1] - Ps[vs], 64);
          for (let qs = ss + 1; qs < Ms; qs++) {
            const Ms = Ps[qs],
              as = gs[81934 + Ms * FP];
            let Ys = qs - 1;
            for (; Ys >= ss && gs[81934 + Ps[Ys] * FP] < as; Ys--) Ps[Ys + 1] = Ps[Ys];
            Ps[Ys + 1] = Ms
          }
        }
        this.refs = as
      }
    }

    function DP(ss) {
      return Math.min(127, Math.max(0, Math.floor((.5 * ss + .5) * gP)))
    }

    function tP(ss, Ms, qs, Ps, as) {
      for (let Ys = 0; Ys < 4; Ys++)
        for (let bs = 0; bs < 4; bs++) as[4 * Ys + bs] = ss[Ms + 4 * Ys] * qs[Ps + bs] + ss[Ms + 4 * Ys + 1] * qs[Ps + 4 + bs] + ss[Ms + 4 * Ys + 2] * qs[Ps + 8 + bs] + ss[Ms + 4 * Ys + 3] * qs[Ps + 12 + bs]
    }

    function GP(ss, Ms, qs, Ps, as) {
      const Ys = ss[0] - Ms,
        bs = ss[1] - qs,
        gs = ss[2] - Ps,
        vs = ss[3] - Ms,
        Fs = ss[4] - qs,
        zs = ss[5] - Ps,
        Xs = ss[6] - Ms,
        ds = ss[7] - qs,
        os = ss[8] - Ps;
      if (Math.min(Ys, vs, Xs) > as || Math.max(Ys, vs, Xs) < -as) return !1;
      if (Math.min(bs, Fs, ds) > as || Math.max(bs, Fs, ds) < -as) return !1;
      if (Math.min(gs, zs, os) > as || Math.max(gs, zs, os) < -as) return !1;
      const Bs = vs - Ys,
        Os = Fs - bs,
        is = zs - gs,
        Ds = Xs - vs,
        ts = ds - Fs,
        Gs = os - zs,
        Zs = Os * Gs - is * ts,
        Us = is * Ds - Bs * Gs,
        Qs = Bs * ts - Os * Ds;
      if (Math.abs(Zs * Ys + Us * bs + Qs * gs) > as * (Math.abs(Zs) + Math.abs(Us) + Math.abs(Qs))) return !1;
      const Ws = [Bs, Os, is, Ds, ts, Gs, Ys - Xs, bs - ds, gs - os];
      for (let Es = 0; Es < 3; Es++) {
        const ss = Ws[3 * Es],
          Ms = Ws[3 * Es + 1],
          qs = Ws[3 * Es + 2];
        for (let Ps = 0; Ps < 3; Ps++) {
          const Bs = 0 === Ps ? 0 : 1 === Ps ? qs : -Ms,
            Os = 0 === Ps ? -qs : 1 === Ps ? 0 : ss,
            is = 0 === Ps ? Ms : 1 === Ps ? -ss : 0,
            Ds = Bs * Ys + Os * bs + is * gs,
            ts = Bs * vs + Os * Fs + is * zs,
            Gs = Bs * Xs + Os * ds + is * os,
            Zs = as * (Math.abs(Bs) + Math.abs(Os) + Math.abs(is));
          if (Math.min(Ds, ts, Gs) > Zs || Math.max(Ds, ts, Gs) < -Zs) return !1
        }
      }
      return !0
    }
    const ZP = new Float32Array(1);
    new Uint32Array(ZP.buffer);
    var UP = qs(41868);

    function QP(ss) {
      const [Ms, qs, Ps] = UP.n;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${ss.group}) @binding(${ss.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${Ms-1}, ${qs-1}, ${Ps-1});\n}\n`
    }

    function WP(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [as, Ys, bs] = Iq, [gs, vs, Fs] = nq, zs = Math.log2(Kq), Xs = Ps ? "var<private> bloxdSpCrossed: bool;\n" : "", ds = Ps ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${ss.group}) @binding(${ss.Vd}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${ss.group}) @binding(${ss.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${qs?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${Xs}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${mq}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${sP}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${qs?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${MP}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${as}, ${Ys}, ${bs});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${as} * (s.y + ${Ys} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${gs}, ${vs}, ${Fs}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${zs}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${lq}u) {\n\t\treturn named && state == ${Tq}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${Rq}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${Cq}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${Ms?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${Ms?`\t\tif (exits && step > 0 && step % ${SP} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${zs}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${xq}u || kind == ${Lq}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${Tq}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${Rq}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${ds}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const EP = {
      group: 0,
      uniform: 0,
      Vd: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function cP() {
      const ss = EP;
      return `${QP(ss)}${WP(ss,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${UP.c}>,\n}\n@group(${ss.group}) @binding(${ss.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${ss.group}) @binding(${ss.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${UP.i})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${UP.c}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${UP.g}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const SP = 2;
    const pP = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function HP(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const Ps = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${Ms.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        as = "trace" === qs || "lit" === qs,
        Ys = "maskEdge" === qs ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        bs = as ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${Ms.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${Ms.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===qs?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${Ys};\n`,
        gs = ss.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${as?function(){const[ss,Ms,qs]=UP.n;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${ss}.0, ${Ms}.0, ${qs}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${bs}}\n` : "",
        vs = ss.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${Ms.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${Ms.renderOffset});\n}\n${function(ss){const[Ms,qs,Ps]=UP.n;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${Ms}.0, ${qs}.0, ${Ps}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${ss.eyePosition} - vec3f(bloxdSpLo - ${ss.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${ss.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(Ms)}` : "";
      return `${Ps}${gs}${vs}`
    }
    const KP = "bloxdSpOwnTexture";

    function nP(ss) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${ss.texture}) - 1u)))`
    }
    const IP = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((ss => {
        const Ms = (ss, Ms) => 0 === ss ? `-bloxdSpStep.${Ms}` : 1 === ss ? "0.0" : `bloxdSpStep.${Ms}`;
        return `vec2f(${Ms(ss%3,"x")}, ${Ms(Math.floor(ss/3),"y")})`
      })),
      kP = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const xP = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${IM.f.map((ss=>{let[Ms,qs]=ss;return`\tbloxdSpOut.${Ms} = (bloxdSpWord & ${qs}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function LP(ss) {
      return `bloxdSpFlags(${ss})`
    }
    const TP = `${LM.f}.eyePosition`;

    function lP(ss, Ms, qs, Ps, as) {
      const Ys = ss.indexOf(Ms);
      if (Ys < 0 || ss.indexOf(Ms, Ys + 1) >= 0) throw new Error(`Lite's ${as} program changed at the shader pack ${Ps} hook: ${Ys<0?"no":"more than one"} anchor (lite/${as}ShaderPack.ts)`);
      return ss.slice(0, Ys) + qs + ss.slice(Ys + Ms.length)
    }

    function AP(ss) {
      return ss.sunShadow || ss.airShadow
    }

    function fP(ss, Ms) {
      return Ms && AP(ss)
    }
    const RP = {
      group: LM.c,
      ...LM.u
    };

    function yP(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!AP(ss)) return "";
      if (Ms) {
        const Ms = RP,
          as = "trace" === qs || "lit" === qs;
        let Ys = "";
        ss.sunShadow && (Ys = as ? `${WP(Ms,!0,"lit"===qs)}${Ps=Ms,`@group(${Ps.group}) @binding(${Ps.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${Ps.group}) @binding(${Ps.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(ss, Ms, qs) {
          const Ps = `@group(${ss}) @binding(${Ms}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return qs ? `${Ps}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${pP}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((ss=>`\t{\n\t\tlet o = vec2i(${ss});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : Ps
        }(Ms.group, LM.v, "maskEdge" === qs));
        const bs = {
          shadowDirection: `${LM.f}.shadowDirection`,
          renderOffset: `${LM.f}.renderOffset`,
          eyePosition: `${LM.f}.eyePosition`
        };
        return `${QP(Ms)}${Ys}${function(ss){const[Ms,qs,Ps]=UP.n;return`@group(${ss.group}) @binding(${ss.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${ss.group}) @binding(${ss.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${Ms}.0, ${qs}.0, ${Ps}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(Ms)}${HP(ss,bs,qs)}`
      }
      var Ps;
      return `${ss.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${ss.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function CP(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!Ms) return "";
      const Ys = (bs = "fragmentInputs.vPositionW", gs = ss.sunShadow ? {
        normal: qs,
        flags: Ps
      } : null, `\n\tbloxdSpShadowPosition = ${bs};\n${gs?`\tbloxdSpShadowNormal = normalize(${gs.normal});\n\tbloxdSpShadowEmissive = (${gs.flags} & ${IM.b.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${gs.flags} & ${IM.j}u) != 0u;\n`:""}`);
      var bs, gs;
      return ss.sunShadow && ("mask" === as || "maskEdge" === as) ? `${Ys}${vs="fragmentInputs.position",Fs="maskEdge"===as,`\n\tbloxdSpShadowPixel = vec2i(${vs}.xy);\n${Fs?`\tbloxdSpShadowZ = ${vs}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${vs}.z), dpdy(${vs}.z));\n`:""}`}` : Ys;
      var vs, Fs
    }
    const eP = "bloxdSpTextureRotation",
      hP = "bloxdSpTextureLayers",
      NP = "bloxdSpOwnLayer",
      uP = `@group(${LM.c}) @binding(${LM.z}) var<storage, read> ${hP}: array<u32>;\n`;

    function VP(ss) {
      const Ms = "vertexOutputs.vPackTexture";
      return `\t${Ms} = ${hP}[min(u32(${ss}), arrayLength(&${hP}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${Ms} |= select(0u, 0x80000000u, (${Ms} & 0xffffu) == u32(${ss}) + 1u);\n`:""}`
    }

    function wP(ss) {
      return void 0 !== ss.uv
    }

    function rP(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const qs = function(ss) {
        if (!ss) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (wP(ss)) return function(ss) {
          const {
            texture: Ms,
            cells: qs,
            layers: Ps
          } = ss, as = `textureDimensions(${Ms}, bloxdSpLevel)`, Ys = qs ? `max(vec2u(vec2f(${as}) / ${qs}), vec2u(1u))` : as, bs = qs ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Ys};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${qs}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${qs}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${Ms}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${as} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Ys};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${Ms}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let gs;
          if (qs)
            if (1 === Ps.length) gs = `\treturn bloxdSpOwnTexel(${Ps[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const ss = Ps.length - 1;
              gs = `\tvar bloxdSpColour = bloxdSpOwnTexel(${Ps[ss]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let Ms = ss - 1; Ms >= 0; Ms--) gs += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${Ps[Ms]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              gs += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else gs = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${ss.id?`var<private> ${KP}: u32;\n`:""}${bs}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${nP(ss)};\n\treturn ${Ys};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${ss.id?KP:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${nP(ss)};\n${gs}}\n`
        }(ss);
        const Ms = ss,
          qs = ss => {
            const qs = ss > 0 ? `bloxdSpLayer - ${Ms.layers*ss}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${ss}, ${Ms.sampler}, bloxdSpTurned, ${qs}, round(bloxdSpMipLevel));`
          };
        let Ps = "";
        for (let Ys = 0; Ys < Ms.count - 1; Ys++) Ps += `\tif (bloxdSpLayer < ${Ms.layers*(Ys+1)}u) {\n\t\t${qs(Ys)}\n\t}\n`;
        const as = Ms.ownLayer ? `var<private> ${KP}: u32;\nvar<private> ${NP}: f32;\n` : "";
        return `var<private> ${eP}: u32;\n${as}${uP}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${eP} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${eP} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${eP} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${jP(Ms)}${Ps}\t${qs(Ms.count-1)}\n}\n`
      }(ss);
      return Ms.includes("bloxdTexelNeighbourhood") ? `${qs}${ss&&!wP(ss)?function(ss,Ms,qs){const Ps=IP.map(((ss,Ms)=>`\tlet bloxdSpTurned${Ms} = bloxdSpTurn(bloxdSpUv + ${ss});\n`)),as=(Ms,qs)=>{const Ps=Ms>0?`bloxdSpLayer - ${ss.layers*Ms}u`:"bloxdSpLayer",as=IP.map(((as,Ys)=>`${qs}\ttextureSampleLevel(textureAtlas${Ms}, ${ss.sampler}, bloxdSpTurned${Ys}, ${Ps}, bloxdSpLevel),\n`));return`${qs}return array<vec4f, 9>(\n${as.join("")}${qs});\n`};let Ys="";for(let bs=0;bs<ss.count-1;bs++)Ys+=`\
      tif(bloxdSpLayer < $ {
          ss.layers * (bs + 1)
        }
        u) {
        \
        n$ {
          as(bs, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          qs
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        kP
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        Ps.join("")
      }
      $ {
        Ms
      }
      $ {
        Ys
      }
      $ {
        as(ss.count - 1, "\t")
      }
    }\
    n`}(ss,jP(ss),eP):function(){const ss=IP.map((ss=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      ss
    }, bloxdSpMipLevel), \n`));return`
    $ {
      kP
    }\
    treturn array < vec4f, 9 > (\n$ {
        ss.join("")
      }\
      t);\
    n
  }\
  n`}()}`: qs
}

function jP(ss) {
  if (!ss.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const Ms = ss.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return ss.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${NP}));\n\tif (bloxdSpTextureId != ${KP}) {${Ms.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${Ms}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function mP(ss, Ms, qs) {
  return !!ss.surface && "bloxdDefaultSurface" !== ss.surface && function(ss, Ms) {
    return "liquid" === Ms || !ss
  }(Ms, qs)
}

function sa(ss, Ms) {
  return ss.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${Ms.vertexLocalPosition}, ${LP(Ms.vertexFlags)});\n\t\tlet bloxdSpVertex = ${ss.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function Ma(ss, Ms, qs, Ps, as) {
  if (!ss.surface) return "";
  const Ys = (ss, Ms) => `\n\tlet bloxdSpTexelUV = ${ss};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${Ms}) - 1u));`;
  let bs = "",
    gs = "0u, 0u, vec2f(0.0), 0.0";
  const vs = Ps && wP(Ps) ? Ps : null,
    Fs = Ps && !wP(Ps) ? Ps : null;
  if (vs) {
    bs = `${vs.id?`\n\tlet bloxdSpTexture = ${vs.id};\n\t${KP} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${vs.uv};${Ys(function(ss,Ms){var qs;return`${null!==(qs=ss.levelUv)&&void 0!==qs?qs:ss.cells?`${Ms} / ${ss.cells}`:Ms} * vec2f(textureDimensions(${ss.texture}))`}(vs,"bloxdSpUv"),vs.texture)}`, gs = (vs.id ? `${KP}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (Fs) {
    bs = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${Fs.ownLayer?`\n\t${eP} = (bloxdSpTexture >> 16u) & 3u;\n\t${KP} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${NP} = ${Fs.ownLayer};`:`\n\t${eP} = bloxdSpTexture >> 16u;`}${Ys(`fragmentInputs.vMainUV1 * ${(0,Sq.eb)(Fs.width)}`,"textureAtlas0")}`, gs = `bloxdSpTexture & 0xffffu, ${eP}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const zs = as.overlayColour,
    Xs = zs ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    ds = "bloxdDefaultSurface" !== ss.surface || zs ? `\n\tbaseColor = vec4f(${Xs}, baseColor.a);` : "",
    os = mP(ss, Ms, qs) ? `\n\t${as.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${bs}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${as.alpha}, ${as.enchantTier}, ${as.enchantColour}, ${as.enchantSpeed}, ${null!==zs&&void 0!==zs?zs:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${as.normal}, ${as.localPosition}, ${LP(as.flags)}, ${gs});\n\tlet bloxdSpSurface = ${ss.surface}(bloxdSpSurfaceIn);${ds}${os}\n`
}
const qa = "bloxdSpLightIn";

function Pa(ss, Ms, qs, Ps) {
  if (!ss.light) return "";
  const {
    lambert: as,
    diffuse: Ys,
    emissive: bs,
    ambient: gs,
    fogColour: vs,
    fogAlpha: Fs,
    normal: zs,
    glow: Xs
  } = Ps, ds = [`${Sq.j}.rgb`, `${Sq.j}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", Sq.f], os = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function Bs(ss, Ms) {
    return null === Xs ? ss : `mix(${ss}, ${Ms}, ${Xs})`
  }
  const Os = (Ms ? ds.map(((ss, Ms) => Bs(ss, os[Ms]))) : os).join(", "),
    is = qs ? Bs(as, "0.0") : "0.0";
  return `\tvar ${qa} = BloxdLightIn(vec3f(0.0), ${is}, ${Ys}, ${Bs(bs,"vec3f(1.0)")}, ${gs}, ${Os}, ${vs}, ${Fs}, fragmentInputs.vPositionW, ${zs}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${qa}.litColour = bloxdLitColour(bloxdSpSurface, ${qa});\n`
}

function aa(ss) {
  return ss.light ? `\n\t{\n\t\tlet bloxdSpLight = ${ss.light}(bloxdSpSurface, ${qa});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const Ya = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  ba = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  ga = "\treturn color;\n}",
  va = {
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
const Fa = Object.freeze({});

function za(ss) {
  var Ms;
  return !(null === (Ms = (0, TM.e)(ss)) || void 0 === Ms || !Ms.sceneDepth)
}

function Xa(ss) {
  const Ms = (0, TM.e)(ss);
  return !!Ms && mP(Ms.hooks, Ms.strict, Ms.program)
}

function da(ss) {
  return ss.animated && oa(ss).texel
}

function oa(ss) {
  return (0, TM.b)(ss.packVariant, ss.liquid ? "liquid" : "terrain")
}

function Ba(ss, Ms, qs, Ps) {
  return lP(ss, Ms, qs, Ps, "terrain")
}

function Oa(ss, Ms, qs) {
  let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const Ys = oa(ss),
    {
      hooks: bs
    } = Ys,
    gs = fP(Ys, Ps),
    vs = "edge" === as ? "maskEdge" : "plain" === as ? "mask" : "trace",
    Fs = sa(bs, va);
  Fs && (Ms = Ba(Ms, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${Fs}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const zs = "atlas" === ss.texture ? {
      count: ss.atlasCount,
      layers: ss.atlasLayers,
      width: ss.jMs,
      sampler: "atlasSampler",
      frame: ss.animated ? qs : null,
      ownLayer: da(ss) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    Xs = `${Gq(Ys.sky,"fragmentInputs.position.xy")}${Ys.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${CP(Ys,gs,va.normal,va.flags,vs)}${Ma(bs,Ys.strict,Ys.program,zs,va)}`;
  Xs && (Ms = Ba(Ms, Ya, `${Ya.slice(0,-1)}${Xs}`, "surface"));
  const ds = aa(bs);
  ds && (Ms = Ba(Ms, ba, `${Pa(bs,ss.lighting,ss.dirLightCount>0,va)}${ba}`, "light input"), Ms = Ba(Ms, ga, `${ds.slice(1)}${ga}`, "light"));
  const os = `${Ys.sceneDepth?`@group(${LM.c}) @binding(${LM.n}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${TP};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${yP(Ys,gs,vs)}${Uq(Ys.sky,!0,Ys.stars)}${rP(zs,Ys.code)}`;
  return `${(0,LM.C)()}${os}${xP}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${Ys.code}${Ms}`
}
const Ja = Qs.e.WGSL;

function ia(ss) {
  return void 0 !== ss.packVariant
}
const Da = {
    Wzs: 0,
    Ezs: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  ta = Da.aoLevels + 4,
  Ga = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  Za = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  Ua = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  Qa = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  Wa = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  Ea = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  ca = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  Sa = 0,
  pa = 3,
  Ha = 4,
  Ka = 5,
  na = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${pq.c}, ${pq.c}, corner == 0u || corner == 3u);\n\tlet dv = select(-${pq.c}, ${pq.c}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  Ia = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((ss=>Hq.b>>ss&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const ka = {
  iX: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: ss => `animDataPerTex[${ss}]`
};

function xa(ss, Ms) {
  let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ka;
  return `\n\tlet atlasIdxIn = ${ss};\n\tlet animTick = ${qs.iX};\n\tlet animTickStride = ${qs.stride};\n\tlet numAnimTextures = ${qs.count};\n\t${(0,Ws.h)(Qs.e.WGSL,qs.perTexture)}\n\t${Ms}animLayer;\n`
}

function La(ss) {
  const Ms = (Ms, qs) => {
    const Ps = Ms > 0 ? `fragmentInputs.texAtlasIndex - ${ss.atlasLayers.toFixed(1)} * ${Ms.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${qs?"textureSampleLevel":"textureSample"}(textureAtlas${Ms}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${Ps}))${qs?", atlasLod":""})`
  };
  if (1 === ss.atlasCount) return `baseColor = ${Ms(0,!1)};`;
  let qs = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,Sq.eb)(ss.jMs)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let Ps = 0; Ps < ss.atlasCount; Ps++) {
    const as = ss.atlasLayers * (Ps + 1) - .5;
    qs += `${Ps>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,Sq.eb)(as)}) {\n\t\tbaseColor = ${Ms(Ps,!0)};\n\t}`
  }
  return qs
}

function Ta(ss) {
  return `terrain-${ss.texture}${"atlas"===ss.texture?ss.atlasCount:""}${ss.animated?"-anim":""}${ss.alphaTest?"-test":""}${ss.lighting?"-lit":""}-dir${ss.dirLightCount}${ss.packed?"-packed":""}${ia(ss)?`-sp${ss.packVariant}`:""}${ss.liquid?"-liquid":""}${ss.resting?"-rest":""}`
}

function la(ss) {
  let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const Ps = function(ss) {
    let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const qs = "none" !== ss.texture,
      Ps = "atlas" === ss.texture,
      as = ss.dirLightCount > 0,
      Ys = ia(ss);
    if (ss.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${ss.dirLightCount}`);
    let bs = 1,
      gs = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (Ps) {
      ss.animated && (gs += `@group(2) @binding(${bs++}) var<storage, read> animDataPerTex: array<f32>;\n`), gs += `@group(2) @binding(${bs++}) var atlasSampler: sampler;\n`;
      for (let Ms = 0; Ms < ss.atlasCount; Ms++) gs += `@group(2) @binding(${bs++}) var textureAtlas${Ms}: texture_2d_array<f32>;\n`
    } else "single" === ss.texture && (gs += `@group(2) @binding(${bs++}) var diffuseSamplerSampler: sampler;\n`, gs += `@group(2) @binding(${bs++}) var diffuseSampler: texture_2d<f32>;\n`);
    const vs = function(ss) {
        const Ms = ca,
          qs = "none" !== ss.texture,
          Ps = "atlas" === ss.texture,
          as = ia(ss),
          Ys = ss.dirLightCount > 0;
        return ss.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${qs?"uv: vec2f,":""}\n\t${Ps?"texAtlasIndices: f32,":""}\n\t${ss.lighting?"aPackedLightLevels: f32,":""}\n\t${as?"blockFlagWords: vec2u,":""}\n}\n${na}\n${Ia}\n${"single"===ss.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${qs?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===ss.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${Ps?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${ss.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${as?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${Ys?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${Ms.position}) position: vec3f,\n\t@location(${Ms.normal}) normal: vec4f,\n\t@location(${Ms.color}) color: vec4f,\n\t${qs?`@location(${Ms.uv}) uv: vec2f,`:""}\n\t${ss.lighting?`@location(${Ms.packedLight}) aPackedLightLevels: f32,`:""}\n\t${as?`@location(${Ms.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: Ys ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(ss),
      Fs = `\n${Qa}\n${Za}\n${Ua}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${gs}\n${DM}\n${vs.declarations}\nstruct Varyings {\n\t${"none"===Ms?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${ss.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${as?"@location(5) vTerrainLambert: f32,":""}\n\t${qs?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${Ps?"@location(7) texAtlasIndex: f32,":""}\n\t${ss.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${Ys?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${Ys&&Ps?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${ss.resting?"":(0,Sq.r)(Ja)}\n${Ea}\n\n@vertex\nfn mainVertex(${vs.parameter}) -> Varyings {\n\t${vs.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${Ys?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${IM.b.placed}u;`:""}\n\t${Ys&&Ps?function(ss){return VP("vertexInputs.texAtlasIndices",da(ss)).trim()}(ss):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${ss.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${qs?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${Ps?function(ss){return ss?xa("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(ss.animated):""}\n\t${"single"===ss.texture&&ss.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,Sq.T)(Ja)}\n\t${(0,Sq.E)(Ja,ss.dirLightCount)}\n\t${as?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${ss.resting?"":Wa}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${Ps?La(ss):""}\n\t${"single"===ss.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${qs?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${ss.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${as?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${iM}));\n\t${ia(ss)?(0,Sq.$)(Qs.e.WGSL):(0,Sq.M)(Ja)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      zs = new Set;
    ss.lighting && zs.add("BLOXD_LIGHTING");
    as && zs.add("BLOXD_TERRAIN_DIRECTIONAL");
    return Wq(Fs, new Map([...zs].map((ss => [ss, !0]))))
  }(ss, qs);
  if (!ia(ss)) return Ps;
  const as = Oa(ss, Ps, xa, Ms, qs);
  return "none" === qs ? as : `${as}${function(ss){const Ms="none"!==ss.texture&&ss.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${ss.resting?"":Wa}\n\t${ss.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${Ms&&"atlas"===ss.texture?La(ss):""}\n\t${Ms&&"single"===ss.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${Ms?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${IM.b.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(ss)}`
}
const Aa = [{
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
  fa = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  Ra = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function ya(ss, Ms) {
  return `#if defined(${ss}) && ${ss}DIRECTUV == 0\nvarying v${Ms}UV: vec2f;\n#endif`
}

function Ca(ss, Ms, qs) {
  return `#if defined(${ss}) && ${ss}DIRECTUV == 0\nif (uniforms.v${Ms}Infos.x==0.)\n{vertexOutputs.v${Ms}UV= (uniforms.${qs}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${Ms}UV= (uniforms.${qs}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function ea(ss, Ms, qs) {
  return `#ifdef ${ss}\n#if ${ss}DIRECTUV == 1\n#define v${Ms}UV vMainUV1\n#elif ${ss}DIRECTUV == 2\n#define v${Ms}UV vMainUV2\n#else\nvarying v${Ms}UV: vec2f;\n#endif\nvar ${qs}SamplerSampler: sampler;\nvar ${qs}Sampler: texture_2d<f32>;\n#endif`
}
const ha = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  Na = 256,
  ua = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  Va = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  wa = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  ra = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  ja = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  ma = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  sY = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  MY = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Va}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${ya("OPACITY","Opacity")}\n${ya("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${sY}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${wa}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${Ca("OPACITY","Opacity","opacity")}\n${Ca("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${ra}\n#define CUSTOM_VERTEX_MAIN_END\n${ja}\n}\n`;
const qY = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${ea("OPACITY","Opacity","opacity")}\n${ea("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${sY}\n${ma}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((ss,Ms)=>function(ss){const Ms=`
frame.lights[LITE_LIGHT$ {
    ss
  }
  _SLOT] `;return`
#ifdef LIGHT$ {
  ss
}\
nvar diffuse$ {
  ss
}: vec4f = $ {
  Ms
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  ss
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  Ms
}.vLightData, diffuse$ {
  ss
}.rgb, $ {
  Ms
}.vLightSpecular.rgb, diffuse$ {
  ss
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(Ms))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, PY = /^([gimus]+)!/, aY = new Set;

function YY(ss) {
  aY.has(ss) || (aY.add(ss), console.warn(`Lite: no place for plugin code at ${ss} in the standard shader: it is left out`))
}

function bY(ss, Ms) {
  let qs = ss;
  const Ps = new Map;
  for (const [Ys, bs] of Ms) {
    var as;
    Ps.set(Ys, `${null!==(as=Ps.get(Ys))&&void 0!==as?as:""}${bs}\n`)
  }
  for (const [Ys, bs] of Ps) {
    if (!Ys.startsWith("!")) {
      const ss = `#define ${Ys}`;
      if (!qs.includes(ss)) {
        YY(Ys);
        continue
      }
      qs = qs.replace(ss, (() => `\n${bs}\n${ss}`));
      continue
    }
    let ss = Ys.substring(1),
      Ms = "g";
    if (ss.startsWith("!")) Ms = "", ss = ss.substring(1);
    else {
      const qs = PY.exec(ss);
      qs && (Ms = qs[1], ss = ss.substring(Ms.length + 1))
    }
    const Ps = new RegExp(ss, Ms.includes("g") ? Ms : `${Ms}g`);
    let as = Ps.exec(qs);
    for (as || YY(Ys); as;) {
      const ss = as,
        Ms = bs.replace(/\$(\d+)/g, ((Ms, qs) => Number(qs) < ss.length ? ss[Number(qs)] : ""));
      qs = qs.substring(0, ss.index) + Ms + qs.substring(ss.index + ss[0].length), Ps.lastIndex = ss.index + Ms.length, as = Ps.exec(qs)
    }
  }
  return qs
}
const gY = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  vY = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  FY = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function zY(ss) {
  const Ms = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let qs = ss.replace(gY, ((ss, qs, Ps, as, Ys, bs) => ("attribute" === qs ? Ms.attributes.push({
    name: Ys,
    type: bs
  }) : void 0 === qs ? Ms.varyings.push({
    name: Ys,
    type: bs,
    interpolation: dY(bs, Ps, as)
  }) : Ms.uniforms.push({
    name: Ys,
    type: XY(bs)
  }), "")));
  return qs = qs.replace(vY, ((ss, qs) => (Ms.samplers.add(qs), ""))), qs = qs.replace(FY, ((ss, qs, Ps) => (Ms.textures.push({
    name: qs,
    type: Ps
  }), ""))), Ms.body = qs, Ms
}

function XY(ss) {
  const Ms = ss.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    qs = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(Ms);
  if (!qs) throw new Error(`Lite: unsupported uniform type ${ss}`);
  return qs
}

function dY(ss, Ms, qs) {
  return void 0 === Ms && void 0 === qs ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(ss.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === Ms ? "@interpolate(flat) " : `@interpolate(${null!==Ms&&void 0!==Ms?Ms:"perspective"}, ${null!==qs&&void 0!==qs?qs:"center"}) `
}

function oY(ss) {
  return iY({
    defines: ss.defines,
    vertex: bY(MY, ss.vertexCode),
    fragment: bY(qY, ss.fragmentCode),
    members: [...Aa, ...ss.defines.has("OPACITY") ? fa : [], ...ss.defines.has("EMISSIVE") ? Ra : [], ...ss.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function BY(ss) {
  const Ms = ss.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (Ms === ss) throw new Error("Lite: fragment main has no return");
  return Ms
}
const OY = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Va}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${wa}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${ra}\n${ja}\n}\n`,
  JY = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${ma}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function iY(ss) {
  const Ms = ss.defines,
    qs = zY(Wq(ss.vertex, Ms)),
    Ps = zY(Wq(ss.fragment, Ms)),
    as = new Map;
  for (const Gs of [...qs.varyings, ...Ps.varyings]) as.has(Gs.name) || as.set(Gs.name, Gs);
  const Ys = [...as.values()].map(((ss, Ms) => `\t@location(${Ms}) ${ss.interpolation}${ss.name}: ${ss.type},`)),
    bs = [...ss.members];
  for (const Gs of [...qs.uniforms, ...Ps.uniforms]) bs.some((ss => ss.name === Gs.name)) || bs.push(Gs);
  const gs = Yq(ss.structName, bs),
    vs = [],
    Fs = [];
  let zs = 1;
  const Xs = new Set;
  for (const Gs of [...qs.textures, ...Ps.textures]) {
    if (Xs.has(Gs.name)) continue;
    Xs.add(Gs.name);
    const ss = `${Gs.name}Sampler`,
      Ms = zs++,
      qs = zs++,
      Ps = Gs.type.startsWith("texture_2d_array") ? "2d-array" : Gs.type.startsWith("texture_cube") ? "cube" : "2d";
    vs.push({
      name: Gs.name,
      binding: Ms,
      samplerBinding: qs,
      dimension: Ps
    }), Fs.push(`@group(2) @binding(${Ms}) var ${Gs.name}: ${Gs.type};`), Fs.push(`@group(2) @binding(${qs}) var ${ss}: sampler;`)
  }
  for (const Gs of [...qs.samplers, ...Ps.samplers])
    if (!Xs.has(Gs.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${Gs} has no texture`);
  const ds = [Qa, ua, gs.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${ss.structName};`, ...Fs].join("\n"),
    os = qs.attributes,
    Bs = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...qs.attributes.map(((ss, Ms) => `\t@location(${Ms}) ${ss.name}: ${ss.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    Os = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...Ys, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    is = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...Ps.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...Ys, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", DM, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${iM}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    Ds = ss => {
      for (const Ms of gs.stridedArrays) ss = ss.replace(new RegExp(`\\b${Ms}\\s*\\[(.*?)\\]`, "g"), `${Ms}[$1].el`);
      return ss
    };
  return {
    vertex: `${ds}\n${Bs}\n${Os}\n${Ds(qs.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${ds}\n${is}\n${BY((ts=Ds(Ps.body),ts.includes("fragmentInputs.position")?ts.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):ts))}`,
    attributes: os,
    material: gs,
    textures: vs
  };
  var ts
}
const DY = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  tY = ss => ({
    name: ss,
    type: "vec3"
  }),
  GY = ss => ({
    name: ss,
    type: "float"
  }),
  ZY = [tY("viewFrom"), GY("exposureScale"), tY("zenithOffset"), GY("fogOn"), tY("up"), GY("ditherOn"), tY("sun"), GY("turbidity"), tY("tint"), GY("rayleigh"), tY("sunDir"), GY("mieStrength"), tY("inScatterR"), GY("mieFocus"), tY("inScatterM"), GY("sunE"), tY("extinctionBeta"), GY("sunsetMix"), GY("mieScale"), GY("mieBase"), GY("mieSlope"), GY("sunDiscE"), GY("exposure")],
  UY = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  QY = Yq("EarthSkyUniforms", [...ZY, GY("stars")]),
  WY = Yq("EarthSkyUniforms", [...ZY, ...bq]),
  EY = "starsCovered",
  cY = "EARTH_SKY_GATE_OPEN",
  SY = Yq("EarthSkyUniforms", [...ZY, GY(EY), ...bq]),
  pY = "cone",
  HY = {
    name: pY,
    type: "vec4",
    arraySize: 2
  },
  KY = Yq("EarthSkyUniforms", [...ZY, GY(EY), ...bq, HY]),
  nY = Yq("EarthSkyUniforms", [...ZY, GY("stars"), HY]),
  [IY, kY, xY, LY] = ["input.position.x", "input.position.y", `sky.${pY}[0]`, `sky.${pY}[1]`],
  TY = `dot(${LY}.yzw, vec3f(${IY}, ${kY}, 1.0))`,
  lY = `${TY} * abs(${TY}) > ${IY} * (${xY}.x * ${IY} + ${xY}.y * ${kY} + ${xY}.w) + ${kY} * (${xY}.z * ${kY} + ${LY}.x) + 1.0`;

function AY(ss) {
  return `${Qa}\n${ua}\n${ss.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const fY = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${DY.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  RY = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  yY = Object.entries(CM).map((ss => {
    let [Ms, qs] = ss;
    return `const TONE_${Ms}: f32 = ${qs};`
  })).join(" "),
  CY = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  eY = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  hY = `@group(2) @binding(${eY.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${eY.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function NY(ss, Ms) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${NM};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${ss};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${Ms};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function uY() {
  const [ss, Ms] = mM;
  return `${QY.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${RY}\n${yY}\n${CY}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${NY("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${ss-1}.0, ${Ms-1}.0))) * ${eM}, 1.0);\n}\n`
}
const VY = `@group(2) @binding(${UY.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${UY.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  wY = `override ${cY}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function rY(ss, Ms) {
  let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${DM}\n${Ms?VY:""}${RY}\n${hY}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${yY}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${CY}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${NY("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${eM};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${qq("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${ss}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===Ms?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${iM}) { colour.a = ${qs}; }\n\treturn colour;\n}\n`
}

function jY(ss) {
  return `earthSky-sp${ss}`
}

function mY(ss) {
  let {
    stars: Ms = !0,
    cover: qs = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === ss) {
    const ss = AY(QY),
      qs = Mq("sky", jM("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      Ps = [eY, UY];
    return {
      vertex: ss + fY,
      fragment: ss + rY(qs, Ms ? "add" : "read"),
      attributes: [],
      material: QY,
      textures: Ps
    }
  }
  const Ps = (0, TM.b)(ss, "sky"),
    as = qs ? KY : Ps.stars ? SY : WY,
    Ys = AY(as),
    bs = iq("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    gs = `\tlet skyColour = ${Ps.hooks.light}(${bs}).colour;\n`,
    {
      scattering: vs,
      defaultLight: Fs
    } = {
      scattering: rM(Oq),
      defaultLight: Dq("sky", Oq, !0)
    },
    zs = Ps.stars ? wY : "",
    Xs = `${cY} && sky.${EY} != 0.0`,
    ds = qs ? `(${Xs}) || ${lY}` : Xs,
    os = Ps.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${ds})` : "1.0";
  return {
    vertex: Ys + fY,
    fragment: `${(0,LM.C)()}${vs}${Fs}${zs}${Ps.code}${Ys}${rY(gs,null,os)}`,
    attributes: [],
    material: as,
    textures: [eY]
  }
}

function sb() {
  let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const Ms = ss ? nY : QY,
    qs = AY(Ms);
  return {
    vertex: qs + fY,
    fragment: qs + `${VY}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${ss?`select(1.0, 0.0, ${lY})`:"1.0"});\n}\n`,
    attributes: [],
    material: Ms,
    textures: [UY]
  }
}
const Mb = {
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
class qb {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(ss, Ms, qs, Ps, as) {
    qs !== this.pipeline && (ss.setPipeline(qs), this.pipeline = qs), ss.setBindGroup(1, Ps, [as]);
    const Ys = Ms.material.bindGroup;
    Ys !== this.materialGroup && (ss.setBindGroup(2, Ys), this.materialGroup = Ys);
    const bs = Ms.program.packGroup;
    bs && bs !== this.packGroup && (ss.setBindGroup(LM.c, bs), this.packGroup = bs);
    const {
      vertexBuffers: gs,
      vertexOffsets: vs
    } = this;
    for (let Fs = 0; Fs < Ms.vertexBuffers.length; Fs++) gs[Fs] === Ms.vertexBuffers[Fs] && vs[Fs] === Ms.vertexOffsets[Fs] || (ss.setVertexBuffer(Fs, Ms.vertexBuffers[Fs], Ms.vertexOffsets[Fs]), gs[Fs] = Ms.vertexBuffers[Fs], vs[Fs] = Ms.vertexOffsets[Fs]);
    Ms.indexBuffer && Ms.indexBuffer !== this.indexBuffer && (ss.setIndexBuffer(Ms.indexBuffer, Ms.indexFormat), this.indexBuffer = Ms.indexBuffer)
  }
}
class Pb {
  constructor(ss, Ms, qs, Ps) {
    this.modelMeshes = ss, this.Aqs = Ms, this.maker = qs, this.warnOnce = Ps, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (ss, Ms) => {
      (Ms < -1 || Ms > 1) && this.warnOnce(`group:${Ms}`, `rendering group ${Ms} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(ss) {
    this.collectGroup(ss, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(ss, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(ss, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.Aqs.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(ab), this.transparentDraws.sort(Yb)
  }
  collectGroup(ss, Ms, qs, Ps, as) {
    const Ys = this.modelMeshes.group(Ms),
      bs = this.Aqs.group(Ms),
      gs = 0 === Ms ? null === bs || void 0 === bs ? void 0 : bs.opaque : void 0;
    this.collectList(ss, null === Ys || void 0 === Ys ? void 0 : Ys.opaque, gs || null === bs || void 0 === bs ? void 0 : bs.opaque, Ms, !1, qs, as), gs && (this.Aqs.drawn += this.maker.bundleDraws(ss, gs, Ms)), this.collectList(ss, null === Ys || void 0 === Ys ? void 0 : Ys.alphaTest, void 0, Ms, !1, qs, as), this.collectList(ss, null === Ys || void 0 === Ys ? void 0 : Ys.transparent, null === bs || void 0 === bs ? void 0 : bs.transparent, Ms, !0, Ps, as)
  }
  collectList(ss, Ms, qs, Ps, as, Ys, bs) {
    var gs;
    const vs = Ys.length;
    Ms && this.maker.pushDraws(ss, Ms.units, Ms.units.length, Ps, as, Ys, Ms.rows), qs && (this.Aqs.drawn += this.maker.pushDraws(ss, qs, qs.length, Ps, as, Ys));
    const Fs = as ? null === (gs = this.modelMeshes.group(Ps)) || void 0 === gs ? void 0 : gs.text : void 0;
    Fs && this.maker.pushDraws(ss, Fs.units, Fs.units.length, Ps, !0, Ys, Fs.rows), bs && bb(Ys, vs)
  }
}

function ab(ss, Ms) {
  return ss.program.id - Ms.program.id || ss.material.owner.uniqueId - Ms.material.owner.uniqueId
}

function Yb(ss, Ms) {
  return ss.material.owner.uniqueId - Ms.material.owner.uniqueId
}

function bb(ss, Ms) {
  for (let qs = Ms + 1; qs < ss.length; qs++) {
    const Ps = ss[qs];
    let as = qs - 1;
    for (; as >= Ms && Yb(ss[as], Ps) > 0; as--) ss[as + 1] = ss[as];
    ss[as + 1] = Ps
  }
}
const gb = {};

function vb(ss) {
  return ss.hasThinInstances ? "thin" : ss.czs || ss._userInstancedBuffersStorage ? "instanced" : "none"
}

function Fb(ss, Ms, qs) {
  return ss ? (qs._needUVs = !0, ss.optimizeUVAllocation && (0, ps.J)(ss.matrix) ? (qs[`${Ms}DIRECTUV`] = ss.uvSet + 1, qs[`MAINUV${ss.uvSet+1}`] = !0) : qs[`${Ms}DIRECTUV`] = 0, !0) : (qs[`${Ms}DIRECTUV`] = 0, !1)
}

function zb(ss) {
  const Ms = new Map;
  for (const qs in ss) {
    if (95 === qs.charCodeAt(0)) continue;
    const Ps = ss[qs],
      as = typeof Ps;
    "number" === as || "string" === as ? Ms.set(qs, String(Ps)) : Ps && "function" !== as && Ms.set(qs, !0)
  }
  return Ms
}

function Xb(ss) {
  let Ms = "";
  for (const [qs, Ps] of ss) Ms += !0 === Ps ? `${qs};` : `${qs}=${Ps};`;
  return Ms
}

function db(ss) {
  const Ms = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: qs
    }
    of ss.features)
    for (const ss in qs) Ms[ss] = qs[ss];
  return Ms
}

function ob(ss) {
  const Ms = ss.parts.geometry;
  return null !== Ms && void 0 !== Ms && Ms.live ? Ms : null
}

function Bb(ss) {
  var Ms;
  return null !== (Ms = ob(ss)) && void 0 !== Ms ? Ms : gb
}
class Ob {
  constructor(ss, Ms, qs) {
    let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = ss, this.warnOnce = Ms, this.programWithModel = qs, this.packFailed = Ps, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(ss, Ms, qs, Ps, as) {
    const Ys = Ms.owner;
    let bs = this.drawStates.get(Ms);
    if (!bs) {
      const ss = Ms.parts.materials[Ms.range];
      if (!ss) return this.warnOnce("model", `${qs.name} on ${Ys.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      bs = {
        defines: db(ss),
        model: ss,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: as,
        groupId: Ps,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(Ms, bs)
    }
    if (this.programCurrent(bs, Ms, as, Ps)) return bs.program;
    const {
      model: gs
    } = bs, vs = Bb(Ms), Fs = this.instanceLayout(Ys, as), zs = this.definesBits(Ys);
    if (!this.prepareModelDefines(ss, Ys, gs, bs.defines, Ps, as)) return null;
    bs.instancing = as, bs.groupId = Ps, bs.modelVersion = gs.version, bs.geometry = vs, bs.instanceLayout = Fs, bs.definesBits = zs;
    const Xs = Xb(zb(bs.defines));
    return Xs === bs.definesKey && bs.packVariant === this.modelPackVariant && bs.program && !this.packFailed(bs.program) || (bs.definesKey = Xs, bs.packVariant = this.modelPackVariant, bs.program = this.programWithModel(gs, bs.defines, Xs)), bs.program
  }
  programCurrent(ss, Ms, qs, Ps) {
    return null !== ss.program && !this.packFailed(ss.program) && ss.instancing === qs && ss.groupId === Ps && this.definesHold(ss, Ms, qs)
  }
  definesHold(ss, Ms, qs) {
    return ss.modelVersion === ss.model.version && ss.geometry === Bb(Ms) && ss.instanceLayout === this.instanceLayout(Ms.owner, qs) && ss.definesBits === this.definesBits(Ms.owner) && ss.packVariant === this.modelPackVariant
  }
  modelPackKind(ss) {
    var Ms;
    return 0 === this.modelPackVariant ? null : null !== (Ms = (0, cs.x)(ss, Es.i.name)) && void 0 !== Ms && Ms.active ? "placed" : ss.item ? "item" : ss.lifeform ? "lifeform" : ss.box ? "box" : null
  }
  instanceLayout(ss, Ms) {
    var qs, Ps, as;
    return "thin" === Ms ? null !== (as = this.resources.Zqs.get(ss)) && void 0 !== as ? as : null : "instanced" === Ms && null !== (qs = null === (Ps = ss._userInstancedBuffersStorage) || void 0 === Ps ? void 0 : Ps.interleavedKinds) && void 0 !== qs ? qs : null
  }
  definesBits(ss) {
    const Ms = this.view;
    return (ss.visibility < 1 ? 1 : 0) | (ss.hasVertexAlpha ? 2 : 0) | (ss.applyFog ? 4 : 0) | (ss.useVertexColors ? 8 : 0) | (ss.nonUniformScaling ? 16 : 0) | (Ms.fogEnabled && 0 !== Ms.fogMode ? 32 : 0) | (Ms.lightsEnabled ? 64 : 0) | Ms.lightCount << 7
  }
  prepareLightDefines(ss, Ms, qs) {
    let Ps = 0;
    if (this.view.lightsEnabled && !Ms) {
      const Ms = Math.min(qs, 4);
      for (; Ps < this.view.lightCount && (ss[`LIGHT${Ps}`] = !0, ss[`LITE_LIGHT${Ps}_SLOT`] = Ps, Ps++, ss._needNormals = !0, Ps !== Ms););
    }
    for (let as = Ps; as < 4; as++) ss[`LIGHT${as}`] = !1, ss[`LITE_LIGHT${as}_SLOT`] = void 0
  }
  prepareModelDefines(ss, Ms, qs, Ps, as, Ys) {
    const {
      features: bs
    } = qs;
    Ps._needNormals = !1, Ps._needUVs = !1;
    const gs = this.view;
    this.prepareLightDefines(Ps, qs.disableLighting, qs.maxSimultaneousLights), Ps.MAINUV1 = !1, Ps.MAINUV2 = !1;
    const vs = qs.diffuseTexture;
    vs ? (Ps._needUVs = !0, Ps.DIFFUSE = !0, vs.optimizeUVAllocation && (0, ps.J)(vs.matrix) ? (Ps.DIFFUSEDIRECTUV = vs.uvSet + 1, Ps[`MAINUV${vs.uvSet+1}`] = !0) : Ps.DIFFUSEDIRECTUV = 0, vs.uvSet > 1 && this.warnOnce(`uvset:${qs.name}`, `${qs.name} samples UV set ${vs.uvSet+1}, which is not supported`)) : (Ps.DIFFUSE = !1, Ps.DIFFUSEDIRECTUV = 0);
    const Fs = qs.opacityTexture,
      zs = qs.emissiveTexture;
    Ps.OPACITY = Fb(Fs, "OPACITY", Ps), Ps.OPACITYRGB = null !== Fs && Fs.getAlphaFromRGB, Ps.EMISSIVE = Fb(zs, "EMISSIVE", Ps), (Fs && Fs.uvSet > 1 || zs && zs.uvSet > 1) && this.warnOnce(`uvset:${qs.name}`, `${qs.name} samples a UV set past 2, which is not supported`);
    const Xs = qs.reflectionTexture,
      ds = null !== Xs;
    if (ds) {
      if (!this.resources.boundTexture(Xs)) return !1;
      Ps._needNormals = !0
    }
    Ps.REFLECTION = ds, Ps.REFLECTIONMAP_3D = ds, Ps.REFLECTIONMAP_SKYBOX = ds, Ps.REFLECTIONMAP_OPPOSITEZ = ds && (ss.useRightHandedSystem ? !Xs.invertZ : Xs.invertZ), Ps.ROUGHNESS = ds && qs.roughness > 0, Ps.REFLECTIONOVERALPHA = ds && qs.useReflectionOverAlpha, Ps.LITE_REFLECTION_LUMINANCE = ds && "cube" === Xs.source.kind && Xs.source.luminance, (Ms.skeleton || Ms.morphTargetManager) && this.warnOnce(`skin:${Ms.name}`, `${Ms.name} has bones or morph targets, which are not supported`), Ps.FOG = qs.fogEnabled && Ms.applyFog && gs.fogEnabled && 0 !== gs.fogMode, Ps.NONUNIFORMSCALING = Ms.nonUniformScaling;
    const {
      visibility: os,
      hasVertexAlpha: Bs
    } = Ms;
    Ps.ALPHATEST = (0, cs.W)(qs, os, Bs), Ps.ALPHAFROMDIFFUSE = (0, cs.lb)(qs), Ps.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== qs.transparencyMode, Ps.ALPHABLEND = null === qs.transparencyMode || (0, cs.T)(qs, os, Bs), Ps.PREMULTIPLYALPHA = 7 === qs.alphaMode || 8 === qs.alphaMode, Ps.EMISSIVEASILLUMINATION = qs.useEmissiveAsIllumination, Ps.LINKEMISSIVEWITHDIFFUSE = qs.linkEmissiveWithDiffuse, Ps.TWOSIDEDLIGHTING = !qs.backFaceCulling && qs.twoSidedLighting, Ps.INSTANCES = "none" !== Ys, Ps.THIN_INSTANCES = "thin" === Ys, Ps.LITE_FRONT_LAYER = as >= 1;
    for (const {
        feature: Ws,
        state: Es,
        active: cs
      }
      of bs) {
      var Os, is;
      if (cs) null === (Os = (is = (0, xM.f)(Ws)).prepareDefinesBeforeAttributes) || void 0 === Os || Os.call(is, Es, Ps, ss, Ms)
    }
    this.modelPackKind(qs) && (Ps._needNormals = !0), Ps.NORMAL = Ps._needNormals && Ms.isVerticesDataPresent("normal"), Ps.UV1 = Ps._needUVs && Ms.isVerticesDataPresent("uv"), Ps.UV2 = Ps._needUVs && Ms.isVerticesDataPresent("uv2");
    const Ds = Ms.useVertexColors && Ms.isVerticesDataPresent("color");
    Ps.VERTEXCOLOR = Ds, Ps.VERTEXALPHA = Ms.hasVertexAlpha && Ds, Ps.INSTANCESCOLOR = "none" !== Ys && Ms.isVerticesDataPresent("instanceColor");
    for (const {
        feature: Ws,
        state: Es,
        active: cs
      }
      of bs) {
      var ts, Gs;
      if (cs) null === (ts = (Gs = (0, xM.f)(Ws)).prepareDefines) || void 0 === ts || ts.call(Gs, Es, Ps, ss, Ms, qs)
    }
    const Zs = ss.hB();
    for (const {
        feature: Ws,
        state: Es,
        active: cs
      }
      of bs) {
      var Us, Qs;
      if (cs && !1 === (null === (Us = (Qs = (0, xM.f)(Ws)).isReadyForSubMesh) || void 0 === Us ? void 0 : Us.call(Qs, Es, Ps, ss, Zs))) return !1
    }
    return !0
  }
}

function Jb(ss, Ms, qs) {
  return ss.codeVersion !== Ms.version && function(ss, Ms) {
    const qs = [],
      Ps = [];
    for (const {
        feature: ds,
        state: os,
        active: Bs
      }
      of Ms.features) {
      var as, Ys, bs, gs;
      if (Bs) ib(null === (as = (Ys = (0, xM.f)(ds)).getCustomCode) || void 0 === as ? void 0 : as.call(Ys, os, "vertex", Qs.e.WGSL), qs), ib(null === (bs = (gs = (0, xM.f)(ds)).getCustomCode) || void 0 === bs ? void 0 : bs.call(gs, os, "fragment", Qs.e.WGSL), Ps)
    }
    const vs = [];
    for (const {
        feature: ds,
        state: os
      }
      of Ms.features) {
      var Fs, zs;
      const ss = null === (Fs = (zs = (0, xM.f)(ds)).getUniforms) || void 0 === Fs ? void 0 : Fs.call(zs, os, Qs.e.WGSL);
      for (const Ms of null !== (Xs = null === ss || void 0 === ss ? void 0 : ss.ubo) && void 0 !== Xs ? Xs : []) {
        var Xs;
        Ms.size && Ms.type && vs.push({
          name: Ms.name,
          type: Ms.type,
          arraySize: Ms.arraySize
        })
      }
    }
    ss.vertexCode = qs, ss.fragmentCode = Ps, ss.pluginUniforms = vs, ss.codeKey = JSON.stringify([qs, Ps, vs]), ss.codeVersion = Ms.version
  }(ss, Ms), `${qs}#${ss.codeKey}`
}

function ib(ss, Ms) {
  if (ss)
    for (const qs in ss) ss[qs] && Ms.push([qs, ss[qs]])
}
const Db = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class tb {
  constructor(ss) {
    this.warnOnce = ss, this.states = new Map
  }
  renderState(ss, Ms, qs, Ps) {
    var as;
    let Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      bs = null !== (as = ss.sideOrientation) && void 0 !== as ? as : Ms.sideOrientation;
    Ms._getWorldMatrixDeterminant() < 0 && (bs = 0 === bs ? 1 : 0);
    const gs = "triangle-list" === Ys,
      vs = qs ? ss.alphaMode : 0,
      Fs = (!qs || (0 === vs || ss.forceDepthWrite)) && !ss.disableDepthWrite,
      zs = gs && ss.backFaceCulling ? ss.cullBackFaces ? "back" : "front" : "none",
      Xs = gs && 0 !== bs ? "ccw" : "cw",
      ds = ss.depthFunction,
      os = gs ? ss.zOffset : 0,
      Bs = gs ? ss.zOffsetUnits : 0,
      Os = !ss.disableColorWrite;
    return Ps && Ps.alphaMode === vs && Ps.depthWrite === Fs && Ps.depthFunction === ds && Ps.cullMode === zs && Ps.frontFace === Xs && Ps.zOffset === os && Ps.zOffsetUnits === Bs && Ps.colourWrite === Os && Ps.topology === Ys ? Ps : this.stateFor(vs, Fs, ds, zs, Xs, os, Bs, Os, Ys)
  }
  stateFor(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
    const Fs = `${ss}|${Ms}|${qs}|${Ps}|${as}|${Ys}|${bs}|${gs}|${vs}`;
    let zs = this.states.get(Fs);
    if (!zs) {
      var Xs;
      const ds = ss ? gM(ss) : null;
      ss && !ds && this.warnOnce(`alpha:${ss}`, `alpha mode ${ss} is not supported`), zs = {
        key: Fs,
        alphaMode: ss,
        depthFunction: qs,
        zOffset: Ys,
        zOffsetUnits: bs,
        topology: vs,
        blend: ds,
        depthWrite: Ms,
        depthCompare: qs && null !== (Xs = Db.get(qs)) && void 0 !== Xs ? Xs : null,
        cullMode: Ps,
        frontFace: as,
        depthBias: -bs,
        depthBiasSlopeScale: -Ys,
        colourWrite: gs
      }, this.states.set(Fs, zs)
    }
    return zs
  }
}
var Gb = qs(40354);

function Zb(ss) {
  if (!ss.frozen) return -1;
  let Ms = ss.version;
  for (const {
      feature: qs,
      state: Ps,
      active: as
    }
    of ss.features) {
    if (!as || !qs.bind) continue;
    const ss = (0, xM.f)(qs).uniformsVersion;
    if (!ss) return -1;
    Ms += ss(Ps)
  }
  return Ms
}
class Ub {
  constructor(ss, Ms, qs) {
    this.slots = ss, this.data = Ms, this.textures = qs, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(ss, Ms) {
    this.write4(ss, Ms, 0, 0, 0, 1)
  }
  updateFloat2(ss, Ms, qs) {
    this.write4(ss, Ms, qs, 0, 0, 2)
  }
  updateFloat3(ss, Ms, qs, Ps) {
    this.write4(ss, Ms, qs, Ps, 0, 3)
  }
  updateFloat4(ss, Ms, qs, Ps, as) {
    this.write4(ss, Ms, qs, Ps, as, 4)
  }
  updateVector3(ss, Ms) {
    this.write4(ss, Ms.x, Ms.y, Ms.z, 0, 3)
  }
  updateVector4(ss, Ms) {
    this.write4(ss, Ms.x, Ms.y, Ms.z, Ms.w, 4)
  }
  updateColor3(ss, Ms) {
    this.write4(ss, Ms.r, Ms.g, Ms.b, 0, 3)
  }
  updateColor4(ss, Ms, qs) {
    this.write4(ss, Ms.r, Ms.g, Ms.b, qs, 4)
  }
  updateFloatsFrom(ss, Ms, qs, Ps) {
    const as = this.slots.get(ss);
    if (!as) return;
    const Ys = this.data,
      bs = as.offset;
    for (let gs = 0; gs < Ps; gs++) Ys[bs + gs] = Ms[qs + gs]
  }
  updateFloat3TimesFloats(ss, Ms, qs, Ps) {
    const as = this.slots.get(ss);
    if (!as) return;
    const Ys = this.data,
      bs = as.offset;
    Ys[bs] = Ms[qs] * Ps[0], Ys[bs + 1] = Ms[qs + 1] * Ps[1], Ys[bs + 2] = Ms[qs + 2] * Ps[2]
  }
  jqs(ss, Ms) {
    const qs = this.slots.get(ss);
    qs && this.data.set(Ms.m, qs.offset)
  }
  updateMatrixFloats(ss, Ms) {
    const qs = this.slots.get(ss);
    qs && this.data.set(Ms, qs.offset)
  }
  updateFloatArray(ss, Ms) {
    const qs = this.slots.get(ss);
    if (!qs) return;
    if (!qs.arraySize || qs.stride === qs.floats) return void this.data.set(Ms, qs.offset);
    const Ps = Math.min(Ms.length, qs.floats * qs.arraySize);
    for (let as = 0; as < Ps; as++) this.data[qs.offset + Math.floor(as / qs.floats) * qs.stride + as % qs.floats] = Ms[as]
  }
  updateArray(ss, Ms) {
    this.updateFloatArray(ss, Ms)
  }
  setTexture(ss, Ms) {
    this.textures.set(ss, Ms), this.expected.delete(ss)
  }
  expectTexture(ss) {
    this.textures.set(ss, null), this.expected.add(ss)
  }
  write4(ss, Ms, qs, Ps, as, Ys) {
    const bs = this.slots.get(ss);
    if (!bs) return;
    const gs = this.data,
      vs = bs.offset;
    gs[vs] = Ms, Ys > 1 && (gs[vs + 1] = qs), Ys > 2 && (gs[vs + 2] = Ps), Ys > 3 && (gs[vs + 3] = as)
  }
}

function Qb(ss, Ms) {
  const qs = ha,
    Ps = Gb.j,
    as = ss.lights,
    Ys = Math.min(ss.lightCount, 8);
  for (let bs = 0; bs < Ys; bs++) {
    const ss = qs.lights + bs * qs.lightStride,
      Ys = bs * Gb.d;
    Ms[ss] = as[Ys + Ps.vector], Ms[ss + 1] = as[Ys + Ps.vector + 1], Ms[ss + 2] = as[Ys + Ps.vector + 2], Ms[ss + 3] = as[Ys + Ps.kind] === Gb.g.directional ? 1 : 0, Ms[ss + 4] = as[Ys + Ps.diffuse], Ms[ss + 5] = as[Ys + Ps.diffuse + 1], Ms[ss + 6] = as[Ys + Ps.diffuse + 2], Ms[ss + 7] = as[Ys + Ps.range], Ms[ss + 8] = as[Ys + Ps.specular], Ms[ss + 9] = as[Ys + Ps.specular + 1], Ms[ss + 10] = as[Ys + Ps.specular + 2], Ms[ss + 11] = as[Ys + Ps.range]
  }
  Ms[qs.fogInfos] = ss.fogMode, Ms[qs.fogInfos + 1] = ss.fogStart, Ms[qs.fogInfos + 2] = ss.fogEnd, Ms[qs.fogInfos + 3] = ss.fogDensity, Ms[qs.fogColour] = ss.fogColour[0], Ms[qs.fogColour + 1] = ss.fogColour[1], Ms[qs.fogColour + 2] = ss.fogColour[2], Ms[qs.outputHeight] = ss.renderHeight, Ms[qs.animTick] = ss.animTick, Ms[qs.timeMs] = ss.timeMs
}
class Wb {
  constructor(ss) {
    this.instancesOf = ss
  }
  refreshModelUniforms(ss, Ms, qs, Ps) {
    const as = Zb(qs);
    if (as >= 0 && as === Ms.heldVersion && Ms.textures.get("diffuseSampler") === qs.diffuseTexture && Ms.textures.get("reflectionCubeSampler") === qs.reflectionTexture && Ms.textures.get("opacitySampler") === qs.opacityTexture && Ms.textures.get("emissiveSampler") === qs.emissiveTexture) return !0;
    if (as < 0)
      for (const Ys of this.instancesOf(qs)) Ys.heldVersion = -1;
    return this.writeModelUniforms(ss, Ms, qs, Ps), Ms.heldVersion = as, !1
  }
  writeModelUniforms(ss, Ms, qs, Ps) {
    const {
      ubo: as
    } = Ms, Ys = qs.diffuseTexture, bs = qs.diffuseColor;
    as.updateFloat4("vDiffuseColor", bs[0], bs[1], bs[2], qs.alpha), Ys && (as.updateFloat2("vDiffuseInfos", Ys.uvSet, Ys.level), as.updateMatrixFloats("diffuseMatrix", Ys.matrix)), as.updateFloat("alphaCutOff", qs.alphaCutOff), as.updateFloatsFrom("vEmissiveColor", qs.emissiveColor, 0, 3), as.updateFloat3TimesFloats("vAmbientColor", Ps.ambientColour, 0, qs.ambientColor);
    const gs = qs.specularColor;
    as.updateFloat4("vSpecularColor", gs[0], gs[1], gs[2], qs.specularPower), as.setTexture("diffuseSampler", Ys);
    const vs = qs.opacityTexture;
    vs && (as.updateFloat2("vOpacityInfos", vs.uvSet, vs.level), as.updateMatrixFloats("opacityMatrix", vs.matrix)), as.setTexture("opacitySampler", vs);
    const Fs = qs.emissiveTexture;
    Fs && (as.updateFloat2("vEmissiveInfos", Fs.uvSet, Fs.level), as.updateMatrixFloats("emissiveMatrix", Fs.matrix)), as.setTexture("emissiveSampler", Fs);
    const zs = qs.reflectionTexture;
    zs && as.updateMatrixFloats("reflectionMatrix", zs.matrix), as.updateFloat2("vReflectionInfos", zs ? zs.level * ss.iblIntensity : 0, qs.roughness), as.setTexture("reflectionCubeSampler", zs);
    const Xs = ss.hB();
    for (const {
        feature: Bs,
        state: Os,
        active: is
      }
      of qs.features) {
      var ds, os;
      if (is) null === (ds = (os = (0, xM.f)(Bs)).bind) || void 0 === ds || ds.call(os, Os, as, ss, Xs)
    }
  }
}

function Eb(ss) {
  const Ms = ss.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(Ms) ? "u32" : /i32|^vec\di$/.test(Ms) ? "i32" : "f32"
}

function cb(ss, Ms) {
  const qs = ss.getSize(),
    Ps = Eb(Ms),
    as = ss => 4 === qs ? `${ss}x4` : 2 === qs ? `${ss}x2` : null;
  if ("f32" === Ps) {
    if (5126 === ss.type) return 1 === qs ? "float32" : qs >= 2 && qs <= 4 ? `float32x${qs}` : null;
    if (!ss.normalized) return null;
    switch (ss.type) {
      case 5121:
        return as("unorm8");
      case 5120:
        return as("snorm8");
      case 5123:
        return as("unorm16");
      case 5122:
        return as("snorm16")
    }
    return null
  }
  const Ys = "u32" === Ps ? "uint" : "sint";
  switch (ss.type) {
    case 5125:
    case 5124:
      return 1 === qs ? `${Ys}32` : qs <= 4 ? `${Ys}32x${qs}` : null;
    case 5121:
    case 5120:
      return as(`${Ys}8`);
    case 5123:
    case 5122:
      return as(`${Ys}16`)
  }
  return null
}

function Sb(ss) {
  var Ms;
  const qs = /(8|16|32)(?:x(\d))?$/.exec(ss);
  return qs ? Number(qs[1]) / 8 * Number(null !== (Ms = qs[2]) && void 0 !== Ms ? Ms : 1) : 4
}
class pb {
  constructor(ss, Ms, qs) {
    this.resources = ss, this.limits = Ms, this.warnOnce = qs, this.layouts = new Map
  }
  resolveInputs(ss, Ms, qs, Ps) {
    const as = [],
      Ys = qs.program.attributes,
      bs = [];
    for (let zs = 0; zs < Ys.length; zs++) {
      const qs = Ys[zs],
        gs = qs.optional ? null : this.resources.vertexInput(ss, qs.name, Ps);
      if (!gs) {
        const ss = Eb(qs.type),
          Ms = "u32" === ss ? "uint32x4" : "i32" === ss ? "sint32x4" : "float32x4";
        bs.push(null);
        const Ps = as.find((ss => null === ss.data));
        Ps ? Ps.attributes.push({
          shaderLocation: zs,
          offset: 0,
          format: Ms
        }) : as.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: zs,
            offset: 0,
            format: Ms
          }]
        });
        continue
      }
      const vs = gs.getBuffer();
      bs.push(gs);
      const Fs = cb(gs, qs.type);
      if (!Fs) return this.warnOnce(`format:${Ms}:${qs.name}`, `${Ms}'s ${qs.name} (type ${gs.type}, size ${gs.getSize()}) has no WebGPU vertex format`), null;
      const Xs = gs.getIsInstanced() ? "instance" : "vertex",
        ds = gs.byteStride,
        os = Sb(Fs),
        Bs = as.find((ss => ss.data === vs && ss.stride === ds && ss.step === Xs && gs.byteOffset >= ss.base && gs.byteOffset - ss.base + os <= ds));
      Bs ? Bs.attributes.push({
        shaderLocation: zs,
        offset: gs.byteOffset - Bs.base,
        format: Fs
      }) : as.push({
        data: vs,
        base: gs.byteOffset,
        stride: ds,
        step: Xs,
        attributes: [{
          shaderLocation: zs,
          offset: 0,
          format: Fs
        }]
      })
    }
    if (as.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${Ms}`, `${Ms} needs ${as.length} vertex buffers`), null;
    let gs = "";
    for (const zs of as) {
      gs += `${zs.stride}${"instance"===zs.step?"i":"v"}`;
      for (const ss of zs.attributes) gs += `,${ss.shaderLocation}:${ss.offset}:${ss.format}`;
      gs += ";"
    }
    let vs = this.layouts.get(gs);
    vs || (vs = {
      key: gs,
      buffers: as.map((ss => ({
        arrayStride: ss.stride,
        stepMode: ss.step,
        attributes: ss.attributes
      }))),
      instanceEnds: as.map((ss => {
        let Ms = -1;
        if ("instance" === ss.step)
          for (const qs of ss.attributes) Ms = Math.max(Ms, qs.offset + Sb(qs.format));
        return Ms
      }))
    }, this.layouts.set(gs, vs));
    const Fs = as.map((ss => ss.base));
    return {
      program: qs,
      sources: bs,
      layout: vs,
      slotData: as.map((ss => ss.data)),
      vy: Fs,
      buffers: [],
      offsets: Fs,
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

function Hb(ss, Ms, qs, Ps) {
  const as = Ms.program.program.attributes;
  for (let Ys = 0; Ys < as.length; Ys++) {
    if ((as[Ys].optional ? null : qs.vertexInput(ss, as[Ys].name, Ps)) !== Ms.sources[Ys]) return !1
  }
  return !0
}
var Kb = qs(40063);
const nb = new Kb.uB,
  Ib = new Kb.uB,
  kb = new Kb.Quaternion,
  xb = new Float64Array(3),
  Lb = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  Tb = new WeakMap,
  lb = new Float64Array(16);

function Ab(ss, Ms, qs) {
  var Ps;
  const as = qs.worldMatrix;
  ss.updateFloat3("viewFrom", as[12], as[13], as[14]), ss.updateFloatsFrom("zenithOffset", Ms.cameraOffset, 0, 3), ss.updateFloatsFrom("up", Ms.up, 0, 3), Ms.luminance > 0 && Tb.set(Ms, Ms.luminance);
  const Ys = null !== (Ps = Tb.get(Ms)) && void 0 !== Ps ? Ps : 0;
  var bs;
  ss.updateFloat("exposure", Ys), ss.updateFloat("exposureScale", Ys > 0 ? (bs = Ys, Math.log2(2 / Math.pow(bs, 4))) : 0), ss.updateFloat("turbidity", Ms.turbidity), ss.updateFloat("rayleigh", Ms.rayleigh), ss.updateFloat("mieStrength", Ms.mieCoefficient), ss.updateFloat("mieFocus", Ms.mieDirectionalG), ss.updateFloatsFrom("tint", Ms.tint, 0, 3), ss.updateFloat("fogOn", Ms.fog && qs.fogEnabled && 0 !== qs.fogMode ? 1 : 0), ss.updateFloat("ditherOn", Ms.dithering ? 1 : 0);
  const gs = Ms.sunPosition;
  if (nb.set(gs[0], gs[1], gs[2]), !Ms.useSunPosition) {
    const ss = Math.PI * (Ms.inclination - .5),
      qs = 2 * Math.PI * (Ms.azimuth - .5);
    nb.set(Ms.distance * Math.cos(qs) * Math.cos(ss), Ms.distance * Math.sin(-ss), Ms.distance * Math.sin(qs) * Math.cos(ss)), Kb.Quaternion.FromUnitVectorsToRef(Kb.uB.UpReadOnly, Ib.set(Ms.up[0], Ms.up[1], Ms.up[2]), kb), nb.rotateByQuaternionToRef(kb, nb)
  }
  ss.updateVector3("sun", nb), xb[0] = nb.x, xb[1] = nb.y, xb[2] = nb.z;
  const vs = yM(Ms, xb, Lb);
  ss.updateFloatsFrom("sunDir", vs.sunDir, 0, 3), ss.updateFloat("sunE", vs.sunE), ss.updateFloatsFrom("inScatterR", vs.inScatterR, 0, 3), ss.updateFloatsFrom("inScatterM", vs.inScatterM, 0, 3), ss.updateFloatsFrom("extinctionBeta", vs.extinctionBeta, 0, 3), ss.updateFloat("sunsetMix", vs.sunsetMix), ss.updateFloat("sunDiscE", vs.sunDiscE), ss.updateFloat("mieScale", vs.mieScale), ss.updateFloat("mieBase", vs.mieBase), ss.updateFloat("mieSlope", vs.mieSlope)
}

function fb(ss, Ms) {
  const qs = Ms.fogEnabled && 0 !== Ms.fogMode ? 1 : 0,
    Ps = Ms.fogColour;
  ss.updateFloat3("fogColour", Ps[0] * qs, Ps[1] * qs, Ps[2] * qs), ss.updateFloatsFrom("skyLightColour", Ms.skyLightColour, 0, 3), ss.updateFloatsFrom("ambientLightColour", Ms.ambientLightColour, 0, 3);
  const as = Ms.pYs;
  ss.updateFloat("sunOpacity", as[0]), ss.updateFloat("moonOpacity", as[1]), ss.updateFloat("starOpacity", as[2])
}

function Rb(ss, Ms) {
  const qs = lb;
  qs[0] = Ms.far, qs[5] = Ms.far, qs[10] = Ms.far, qs[15] = 1;
  const Ps = ss.infiniteDistance;
  for (let as = 0; as < 3; as++) qs[12 + as] = ss.position[as] + (Ps ? Ms.worldMatrix[12 + as] : 0);
  return lb
}
var yb;
const Cb = "earth-sky-lut",
  eb = new WeakMap;

function hb(ss) {
  let Ms = eb.get(ss);
  if (!Ms) {
    const qs = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    Ms = {
      view: ss.createTexture({
        label: Cb,
        size: [...mM],
        format: "rgba16float",
        usage: qs
      }).createView(),
      sampler: ss.createSampler({
        label: Cb,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, eb.set(ss, Ms)
  }
  return Ms
}

function Nb() {
  const {
    lookup: ss,
    lookupSampler: Ms
  } = LM.q, qs = GPUShaderStage.FRAGMENT;
  return [{
    binding: ss,
    visibility: qs,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: Ms,
    visibility: qs,
    sampler: {
      type: "filtering"
    }
  }]
}

function ub(ss) {
  const {
    view: Ms,
    sampler: qs
  } = hb(ss), {
    lookup: Ps,
    lookupSampler: as
  } = LM.q;
  return [{
    binding: Ps,
    resource: Ms
  }, {
    binding: as,
    resource: qs
  }]
}
const Vb = [...new Set((null !== (yb = uY().match(/\bsky\.\w+/g)) && void 0 !== yb ? yb : []).map((ss => ss.slice(4))))].map((ss => QY.slots.get(ss)));
class wb {
  constructor(ss, Ms) {
    this.device = ss, this.handle = {}, this.drawn = new Float32Array(QY.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const qs = hb(ss);
    this.target = qs.view, Ms.bindEngineTexture(this.handle, qs), this.layout = ss.createBindGroupLayout({
      label: Cb,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(ss, Ms) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: qs
    } = this;
    if (Vb.every((Ms => {
        let {
          offset: Ps,
          floats: as
        } = Ms;
        for (let Ys = Ps; Ys < Ps + as; Ys++)
          if (ss[Ys] !== qs[Ys]) return !1;
        return !0
      }))) return;
    let Ps = this.groups.get(Ms);
    Ps || (Ps = this.device.createBindGroup({
      label: Cb,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: Ms
        }
      }]
    }), this.groups.set(Ms, Ps)), this.pending = {
      data: ss,
      group: Ps
    }
  }
  encode(ss) {
    const {
      pending: Ms,
      pipeline: qs
    } = this;
    if (!Ms || !qs) return;
    this.pending = null, this.drawn.set(Ms.data.subarray(0, this.drawn.length));
    const Ps = ss.beginRenderPass({
      label: Cb,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    Ps.setPipeline(qs), Ps.setBindGroup(0, Ms.group), Ps.draw(3), Ps.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const ss = this.device.createShaderModule({
      label: Cb,
      code: uY()
    });
    this.device.createRenderPipelineAsync({
      label: Cb,
      layout: this.device.createPipelineLayout({
        label: Cb,
        bindGroupLayouts: [this.layout]
      }),
      vertex: {
        module: ss,
        entryPoint: "vs"
      },
      fragment: {
        module: ss,
        entryPoint: "fs",
        targets: [{
          format: "rgba16float"
        }]
      }
    }).then((ss => {
      this.pipeline = ss
    }), (ss => {
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", ss), dM(this.device, "mesh", Cb, ss)
    }))
  }
}
var rb = qs(40532),
  jb = qs(40394);
const mb = new Float64Array(9),
  sg = new Float64Array(3),
  Mg = new Float64Array(4);

function qg(ss, Ms) {
  return mb[3 * ss] * mb[3 * Ms] + mb[3 * ss + 1] * mb[3 * Ms + 1] + mb[3 * ss + 2] * mb[3 * Ms + 2]
}

function Pg(ss, Ms, qs) {
  return sg[ss] * sg[Ms] - qg(ss, Ms) / qs
}

function ag(ss, Ms, qs, Ps, as) {
  const Ys = Math.sqrt(Ms * Ms - ss * qs),
    bs = Math.floor((Ms - Ys) / qs) - 2,
    gs = Math.ceil((Ms + Ys) / qs) + 2,
    vs = qs > 0 && bs <= gs;
  Mg[as] = vs ? Math.min(Math.max(bs, 0), Ps) : 0, Mg[as + 1] = vs ? Math.min(Math.max(gs, 0), Ps) : Ps
}

function Yg(ss, Ms, qs, Ps, as, Ys) {
  ss[4 * Ms] = qs, ss[4 * Ms + 1] = Ps, ss[4 * Ms + 2] = as, ss[4 * Ms + 3] = Ys
}

function bg(ss, Ms, qs, Ps, as) {
  const Ys = Ms;
  if (Ys[1] || Ys[3] || Ys[4] || Ys[7] || Ys[12] || Ys[13] || Ys[15] || !(Ys[0] && Ys[5] && Ys[11] && Ps > 0 && as > 0)) return !1;
  const bs = 1 / Ys[11],
    gs = 2 / (Ys[0] * Ps),
    vs = -2 / (Ys[5] * as),
    Fs = -(1 + Ys[8] * bs) / Ys[0],
    zs = (1 - Ys[9] * bs) / Ys[5];
  for (let Os = 0; Os < 3; Os++) mb[Os] = qs[Os] * gs, mb[3 + Os] = qs[4 + Os] * vs, mb[6 + Os] = qs[Os] * Fs + qs[4 + Os] * zs + qs[8 + Os] * bs;
  const Xs = qg(2, 2),
    ds = Math.cos(ss.angle) * Math.sqrt(Xs);
  if (!(ds > 0)) return !1;
  const os = ss.uniform,
    Bs = ss.screen;
  Bs[0] = qg(0, 0) / Xs, Bs[1] = 2 * qg(0, 1) / Xs, Bs[2] = qg(1, 1) / Xs, Bs[3] = 2 * qg(0, 2) / Xs, Bs[4] = 2 * qg(1, 2) / Xs;
  for (let Os = 0; Os < 3; Os++) sg[Os] = (mb[3 * Os] * os[0] + mb[3 * Os + 1] * os[1] + mb[3 * Os + 2] * os[2]) / ds, Bs[5 + Os] = sg[Os];
  return function(ss, Ms, qs, Ps) {
    const as = Pg(0, 0, ss),
      Ys = Pg(0, 1, ss),
      bs = Pg(1, 1, ss),
      gs = Pg(0, 2, ss),
      vs = Pg(1, 2, ss),
      Fs = Pg(2, 2, ss),
      zs = as * bs - Ys ** 2;
    ag(bs * Fs - vs ** 2, Ys * vs - gs * bs, zs, Ms, 0), ag(as * Fs - gs ** 2, Ys * gs - as * vs, zs, qs, 2);
    const Xs = Mg[0],
      ds = Mg[1],
      os = Mg[2],
      Bs = Mg[3];
    Yg(Ps, 0, 0, 0, Ms, os), Yg(Ps, 1, 0, Bs, Ms, qs - Bs), Yg(Ps, 2, 0, os, Xs, Bs - os), Yg(Ps, 3, ds, os, Ms - ds, Bs - os), Yg(Ps, 4, Xs, os, ds - Xs, Bs - os)
  }(Xs, Ps, as, ss.cut), ss.width = Ps, ss.height = as, !0
}
class gg {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function vg(ss, Ms, qs, Ps, as) {
  const Ys = ss[Ms + 12] - qs[0],
    bs = ss[Ms + 13] - qs[1],
    gs = ss[Ms + 14] - qs[2],
    vs = Math.hypot(Ys, bs, gs),
    Fs = Math.hypot(ss[Ms], ss[Ms + 1], ss[Ms + 2]),
    zs = Math.hypot(ss[Ms + 4], ss[Ms + 5], ss[Ms + 6]);
  return vs > 0 && Fs > 0 && zs > 0 && (as.angle = Math.atan(Math.hypot(Fs, zs) / (2 * vs)) + Ps, as.pad = Ps, as.ringTan = 1.6 * Math.min(Fs, zs) / (2 * vs), as.uniform[0] = Ys / vs, as.uniform[1] = bs / vs, as.uniform[2] = gs / vs, as.uniform[3] = Math.cos(as.angle), !0)
}

function Fg(ss, Ms, qs) {
  const Ps = Math.min(Math.abs(ss[0]) * Ms, Math.abs(ss[5]) * qs) / 2;
  return Ps > 0 ? Math.atan(1 / Ps) : Math.PI / 2
}

function zg(ss, Ms) {
  const qs = ss.angle + Ms;
  return Ms <= ss.pad && qs < Math.PI / 2 && Math.tan(qs) <= ss.ringTan
}

function Xg(ss, Ms) {
  const qs = ss.uniform,
    Ps = -Math.sin(ss.angle);
  for (let as = 8; as < 24; as += 4)
    if (Ms[as] * qs[0] + Ms[as + 1] * qs[1] + Ms[as + 2] * qs[2] < Ps) return !1;
  return !0
}
const dg = (ss, Ms) => ({
    srcFactor: ss,
    dstFactor: Ms,
    operation: "add"
  }),
  og = new WeakMap,
  Bg = {
    color: Mb.color,
    alpha: dg("one", "one-minus-src-alpha")
  };
class Og {
  constructor() {
    this.geometry = (0, jb.e)(function() {
      const ss = (0, rb.i)({
          width: 1,
          height: 1
        }),
        {
          positions: Ms,
          normals: qs,
          uvs: Ps,
          indices: as
        } = ss,
        Ys = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const bs of [1, 1.6])
        for (let as = 0; as < 4; as++) Ms.push(ss.positions[3 * as] * bs, ss.positions[3 * as + 1] * bs, 0), qs.push(0, 0, -1), Ps.push((ss.uvs[2 * as] - .5) * bs + .5, (ss.uvs[2 * as + 1] - .5) * bs + .5), Ys.push(1, 1, 1, 0);
      for (let bs = 0; bs < 4; bs++) {
        const ss = (bs + 1) % 4;
        as.push(4 + bs, 8 + bs, 8 + ss, 4 + bs, 8 + ss, 4 + ss)
      }
      return {
        positions: Ms,
        normals: qs,
        uvs: Ps,
        indices: as,
        named: {
          color: Ys
        }
      }
    }()), this.cone = new gg, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new gg, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  Jo(ss, Ms, qs) {
    this.projection.set(qs.projectionMatrix);
    const Ps = Fg(qs.projectionMatrix, qs.renderWidth, qs.renderHeight),
      as = this.eye;
    for (let bs = 0; bs < 3; bs++) as[bs] = qs.worldMatrix[12 + bs];
    this.width = qs.renderWidth, this.height = qs.renderHeight, this.sighted = null;
    let Ys = null;
    for (const bs of ss) {
      const ss = bs.material.model,
        gs = bs.slotOffset / 4,
        vs = this.spare;
      if (null !== ss && void 0 !== ss && ss.skyBody && ss.alpha * Ms[gs + 16] > 0 && (this.sighted ??= bs, vg(Ms, gs, as, Ps, vs) && Xg(vs, qs.frustum) && zg(vs, Ps))) {
        if (Ys) return null;
        Ys = bs, this.spare = this.cone, this.cone = vs, this.opaque = ss.alpha * Ms[gs + 16] >= 1
      }
    }
    return Ys && bg(this.cone, qs.projectionMatrix, qs.worldMatrix, qs.renderWidth, qs.renderHeight) ? Ys : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(ss, Ms, qs) {
    const Ps = this.madeOf;
    return Ps[0] === ss && Ps[1] === Ms && Ps[2] === qs.program && Ps[3] === qs.state || (Ps.splice(0, 4, ss, Ms, qs.program, qs.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(ss, Ms) {
    (this.building ? Ms && this.complete : this.warmOn.has(ss)) ? this.warmOn.add(ss): (this.warmOn.delete(ss), this.cold = !0)
  }
  secondKey(ss) {
    let Ms = this.secondKeys.get(ss);
    return Ms || (Ms = {}, this.secondKeys.set(ss, Ms)), Ms
  }
  warm(ss) {
    for (const Ms of ss) this.warmDraw(Ms)
  }
  warmDraw(ss) {
    let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    ss ? Ms.push(ss) : this.complete = !1
  }
  set(ss, Ms, qs, Ps, as, Ys, bs) {
    for (const gs of ss) gs === as ? this.list.push(Ys, bs) : this.list.push(gs === ss[0] ? Ms : gs === qs ? Ps : gs);
    this.twins.set(Ms, ss[0]), this.needs.push(Ms, ss[0]), Ps && (this.twins.set(Ps, qs), this.needs.push(Ps, qs)), this.needs.push(Ys, bs)
  }
  setNight(ss, Ms, qs, Ps) {
    this.list.push(ss[0], Ps, Ms);
    for (const as of ss) as !== ss[0] && as !== Ms && as !== qs && this.list.push(as);
    this.needs.push(ss[0], Ms, Ps)
  }
  draw(ss, Ms) {
    if (0 === this.twins.size) return Ms(this.list);
    const {
      cut: qs,
      width: Ps,
      height: as
    } = this.cone, Ys = this.one;
    let bs = 0;
    for (const gs of this.list) {
      const vs = this.twins.get(gs);
      if (Ys[0] = gs, vs) {
        for (let Ps = 0; Ps < qs.length; Ps += 4) qs[Ps + 2] > 0 && qs[Ps + 3] > 0 && (ss.setScissorRect(qs[Ps], qs[Ps + 1], qs[Ps + 2], qs[Ps + 3]), Ys[0] = Ps < 16 ? vs : gs, bs += Ms(Ys));
        ss.setScissorRect(0, 0, Ps, as)
      } else bs += Ms(Ys)
    }
    return bs
  }
  fits(ss) {
    const {
      targetWidth: Ms,
      targetHeight: qs
    } = ss;
    return Ms === this.cone.width && qs === this.cone.height && zg(this.cone, Fg(this.projection, Ms, qs))
  }
  aheadOn(ss) {
    return this.ahead && ss.targetWidth === this.width && ss.targetHeight === this.height
  }
}
class Jg {
  constructor(ss, Ms) {
    this.device = ss, this.resources = Ms, this.version = 0, this.data = new Float32Array(Fq.floats), this.ubo = new Ub(Fq.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(ss, Ms, qs, Ps) {
    var as;
    if (! function(ss) {
        return !!ss && Pq.b.some((Ms => {
          var qs;
          return !(null === (qs = (0, TM.e)(ss.defineFor(Ms))) || void 0 === qs || !qs.sky)
        }))
      }(Ps)) return;
    const Ys = this.ubo;
    let bs = Xq;
    Ms && (Ab(Ys, Ms, ss), fb(Ys, ss), Ys.updateFloat4("fogInfos", ss.fogMode, ss.fogStart, ss.fogEnd, ss.fogDensity), Ys.updateFloatsFrom("boxCentre", Rb(Ms, ss), 12, 3), Ys.updateFloat("boxHalf", ss.far / 2), bs = dq);
    let gs = null;
    !Ms && qs && (gs = this.resources.boundTexture(qs), gs && (Ys.updateMatrixFloats("cubeMatrix", qs.matrix), Ys.updateFloat("cubeLevel", qs.level), Ys.updateFloat("cubeOppositeZ", qs.invertZ ? 1 : 0), Ys.updateFloat("cubeLuminance", "cube" === qs.source.kind && qs.source.luminance ? 1 : 0), bs = oq)), Ys.updateFloatsFrom("clear", ss.clearColour, 0, 3), Ys.updateFloat("kind", bs), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (as = gs) && void 0 !== as ? as : this.standInCube())
  }
  entries() {
    var ss;
    const Ms = LM.q,
      qs = null !== (ss = this.cube) && void 0 !== ss ? ss : this.standInCube();
    return [{
      binding: Ms.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: Ms.cube,
      resource: qs.view
    }, {
      binding: Ms.sampler,
      resource: qs.sampler
    }, ...ub(this.device)]
  }
  bindCube(ss) {
    var Ms;
    (null === (Ms = this.cube) || void 0 === Ms ? void 0 : Ms.view) === ss.view && this.cube.sampler === ss.sampler || (this.cube = ss, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * Fq.floats,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.buffer
  }
  standInCube() {
    if (!this.standIn) {
      const ss = this.device.createTexture({
        label: "shader-pack-sky-stand-in",
        size: [1, 1, 6],
        format: "rgba8unorm",
        usage: GPUTextureUsage.TEXTURE_BINDING,
        textureBindingViewDimension: "cube"
      });
      this.standIn = {
        view: ss.createView({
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
var ig = qs(41859);
const Dg = new WeakMap,
  tg = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  Gg = new WeakMap;

function Zg(ss) {
  let Ms = Gg.get(ss);
  if (!Ms) {
    const qs = LM.l,
      Ps = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      as = ss.createTexture({
        label: "shader-pack-noise",
        size: [qs, qs],
        format: "rgba8unorm",
        usage: Ps
      });
    ss.queue.writeTexture({
      texture: as
    }, (0, LM.E)(), {
      bytesPerRow: 4 * qs
    }, [qs, qs]);
    const Ys = ss.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    Ms = {
      view: as.createView(),
      sampler: Ys
    }, Gg.set(ss, Ms)
  }
  return Ms
}
const Ug = {
  tile: new WeakMap,
  reach: new WeakMap
};

function Qg(ss, Ms) {
  let qs = Ug[Ms].get(ss);
  if (!qs) {
    const Ps = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [as, Ys] = "tile" === Ms ? ["sky-cells", "r32float"] : ["sky-cell-reach", ig.h.reach.format];
    qs = ss.createTexture({
      label: as,
      size: [ig.h.size, ig.h.size],
      format: Ys,
      usage: Ps
    }).createView(), Ug[Ms].set(ss, qs)
  }
  return qs
}

function Wg(ss) {
  return Qg(ss, "tile")
}

function Eg(ss) {
  return Qg(ss, "reach")
}

function cg(ss) {
  return `${ss.depth?"-depth":""}${ss.sunShadow?"-shadow":""}${ss.shadowMask?"-mask":""}${ss.sky?"-sky":""}${ss.noise?"-noise":""}${ss.cells?"-cells":""}${"reach"===ss.cells?"-reach":""}`
}

function Sg(ss) {
  let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${ss.depth||Ms&&ss.shadowMask?"terrain-":""}shader-pack-inputs${cg(ss)}`
}

function pg(ss, Ms) {
  let qs = Dg.get(ss);
  qs || (qs = new Map, Dg.set(ss, qs));
  const Ps = cg(Ms);
  let as = qs.get(Ps);
  if (!as) {
    const Ys = [{
      binding: LM.b,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: LM.d
      }
    }, {
      binding: LM.z,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (Ms.depth && Ys.push({
        binding: LM.n,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), Ms.sunShadow && Ys.push(... function() {
        const ss = GPUShaderStage.FRAGMENT,
          Ms = LM.u;
        return [{
          binding: Ms.uniform,
          visibility: ss,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: Ms.Vd,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Ms.special,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Ms.volume,
          visibility: ss,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: Ms.sampler,
          visibility: ss,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: Ms.entities,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Ms.entityGrids,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), Ms.shadowMask && Ys.push({
        binding: LM.v,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), Ms.sky && Ys.push(... function() {
        const ss = GPUShaderStage.FRAGMENT,
          Ms = LM.q;
        return [{
          binding: Ms.uniform,
          visibility: ss,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * Fq.floats
          }
        }, {
          binding: Ms.cube,
          visibility: ss,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: Ms.sampler,
          visibility: ss,
          sampler: {
            type: "filtering"
          }
        }, ...Nb()]
      }()), Ms.noise && Ys.push(... function() {
        const ss = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: LM.h.texture,
          visibility: ss,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: LM.h.sampler,
          visibility: ss,
          sampler: {
            type: "filtering"
          }
        }]
      }()), Ms.cells) {
      const ss = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      Ys.push({
        binding: ig.h.texture,
        visibility: ss,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === Ms.cells && Ys.push({
        binding: ig.h.reach.texture,
        visibility: ss,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    as = ss.createBindGroupLayout({
      label: Sg(Ms),
      entries: Ys
    }), qs.set(Ps, as)
  }
  return as
}

function Hg(ss) {
  return pg(ss, tg)
}

function Kg(ss, Ms) {
  if (!Ms) return !1;
  const qs = (0, TM.e)(ss);
  return !!qs && fP(qs, Ms)
}

function ng(ss) {
  var Ms;
  return !(null === (Ms = (0, TM.e)(ss)) || void 0 === Ms || !Ms.sky)
}

function Ig(ss) {
  var Ms;
  return !(null === (Ms = (0, TM.e)(ss)) || void 0 === Ms || !Ms.noise)
}

function kg(ss) {
  const Ms = (0, TM.e)(ss);
  return null !== Ms && void 0 !== Ms && Ms.skyCellReach ? "reach" : !(null === Ms || void 0 === Ms || !Ms.skyCells) && "tile"
}

function xg(ss, Ms) {
  let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!ia(Ms)) return [];
  return [pg(ss, {
    depth: za(Ms.packVariant),
    sunShadow: Kg(Ms.packVariant, qs),
    shadowMask: Ps,
    sky: ng(Ms.packVariant),
    noise: Ig(Ms.packVariant),
    cells: kg(Ms.packVariant)
  })]
}
class Lg {
  constructor(ss, Ms) {
    let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = ss, this.sunShadow = qs, this.sky = Ps, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(LM.d), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = ss.createBuffer({
      label: "shader-pack-inputs",
      size: LM.d,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const as = (0, LM.B)(Ms);
    this.textures = ss.createBuffer({
      label: "shader-pack-textures",
      size: as.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), ss.queue.writeBuffer(this.textures, 0, as), this.bindGroup = ss.createBindGroup({
      label: "shader-pack-inputs",
      layout: Hg(ss),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: LM.b,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: LM.z,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(ss, Ms, qs) {
    (0, LM.I)(this.data, {
      seconds: ss.seconds(),
      lit: qs,
      renderOffset: ss.renderOffset(),
      sunDirection: ss.sunDirection(),
      eyePosition: Ms,
      shadowDirection: ss.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(ss, Ms) {
    var qs;
    let Ps = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      as = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      bs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const gs = Ms ? this.sunShadow : null;
    if ((Ms || Ps) && !gs) throw new Error("A shader pack program binds sun shadows on a page without them");
    const vs = as ? this.sky : null;
    if (as && !vs) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!ss && !gs && !vs && !Ys && !bs) return this.bindGroup;
    ss && this.depthView !== ss && (this.depthView = ss, this.forgetGroups((ss => ss.depth))), Ps && this.maskView !== Ps && (this.maskView = Ps, this.forgetGroups((ss => !!ss.shadowMask))), vs && this.skyVersion !== vs.version && (this.skyVersion = vs.version, this.forgetGroups((ss => !!ss.sky)));
    const Fs = (ss ? 1 : 0) | (gs ? 2 : 0) | (Ps ? 4 : 0) | (vs ? 8 : 0) | (Ys ? 16 : 0) | (bs ? 32 : 0) | ("reach" === bs ? 64 : 0);
    let zs = null === (qs = this.partsBindGroups[Fs]) || void 0 === qs ? void 0 : qs.group;
    if (!zs) {
      const Ms = {
          depth: !!ss,
          sunShadow: !!gs,
          shadowMask: !!Ps,
          sky: as,
          noise: Ys,
          cells: bs
        },
        qs = this.entries();
      if (ss && qs.push({
          binding: LM.n,
          resource: ss
        }), gs && qs.push(...gs.entries()), Ps && qs.push({
          binding: LM.v,
          resource: Ps
        }), vs && qs.push(...vs.entries()), Ys) {
        const {
          view: ss,
          sampler: Ms
        } = Zg(this.device);
        qs.push({
          binding: LM.h.texture,
          resource: ss
        }, {
          binding: LM.h.sampler,
          resource: Ms
        })
      }
      bs && qs.push({
        binding: ig.h.texture,
        resource: Wg(this.device)
      }), "reach" === bs && qs.push({
        binding: ig.h.reach.texture,
        resource: Eg(this.device)
      }), zs = this.device.createBindGroup({
        label: Sg(Ms, !0),
        layout: pg(this.device, Ms),
        entries: qs
      }), this.partsBindGroups[Fs] = {
        parts: Ms,
        group: zs
      }
    }
    return zs
  }
  forgetGroups(ss) {
    for (const [Ms, qs] of this.partsBindGroups.entries()) qs && ss(qs.parts) && (this.partsBindGroups[Ms] = void 0)
  }
  bind(ss, Ms) {
    let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    ss.setBindGroup(LM.c, this.bindGroupFor(Ms, qs, Ps, as, Ys, bs))
  }
}
const Tg = {
  name: "earthSky",
  uniqueId: -1
};
class lg {
  constructor(ss, Ms, qs) {
    this.meshes = ss, this.device = Ms, this.resources = qs, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new Og, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0
  }
  packSkyProgram() {
    const ss = this.skyPackVariant,
      Ms = jY(ss),
      qs = this.meshes.programOnce(Ms, Ms, {
        ...tg,
        noise: Ig(ss),
        cells: kg(ss)
      }, "the shader pack's sky program, so the sky draws without the pack", (() => mY(ss)));
    return qs && !qs.failed ? qs : this.plainEarthSky(!1)
  }
  plainEarthSky(ss) {
    return ss ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", mY(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", mY(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const ss = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(jY(this.skyPackVariant));
    return ss && !ss.failed ? ss.key : "earthSky"
  }
  pushEarthSky(ss, Ms) {
    this.earthSkyLut ??= new wb(this.device, this.resources);
    const qs = this.meshes.lists.skyDraws[0],
      Ps = qs && function(ss) {
        var Ms;
        const qs = ss.material.model,
          Ps = null === qs || void 0 === qs ? void 0 : qs.reflectionTexture,
          as = null === (Ms = ss.unit) || void 0 === Ms ? void 0 : Ms.owner;
        if (null === qs || void 0 === qs || !qs.stars || !Ps || "cube" !== Ps.source.kind || !Ps.source.luminance || Ps.invertZ || !as) return !1;
        return function(ss) {
          for (let Ms = 0; Ms < 16; Ms++)
            if (ss[Ms] !== (Ms % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(Ps.matrix) && as.infiniteDistance && function(ss) {
          const Ms = ss[0];
          return Ms > 0 && ss[5] === Ms && ss[10] === Ms && 0 === ss[1] && 0 === ss[2] && 0 === ss[4] && 0 === ss[6] && 0 === ss[8] && 0 === ss[9]
        }(as.getWorldMatrix().m) && !(qs.fogEnabled && as.applyFog)
      }(qs) ? qs : null;
    let as = null;
    if (Ps) {
      const ss = Ps.material.model.reflectionTexture;
      as = this.starsAt ??= {
        cube: ss,
        brightness: 0
      }, as.cube = ss, as.brightness = function(ss, Ms) {
        var qs, Ps;
        const as = ss.material.model;
        return as.reflectionTexture.level * Ms * as.alpha * (null !== (qs = null === (Ps = ss.unit) || void 0 === Ps ? void 0 : Ps.owner.visibility) && void 0 !== qs ? qs : 1)
      }(Ps, Ms)
    }
    if (0 !== this.skyPackVariant) return void this.pushPackSky(ss, Ps, as);
    const Ys = !!as && as.brightness > 0,
      bs = this.earthSkyDraw(this.plainEarthSky(Ys), ss, as);
    if (!bs) return;
    this.placeEarthSky(bs, ss);
    const gs = this.meshes.compiling > 0 || !bs.inputs.pipeline;
    !Ys && gs ? this.standIn(bs, this.plainEarthSky(!0), ss, as) : gs && this.earthSkyStarless && this.standIn(bs, this.earthSkyStarless, ss, null), Ps && this.meshes.lists.skyDraws.shift(), bs.warms = Ps, this.meshes.lists.skyDraws.unshift(bs)
  }
  pushPackSky(ss, Ms, qs) {
    const Ps = this.packSkyProgram(),
      as = Ps.program.material.slots.has(EY),
      Ys = Ms && qs.brightness > 0 && as ? this.starsProgram(!1) : null,
      bs = Ys && this.earthSkyDraw(Ys, ss, qs),
      gs = this.earthSkyDraw(Ps, ss, null);
    if (!gs) return;
    this.placeEarthSky(gs, ss);
    const vs = bs && this.earthSkyDraw(Ps, ss, null, !0);
    vs && (vs.slotOffset = bs.slotOffset = gs.slotOffset, vs.whileCompiling = gs, vs.needs = bs, bs.whileCompiling = Ms, bs.needs = vs, this.meshes.lists.skyDraws[0] = bs), this.meshes.lists.skyDraws.unshift(vs || gs), as && this.pushSkyBodyCover(ss, Ps, vs ? bs : null, qs)
  }
  pushSkyBodyCover(ss, Ms, qs, Ps) {
    const as = this.skyBodyCover,
      Ys = this.meshes.lists.skyDraws,
      bs = as.Jo(Ys, this.meshes.meshSlots.data, this.meshes.view),
      gs = as.sighted;
    if (!gs && !Ps) return;
    if (this.coverProgram(Ms), !bs) {
      if (gs && (as.ahead = !0, as.warming("ahead", Ms, gs))) {
        if (as.warmDraw(this.bodyCoverDraw(gs, gs.program, 2)), this.ringedProgram(gs)) {
          const Ys = this.coverDraws(ss, Ms, qs, Ps, gs);
          as.warm(qs ? Ys : [Ys[0], Ys[2], Ys[3]]), this.warmCoverGate(ss, Ms, qs)
        }
        qs || this.warmDusk(ss, Ms)
      }
      return
    }
    const vs = null !== qs && as.opaque,
      Fs = as.warming(vs ? "once" : qs ? "pass" : "day", Ms, bs);
    if (vs) {
      const gs = this.bodyCoverDraw(bs, bs.program, 2);
      return void(gs && (gs.count = 6, as.setNight(Ys, qs, bs, gs), Fs && this.ringedProgram(bs) && (as.warm(this.coverDraws(ss, Ms, qs, Ps, bs)), this.warmCoverGate(ss, Ms, qs))))
    }
    const zs = this.coverDraws(ss, Ms, qs, Ps, bs),
      Xs = zs[0],
      ds = zs[1],
      os = zs[2],
      Bs = zs[3];
    Xs && os && Bs && (ds || !qs) && (Xs.slotOffset = Ys[0].slotOffset, ds && (ds.slotOffset = Xs.slotOffset), as.set(Ys, Xs, qs, ds, bs, os, Bs), Fs && (as.warmDraw(this.bodyCoverDraw(bs, bs.program, 2)), this.warmCoverGate(ss, Ms, qs))), Fs && !qs && (as.ahead ||= !this.ringedProgram(bs), this.warmDusk(ss, Ms))
  }
  warmCoverGate(ss, Ms, qs) {
    const Ps = this.coverProgram(Ms);
    this.skyBodyCover.warmDraw(Ps && this.earthSkyDraw(Ps, ss, null, null === qs, this.skyBodyCover.cone.screen))
  }
  warmDusk(ss, Ms) {
    const qs = this.skyBodyCover;
    qs.warmDraw(this.earthSkyDraw(this.starsProgram(!1), ss, null), qs.dusk), qs.warmDraw(this.earthSkyDraw(this.starsProgram(!0), ss, null, !1, qs.cone.screen), qs.dusk), qs.warmDraw(this.earthSkyDraw(Ms, ss, null, !0), qs.dusk)
  }
  coverDraws(ss, Ms, qs, Ps, as) {
    const Ys = this.coverProgram(Ms),
      bs = this.skyBodyCover.cone.screen,
      gs = this.coverMade;
    gs[0] = Ys && this.earthSkyDraw(Ys, ss, null, null !== qs, bs), gs[1] = qs && this.earthSkyDraw(this.starsProgram(!0), ss, Ps, !1, bs);
    const vs = this.ringedProgram(as);
    return gs[2] = vs && this.bodyCoverDraw(as, vs, 0), gs[3] = vs && gs[2] && this.bodyCoverDraw(as, vs, 1), gs
  }
  coverProgram(ss) {
    var Ms;
    if ((null === (Ms = this.covered) || void 0 === Ms ? void 0 : Ms[0]) !== ss) {
      const Ms = this.meshes.programOnce(`${ss.key}-cover`, `${ss.key}-cover`, ss.packParts, "the sky's cover of the sun and moon", (() => mY(this.skyPackVariant, {
        cover: !0
      })));
      this.covered = [ss, Ms], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(ss) {
    return ss ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", sb(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", sb(), "earthSky")
  }
  ringedProgram(ss) {
    const Ms = this.ringedPrograms.get(ss.program);
    if (void 0 !== Ms) return Ms;
    const qs = this.meshes.drawDefines.drawStates.get(ss.unit);
    if (!qs) return null;
    const Ps = qs.defines,
      as = {
        ...Ps,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      Ys = Ps.ALPHABLEND && !(Ps.ALPHATEST || Ps.VERTEXCOLOR || Ps.INSTANCES || Ps.PREMULTIPLYALPHA) ? this.meshes.programWithModel(qs.model, as, Xb(zb(as))) : null;
    return this.ringedPrograms.set(ss.program, Ys), Ys
  }
  bodyCoverDraw(ss, Ms, qs) {
    const Ps = this.skyBodyCover.geometry,
      as = ss.material.model,
      Ys = this.meshes.modelInstance(as, Ms),
      bs = Ys.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(ss.unit.owner.kN(), Ys, as, this.meshes.view),
      gs = 1 === qs ? this.skyBodyCover.secondKey(Ys) : Ys,
      vs = this.meshes.bindMaterial(Ys, bs) && this.meshes.vertexInputs(gs, Ps, "skyBodyCover", Ms, Ps),
      Fs = this.resources.modelIndex(Ps),
      zs = this.resources.gpuBuffer(Fs);
    if (!vs || !zs) return null;
    const Xs = this.meshes.makeDraw(Ms, vs, function(ss) {
      let Ms = og.get(ss);
      if (!Ms) {
        const qs = dg("dst-alpha", "one-minus-dst-alpha");
        Ms = [{
          ...ss,
          key: `${ss.key}|cover-body1`,
          blend: dg("zero", "one"),
          blendAlpha: dg("zero", "src-alpha")
        }, {
          ...ss,
          key: `${ss.key}|cover-body2`,
          blend: qs,
          blendAlpha: dg("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...ss,
          key: `${ss.key}|cover-night`,
          blend: qs,
          blendAlpha: dg("zero", "zero"),
          canvasAlphaOne: !0
        }], og.set(ss, Ms)
      }
      return Ms
    }(ss.state)[qs], Ys, 1);
    return Xs.indexBuffer = zs, Xs.indexFormat = this.resources.indexFormat(Fs), Xs.count = 30, Xs.slotOffset = ss.slotOffset, Xs
  }
  placeEarthSky(ss, Ms) {
    this.earthSkyLut.update(ss.material.data, ss.material.buffer);
    const qs = Rb(Ms, this.meshes.view);
    ss.slotOffset = this.meshes.writeMeshSlot(qs, 1), ss.whileCompiling = null, ss.warms = null
  }
  standIn(ss, Ms, qs, Ps) {
    const as = Ms === ss.program ? null : this.earthSkyDraw(Ms, qs, Ps);
    as && (as.slotOffset = ss.slotOffset, as.whileCompiling = as.needs = as.warms = null, ss.whileCompiling = as)
  }
  earthSkyDraw(ss, Ms, qs) {
    let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const Ys = Ps ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let bs = Ys.get(ss);
    bs || (bs = this.meshes.newMaterialInstance(Tg, null, ss), bs.ubo.setTexture(eY.name, this.earthSkyLut.handle), Ys.set(ss, bs)), Ab(bs.ubo, Ms, this.meshes.view), as && bs.ubo.updateFloatsFrom(pY, as, 0, 8), "earthSky" === ss.kind ? (bs.ubo.updateFloat("stars", qs ? qs.brightness : 0), bs.ubo.setTexture(UY.name, qs ? qs.cube : this.noStarsCube())) : (fb(bs.ubo, this.meshes.view), bs.ubo.updateFloat(EY, Ps ? 1 : 0));
    const gs = this.meshes.vertexInputs(bs, Tg, "earthSky", ss, null);
    if (ss.failed || !gs || !this.meshes.bindMaterial(bs, !1)) return null;
    let vs = gs.state;
    if (!vs)
      if (vs = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), ss === this.earthSkyStarsOnly || ss === this.earthSkyStarsCover) {
        const {
          color: Ms,
          alpha: qs
        } = ss === this.earthSkyStarsOnly ? Mb : Bg;
        vs = {
          ...vs,
          key: `${vs.key}|stars`,
          blend: Ms,
          blendAlpha: qs
        }
      } else Ps && (vs = {
        ...vs,
        key: `${vs.key}|open`,
        gateOpen: !0
      });
    const Fs = this.meshes.makeDraw(ss, gs, vs, bs, 1);
    return Fs.count = DY.length, Fs
  }
  noStarsCube() {
    if (!this.noStars) {
      const ss = "earth-sky-no-stars",
        Ms = this.device.createTexture({
          label: ss,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: Ms.createView({
          dimension: "cube"
        }),
        sampler: this.device.createSampler({
          label: ss
        })
      })
    }
    return this.noStars
  }
}
const Ag = "sky-cells",
  fg = new WeakMap;

function Rg(ss, Ms) {
  return ss.createBindGroupLayout({
    label: Ag,
    entries: Ms
  })
}
class yg {
  constructor(ss) {
    this.device = ss, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const Ms = GPUShaderStage.COMPUTE,
      {
        out: qs
      } = ig.h.bindings,
      Ps = Rg(ss, [{
        binding: qs,
        visibility: Ms,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      as = Rg(ss, [{
        binding: LM.b,
        visibility: Ms,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: LM.h.texture,
        visibility: Ms,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: LM.h.sampler,
        visibility: Ms,
        sampler: {
          type: "filtering"
        }
      }]),
      Ys = Rg(ss, []);
    this.layout = ss.createPipelineLayout({
      label: Ag,
      bindGroupLayouts: [Ps, Ys, Ys, as]
    });
    const bs = ss.createBuffer({
        label: Ag,
        size: LM.d,
        usage: GPUBufferUsage.UNIFORM
      }),
      gs = Zg(ss);
    this.groups = {
      own: ss.createBindGroup({
        label: Ag,
        layout: Ps,
        entries: [{
          binding: qs,
          resource: Wg(ss)
        }]
      }),
      empty: ss.createBindGroup({
        label: Ag,
        layout: Ys,
        entries: []
      }),
      pack: ss.createBindGroup({
        label: Ag,
        layout: as,
        entries: [{
          binding: LM.b,
          resource: {
            buffer: bs
          }
        }, {
          binding: LM.h.texture,
          resource: gs.view
        }, {
          binding: LM.h.sampler,
          resource: gs.sampler
        }]
      })
    }
  }
  update(ss) {
    var Ms, qs;
    const Ps = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.skyCellsCodeId()) && void 0 !== Ms ? Ms : 0;
    this.readsReach = 0 !== Ps && !0 === (null === ss || void 0 === ss ? void 0 : ss.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), Ps !== this.codeId && (this.codeId = Ps, this.pipeline = null, this.failed = !1, 0 === Ps || this.baked || this.build(Ps));
    const as = this.baked ? null : this.pipeline;
    (as || (this.baked || this.failed) && this.reachDue && null !== (qs = this.reach) && void 0 !== qs && qs.pipeline) && this.submit(as), fg.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
  }
  get baked() {
    return this.tile === this.codeId
  }
  get reachDue() {
    var ss;
    return this.readsReach && this.reached !== this.tile && !(null !== (ss = this.reach) && void 0 !== ss && ss.failed)
  }
  get reachCompiling() {
    return this.readsReach && !!this.reach && !this.reach.pipeline && !this.reach.failed
  }
  get compiling() {
    return 0 !== this.codeId && !this.baked && !this.pipeline && !this.failed || this.reachCompiling
  }
  submit(ss) {
    var Ms;
    const {
      own: qs,
      empty: Ps,
      pack: as
    } = this.groups, Ys = this.device.createCommandEncoder({
      label: Ag
    }), bs = Ys.beginComputePass({
      label: Ag
    });
    ss && (bs.setPipeline(ss), bs.setBindGroup(0, qs), bs.setBindGroup(1, Ps), bs.setBindGroup(2, Ps), bs.setBindGroup(LM.c, as), bs.dispatchWorkgroups(ig.h.workgroups, ig.h.workgroups), this.tile = this.codeId);
    const gs = this.reachDue ? null === (Ms = this.reach) || void 0 === Ms ? void 0 : Ms.pipeline : null;
    gs && (bs.setPipeline(gs), bs.setBindGroup(0, this.reach.group), bs.dispatchWorkgroups(ig.h.reach.workgroups, ig.h.reach.workgroups), this.reached = this.tile), bs.end(), this.device.queue.submit([Ys.finish()])
  }
  build(ss) {
    const Ms = (0, TM.e)(ss).code,
      qs = this.device.createShaderModule({
        label: Ag,
        code: (0, LM.C)() + Ms + ig.c
      }),
      Ps = ig.h.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${Ag}-${Ps}`,
      layout: this.layout,
      compute: {
        module: qs,
        entryPoint: Ps
      }
    }).then((Ms => {
      this.codeId === ss && (this.pipeline = Ms)
    }), (Ms => {
      this.codeId === ss && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", Ms), dM(this.device, "mesh", Ag, Ms))
    }))
  }
  buildReach() {
    const {
      bindings: ss,
      entry: Ms
    } = ig.h.reach, qs = GPUShaderStage.COMPUTE, Ps = Rg(this.device, [{
      binding: ss.values,
      visibility: qs,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: ss.out,
      visibility: qs,
      storageTexture: {
        access: "write-only",
        format: ig.h.reach.format
      }
    }]), as = [{
      binding: ss.values,
      resource: Wg(this.device)
    }, {
      binding: ss.out,
      resource: Eg(this.device)
    }], Ys = {
      group: this.device.createBindGroup({
        label: Ag,
        layout: Ps,
        entries: as
      }),
      pipeline: null,
      failed: !1
    }, bs = this.device.createShaderModule({
      label: `${Ag}-reach`,
      code: ig.e
    }), gs = this.device.createPipelineLayout({
      label: `${Ag}-reach`,
      bindGroupLayouts: [Ps]
    });
    return this.device.createComputePipelineAsync({
      label: `${Ag}-${Ms}`,
      layout: gs,
      compute: {
        module: bs,
        entryPoint: Ms
      }
    }).then((ss => {
      Ys.pipeline = ss
    }), (ss => {
      Ys.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", ss), dM(this.device, "mesh", `${Ag}-reach`, ss)
    })), Ys
  }
}
const Cg = 64;
class eg {
  constructor(ss, Ms, qs, Ps) {
    this.device = ss, this.layout = Ms, this.frameBuffer = qs, this.label = Ps, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(ss) {
    if (ss * Cg <= this.data.length) return !1;
    let Ms = 2 * this.data.length;
    for (; ss * Cg > Ms;) Ms *= 2;
    const qs = new Float32Array(Ms);
    return qs.set(this.data), this.data = qs, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(ss, Ms, qs) {
    let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const as = this.data,
      Ys = ss * Cg;
    let bs = as[Ys + 16] !== qs;
    for (let gs = 0; gs < 16 && !bs; gs++) bs = as[Ys + gs] !== Ms[Ps + gs];
    if (bs) {
      for (let ss = 0; ss < 16; ss++) as[Ys + ss] = Ms[Ps + ss];
      as[Ys + 16] = qs
    }
    return bs
  }
  upload(ss, Ms) {
    this.device.queue.writeBuffer(this.buffer, ss * Na, this.data, ss * Cg, (Ms - ss) * Cg)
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

function hg(ss) {
  return ss.gpu[ps.h.lite] ??= ss.materials.map(((Ms, qs) => ({
    parts: ss,
    range: qs,
    owner: ss.owner
  })))
}

function Ng(ss) {
  var Ms, qs, Ps;
  return null !== (Ms = null !== (qs = null === (Ps = ss.parts.materials[ss.range]) || void 0 === Ps ? void 0 : Ps.mirror) && void 0 !== qs ? qs : ss.owner.material) && void 0 !== Ms ? Ms : null
}
const ug = ["opaque", "alphaTest", "transparent", "text"];

function Vg(ss) {
  for (const Ms of ug) ss[Ms].units.length = 0, ss[Ms].rows.length = 0
}
class wg {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, kM.b)("Lite: ")
  }
  attach(ss, Ms) {
    this.model = ss, this.mirror = Ms
  }
  get worlds() {
    return this.model.nodes.ZX
  }
  get visibility() {
    return this.model.meshes.visibility
  }
  group(ss) {
    return this.groups.get(ss)
  }
  forEachGroup(ss) {
    this.groups.forEach(ss)
  }
  forEachSelected(ss) {
    for (const [Ms, qs] of this.groups)
      for (const Ps of ug)
        for (const as of qs[Ps].units) ss(as.owner, "text" === Ps ? "transparent" : Ps, Ms)
  }
  select(ss, Ms) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(Vg);
    const {
      model: qs,
      mirror: Ps
    } = this;
    if (!qs || !Ps || !ss) return;
    this.rows.length < qs.nodes.capacity && (this.rows = new Int32Array(qs.nodes.capacity));
    const as = this.rows,
      Ys = qs.meshes;
    for (let gs = 0; gs < Ys.looseCount; gs++) {
      const ss = Ys.loose[gs],
        qs = Ps.nodes[ss];
      qs && !qs.isBlocked && qs.isEnabled() && !qs.oX.hasAZeroComponent && Ys.selects(ss, Ms.frustum) && (this.activate(qs, ss), this.selectedCount++)
    }
    const bs = Ys.selectTextPlanes(Ms.frustum, as);
    for (let gs = 0; gs < bs; gs++) {
      const Ms = as[gs],
        Ys = Ps.nodes[Ms],
        bs = qs.meshes.parts[Ms];
      if (!Ys.isVisible || !(Ys.visibility > 0) || 0 === (Ys.layerMask & ss.layerMask) || !bs) continue;
      const vs = this.groupOf(qs.meshes.layer[Ms]).text;
      for (const ss of hg(bs)) vs.units.push(ss), vs.rows.push(Ms);
      this.selectedCount++
    }
  }
  instanceBatch(ss) {
    const Ms = this.batchOf(ss);
    return Ms.dispatched || (Ms.dispatched = Ms.renderSelf = !0, Ms.row = this.rowOf(ss)), Ms
  }
  rowOf(ss) {
    return ss.row
  }
  activate(ss, Ms) {
    if (!ss.yN) {
      const qs = ss;
      if (qs.czs) {
        const ss = this.batchOf(qs);
        ss.dispatched = !0, ss.renderSelf = !0, ss.row = Ms
      }
      return void this.dispatch(qs, Ms, Ms)
    }
    const qs = ss,
      Ps = qs.Szs;
    if (Ps._getWorldMatrixDeterminant() >= 0 !== qs._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${Ps.name}`, `A mirrored InstancedMesh of ${Ps.name} is not drawn yet`);
    const as = this.batchOf(Ps);
    as.instances.push(qs), as.rows.push(Ms), as.dispatched || (as.dispatched = !0, this.dispatch(Ps, Ms, this.rowOf(Ps)))
  }
  batchOf(ss) {
    let Ms = this.batches.get(ss);
    return Ms || (Ms = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(ss, Ms)), Ms.frame !== this.frame && (Ms.frame = this.frame, Ms.dispatched = !1, Ms.renderSelf = !1, Ms.instances.length = 0, Ms.rows.length = 0), Ms
  }
  dispatch(ss, Ms, qs) {
    const {
      layer: Ps,
      parts: as
    } = this.model.meshes;
    if (!as[Ms]) return;
    const Ys = this.groupOf(Ps[Ms]),
      bs = ss;
    for (const gs of hg(as[Ms])) {
      const ss = Ng(gs);
      if (!ss) continue;
      const Ms = ss.needAlphaBlendingForMesh(bs) ? Ys.transparent : ss.needAlphaTestingForMesh(bs) ? Ys.alphaTest : Ys.opaque;
      Ms.units.push(gs), Ms.rows.push(qs)
    }
  }
  groupOf(ss) {
    let Ms = this.groups.get(ss);
    return Ms || (Ms = {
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
    }, this.groups.set(ss, Ms)), Ms
  }
}

function rg(ss) {
  ss.opaque.length = 0, ss.transparent.length = 0
}
class jg {
  constructor() {
    this.fb = new Map, this.enabled = [], this.groups = new Map, this.uz = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(ss) {
    if (this.fb.has(ss)) return;
    const Ms = {
      mesh: ss,
      observer: ss.onEffectiveEnabledStateChangedObservable.add((ss => {
        this.WU(Ms, ss)
      })),
      index: -1,
      steady: null
    };
    this.fb.set(ss, Ms), this.WU(Ms, ss.isEnabled())
  }
  remove(ss) {
    const Ms = this.fb.get(ss);
    Ms && (Ms.observer.remove(!0), this.WU(Ms, !1), this.fb.delete(ss))
  }
  dropSteady() {
    for (const ss of this.fb.values()) ss.steady = null
  }
  base(ss) {
    return this.fb.get(ss)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      fb: this.fb.size
    }
  }
  forEachSelected(ss) {
    for (const [Ms, qs] of this.groups) {
      for (const Ps of qs.opaque) ss(Ps.owner, "opaque", Ms);
      for (const Ps of qs.transparent) ss(Ps.owner, "transparent", Ms)
    }
    for (const Ms of this.uz) ss(Ms.mesh, "opaque", 0)
  }
  group(ss) {
    return this.groups.get(ss)
  }
  forEachGroup(ss) {
    this.groups.forEach(ss)
  }
  select(ss, Ms) {
    if (this.drawn = 0, this.selected = 0, this.uz.length = 0, this.groups.forEach(rg), !ss) return;
    const qs = this.enabled;
    for (let Ps = 0; Ps < qs.length; Ps++) {
      const as = qs[Ps];
      if (as.steady && Ms(as, ss)) {
        this.selected++, this.uz.push(as);
        continue
      }
      const Ys = as.mesh;
      if (Ys.isBlocked || Ys.oX.hasAZeroComponent) continue;
      if (!Ys.isVisible || Ys.visibility <= 0 || 0 === (Ys.layerMask & ss.layerMask)) continue;
      if (Ys.czs) {
        this.warned.has(Ys.name) || (this.warned.add(Ys.name), console.warn(`Lite: thin instance base ${Ys.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: bs
      } = Ys;
      if (!bs) continue;
      Ys.computeWorldMatrix(), this.selected++;
      const gs = this.listsFor(Ys.renderingGroupId);
      for (const ss of hg(bs)) {
        const Ms = Ng(ss);
        Ms && (Ms.needAlphaBlendingForMesh(Ys) ? gs.transparent.push(ss) : gs.opaque.push(ss))
      }
    }
  }
  WU(ss, Ms) {
    if (Ms === ss.index >= 0) return;
    ss.steady = null;
    const qs = this.enabled;
    if (Ms) ss.index = qs.length, qs.push(ss);
    else {
      const Ms = qs.pop();
      Ms !== ss && (qs[ss.index] = Ms, Ms.index = ss.index), ss.index = -1
    }
  }
  listsFor(ss) {
    let Ms = this.groups.get(ss);
    return Ms || (Ms = {
      opaque: [],
      transparent: []
    }, this.groups.set(ss, Ms)), Ms
  }
}
var mg = qs(42878);
class sv {
  constructor() {
    this.bundle = null, this.stale = !0, this.fb = new Set
  }
}
class Mv {
  constructor(ss, Ms, qs) {
    this.device = ss, this.slots = Ms, this.host = qs, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new sv, this.Uy = new sv, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new qb, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = ss => {
      ss.seen !== this.frame && (ss.draw && (ss.draw = null, this.args[5 * ss.slot + 1] = 0, this.argsDirty = !0, this.Uy.stale ||= ss.Uy), this.frame - ss.seen > 120 && (this.records.delete(ss.unit), this.freeSlots.push(ss.slot), ss.recorded && (this.bundleOf(ss).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(ss) {
      var Ms, qs;
      let Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Ms = null === (qs = globalThis.navigator) || void 0 === qs ? void 0 : qs.userAgent) && void 0 !== Ms ? Ms : "";
      const as = ss.adapterInfo;
      return "intel" === (null === as || void 0 === as ? void 0 : as.vendor) && "gen-12lp" === as.architecture && Ps.includes("Windows")
    }(ss), (0, mg.I)(this.direct)
  }
  yE() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, mg.I)(this.directThisFrame)
  }
  add(ss, Ms, qs, Ps) {
    let as = this.records.get(ss);
    return as || (as = this.createRecord(ss), this.records.set(ss, as)), as.recorded && Pv(as, Ms) || (this.bundleOf(as).stale = !0), this.place(as, Ms, qs, Ps), as
  }
  bundleOf(ss) {
    return ss.Uy ? this.Uy : this.main
  }
  addAgain(ss, Ms, qs, Ps) {
    ss.recorded || (this.bundleOf(ss).stale = !0), this.place(ss, Ms, qs, Ps)
  }
  place(ss, Ms, qs, Ps) {
    ss.seen = this.frame, ss.Uy && null === ss.draw && (this.Uy.stale = !0), ss.draw = Ms, this.drawn++, qs && this.slots.write(ss.slot, qs, Ps) && (this.slotsFrom = Math.min(this.slotsFrom, ss.slot), this.slotsTo = Math.max(this.slotsTo, ss.slot));
    const as = this.args,
      Ys = 5 * ss.slot;
    as[Ys] === Ms.count && as[Ys + 1] === Ms.instances && as[Ys + 2] === Ms.first || (as[Ys] = Ms.count, as[Ys + 1] = Ms.instances, as[Ys + 2] = Ms.first, this.argsDirty = !0, this.Uy.stale ||= ss.Uy)
  }
  dX() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(ss) {
    for (const Ms of this.records.values()) Ms.draw && Ms.seen === this.frame && !Ms.Uy && ss(Ms.draw, this.slots.data, Ms.slot * Na / 4)
  }
  resourceDestroyed(ss) {
    this.main.stale ||= this.main.fb.has(ss), this.Uy.stale ||= this.Uy.fb.has(ss)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.Uy.stale = !0
  }
  execute(ss, Ms, qs) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(ss, Ms, qs, "direct"), this.drawn;
    const Ps = this.host.sceneGroup(Ms);
    if (!Ps) return this.main.bundle = null, this.Uy.bundle = null, this.recordedSceneGroup = null, this.encode(ss, Ms, qs, "direct"), this.drawn;
    this.recordedTarget === qs && this.recordedSceneGroup === Ps || (this.recordedTarget = qs, this.recordedSceneGroup = Ps, this.main.stale = !0, this.Uy.stale = !0);
    const as = this.main,
      Ys = this.Uy;
    let bs = !1;
    !as.stale && as.bundle || (as.bundle = this.record(Ms, qs, Ps, "indirect"), bs = !0);
    const gs = (0, mg.o)();
    return (Ys.stale || this.rangedEpoch !== gs) && (this.rangedEpoch = gs, Ys.bundle = this.drawsRanged() ? this.record(Ms, qs, Ps, "Uy") : this.noRangedBundle(), bs = !0), bs && (this.bundles = Ys.bundle ? [as.bundle, Ys.bundle] : [as.bundle]), ss.executeBundles(this.bundles), ss.setBindGroup(0, Ps), this.drawn
  }
  record(ss, Ms, qs, Ps) {
    const as = this.device.createRenderBundleEncoder({
      label: "Uy" === Ps ? "thin-bases-ranged" : "thin-bases",
      colorFormats: ss._colorFormat ? [ss._colorFormat] : [],
      depthStencilFormat: ss._depthStencilFormat,
      sampleCount: ss._sampleCount
    });
    return as.setBindGroup(0, qs), this.encode(as, ss, Ms, Ps), as.finish()
  }
  noRangedBundle() {
    for (const ss of this.records.values()) ss.Uy && (ss.recorded = !1);
    return this.Uy.fb.clear(), this.Uy.stale = !1, null
  }
  drawsRanged() {
    for (const ss of this.records.values())
      if (ss.Uy && ss.draw) return !0;
    return !1
  }
  encode(ss, Ms, qs, Ps) {
    const as = [];
    for (const vs of this.records.values()) "direct" !== Ps && vs.Uy !== ("Uy" === Ps) || (vs.recorded = !1, vs.draw && as.push(vs));
    as.sort(av);
    const Ys = "direct" === Ps ? null : "Uy" === Ps ? this.Uy : this.main;
    null === Ys || void 0 === Ys || Ys.fb.clear(), this.binder.reset();
    let bs = !1;
    for (const vs of as) {
      var gs;
      const as = vs.draw,
        Fs = this.host.pipelineFor(as, Ms, qs);
      if (!Fs) {
        this.host.pipelineCompiling(as, qs) ? bs = !0 : Ys && this.keep(vs, as, Ys.fb);
        continue
      }
      let zs;
      if (vs.Uy && "indirect" !== Ps) {
        const ss = vs.unit.owner;
        zs = "direct" === Ps && (0, mg.v)(ss) || (0, mg.r)(ss) || void 0
      }
      if (Ys && this.keep(vs, as, Ys.fb), 0 === (null === (gs = zs) || void 0 === gs ? void 0 : gs.count)) continue;
      this.binder.bind(ss, as, Fs, this.slots.bindGroup, vs.slot * Na);
      const Xs = 5 * vs.slot;
      if ("indirect" === Ps) {
        as.indexBuffer ? ss.drawIndexedIndirect(this.argsBuffer, 4 * Xs) : ss.drawIndirect(this.argsBuffer, 4 * Xs);
        continue
      }
      const ds = this.args;
      zs ? qv(ss, null !== as.indexBuffer, ds, Xs, zs) : as.indexBuffer ? ss.drawIndexed(ds[Xs], ds[Xs + 1], ds[Xs + 2], 0, 0) : ss.draw(ds[Xs], ds[Xs + 1], ds[Xs + 2], 0)
    }
    Ys && (Ys.stale = bs)
  }
  keep(ss, Ms, qs) {
    ss.recorded = !0, ss.pipelineKey = Ms.pipelineKey, ss.materialGroup = Ms.material.bindGroup, ss.vertexBuffers.length = 0, ss.vertexBuffers.push(...Ms.vertexBuffers), ss.vertexOffsets = Ms.vertexOffsets, ss.indexBuffer = Ms.indexBuffer, ss.indexFormat = Ms.indexFormat;
    for (const Ps of Ms.vertexBuffers) qs.add(Ps);
    Ms.indexBuffer && qs.add(Ms.indexBuffer), qs.add(Ms.material.buffer);
    for (const Ps of Ms.material.bound) Ps && qs.add(Ps)
  }
  createRecord(ss) {
    let Ms = this.freeSlots.pop();
    return void 0 === Ms && (Ms = this.slotCount++, this.grow()), {
      unit: ss,
      slot: Ms,
      Uy: void 0 !== (0, mg.r)(ss.owner),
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
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.Uy.stale = !0), 5 * this.slotCount > this.args.length) {
      const ss = new Uint32Array(2 * this.args.length);
      ss.set(this.args), this.args = ss, this.argsBuffer.destroy(), this.argsBuffer = this.createArgsBuffer(), this.argsDirty = !0, this.main.stale = !0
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

function qv(ss, Ms, qs, Ps, as) {
  const Ys = qs[Ps + 1],
    bs = as.data;
  for (let gs = 0; gs < as.count; gs++) {
    const as = Math.min(bs[2 * gs], Ys),
      vs = Math.min(bs[2 * gs + 1], Ys - as);
    0 !== vs && (Ms ? ss.drawIndexed(qs[Ps], vs, qs[Ps + 2], 0, as) : ss.draw(qs[Ps], vs, qs[Ps + 2], as))
  }
}

function Pv(ss, Ms) {
  if (ss.pipelineKey !== Ms.pipelineKey || ss.materialGroup !== Ms.material.bindGroup || ss.indexBuffer !== Ms.indexBuffer || ss.indexFormat !== Ms.indexFormat || ss.vertexOffsets !== Ms.vertexOffsets || ss.vertexBuffers.length !== Ms.vertexBuffers.length) return !1;
  for (let qs = 0; qs < ss.vertexBuffers.length; qs++)
    if (ss.vertexBuffers[qs] !== Ms.vertexBuffers[qs]) return !1;
  return !0
}

function av(ss, Ms) {
  return ab(ss.draw, Ms.draw)
}

function Yv(ss, Ms, qs) {
  if (ss.gpuVersion === Ms.gpuBuffersVersion) return !0;
  let Ps;
  do {
    if (Ps = Ms.gpuBuffersVersion, !bv(ss, Ms, qs)) return !1
  } while (Ms.gpuBuffersVersion !== Ps);
  return ss.gpuVersion = Ps, ss.fitInstances = 0, !0
}

function bv(ss, Ms, qs) {
  let Ps = null;
  for (let Ys = 0; Ys < ss.slotData.length; Ys++) {
    var as;
    const bs = ss.slotData[Ys],
      gs = bs ? Ms.gpuBuffer(bs) : qs;
    if (!gs) return !1;
    bs && ss.layout.instanceEnds[Ys] < 0 && Ms.cover(bs, Number.POSITIVE_INFINITY), ss.buffers[Ys] = gs;
    const vs = ss.vy[Ys] + (bs ? Ms.gpuOffset(bs) : 0);
    vs !== (null !== (as = Ps) && void 0 !== as ? as : ss.offsets)[Ys] && (Ps ??= ss.offsets.slice(), Ps[Ys] = vs), ss.ends[Ys] = bs ? Ms.gpuEnd(bs) : gs.size
  }
  return Ps && (ss.offsets = Ps), !0
}

function gv(ss, Ms, qs, Ps) {
  if (Ms <= ss.fitInstances) return null;
  const {
    layout: as,
    ends: Ys,
    offsets: bs,
    slotData: gs,
    vy: vs
  } = ss;
  let Fs = !1;
  for (let zs = 0; zs < as.buffers.length; zs++) {
    const ss = as.instanceEnds[zs];
    if (ss < 0) continue;
    const Ps = (Ms - 1) * as.buffers[zs].arrayStride + ss;
    if (Ys[zs] - bs[zs] < Ps) return {
      index: zs,
      needed: Ps
    };
    const Xs = gs[zs];
    Xs && qs.cover(Xs, vs[zs] + Ps) && (Fs = !0)
  }
  return Fs && Yv(ss, qs, Ps), ss.fitInstances = Ms, null
}
var vv = qs(40862),
  Fv = qs(40888);
const zv = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  Xv = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  dv = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  ov = "atlasIdxIn",
  Bv = `((vertexInputs.aPackedLightLevels >> 16u) | ${IM.b.placed}u)`,
  Ov = "u32(vertexInputs.aShaderPackItem.x)",
  Jv = `${IM.b.lifeform}u`;

function iv(ss) {
  return "item" === ss.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const Dv = "bloxdSpEnchant",
  tv = "floor(finalWorld[3].xyz)";

function Gv(ss, Ms, qs) {
  return "placed" === Ms.kind && ss.reads[qs].includes("bloxdFragmentBlockPosition")
}

function Zv(ss, Ms) {
  let [qs, Ps] = ss;
  return qs === Ms.point && Ps === Ms.code
}

function Uv(ss, Ms) {
  var qs;
  return null === (qs = ss.find((ss => ss[Ms]))) || void 0 === qs ? void 0 : qs[Ms]
}

function Qv(ss, Ms) {
  const qs = Uv(ss, "texture"),
    Ps = Uv(ss, "enchantTier"),
    as = Uv(ss, "glow"),
    Ys = Uv(ss, "overlay"),
    bs = Ys ? Ms.filter((ss => Zv(ss, Ys))).length : 0;
  return Ys && 1 === bs ? {
    texture: qs,
    overlay: Ys,
    enchantTier: Ps,
    glow: as
  } : {
    texture: qs,
    enchantTier: Ps,
    glow: as
  }
}

function Wv(ss) {
  if ("item" === ss.kind) {
    return {
      vertexFlags: `(${Ov} & 0xffffu)`,
      varying: "vPackItem",
      value: Ov,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return ss.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: Bv,
    varying: "vPackFlags",
    value: Bv,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function Ev(ss) {
  return "lifeform" === ss.kind ? Jv : "0u"
}

function cv(ss) {
  return !!ss.BLOXD_PLUGIN_ENCHANTMENT
}

function Sv(ss, Ms) {
  const {
    enchantTier: qs
  } = Ms;
  return qs && cv(Ms.defines) && "lifeform" === Ms.kind && kv(ss, "enchantTier") ? qs : null
}

function pv(ss, Ms) {
  return cv(Ms.defines) && kv(ss, "enchantSpeed")
}

function Hv(ss) {
  const {
    overlay: Ms,
    defines: qs
  } = ss;
  if (!Ms || !qs.DIFFUSE) return null;
  const Ps = qs.VERTEXCOLOR || qs.INSTANCESCOLOR && qs.INSTANCES;
  return `vec4f(${Ms.colour}.rgb * uniforms.vDiffuseInfos.y${Ps?" * fragmentInputs.vColor.rgb":""}, ${Ms.colour}.a)`
}
const Kv = "fragmentInputs.vPackTexture";

function nv(ss) {
  const {
    atlas: Ms,
    defines: qs,
    texture: Ps
  } = ss;
  if (Ms || !qs.DIFFUSE) return null;
  if (Ps) return {
    texture: "diffuseSampler",
    ...Ps
  };
  const as = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===qs.DIFFUSEDIRECTUV?"vMainUV1":2===qs.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== ss.kind) return as;
  if (!qs.BLOXD_PLUGIN_ANIMATED) return {
    ...as,
    id: Kv
  };
  const Ys = Qs.e.WGSL,
    bs = (0, Qs.Jb)(Ys, "uAnimStatesNum"),
    gs = (0, Qs.gb)(Ys, (0, vv.d)(Ys), bs),
    vs = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${bs})`,
    layers: [gs],
    uv: `vec2f(${vs}.x, ${vs}.y * ${bs} - ${gs})`,
    levelUv: vs,
    id: Kv
  }
}

function Iv(ss, Ms) {
  return "box" === Ms.kind && !!ss.hooks.surface && null !== nv(Ms)
}

function kv(ss, Ms) {
  return ss.reads.fragment.includes(Ms)
}

function xv(ss) {
  return !!ss.BLOXD_LIGHTING && !ss.BLOXD_UNLIT
}

function Lv(ss, Ms, qs, Ps) {
  const as = ss.filter((ss => {
    let [qs, Ps] = ss;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === qs && Ps === Ms
  }));
  if (1 !== as.length) throw new Error(`A model program for shader packs has ${0===as.length?"no":"more than one"} ${Ps} code before fog (lite/modelShaderPack.ts)`);
  return ss.map((ss => ss === as[0] ? [ss[0], qs] : ss))
}

function Tv(ss, Ms, qs, Ps) {
  const {
    hooks: as
  } = ss, {
    kind: Ys,
    defines: bs
  } = Ms, gs = [...qs];
  var vs;
  Ms.atlas && as.surface && gs.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", VP(ov)]), "item" === Ys && gs.push(["CUSTOM_VERTEX_DEFINITIONS", (0, Qs.i)(Qs.e.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), Iv(ss, Ms) && gs.push(["CUSTOM_VERTEX_DEFINITIONS", (0, Qs.i)(Qs.e.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (vs = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${hP}[min(u32(${vs}) - 1u, arrayLength(&${hP}) - 1u)], ${vs} > 0.5);\n`)]);
  const Fs = Wv(Ms);
  Fs && (as.surface || as.light) && gs.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${Fs.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${Fs.varying} = ${Fs.value};`]);
  let zs = Ps;
  if (Gv(ss, Ms, "fragment") && (gs.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${tv});`]), zs = [...zs, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), kv(ss, "localPosition") && gs.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${iv(Ms)};`]), cv(bs) && as.surface) {
    pv(ss, Ms) && gs.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const qs = Sv(ss, Ms);
    qs && gs.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${qs});`]);
    const Ps = (0, Qs.ub)(Qs.e.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    zs = [...Lv(zs, (0, Fv.g)(Qs.e.WGSL), Ps, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, Fv.b)(Dv)]]
  }
  const {
    overlay: Xs
  } = Ms;
  Xs && Hv(Ms) && as.surface && (zs = zs.filter((ss => !Zv(ss, Xs))));
  const ds = as.light ? function(ss) {
    return "placed" === ss.kind ? {
      name: "terrain",
      engine: (0, Sq.M)(Qs.e.WGSL),
      pack: (0, Sq.$)(Qs.e.WGSL)
    } : ss.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, Sq.H)(Qs.e.WGSL),
      pack: (0, Sq.X)(Qs.e.WGSL)
    } : null
  }(Ms) : null;
  if (ds && (zs = Lv(zs, ds.engine, ds.pack, `${ds.name} light`), "placed" !== Ys && xv(bs))) {
    const ss = bs.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, Qs.Jb)(Qs.e.WGSL, "uEntityLightLevels") : (0, Qs.Vb)(Qs.e.WGSL, "aLightLevels");
    gs.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${Sq.b}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, Sq.Z)(Qs.e.WGSL, ss)])
  }
  return {
    vertexCode: gs,
    fragmentCode: zs
  }
}

function lv(ss, Ms, qs, Ps) {
  return lP(ss, Ms, qs, Ps, "model")
}
const Av = "\t@builtin(position) position: vec4f,\n";

function fv(ss, Ms) {
  const qs = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(ss)[0];
  return `${qs}${Ms}${ss.slice(qs.length)}`
}

function Rv(ss, Ms, qs) {
  let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: as
  } = Ms, Ys = fP(Ms, Ps), {
    kind: bs,
    defines: gs
  } = qs, vs = function(ss, Ms) {
    var qs, Ps, as, Ys;
    const {
      defines: bs
    } = Ms, gs = Wv(Ms), vs = !!bs.FOG, Fs = cv(bs), zs = null !== (qs = null === gs || void 0 === gs ? void 0 : gs.enchantTier) && void 0 !== qs ? qs : Sv(ss, Ms) ? "fragmentInputs.vPackEnchantTier" : "0u", Xs = "lifeform" === Ms.kind && !bs.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (Ps = null === gs || void 0 === gs ? void 0 : gs.vertexFlags) && void 0 !== Ps ? Ps : Ev(Ms),
      vertexLocalPosition: iv(Ms),
      flags: null !== (as = null === gs || void 0 === gs ? void 0 : gs.flags) && void 0 !== as ? as : Ev(Ms),
      normal: "normalW",
      alpha: Xs ? "alpha * baseColor.a" : "alpha",
      alphaOut: Xs ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: vs ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: vs ? "1.0 - fog" : "0.0",
      enchantTier: zs,
      enchantColour: Fs ? `${Dv}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: pv(ss, Ms) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: kv(ss, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: Hv(Ms),
      glow: null !== (Ys = Ms.glow) && void 0 !== Ys ? Ys : null
    }
  }(Ms, qs), Fs = ss.material.slots.has("uAnimDataPerTex"), zs = ss.textures.filter((ss => /^textureAtlas\d+$/.test(ss.name))).length, Xs = qs.atlas && zs > 0 ? {
    count: zs,
    layers: qs.atlas.layers,
    width: qs.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: Fs ? (Ms, qs) => xa(Ms, qs, function(ss) {
      const Ms = ss.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        iX: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: ss => `uniforms.uAnimDataPerTex[${ss}]${Ms}`
      }
    }(ss)) : null,
    ownLayer: Fs && Ms.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, ds = "placed" === bs ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", os = null !== Xs && void 0 !== Xs ? Xs : nv(qs), Bs = function(ss, qs, Ps) {
    let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const Ys = `${yP(Ms,qs)}${Uq(Ms.sky,Ps,Ms.stars)}${as}${rP(ss,Ms.code)}`;
    return `${(0,LM.C)()}${Ys}${xP}${ds}${Ms.code}`
  };
  let {
    vertex: Os,
    fragment: is
  } = ss;
  null !== Xs && void 0 !== Xs && Xs.ownLayer && (Os = lv(Os, VP(ov).trim(), VP(ov, !0).trim(), "texture word"));
  const Ds = sa(as, vs);
  if (Ds) {
    const ss = Gv(Ms, qs, "vertex") ? `\tbloxdSpCell = ${tv};\n` : "";
    Os = lv(Os, zv, `${ss}${Ds.slice(1)}${zv}`, "vertex")
  }
  const ts = `${Gq(Ms.sky,"input.position.xy")}${CP(Ms,Ys,function(ss,Ms){return Ms.TWOSIDEDLIGHTING?ss:`select(-(${ss}), ${ss}, fragmentInputs.frontFacing)`}(vs.normal,gs),vs.flags)}${Ma(as,Ms.strict,Ms.program,os,vs)}`;
  ts && (is = lv(is, Xv, `${ts.slice(1)}${Xv}`, "surface")), Ys && Ms.sunShadow && !gs.TWOSIDEDLIGHTING && (is = lv(is, Av, `${Av}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const Gs = aa(as);
  if (Gs) {
    const ss = Pa(as, xv(gs), !0, vs);
    is = lv(is, dv, `${ss}${Gs.slice(1)}${dv}`, "light")
  }
  const Zs = Iv(Ms, qs) ? uP : "";
  return {
    ...ss,
    vertex: fv(Os, Bs(Xs, !1, !1, Zs)),
    fragment: fv(is, Bs(os, Ys, !0))
  }
}
class yv {
  constructor(ss, Ms) {
    this.resources = ss, this.epoch = Ms, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const ss of this.instances.values()) ss.released = !0, this.resources.destroyBuffer(ss.buffer);
    this.instances.clear()
  }
}

function Cv(ss) {
  return ss.failed && null !== ss.packGroup
}
class ev {
  constructor(ss, Ms, qs) {
    let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new jg,
      as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new wg;
    this.device = ss, this.resources = Ms, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.Aqs = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new qb, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new Wb((ss => this.modelSlot(ss).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, kM.b)("Lite: "), this.renderStates = new tb(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (ss, Ms) => this.keepSteady(ss, Ms), this.lists = void 0, this.slotCount = 0, this.Aqs = Ps, this.modelMeshes = as, this.lists = new Pb(as, Ps, this, this.warnOnce), this.earthSkyDraws = new lg(this, ss, Ms), this.drawDefines = new Ob(Ms, this.warnOnce, ((ss, Ms, qs) => this.programWithModel(ss, Ms, qs)), Cv), this.vertexLayouts = new pb(Ms, ss.limits, this.warnOnce), this.sceneLayout = EM(ss), this.frameLayout = ss.createBindGroupLayout({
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
    }), this.frameBuffer = ss.createBuffer({
      label: "meshes-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.meshSlots = new eg(ss, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = ss.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new Mv(ss, new eg(ss, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (ss, Ms, qs) => this.pipelineFor(ss, Ms, qs),
      pipelineCompiling: (ss, Ms) => !ss.program.failed && !1 !== this.pipelines.get(`${ss.pipelineKey}|${Ms}`),
      sceneGroup: ss => {
        const Ms = qs(ss);
        return Ms || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), Ms
      }
    }), Ms.onDestroy = ss => {
      this.thinBundle.resourceDestroyed(ss)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(ss, Ms, qs) {
    let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const as = {
      order: ss,
      isTransparent: Ms,
      _direct: !Ms,
      bind: (ss, Ms) => this.createBinding(as, Ms, qs, Ps)
    };
    return as
  }
  get pipelinesCompiling() {
    var ss;
    return this.compiling + (null !== (ss = this.skyCells) && void 0 !== ss && ss.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(ss) {
    var Ms;
    null === (Ms = this.earthSkyDraws.earthSkyLut) || void 0 === Ms || Ms.encode(ss)
  }
  prepare(ss, Ms, qs) {
    var Ps, as, Ys;
    let bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = Ms, this.drawDefines.view = Ms, this.thinBundle.yE(), this.writeFrameUniforms();
    const gs = null !== (Ps = null === bs || void 0 === bs ? void 0 : bs.defineFor("model")) && void 0 !== Ps ? Ps : 0;
    this.drawDefines.modelPackVariant = gs, this.earthSkyDraws.skyPackVariant = null !== (as = null === bs || void 0 === bs ? void 0 : bs.defineFor("sky")) && void 0 !== as ? as : 0, !bs || 0 === gs && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new Lg(this.device, bs.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(bs, Ms.eye, bs.uO()), this.refreshSkyPackGroups()), (0 !== (null !== (Ys = null === bs || void 0 === bs ? void 0 : bs.skyCellsCodeId()) && void 0 !== Ys ? Ys : 0) || this.skyCells) && (this.skyCells ??= new yg(this.device), this.skyCells.update(bs)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const vs = ss.activeCamera;
    this.Aqs.select(vs, this.keepSteadyBase), this.modelMeshes.select(vs, Ms), this.lists.collect(ss), qs && this.earthSkyDraws.pushEarthSky(qs, ss.iblIntensity), this.thinBundle.dX(), this.uploadMeshSlots()
  }
  pushDraws(ss, Ms, qs, Ps, as, Ys) {
    let bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const gs = Ys.length;
    for (let vs = 0; vs < qs; vs++) {
      const qs = Ms[vs];
      let gs = this.retainedDraw(ss, qs, Ps, as);
      if (void 0 === gs && (gs = this.drawFor(ss, qs, Ps, as), this.retain(qs, gs)), gs) {
        const ss = qs.owner,
          Ms = bs ? bs[vs] : -1;
        gs.slotOffset = Ms < 0 ? this.writeMeshSlot(ss.getWorldMatrix().m, ss.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[Ms], 16 * Ms), Ys.push(gs)
      }
    }
    return Ys.length - gs
  }
  bundleDraws(ss, Ms, qs) {
    let Ps = 0;
    for (const as of Ms) {
      let Ms = this.retainedDraw(ss, as, qs, !1);
      const Ys = void 0 !== Ms;
      if (void 0 === Ms && (Ms = this.drawFor(ss, as, qs, !1), this.retain(as, Ms)), Ms) {
        const ss = as.owner,
          qs = this.thinBundle.add(as, Ms, ss.getWorldMatrix().m, ss.visibility);
        Ys && this.steadyFrom(as, Ms, qs), Ps++
      }
    }
    return Ps
  }
  steadyFrom(ss, Ms, qs) {
    const Ps = ss.owner,
      as = this.Aqs.base(Ps),
      Ys = Ps.material,
      {
        drawState: bs,
        instance: gs
      } = Ms.inputs.retained;
    if (!as || !Ys || 1 !== ss.parts.materials.length || Ng(ss) !== Ys) return;
    const vs = as.steady ??= {
      unit: ss,
      material: Ys,
      visibility: 1,
      draw: Ms,
      record: qs,
      drawState: bs,
      instance: gs,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    vs.unit = ss, vs.material = Ys, vs.visibility = Ps.visibility, vs.draw = Ms, vs.record = qs, vs.drawState = bs, vs.instance = gs, vs.bindGroup = gs.bindGroup, vs.gpuVersion = this.resources.gpuBuffersVersion, vs.fitInstances = Ms.inputs.fitInstances, vs.worldFlag = Ps.getWorldMatrix().updateFlag, vs.handedFrame = this.frame
  }
  keepSteady(ss, Ms) {
    const qs = ss.steady;
    if (qs.handedFrame !== this.frame - 1 || (this.frame + qs.phase) % 8 === 0) return !1;
    const Ps = ss.mesh,
      {
        unit: as,
        draw: Ys,
        instance: bs,
        drawState: gs
      } = qs,
      vs = Ps.forcedInstanceCount || Ps.eqs;
    if (!Ps.isVisible || Ps.czs || Ps.visibility !== qs.visibility || 0 === (Ps.layerMask & Ms.layerMask) || Ps.material !== qs.material || 0 !== Ps.renderingGroupId || Ps.hasVertexAlpha || !this.drawDefines.definesHold(gs, as, gs.instancing) || qs.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(Ys.inputs, as, gs.instancing, Ys.program) || Ys.program.failed || bs.released || vs <= 0 || vs > qs.fitInstances) return !1;
    if (bs.frame !== this.frame && this.bindMaterial(bs, this.modelUniforms.refreshModelUniforms(Ps.kN(), bs, bs.model, this.view)), !bs.bindable || bs.bindGroup !== qs.bindGroup) return !1;
    const Fs = Ps.computeWorldMatrix(),
      zs = Fs.updateFlag !== qs.worldFlag;
    return qs.worldFlag = Fs.updateFlag, Ys.instances = vs, this.thinBundle.addAgain(qs.record, Ys, zs ? Fs.m : null, qs.visibility), qs.handedFrame = this.frame, this.Aqs.drawn++, !0
  }
  retainedDraw(ss, Ms, qs, Ps) {
    const as = this.inputs.get(Ms),
      Ys = null === as || void 0 === as ? void 0 : as.retained;
    if (!as || !Ys) return;
    const {
      drawState: bs,
      program: gs,
      instance: vs,
      instancing: Fs
    } = Ys, zs = Ms.owner;
    if (vb(zs) !== Fs) return;
    const Xs = this.instanceCount(zs, Fs);
    if (Xs <= 0) return null;
    if (vs.released || gs.failed || bs.program !== gs || !this.drawDefines.programCurrent(bs, Ms, Fs, qs) || !this.inputsStamped(as, Ms, Fs, gs) || zs.isUnIndexed !== Ys.unIndexed || this.indexKey(Ms) !== Ys.indexData) return;
    if (Ys.indexBuffer && Ys.gpuVersion !== this.resources.gpuBuffersVersion) {
      const ss = this.resources.gpuBuffer(Ys.indexData);
      if (!ss) return;
      Ys.indexBuffer = ss, Ys.gpuVersion = this.resources.gpuBuffersVersion
    }
    let ds = !1;
    if (vs.frame !== this.frame && (ds = this.modelUniforms.refreshModelUniforms(ss, vs, vs.model, this.view)), !this.bindMaterial(vs, ds) || !this.withGpuBuffers(as) || !this.instanceBuffersFit(zs.name, as, Xs)) return null;
    const os = this.makeDraw(gs, as, this.renderStates.renderState(bs.model, zs, Ps, as.state), vs, Xs);
    return this.setRange(os, Ms, Ys.indexBuffer, Ys.indexData), os
  }
  retain(ss, Ms) {
    const qs = this.drawDefines.drawStates.get(ss);
    if (!Ms || !qs || qs.program !== Ms.program) {
      const Ms = this.inputs.get(ss);
      return void(Ms && (Ms.retained = null))
    }
    const Ps = ss.owner,
      as = qs.instancing,
      Ys = this.indexKey(ss),
      bs = Ms.inputs.retained;
    bs ? (bs.drawState = qs, bs.instancing = as, bs.program = Ms.program, bs.instance = Ms.material, bs.indexData = Ys, bs.unIndexed = Ps.isUnIndexed, bs.indexBuffer = Ms.indexBuffer, bs.gpuVersion = this.resources.gpuBuffersVersion) : Ms.inputs.retained = {
      drawState: qs,
      instancing: as,
      program: Ms.program,
      instance: Ms.material,
      indexData: Ys,
      unIndexed: Ps.isUnIndexed,
      indexBuffer: Ms.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(ss, Ms, qs, Ps) {
    const as = Ms.owner,
      Ys = Ng(Ms);
    if (!Ys) return null;
    const bs = Ys.getClassName();
    let gs = null;
    if (function(ss) {
        return "LinesMesh" === ss.getClassName()
      }(as)) {
      if (! function(ss) {
          return "ShaderMaterial" === ss.getClassName() && "color" === ss.shaderPath
        }(Ys)) return this.warnOnce(`lines:${bs}`, `A LinesMesh with a ${bs} is not drawn yet (${Ys.name})`), null;
      gs = as
    } else if ("StandardMaterial" !== bs && "LiteMaterial" !== bs) return this.warnOnce(`class:${bs}`, `${bs} is not drawn yet (${Ys.name})`), null;
    const vs = vb(as),
      Fs = this.instanceCount(as, vs);
    if (Fs <= 0) return null;
    const zs = gs ? this.lineProgramFor(as, qs, vs) : this.drawDefines.programFor(ss, Ms, Ys, qs, vs);
    if (!zs || zs.failed) return null;
    const Xs = gs ? null : this.drawDefines.drawStates.get(Ms).model,
      ds = Xs ? this.modelInstance(Xs, zs) : this.materialInstance(as, zs);
    let os = !1;
    if (ds.frame !== this.frame && (gs ? ts(ds.ubo, gs) : os = this.modelUniforms.refreshModelUniforms(ss, ds, ds.model, this.view)), !this.bindMaterial(ds, os)) return null;
    const Bs = this.meshInputs(Ms, zs, vs);
    if (!Bs || !this.instanceBuffersFit(as.name, Bs, Fs)) return null;
    const Os = this.indexKey(Ms);
    let is = null;
    if (Os && !as.isUnIndexed && (is = this.resources.gpuBuffer(Os), !is)) return null;
    const Ds = this.renderStates.renderState(null !== Xs && void 0 !== Xs ? Xs : Ys, as, Ps, Bs.state, gs ? "line-list" : "triangle-list"),
      Gs = this.makeDraw(zs, Bs, Ds, ds, Fs);
    return this.setRange(Gs, Ms, is, Os), Gs
  }
  indexKey(ss) {
    const Ms = ob(ss);
    return Ms ? this.resources.modelIndex(Ms) : null
  }
  setRange(ss, Ms, qs, Ps) {
    qs && (ss.indexBuffer = qs, ss.indexFormat = this.resources.indexFormat(Ps));
    const as = 4 * Ms.range + (qs ? 0 : 2);
    ss.unit = Ms, ss.first = Ms.parts.GJ[as], ss.count = Ms.parts.GJ[as + 1]
  }
  makeDraw(ss, Ms, qs, Ps, as) {
    Ms.state !== qs && (Ms.state = qs, Ms.pipelineKey = `${ss.id}|${Ms.layout.key}|${qs.key}`, Ms.pipeline = null);
    const Ys = Ms.draw ??= {
      program: ss,
      inputs: Ms,
      pipelineKey: "",
      layout: Ms.layout,
      state: qs,
      material: Ps,
      slotOffset: 0,
      vertexBuffers: Ms.buffers,
      vertexOffsets: Ms.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: as,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return Ys.program = ss, Ys.pipelineKey = Ms.pipelineKey, Ys.state = qs, Ys.material = Ps, Ys.vertexOffsets = Ms.offsets, Ys.indexBuffer = null, Ys.instances = as, Ys
  }
  instanceCount(ss, Ms) {
    switch (Ms) {
      case "thin":
        return ss.forcedInstanceCount || ss.eqs;
      case "instanced":
        return this.prepareInstances(ss);
      case "none":
        return 1
    }
  }
  prepareInstances(ss) {
    const Ms = function(ss, Ms) {
      const qs = Ms._userInstancedBuffersStorage,
        Ps = ss.batchUploads.get(Ms);
      if (Ps) {
        var as;
        if (Ps.layout === (null !== (as = null === qs || void 0 === qs ? void 0 : qs.interleavedKinds) && void 0 !== as ? as : null)) return Ps;
        Ps.release()
      }
      return new OM(ss, Ms, qs)
    }(this.resources, ss);
    return Ms.frame !== this.frame && Ms.pack(ss, this.modelMeshes.instanceBatch(ss), this.modelMeshes.worlds, this.frame), Ms.count
  }
  programWithModel(ss, Ms, qs) {
    const Ps = this.modelSlot(ss),
      as = Jb(Ps, ss, qs),
      Ys = this.drawDefines.modelPackKind(ss),
      bs = Ys ? function(ss, Ms, qs, Ps) {
        const as = (0, cs.x)(ss, Ws.l.name),
          Ys = [];
        for (const {
            feature: vs,
            state: Fs,
            active: zs
          }
          of ss.features) {
          var bs, gs;
          const ss = zs ? null === (bs = (gs = (0, xM.f)(vs)).WB) || void 0 === bs ? void 0 : bs.call(gs, Fs) : void 0;
          ss && Ys.push(ss)
        }
        return {
          kind: Ms,
          atlas: null !== as && void 0 !== as && as.active ? (0, Ws.d)(as.state) : null,
          defines: qs,
          ...Qv(Ys, Ps)
        }
      }(ss, Ys, Ms, Ps.fragmentCode) : null;
    if (bs && function(ss) {
        const Ms = ss.defines;
        return (null === ss.atlas || !!Ms.DIFFUSE && 1 === Ms.DIFFUSEDIRECTUV) && !!Ms.NORMAL && !Ms.REFLECTION && !Ms.EMISSIVEASILLUMINATION && !Ms.LINKEMISSIVEWITHDIFFUSE
      }(bs)) {
      const qs = this.modelPackProgram(ss, Ms, `${as}#${Ys}#sp${this.drawDefines.modelPackVariant}`, Ps, bs);
      if (qs && !qs.failed) return qs
    }
    return this.programOnce(as, "standard", null, `a program for ${ss.name}`, (() => oY({
      defines: zb(Ms),
      vertexCode: Ps.vertexCode,
      fragmentCode: Ps.fragmentCode,
      pluginUniforms: Ps.pluginUniforms
    })))
  }
  programOnce(ss, Ms, qs, Ps, as) {
    const Ys = this.programs.get(ss);
    if (Ys || this.unbuildable.has(ss)) return null !== Ys && void 0 !== Ys ? Ys : null;
    let bs;
    try {
      bs = as()
    } catch (gs) {
      return this.unbuildable.add(ss), this.warnOnce(`build:${ss}`, `could not build ${Ps}: ${String(gs)}`), null
    }
    return this.createProgram(ss, bs, Ms, qs)
  }
  refreshSkyPackGroups() {
    const ss = this.shaderPackSky;
    if (!ss || ss.version === this.packSkyVersion) return;
    this.packSkyVersion = ss.version;
    let Ms = !1;
    for (const qs of this.programs.values()) {
      const ss = qs.packParts;
      null !== ss && void 0 !== ss && ss.sky && (qs.packGroup = this.packInputs.bindGroupFor(null, ss.sunShadow, null, ss.sky, ss.noise, ss.cells), Ms = !0)
    }
    Ms && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(ss, Ms, qs, Ps, as) {
    const Ys = this.drawDefines.modelPackVariant,
      bs = {
        depth: !1,
        sunShadow: Kg(Ys, !!this.sunShadow),
        sky: ng(Ys),
        noise: Ig(Ys),
        cells: kg(Ys)
      };
    return this.programOnce(qs, `standard-sp${Ys}`, bs, `a shader pack program for ${ss.name}, which draws without the pack`, (() => {
      const ss = function(ss) {
          return (0, TM.b)(ss, "model")
        }(Ys),
        qs = Tv(ss, as, Ps.vertexCode, Ps.fragmentCode);
      return Rv(oY({
        defines: zb(Ms),
        ...qs,
        pluginUniforms: Ps.pluginUniforms
      }), ss, as, !!this.sunShadow)
    }))
  }
  lineProgramFor(ss, Ms, qs) {
    const Ps = Ds(ss, qs, Ms, this.view);
    let as = this.linePrograms.get(Ps);
    var Ys;
    return as || (as = this.createProgram(`lines#${Ps}`, (Ys = function(ss) {
      const Ms = new Map;
      for (let qs = 0; qs < Fs.length; qs++) ss & 1 << qs && Ms.set(Fs[qs], !0);
      return Ms
    }(Ps), iY({
      defines: Ys,
      vertex: OY,
      fragment: JY,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(Ps, as)), as
  }
  createProgram(ss, Ms, qs) {
    let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const as = this.nextProgramId++,
      Ys = `${qs}-${as}`,
      bs = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      gs = [{
        binding: 0,
        visibility: bs,
        buffer: {
          type: "uniform"
        }
      }];
    for (const zs of Ms.textures) gs.push({
      binding: zs.binding,
      visibility: bs,
      texture: {
        viewDimension: zs.dimension
      }
    }), gs.push({
      binding: zs.samplerBinding,
      visibility: bs,
      sampler: {}
    });
    const vs = this.device.createBindGroupLayout({
        label: Ys,
        entries: gs
      }),
      Fs = {
        key: ss,
        id: as,
        kind: qs,
        program: Ms,
        vertex: this.device.createShaderModule({
          label: `${Ys}-vertex`,
          code: Ms.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${Ys}-fragment`,
          code: Ms.fragment
        }),
        materialLayout: vs,
        pipelineLayout: this.device.createPipelineLayout({
          label: Ys,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, vs, ...Ps ? [pg(this.device, Ps)] : []]
        }),
        packGroup: Ps ? this.packInputs.bindGroupFor(null, Ps.sunShadow, null, Ps.sky, Ps.noise, Ps.cells) : null,
        packParts: Ps,
        failed: !1
      };
    return this.programs.set(ss, Fs), Fs
  }
  writeFrameUniforms() {
    const ss = this.frameUniforms;
    Qb(this.view, ss), this.device.queue.writeBuffer(this.frameBuffer, 0, ss)
  }
  materialInstance(ss, Ms) {
    let qs = this.materials.get(ss);
    if (!qs) {
      const Ms = new Map;
      this.materials.set(ss, Ms);
      const {
        resources: Ps,
        materials: as
      } = this;
      ss.lN.addOnce((() => {
        for (const ss of Ms.values()) ss.released = !0, Ps.destroyBuffer(ss.buffer);
        as.delete(ss)
      })), qs = Ms
    }
    let Ps = qs.get(Ms.key);
    return Ps || (Ps = this.newMaterialInstance(ss, null, Ms), qs.set(Ms.key, Ps)), Ps
  }
  modelInstance(ss, Ms) {
    const qs = this.modelSlot(ss);
    let Ps = qs.instances.get(Ms.key);
    return Ps || (Ps = this.newMaterialInstance(ss, ss, Ms), qs.instances.set(Ms.key, Ps)), Ps
  }
  modelSlot(ss) {
    var Ms;
    let qs = ss.gpu[ps.h.lite];
    return (null === (Ms = qs) || void 0 === Ms ? void 0 : Ms.epoch) !== this.resources.epoch && (qs = new yv(this.resources, this.resources.epoch), ss.gpu[ps.h.lite] = qs), qs
  }
  newMaterialInstance(ss, Ms, qs) {
    const Ps = qs.program.material.floats,
      as = new Float32Array(Ps),
      Ys = new Map;
    return {
      owner: ss,
      model: Ms,
      program: qs,
      data: as,
      uploaded: new Float32Array(Ps).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${ss.name}-uniforms`,
        size: Math.max(16, 4 * Ps),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: Ys,
      ubo: new Ub(qs.program.material.slots, as, Ys),
      bindGroup: null,
      bound: new Array(2 * qs.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(ss) {
    const {
      data: Ms,
      uploaded: qs
    } = ss;
    for (let Ps = 0; Ps < Ms.length; Ps++)
      if (Ms[Ps] !== qs[Ps]) return qs.set(Ms), void this.device.queue.writeBuffer(ss.buffer, 0, Ms)
  }
  bindMaterial(ss, Ms) {
    return ss.frame !== this.frame && (ss.frame = this.frame, Ms || this.uploadIfChanged(ss), ss.bindable = this.bindTextures(ss)), ss.bindable
  }
  bindTextures(ss) {
    const {
      program: Ms,
      bound: qs
    } = ss, Ps = Ms.program.textures;
    let as = !ss.bindGroup,
      Ys = !0;
    for (let bs = 0; bs < Ps.length; bs++) {
      const Ms = ss.textures.get(Ps[bs].name),
        gs = Ms ? this.resources.boundTexture(Ms) : null;
      gs ? qs[2 * bs] === gs.view && qs[2 * bs + 1] === gs.sampler || (qs[2 * bs] = gs.view, qs[2 * bs + 1] = gs.sampler, as = !0) : (Ms || ss.ubo.expected.has(Ps[bs].name) || this.warnOnce(`texture:${ss.owner.name}:${Ps[bs].name}`, `${ss.owner.name} has no ${Ps[bs].name}`), Ys = !1)
    }
    if (!Ys) return as && (ss.bindGroup = null), !1;
    if (as) {
      const as = [{
        binding: 0,
        resource: {
          buffer: ss.buffer
        }
      }];
      for (let ss = 0; ss < Ps.length; ss++) as.push({
        binding: Ps[ss].binding,
        resource: qs[2 * ss]
      }), as.push({
        binding: Ps[ss].samplerBinding,
        resource: qs[2 * ss + 1]
      });
      ss.bindGroup = this.device.createBindGroup({
        label: `${ss.owner.name}-material`,
        layout: Ms.materialLayout,
        entries: as
      })
    }
    return !0
  }
  writeMeshSlot(ss, Ms) {
    let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, ss, Ms, qs), this.slotCount++ * Na
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(ss, Ms, qs, Ps, as) {
    let Ys = this.inputs.get(ss);
    if (!Ys || Ys.program !== Ps || !Hb(Ms, Ys, this.resources, as)) {
      var bs;
      if (Ys = null !== (bs = this.vertexLayouts.resolveInputs(Ms, qs, Ps, as)) && void 0 !== bs ? bs : void 0, !Ys) return null;
      this.inputs.set(ss, Ys)
    }
    return this.withGpuBuffers(Ys)
  }
  meshInputs(ss, Ms, qs) {
    const Ps = this.inputs.get(ss);
    if (Ps && this.inputsStamped(Ps, ss, qs, Ms)) return this.withGpuBuffers(Ps);
    const as = ss.owner,
      Ys = ob(ss),
      bs = this.vertexInputs(ss, as, as.name, Ms, Ys);
    return bs && (bs.geometry = Bb(ss), bs.instanceLayout = this.drawDefines.instanceLayout(as, qs)), bs
  }
  inputsStamped(ss, Ms, qs, Ps) {
    return function(ss, Ms, qs, Ps) {
      return ss.program === qs && ss.geometry === Bb(Ms) && ss.instanceLayout === Ps
    }(ss, Ms, Ps, this.drawDefines.instanceLayout(Ms.owner, qs))
  }
  withGpuBuffers(ss) {
    return Yv(ss, this.resources, this.zeroBuffer) ? ss : null
  }
  instanceBuffersFit(ss, Ms, qs) {
    const Ps = gv(Ms, qs, this.resources, this.zeroBuffer);
    if (Ps) {
      const as = Ms.ends[Ps.index] - Ms.offsets[Ps.index] + Ms.vy[Ps.index];
      return this.warnOnce(`overrun:${ss}`, `${ss} draws ${qs} instances from a ${as}-byte buffer (${Ps.needed} needed)`), !1
    }
    return !0
  }
  createBinding(ss, Ms, qs, Ps) {
    const as = `${Ms._colorFormat}|${Ms._depthStencilFormat}|${Ms._depthCompare}|${Ms._sampleCount}`,
      Ys = KM(this.device, Ms);
    if (ss === this.skyLastRenderable) {
      let qs = null;
      return {
        renderable: ss,
        pipeline: Ys,
        draw: ss => qs ? this.drawSky(ss, Ms, as, qs) : 0,
        update: ss => {
          qs = ss
        }
      }
    }
    return {
      renderable: ss,
      pipeline: Ys,
      draw: ss => (Ps ? Ps.execute(ss, Ms, as) : 0) + this.drawList(ss, Ms, as, qs)
    }
  }
  drawSky(ss, Ms, qs, Ps) {
    const as = this.skyCovered(Ms, qs, Ps),
      Ys = as ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      bs = Ys.length > 0;
    if (bs) {
      var gs;
      const qs = (null !== (gs = Ms._depthCompare) && void 0 !== gs ? gs : cM).startsWith("greater") ? 0 : 1;
      ss.setViewport(0, 0, Ps.targetWidth, Ps.targetHeight, qs, qs)
    }
    const vs = as ? this.earthSkyDraws.skyBodyCover.draw(ss, (Ps => this.drawList(ss, Ms, qs, Ps))) : this.drawList(ss, Ms, qs, Ys);
    return bs && ss.setViewport(0, 0, Ps.targetWidth, Ps.targetHeight, 0, 1), vs
  }
  skyCovered(ss, Ms, qs) {
    const Ps = this.earthSkyDraws.skyBodyCover,
      as = Ps.needs.length > 0 && Ps.fits(qs);
    if (!as && !Ps.aheadOn(qs)) return !1;
    for (const gs of this.lists.skyDraws) this.readyDraw(gs, ss, Ms);
    let Ys = as;
    for (const gs of Ps.needs) Ys = null !== this.pipelineFor(gs, ss, Ms) && Ys;
    let bs = !0;
    for (const gs of Ps.warms) bs = this.settledOn(gs, ss, Ms) && bs;
    for (const gs of Ps.dusk) bs = this.settledOn(gs, ss, Ms) && bs;
    return Ps.warmedOn(Ms, bs), Ys
  }
  settledOn(ss, Ms, qs) {
    return null !== this.pipelineFor(ss, Ms, qs) || ss.program.failed || !1 === this.pipelines.get(`${ss.pipelineKey}|${qs}`)
  }
  drawList(ss, Ms, qs, Ps) {
    let as = 0;
    const Ys = this.binder;
    Ys.reset();
    for (const bs of Ps) {
      const Ps = this.readyDraw(bs, Ms, qs);
      Ps && (Ys.bind(ss, Ps, Ps.inputs.pipeline, this.meshSlots.bindGroup, Ps.slotOffset), Ps.indexBuffer ? ss.drawIndexed(Ps.count, Ps.instances, Ps.first, 0, 0) : ss.draw(Ps.count, Ps.instances, Ps.first, 0), as++)
    }
    return as
  }
  awaitsCells(ss) {
    var Ms;
    return !(null === (Ms = ss.packParts) || void 0 === Ms || !Ms.cells) && ! function(ss) {
      var Ms;
      return null !== (Ms = fg.get(ss)) && void 0 !== Ms && Ms
    }(this.device)
  }
  readyDraw(ss, Ms, qs) {
    const Ps = ss.whileCompiling && this.readyDraw(ss.whileCompiling, Ms, qs),
      as = !!this.pipelineFor(ss, Ms, qs) && (!ss.needs || !!this.pipelineFor(ss.needs, Ms, qs));
    return ss.warms && this.pipelineFor(ss.warms, Ms, qs), as ? ss : Ps
  }
  pipelineFor(ss, Ms, qs) {
    var Ps, as;
    if (ss.program.failed) return null;
    const Ys = this.awaitsCells(ss.program),
      bs = ss.inputs;
    if (bs.pipeline && bs.pipelineTarget === qs) return Ys ? null : bs.pipeline;
    const gs = `${ss.pipelineKey}|${qs}`,
      vs = this.pipelines.get(gs);
    if (void 0 !== vs) return vs && (bs.pipeline = vs, bs.pipelineTarget = qs), Ys ? null : vs || null;
    this.pipelines.set(gs, null);
    const {
      program: Fs,
      layout: zs,
      state: Xs
    } = ss;
    let ds;
    Xs.canvasAlphaOne && (ds = {
      [iM]: 1
    }), Xs.gateOpen && (ds = {
      ...ds,
      [cY]: 1
    });
    const os = {
      label: `standard-${Fs.id}`,
      layout: Fs.pipelineLayout,
      vertex: {
        module: Fs.vertex,
        entryPoint: "main",
        buffers: zs.buffers
      },
      fragment: GM({
        module: Fs.fragment,
        entryPoint: "main",
        constants: ds
      }, Ms, Xs.blend, Xs.colourWrite, Xs.blendAlpha),
      depthStencil: Ms._depthStencilFormat ? {
        format: Ms._depthStencilFormat,
        depthCompare: null !== (Ps = null !== (as = Xs.depthCompare) && void 0 !== as ? as : Ms._depthCompare) && void 0 !== Ps ? Ps : cM,
        depthWriteEnabled: Xs.depthWrite,
        depthBias: Xs.depthBias,
        depthBiasSlopeScale: Xs.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: Ms._sampleCount
      },
      primitive: {
        topology: Xs.topology,
        frontFace: Xs.frontFace,
        cullMode: Xs.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(os).then((ss => {
      this.compiling--, this.pipelines.set(gs, ss)
    }), (ss => {
      this.compiling--, this.reportFailure(Fs, gs, ss)
    })), null
  }
  forEachSunShadowCaster(ss) {
    const Ms = this.caster,
      qs = (qs, Ps, as) => {
        const Ys = qs.unit && function(ss) {
          const Ms = ss.material.model;
          return null !== Ms && (Ms.lifeform || Ms.item) && Ms.castsSunShadow && "triangle-list" === ss.state.topology
        }(qs) ? ob(qs.unit) : null;
        if (!Ys) return;
        const bs = qs.unit.owner;
        switch (Ms.geometry = Ys, Ms.skip = bs.noSunShadowVertices, Ms.indexed = null !== qs.indexBuffer, Ms.first = qs.first, Ms.count = qs.count, Ms.ZX = Ps, Ms.worldAt = as, Ms.instances = null, Ms.instanceCount = 1, Ms.thin = !1, vb(bs)) {
          case "thin": {
            const ss = bs._thinInstanceDataStorage.matrixData;
            if (!ss) return;
            Ms.instances = ss, Ms.instanceCount = Math.min(qs.instances, ss.length / 16), Ms.thin = !0;
            break
          }
          case "instanced": {
            const ss = this.resources.batchUploads.get(bs);
            if (!ss || ss.frame !== this.frame || !this.writeBatchCasters(ss)) return;
            break
          }
        }
        ss(Ms)
      };
    for (const Ps of this.lists.opaqueDraws) qs(Ps, this.meshSlots.data, Ps.slotOffset / 4);
    this.thinBundle.forEachDrawn(qs)
  }
  writeBatchCasters(ss) {
    const {
      caster: Ms
    } = this, qs = ss.packedMatrices, Ps = ss.count;
    Ms.instances = qs, Ms.instanceCount = Ps;
    let as = -1;
    for (let Ys = 0; Ys < Ps; Ys++) {
      const Ms = hv(ss.packedRowMesh(Ys));
      Ms && as < 0 ? (this.casterWorlds.length < 16 * Ps && (this.casterWorlds = new Float32Array(qs.length)), this.casterWorlds.set(qs.subarray(0, 16 * Ys)), as = Ys) : !Ms && as >= 0 && (this.casterWorlds.set(qs.subarray(16 * Ys, 16 * Ys + 16), 16 * as), as++)
    }
    return as >= 0 && (Ms.instances = this.casterWorlds, Ms.instanceCount = as), Ms.instanceCount > 0
  }
  async reportFailure(ss, Ms, qs) {
    const Ps = [];
    let as = !0;
    for (const [Ys, bs] of [
        ["vertex", ss.vertex],
        ["fragment", ss.fragment]
      ]) {
      const ss = await bs.getCompilationInfo();
      for (const Ms of ss.messages) as &&= "error" !== Ms.type, Ps.push(`${Ys}:${Ms.lineNum}:${Ms.linePos} ${Ms.type}: ${Ms.message}`)
    }
    if (as && !ss.packGroup) return this.pipelines.set(Ms, !1), console.error(`Lite: pipeline ${Ms} failed`, qs), void dM(this.device, "mesh", ss.kind, qs);
    ss.failed || (ss.failed = !0, console.error(`Lite: program ${ss.id} failed`, qs, Ps.join("\n"), {
      program: ss.program,
      key: ss.key
    }), dM(this.device, "mesh", ss.kind, qs, as ? null : Ps[0]))
  }
}

function hv(ss) {
  var Ms, qs;
  const Ps = null === (Ms = ss.Gw) || void 0 === Ms || null === (qs = Ms.aShaderPackItem) || void 0 === qs ? void 0 : qs.x;
  return void 0 !== Ps && 0 !== (Ps & IM.j)
}
var Nv = qs(56606),
  uv = qs(56613),
  Vv = qs(56622),
  wv = qs(56575);
const rv = [0, 3, 1, 4, 2, 5];

function jv(ss, Ms, qs, Ps, as) {
  const Ys = qs[0].width;
  try {
    return as ? function(ss, Ms, qs) {
      const Ps = (0, wv.e)(ss, qs, qs, 6);
      for (let as = 0; as < 6; as++)(0, wv.h)(ss, Ps, as, Ms[rv[as]], {
        invertY: !1
      });
      return Ps.texture
    }(ss, qs, Ys) : function(ss, Ms, qs, Ps) {
      const as = ss.createTexture({
        label: "sink-cube",
        size: {
          width: qs,
          height: qs,
          depthOrArrayLayers: 6
        },
        format: Ps,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let Ys = 0; Ys < 6; Ys++) ss.queue.copyExternalImageToTexture({
        source: Ms[rv[Ys]]
      }, {
        texture: as,
        origin: {
          x: 0,
          y: 0,
          z: Ys
        }
      }, {
        width: qs,
        height: qs
      });
      return as
    }(Ms, qs, Ys, 1 === Ps ? "r8unorm" : "rgba8unorm")
  } finally {
    mv(qs)
  }
}

function mv(ss) {
  for (const Ms of null !== ss && void 0 !== ss ? ss : []) null === Ms || void 0 === Ms || Ms.close()
}
async function sF(ss) {
  const Ms = [],
    qs = [];
  if (await Promise.all(ss.map(((ss, Ps) => (Ms[Ps] = null, ss.then((ss => {
      Ms[Ps] = ss
    }), (ss => {
      qs.push(ss)
    })))))), qs.length > 0) throw mv(Ms), qs[0];
  return Ms
}
class MF {
  constructor(ss) {
    this.capacity = ss, this.starts = [], this.lengths = [], this.used = 0, ss > 0 && (this.starts.push(0), this.lengths.push(ss))
  }
  allocate(ss) {
    let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.capacity;
    const {
      starts: qs,
      lengths: Ps
    } = this;
    for (let as = 0; as < qs.length && qs[as] + ss <= Ms; as++) {
      if (Ps[as] < ss) continue;
      const Ms = qs[as];
      return Ps[as] === ss ? (qs.splice(as, 1), Ps.splice(as, 1)) : (qs[as] += ss, Ps[as] -= ss), this.used += ss, Ms
    }
    return -1
  }
  free(ss, Ms) {
    this.used -= Ms;
    const qs = Math.min(ss + Ms, this.capacity);
    qs > ss && this.release(ss, qs - ss)
  }
  take(ss, Ms) {
    const {
      starts: qs,
      lengths: Ps
    } = this;
    let as = qs.length - 1;
    for (; as >= 0 && qs[as] > ss;) as--;
    if (as < 0 || ss + Ms > qs[as] + Ps[as]) throw new Error(`RangeAllocator: [${ss}, ${ss+Ms}) is not free`);
    const Ys = qs[as] + Ps[as];
    qs[as] === ss ? Ys === ss + Ms ? (qs.splice(as, 1), Ps.splice(as, 1)) : (qs[as] = ss + Ms, Ps[as] = Ys - ss - Ms) : (Ps[as] = ss - qs[as], Ys > ss + Ms && (qs.splice(as + 1, 0, ss + Ms), Ps.splice(as + 1, 0, Ys - ss - Ms))), this.used += Ms
  }
  grow(ss) {
    const Ms = this.capacity;
    this.capacity = ss, this.release(Ms, ss - Ms)
  }
  truncate(ss) {
    const {
      starts: Ms,
      lengths: qs
    } = this;
    for (let Ps = Ms.length - 1; Ps >= 0 && Ms[Ps] + qs[Ps] > ss; Ps--) Ms[Ps] >= ss ? (Ms.splice(Ps, 1), qs.splice(Ps, 1)) : qs[Ps] = ss - Ms[Ps];
    this.capacity = ss
  }
  release(ss, Ms) {
    const {
      starts: qs,
      lengths: Ps
    } = this;
    let as = 0,
      Ys = qs.length;
    for (; as < Ys;) {
      const Ms = as + Ys >> 1;
      qs[Ms] < ss ? as = Ms + 1 : Ys = Ms
    }
    const bs = as,
      gs = bs > 0 && qs[bs - 1] + Ps[bs - 1] === ss,
      vs = bs < qs.length && ss + Ms === qs[bs];
    gs && vs ? (Ps[bs - 1] += Ms + Ps[bs], qs.splice(bs, 1), Ps.splice(bs, 1)) : gs ? Ps[bs - 1] += Ms : vs ? (qs[bs] = ss, Ps[bs] += Ms) : (qs.splice(bs, 0, ss), Ps.splice(bs, 0, Ms))
  }
}
const qF = 256;
class PF {
  constructor(ss, Ms) {
    let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = ss, this.onReplaced = Ms, this.mergeGap = qs, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.GJ = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const as = Math.max(qF, Math.ceil(Ps / qF) * qF);
    this.bytes = new Uint8Array(as), this.words = new Uint32Array(this.bytes.buffer), this.GJ = new MF(as / qF)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(ss) {
    return Math.max(1, Math.ceil(ss / qF)) * qF
  }
  allocate(ss) {
    let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss;
    const Ps = PF.slotBytes(ss),
      as = Ps / qF;
    let Ys = this.GJ.allocate(as);
    Ys < 0 && (this.grow(this.GJ.capacity + as), Ys = this.GJ.allocate(as));
    const bs = Ys * qF;
    return this.growTo(bs + Math.max(qs, Ps)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, bs, bs + Ps), Ms && this.bytes.set(new Uint8Array(Ms.buffer, Ms.byteOffset, Math.min(Ms.byteLength, Ps)), bs), this.markDirty(bs, bs + Ps), bs
  }
  growTo(ss) {
    const Ms = Math.ceil(ss / qF);
    Ms > this.GJ.capacity && this.grow(Ms)
  }
  free(ss, Ms) {
    this.freed.push(ss, Ms)
  }
  write(ss, Ms, qs, Ps) {
    let as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (Ps <= 0) return;
    Ps <= 1024 && 0 === (3 & (ss | qs | Ps)) ? this.copyWords(ss >> 2, Ms.buffer, qs >> 2, Ps >> 2) : this.bytes.set(new Uint8Array(Ms.buffer, qs, Ps), ss);
    let Ys = ss + Ps;
    if (as) {
      const Ms = ss + 4 * Math.ceil(Ps / 4);
      this.bytes.fill(0, Ys, Ms), Ys = Ms
    }
    this.markDirty(ss, Ys)
  }
  copyWords(ss, Ms, qs, Ps) {
    let as = this.sourceWords.get(Ms);
    as || (as = new Uint32Array(Ms, 0, Ms.byteLength >> 2), this.sourceWords.set(Ms, as));
    const Ys = this.words;
    for (let bs = 0; bs < Ps; bs++) Ys[ss + bs] = as[qs + bs]
  }
  move(ss, Ms, qs) {
    this.bytes.copyWithin(Ms, ss, ss + qs), this.markDirty(Ms, Ms + qs)
  }
  flush() {
    for (const Ms of this.retired) this.onReplaced(Ms), Ms.destroy();
    this.retired.length = 0;
    const ss = this.dirtyStarts.length;
    if (ss > 0) {
      const {
        dirtyStarts: Ms,
        dirtyEnds: qs,
        order: Ps
      } = this;
      Ps.length = ss;
      for (let gs = 0; gs < ss; gs++) Ps[gs] = gs;
      ss > 1 && Ps.sort(((ss, qs) => Ms[ss] - Ms[qs]));
      const as = this.mergeGap;
      let Ys = Ms[Ps[0]],
        bs = qs[Ps[0]];
      for (let gs = 1; gs < ss; gs++) {
        const ss = Ps[gs];
        Ms[ss] - bs <= as ? bs = Math.max(bs, qs[ss]) : (this.send(Ys, bs), Ys = Ms[ss], bs = qs[ss])
      }
      this.send(Ys, bs), Ms.length = 0, qs.length = 0
    }
    this.holding = !1
  }
  dX() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const ss = this.freed;
    for (let Ms = 0; Ms < ss.length; Ms += 2) this.GJ.free(ss[Ms] / qF, ss[Ms + 1] / qF);
    ss.length = 0
  }
  send(ss, Ms) {
    this.device.queue.writeBuffer(this.gpu, ss, this.bytes.buffer, ss, Ms - ss);
    for (const qs of this.replaced) {
      const Ps = Math.min(Ms, qs.size);
      Ps > ss && this.device.queue.writeBuffer(qs, ss, this.bytes.buffer, ss, Ps - ss)
    }
  }
  markDirty(ss, Ms) {
    ss &= -4, Ms = Ms + 3 & -4, this.holding ? (this.dirtyStarts.push(ss), this.dirtyEnds.push(Ms)) : this.send(ss, Ms)
  }
  grow(ss) {
    const Ms = this.GJ.capacity,
      qs = Math.max(2 * Ms, ss),
      Ps = new Uint8Array(qs * qF);
    Ps.set(this.bytes);
    const as = this.gpu;
    this.gpu = this.createGpu(Ps.byteLength), this.bytes = Ps, this.words = new Uint32Array(Ps.buffer), this.GJ.grow(qs), as && (this.replaced.push(as), this.onReplaced(as)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, Ms * qF)
  }
  createGpu(ss) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: ss,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function aF(ss) {
  return Array.isArray(ss) ? new Float32Array(ss) : ss
}

function YF(ss, Ms, qs, Ps, as) {
  const Ys = us(as),
    bs = Math.min(as, Ps.byteLength);
  if (Ys === bs && Ps.byteOffset % 4 === 0) return void ss.queue.writeBuffer(Ms, qs, Ps.buffer, Ps.byteOffset, Ys);
  const gs = new Uint8Array(Ys);
  gs.set(new Uint8Array(Ps.buffer, Ps.byteOffset, bs)), ss.queue.writeBuffer(Ms, qs, gs)
}

function bF(ss, Ms, qs) {
  const Ps = "linear",
    as = "nearest";
  let Ys = as,
    bs = as,
    gs = "nearest",
    vs = !Ms;
  switch (ss) {
    case 11:
      Ys = Ps, bs = Ps;
      break;
    case 3:
      Ys = Ps, bs = Ps, gs = Ms ? "linear" : "nearest";
      break;
    case 8:
      gs = Ms ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      bs = Ps;
      break;
    case 6:
      bs = Ps, gs = Ms ? "linear" : "nearest";
      break;
    case 7:
      bs = Ps, vs = !0;
      break;
    case 9:
      Ys = Ps;
      break;
    case 10:
      Ys = Ps, gs = Ms ? "linear" : "nearest";
      break;
    case 2:
      Ys = Ps, bs = Ps, qs > 1 ? (gs = "linear", vs = !1) : vs = !0;
      break;
    case 12:
      Ys = Ps, vs = !0;
      break;
    default:
      vs = !0
  }
  return qs > 1 && !vs ? {
    magFilter: Ps,
    minFilter: Ps,
    mipmapFilter: "linear",
    maxAnisotropy: qs
  } : {
    magFilter: Ys,
    minFilter: bs,
    mipmapFilter: gs,
    ...vs ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function gF(ss) {
  return 0 === ss ? "clamp-to-edge" : 2 === ss ? "mirror-repeat" : "repeat"
}
class vF {
  constructor(ss, Ms) {
    let {
      vertexArena: qs = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = ss, this.device = Ms, this.buffers = new WeakMap, this.Zqs = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = qs ? this.createArena() : null
  }
  createArena() {
    return new PF(this.device, (ss => {
      var Ms;
      null === (Ms = this.onDestroy) || void 0 === Ms || Ms.call(this, ss), this.gpuBuffersVersion++
    }))
  }
  rebind(ss, Ms) {
    this.engine = ss, this.device = Ms, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const qs of this.liveUploads) qs.rebind();
    for (const qs of this.rebindWaiters.splice(0)) qs()
  }
  flushUploads() {
    var ss;
    null === (ss = this.arena) || void 0 === ss || ss.flush()
  }
  endUploadFrame() {
    var ss;
    null === (ss = this.arena) || void 0 === ss || ss.dX()
  }
  vertexBufferCreated(ss, Ms, qs) {
    let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qs ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(ss);
    const as = aF(Ms);
    ss.capacity = as.byteLength, this.buffers.set(ss, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: qs && null !== this.arena,
      pending: as,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: Ps
    })
  }
  vertexBufferUpdated(ss, Ms) {
    let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      Ps = arguments.length > 3 ? arguments[3] : void 0;
    const as = this.buffers.get(ss);
    if (!as) return;
    const Ys = aF(Ms),
      bs = void 0 === Ps ? Ys.byteLength : Math.min(Ps, Ys.byteLength);
    this.update(as, Ys, qs, bs)
  }
  vertexBufferFloatsUpdated(ss, Ms, qs, Ps) {
    const as = this.buffers.get(ss);
    if (!as) return;
    const Ys = qs * Float32Array.BYTES_PER_ELEMENT,
      bs = (Ps - qs) * Float32Array.BYTES_PER_ELEMENT;
    as.slot >= 0 && bs > 0 && Ys + bs <= as.size ? this.writeSlot(as, Ys, Ms, Ms.byteOffset + Ys, bs, !1) : as.gpu && bs > 0 && Ys + bs <= as.gpu.size ? this.device.queue.writeBuffer(as.gpu, Ys, Ms.buffer, Ms.byteOffset + Ys, bs) : this.update(as, Ms.subarray(qs, Ps), Ys, bs)
  }
  indexBufferCreated(ss, Ms) {
    let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(ss);
    const Ps = function(ss) {
      if (ss instanceof Uint16Array || ss instanceof Uint32Array) return ss;
      for (let Ms = 0; Ms < ss.length; Ms++)
        if (ss[Ms] >= 65535) return new Uint32Array(ss);
      return new Uint16Array(ss)
    }(Ms);
    ss.is32Bits = 4 === Ps.BYTES_PER_ELEMENT, ss.capacity = Ps.byteLength, this.buffers.set(ss, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: Ps,
      ownsPending: Ps !== Ms,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: qs
    })
  }
  bufferDeleted(ss) {
    const Ms = this.buffers.get(ss);
    null !== Ms && void 0 !== Ms && Ms.gpu ? (this.destroyBuffer(Ms.gpu), this.gpuBuffersVersion++) : Ms && Ms.slot >= 0 && (this.arena.free(Ms.slot, Ms.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(ss)
  }
  update(ss, Ms, qs, Ps) {
    if (ss.slot >= 0) this.updateSlot(ss, Ms, qs, Ps);
    else if (ss.gpu) {
      if (qs + us(Ps) > ss.gpu.size) {
        const Ms = this.device.createBuffer({
            label: ss.label,
            size: us(Math.max(2 * ss.gpu.size, qs + Ps)),
            usage: ss.usage | GPUBufferUsage.COPY_SRC
          }),
          as = this.device.createCommandEncoder();
        as.copyBufferToBuffer(ss.gpu, 0, Ms, 0, ss.gpu.size), this.device.queue.submit([as.finish()]), this.destroyBuffer(ss.gpu), this.gpuBuffersVersion++, ss.gpu = Ms
      }
      YF(this.device, ss.gpu, qs, Ms, Ps)
    } else {
      const Ys = new Uint8Array(Ms.buffer, Ms.byteOffset, Ps),
        bs = ss.pending;
      if (bs && ss.ownsPending && qs + Ps <= bs.byteLength) new Uint8Array(bs.buffer, bs.byteOffset, bs.byteLength).set(Ys, qs);
      else if (bs && 0 === qs && Ps === bs.byteLength && Ms.byteLength === Ps) ss.pending = Ms, ss.ownsPending = !1;
      else {
        var as;
        const Ms = new Uint8Array(Math.max(null !== (as = null === bs || void 0 === bs ? void 0 : bs.byteLength) && void 0 !== as ? as : 0, qs + Ps));
        bs && Ms.set(new Uint8Array(bs.buffer, bs.byteOffset, bs.byteLength)), Ms.set(Ys, qs), ss.pending = Ms, ss.ownsPending = !0
      }
    }
  }
  updateSlot(ss, Ms, qs, Ps) {
    const as = this.arena;
    qs + us(Ps) > ss.size && (ss.size = us(Math.max(2 * ss.size, qs + Ps)), as.growTo(ss.slot + ss.size), this.gpuBuffersVersion++), 0 === Ps ? this.writeSlot(ss, qs, zF, 0, 4, !1) : this.writeSlot(ss, qs, Ms, Ms.byteOffset, Ps, !0)
  }
  writeSlot(ss, Ms, qs, Ps, as, Ys) {
    const bs = Ms + (Ys ? us(as) : as);
    bs > ss.slotBytes && this.moveSlot(ss, bs), this.arena.write(ss.slot + Ms, qs, Ps, as, Ys)
  }
  moveSlot(ss, Ms) {
    const qs = this.arena,
      Ps = PF.slotBytes(Math.max(Ms, Math.min(2 * ss.slotBytes, ss.size))),
      as = qs.allocate(Ps, null, ss.size);
    qs.move(ss.slot, as, ss.slotBytes), qs.free(ss.slot, ss.slotBytes), ss.slot = as, ss.slotBytes = Ps, this.gpuBuffersVersion++
  }
  cover(ss, Ms) {
    const qs = this.buffers.get(ss);
    if (!qs || qs.slot < 0) return !1;
    const Ps = Math.min(Ms, qs.size);
    return !(Ps <= qs.slotBytes) && (this.moveSlot(qs, Ps), !0)
  }
  destroyBuffer(ss) {
    var Ms;
    null === (Ms = this.onDestroy) || void 0 === Ms || Ms.call(this, ss), ss.destroy()
  }
  gpuBuffer(ss) {
    const Ms = this.buffers.get(ss);
    if (!Ms) return null;
    if (Ms.slot >= 0) return this.arena.buffer;
    if (Ms.arena && Ms.pending) {
      const ss = Ms.pending,
        qs = this.arena;
      return Ms.size = us(ss.byteLength), Ms.slotBytes = PF.slotBytes(function(ss) {
        const Ms = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength);
        let qs = Ms.length;
        if (ss.byteOffset % 4 === 0) {
          for (; qs % 4 !== 0 && 0 === Ms[qs - 1];) qs--;
          if (qs % 4 === 0) {
            const Ms = new Uint32Array(ss.buffer, ss.byteOffset, qs / 4);
            let Ps = Ms.length;
            for (; Ps > 0 && 0 === Ms[Ps - 1];) Ps--;
            qs = 4 * Ps
          }
        }
        for (; qs > 0 && 0 === Ms[qs - 1];) qs--;
        return qs
      }(ss)), Ms.slot = qs.allocate(Ms.slotBytes, ss, Ms.size), Ms.pending = null, qs.buffer
    }
    if (!Ms.gpu && Ms.pending) {
      const ss = Ms.pending;
      Ms.gpu = this.device.createBuffer({
        label: Ms.label,
        size: us(ss.byteLength),
        usage: Ms.usage
      }), YF(this.device, Ms.gpu, 0, ss, ss.byteLength), Ms.pending = null
    }
    return Ms.gpu
  }
  gpuOffset(ss) {
    var Ms, qs;
    const Ps = null !== (Ms = null === (qs = this.buffers.get(ss)) || void 0 === qs ? void 0 : qs.slot) && void 0 !== Ms ? Ms : -1;
    return Ps < 0 ? 0 : Ps
  }
  gpuEnd(ss) {
    var Ms, qs;
    const Ps = this.buffers.get(ss);
    return Ps ? Ps.slot >= 0 ? Ps.slot + Ps.size : null !== (Ms = null === (qs = Ps.gpu) || void 0 === qs ? void 0 : qs.size) && void 0 !== Ms ? Ms : 0 : 0
  }
  vertexInput(ss, Ms, qs) {
    var Ps, as, Ys, bs;
    return null !== (Ps = null !== (as = qs && this.modelInput(qs, Ms)) && void 0 !== as ? as : null === (Ys = null !== (bs = this.Zqs.get(ss)) && void 0 !== bs ? bs : this.batchUploads.get(ss)) || void 0 === Ys ? void 0 : Ys.inputs[Ms]) && void 0 !== Ps ? Ps : null
  }
  modelInput(ss, Ms) {
    const qs = this.geometrySlot(ss);
    let Ps = qs.inputs.get(Ms);
    if (void 0 === Ps) {
      const as = ss.vertexAttributes.find((ss => ss.kind === Ms));
      Ps = as ? new JM(this.modelKey(qs, as.data, !1), as.offset, as.stride, as.components, !1, as.glType, as.isNormalized) : null, qs.inputs.set(Ms, Ps)
    }
    return Ps
  }
  modelIndex(ss) {
    return ss.indexData && this.modelKey(this.geometrySlot(ss), ss.indexData, !0)
  }
  geometrySlot(ss) {
    var Ms;
    let qs = ss.gpu[ps.h.lite];
    if ((null === (Ms = qs) || void 0 === Ms ? void 0 : Ms.epoch) !== this.epoch) {
      const Ms = new Map,
        Ps = () => {
          for (const ss of Ms.values()) this.bufferDeleted(ss)
        },
        as = ss => {
          const qs = Ms.get(ss);
          qs && this.vertexBufferUpdated(qs, ss)
        };
      qs = {
        keys: Ms,
        inputs: new Map,
        release: Ps,
        updated: as,
        epoch: this.epoch
      }, ss.gpu[ps.h.lite] = qs
    }
    return qs
  }
  modelKey(ss, Ms, qs) {
    let Ps = ss.keys.get(Ms);
    if (!Ps) {
      if (qs) {
        const ss = {
          capacity: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(ss, Ms, "model-indices"), Ps = ss
      } else Ps = {
        capacity: 0
      }, this.vertexBufferCreated(Ps, Ms, !1, "model-vertices");
      ss.keys.set(Ms, Ps)
    }
    return Ps
  }
  indexFormat(ss) {
    return ss.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(ss, Ms) {
    --ss.refs > 0 || (this.releaseTexture(ss), mv(ss.images), null !== Ms && this.textures.delete(Ms))
  }
  load(ss, Ms) {
    const {
      epoch: qs
    } = this, Ps = Ms.decoded = async function(ss) {
      if ("cube" === ss.kind) return async function(ss) {
        if (6 !== ss.length) throw new Error(`${ss.length} files where six faces were expected`);
        const Ms = await sF(ss.map((ss => MM(ss)))),
          qs = Ms[0].width;
        return sF(Ms.map((async ss => {
          if (ss.width === qs && ss.height === qs) return ss;
          try {
            return await createImageBitmap(ss, {
              ...ms,
              resizeWidth: qs,
              resizeHeight: qs
            })
          } finally {
            ss.close()
          }
        })))
      }(ss.files);
      if ("data" === ss.kind && ss.data) return [await createImageBitmap(new Blob([ss.data]), ms)];
      return [await MM(FF(ss))]
    }(ss.source).then((ss => {
      0 === Ms.refs || qs !== this.epoch ? mv(ss) : Ms.images = ss
    }));
    this.track(Ms, FF(ss.source), Ps, (() => {
      Ms.wanted && !Ms.failed && Ms.refs > 0 && this.upload(ss, Ms)
    }))
  }
  canvasUpdated(ss, Ms, qs) {
    const {
      state: Ps
    } = this.textureSlot(ss);
    Ps.dynamicSource = {
      invertY: Ms,
      premultiplied: qs
    }, Ps.dynamic && this.pushDynamic(ss.source, Ps)
  }
  bindEngineTexture(ss, Ms) {
    this.handleBindings.set(ss, Ms)
  }
  async atlasArrays(ss) {
    const {
      device: Ms,
      epoch: qs
    } = this;
    let Ps;
    try {
      Ps = await PM(Ms, ss)
    } catch (Ys) {
      if (qs === this.epoch) {
        if (!XM(Ms)) throw Ys;
        await new Promise((ss => {
          this.rebindWaiters.push(ss)
        }))
      }
      return this.atlasArrays(ss)
    }
    if (Ps.forEach(((Ms, qs) => {
        this.atlasSources.has(Ms) || this.atlasSources.set(Ms, {
          sources: ss,
          index: qs,
          stride: Ps[0].layers
        })
      })), qs !== this.epoch) return Ps;
    const as = (0, Nv.e)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const bs of Ps) this.handleBindings.has(bs) || this.handleBindings.set(bs, {
      view: bs.texture.createView({
        dimension: "2d-array"
      }),
      sampler: as
    });
    return Ps
  }
  boundTexture(ss) {
    const Ms = this.handleBindings.get(ss);
    if (Ms) return Ms;
    const qs = this.atlasSources.get(ss);
    if (qs) return this.rebuildAtlas(ss, qs), null;
    const Ps = ss;
    if (Ps.released) return null;
    const as = this.textureSlot(Ps, !0),
      {
        state: Ys
      } = as;
    if (!Ys.view && (Ys.wanted = !0, Ys.loading || Ys.failed || this.upload(Ps, Ys), !Ys.view)) return null;
    const bs = this.chosenSampler(Ps, as),
      gs = as.bound;
    return gs && gs.view === Ys.view && gs.sampler === bs ? gs : (as.bound = {
      view: Ys.view,
      sampler: bs
    }, as.bound)
  }
  rebuildAtlas(ss, Ms) {
    let {
      sources: qs,
      index: Ps,
      stride: as
    } = Ms;
    if (this.atlasRebuilds.has(ss)) return;
    this.atlasRebuilds.add(ss);
    const {
      epoch: Ys
    } = this;
    this.atlasArrays(qs).then((Ms => {
      Ms[0].layers === as && Ms[Ps] ? Ys === this.epoch && this.handleBindings.set(ss, this.handleBindings.get(Ms[Ps])) : console.error(`Lite: the new device splits the atlas ${sM(qs.urls[0])} into other arrays than its materials read`)
    }), (ss => {
      console.error(`Lite: could not build the atlas ${sM(qs.urls[0])} again on a new device`, ss)
    }))
  }
  textureLoaded(ss) {
    var Ms, qs;
    return null !== (Ms = null === (qs = this.heldSlot(ss)) || void 0 === qs ? void 0 : qs.state.decoded) && void 0 !== Ms ? Ms : null
  }
  textureFailed(ss) {
    var Ms;
    return !0 === (null === (Ms = this.heldSlot(ss)) || void 0 === Ms ? void 0 : Ms.state.failed)
  }
  heldSlot(ss) {
    const Ms = ss.gpu[ps.h.lite];
    return (null === Ms || void 0 === Ms ? void 0 : Ms.epoch) === this.epoch ? Ms : void 0
  }
  chosenSampler(ss, Ms) {
    const {
      samplingMode: qs,
      wrapU: Ps,
      wrapV: as
    } = ss.sampler, Ys = Ms.state.hasMips, bs = function(ss, Ms) {
      const {
        bilinear: qs,
        trilinear: Ps
      } = ps.k;
      return !Ms && ss !== qs || 11 !== ss && ss !== Ps && ss !== qs ? 1 : 4
    }(qs, Ys), gs = Ms.sampler;
    if (gs && gs.samplingMode === qs && gs.hasMips === Ys && gs.anisotropy === bs && gs.wrapU === Ps && gs.wrapV === as) return gs.sampler;
    const vs = this.samplerFor(qs, Ys, bs, Ps, as);
    return Ms.sampler = {
      samplingMode: qs,
      hasMips: Ys,
      anisotropy: bs,
      wrapU: Ps,
      wrapV: as,
      sampler: vs
    }, vs
  }
  releaseTexture(ss) {
    var Ms, qs;
    ss.view && (null === (qs = this.onDestroy) || void 0 === qs || qs.call(this, ss.view));
    null === (Ms = ss.destroy) || void 0 === Ms || Ms.call(ss)
  }
  textureSlot(ss) {
    let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const qs = ss.gpu[ps.h.lite];
    if ((null === qs || void 0 === qs ? void 0 : qs.epoch) === this.epoch) return qs;
    const Ps = function(ss) {
      let {
        source: Ms,
        sampler: qs
      } = ss;
      return "canvas" === Ms.kind ? null : `${Ms.kind}|${FF(Ms)}|${qs.noMipmap}|${qs.samplingMode}|${qs.invertY}`
    }(ss);
    let as = null === Ps ? void 0 : this.textures.get(Ps);
    var Ys;
    as || (as = {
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
      dynamicSource: null !== (Ys = null === qs || void 0 === qs ? void 0 : qs.state.dynamicSource) && void 0 !== Ys ? Ys : null
    }, null !== Ps && (this.textures.set(Ps, as), this.load(ss, as), Ms && !qs && this.firstBindDecodes++));
    as.refs++;
    const bs = as,
      {
        epoch: gs
      } = this,
      vs = {
        state: as,
        bound: null,
        sampler: null,
        release: () => {
          gs === this.epoch && this.releaseSlot(bs, Ps)
        },
        epoch: gs
      };
    return ss.gpu[ps.h.lite] = vs, vs
  }
  samplerFor(ss, Ms, qs, Ps, as) {
    const Ys = `${ss}|${Ms}|${qs}|${Ps}|${as}`;
    let bs = this.samplers.get(Ys);
    if (!bs) {
      const gs = {
        ...bF(ss, Ms, qs),
        addressModeU: gF(Ps),
        addressModeV: gF(as)
      };
      bs = (0, Nv.e)(this.engine, gs), this.samplers.set(Ys, bs)
    }
    return bs
  }
  upload(ss, Ms) {
    const {
      source: qs,
      sampler: Ps
    } = ss;
    Ms.hasMips = !Ps.noMipmap, "canvas" === qs.kind ? this.createDynamic(qs, Ms) : "cube" === qs.kind ? this.uploadCube(Ms, qs.luminance) : this.uploadImage(Ms, !0 === Ps.invertY, qs.url)
  }
  uploadImage(ss, Ms, qs) {
    const [Ps] = ss.images;
    ss.images = null;
    const {
      epoch: as
    } = this, Ys = (0, uv.b)(this.engine, Ps, {
      mipMaps: ss.hasMips,
      invertY: Ms,
      srgb: !1
    }).then((Ms => {
      Ps.close(), 0 !== ss.refs && as === this.epoch ? (ss.view = Ms.view, ss.destroy = Ms.texture.destroy.bind(Ms.texture)) : Ms.texture.destroy()
    }));
    this.track(ss, qs, Ys)
  }
  track(ss, Ms, qs, Ps) {
    const {
      epoch: as
    } = this;
    ss.loading = !0, this.pending++, qs.catch((qs => {
      as === this.epoch && (ss.failed = !0, console.warn(`Lite: could not load texture ${sM(Ms)}`, qs))
    })).finally((() => {
      as === this.epoch && (ss.loading = !1, this.pending--, null === Ps || void 0 === Ps || Ps())
    }))
  }
  uploadCube(ss, Ms) {
    const qs = ss.images;
    ss.images = null;
    const Ps = jv(this.engine, this.device, qs, (0, ps.A)(Ms), ss.hasMips);
    ss.view = Ps.createView({
      dimension: "cube"
    }), ss.destroy = () => {
      Ps.destroy()
    }
  }
  createDynamic(ss, Ms) {
    const {
      canvas: qs
    } = ss, Ps = (0, Vv.c)(this.engine, Math.max(1, qs.width), Math.max(1, qs.height), {
      mipMaps: Ms.hasMips,
      srgb: !1
    });
    Ms.dynamic = Ps, Ms.view = Ps.view, Ms.destroy = () => {
      Ps.texture.destroy()
    }, this.pushDynamic(ss, Ms)
  }
  pushDynamic(ss, Ms) {
    const qs = Ms.dynamicSource,
      Ps = Ms.dynamic,
      {
        canvas: as
      } = ss;
    if (qs && Ps && 0 !== as.width && 0 !== as.height) return as.width !== Ps.width || as.height !== Ps.height ? (this.releaseTexture(Ms), Ms.dynamic = null, Ms.view = null, void this.createDynamic(ss, Ms)) : void(0, Vv.d)(this.engine, Ps, as, {
      invertY: qs.invertY,
      premultiplyAlpha: qs.premultiplied
    })
  }
}

function FF(ss) {
  return "cube" === ss.kind ? ss.rootUrl : "canvas" === ss.kind ? "canvas" : ss.url
}
const zF = new Uint8Array(4);
var XF = qs(41845);

function dF(ss) {
  const Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  ss._colorAttachment.storeOp = ss._targetSignature._sampleCount > 1 ? Ms : "store";
  const qs = ss._renderPassDescriptor.depthStencilAttachment;
  qs && (qs.depthStoreOp = Ms, qs.stencilStoreOp && (qs.stencilStoreOp = Ms))
}
var oF = qs(40809),
  BF = qs(40303),
  OF = qs(40348),
  JF = qs(40378),
  iF = qs(42882);
const DF = new Float64Array([1, 1, 1]),
  tF = new Float64Array([0, 1, 0]),
  GF = new Float64Array(4),
  ZF = new Float32Array(16),
  UF = new Float64Array(3),
  QF = new Float64Array(4);

function WF(ss, Ms, qs) {
  ss.fov = Ms.fov, ss.near = Ms.near, ss.far = Ms.far, ss.renderWidth = qs.renderWidth, ss.renderHeight = qs.renderHeight, (0, JF.r)(Ms.holderRotation, 0, GF, 0), (0, JF.e)(DF, 0, GF, 0, Ms.holderPosition, 0, ZF);
  const Ps = Ms.cMs;
  UF[0] = Ps[0], UF[1] = Ps[1], UF[2] = Ps[2] + 1;
  const as = ss.viewMatrix;
  (0, JF.l)(Ps, UF, tF, as), (0, JF.k)(as, 0, as), (0, JF.m)(as, ZF, 0, as), (0, JF.k)(as, 0, as);
  const Ys = ss.worldMatrix;
  (0, JF.k)(as, 0, Ys), ss.eye[0] = Ys[12], ss.eye[1] = Ys[13], ss.eye[2] = Ys[14], QF[0] = ss.fov, QF[1] = ss.renderWidth / ss.renderHeight, QF[2] = ss.near, QF[3] = ss.far, (0, JF.q)(QF, ss.projectionMatrix), (0, JF.m)(as, ss.projectionMatrix, 0, ss.viewProjectionMatrix), (0, iF.e)(ss.viewProjectionMatrix, ss.frustum)
}

function EF(ss, Ms) {
  let qs = ss.frustumPlanes;
  qs || (qs = ss.frustumPlanes = Array.from({
    length: 6
  }, (() => new oF.b(0, 0, 0, 0))));
  for (let Ps = 0; Ps < 6; Ps++) {
    const ss = qs[Ps].normal;
    ss._x = Ms[4 * Ps], ss._y = Ms[4 * Ps + 1], ss._z = Ms[4 * Ps + 2], ss._isDirty = !0, qs[Ps].d = Ms[4 * Ps + 3]
  }
}

function cF(ss, Ms) {
  const qs = Ms.clearColor;
  ss.clearColour[0] = qs.r, ss.clearColour[1] = qs.g, ss.clearColour[2] = qs.b, ss.clearColour[3] = qs.a;
  const Ps = Ms.ambientColor;
  ss.ambientColour[0] = Ps.r, ss.ambientColour[1] = Ps.g, ss.ambientColour[2] = Ps.b, ss.animationRatio = Ms.animationRatio, ss.frameId = Ms.frameId, ss.version++
}

function SF(ss, Ms) {
  (0, OF.C)(Ms, ss.skyLightColour, 0, ss.ambientLightColour, 0), ss.pYs.set(Ms.pYs)
}

function pF(ss) {
  const Ms = ss.model.view;
  return Ms.animTick = (0, BF.d)(), Ms.timeMs = performance.now(), cF(Ms, ss.mO), ss.Wd.WB && SF(Ms, ss), ss.model.update(Ms.frameId), Ms
}

function HF(ss) {
  const Ms = ss.mO,
    {
      view: qs,
      EMs: Ps
    } = ss.model;
  return WF(qs, Ps, Ms.hB()), Ms.onBeforeRenderObservable.notifyObservers(Ms), EF(Ms, qs.frustum), Ms.onBeforeCameraRenderObservable.notifyObservers(Ms.activeCamera), pF(ss)
}
var KF = qs(40464),
  nF = qs(40855);

function IF(ss) {
  var Ms, qs;
  const Ps = (0, cs.eb)(ss);
  if (!Ps || Ps.diffuseTexture && (0, nF.j)(ss)) return null;
  const as = null === (Ms = (0, cs.x)(Ps, Ws.l.name)) || void 0 === Ms ? void 0 : Ms.state,
    Ys = null === (qs = (0, cs.x)(Ps, vv.b.name)) || void 0 === qs ? void 0 : qs.state,
    bs = new Float32Array(16);
  return function(ss, Ms, qs, Ps, as) {
    var Ys, bs;
    const gs = Ga;
    as.set(ss.diffuseColor, gs.diffuse), as[gs.diffuse + 3] = ss.alpha, as.set(ss.ambientColor, gs.ambientAndCutoff), as[gs.ambientAndCutoff + 3] = ss.alphaCutOff, as.set(ss.emissiveColor, gs.emissiveAndLevel), as[gs.emissiveAndLevel + 3] = null !== (Ys = null === (bs = ss.diffuseTexture) || void 0 === bs ? void 0 : bs.level) && void 0 !== Ys ? Ys : 1, as[gs.anim + 3] = Ps ? 1 : 0, null !== Ms && void 0 !== Ms && Ms.animDataPerTex ? (as[gs.anim + 1] = BF.c, as[gs.anim + 2] = Ms.animDataPerTex.length / 3 - 1) : qs && (as[gs.anim + 1] = qs.numAnimStates, as[gs.anim + 2] = qs.ticksPerAnimState)
  }(Ps, as, Ys, (0, nF.r)(ss), bs), {
    model: Ps,
    atlas: as,
    texture: as ? "atlas" : Ps.diffuseTexture ? "single" : "none",
    animated: as ? !!as.animDataPerTex : !!Ys,
    liquid: (0, nF.n)(ss),
    customRenderMat: (0, nF.j)(ss),
    uniformData: bs
  }
}
var kF = qs(4575);
class xF {
  constructor(ss) {
    this.units = ss, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
  }
  get ready() {
    return this.bufferReady && (!this.twin || this.twinReady)
  }
  destroy() {
    var ss;
    this.buffer.destroy(), null === (ss = this.twin) || void 0 === ss || ss.destroy()
  }
}
class LF {
  constructor(ss, Ms) {
    this.arena = ss, this.GJ = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.GJ = new MF(Ms);
    const qs = new xF(Ms);
    qs.buffer = this.createBuffer(qs, !1), this.backings.push(qs), this.refresh()
  }
  get capacity() {
    return this.GJ.capacity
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
    let ss = 0;
    for (const Ms of this.backings) ss += Ms.units * (this.arena.unitBytes + (Ms.twin ? this.arena.twinUnitBytes : 0));
    return ss
  }
  holds(ss) {
    return ss.start + ss.length <= this.usable
  }
  bindable(ss) {
    return !ss || !!this.twin
  }
  draws(ss, Ms) {
    return this.holds(ss) && this.bindable(Ms)
  }
  lost(ss) {
    return this.dropped || ss.start + ss.length > this.capacity
  }
  write(ss, Ms) {
    const {
      device: qs,
      unitBytes: Ps
    } = this.arena;
    for (const as of this.backings) {
      const Ys = (as.units - ss.start) * Ps;
      Ys > 0 && qs.queue.writeBuffer(as.buffer, ss.start * Ps, Ms, 0, Math.min(Ms.byteLength, Ys))
    }
  }
  writeLight(ss, Ms) {
    const {
      device: qs,
      twinUnitBytes: Ps,
      verticesPerUnit: as
    } = this.arena, {
      light: Ys,
      count: bs
    } = this.arena.twinLight(Ms, Math.min(Ms.length, ss.length * as));
    for (const gs of this.backings) {
      gs.twin || (gs.twin = this.createBuffer(gs, !0));
      const Ms = (gs.units - ss.start) * as;
      Ms > 0 && qs.queue.writeBuffer(gs.twin, ss.start * Ps, Ys, 0, Math.min(bs, Ms))
    }
  }
  grow(ss) {
    this.arena.assertNotDrawing();
    const {
      device: Ms,
      unitBytes: qs,
      label: Ps
    } = this.arena, as = this.backings[this.backings.length - 1], Ys = new xF(ss), bs = Ms.createCommandEncoder({
      label: `${Ps}-grow`
    });
    Ys.buffer = this.createBuffer(Ys, !1), bs.copyBufferToBuffer(as.buffer, 0, Ys.buffer, 0, as.units * qs), as.twin && (Ys.twin = this.createBuffer(Ys, !0), bs.copyBufferToBuffer(as.twin, 0, Ys.twin, 0, as.units * this.arena.twinUnitBytes)), Ms.queue.submit([bs.finish()]), this.backings.push(Ys), this.GJ.grow(ss)
  }
  retire() {
    this.dropped = !0, this.refresh()
  }
  drop() {
    if (!this.dropped) {
      this.dropped = !0;
      for (const ss of this.backings) ss.destroy();
      this.refresh(), this.arena.remove(this)
    }
  }
  createBuffer(ss, Ms) {
    const {
      device: qs,
      unitBytes: Ps,
      twinUnitBytes: as,
      usage: Ys,
      label: bs
    } = this.arena;
    qs.pushErrorScope("out-of-memory");
    const gs = qs.createBuffer({
      label: Ms ? `${bs}-light` : bs,
      size: ss.units * (Ms ? as : Ps),
      usage: (Ms ? this.arena.twinUsage : Ys) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, qs.popErrorScope().then((qs => {
      this.arena.awaitingVerdict--, this.settle(ss, Ms, !qs, !0)
    }), (qs => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${bs} buffer, taken as failed: ${String(qs)}`), this.settle(ss, Ms, !1, !1)
    })), gs
  }
  settle(ss, Ms, qs, Ps) {
    const as = this.backings.indexOf(ss);
    if (!(this.dropped || as < 0)) {
      if (!qs) {
        if (Ps && this.arena.ranOutOfMemory(ss.units, ss.units * (Ms ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === as) return void this.drop();
        for (const ss of this.backings.splice(as)) ss.destroy();
        return this.GJ.truncate(this.backings[as - 1].units), this.growable = !1, void this.promote()
      }
      Ms ? ss.twinReady = !0 : (ss.bufferReady = !0, this.arena.allocatedBuffer(ss.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: ss
    } = this;
    let Ms = 0;
    for (; Ms + 1 < ss.length && ss[Ms].ready && ss[Ms + 1].ready;) Ms++;
    for (const qs of ss.splice(0, Ms)) qs.destroy();
    this.refresh()
  }
  refresh() {
    const ss = this.backings[0];
    this.buffer = ss.buffer, this.twin = ss.twinReady ? ss.twin : null, this.usable = !this.dropped && ss.bufferReady ? ss.units : 0
  }
}
class TF {
  constructor(ss, Ms, qs, Ps) {
    let {
      verticesPerUnit: as = 1,
      twinUsage: Ys = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = ss, this.unitBytes = Ms, this.usage = qs, this.label = Ps, this.pages = [], this.XX = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, kM.b)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), Ms % 4 !== 0) throw new Error(`${Ps}: ${Ms}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = as, this.twinUsage = Ys, this.twinValueBytes = as > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * as
  }
  twinLight(ss, Ms) {
    if (4 === this.twinValueBytes) return this.widened.length < Ms && (this.widened = new Float32Array(Math.max(Ms, 2 * this.widened.length))), this.widened.set(ss.subarray(0, Ms)), {
      light: this.widened,
      count: Ms
    };
    const qs = Ms % this.verticesPerUnit;
    if (0 === qs) return {
      light: ss,
      count: Ms
    };
    const Ps = Ms - qs + this.verticesPerUnit;
    return this.padded.length < Ps && (this.padded = new Uint16Array(Math.max(Ps, 2 * this.padded.length))), this.padded.set(ss.subarray(0, Ms)), this.padded.fill(0, Ms, Ps), {
      light: this.padded,
      count: Ps
    }
  }
  allocate(ss) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), ss > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const as of this.pages) {
      const Ms = as.GJ.allocate(ss);
      if (Ms >= 0) return {
        page: as,
        start: Ms,
        length: ss
      }
    }
    const Ms = this.pages[this.pages.length - 1];
    if (null !== Ms && void 0 !== Ms && Ms.canGrow) {
      const qs = Math.min(this.ceiling, Math.max(2 * Ms.capacity, Ms.capacity + ss));
      if (qs - Ms.capacity >= ss) return Ms.grow(qs), {
        page: Ms,
        start: Ms.GJ.allocate(ss),
        length: ss
      }
    }
    Ms && Ms !== this.pages[0] && 0 === Ms.GJ.used && Ms.drop();
    const qs = Math.floor(1048576 / this.unitBytes),
      Ps = new LF(this, Math.max(ss, Math.min(this.ceiling, qs)));
    return this.pages.push(Ps), {
      page: Ps,
      start: Ps.GJ.allocate(ss),
      length: ss
    }
  }
  free(ss) {
    this.assertNotDrawing(), ss.page.GJ.free(ss.start, ss.length), this.dropIfEmpty(ss.page)
  }
  reallocate(ss, Ms, qs) {
    if (this.assertNotDrawing(), !ss.page.draws(ss, qs)) {
      this.free(ss);
      const qs = this.allocate(Ms);
      return qs && {
        range: qs,
        uz: !1
      }
    }
    if (ss.page.GJ.free(ss.start, ss.length), Ms <= this.limit)
      for (const as of this.pages) {
        const Ps = as.bindable(qs) ? as.GJ.allocate(Ms, as.usable) : -1;
        if (Ps >= 0) return this.dropIfEmpty(ss.page), {
          range: {
            page: as,
            start: Ps,
            length: Ms
          },
          uz: !1
        }
      }
    ss.page.GJ.take(ss.start, ss.length);
    const Ps = this.allocate(Ms);
    return !Ps || Ps.page.draws(Ps, qs) ? (this.free(ss), Ps && {
      range: Ps,
      uz: !1
    }) : {
      range: Ps,
      uz: !0
    }
  }
  dropIfEmpty(ss) {
    0 === ss.GJ.used && ss !== this.pages[0] && ss !== this.pages[this.pages.length - 1] && ss.drop()
  }
  retire() {
    for (const ss of this.pages) ss.retire()
  }
  remove(ss) {
    const Ms = this.pages.indexOf(ss);
    Ms >= 0 && this.pages.splice(Ms, 1)
  }
  ranOutOfMemory(ss, Ms) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${Ms}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, ss), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, ss) / 2));
    const qs = performance.now();
    qs >= this.shortageUntil && (this.forgetFailedAt = qs + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = qs + 1e3)
  }
  allocatedBuffer(ss) {
    ss >= this.failed && (this.failed = 1 / 0);
    const Ms = Math.min(2 * ss, Math.floor((ss + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, Ms))
  }
  stats() {
    let ss = 0,
      Ms = 0,
      qs = 0,
      Ps = 0;
    for (const as of this.pages) ss += as.capacity, Ms += as.GJ.used, qs += as.hasTwin ? as.capacity * this.twinUnitBytes : 0, Ps += as.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: ss * this.unitBytes,
      usedBytes: Ms * this.unitBytes,
      twinBytes: qs,
      allocatedBytes: Ps
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: ss,
      maxStorageBufferBindingSize: Ms
    } = this.device.limits;
    let qs = Math.floor(Math.min(67108864, ss) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (qs = Math.min(qs, Math.floor(Ms / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (qs = Math.min(qs, Math.floor(Ms / this.twinUnitBytes))), qs
  }
}
const lF = 16383;

function AF(ss, Ms, qs, Ps, as) {
  let Ys = 0;
  for (let bs = qs; bs < Ps; bs += lF) ss.drawIndexed(6 * Math.min(lF, Ps - bs), 1, 0, Ms + 4 * bs, as), Ys++;
  return Ys
}
class fF {
  constructor(ss, Ms) {
    this.recordsGroup = Ms, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const qs = pq.g.strideWithoutAtlas;
    this.vertexArena = new TF(ss, qs, GPUBufferUsage.VERTEX, `terrain-vertices-${qs}`), this.quadArena = new TF(ss, KF.c, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const Ps = (0, Hq.c)(new Uint16Array(98298), lF);
    this.quadPattern = ss.createBuffer({
      label: "terrain-quad-pattern",
      size: Ps.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), ss.queue.writeBuffer(this.quadPattern, 0, Ps)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  replace(ss, Ms, qs, Ps, as) {
    const Ys = Ms.packedVertices,
      bs = Ys ? this.quadArena : this.vertexArena,
      gs = Ys ? qs : Ps,
      vs = ss.vertices;
    let Fs;
    if (vs && vs.page.arena === bs) Fs = bs.reallocate(vs, gs, as);
    else {
      const ss = bs.allocate(gs),
        Ms = !!ss && !!vs && vs.page.draws(vs, as) && !ss.page.draws(ss, as);
      !Ms && vs && vs.page.arena.free(vs), Fs = ss && {
        range: ss,
        uz: Ms
      }
    }
    if (!Fs) return ss.vertices = null, ss.lit = !1, "tooBig";
    const {
      range: zs
    } = Fs, Xs = Ys ? new Uint8Array(Ys.buffer, Ys.byteOffset, Ys.byteLength) : new Uint8Array(Ms.vertices);
    return zs.page.write(zs, Xs), Fs.uz ? zs : (ss.vertices = zs, ss.lit = !1, "placed")
  }
  setLight(ss, Ms) {
    const {
      vertices: qs
    } = ss;
    qs && 0 !== Ms.length && qs.page.live && (Ms.length < ss.vertexCount ? qs.page.arena.warnOnce("shortLight", `a part's ${Ms.length} light values are fewer than its ${ss.vertexCount} vertices, so its light is left as it was`) : (qs.page.writeLight(qs, Ms), ss.lit = !0))
  }
  lightFullSky(ss, Ms) {
    this.fullSky.length < Ms && (this.fullSky = new Uint16Array(Math.max(Ms, 4096)).fill(kF.f));
    for (const qs of ss) {
      const ss = qs.vertices;
      ss.page.live && (ss.page.writeLight(ss, this.fullSky), qs.lit = !0)
    }
  }
  backed(ss) {
    const {
      vertices: Ms
    } = ss;
    return !!Ms && Ms.page.holds(Ms)
  }
  lost(ss) {
    const {
      vertices: Ms
    } = ss;
    return !!Ms && Ms.page.lost(Ms)
  }
  release(ss) {
    ss.vertices && ss.vertices.page.arena.free(ss.vertices), ss.vertices = null, ss.lit = !1
  }
  setDrawing(ss) {
    this.forgetBound()
  }
  draw(ss, Ms, qs) {
    let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ms.faceCount;
    const Ys = Ms.vertices,
      bs = Ys.page,
      gs = qs ? bs.twin : null;
    if (!bs.holds(Ys) || qs && !gs) return 0;
    const {
      verticesPerUnit: vs
    } = bs.arena;
    let Fs = Ys.start * vs;
    this.boundPattern || (ss.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const zs = Ps + as;
    if (vs > 1) return bs.buffer === this.boundRecords && gs === this.boundRecordsLight || (ss.setBindGroup(1, this.recordsGroup(bs.buffer, gs)), this.boundRecords = bs.buffer, this.boundRecordsLight = gs), AF(ss, Fs, Ps, zs, Ms.slot);
    bs.buffer !== this.boundVertices && (ss.setVertexBuffer(0, bs.buffer), this.boundVertices = bs.buffer), gs && gs !== this.boundLight && (ss.setVertexBuffer(1, gs), this.boundLight = gs);
    const Xs = Ms.faceCount;
    return zs <= Xs ? AF(ss, Fs, Ps, zs, Ms.slot) : AF(ss, Fs, Ps, Xs, Ms.slot) + AF(ss, Fs, Math.max(Ps, Xs) - Xs, zs - Xs, Ms.slot)
  }
  get buffersAwaitingVerdict() {
    let ss = 0;
    for (const Ms of this.arenas()) ss += Ms.awaitingVerdict;
    return ss
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class RF {
  constructor(ss, Ms, qs, Ps) {
    this.device = ss, this.splitBefore = Ms, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = ss.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const as = ss.createShaderModule({
      label: "scene-depth-copy",
      code: (Ys = qs._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${Ys?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var Ys;
    ss.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: as,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: as,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((ss => {
      this.pipeline = ss, this.building = !1
    }), (ss => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", ss)
    })), qs._executeWithTransmission = () => this.execute(qs, Ps)
  }
  get compiling() {
    return this.building
  }
  setWanted(ss) {
    this.wanted = ss
  }
  setPlanes(ss, Ms) {
    ss === this.near && Ms === this.far || (this.near = ss, this.far = Ms, this.unproject[0] = ss / (Ms - ss), this.unproject[1] = Ms * ss / (Ms - ss), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var ss, Ms;
    return null !== (ss = null === (Ms = this.copy) || void 0 === Ms ? void 0 : Ms.view) && void 0 !== ss ? ss : null
  }
  execute(ss, Ms) {
    var qs;
    null === (qs = this.retired) || void 0 === qs || qs.destroy(), this.retired = null;
    const Ps = WM(Ms),
      as = ss._transparentBindings,
      Ys = this.wanted && this.pipeline ? this.splitIndex(as) : -1,
      bs = ss._colorAttachment,
      gs = bs.resolveTarget;
    Ys >= 0 && (bs.resolveTarget = void 0, dF(ss, !0));
    let vs = Ps.beginRenderPass(ss._renderPassDescriptor);
    vs.setBindGroup(0, ss._sceneBG);
    let Fs = this.drawList(vs, Ms, ss._opaqueBindings, 0, ss._opaqueBindings.length);
    if (Fs += this.drawList(vs, Ms, ss._directBindings, 0, ss._directBindings.length), Fs += this.drawList(vs, Ms, as, 0, Ys >= 0 ? Ys : as.length), vs.end(), Ys < 0) return Fs;
    dF(ss);
    const zs = ss._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: Xs,
        stencilLoadOp: ds
      } = zs,
      os = bs.loadOp;
    bs.resolveTarget = gs;
    try {
      this.copyDepth(Ps, ss), bs.loadOp = "load", zs.depthLoadOp = "load", ds && (zs.stencilLoadOp = "load"), vs = Ps.beginRenderPass(ss._renderPassDescriptor), vs.setBindGroup(0, ss._sceneBG), Fs += this.drawList(vs, Ms, as, Ys, as.length), vs.end()
    } finally {
      bs.loadOp = os, zs.depthLoadOp = Xs, zs.stencilLoadOp = ds
    }
    return Fs
  }
  splitIndex(ss) {
    for (let Ms = 0; Ms < ss.length; Ms++)
      if (ss[Ms].renderable === this.splitBefore) return Ms;
    return -1
  }
  drawList(ss, Ms, qs, Ps, as) {
    let Ys = null,
      bs = 0;
    for (let gs = Ps; gs < as; gs++) {
      const Ps = qs[gs],
        as = Ps.renderable.mesh;
      as && !1 === as.visible || (Ps.pipeline !== Ys && (ss.setPipeline(Ps.pipeline), Ys = Ps.pipeline), bs += Ps.draw(ss, Ms))
    }
    return bs
  }
  copyDepth(ss, Ms) {
    var qs, Ps;
    const as = (null !== (qs = Ms._config.depth) && void 0 !== qs ? qs : Ms._config.rt)._depthTexture,
      Ys = (null === (Ps = this.copy) || void 0 === Ps ? void 0 : Ps.source) === as ? this.copy : this.remakeCopy(as),
      bs = ss.beginRenderPass(Ys.pass);
    bs.setPipeline(this.pipeline), bs.setBindGroup(0, Ys.bindGroup), bs.draw(3), bs.end()
  }
  remakeCopy(ss) {
    var Ms, qs;
    this.retired = null !== (Ms = null === (qs = this.copy) || void 0 === qs ? void 0 : qs.texture) && void 0 !== Ms ? Ms : null;
    const Ps = this.device.createTexture({
        label: "scene-depth",
        size: [ss.width, ss.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      as = Ps.createView(),
      Ys = this.device.createBindGroup({
        label: "scene-depth-copy",
        layout: this.pipeline.getBindGroupLayout(0),
        entries: [{
          binding: 0,
          resource: ss.createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.unprojectBuffer
          }
        }]
      }),
      bs = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: as,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: ss,
      texture: Ps,
      view: as,
      bindGroup: Ys,
      pass: bs
    }, this.copy
  }
}
const yF = "rgba8unorm";

function CF(ss) {
  return ss ? 15 : 1
}
class eF {
  constructor(ss, Ms, qs, Ps) {
    this.device = ss, this.terrain = Ps, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = Ms._targetSignature._sampleCount > 1, this.cameraBuffer = ss.createBuffer({
      label: "sun-shadow-mask-camera",
      size: 64,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.layout = ss.createBindGroupLayout({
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
    const as = ss.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = ss.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: as,
      entries: []
    });
    const Ys = ss.createShaderModule({
      label: "sun-shadow-mask",
      code: (bs = this.edge, `${(0,LM.C)()}${yP({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${bs?pP:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${CF(bs)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${bs?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var bs;
    ss.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: ss.createPipelineLayout({
        bindGroupLayouts: [this.layout, as, as, pg(ss, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: Ys,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: Ys,
        entryPoint: "maskFragment",
        targets: [{
          format: this.maskFormat
        }]
      }
    }).then((ss => {
      this.pipeline = ss, this.building = !1
    }), (ss => {
      this.building = !1, console.error("Lite: the sun shadow mask's trace failed to build, so terrain reading it is lit", ss)
    }));
    const gs = Ms._executeWithTransmission;
    Ms._executeWithTransmission = ss => this.execute(Ms, qs, (() => gs ? gs(ss) : function(ss, Ms) {
      const qs = WM(Ms).beginRenderPass(ss._renderPassDescriptor);
      qs.setBindGroup(0, ss._sceneBG);
      let Ps = hF(qs, Ms, ss._opaqueBindings);
      return Ps += hF(qs, Ms, ss._directBindings), Ps += hF(qs, Ms, ss._transparentBindings), qs.end(), Ps
    }(Ms, qs)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var ss, Ms;
    return null !== (ss = null === (Ms = this.targets) || void 0 === Ms ? void 0 : Ms.maskView) && void 0 !== ss ? ss : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(ss) {
    ! function(ss, Ms) {
      const qs = ss.worldMatrix,
        Ps = ss.projectionMatrix,
        as = 1 / Ps[0],
        Ys = 1 / Ps[5],
        bs = ss.far * ss.near / (ss.far - ss.near);
      Ms[0] = ss.eye[0], Ms[1] = ss.eye[1], Ms[2] = ss.eye[2], Ms[3] = 2 ** -23 / bs, Ms[4] = qs[0] * as, Ms[5] = qs[1] * as, Ms[6] = qs[2] * as, Ms[7] = bs, Ms[8] = qs[4] * Ys, Ms[9] = qs[5] * Ys, Ms[10] = qs[6] * Ys, Ms[11] = ss.near / (ss.far - ss.near), Ms[12] = qs[8], Ms[13] = qs[9], Ms[14] = qs[10], Ms[15] = 0
    }(ss, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(ss, Ms, qs) {
    if (this.retire(), !this.terrain.readsMask) return qs();
    const Ps = this.targetsFor(ss),
      as = WM(Ms),
      Ys = ss._renderPassDescriptor.depthStencilAttachment;
    this.edge || (Ps.prepass.depthStencilAttachment.view = Ys.view);
    const bs = this.terrain.drawPrepass(as, Ps.prepass, ss._sceneBG);
    if (0 === bs) return qs();
    if (this.trace(as, Ps), this.edge) return bs + 1 + qs();
    const {
      depthLoadOp: gs,
      stencilLoadOp: vs
    } = Ys;
    Ys.depthLoadOp = "load", vs && (Ys.stencilLoadOp = "load");
    try {
      return bs + 1 + qs()
    } finally {
      Ys.depthLoadOp = gs, Ys.stencilLoadOp = vs
    }
  }
  trace(ss, Ms) {
    const qs = this.terrain.sunShadowGroup(),
      Ps = ss.beginRenderPass(Ms.trace);
    this.pipeline && qs && (Ps.setPipeline(this.pipeline), Ps.setBindGroup(0, Ms.bindGroup), Ps.setBindGroup(1, this.empty), Ps.setBindGroup(2, this.empty), Ps.setBindGroup(3, qs), Ps.draw(3)), Ps.end()
  }
  retire() {
    const ss = this.retired;
    var Ms;
    ss && (ss.mask.destroy(), ss.normals.destroy(), null === (Ms = ss.depth) || void 0 === Ms || Ms.destroy(), this.retired = null)
  }
  targetsFor(ss) {
    var Ms, qs;
    const Ps = (null !== (Ms = ss._config.depth) && void 0 !== Ms ? Ms : ss._config.rt)._depthTexture;
    return (null === (qs = this.targets) || void 0 === qs ? void 0 : qs.source) === Ps ? this.targets : this.remake(ss, Ps)
  }
  remake(ss, Ms) {
    var qs;
    this.retired = this.targets;
    const Ps = [Ms.width, Ms.height],
      as = this.device.createTexture({
        label: "sun-shadow-mask",
        size: Ps,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Ys = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: Ps,
        format: yF,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      bs = null !== (qs = ss._targetSignature._depthStencilFormat) && void 0 !== qs ? qs : Ms.format,
      gs = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: Ps,
        format: bs,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      vs = ss._renderPassDescriptor.depthStencilAttachment,
      Fs = bs.includes("stencil"),
      zs = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: Ys.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: gs ? gs.createView() : vs.view,
          depthClearValue: vs.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...Fs ? {
            stencilClearValue: vs.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      Xs = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== gs && void 0 !== gs ? gs : Ms).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: Ys.createView()
        }]
      }),
      ds = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: as.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [CF(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: Ms,
      mask: as,
      maskView: as.createView(),
      normals: Ys,
      depth: gs,
      bindGroup: Xs,
      prepass: zs,
      trace: ds
    }, this.targets
  }
}

function hF(ss, Ms, qs) {
  let Ps = null,
    as = 0;
  for (const Ys of qs) {
    const qs = Ys.renderable.mesh;
    qs && !1 === qs.visible || (Ys.pipeline !== Ps && (ss.setPipeline(Ys.pipeline), Ps = Ys.pipeline), as += Ys.draw(ss, Ms))
  }
  return as
}
const NF = 6e4,
  uF = {
    status: "ok"
  },
  VF = {
    status: "skipped"
  };
async function wF(ss, Ms) {
  const {
    isCancelled: qs
  } = ss;
  if (qs()) return {
    status: "PM"
  };
  const {
    target: Ps
  } = Ms;
  if (!Ps) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const as = [],
    Ys = Promise.all(Array.from(new Set(ss.materials), (async qs => {
      as.push(await async function(ss, Ms, qs, Ps) {
        const as = {
          lighting: ss.lighting,
          dirLightCount: Math.min(ss.dirLightCount, 4),
          WB: ss.runtime
        };
        try {
          const Ys = Ms.material(Ps);
          return Ys && ia(Ms.programKey(Ys, !1, as)) ? (await Ys.ready, ss.isCancelled() ? uF : Ys.bindGroupLayout ? await async function(ss, Ms, qs, Ps) {
            const {
              device: as
            } = ss;
            let Ys, bs;
            as.pushErrorScope("validation");
            try {
              Ys = ss.pipelineBuild(Ms, qs, Ps)
            } finally {
              bs = as.popErrorScope().catch((() => null))
            }
            const [gs, vs] = await Promise.all([bs, Ys.built.then((() => null), (ss => null !== ss && void 0 !== ss ? ss : new Error("pipeline failed")))]);
            if (!gs && !vs) return uF;
            const Fs = await rF(Ys.module),
              zs = Fs.length > 0 ? Fs.map((ss => `${Ys.name} ${ss.lineNum}:${ss.linePos}: ${ss.message}`)).join("\n") : `${Ys.name}: ${jF(null!==vs&&void 0!==vs?vs:gs)}`;
            return {
              status: "failed",
              material: Ms.model.name,
              message: zs
            }
          }(Ms, Ys, Ms.programKey(Ys, "none" !== Ys.texture, as), qs): (console.warn(`Shader pack: skipped the compile check for "${Ps.name}", whose textures failed to load`), VF)) : uF
        } catch (Ys) {
          return {
            status: "failed",
            material: Ps.name,
            message: jF(Ys)
          }
        }
      }(ss, Ms, Ps, qs))
    }))),
    bs = function(ss, Ms) {
      let qs, Ps, as = !1;
      const Ys = new Promise((Ys => {
        var bs;
        qs = setTimeout((() => {
          Ys("timeout")
        }), null !== (bs = Ms.timeoutMs) && void 0 !== bs ? bs : NF), Ps = setInterval((() => {
          Ms.isCancelled() && Ys("PM")
        }), 50), ss.lost.then((() => {
          as = !0, Ys("lost")
        }))
      }));
      return {
        signal: Ys,
        lost: () => as,
        dispose: () => {
          clearTimeout(qs), clearInterval(Ps)
        }
      }
    }(Ms.device, ss);
  let gs;
  try {
    gs = await Promise.race([Ys.then((() => "done")), bs.signal])
  } finally {
    bs.dispose()
  }
  if ("PM" === gs || qs()) return {
    status: "PM"
  };
  const vs = as.find((ss => "failed" === ss.status));
  return vs && "lost" !== gs && !bs.lost() && await new Promise((ss => {
    setTimeout(ss, 0)
  })), "lost" === gs || bs.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : vs ? {
    status: "failed",
    failure: {
      material: vs.material,
      message: vs.message
    }
  } : "timeout" === gs ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(Fs=ss.timeoutMs)&&void 0!==Fs?Fs:NF)/1e3} s`), {
    status: "skipped"
  }) : as.some((ss => "skipped" === ss.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var Fs
}
async function rF(ss) {
  if (!ss) return [];
  try {
    return (await ss.getCompilationInfo()).messages.filter((ss => "error" === ss.type))
  } catch {
    return []
  }
}

function jF(ss) {
  var Ms;
  return null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.message) && void 0 !== Ms ? Ms : String(ss)
}

function mF(ss, Ms, qs, Ps, as) {
  ia(Ms) ? rF(Ps).then((Ms => {
    const [Ps] = Ms;
    dM(ss, "terrain", qs, as, Ps ? `${Ps.lineNum}:${Ps.linePos} error: ${Ps.message}` : null)
  })) : dM(ss, "terrain", qs, as)
}
var sz = qs(40470),
  Mz = qs(40479),
  qz = qs(40485),
  Pz = qs(4558);

function az(ss, Ms, qs, Ps, as) {
  const Ys = Math.hypot(qs[0], qs[1], qs[2]);
  if (!(Ys > 0)) return;
  const bs = [qs[0] / Ys, qs[1] / Ys, qs[2] / Ys],
    gs = [Math.floor(Ms[0]), Math.floor(Ms[1]), Math.floor(Ms[2])],
    vs = [0, 0, 0],
    Fs = [1 / 0, 1 / 0, 1 / 0],
    zs = [1 / 0, 1 / 0, 1 / 0];
  for (let os = 0; os < 3; os++) bs[os] > 0 ? (vs[os] = 1, Fs[os] = (gs[os] + 1 - Ms[os]) / bs[os], zs[os] = 1 / bs[os]) : bs[os] < 0 && (vs[os] = -1, Fs[os] = (gs[os] - Ms[os]) / bs[os], zs[os] = -1 / bs[os]);
  const {
    bX: Xs
  } = ss;
  let ds = ss.Xss(gs[0], gs[1], gs[2]);
  for (;;) {
    const Ms = Fs[0] < Fs[1] ? Fs[0] < Fs[2] ? 0 : 2 : Fs[1] < Fs[2] ? 1 : 2;
    if (Fs[Ms] > Ps) return;
    const qs = vs[Ms] > 0 ? gs[Ms] + 1 : gs[Ms];
    gs[Ms] += vs[Ms], Fs[Ms] += zs[Ms];
    const Ys = ss.Xss(gs[0], gs[1], gs[2]),
      bs = Ys !== ds && !(ss.opaque[ds] && ss.opaque[Ys]);
    if (bs) {
      const Ps = [gs[0], gs[1], gs[2]];
      Ps[Ms] = qs;
      const Ys = Math.floor(Ps[0] / Xs),
        bs = Math.floor(Ps[1] / Xs),
        vs = Math.floor(Ps[2] / Xs);
      !ss.isDrawn(Ys, bs, vs) && ss.hasParts(Ys, bs, vs) && as.add(`${Ys},${bs},${vs}`)
    }
    if (bs && ss.occluders[Ys]) return;
    ds = Ys
  }
}

function Yz(ss, Ms) {
  return ss.group - Ms.group || ss.nearest - Ms.nearest
}
class bz {
  constructor(ss, Ms) {
    this.device = ss, this.pG = Ms, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
  }
  createBuffer() {
    return this.device.createBuffer({
      label: "terrain-chunk-slots",
      size: this.data.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  allocate() {
    var ss;
    const Ms = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.next++;
    if (8 * Ms >= this.data.length) {
      const ss = new Float32Array(2 * this.data.length);
      ss.set(this.data), this.data = ss, this.words = new Uint32Array(ss.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.pG()
    }
    return Ms
  }
  release(ss) {
    this.free.push(ss)
  }
  set(ss, Ms, qs, Ps, as) {
    const Ys = 8 * ss + Sa;
    this.data[Ys] = Ms, this.data[Ys + 1] = qs, this.data[Ys + 2] = Ps, this.setVisibility(ss, as)
  }
  setVisibility(ss, Ms) {
    this.data[8 * ss + pa] = Ms, this.markDirty(ss, ss)
  }
  setFaces(ss, Ms, qs) {
    const Ps = 8 * ss;
    this.words[Ps + Ha] = Ms, this.words[Ps + Ka] = qs, this.markDirty(ss, ss)
  }
  markDirty(ss, Ms) {
    this.dirtyMin = Math.min(this.dirtyMin, ss), this.dirtyMax = Math.max(this.dirtyMax, Ms)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const gz = ca,
  vz = !0;
const Fz = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: gz.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  zz = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class Xz {
  constructor(ss) {
    this.device = ss, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(ta), this.dirLightUniforms = this.frameUniforms.subarray(Da.dirLights, Da.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, kM.b)(), this.faceGroups = !0, this.visibilityGraph = vz, this.visCull = vz, this.visCheck = !1, this.visCullMinDistance = qz.d, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new Oz, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.WB = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new fF(ss, ((ss, Ms) => this.recordsGroup(ss, Ms))), this.slots = new bz(ss, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = EM(ss), this.frameLayout = ss.createBindGroupLayout({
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
    }), this.frameBuffer = ss.createBuffer({
      label: "terrain-frame",
      size: this.frameUniforms.byteLength,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.frameBindGroup = this.createFrameBindGroup(), this.sampler = ss.createSampler({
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
      bind: (ss, Ms) => this.createBinding(this.opaqueRenderable, Ms, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (ss, Ms) => this.createBinding(this.transparentRenderable, Ms, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(ss, Ms) {
    this.sceneDepth = new RF(this.device, this.transparentRenderable, ss, Ms)
  }
  createFrameBindGroup() {
    let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
          buffer: null !== ss && void 0 !== ss ? ss : this.slots.buffer
        }
      }, {
        binding: 3,
        resource: {
          buffer: null !== Ms && void 0 !== Ms ? Ms : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(ss, Ms) {
    const qs = null !== Ms && void 0 !== Ms ? Ms : ss;
    let Ps = this.recordsGroups.get(qs);
    return Ps || (Ps = this.createFrameBindGroup(ss, Ms), this.recordsGroups.set(qs, Ps)), Ps
  }
  setChunkMesh(ss, Ms, qs) {
    var Ps;
    let as = this.chunks.get(ss);
    as ? (this.dropPending(as), this.remeshOwed.delete(as)) : (as = {
      mesh: ss,
      slot: this.slots.allocate(),
      origin: [qs[0], qs[1], qs[2]],
      material: null,
      vertices: null,
      lit: !1,
      faceCount: 0,
      vertexCount: 0,
      packed: !1,
      lostRemeshes: 0,
      pendingLosses: 0,
      lostRetryAt: 0,
      visibility: ss.visibility,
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
    }, this.chunks.set(ss, as), this.writeSlot(as));
    const Ys = (0, KF.e)(Ms),
      bs = {
        material: ss.material ? this.materialFor(ss.material) : null,
        packed: !!Ms.packedVertices,
        vertexCount: Ys,
        faceCount: Ys / 4,
        faceGroups: null !== (Ps = Ms.faceGroups) && void 0 !== Ps ? Ps : null
      };
    if (0 === bs.faceCount) return this.geometry.release(as), void this.setShape(as, bs);
    const gs = this.geometry.replace(as, Ms, bs.faceCount, Ys, this.lighting);
    if ("tooBig" === gs) return this.setShape(as, bs), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${as.vertexCount} vertices is more than a buffer may hold, and is left out.`);
    "placed" === gs ? (as.pendingLosses = 0, this.setShape(as, bs), this.setFaces(as)) : this.pending.set(as, {
      ...bs,
      slot: as.slot,
      vertices: gs,
      lit: !1
    }), Ms.SB && this.setChunkMeshLight(ss, Ms.SB)
  }
  setChunkMeshLight(ss, Ms) {
    const qs = this.chunks.get(ss);
    var Ps;
    qs && this.geometry.setLight(null !== (Ps = this.pending.get(qs)) && void 0 !== Ps ? Ps : qs, Ms)
  }
  setShape(ss, Ms) {
    ss.material = Ms.material, ss.packed = Ms.packed, ss.vertexCount = Ms.vertexCount, ss.faceCount = Ms.faceCount;
    const {
      faceGroups: qs
    } = Ms;
    if (ss.faceGroups = qs, qs) {
      const Ms = sz.n;
      ss.planePX = qs[Ms], ss.planeNX = qs[Ms + 1], ss.planePY = qs[Ms + 2], ss.planeNY = qs[Ms + 3], ss.planePZ = qs[Ms + 4], ss.planeNZ = qs[Ms + 5]
    }
    this.drawWhole(ss)
  }
  setFaces(ss) {
    ss.packed && this.slots.setFaces(ss.slot, ss.vertices.start + ss.faceCount, ss.faceCount)
  }
  dropPending(ss) {
    const Ms = this.pending.get(ss);
    Ms && (this.geometry.release(Ms), this.pending.delete(ss))
  }
  settlePending(ss, Ms) {
    const qs = Ms.vertices,
      {
        page: Ps
      } = qs;
    Ps.lost(qs) ? (this.dropPending(ss), this.remeshOwed.add(ss)) : Ps.draws(qs, this.lighting) ? (ss.pendingLosses = 0, this.geometry.release(ss), this.pending.delete(ss), this.setShape(ss, Ms), ss.vertices = qs, ss.lit = Ms.lit, this.setFaces(ss)) : this.lighting && !Ms.lit && this.geometry.lightFullSky([Ms], Ms.vertexCount)
  }
  drawStats() {
    let ss = this.transparent.length;
    for (const Ms of this.opaqueBatches) ss += Ms.meshes.length;
    return {
      drawn: ss,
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
  removeChunkMesh(ss) {
    const Ms = this.chunks.get(ss);
    Ms && (this.dropPending(Ms), this.remeshOwed.delete(Ms), this.geometry.release(Ms), this.slots.release(Ms.slot), this.chunks.delete(ss))
  }
  remeshLost(ss, Ms) {
    this.geometry.release(Ms), this.remesh(ss, Ms, Ms.lostRemeshes++)
  }
  remesh(ss, Ms, qs) {
    Ms.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** qs);
    const Ps = ss.ZX,
      [as, Ys, bs] = Ps.Sbs(Ms.origin[0], Ms.origin[1], Ms.origin[2]),
      gs = Ps.HO.KO(as, Ys, bs);
    gs && (gs.SO = !0, gs.IO = !0, Ps.pO(gs, !1))
  }
  chooseFaceRanges(ss, Ms, qs) {
    const Ps = this.faceRanges;
    ss.faceMask = qs, ss.rangeCount = (0, Mz.j)(Ms, qs, Ps), ss.first0 = Ps[0], ss.count0 = Ps[1], ss.first1 = Ps[2], ss.count1 = Ps[3]
  }
  drawWhole(ss) {
    ss.faceMask = -1, ss.faceEpoch = -1, ss.rangeCount = 1, ss.first0 = 0, ss.count0 = ss.faceCount
  }
  writeSlot(ss) {
    const [Ms, qs, Ps] = this.originOffset;
    this.slots.set(ss.slot, ss.origin[0] - Ms, ss.origin[1] - qs, ss.origin[2] - Ps, ss.visibility)
  }
  materialFor(ss) {
    const Ms = this.materials.get(ss);
    if (Ms) return Ms;
    const qs = IF(ss);
    if (!qs) return this.warnOnce(`material:${ss.name}`, `Lite terrain cannot draw material "${ss.name}"; its chunks are skipped.`), null;
    const {
      model: Ps,
      atlas: as,
      texture: Ys,
      animated: bs,
      uniformData: gs
    } = qs, vs = {
      id: this.materials.size,
      model: Ps,
      texture: Ys,
      animated: bs,
      uniformData: gs,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${ss.name}`,
        size: gs.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: qs.liquid,
      customRenderMat: qs.customRenderMat,
      atlasCount: 0,
      jMs: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(ss, vs), this.device.queue.writeBuffer(vs.uniformBuffer, 0, gs), vs.ready = this.createMaterialBindGroup(vs, as).catch((Ms => {
      console.error(`Lite terrain failed to load the textures of material "${ss.name}"`, Ms)
    })), vs
  }
  materialLayout(ss) {
    const Ms = function(ss) {
        const Ms = ["uniforms"];
        if ("atlas" === ss.texture) {
          ss.animated && Ms.push("animData"), Ms.push("sampler");
          for (let qs = 0; qs < ss.atlasCount; qs++) Ms.push("textureArray")
        } else "single" === ss.texture && Ms.push("sampler", "texture");
        return Ms
      }(ss),
      qs = Ms.join(",");
    let Ps = this.materialLayouts.get(qs);
    if (!Ps) {
      const ss = GPUShaderStage.FRAGMENT;
      Ps = this.device.createBindGroupLayout({
        label: `terrain-material-${qs}`,
        entries: Ms.map(((Ms, qs) => {
          switch (Ms) {
            case "uniforms":
              return {
                binding: qs, visibility: GPUShaderStage.VERTEX | ss, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: qs, visibility: GPUShaderStage.VERTEX | ss, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: qs, visibility: ss, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: qs, visibility: ss, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: qs, visibility: ss, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(qs, Ps)
    }
    return Ps
  }
  async createMaterialBindGroup(ss, Ms) {
    const qs = [{
      buffer: ss.uniformBuffer
    }];
    if (Ms) {
      const Ps = await PM(this.device, Ms.sources);
      ss.atlasCount = Ps.length, ss.jMs = Ps[0].layerWidth, ss.atlasLayers = Ps[0].layers, Ms.animDataPerTex && qs.push({
        buffer: Vs(this.device, Float32Array.from(Ms.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), qs.push(this.sampler);
      for (const ss of Ps) qs.push(ss.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === ss.texture) {
      const {
        url: Ms
      } = ss.model.diffuseTexture.source, {
        pixels: Ps,
        width: as,
        height: Ys
      } = await qM(Ms);
      qs.push(this.sampler), qs.push(rs(this.device, Ps, as, Ys, 1, `terrain-${Ms}`).createView({
        dimension: "2d"
      }))
    }
    const Ps = this.materialLayout(this.programKey(ss, !1));
    ss.bindGroupLayout = Ps, ss.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${ss.model.name}`,
      layout: Ps,
      entries: qs.map(((ss, Ms) => ({
        binding: Ms,
        resource: ss
      })))
    })
  }
  programKey(ss, Ms) {
    let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const Ps = qs ? qs.lighting : this.lighting,
      as = qs ? qs.WB : this.WB,
      Ys = {
        texture: ss.texture,
        atlasCount: ss.atlasCount,
        jMs: ss.jMs,
        atlasLayers: ss.atlasLayers,
        animated: ss.animated,
        alphaTest: ss.model.transparencyMode === cs.q.alphaTest,
        lighting: Ps,
        dirLightCount: qs ? qs.dirLightCount : this.dirLightCount,
        packed: Ms
      };
    if (!as) return Ys;
    const bs = this.shaderPackFields(ss, as),
      gs = "atlas" === ss.texture && ss.model.transparencyMode === cs.q.opaque && Xa(bs.packVariant);
    return {
      ...Ys,
      ...bs,
      alphaTest: Ys.alphaTest || gs
    }
  }
  shaderPackFields(ss, Ms) {
    const qs = this.packVariant(ss, Ms);
    return void 0 === qs ? Fa : {
      packVariant: qs,
      liquid: ss.liquid
    }
  }
  packVariant(ss, Ms) {
    return ss.customRenderMat ? void 0 : function(ss, Ms) {
      const qs = ss ? ss.defineFor(Ms ? "liquid" : "terrain") : 0;
      return 0 === qs ? void 0 : qs
    }(Ms, ss.liquid)
  }
  isBlended(ss) {
    return ss.model.transparencyMode === cs.q.alphaBlend
  }
  shaderModule(ss, Ms) {
    let qs = this.modules.get(ss);
    return qs || (qs = this.device.createShaderModule({
      label: Ms,
      code: ss
    }), this.modules.set(ss, qs)), qs
  }
  pipelineFor(ss, Ms, qs) {
    let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!ss.bindGroupLayout) return null;
    if (!Ps) return this.pipelineOf(ss, Ms, qs);
    const as = this.pipelineIdNow(ss, Ms, !0, qs),
      Ys = this.pipelines.get(as);
    if (Ys) return Ys;
    const bs = this.pipelineOf(ss, Ms, qs);
    return bs && void 0 === Ys && this.startPipeline(as, ss, {
      ...this.programKey(ss, Ms),
      resting: Ps
    }, qs), bs
  }
  pipelineOf(ss, Ms, qs) {
    const Ps = this.pipelineIdNow(ss, Ms, !1, qs),
      as = this.pipelines.get(Ps);
    return void 0 !== as ? as : (this.startPipeline(Ps, ss, this.programKey(ss, Ms), qs), null)
  }
  pipelineIdNow(ss, Ms, qs, Ps) {
    const {
      lighting: as,
      dirLightCount: Ys
    } = this, {
      transparencyMode: bs,
      backFaceCulling: gs
    } = ss.model, vs = this.packVariant(ss, this.WB), Fs = (Ms ? 2 : 0) + (qs ? 1 : 0), zs = ss.pipelineIds[Fs];
    if (null !== zs && zs.lighting === as && zs.dirLightCount === Ys && zs.packVariant === vs && zs.transparencyMode === bs && zs.cull === gs && zs.atlasCount === ss.atlasCount && zs.jMs === ss.jMs && zs.atlasLayers === ss.atlasLayers && zs.colorFormat === Ps._colorFormat && zs.depthStencilFormat === Ps._depthStencilFormat && zs.sampleCount === Ps._sampleCount) return zs.id;
    const Xs = this.programKey(ss, Ms),
      ds = this.pipelineId(ss, qs ? {
        ...Xs,
        resting: qs
      } : Xs, Ps);
    return ss.pipelineIds[Fs] = {
      id: ds,
      lighting: as,
      dirLightCount: Ys,
      packVariant: vs,
      transparencyMode: bs,
      cull: gs,
      atlasCount: ss.atlasCount,
      jMs: ss.jMs,
      atlasLayers: ss.atlasLayers,
      colorFormat: Ps._colorFormat,
      depthStencilFormat: Ps._depthStencilFormat,
      sampleCount: Ps._sampleCount
    }, ds
  }
  pipelineId(ss, Ms, qs) {
    return dz(Ms, this.isBlended(ss), ss.model.backFaceCulling, qs)
  }
  pipelineBuild(ss, Ms, qs) {
    var Ps;
    const as = this.pipelineId(ss, Ms, qs);
    return null !== (Ps = this.builds.get(as)) && void 0 !== Ps ? Ps : this.startPipeline(as, ss, Ms, qs)
  }
  startPipeline(ss, Ms, qs, Ps) {
    var as;
    this.pipelines.set(ss, null);
    const Ys = Ta(qs),
      bs = this.isBlended(Ms),
      gs = this.shadowMask && Ps._depthStencilFormat ? function(ss, Ms, qs, Ps) {
        if (void 0 === ss.packVariant || ss.liquid || Ms) return "none";
        const as = (0, TM.e)(ss.packVariant);
        return null === as || void 0 === as || !as.sunShadow || !fP(as, qs) || as.discards || ss.alphaTest && Xa(ss.packVariant) ? "none" : Ps ? "edge" : "plain"
      }(qs, bs, !!this.sunShadow, Ps._sampleCount > 1) : "none";
    let vs;
    try {
      vs = la(qs, !!this.sunShadow, gs)
    } catch (is) {
      if (!ia(qs)) throw is;
      return this.failedPackBuild(ss, qs, Ys, is)
    }
    const Fs = this.shaderModule(vs, Ys),
      zs = [];
    qs.packed || (zs.push(function(ss, Ms) {
      const qs = [{
        shaderLocation: gz.position,
        offset: pq.g.dq,
        format: "float32x3"
      }, {
        shaderLocation: gz.normal,
        offset: pq.g.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: gz.color,
        offset: pq.g.colorOffset,
        format: "unorm8x4"
      }];
      return ss && qs.push({
        shaderLocation: gz.uv,
        offset: pq.g.uvOffset,
        format: "float32x2"
      }), Ms && qs.push({
        shaderLocation: gz.blockFlagWords,
        offset: pq.g.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: pq.g.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: qs
      }
    }("none" !== qs.texture, ia(qs))), qs.lighting && zs.push(Fz));
    const Xs = Ms.model.backFaceCulling,
      ds = {
        label: Ys,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, Ms.bindGroupLayout, ...xg(this.device, qs, !!this.sunShadow, "none" !== gs)]
        }),
        vertex: {
          module: Fs,
          entryPoint: "mainVertex",
          buffers: zs
        },
        fragment: GM({
          module: Fs,
          entryPoint: "mainFragment"
        }, Ps, bs ? zz : null),
        depthStencil: Ps._depthStencilFormat ? {
          format: Ps._depthStencilFormat,
          depthCompare: null !== (as = Ps._depthCompare) && void 0 !== as ? as : cM,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: Ps._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: Xs ? "back" : "none"
        }
      },
      os = qs.resting ? 0 : 1;
    this.compiling += os;
    const Bs = "none" === gs ? this.device.createRenderPipelineAsync(ds) : this.startMaskPipelines(Fs, ds, "edge" === gs);
    Bs.then((Ms => {
      this.compiling -= os, this.pipelines.set(ss, Ms)
    }), (ss => {
      this.compiling -= os, console.error(`Lite terrain pipeline ${Ys} failed`, ss), mF(this.device, qs, Ys, Fs, ss)
    }));
    const Os = {
      name: Ys,
      module: Fs,
      built: Bs
    };
    return this.builds.set(ss, Os), Os
  }
  startMaskPipelines(ss, Ms, qs) {
    const Ps = Ms.depthStencil,
      as = this.device.createRenderPipelineAsync(qs ? Ms : {
        ...Ms,
        depthStencil: {
          ...Ps,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      Ys = this.device.createRenderPipelineAsync({
        ...Ms,
        label: `${Ms.label}-prepass`,
        fragment: {
          module: ss,
          entryPoint: "prepassFragment",
          targets: [{
            format: yF
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([as, Ys]).then((ss => {
      let [Ms, qs] = ss;
      return this.prepassOf.set(Ms, qs), this.maskPipelines++, Ms
    }))
  }
  failedPackBuild(ss, Ms, qs, Ps) {
    console.error(`Lite terrain pipeline ${qs} failed`, Ps), mF(this.device, Ms, qs, null, Ps);
    const as = Promise.reject(Ps);
    as.catch((() => {}));
    const Ys = {
      name: qs,
      module: null,
      built: as
    };
    return this.builds.set(ss, Ys), Ys
  }
  checkShaderPack(ss) {
    return wF(ss, {
      device: this.device,
      target: this.target,
      material: ss => this.materialFor(ss),
      programKey: (ss, Ms, qs) => this.programKey(ss, Ms, qs),
      pipelineBuild: (ss, Ms, qs) => this.pipelineBuild(ss, Ms, qs)
    })
  }
  createBinding(ss, Ms, qs) {
    return this.target = Ms, {
      renderable: ss,
      pipeline: KM(this.device, Ms),
      draw: ss => {
        this.geometry.setDrawing(!0);
        try {
          return qs ? this.drawTransparent(ss, Ms) : this.drawOpaque(ss, Ms)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(ss, Ms) {
    var qs, Ps, as, Ys;
    const {
      Wd: bs
    } = ss;
    this.lighting = ss.uO;
    const gs = (0, OF.w)(Ms);
    this.dirLightCount = Math.min(gs, 4), this.WB = null !== (qs = bs.WB) && void 0 !== qs ? qs : null, gs > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(ss, Ms), this.animateMaterials(Ms.animTick);
    const vs = bs.Cd,
      Fs = vs[0] !== this.originOffset[0] || vs[1] !== this.originOffset[1] || vs[2] !== this.originOffset[2];
    Fs && (this.originOffset[0] = vs[0], this.originOffset[1] = vs[1], this.originOffset[2] = vs[2]);
    const zs = Ms.eye;
    this.eye[0] = zs[0], this.eye[1] = zs[1], this.eye[2] = zs[2], this.writeShaderPackInputs();
    const Xs = Ms.projectionMatrix,
      ds = 0 === Xs[15];
    let os = 0;
    (Fs || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: Bs
    } = this;
    nM(this.transparentRenderable._worldCenter, Ms, pM), this.resetBatches(ds), this.transparent.length = 0, this.unlit.length = 0;
    const Os = bs.ZX.gX,
      is = Os / 2 * Math.sqrt(3);
    let Ds = 0;
    const ts = !!this.WB && za(this.WB.defineFor("liquid"));
    let Gs = !1;
    const Zs = null !== (Ps = null === (as = bs.uE) || void 0 === as ? void 0 : as.visibility) && void 0 !== Ps ? Ps : null,
      Us = this.visCull && ds && 0 === this.compiling && null !== Zs && bs.ZX.CFs[0] >= this.visCullMinDistance ? this.target : null,
      Qs = this.visPassable,
      Ws = this.visCandidates,
      Es = this.visCandidateBatches;
    Qs.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let cs = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let Ss = 0;
    const ps = (ss, qs) => {
      if (!qs) return this.transparent.push(ss), void(Ss += 2 * ss.faceCount);
      if (null !== ss.faceGroups && qs.faceCull) {
        if (0 === os && (os = (0, Mz.d)(Xs, Ms.renderWidth, Ms.renderHeight), os !== this.faceFocalPx && (this.faceFocalPx = os, Bs = ++this.faceEpoch)), ss.faceEpoch !== Bs) {
          ss.faceEpoch = Bs;
          const Ms = Math.sqrt(ss.distance) + is,
            qs = (0, Mz.f)(ss.planePX, ss.planeNX, ss.planePY, ss.planeNY, ss.planePZ, ss.planeNZ, this.eye[0] - (ss.origin[0] - this.originOffset[0]), this.eye[1] - (ss.origin[1] - this.originOffset[1]), this.eye[2] - (ss.origin[2] - this.originOffset[2]), (0, Mz.e)(Ms, os));
          qs !== ss.faceMask && this.chooseFaceRanges(ss, ss.faceGroups, qs)
        }
        if (0 === ss.rangeCount) return
      } else - 1 !== ss.faceMask && this.drawWhole(ss);
      qs.meshes.push(ss), Ss += 2 * ((ss.rangeCount > 0 ? ss.count0 : 0) + (ss.rangeCount > 1 ? ss.count1 : 0))
    };
    for (const [Ks, ns] of this.pending) this.settlePending(Ks, ns);
    for (const Ks of this.remeshOwed) performance.now() >= Ks.lostRetryAt && (this.remeshOwed.delete(Ks), this.remesh(bs, Ks, Ks.pendingLosses++));
    for (const Ks of this.chunks.values()) {
      Fs && this.writeSlot(Ks);
      const ss = Ks.mesh.visibility;
      ss !== Ks.visibility && (Ks.visibility = ss, this.slots.setVisibility(Ks.slot, ss));
      const {
        material: qs
      } = Ks;
      this.geometry.lost(Ks) && performance.now() >= Ks.lostRetryAt && this.remeshLost(bs, Ks);
      const Ps = !(null === qs || void 0 === qs || !qs.bindGroup) && this.geometry.backed(Ks),
        as = Ps && this.lighting && !Ks.vertices.page.twin;
      if (Us && (Number.isNaN(Ks.key) && (Ks.ci = Math.floor(Ks.origin[0] / Os), Ks.cj = Math.floor(Ks.origin[1] / Os), Ks.ck = Math.floor(Ks.origin[2] / Os), Ks.key = (0, Pz.l)(Ks.ci, Ks.cj, Ks.ck)), (!Ps || ss < 1 || as || !this.batchDraws(qs, Ks.packed, Us)) && this.visSeeThrough(Ks, Us) && Qs.add(Ks.key)), !Ps) continue;
      as || (Ks.lostRemeshes = 0);
      const Ys = Ks.origin[0] - this.originOffset[0],
        gs = Ks.origin[1] - this.originOffset[1],
        vs = Ks.origin[2] - this.originOffset[2];
      if (!(0, iF.b)(Ms.frustum, Ys, gs, vs, Os)) continue;
      const zs = Ys + Os / 2 - this.eye[0],
        Xs = gs + Os / 2 - this.eye[1],
        os = vs + Os / 2 - this.eye[2];
      if (Ks.distance = zs * zs + Xs * Xs + os * os, this.lighting && !Ks.lit && (Ds = Math.max(Ds, Ks.vertexCount), this.unlit.push(Ks)), as) continue;
      const Bs = this.isBlended(qs) ? null : this.batchFor(qs, Ks.packed, Ks.vertices.page, 1 === ss, ds);
      Us ? (Ws[cs] = Ks, Es[cs++] = Bs) : ps(Ks, Bs)
    }
    const Hs = Us ? this.sweepVisibility(ss, Ms, Zs) : null;
    null === (Ys = (0, mg.z)(bs)) || void 0 === Ys || Ys.update(Ms.frustum, this.originOffset, Os, Hs);
    for (let Ks = 0; Ks < cs; Ks++) {
      const ss = Ws[Ks];
      !Hs || Hs.isDrawn(ss.ci, ss.cj, ss.ck) ? ps(ss, Es[Ks]) : (this.visCulledParts++, this.visCulledTriangles += 2 * ss.faceCount)
    }
    for (const Ks of this.transparent) Gs ||= ts && Ks.material.liquid && !Ks.material.customRenderMat;
    this.submittedTriangles = Ss, Hs && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(ss, Ms, Hs)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(Gs) : Gs && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && Ds > 0 && this.geometry.lightFullSky(this.unlit, Ds);
    for (const Ks of this.opaqueBatches) this.chunkSorter.sort(Ks.meshes, 1) || Ks.meshes.sort(oz);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(Bz)
  }
  sweepVisibility(ss, Ms, qs) {
    const {
      ZX: Ps
    } = ss.Wd, as = Ps.gX, Ys = this.visPassable, bs = this.eye[0] + this.originOffset[0], gs = this.eye[1] + this.originOffset[1], vs = this.eye[2] + this.originOffset[2];
    if (!qs.eyeClear(bs, gs, vs, Ms.near, Ms.projectionMatrix, Ps)) return null;
    const [Fs, zs] = Ps.CFs, Xs = qs.update(bs, gs, vs, as, Fs, zs, Ys);
    return this.visSweeps = qs.sweeps, Xs ? qs : null
  }
  visSeeThrough(ss, Ms) {
    const {
      material: qs
    } = ss;
    return (!qs || !this.isBlended(qs)) && (ss.mesh.visibility < 1 || !(null !== qs && void 0 !== qs && qs.bindGroup) || ss.faceCount > 0 && (!this.geometry.backed(ss) || this.lighting && !ss.vertices.page.twin) || !this.batchDraws(qs, ss.packed, Ms))
  }
  batchDraws(ss, Ms, qs) {
    var Ps;
    const as = Ms ? 2 : 0;
    if (ss === this.visDrawsMaterial && function(ss, Ms) {
        return 0 !== (ss & 1 << Ms)
      }(this.visDrawsBits, as)) return 0 !== (this.visDrawsBits & 2 << as);
    let Ys = null !== (Ps = this.visBatchDraws.get(ss)) && void 0 !== Ps ? Ps : 0;
    if (!(Ys & 1 << as)) {
      Ys |= 1 << as | (!!ss.bindGroupLayout && this.canDraw(ss, Ms) && !!this.pipelines.get(this.pipelineIdNow(ss, Ms, !1, qs)) ? 2 << as : 0), this.visBatchDraws.set(ss, Ys)
    }
    return this.visDrawsMaterial = ss, this.visDrawsBits = Ys, 0 !== (Ys & 2 << as)
  }
  runVisCheck(ss, Ms, qs) {
    const {
      Wd: Ps
    } = ss, {
      ZX: as
    } = Ps, Ys = as.gX, bs = new Set;
    for (const os of this.chunks.values()) bs.add(os.key);
    const gs = Kb.Matrix.FromArray(Ms.viewProjectionMatrix).invert(),
      [vs, Fs, zs] = this.originOffset,
      Xs = new Kb.uB,
      ds = function(ss, Ms, qs, Ps) {
        const as = new Set;
        for (let Ys = 0; Ys < 27; Ys++)
          for (let bs = 0; bs < 48; bs++) {
            const gs = qs((bs + .5) / 48 * 2 - 1, (Ys + .5) / 27 * 2 - 1);
            az(ss, Ms, [gs[0] - Ms[0], gs[1] - Ms[1], gs[2] - Ms[2]], Ps, as)
          }
        return as
      }({
        Xss: (ss, Ms, qs) => as.Xss(ss, Ms, qs),
        occluders: qs.occluders,
        opaque: qs.opaque,
        bX: Ys,
        isDrawn: (ss, Ms, Ps) => qs.isDrawn(ss, Ms, Ps),
        hasParts: (ss, Ms, qs) => bs.has((0, Pz.l)(ss, Ms, qs))
      }, [this.eye[0] + vs, this.eye[1] + Fs, this.eye[2] + zs], ((ss, Ms) => (Kb.uB.TransformCoordinatesFromFloatsToRef(ss, Ms, .5, gs, Xs), [Xs.x + vs, Xs.y + Fs, Xs.z + zs])), (as.CFs[0] + 1) * Ys);
    this.visViolations = ds.size;
    for (const os of ds) this.warnOnce(`vis:${os}`, `Lite terrain cave culling skipped chunk ${os}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const ss = this.WB;
    !ss || 0 === ss.defineFor("terrain") && 0 === ss.defineFor("liquid") || (this.shaderPackInputs ??= new Lg(this.device, ss.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(ss, this.eye, this.lighting))
  }
  bindShaderPackInputs(ss, Ms, qs) {
    var Ps, as, Ys, bs;
    let gs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const vs = this.packVariant(Ms, qs);
    if (void 0 === vs) return;
    this.shaderPackInputs || (this.shaderPackInputs = new Lg(this.device, qs.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(qs, this.eye, this.lighting));
    const Fs = za(vs) ? null !== (Ps = null === (as = this.sceneDepth) || void 0 === as ? void 0 : as.view) && void 0 !== Ps ? Ps : this.standIn() : null,
      zs = gs ? null !== (Ys = null === (bs = this.shadowMask) || void 0 === bs ? void 0 : bs.view) && void 0 !== Ys ? Ys : this.standIn() : null;
    this.shaderPackInputs.bind(ss, Fs, Kg(vs, !!this.sunShadow), zs, ng(vs), Ig(vs), kg(vs))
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
    var ss, Ms;
    return null !== (ss = null === (Ms = this.shaderPackInputs) || void 0 === Ms ? void 0 : Ms.bindGroupFor(null, !0)) && void 0 !== ss ? ss : null
  }
  resetBatches(ss) {
    const Ms = this.opaqueBatches;
    let qs = 0;
    for (const Ps of Ms) Ps.meshes.length > 0 && (Ps.meshes.length = 0, Ps.faceCull = this.batchFaceCull(Ps.material, ss), Ms[qs++] = Ps);
    Ms.length = qs
  }
  orderBatches() {
    const ss = this.opaqueBatches;
    for (let Ms = 0; Ms < ss.length; Ms++) {
      const qs = ss[Ms];
      qs.group = Ms;
      for (let Ps = 0; Ps < Ms; Ps++) {
        const Ms = ss[Ps];
        if (Ms.material === qs.material && Ms.packed === qs.packed) {
          qs.group = Ms.group;
          break
        }
      }
      qs.nearest = qs.meshes.length > 0 ? qs.meshes[0].distance : 1 / 0
    }
    ss.sort(Yz)
  }
  batchFor(ss, Ms, qs, Ps, as) {
    for (const bs of this.opaqueBatches)
      if (bs.material === ss && bs.packed === Ms && bs.page === qs && bs.resting === Ps) return bs;
    const Ys = {
      material: ss,
      packed: Ms,
      page: qs,
      resting: Ps,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(ss, as)
    };
    return this.opaqueBatches.push(Ys), Ys
  }
  batchFaceCull(ss, Ms) {
    return !(!Ms || !(0, sz.v)(ss.model)) && (!this.WB || ! function(ss) {
      var Ms;
      return !(null === (Ms = (0, TM.e)(ss)) || void 0 === Ms || !Ms.movesVertices)
    }(this.packVariant(ss, this.WB)))
  }
  writeFrameUniforms(ss, Ms) {
    const qs = this.frameUniforms,
      Ps = Da;
    if ((0, OF.y)(ss, qs), qs[Ps.fogInfos] = Ms.fogEnabled ? Ms.fogMode : 0, qs[Ps.fogInfos + 1] = Ms.fogStart, qs[Ps.fogInfos + 2] = Ms.fogEnd, qs[Ps.fogInfos + 3] = Ms.fogDensity, qs.set(Ms.fogColour, Ps.fogColour), qs[Ps.outputHeight] = Ms.renderHeight, qs.set(Ms.ambientColour, Ps.sceneAmbient), (0, OF.r)(Ms, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const Ms = (0, KF.g)(ss.oO, ss.RB, ss.yB);
      for (let ss = 0; ss < 4; ss++) qs[Ps.aoLevels + ss] = Ms[ss] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, qs)
  }
  animateMaterials(ss) {
    const Ms = Ga.anim;
    for (const qs of this.materials.values()) qs.animated && (qs.uniformData[Ms] = ss, this.device.queue.writeBuffer(qs.uniformBuffer, 4 * Ms, qs.uniformData, Ms, 1))
  }
  canDraw(ss, Ms) {
    return !("atlas" === ss.texture && !Ms) || (this.warnOnce(`stride:${ss.id}`, `Lite terrain: material "${ss.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(ss, Ms) {
    let qs = 0;
    ss.setBindGroup(1, this.frameBindGroup);
    for (const Ps of this.opaqueBatches) {
      if (!Ps.meshes.length || !this.canDraw(Ps.material, Ps.packed)) continue;
      const as = this.pipelineFor(Ps.material, Ps.packed, Ms, Ps.resting);
      as && (ss.setPipeline(as), ss.setBindGroup(2, Ps.material.bindGroup), this.WB && this.bindShaderPackInputs(ss, Ps.material, this.WB, this.prepassOf.has(as)), qs += this.drawBatch(ss, Ps))
    }
    return qs
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(ss, Ms, qs) {
    const Ps = this.target,
      as = this.WB;
    if (!Ps || !as || 0 === this.maskPipelines) return 0;
    let Ys = 0,
      bs = null;
    this.geometry.setDrawing(!0);
    try {
      for (const gs of this.opaqueBatches) {
        if (!gs.meshes.length || !this.canDraw(gs.material, gs.packed)) continue;
        const vs = this.pipelineFor(gs.material, gs.packed, Ps, gs.resting),
          Fs = vs && this.prepassOf.get(vs);
        Fs && (bs || (bs = ss.beginRenderPass(Ms), bs.setBindGroup(0, qs), bs.setBindGroup(1, this.frameBindGroup)), bs.setPipeline(Fs), bs.setBindGroup(2, gs.material.bindGroup), this.bindShaderPackInputs(bs, gs.material, as, !0), Ys += this.drawBatch(bs, gs))
      }
    } finally {
      var gs;
      null === (gs = bs) || void 0 === gs || gs.end(), this.geometry.setDrawing(!1)
    }
    return Ys
  }
  drawBatch(ss, Ms) {
    let qs = 0;
    for (const Ps of Ms.meshes) {
      const {
        rangeCount: Ms
      } = Ps;
      Ms > 0 && (qs += this.geometry.draw(ss, Ps, this.lighting, Ps.first0, Ps.count0), Ms > 1 && (qs += this.geometry.draw(ss, Ps, this.lighting, Ps.first1, Ps.count1)))
    }
    return qs
  }
  drawTransparent(ss, Ms) {
    let qs = 0,
      Ps = null,
      as = null;
    ss.setBindGroup(1, this.frameBindGroup);
    for (const Ys of this.transparent) {
      const bs = Ys.material;
      if (!this.canDraw(bs, Ys.packed)) continue;
      const gs = this.pipelineFor(bs, Ys.packed, Ms);
      gs && (gs !== Ps && (ss.setPipeline(gs), Ps = gs, this.WB && this.bindShaderPackInputs(ss, bs, this.WB)), bs !== as && (ss.setBindGroup(2, bs.bindGroup), as = bs), qs += this.geometry.draw(ss, Ys, this.lighting))
    }
    return qs
  }
}

function dz(ss, Ms, qs, Ps) {
  return `${Ta(ss)}|${ss.atlasLayers}|${ss.jMs}|${Ms}|${qs}|${Ps._colorFormat}|${Ps._depthStencilFormat}|${Ps._sampleCount}`
}

function oz(ss, Ms) {
  return ss.distance - Ms.distance
}

function Bz(ss, Ms) {
  return Ms.distance - ss.distance
}
class Oz {
  constructor() {
    this.left = []
  }
  sort(ss, Ms) {
    for (let qs = 0; qs < ss.length; qs++) {
      const Ms = ss[qs].distance;
      if (Ms - Ms !== 0) return !1
    }
    return this.sortRange(ss, 0, ss.length, Ms), !0
  }
  sortRange(ss, Ms, qs, Ps) {
    if (qs - Ms <= 16) {
      for (let as = Ms + 1; as < qs; as++) {
        const qs = ss[as],
          Ys = Ps * qs.distance;
        let bs = as - 1;
        for (; bs >= Ms && Ps * ss[bs].distance > Ys; bs--) ss[bs + 1] = ss[bs];
        ss[bs + 1] = qs
      }
      return
    }
    const as = Ms + qs >>> 1;
    if (this.sortRange(ss, Ms, as, Ps), this.sortRange(ss, as, qs, Ps), Ps * ss[as - 1].distance <= Ps * ss[as].distance) return;
    const {
      left: Ys
    } = this, bs = as - Ms;
    for (let zs = 0; zs < bs; zs++) Ys[zs] = ss[Ms + zs];
    let gs = 0,
      vs = as,
      Fs = Ms;
    for (; gs < bs && vs < qs;) ss[Fs++] = Ps * ss[vs].distance < Ps * Ys[gs].distance ? ss[vs++] : Ys[gs++];
    for (; gs < bs;) ss[Fs++] = Ys[gs++]
  }
}
const Jz = Math.ceil(102);

function iz(ss, Ms, qs, Ps) {
  let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ms;
  const Ys = Math.min(Ms, qs),
    bs = new Uint32Array(qP(Ps));
  for (let gs = 0; gs < Ps; gs++) {
    const Ms = Math.floor(gs * Ys / Ps),
      qs = Math.max(Ms + 1, Math.floor((gs + 1) * Ys / Ps));
    for (let vs = 0; vs < Ps; vs++) {
      const Fs = Math.floor(vs * Ys / Ps),
        zs = Math.max(Fs + 1, Math.floor((vs + 1) * Ys / Ps));
      let Xs = 0;
      for (let Ps = Ms; Ps < qs; Ps++)
        for (let Ms = Fs; Ms < zs; Ms++) ss[Ps * as + Ms] >= Jz && Xs++;
      if (2 * Xs >= (qs - Ms) * (zs - Fs)) {
        const ss = vs + Ps * gs;
        bs[ss >>> 5] |= 1 << (31 & ss)
      }
    }
  }
  return bs
}

function Dz(ss) {
  return Math.max(1, Math.min(16, ss))
}
class tz {
  constructor(ss, Ms) {
    let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = ss, this.loadTexture = Ms, this.warn = qs, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(ss, Ms) {
    return (ss.l_ !== this.builtVersion || this.blockCaster.length !== Ms) && (this.build(ss, Ms), !0)
  }
  build(ss, Ms) {
    this.builtVersion = ss.l_;
    const qs = new Uint16Array(Ms),
      Ps = new Map;
    for (let as = 1; as < Ms; as++) {
      const Ms = this.classify(ss, as, Ps);
      if (null === Ms || Ms === rq) {
        qs[as] = null === Ms ? 0 : rq;
        continue
      }
      let Ys = this.byKey.get(Ms.key);
      void 0 === Ys && (Ys = this.allocate(Ms), this.byKey.set(Ms.key, Ys)), qs[as] = Ys
    }
    this.blockCaster = qs, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(ss, Ms) {
    const qs = ss.dqs[Ms];
    if ("function" !== typeof qs) return qs;
    try {
      return qs()
    } catch (Ps) {
      return this.warnOnce(`Sun shadows: no caster option for block ${Ms}: ${Ps instanceof Error?Ps.message:String(Ps)}`), null
    }
  }
  classify(ss, Ms, qs) {
    const Ps = this.option(ss, Ms);
    if ("none" === Ps) return null;
    if (Ps && Ps.planes.length > 0) {
      const ss = Ps.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(ss)}`,
        planes: ss
      }
    }
    if (ss.ko[Ms]) return null;
    const as = ss.xo[Ms] ? ss.R_(Ms) : null;
    if (as && as.length >= 6) {
      const ss = function(ss) {
        const Ms = new Uint32Array(16);
        for (let qs = 0; qs + 6 <= ss.length; qs += 6) {
          const Ps = [0, 1, 2].map((Ms => Math.max(0, Math.ceil(8 * ss[qs + Ms] - .5)))),
            as = [0, 1, 2].map((Ms => Math.min(7, Math.floor(8 * ss[qs + Ms + 3] - .5))));
          for (let ss = Ps[2]; ss <= as[2]; ss++)
            for (let qs = Ps[1]; qs <= as[1]; qs++)
              for (let Ys = Ps[0]; Ys <= as[0]; Ys++) {
                const Ps = Ys + 8 * (qs + 8 * ss);
                Ms[Ps >>> 5] |= 1 << (31 & Ps)
              }
        }
        return Ms
      }(as);
      return function(ss) {
        return ss.every((ss => 4294967295 === ss))
      }(ss) ? rq : ss.every((ss => 0 === ss)) ? null : {
        kind: "shape",
        key: `shape:${ss.join(",")}`,
        mask: ss
      }
    }
    if (ss.pI[Ms] || !ss.BO[Ms]) return null;
    const Ys = [0, 1, 2, 3, 4, 5].map((Ps => {
      const as = ss.OO[6 * Ms + Ps];
      let Ys = qs.get(as);
      return void 0 === Ys && (Ys = function(ss) {
        if (!ss || ss.EO) return null;
        const {
          rMs: Ms,
          jMs: qs,
          wMs: Ps
        } = ss;
        if (!Ms || !qs || !(qs > 0) || void 0 === Ps || !(Ps >= 0)) return null;
        const as = Ms[0],
          Ys = qs * qs * 4;
        if (!as || as.byteLength < Ys) return null;
        const bs = Math.floor(as.byteLength / Ys),
          gs = Ms[Math.floor(Ps / bs)];
        if (!gs) return null;
        const vs = new Uint8Array(gs.buffer, gs.byteOffset, gs.byteLength),
          Fs = Ps % bs * Ys;
        if (Fs + Ys > vs.length) return null;
        const zs = new Uint8Array(qs * qs);
        let Xs = !1;
        for (let ds = 0; ds < zs.length; ds++) zs[ds] = vs[Fs + 4 * ds + 3], Xs ||= zs[ds] < Jz;
        return Xs ? {
          alpha: zs,
          width: qs
        } : null
      }(ss.WO(as)), qs.set(as, Ys)), Ys
    }));
    if (Ys.every((ss => null === ss))) return rq;
    const bs = Dz(Math.max(...Ys.map((ss => {
        var Ms;
        return null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.width) && void 0 !== Ms ? Ms : 1
      })))),
      gs = new Uint32Array(qP(bs)).fill(4294967295),
      vs = Ys.map((ss => null === ss ? gs : iz(ss.alpha, ss.width, ss.width, bs)));
    return {
      kind: "cutout",
      key: `cutout:${bs}:${vs.map((ss=>ss.join(","))).join("|")}`,
      size: bs,
      faces: vs
    }
  }
  allocate(ss) {
    if (this.nextCaster >= PP) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const Ms = this.nextCaster++;
    if (this.writeCaster(Ms, jq, 0, 0, 0), "shape" === ss.kind) {
      const qs = this.allocateMask(ss.mask.length);
      qs >= 0 && (this.sink(qs, ss.mask), this.writeCaster(Ms, mq, qs, 0, 8))
    } else if ("cutout" === ss.kind) {
      const qs = qP(ss.size),
        Ps = this.allocateMask(6 * qs);
      if (Ps >= 0) {
        const as = new Uint32Array(6 * qs);
        ss.faces.forEach(((ss, Ms) => {
          as.set(ss, Ms * qs)
        })), this.sink(Ps, as), this.writeCaster(Ms, MP, Ps, 0, ss.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(Ms, ss.planes).finally((() => {
      this.planesLoading--
    })));
    return Ms
  }
  async loadPlanes(ss, Ms) {
    const qs = await Promise.all(Ms.map((ss => this.texture(ss.texture))));
    if (qs.some((ss => null === ss))) return;
    const Ps = qs,
      as = Dz(Math.max(...Ps.map((ss => Math.min(ss.width, ss.height))))),
      Ys = qP(as),
      bs = this.allocateMask(Ms.length * (4 + Ys));
    if (bs < 0) return;
    const gs = new Uint32Array(Ms.length * (4 + Ys)),
      vs = 4 * Ms.length;
    Ms.forEach(((ss, Ms) => {
      const qs = bs + vs + Ms * Ys;
      gs.set(function(ss, Ms) {
        const [qs, Ps] = ss.tangent, as = Math.hypot(qs, Ps) || 1, Ys = qs / as, bs = Ps / as, gs = ss.centre[0] * bs - ss.centre[1] * Ys, vs = new Uint32Array(4);
        return new Float32Array(vs.buffer, 0, 3).set([Ys, bs, gs]), vs[3] = Ms, vs
      }(ss, qs), 4 * Ms), gs.set(iz(Ps[Ms].alpha, Ps[Ms].width, Ps[Ms].height, as), vs + Ms * Ys)
    })), this.sink(bs, gs), this.writeCaster(ss, sP, bs, Ms.length, as)
  }
  texture(ss) {
    let Ms = this.textures.get(ss);
    return Ms || (Ms = this.loadTexture(ss).catch((Ms => (this.warn(`Sun shadows: no mask for ${ss}: ${Ms instanceof Error?Ms.message:String(Ms)}`), null))), this.textures.set(ss, Ms)), Ms
  }
  allocateMask(ss) {
    if (this.nextMaskWord + ss > aP) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const Ms = 32768 + this.nextMaskWord;
    return this.nextMaskWord += ss, Ms
  }
  writeCaster(ss, Ms, qs, Ps, as) {
    this.sink(0 + 4 * ss, Uint32Array.of(Ms, qs, Ps, as))
  }
  warnOnce(ss) {
    this.warned.has(ss) || (this.warned.add(ss), this.warn(ss))
  }
}
var Gz = qs(4542);

function Zz(ss) {
  return !ss.SO && !ss.lK && !ss.YO
}

function Uz() {
  return {
    bricks: new Uint32Array(yq),
    cells: new Uint16Array(32768),
    special: new Uint8Array(fq)
  }
}
class Qz {
  constructor(ss, Ms, qs) {
    let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = ss, this.writeVoxels = Ms, this.writePool = qs, this.warn = Ps, this.eyeChunk = null, this.slotChunk = new Array(kq).fill(null), this.slotVersion = new Float64Array(kq).fill(-1), this.slotPool = new Array(kq).fill(null), this.starved = new Uint8Array(kq), this.queue = [], this.queued = new Uint8Array(kq), this.queueSorted = !0, this.freePool = new Uint32Array(YP), this.freeCount = YP, this.casterTable = null, this.warnedPool = !1, this.scratch = Uz(), this.victimScratch = Uz(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * kq), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let as = 0; as < YP; as++) this.freePool[as] = 65535 - as
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return YP - this.freeCount
  }
  chunkAdded(ss) {
    if (null === this.eyeChunk || !this.inRadius(ss.i, ss.j, ss.k)) return;
    const Ms = uq(ss.i, ss.j, ss.k);
    this.slotChunk[Ms] = ss, this.slotVersion[Ms] = -1, this.enqueue(Ms)
  }
  update(ss, Ms, qs) {
    const Ps = this.casters.blockCaster;
    if (Ps !== this.casterTable) {
      this.casterTable = Ps;
      for (let ss = 0; ss < kq; ss++) this.slotVersion[ss] = -1, this.slotChunk[ss] && this.enqueue(ss)
    }
    const as = Math.floor(ss[0] / 32),
      Ys = Math.floor(ss[1] / 32),
      bs = Math.floor(ss[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== as || this.eyeChunk[1] !== Ys || this.eyeChunk[2] !== bs) && (this.eyeChunk = [as, Ys, bs], this.follow(Ms), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let gs = 0; gs < kq; gs++) {
      const ss = this.slotChunk[gs];
      ss && (ss.WK || ss.vO !== this.slotVersion[gs]) && this.enqueue(gs)
    }
    this.drain(qs), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(ss, Ms) {
    this.records.set(Ms, 4 * ss), this.windowTopStale = !0, this.writeVoxels(4 * ss, Ms)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const ss = this.records;
    let Ms = -1 / 0;
    for (let Ps = 0; Ps < ss.length; Ps += 4) {
      const qs = 255 & ss[Ps + 3];
      qs !== Tq && qs !== lq || !this.inRadius(ss[Ps], ss[Ps + 1], ss[Ps + 2]) || (Ms = Math.max(Ms, ss[Ps + 1] * Kq + (ss[Ps + 3] >>> 8)))
    }
    const qs = Ms === -1 / 0 ? 1 : Ms + eq;
    qs !== this.windowTop[0] && (this.windowTop[0] = qs, this.writeVoxels(Cq, this.windowTop))
  }
  follow(ss) {
    const Ms = this.eyeChunk,
      [qs, Ps, as] = nq;
    for (let bs = -as; bs <= as; bs++)
      for (let as = -Ps; as <= Ps; as++)
        for (let Ps = -qs; Ps <= qs; Ps++) {
          var Ys;
          const qs = Ms[0] + Ps,
            gs = Ms[1] + as,
            vs = Ms[2] + bs,
            Fs = uq(qs, gs, vs),
            zs = this.slotChunk[Fs];
          if (zs && !zs.WK && zs.i === qs && zs.j === gs && zs.k === vs) continue;
          const Xs = null !== (Ys = ss(qs, gs, vs)) && void 0 !== Ys ? Ys : null;
          zs && (zs.i !== qs || zs.j !== gs || zs.k !== vs) && this.slotPool[Fs] && (this.release(Fs), this.record.fill(0), this.writeRecord(Fs, this.record)), this.slotChunk[Fs] = Xs, this.slotVersion[Fs] = -1, (Xs || zs) && this.enqueue(Fs)
        }
  }
  requeueStarved() {
    for (let ss = 0; ss < kq; ss++) this.starved[ss] && this.slotChunk[ss] && this.enqueue(ss)
  }
  enqueue(ss) {
    this.queued[ss] || (this.queued[ss] = 1, this.queue.push(ss), this.queueSorted = !1)
  }
  drain(ss) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const ss = new Map;
      for (const Ms of this.queue) ss.set(Ms, this.slotDistance(Ms));
      this.queue.sort(((Ms, qs) => ss.get(qs) - ss.get(Ms))), this.queueSorted = !0
    }
    const Ms = performance.now();
    let qs = 0;
    const Ps = [];
    for (; this.queue.length > 0 && (0 === qs || performance.now() - Ms < ss);) {
      const ss = this.queue.pop(),
        Ms = this.slotChunk[ss];
      !Ms || Ms.WK || Zz(Ms) ? (this.queued[ss] = 0, this.encodeSlot(ss), qs++) : Ps.push(ss)
    }
    for (let as = Ps.length - 1; as >= 0; as--) this.queue.push(Ps[as])
  }
  slotDistance(ss) {
    const Ms = this.slotChunk[ss],
      qs = this.eyeChunk;
    return Ms ? Math.max(Math.abs(Ms.i - qs[0]), Math.abs(Ms.j - qs[1]), Math.abs(Ms.k - qs[2])) : 0
  }
  inRadius(ss, Ms, qs) {
    const Ps = this.eyeChunk,
      [as, Ys, bs] = nq;
    return Math.abs(ss - Ps[0]) <= as && Math.abs(Ms - Ps[1]) <= Ys && Math.abs(qs - Ps[2]) <= bs
  }
  release(ss) {
    const Ms = this.slotPool[ss];
    if (Ms) {
      for (let ss = Ms.length - 1; ss >= 0; ss--) this.freePool[this.freeCount++] = Ms[ss];
      this.slotPool[ss] = null
    }
  }
  encodeSlot(ss) {
    var Ms, qs, Ps, as, Ys;
    let bs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const vs = null !== (Ms = null === (qs = this.slotPool[ss]) || void 0 === qs ? void 0 : qs.length) && void 0 !== Ms ? Ms : 0;
    this.release(ss), this.starved[ss] = 0;
    const Fs = this.slotChunk[ss],
      zs = this.record;
    if (!Fs || Fs.WK || !Fs.Vd) return this.slotChunk[ss] = null, this.slotVersion[ss] = -1, zs.fill(0), this.writeRecord(ss, zs), void(vs > 0 && this.requeueStarved());
    this.slotVersion[ss] = Fs.vO;
    const Xs = this.encodeBricks(Fs, ss, bs, gs);
    zs[0] = Fs.i, zs[1] = Fs.j, zs[2] = Fs.k, zs[3] = Xs, this.writeRecord(ss, zs), null === (Ps = this.encoded) || void 0 === Ps || Ps.call(this, Fs), gs && (null !== (as = null === (Ys = this.slotPool[ss]) || void 0 === Ys ? void 0 : Ys.length) && void 0 !== as ? as : 0) < vs && this.requeueStarved()
  }
  encodeBricks(ss, Ms, qs, Ps) {
    if (ss.HB) return Lq;
    const as = this.casters.blockCaster,
      {
        data: Ys,
        stride: bs,
        offset: gs
      } = ss.Vd,
      [vs, Fs, zs] = bs,
      Xs = Kq,
      {
        bricks: ds,
        cells: os,
        special: Bs
      } = qs;
    ds.fill(0), Bs.fill(0);
    let Os = 0,
      is = 0,
      Ds = 0;
    for (let ts = 0; ts < Xs; ts++) {
      const Ms = ts >> 2,
        qs = 3 & ts,
        Ps = ss.PB[ts],
        bs = Ps === Gz.f ? -1 : Ps < as.length ? as[Ps] : 0;
      if (0 !== bs)
        for (let ss = 0; ss < Xs; ss++) {
          const Ps = ss >> 2,
            Gs = 3 & ss;
          let Zs = gs + ss * vs + ts * Fs;
          for (let ss = 0; ss < Xs; ss++, Zs += zs) {
            let gs = bs;
            if (gs < 0) {
              const ss = Ys[Zs];
              if (gs = ss < as.length ? as[ss] : 0, 0 === gs) continue
            }
            const vs = Vq(Ps, Ms, ss >> 2),
              Fs = wq(Gs, qs, 3 & ss);
            ds[3 * vs + (Fs >>> 5)] |= 1 << (31 & Fs), os[vs * Aq + Fs] = gs, Os++, Ds = ts, gs === rq ? is++ : Bs[vs] = 1
          }
        }
    }
    return 0 === Os ? Lq : 32768 === is ? Tq | Ds << 8 : (this.writePoolEntries(Ms, qs, Ps), this.writeVoxels(Rq + Ms * yq, ds), lq | Ds << 8)
  }
  writePoolEntries(ss, Ms, qs) {
    const {
      bricks: Ps,
      cells: as,
      special: Ys
    } = Ms, bs = this.entry;
    let gs = 0;
    for (let zs = 0; zs < fq; zs++) gs += Ys[zs];
    if (0 === gs) return;
    qs && this.freeCount < gs && this.evictBeyond(ss, gs);
    const vs = new Uint32Array(qs ? Math.min(gs, this.freeCount) : 0);
    let Fs = 0;
    for (let zs = 0; zs < fq; zs++) {
      if (!Ys[zs]) continue;
      const qs = 3 * zs;
      if (Fs === vs.length) {
        this.dropSpecials(Ms, zs), this.starved[ss] = 1;
        continue
      }
      const gs = this.freePool[--this.freeCount];
      vs[Fs++] = gs;
      for (let ss = 0; ss < Aq; ss++) {
        const Ms = Ps[qs + (ss >>> 5)] >>> (31 & ss) & 1 ? as[zs * Aq + ss] : 0;
        1 & ss ? bs[ss >> 1] |= Ms << 16 : bs[ss >> 1] = Ms
      }
      Ps[qs + 2] = gs + 1, this.writePool(bP + 32 * gs, bs)
    }
    vs.length > 0 && (this.slotPool[ss] = vs)
  }
  evictBeyond(ss, Ms) {
    const qs = this.slotDistance(ss),
      Ps = [];
    for (let as = 0; as < kq; as++) as !== ss && this.slotPool[as] && this.slotDistance(as) > qs && Ps.push(as);
    Ps.sort(((ss, Ms) => this.slotDistance(Ms) - this.slotDistance(ss)));
    for (const as of Ps) {
      if (this.freeCount >= Ms) return;
      const ss = this.slotChunk[as];
      ss && !ss.WK && ss.Vd && (ss.vO === this.slotVersion[as] || Zz(ss)) && this.encodeSlot(as, this.victimScratch, !1)
    }
  }
  dropSpecials(ss, Ms) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const qs = 3 * Ms;
    for (let Ps = 0; Ps < Aq; Ps++) ss.cells[Ms * Aq + Ps] !== rq && (ss.bricks[qs + (Ps >>> 5)] &= ~(1 << (31 & Ps)))
  }
}
class Wz {
  constructor(ss) {
    this.device = ss, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new iP, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.ZX = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = ss.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = ss.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(ss, Ms, qs) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: Ps
    } = this;
    Ps.vX(ss, Ms), qs.forEachSunShadowCaster((ss => {
      this.add(ss)
    })), Ps.finish();
    const as = 0 === Ps.parts;
    if (as && this.uploadedEmpty) return;
    this.uploadedEmpty = as;
    const {
      queue: Ys
    } = this.device, {
      words: bs
    } = Ps;
    Ys.writeBuffer(this.frameBuffer, 0, bs, 0, 16385), Ps.refs > 0 && Ys.writeBuffer(this.frameBuffer, 65540, bs, zP, Ps.refs), as || Ys.writeBuffer(this.frameBuffer, 327684, bs, XP, Ps.parts * FP)
  }
  add(ss) {
    const Ms = this.gridFor(ss);
    if (!Ms) return;
    const {
      frame: qs
    } = this, {
      ZX: Ps,
      worldAt: as,
      instances: Ys,
      instanceCount: bs,
      thin: gs
    } = ss;
    if (Ys)
      for (let vs = 0; vs < bs; vs++) gs ? (tP(Ys, 16 * vs, Ps, as, this.ZX), qs.add(Ms, this.ZX)) : qs.add(Ms, Ys, 16 * vs);
    else qs.add(Ms, Ps, as)
  }
  gridFor(ss) {
    let {
      geometry: Ms,
      indexed: qs,
      first: Ps,
      count: as,
      skip: Ys
    } = ss, bs = this.grids.get(Ms);
    bs || (bs = new Map, this.grids.set(Ms, bs));
    const gs = `${qs?Ps:-1-Ps}:${as}:${null!==Ys&&void 0!==Ys?Ys:""}`;
    let vs = bs.get(gs);
    if (void 0 !== vs || this.gridsFull) return vs;
    const Fs = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = Fs + 2;
    else if (Fs > this.bakeDeadline) return;
    return vs = this.bake(Ms, qs, Ps, as, Ys), void 0 !== vs && bs.set(gs, vs), vs
  }
  bake(ss, Ms, qs, Ps, as) {
    const Ys = ss.vertexAttributes.find((ss => "position" === ss.kind)),
      bs = Ys ? function(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Ys = ss => Ms ? Ms[qs + ss] : qs + ss,
          bs = ss => null !== as && [0, 1, 2].some((Ms => {
            const qs = Ys(ss + Ms);
            return qs >= as[0] && qs < as[1]
          })),
          gs = [1 / 0, 1 / 0, 1 / 0],
          vs = [-1 / 0, -1 / 0, -1 / 0];
        for (let ts = 0; ts + 2 < Ps; ts += 3)
          if (!bs(ts))
            for (let Ms = 0; Ms < 3; Ms++) {
              const qs = Ys(ts + Ms);
              for (let Ms = 0; Ms < 3; Ms++) gs[Ms] = Math.min(gs[Ms], ss[3 * qs + Ms]), vs[Ms] = Math.max(vs[Ms], ss[3 * qs + Ms])
            }
        const Fs = Math.max(vs[0] - gs[0], vs[1] - gs[1], vs[2] - gs[2]);
        if (!(Fs > 0)) return null;
        const zs = Fs / 64,
          Xs = [0, 0, 0],
          ds = [0, 0, 0],
          os = [0, 0, 0];
        for (let ts = 0; ts < 3; ts++) Xs[ts] = Math.min(65, Math.ceil((vs[ts] - gs[ts]) / zs) + 1), ds[ts] = gs[ts] - zs / 2, os[ts] = ds[ts] + Xs[ts] * zs;
        const Bs = new Uint32Array(Math.ceil(Xs[0] * Xs[1] * Xs[2] / 32)),
          Os = new Float64Array(9),
          is = [0, 0, 0],
          Ds = [0, 0, 0];
        for (let ts = 0; ts + 2 < Ps; ts += 3)
          if (!bs(ts)) {
            for (let Ms = 0; Ms < 3; Ms++) {
              const qs = Ys(ts + Ms);
              for (let Ps = 0; Ps < 3; Ps++) Os[3 * Ms + Ps] = ss[3 * qs + Ps]
            }
            for (let ss = 0; ss < 3; ss++) {
              const Ms = Math.min(Os[ss], Os[3 + ss], Os[6 + ss]),
                qs = Math.max(Os[ss], Os[3 + ss], Os[6 + ss]);
              is[ss] = Math.max(0, Math.floor((Ms - ds[ss]) / zs - 1e-6)), Ds[ss] = Math.min(Xs[ss] - 1, Math.floor((qs - ds[ss]) / zs + 1e-6))
            }
            for (let ss = is[2]; ss <= Ds[2]; ss++)
              for (let Ms = is[1]; Ms <= Ds[1]; Ms++)
                for (let qs = is[0]; qs <= Ds[0]; qs++)
                  if (GP(Os, ds[0] + (qs + .5) * zs, ds[1] + (Ms + .5) * zs, ds[2] + (ss + .5) * zs, zs / 2)) {
                    const Ps = qs + Xs[0] * (Ms + Xs[1] * ss);
                    Bs[Ps >>> 5] |= 1 << (31 & Ps)
                  }
          } return {
          words: Bs,
          lo: ds,
          hi: os,
          cell: zs,
          dims: Xs
        }
      }((0, jb.d)(Ys, ss.vertexCount), Ms ? ss.indexData : null, qs, Ps, as) : null;
    if (!bs) return null;
    const {
      words: gs,
      ...vs
    } = bs;
    if (this.gridTop + gs.length > oP) return void(this.gridsFull = !0);
    const Fs = this.gridTop;
    return this.gridTop += gs.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * Fs, gs), {
      ...vs,
      at: Fs
    }
  }
}
const Ez = Math.cos(1 * Math.PI / 180);

function cz(ss, Ms) {
  return ss[0] * Ms[0] + ss[1] * Ms[1] + ss[2] * Ms[2] < Ez
}
async function Sz(ss) {
  const {
    pixels: Ms,
    width: qs,
    height: Ps
  } = await qM(ss), as = new Uint8Array(qs * Ps);
  for (let Ys = 0; Ys < as.length; Ys++) as[Ys] = Ms[4 * Ys + 3];
  return {
    width: qs,
    height: Ps,
    alpha: as
  }
}
class pz {
  constructor(ss, Ms) {
    this.device = ss, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(UP.k), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = ss.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = ss.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * hq,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = ss.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [qs, Ps, as] = UP.n;
    this.volume = ss.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: qs,
        height: Ps,
        depthOrArrayLayers: as
      },
      dimension: "3d",
      format: "rgba8unorm",
      usage: GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.TEXTURE_BINDING
    }), this.volumeView = this.volume.createView({
      label: "sun-shadow-volume"
    }), this.volumeSampler = ss.createSampler({
      label: "sun-shadow-volume",
      magFilter: "linear",
      minFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat",
      addressModeW: "repeat"
    }), this.work = ss.createBuffer({
      label: "sun-shadow-volume-work",
      size: UP.k,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = Ms ? new Wz(ss) : null, this.entityStandIn = Ms ? null : ss.createBuffer({
      label: "sun-shadow-entities-stand-in",
      size: 16,
      usage: GPUBufferUsage.STORAGE
    })
  }
  dispose() {
    var ss;
    null === (ss = this.stopWindow) || void 0 === ss || ss.call(this)
  }
  get tracesEntities() {
    return null !== this.entities
  }
  describePendingWork() {
    var ss, Ms;
    const qs = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || qs.push("Lite sun shadow volume pipeline compiling");
    const Ps = null !== (ss = null === (Ms = this.casters) || void 0 === Ms ? void 0 : Ms.planesLoading) && void 0 !== ss ? ss : 0;
    return Ps > 0 && qs.push(`${Ps} Lite sun shadow plane casters loading their textures`), qs
  }
  entries() {
    var ss, Ms, qs, Ps;
    const as = LM.u;
    return [{
      binding: as.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: as.Vd,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: as.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: as.volume,
      resource: this.volumeView
    }, {
      binding: as.sampler,
      resource: this.volumeSampler
    }, {
      binding: as.entities,
      resource: {
        buffer: null !== (ss = null === (Ms = this.entities) || void 0 === Ms ? void 0 : Ms.frameBuffer) && void 0 !== ss ? ss : this.entityStandIn
      }
    }, {
      binding: as.entityGrids,
      resource: {
        buffer: null !== (qs = null === (Ps = this.entities) || void 0 === Ps ? void 0 : Ps.gridBuffer) && void 0 !== qs ? qs : this.entityStandIn
      }
    }]
  }
  prepare(ss, Ms, qs) {
    var Ps;
    this.entitiesThisFrame = !1;
    const as = null !== (Ps = null === qs || void 0 === qs ? void 0 : qs.sunShadowReach()) && void 0 !== Ps ? Ps : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!qs || !as.sunShadow && !as.airShadow) return void(this.volumeHolds = null);
    if (ss.ZX.gX !== Kq) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${ss.ZX.gX}; everything is lit.`)));
    const Ys = this.start(ss);
    this.casters.update(ss.MX, ss.MX.xo.length);
    const bs = ss.Cd;
    for (let ds = 0; ds < 3; ds++) this.eye[ds] = Ms[ds] + bs[ds];
    const gs = (0, UP.v)(this.eye);
    this.staleNear = gs;
    const vs = ss.ZX.HO;
    Ys.update(this.eye, ((ss, Ms, qs) => vs.KO(ss, Ms, qs)), 1);
    const Fs = (0, UP.q)(qs.sunDirection()),
      zs = Ys.eyeChunk,
      Xs = this.uniformInts;
    for (let ds = 0; ds < 3; ds++) Xs[ds] = zs[ds], Xs[4 + ds] = gs[ds];
    this.entitiesThisFrame = null !== this.entities && as.sunShadow, this.entitiesThisFrame && JP(this.uniformFloats, 8, Ms, Fs), null !== this.volumeHolds && (this.castersWritten || cz(Fs, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(gs, Fs, zs)
  }
  markStale(ss) {
    const Ms = this.staleNear,
      qs = Kq,
      Ps = [ss.i * qs, ss.j * qs, ss.k * qs];
    for (let Ys = 0; Ys < 3; Ys++)
      if (Ps[Ys] + qs <= Ms[Ys] - qs || Ps[Ys] >= Ms[Ys] + UP.n[Ys] + qs) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const as = this.stale;
    for (let Ys = 0; Ys < as.length; Ys += 4)
      if (as[Ys] === ss.i && as[Ys + 1] === ss.j && as[Ys + 2] === ss.k) return void(as[Ys + 3] = this.swept);
    if (16 === as.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    as.push(ss.i, ss.j, ss.k, this.swept)
  }
  writeStale() {
    const ss = this.swept,
      Ms = this.stale;
    this.staleAll && ss - this.staleAllSwept >= UP.h && (this.staleAll = !1, Ms.length = 0);
    let qs = 0;
    for (let as = 0; as < Ms.length; as += 4)
      if (ss - Ms[as + 3] < UP.h) {
        for (let ss = 0; ss < 4; ss++) Ms[qs + ss] = Ms[as + ss];
        qs += 4
      } Ms.length = qs;
    const Ps = this.uniformInts;
    Ps[3] = this.staleAll ? 5 : qs / 4;
    for (let as = 0; as < 4; as++)
      for (let ss = 0; ss < 3; ss++) Ps[16 + 4 * as + ss] = 4 * as < qs ? Ms[4 * as + ss] * Kq : 0
  }
  writeUniform() {
    const ss = this.uniformInts;
    let Ms = this.uniformWritten;
    if (Ms) {
      let qs = !0;
      for (let Ps = 0; Ps < ss.length && qs; Ps++) qs = ss[Ps] === Ms[Ps];
      if (qs) return
    }
    Ms ??= this.uniformWritten = new Int32Array(ss.length), Ms.set(ss), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(ss) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, ss)
  }
  computeVolume(ss, Ms, qs) {
    const Ps = this.buildVolumePass();
    if (!Ps) return void(this.volumeHolds = null);
    const as = (0, UP.u)(this.volumeHolds, ss);
    this.volumeHolds = ss;
    const Ys = 1 === as.length && as[0].size.every(((ss, Ms) => ss === UP.n[Ms])),
      bs = this.sweptChunk,
      gs = this.sweptLight,
      vs = Ms[0] !== gs[0] || Ms[1] !== gs[1] || Ms[2] !== gs[2],
      Fs = qs[0] !== bs[0] || qs[1] !== bs[1] || qs[2] !== bs[2],
      zs = vs && cz(Ms, gs);
    if ((Ys || this.written || Fs || zs) && (this.fastLeft = UP.h), Ys || this.written || vs || Fs) {
      this.written = !1;
      for (let ss = 0; ss < 3; ss++) bs[ss] = qs[ss], gs[ss] = Ms[ss];
      this.sweepLeft = Ys ? 0 : UP.h
    }
    if (Ys ? this.swept += UP.h : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, as.push(...(0, UP.w)(ss, this.slice)), this.slice = (this.slice + 1) % UP.h, this.swept++), 0 === as.length) return;
    const Xs = (0, UP.x)(this.workData, Ms, as);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const ds = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      os = ds.beginComputePass({
        label: "sun-shadow-volume"
      });
    os.setPipeline(Ps.pipeline), os.setBindGroup(EP.group, Ps.bindGroup), os.dispatchWorkgroups(Math.ceil(Xs / UP.i)), os.end(), this.device.queue.submit([ds.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const ss = EP,
      Ms = GPUShaderStage.COMPUTE,
      qs = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: ss.uniform,
          visibility: Ms,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: ss.Vd,
          visibility: Ms,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ss.special,
          visibility: Ms,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ss.work,
          visibility: Ms,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: ss.volume,
          visibility: Ms,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      Ps = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: qs,
        entries: [{
          binding: ss.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: ss.Vd,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: ss.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: ss.work,
          resource: {
            buffer: this.work
          }
        }, {
          binding: ss.volume,
          resource: this.volumeView
        }]
      });
    return this.device.createComputePipelineAsync({
      label: "sun-shadow-volume",
      layout: this.device.createPipelineLayout({
        label: "sun-shadow-volume",
        bindGroupLayouts: [qs]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: cP()
        }),
        entryPoint: "main"
      }
    }).then((ss => {
      this.volumePass = {
        pipeline: ss,
        bindGroup: Ps
      }
    }), (ss => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(ss)}`)
    })), null
  }
  start(ss) {
    if (this.window) return this.window;
    const Ms = (ss, Ms) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * ss, Ms)
    };
    this.casters = new tz(((ss, qs) => {
      this.castersWritten = !0, Ms(ss, qs)
    }), Sz);
    const qs = new Qz(this.casters, ((ss, Ms) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * ss, Ms)
    }), Ms);
    qs.encoded = ss => {
      this.markStale(ss)
    };
    const Ps = ss => {
      qs.chunkAdded(ss)
    };
    return ss.ZX.on("chunkAdded", Ps), this.stopWindow = () => {
      ss.ZX.removeListener("chunkAdded", Ps)
    }, this.window = qs, qs
  }
}
var Hz = qs(41806),
  Kz = qs(41813);
const nz = 0,
  Iz = 3,
  kz = 4,
  xz = 5;

function Lz(ss, Ms, qs, Ps) {
  ss.drawOffset(Ms, Ps + nz), Ms[Ps + Iz] = ss.drawTime(), qs[Ps + kz] = ss.ring.drawStart(), qs[Ps + xz] = ss.ring.drawCount()
}
const Tz = `\n${Qa}\n\nconst MAX_STOPS = ${Kz.c}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${Kz.c/4}>,\n\tcolor1: array<vec4f, ${Kz.c}>,\n\tcolor2: array<vec4f, ${Kz.c}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${Kz.c}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${Kz.c}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var lz = qs(56519);
class Az {
  constructor(ss, Ms, qs, Ps) {
    this.device = ss, this.system = Ms, this.frameIndex = qs, this.bindings = Ps, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, lz.f)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (ss, Ms) => {
      this.device.queue.writeBuffer(this.ring, ss * Kz.e * 4, this.system.ring.records, ss * Kz.e, (Ms - ss) * Kz.e)
    };
    const {
      name: as
    } = Ms;
    this.ring = ss.createBuffer({
      label: `particles-${as}`,
      size: Ms.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = ss.createBuffer({
      label: `particles-uniforms-${as}`,
      size: 4 * Kz.o,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(ss) {
    const Ms = (0, lz.b)(this.system, this.uniformBits, ss);
    Ms && (this.uniformBits = Ms, this.device.queue.writeBuffer(this.uniforms, 0, Ms))
  }
  bind() {
    const {
      system: ss
    } = this, Ms = this.texture;
    (0, lz.l)(ss, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${ss.name}`,
      size: [Kz.k, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * Kz.k
    }, [Kz.k, 1]));
    const qs = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === Ms.view && this.boundSampler === Ms.sampler && this.boundRamp === qs || (this.boundView = Ms.view, this.boundSampler = Ms.sampler, this.boundRamp = qs, this.bindGroup = this.device.createBindGroup({
      label: `particles-${ss.name}`,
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
        resource: Ms.sampler
      }, {
        binding: 3,
        resource: Ms.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: qs
      }]
    }))
  }
  destroy() {
    var ss;
    this.ring.destroy(), this.uniforms.destroy(), null === (ss = this.ramp) || void 0 === ss || ss.destroy()
  }
}
class fz {
  constructor(ss, Ms) {
    this.device = ss, this.resources = Ms, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, kM.b)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (ss, Ms) => (this.bindTarget(Ms), {
        renderable: this.renderable,
        pipeline: KM(this.device, Ms),
        draw: ss => Ms === this.preparedTarget ? this.draw(ss) : 0
      })
    }
  }
  rebind(ss) {
    this.device = ss, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [Ms, qs] of this.systems) {
      const Ps = new Az(ss, Ms, qs.frameIndex, this.bindings),
        as = Ms.ring.drawCount();
      as > 0 && Ps.upload(0, as), this.systems.set(Ms, Ps)
    }
  }
  build() {
    const {
      device: ss
    } = this, Ms = ss.createBindGroupLayout({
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
    this.frameLayout = ss.createBindGroupLayout({
      label: "particles-frame",
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.VERTEX,
        buffer: {
          type: "uniform",
          hasDynamicOffset: !0
        }
      }]
    }), this.pipelineLayout = ss.createPipelineLayout({
      bindGroupLayouts: [EM(ss), Ms, this.frameLayout]
    }), this.module = ss.createShaderModule({
      label: "particles",
      code: Tz
    });
    const qs = ss.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    ss.queue.writeTexture({
      texture: qs
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: Ms,
      rampSampler: ss.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: qs.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get Hzs() {
    return this.systems.size
  }
  reset() {
    for (const ss of this.systems.keys()) ss.reset()
  }
  describePendingWork() {
    return (0, Hz.h)(this.systems.keys(), "Lite")
  }
  VV(ss, Ms) {
    const qs = new Hz.d(ss, Ms, this);
    return this.systems.set(qs, new Az(this.device, qs, this.allocateFrameIndex(), this.bindings)), qs
  }
  oPs(ss, Ms) {
    for (const qs of this.systems.keys()) qs.oPs(ss, Ms)
  }
  canDraw(ss) {
    const Ms = this.systems.get(ss),
      qs = ss.texture ? this.resources.boundTexture(ss.texture) : null;
    if (!Ms || !qs || !this.targetPipelines) return !1;
    if (Ms.texture = qs, Ms.pipelines.length = 0, !bM(ss.blendMode)) return this.warnOnce(`blend:${ss.blendMode}`, `particle blend mode ${ss.blendMode} is not drawn (${ss.name})`), !0;
    const Ps = (0, Ns.m)(ss.blendMode);
    for (const as of Ps) {
      const ss = this.pipelineFor(as);
      if (!1 === ss) return Ms.pipelines.length = 0, !0;
      ss && Ms.pipelines.push(ss)
    }
    return Ms.pipelines.length === Ps.length
  }
  disposeStopped(ss) {
    ss.dispose()
  }
  remove(ss) {
    const Ms = this.systems.get(ss);
    Ms && (this.systems.delete(ss), Ms.destroy(), this.freeFrameIndices.push(Ms.frameIndex))
  }
  prepare(ss) {
    const Ms = ss.animationRatio || 1;
    nM(this.renderable._worldCenter, ss, SM), this.preparedTarget = this.target, this.draws.length = 0;
    let qs = 0;
    for (const Ps of this.systems.values()) {
      const ss = Ps.system;
      if (!ss.animateIfActive(Ms)) continue;
      if (ss.ring.takeUploads(Ps.upload), !ss.hasLiveParticles() || 0 === Ps.pipelines.length) continue;
      Ps.writeUniforms(this.warnOnce), Ps.bind();
      const as = 64 * Ps.frameIndex;
      Ps.count = ss.ring.drawCount(), Lz(ss, this.frameData, this.frameBits, as), qs = Math.max(qs, as + 64), this.draws.push(Ps)
    }
    qs > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, qs)
  }
  draw(ss) {
    let Ms = 0,
      qs = null;
    for (const Ps of this.draws) {
      ss.setBindGroup(1, Ps.bindGroup), ss.setBindGroup(2, this.frameBindGroup, [256 * Ps.frameIndex]);
      for (const as of Ps.pipelines) as !== qs && (ss.setPipeline(as), qs = as), ss.draw(4, Ps.count), Ms++
    }
    return Ms
  }
  bindTarget(ss) {
    this.target = ss;
    const Ms = `${ss._colorFormat}|${ss._depthStencilFormat}|${ss._depthCompare}|${ss._sampleCount}`;
    let qs = this.pipelines.get(Ms);
    qs || (qs = new Map, this.pipelines.set(Ms, qs)), this.targetPipelines = qs
  }
  pipelineFor(ss) {
    var Ms;
    const qs = this.targetPipelines,
      Ps = qs.get(ss);
    if (void 0 !== Ps) return Ps;
    qs.set(ss, null);
    const as = this.target,
      Ys = ss === Ns.e,
      bs = null !== (Ms = as._depthCompare) && void 0 !== Ms ? Ms : cM,
      {
        device: gs
      } = this;
    return gs.createRenderPipelineAsync({
      label: `particles-${ss}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: GM({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: Ys ? 1 : 0
        }
      }, as, gM((0, Ns.i)(ss))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: as._depthStencilFormat ? {
        format: as._depthStencilFormat,
        depthCompare: bs,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: as._sampleCount
      }
    }).then((Ms => {
      qs.set(ss, Ms)
    }), (Ms => {
      qs.set(ss, !1), console.error("Lite particle pipeline failed", Ms), dM(gs, "particles", `blend-${ss}`, Ms)
    })), null
  }
  allocateFrameIndex() {
    const ss = this.freeFrameIndices.pop();
    if (void 0 !== ss) return ss;
    const Ms = this.nextFrameIndex++;
    if (64 * (Ms + 1) > this.frameData.length) {
      const ss = new Float32Array(2 * this.frameData.length);
      ss.set(this.frameData), this.frameData = ss, this.frameBits = new Uint32Array(ss.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return Ms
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
class Rz {
  constructor(ss, Ms, qs, Ps, as) {
    this.lite = ss, this.canvas = Ms, this.info = qs, this.resources = as, this.wbs = !1, this.needPOTTextures = !1, this.Dqs = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = Ms.width, this.renderHeight = Ms.height, this.caps = {
      maxTextureSize: Ps.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: Ps.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(ss) {
    this.lite = ss, (0, Rs.q)(ss, this.renderWidth, this.renderHeight)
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
  setSize(ss, Ms) {
    if (this.renderWidth === ss && this.renderHeight === Ms) return !1;
    const qs = this.renderWidth,
      Ps = this.renderHeight;
    this.renderWidth = ss, this.renderHeight = Ms;
    const as = this.lite;
    if (null === as) return !0;
    try {
      (0, Rs.q)(as, ss, Ms)
    } catch (Ys) {
      if (Ys instanceof DOMException && "InvalidStateError" === Ys.name) {
        this.renderWidth = qs, this.renderHeight = Ps;
        try {
          (0, Rs.q)(as, qs, Ps)
        } catch {
          this.canvas.width = qs, this.canvas.height = Ps
        }
        return console.warn("WebGPU could not allocate render targets for resize", ss, Ms, Ys.message), !1
      }
      throw Ys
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
  yE() {
    const ss = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : ss - this.lastFrameTime, this.lastFrameTime = ss
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(ss, Ms) {
    const qs = document.createElement("canvas");
    return qs.width = ss, qs.height = Ms, qs
  }
  Zqs(ss, Ms) {
    var qs;
    return null !== (qs = this.resources.Zqs.get(ss)) && void 0 !== qs ? qs : new BM(this.resources, ss, Ms)
  }
  atlasArrays(ss) {
    return this.resources.atlasArrays(ss)
  }
}
class yz {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(ss) {
    this.fov = ss.fov, this.nearPlane = ss.near, this.farPlane = ss.far;
    const Ms = ss.worldMatrix;
    for (let qs = 0; qs < 16; qs++)
      if (this.worldMatrix[qs] !== Ms[qs]) return this.worldMatrix.set(Ms), void this.worldMatrixVersion++
  }
}
class Cz {
  constructor(ss, Ms, qs, Ps) {
    this.canvas = Ms, this.options = qs, this.BYs = void 0, this.backendName = "WebGPU (Lite)", this.Aqs = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new yz, this.lastFrameTime = 0, this.engine = void 0, this.mO = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.OX = null, this.firstTerrain = null, this.trialFrames = 0, this.install(ss);
    const {
      resources: as,
      meshes: Ys
    } = ss;
    this.resources = as, this.particles = ss.particles, this.BYs = new Rz(ss.engine, Ms, Ps, ss.device.limits, as), (0, ps.F)({
      fb: ss => {
        Is(ss) && as.textureSlot(ss)
      },
      loaded: ss => Is(ss) ? as.textureLoaded(ss) : null,
      canvasUpdated: (ss, Ms, qs) => {
        Is(ss) && as.canvasUpdated(ss, Ms, qs)
      }
    }), this.Aqs = Ys.Aqs, this.modelMeshes = Ys.modelMeshes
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
  install(ss) {
    this.engine = ss.engine, this.mO = ss.mO, this.sceneTask = ss.sceneTask, this.device = ss.device, this.liteTerrain = ss.terrain, this.meshes = ss.meshes, this.sunShadow = ss.sunShadow, this.shaderPackSky = ss.shaderPackSky;
    const Ms = new es(ss.device.lost);
    this.refusals = Ms, Ms.deviceLost.then((() => {
      var Ms;
      Ms = ss.device, zM.add(Ms)
    })), ss.mO.camera = this.camera
  }
  async rebuild() {
    var ss, Ms, qs, Ps, as;
    const Ys = await uz();
    this.halted = !0, this.liteTerrain.retire(), null === (ss = this.sunShadow) || void 0 === ss || ss.dispose(), this.BYs.detach();
    try {
      (0, ys.b)(this.engine)
    } catch (zs) {
      console.warn("Lite: disposing the lost device's engine threw", zs)
    }
    const bs = {
        width: this.BYs.renderWidth,
        height: this.BYs.renderHeight
      },
      gs = await Vz(this.canvas, this.options, bs, Ys),
      vs = UM(gs),
      Fs = wz(vs);
    try {
      this.resources.rebind(gs, vs), this.particles.rebind(vs), this.Aqs.dropSteady();
      const ss = {
          resources: this.resources,
          particles: this.particles,
          Aqs: this.Aqs,
          modelMeshes: this.modelMeshes
        },
        Ms = await rz(gs, vs, this.options, ss),
        qs = Fs();
      if (null !== qs) throw new Error(`WebGPU device lost while Lite was rebuilding (${qs.reason}): ${qs.message}`);
      const {
        r: Ps,
        g: as,
        b: Ys
      } = this.mO.clearColor;
      this.install(Ms), this.setClearColour(Ps, as, Ys), this.BYs.rebind(gs)
    } catch (zs) {
      throw vs.destroy(), zs
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (Ms = this.OX) || void 0 === Ms || Ms.resize(), null === (qs = this.OX) || void 0 === qs || null === (Ps = qs.Wd) || void 0 === Ps || null === (as = Ps.uE) || void 0 === as || as.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((ss, Ms) => {
      this.firstTerrain = {
        drawn: ss,
        failed: Ms
      }
    }))
  }
  get castsEntitySunShadows() {
    var ss, Ms;
    return null !== (ss = null === (Ms = this.sunShadow) || void 0 === Ms ? void 0 : Ms.tracesEntities) && void 0 !== ss && ss
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(ss) {
    this.OX = ss, this.modelMeshes.attach(ss.model, ss.sceneMirror);
    const Ms = ss.mO;
    this.setClearColour(Ms.clearColor.r, Ms.clearColor.g, Ms.clearColor.b), Ms.draw = () => {
      this.drawFrame(ss, Ms)
    }
  }
  get XX() {
    return !this.refusals.lost && !this.halted
  }
  render(ss) {
    if (this.XX) {
      try {
        this.BYs.yE(), ss.mO.render()
      } catch (Ms) {
        throw this.refusals.frameFailed(Ms), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(Ms), this.firstTerrain = null), Ms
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
    var ss, Ms, qs, Ps;
    const as = [...this.particles.describePendingWork(), ...null !== (ss = null === (Ms = this.sunShadow) || void 0 === Ms ? void 0 : Ms.describePendingWork()) && void 0 !== ss ? ss : []],
      Ys = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (qs = this.terrain.sceneDepth) && void 0 !== qs && qs.compiling ? 1 : 0) + (null !== (Ps = this.terrain.shadowMask) && void 0 !== Ps && Ps.compiling ? 1 : 0);
    Ys > 0 && as.push(`${Ys} Lite pipelines compiling`);
    const bs = this.terrain.buffersAwaitingVerdict;
    bs > 0 && as.push(`${bs} Lite terrain buffers awaiting their out-of-memory verdict`);
    const gs = this.resources.texturesLoading;
    return gs > 0 && as.push(`${gs} Lite textures loading`), as
  }
  prepareTexture(ss) {
    return null !== this.resources.boundTexture(ss) || this.resources.textureFailed(ss)
  }
  drawFrame(ss, Ms) {
    var qs, Ps, as, Ys, bs, gs, vs;
    const Fs = HF(ss);
    this.camera.copyFromView(Fs), this.setClearColour(Fs.clearColour[0], Fs.clearColour[1], Fs.clearColour[2]), null === (qs = this.sunShadow) || void 0 === qs || qs.prepare(ss.Wd, Fs.eye, null !== (Ps = ss.Wd.WB) && void 0 !== Ps ? Ps : null), this.shaderPackSky.prepare(Fs, ss.model.earthSky, ss.model.skyCube, null !== (as = ss.Wd.WB) && void 0 !== as ? as : null), this.terrain.prepare(ss, Fs), null === (Ys = this.terrain.sceneDepth) || void 0 === Ys || Ys.setPlanes(Fs.near, Fs.far), null === (bs = this.terrain.shadowMask) || void 0 === bs || bs.prepare(Fs), dF(this.sceneTask), this.meshes.prepare(Ms, Fs, ss.model.earthSky, null !== (gs = ss.Wd.WB) && void 0 !== gs ? gs : null), this.particles.prepare(Fs);
    const zs = performance.now();
    this.resources.flushUploads(), null === (vs = this.sunShadow) || void 0 === vs || vs.traceEntities(this.meshes);
    try {
      (0, Rs.m)(this.engine, this.lastFrameTime > 0 ? zs - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = zs, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(zs), this.firstTerrain = null)
  }
  setClearColour(ss, Ms, qs) {
    const Ps = this.mO.clearColor;
    Ps.r = ss, Ps.g = Ms, Ps.b = qs, Ps.a = 1
  }
}

function ez(ss) {
  const Ms = {};
  for (const qs in ss.limits) {
    const Ps = ss.limits[qs];
    "number" === typeof Ps && (Ms[qs] = Ps)
  }
  return Ms
}
const hz = "WebGPU device lost while Lite was starting";
async function Nz(ss, Ms) {
  const qs = await uz(),
    Ps = qs.info,
    as = {
      vendor: (null === Ps || void 0 === Ps ? void 0 : Ps.vendor) || "unknown vendor",
      renderer: (null === Ps || void 0 === Ps ? void 0 : Ps.architecture) || "unknown renderer",
      version: (null === Ps || void 0 === Ps ? void 0 : Ps.description) || "unknown version"
    };
  ss.style.background = "black";
  const Ys = await Vz(ss, Ms, Ms.bufferSize, qs),
    bs = UM(Ys),
    gs = wz(bs);
  try {
    const qs = new Cz(await rz(Ys, bs, Ms, null), ss, Ms, as),
      Ps = gs();
    if (null !== Ps) {
      const {
        reason: ss,
        message: Ms
      } = Ps;
      throw Object.assign(new Error(`${hz} (${ss}): ${Ms}`), {
        fallbackReason: hz
      })
    }
    return qs
  } catch (vs) {
    throw bs.destroy(), null === gs() ? vs : (0, XF.e)(vs, "device")
  }
}
async function uz() {
  const ss = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!ss) throw (0, XF.e)(new Error("No WebGPU adapter"), "no_adapter");
  return ss
}
async function Vz(ss, Ms, qs, Ps) {
  let as;
  try {
    as = await (0, Rs.g)(ss, {
      msaaSamples: Ms.pC ? 4 : 1,
      requiredLimits: ez(Ps),
      alphaMode: "premultiplied"
    })
  } catch (bs) {
    throw (0, XF.e)(bs, "#47" === (null === (Ys = bs) || void 0 === Ys ? void 0 : Ys.message) ? "no_adapter" : "device")
  }
  var Ys;
  return null !== qs && (0, Rs.q)(as, qs.width, qs.height), as
}

function wz(ss) {
  let Ms = null;
  return ss.lost.then((ss => {
    Ms = ss, console.error(`WebGPU device lost (${ss.reason}): ${ss.message}`)
  })), () => Ms
}
async function rz(ss, Ms, qs, Ps) {
  var as, Ys;
  let {
    sceneDepth: bs,
    sunShadow: gs
  } = qs;
  const vs = (0, Cs.c)(ss),
    Fs = null !== (as = null === Ps || void 0 === Ps ? void 0 : Ps.resources) && void 0 !== as ? as : new vF(ss, Ms),
    zs = new Xz(Ms),
    Xs = new ev(Ms, Fs, (ss => function(ss, Ms) {
      for (const Ps of QM(ss)) {
        var qs;
        if (Ps._targetSignature === Ms) return null !== (qs = Ps._sceneBG) && void 0 !== qs ? qs : null
      }
      return null
    }(vs, ss)), null === Ps || void 0 === Ps ? void 0 : Ps.Aqs, null === Ps || void 0 === Ps ? void 0 : Ps.modelMeshes),
    ds = null !== (Ys = null === Ps || void 0 === Ps ? void 0 : Ps.particles) && void 0 !== Ys ? Ys : new fz(Ms, Fs);
  for (const is of function(ss, Ms, qs) {
      return [Ms.opaqueRenderable, ss.opaqueRenderable, ss.skyLastRenderable, qs.renderable, Ms.transparentRenderable, ss.transparentRenderable, ss.frontRenderable]
    }(Xs, zs, ds)) ZM(vs, is);
  ! function(ss, Ms) {
    ss._prePasses.push({
      execute: ss => (Ms(ss), 0)
    })
  }(vs, (ss => {
    Xs.encodeEarthSkyLut(ss)
  }));
  const os = function(ss) {
    for (const Ms of QM(ss))
      if ("mO" === Ms.name) return Ms;
    throw new Error("Lite: the scene has no render task named scene")
  }(vs);
  bs && zs.installSceneDepth(os, ss);
  const Bs = gs ? new pz(Ms, gs.entities) : null;
  zs.sunShadow = Bs, Bs && null !== gs && void 0 !== gs && gs.entities && (zs.shadowMask = new eF(Ms, os, ss, zs)), Xs.sunShadow = Bs;
  const Os = new Jg(Ms, Fs);
  return zs.shaderPackSky = Os, Xs.shaderPackSky = Os, await (0, Cs.g)(vs), {
    engine: ss,
    mO: vs,
    sceneTask: os,
    device: Ms,
    terrain: zs,
    meshes: Xs,
    sunShadow: Bs,
    shaderPackSky: Os,
    resources: Fs,
    particles: ds
  }
}
}, 39036: (ss, Ms, qs) => {
  qs.d(Ms, {
    B: () => Gs,
    C: () => is,
    E: () => Ds,
    I: () => ts,
    b: () => as,
    c: () => Ps,
    d: () => Os,
    f: () => os,
    g: () => Zs,
    h: () => zs,
    l: () => Xs,
    n: () => Ys,
    q: () => Fs,
    u: () => gs,
    v: () => vs,
    z: () => bs
  });
  const Ps = 3,
    as = 0,
    Ys = 1,
    bs = 2,
    gs = {
      uniform: 3,
      Vd: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    vs = 10,
    Fs = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    zs = {
      texture: 14,
      sampler: 15
    },
    Xs = 256,
    ds = "BloxdPackInputs",
    os = "bloxdPackInputs",
    Bs = [{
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
    Os = 80;

  function is() {
    const ss = Bs.map((ss => {
        let {
          name: Ms,
          type: qs
        } = ss;
        return `    ${Ms}: ${qs},\n`
      })).join(""),
      Ms = `@group(${Ps})`,
      qs = zs;
    return `struct ${ds} {\n${ss}}\n${Ms} @binding(${as}) var<uniform> ${os}: ${ds};\n${Ms} @binding(${qs.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Ms} @binding(${qs.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function Ds() {
    const ss = new Uint8Array(Xs * Xs * 4);
    for (let Ms = 0; Ms < ss.length; Ms++) {
      let qs = Ms ^ Ms >>> 16;
      qs = Math.imul(qs, 2146121005), qs ^= qs >>> 15, qs = Math.imul(qs, 2221713035), ss[Ms] = (qs ^ qs >>> 16) >>> 24
    }
    return ss
  }

  function ts(ss, Ms) {
    const qs = new DataView(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Os),
      [Ps, as, Ys, bs, gs, vs] = Bs;
    qs.setFloat32(Ps.offset, Ms.seconds, !0), qs.setUint32(as.offset, Ms.lit ? 1 : 0, !0);
    for (let Fs = 0; Fs < 3; Fs++) qs.setInt32(Ys.offset + 4 * Fs, Ms.renderOffset[Fs], !0), qs.setFloat32(bs.offset + 4 * Fs, Ms.sunDirection[Fs], !0), qs.setFloat32(gs.offset + 4 * Fs, Ms.eyePosition[Fs], !0), qs.setFloat32(vs.offset + 4 * Fs, Ms.shadowDirection[Fs], !0)
  }

  function Gs(ss) {
    const Ms = new Uint32Array(Math.max(1, ss.length));
    return ss.forEach(((ss, qs) => {
      let {
        id: Ps,
        rotation: as
      } = ss;
      Ms[qs] = 65535 & Ps | (3 & as) << 16
    })), Ms
  }
  const Zs = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);