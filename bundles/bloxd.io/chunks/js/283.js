export const id = 283;
export const ids = [283];
export const modules = {
  57488: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Qs,
      c: () => Ks,
      g: () => Es,
      h: () => os
    });
    var us = Gs(41189),
      ns = Gs(42765),
      cs = Gs(42757);

    function Es(ss, ws, Gs, us) {
      const ns = cs.p;
      ws.fill(0), ss.gravity.toArray(ws, ns.gravity), ss.colorDead.toArray(ws, ns.colorDead), Gs[ns.ramp] = ss.useRampGradients ? 1 : 0;
      const Es = ss.getColorGradients(),
        Ks = Ps(ss, Es, "colour", us);
      Gs[ns.colorCount] = Ks;
      for (let cs = 0; cs < Ks; cs++) {
        var bs;
        const ss = Es[xs(Es, cs)];
        ws[ns.colorPositions + cs] = ss.gradient, ss.color1.toArray(ws, ns.color1 + 4 * cs), (null !== (bs = ss.color2) && void 0 !== bs ? bs : ss.color1).toArray(ws, ns.color2 + 4 * cs)
      }
      const os = ss.getVelocityGradients(),
        Zs = Ps(ss, os, "Vq", us);
      Gs[ns.velocityCount] = Zs;
      for (let cs = 0; cs < Zs; cs++) ls(ws, ns.Vq + 4 * cs, os[xs(os, cs)]);
      const Us = ss.useRampGradients ? ss.getColorRemapGradients() : null,
        qs = Ps(ss, Us, "colour remap", us);
      Gs[ns.remapCount] = qs;
      for (let cs = 0; cs < qs; cs++) ls(ws, ns.remap + 4 * cs, Us[xs(Us, cs)])
    }

    function Ks() {
      return {
        key: [],
        texels: new Uint8Array(4 * cs.h)
      }
    }
    const bs = [];

    function os(ss, ws) {
      return Zs(ss, bs), !Ms(bs, ws.key) && (ws.key.length = 0, ws.key.push(...bs), ws.key.length > 0 && function(ss, ws) {
        for (let Gs = 0; Gs < cs.h; Gs++) ns.n.GetCurrentGradient(Gs / cs.h, ss, ((ss, ws, Gs) => {
          us.Color3.LerpToRef(ss.color, ws.color, Gs, Us)
        })), ws[4 * Gs] = 255 * Us.r, ws[4 * Gs + 1] = 255 * Us.g, ws[4 * Gs + 2] = 255 * Us.b, ws[4 * Gs + 3] = 255
      }(ss.getRampGradients(), ws.texels), !0)
    }

    function Zs(ss, ws) {
      ws.length = 0;
      const Gs = ss.useRampGradients ? ss.getRampGradients() : null;
      if (null !== Gs && void 0 !== Gs && Gs.length) {
        ws.push(Gs.length);
        for (const ss of Gs) ws.push(ss.gradient, ss.color.r, ss.color.g, ss.color.b)
      }
    }
    const Us = new us.Color3;

    function Ps(ss, ws, Gs, us) {
      return ws ? ws.length > cs.e ? (us(`particleStops:${Gs}`, `GPU particles use the first 2 and last ${cs.e-2} of more than ${cs.e} ${Gs} gradient stops (${ss.name})`), cs.e) : ws.length : 0
    }

    function xs(ss, ws) {
      return ws < 2 || ss.length <= cs.e ? ws : ss.length - cs.e + ws
    }
    const qs = new Float32Array(cs.j),
      ks = new Uint32Array(qs.buffer);

    function Qs(ss, ws, Gs) {
      return Es(ss, qs, ks, Gs), ws && Ms(ks, ws) ? null : ks.slice()
    }

    function Ms(ss, ws) {
      if (ss.length !== ws.length) return !1;
      for (let Gs = 0; Gs < ss.length; Gs++)
        if (ss[Gs] !== ws[Gs]) return !1;
      return !0
    }

    function ls(ss, ws, Gs) {
      var us;
      ss[ws] = Gs.gradient, ss[ws + 1] = Gs.factor1, ss[ws + 2] = null !== (us = Gs.factor2) && void 0 !== us ? us : Gs.factor1
    }
  },
  45590: (ss, ws, Gs) => {
    function us(ss, ws, Gs) {
      const us = ws * ws * 4,
        ns = ss[0].layers,
        cs = ns * (ss.length - 1) + ss[ss.length - 1].layers,
        Es = new Uint8Array(cs * us);
      ss.forEach(((ws, Gs) => {
        const cs = Gs + 1 < ss.length ? Math.min(ws.layers, ns) : ws.layers;
        Es.set(new Uint8Array(ws.pixels.buffer, ws.pixels.byteOffset, cs * us), Gs * ns * us)
      }));
      const Ks = Math.max(1, Math.min(cs, Gs || cs));
      if (Ks === cs) return [{
        pixels: Es,
        layers: cs
      }];
      const bs = [];
      for (let os = 0; os < cs; os += Ks) {
        const ss = Math.min(cs, os + Ks);
        bs.push({
          pixels: Es.slice(os * us, ss * us),
          layers: ss - os
        })
      }
      return bs
    }
    Gs.d(ws, {
      d: () => us,
      h: () => cs
    });
    const ns = new WeakMap;

    function cs(ss, ws, Gs) {
      var us, cs;
      const Es = null !== (us = ns.get(ss)) && void 0 !== us ? us : new Map;
      ns.set(ss, Es);
      const Ks = null !== (cs = Es.get(ws[0])) && void 0 !== cs ? cs : [];
      Es.set(ws[0], Ks);
      const bs = Ks.find((ss => ss.urls.length === ws.length && ss.urls.every(((ss, Gs) => ss === ws[Gs]))));
      if (bs) return bs.built;
      const os = {
        urls: [...ws],
        built: Gs()
      };
      return Ks.push(os), os.built.catch((() => {
        Ks.splice(Ks.indexOf(os), 1)
      })), os.built
    }
  },
  57485: (ss, ws, Gs) => {
    function us() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const ws = new Set;
      return (Gs, us) => {
        ws.has(Gs) || (ws.add(Gs), console.warn(ss + us))
      }
    }
    Gs.d(ws, {
      b: () => us
    })
  },
  57537: (ss, ws, Gs) => {
    Gs.d(ws, {
      createLiteRendererAsync: () => wo,
      liteBabylonBackend: () => Vs,
      setPipelineFailureHook: () => bw
    });
    var us = Gs(41189),
      ns = Gs(41500),
      cs = Gs(41899),
      Es = Gs(41240),
      Ks = Gs(41903);
    class bs extends Ks.e {
      constructor() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        super(...ws), this.color = new us.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: ws[0].RY().getUniqueId(),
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
    const os = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      Zs = ss => 1 << os.indexOf(ss),
      Us = Zs("VERTEXCOLOR"),
      Ps = Zs("INSTANCES"),
      xs = Zs("THIN_INSTANCES"),
      qs = Zs("INSTANCESCOLOR"),
      ks = Zs("FOG"),
      Qs = Zs("LITE_FRONT_LAYER");

    function Ms(ss, ws, Gs, us) {
      let ns = 0;
      return ss.isVerticesDataPresent("color") && (ns |= Us), "none" !== ws && (ns |= Ps), "thin" === ws && (ns |= xs, ss.isVerticesDataPresent("instanceColor") && (ns |= qs)), us.fogEnabled && ss.applyFog && 0 !== us.fogMode && (ns |= ks), Gs >= 1 && (ns |= Qs), ns
    }

    function ls(ss, ws) {
      ss.updateColor4("color", ws.color, ws.alpha)
    }
    var Cs = Gs(41832),
      ms = Gs(41312);
    var gs = Gs(41250),
      rs = Gs(41203),
      Ds = Gs(41822),
      ys = Gs(41830),
      Fs = Gs(41229),
      zs = Gs(41237),
      Os = Gs(41242);
    const Is = rs.d.GLSL;
    class es {
      constructor(ss, ws) {
        this.name = ss, this.Zq = ws, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.VY = {
          addOnce: ss => {
            this.disposers.push(ss)
          }
        }, this.uniqueId = ws.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      RY() {
        return this.Zq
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
        return (0, Fs.U)(this.model, ss.visibility, ss.hasVertexAlpha)
      }
      needAlphaTestingForMesh(ss) {
        return (0, Fs.Y)(this.model, ss.visibility, ss.hasVertexAlpha)
      }
      dispose() {
        (0, ms.j)(this);
        for (const ss of this.disposers.splice(0)) ss()
      }
      get model() {
        return (0, Fs.hb)(this)
      }
    }
    const Bs = new WeakSet;

    function Hs(ss) {
      return Bs.has(ss)
    }

    function Ts(ss) {
      Bs.add(ss)
    }
    const hs = {
      create: (ss, ws) => ((0, gs.n)(ss, new es(ss.name, ws)), zs.e.defines()),
      write: () => {},
      addFeature: (ss, ws) => {
        const Gs = ss.mirror;
        ws.feature === ys.k && ws.state.dirLightCount > 0 && (ss.disableLighting = !0, (0, Fs.db)(ss)), "BLOXD_LIGHTING" in ws.defines && (0, ms.i)(Gs), ws.feature === Ds.j && ((0, Cs.m)(ws.state, Is), function(ss, ws) {
          const Gs = ss.RY().NP();
          setTimeout((() => {
            Gs.atlasArrays(ws.sources).then((Gs => {
              (0, Cs.e)(ss, ws, Gs.map((ss => ({
                atlas: ss,
                layers: ss.layers
              }))), Gs[0].layerWidth, Is)
            })).catch((ss => {
              console.error("Failed to build the atlas's texture arrays", ss)
            }))
          }))
        }(Gs, ws.state))
      },
      texture: (ss, ws, Gs) => {
        let {
          data: us,
          sets: ns
        } = Gs;
        var cs;
        (Ts(ss), us) && (ss.uvSet = null !== (cs = null === ns || void 0 === ns ? void 0 : ns.coordinatesIndex) && void 0 !== cs ? cs : 0, (0, gs.bb)(ss.matrix, null !== ns && void 0 !== ns ? ns : {}))
      },
      cube: Ts,
      canvas: (ss, ws, Gs) => {
        let {
          width: us,
          height: ns,
          mipmaps: cs,
          samplingMode: Es = Os.g.trilinear,
          hasAlpha: Ks = !1,
          wrap: bs = Os.b.clamp
        } = Gs;
        const os = function(ss) {
            return ss.getContext("2d", {
              willReadFrequently: !0
            }), ss
          }(ss.NP().createCanvas(us, ns)),
          Zs = new Os.j("2d", {
            kind: "canvas",
            width: us,
            height: ns,
            canvas: os
          }, {
            samplingMode: Es,
            wrapU: bs,
            wrapV: bs,
            noMipmap: !cs,
            invertY: !0
          });
        return Zs.hasAlpha = Ks, Ts(Zs), Zs
      }
    };
    var Ss = Gs(41324),
      ts = Gs(41119);
    class Rs {
      constructor(ss, ws, Gs) {
        this.engine = ss, this.clearColor = ws, this.ambientColor = Gs, this.onBeforeRenderObservable = new ts.b, this.onBeforeCameraRenderObservable = new ts.b, this.onAfterRenderObservable = new ts.b, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.xI = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      NP() {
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
        const ws = this.pending.indexOf(ss); - 1 !== ws && this.pending.splice(ws, 1)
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

    function Ws() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const Vs = {
      lEs: Ws,
      Rbs: (ss, ws) => {
        const Gs = new Rs(ss.engine, us.d.FromArray(ws.clearColor), us.Color3.FromArray(ws.ambientColor));
        (0, Es.e)(hs, Gs), ss.Zq = Gs,
          function(ss, ws) {
            const Gs = Object.assign((0, Ss.h)(ss, "camera"), {
              layerMask: 268435455
            });
            ss.model.nodes.setWorldSource(Gs.row, ss.model.view.worldMatrix), ss.camera = ws.activeCamera = Gs
          }(ss, Gs), (0, ns.h)(ss, ((ss, ws, Gs) => (0, cs.i)(ss, ws, Gs, Ks.e)))
      },
      Hbs: () => {},
      setBabylonFog: () => {},
      Vbs: Ws,
      fbs: () => {},
      linesFromArrays: (ss, ws, Gs) => (0, cs.i)(ss, ws, Gs, bs),
      Uq: () => {},
      Ybs: Ws
    };
    var Ls = Gs(57596),
      ps = Gs(57606),
      vs = Gs(57619);
    class Ys {
      constructor(ss) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const ws = new Promise((ss => {
          this.refused = ss
        }));
        this.deviceLost = Promise.race([ss, ws]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(ss) {
        (function(ss) {
          const {
            name: ws,
            message: Gs
          } = null !== ss && void 0 !== ss ? ss : {};
          return "InvalidStateError" === ws && "string" === typeof Gs && Gs.startsWith("GPUDevice.")
        })(ss) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: ss.message,
          framesRefused: !0
        }))
      }
    }
    var as = Gs(45590),
      fs = Gs(42771);

    function Ns(ss) {
      return Math.max(4, 4 * Math.ceil(ss / 4))
    }

    function Xs(ss, ws, Gs, us) {
      const ns = ss.createBuffer({
        label: us,
        size: Ns(ws.byteLength),
        usage: Gs,
        mappedAtCreation: !0
      });
      return new Uint8Array(ns.getMappedRange(), 0, ws.byteLength).set(new Uint8Array(ws.buffer, ws.byteOffset, ws.byteLength)), ns.unmap(), ns
    }

    function As(ss, ws) {
      return Math.floor(Math.log2(Math.max(ss, ws))) + 1
    }

    function ds(ss, ws, Gs, us, ns, cs) {
      const Es = ss.createTexture({
          label: cs,
          size: {
            width: Gs,
            height: us,
            depthOrArrayLayers: ns
          },
          format: "rgba8unorm",
          mipLevelCount: As(Gs, us),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        Ks = (ws, Gs, us, cs) => {
          ss.queue.writeTexture({
            texture: Es,
            mipLevel: Gs
          }, ws, {
            bytesPerRow: 4 * us,
            rowsPerImage: cs
          }, {
            width: us,
            height: cs,
            depthOrArrayLayers: ns
          })
        };
      Ks(ws, 0, Gs, us);
      let bs = 1;
      for (const os of function*(ss, ws, Gs, us) {
          let ns = ss,
            cs = ws,
            Es = Gs;
          for (; cs > 1 || Es > 1;) {
            const ss = Math.max(1, cs >> 1),
              ws = Math.max(1, Es >> 1),
              Gs = new Uint8Array(ss * ws * us * 4),
              Ks = 4 * cs;
            let bs = 0;
            for (let os = 0; os < us; os++) {
              const us = os * Ks * Es;
              for (let os = 0; os < ws; os++) {
                const ws = us + Math.min(2 * os, Es - 1) * Ks,
                  Zs = us + Math.min(2 * os + 1, Es - 1) * Ks;
                for (let us = 0; us < ss; us++) {
                  const ss = 4 * Math.min(2 * us, cs - 1),
                    Es = 4 * Math.min(2 * us + 1, cs - 1);
                  for (let us = 0; us < 4; us++) Gs[bs++] = ns[ws + ss + us] + ns[ws + Es + us] + ns[Zs + ss + us] + ns[Zs + Es + us] + 2 >> 2
                }
              }
            }
            yield {
              data: Gs,
              width: ss,
              height: ws
            }, ns = Gs, cs = ss, Es = ws
          }
        }(ws, Gs, us, ns)) Ks(os.data, bs++, os.width, os.height);
      return Es
    }
    const is = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function sw(ss) {
      if (ss.startsWith("data:")) {
        const ws = ss.search(/[;,]/);
        return `data:${ws>5?ss.slice(5,ws):""} URL of ${ss.length} characters`
      }
      return ss.length > 80 ? `${ss.slice(0,80)}...` : ss
    }
    async function ww(ss) {
      const ws = await fetch(ss);
      if (!ws.ok) throw new Error(`${sw(ss)}: ${ws.status} ${ws.statusText}`);
      return createImageBitmap(await ws.blob(), is)
    }
    async function Gw(ss) {
      const ws = await ww(ss),
        Gs = new OffscreenCanvas(ws.width, ws.height),
        us = Gs.getContext("2d", {
          willReadFrequently: !0
        });
      if (!us) throw new Error("No 2D context to decode an image");
      us.drawImage(ws, 0, 0);
      const {
        data: ns
      } = us.getImageData(0, 0, ws.width, ws.height);
      return ws.close(), {
        pixels: new Uint8Array(ns.buffer, ns.byteOffset, ns.byteLength),
        width: Gs.width,
        height: Gs.height
      }
    }

    function uw(ss, ws) {
      return (0, as.h)(ss, ws.urls, (async () => {
        const Gs = await Promise.all(ws.urls.map((async (ss, Gs) => {
            var us, ns, cs, Es, Ks;
            return null !== (Es = null !== (ns = null === (cs = ws.pixels) || void 0 === cs ? void 0 : cs[Gs]) && void 0 !== ns ? ns : null, Ks = ws.layerWidth, us = null !== Es && void 0 !== Es && Es.byteLength && Ks && Es.byteLength % (Ks * Ks * 4) === 0 ? {
              pixels: Es,
              layerWidth: Ks,
              layers: Es.byteLength / (Ks * Ks * 4)
            } : null) && void 0 !== us ? us : await async function(ss) {
              const {
                pixels: ws,
                width: Gs
              } = await Gw(ss);
              return {
                pixels: ws,
                layerWidth: Gs,
                layers: ws.byteLength / (Gs * Gs * 4)
              }
            }(ss)
          }))),
          us = Gs[0].layerWidth;
        return (0, as.d)(Gs, us, ss.limits.maxTextureArrayLayers).map(((Gs, ns) => {
          let {
            pixels: cs,
            layers: Es
          } = Gs;
          return {
            texture: ds(ss, cs, us, us, Es, `atlas-${ns}-${sw(ws.urls[0])}`),
            layerWidth: us,
            layers: Es
          }
        }))
      }))
    }
    const nw = new Map([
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
      Ew = new Map([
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

    function Jw(ss) {
      for (const ws of (0, fs.j)(ss))
        if (!Ew.has((0, fs.f)(ws))) return !1;
      return !0
    }

    function Kw(ss) {
      const ws = Ew.get(ss);
      if (!ws) return null;
      const [Gs, us, ns] = ws;
      return {
        srcFactor: nw.get(Gs),
        dstFactor: nw.get(us),
        operation: ns
      }
    }
    let jw = null;

    function bw(ss) {
      jw = ss
    }
    const ow = new WeakSet;

    function Zw(ss) {
      return ow.has(ss)
    }

    function Uw(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var cs;
      Zw(ss) || (null === (cs = jw) || void 0 === cs || cs(ws, Gs, us, ns))
    }
    class Pw {
      constructor(ss) {
        this.resources = ss, this.matrixKey = {
          capacity: 0
        }, this.attributesKey = {
          capacity: 0
        }, this.inputs = Object.create(null);
        for (let ws = 0; ws < 4; ws++) this.inputs[`world${ws}`] = new kw(this.matrixKey, 16 * ws, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(ss, ws) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, ss, !0), ws && this.resources.vertexBufferCreated(this.attributesKey, ws, !0)
      }
    }
    class xw extends Pw {
      constructor(ss, ws, Gs) {
        super(ss), this.mesh = ws, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const us = this.inputs;
        let ns = 0;
        for (const {
            size: Es
          }
          of Gs) ns += Es;
        for (const {
            name: Es,
            offset: Ks,
            size: bs,
            type: os
          }
          of Gs) us[Es] = new kw(this.attributesKey, 4 * Ks, 4 * ns, bs, !0, os);
        this.rowStride = ns, ss.SGs.set(ws, this);
        const cs = ws.isVerticesDataPresent;
        ws.isVerticesDataPresent = (ss, Gs) => ss in us || cs.call(ws, ss, Gs)
      }
      attach(ss, ws) {
        this.matrices = ss, this.attributes = ws, this.bind(ss, ws), this.mirror(ss, ss.length, ss.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      Qus(ss) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, ss ? 64 * ss : void 0)
      }
      Mus() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(ss, ws) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * ss, 16 * ws)
      }
      attributeRows(ss, ws) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, ss * this.rowStride, ws * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(ss, ws, Gs) {
        const us = this.mesh._thinInstanceDataStorage;
        us.matrixData = ss, us.matrixBufferSize = ws, us.worldMatrices = null, us.instancesCount = Gs
      }
    }
    class qw extends Pw {
      constructor(ss, ws, Gs) {
        var us, ns, cs, Es;
        super(ss), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (us = null === Gs || void 0 === Gs ? void 0 : Gs.interleavedKinds) && void 0 !== us ? us : null, this.offsets = null !== (ns = null === Gs || void 0 === Gs ? void 0 : Gs.interleavedOffsets) && void 0 !== ns ? ns : [], this.rowStride = null !== (cs = null === Gs || void 0 === Gs ? void 0 : Gs.interleavedRowStride) && void 0 !== cs ? cs : 0, null === (Es = this.layout) || void 0 === Es || Es.forEach(((ss, ws) => {
          this.inputs[ss] = new kw(this.attributesKey, 4 * this.offsets[ws], 4 * this.rowStride, Gs.strides[ss])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), ss.batchUploads.set(ws, this), ws.VY.addOnce((() => {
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
        const ws = this.packedBatch;
        return ws.renderSelf ? 0 === ss ? this.packedSource : ws.instances[ss - 1] : ws.instances[ss]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(ss, ws, Gs, us) {
        const ns = (ws.renderSelf ? 1 : 0) + ws.rows.length;
        if (this.frame = us, this.count = ns, this.packedSource = ss, this.packedBatch = ws, 0 === ns) return;
        if (ss.getWorldMatrix(), 16 * ns > this.matrices.length) {
          let ss = this.matrices.length / 16;
          for (; ss < ns;) ss *= 2;
          this.matrices = new Float32Array(16 * ss), this.attributes &&= new Float32Array(ss * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let cs = 0;
        ws.renderSelf && this.packRow(cs++, ss, ws.row, Gs);
        for (let Es = 0; Es < ws.rows.length; Es++) this.packRow(cs++, ws.instances[Es], ws.rows[Es], Gs);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * ns), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, ns * this.rowStride)
      }
      packRow(ss, ws, Gs, us) {
        const ns = this.matrices;
        if (Gs < 0) ns.set(ws.getWorldMatrix().m, 16 * ss);
        else
          for (let os = 0; os < 16; os++) ns[16 * ss + os] = us[16 * Gs + os];
        const cs = this.attributes;
        if (!cs) return;
        const Es = ws.U_,
          Ks = this.layout;
        for (let os = 0; os < Ks.length; os++) {
          var bs;
          const ws = null !== (bs = Es[Ks[os]]) && void 0 !== bs ? bs : 0,
            Gs = ss * this.rowStride + this.offsets[os];
          ws.toArray ? ws.toArray(cs, Gs) : ws.copyToArray ? ws.copyToArray(cs, Gs) : cs[Gs] = ws
        }
      }
    }
    class kw {
      constructor(ss, ws, Gs, us) {
        let ns = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = ss, this.byteOffset = ws, this.byteStride = Gs, this.size = us, this.instanced = ns, this.type = cs, this.normalized = Es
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
    const Qw = "CANVAS_ALPHA_ONE",
      Mw = `override ${Qw}: bool = false;`,
      lw = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function Cw(ss, ws, Gs) {
      var us;
      let ns = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lw;
      const Es = null !== (us = ws._colorFormat) && void 0 !== us ? us : "bgra8unorm",
        Ks = ns ? 15 : 0;
      return Gs ? {
        ...ss,
        targets: [{
          format: Es,
          blend: {
            color: Gs,
            alpha: cs
          },
          writeMask: Ks
        }]
      } : {
        ...ss,
        constants: {
          ...ss.constants,
          [Qw]: 1
        },
        targets: [{
          format: Es,
          writeMask: Ks
        }]
      }
    }

    function mw(ss, ws) {
      ss._renderables.push(ws)
    }

    function gw(ss) {
      return ss._device
    }

    function rw(ss) {
      var ws, Gs;
      return null !== (ws = null === (Gs = ss._frameGraph) || void 0 === Gs ? void 0 : Gs._tasks) && void 0 !== ws ? ws : []
    }

    function Dw(ss) {
      return ss._currentEncoder
    }

    function yw(ss) {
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
    const Fw = "greater-equal",
      zw = 2e5,
      Ow = 1e5,
      Iw = new WeakMap;

    function ew(ss, ws) {
      let Gs = Iw.get(ss);
      if (!Gs) {
        Gs = {
          module: ss.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, Iw.set(ss, Gs)
      }
      const us = `${ws._colorFormat}|${ws._depthStencilFormat}|${ws._sampleCount}`;
      let ns = Gs.pipelines.get(us);
      if (!ns) {
        var cs;
        const {
          module: Es
        } = Gs;
        ns = ss.createRenderPipeline({
          label: `placeholder ${us}`,
          layout: ss.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: Es,
            entryPoint: "v"
          },
          fragment: {
            module: Es,
            entryPoint: "f",
            targets: [{
              format: null !== (cs = ws._colorFormat) && void 0 !== cs ? cs : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: ws._depthStencilFormat ? {
            format: ws._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: ws._sampleCount
          }
        }), Gs.pipelines.set(us, ns)
      }
      return ns
    }

    function Bw(ss, ws, Gs) {
      const us = ws.eye,
        ns = ws.viewMatrix;
      ss[0] = us[0] + ns[2] * Gs, ss[1] = us[1] + ns[6] * Gs, ss[2] = us[2] + ns[10] * Gs
    }
    var Hw = Gs(41951),
      Tw = Gs(57485),
      hw = Gs(41210),
      Sw = Gs(40006),
      tw = Gs(42801);
    const Rw = Math.PI,
      Ww = Rw / 1.95,
      Vw = [5e-4 / 94, 125e-7, 5e-4 / 18],
      Lw = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((ss => {
        let [ws, Gs] = ss;
        return .434 * Rw * Math.pow(2 * Rw / ws, 2) * Gs
      }));

    function pw(ss, ws, Gs) {
      const {
        up: us,
        mieDirectionalG: ns
      } = ss, cs = 1 - aw(1 - Math.exp(ws[1] / 45e4), 0, 1), Es = ss.rayleigh - (1 - cs), Ks = Math.hypot(ws[0], ws[1], ws[2]), bs = Ks > 0 ? 1 / Ks : 0, os = Gs.sunDir;
      for (let xs = 0; xs < 3; xs++) os[xs] = ws[xs] * bs;
      const Zs = os[0] * us[0] + os[1] * us[1] + os[2] * us[2],
        Us = 1e3 * Math.max(0, 1 - Math.exp(-(Ww - Math.acos(aw(Zs, -1, 1))) / 1.5));
      Gs.sunE = Us;
      const Ps = .2 * ss.turbidity * 1e-17 * ss.mieCoefficient;
      for (let xs = 0; xs < 3; xs++) {
        const ss = Vw[xs] * Es,
          ws = Lw[xs] * Ps,
          us = Us / (ss + ws);
        Gs.inScatterR[xs] = ss * us, Gs.inScatterM[xs] = ws * us, Gs.extinctionBeta[xs] = 8400 * ss + 1250 * ws
      }
      return Gs.sunsetMix = aw(Math.pow(1 - Zs, 5), 0, 1), Gs.sunDiscE = 19e3 * Us, Gs.mieScale = (1 - ns * ns) / (4 * Rw), Gs.mieBase = 1 + ns * ns, Gs.mieSlope = 2 * ns, Gs
    }
    const vw = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const Yw = 1 / function(ss) {
      const {
        A: ws,
        B: Gs,
        C: us,
        D: ns,
        E: cs,
        F: Es
      } = vw;
      return (ss * (ws * ss + us * Gs) + ns * cs) / (ss * (ws * ss + Gs) + ns * Es) - cs / Es
    }(1e3);

    function aw(ss, ws, Gs) {
      return Math.min(Math.max(ss, ws), Gs)
    }
    const fw = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      Nw = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${fw};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      Xw = Nw.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function Aw(ss, ws) {
      return ws ? `${ws}${ss[0].toUpperCase()}${ss.slice(1)}` : ss
    }

    function dw(ss) {
      return Nw.replace(new RegExp(`\\b(${Xw.join("|")})\\b`, "g"), (ws => Aw(ws, ss)))
    }

    function iw(ss, ws, Gs) {
      return {
        position: ws,
        exposure: `${ss}.exposure`,
        turbidity: `${ss}.turbidity`,
        rayleigh: `${ss}.rayleigh`,
        zenithOffset: `${ss}.zenithOffset`,
        tint: Gs
      }
    }
    const sG = [128, 64],
      wG = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function GG(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !us;
      const cs = ss => Aw(ss, us),
        {
          position: Es,
          exposure: Ks,
          turbidity: bs,
          rayleigh: os,
          zenithOffset: Zs,
          tint: Us
        } = ws,
        Ps = `let radiance = ${cs("earthSkyRadiance")}(${cs("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${Zs}), ${ss}.sun, ${ss}.up, ${bs}, ${os}, ${ss}.mieStrength, ${ss}.mieFocus));`;
      if (!ns) return `\tlet toSky = ${Es} - ${ss}.viewFrom;\n\t${Ps}\n\t${Gs} = ${cs("earthSkyColour")}(radiance, ${Ks}) * ${Us};\n`;
      const [xs, qs] = sG, {
        texture: ks,
        sampler: Qs
      } = !0 === ns ? wG : ns;
      return `\tlet toSky = ${Es} - ${ss}.viewFrom;\n\tlet cosTheta = dot(toSky, ${ss}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${Zs};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${ss}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${ks}, ${Qs}, (uv * vec2f(${xs-1}.0, ${qs-1}.0) + 0.5) / vec2f(${xs}.0, ${qs}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${cs("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${Ps}\n\t\tlutColour = ${cs("earthSkyColour")}(radiance, ${Ks});\n\t}\n\t${Gs} = lutColour * ${Us};\n`
    }

    function uG(ss, ws) {
      return `fn ${ss}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${ws}.y;\n\tlet fogEnd = ${ws}.z;\n\tlet fogDensity = ${ws}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${ws}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${ws}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${ws}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var nG = Gs(8900);
    const cG = new Map([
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

    function EG(ss, ws) {
      const Gs = new Map;
      let us = 0;
      const ns = [],
        cs = [],
        Es = [];
      for (const os of ws) {
        var Ks, bs;
        const ws = null !== (Ks = os.type.trim().split(/\s+/).pop()) && void 0 !== Ks ? Ks : os.type,
          Zs = cG.get(ws);
        if (!Zs) throw new Error(`Lite: no uniform layout for ${os.name}: ${os.type}`);
        const Us = null !== (bs = os.arraySize) && void 0 !== bs ? bs : 0,
          Ps = Us ? 4 : Zs.align;
        us = Math.ceil(us / Ps) * Ps;
        const xs = Us ? 4 * Math.ceil(Zs.floats / 4) : Zs.floats;
        if (Gs.set(os.name, {
            offset: us,
            floats: Zs.floats,
            arraySize: Us,
            stride: xs
          }), Us && Zs.floats <= 2) {
          const ws = `${ss}_${Es.length}_strided`;
          cs.push(`struct ${ws} {\n\t@size(16) el: ${Zs.wgsl},\n}`), Es.push(os.name), ns.push(`\t@align(16) ${os.name}: array<${ws}, ${Us}>,`)
        } else Us ? ns.push(`\t@align(16) ${os.name}: array<${Zs.wgsl}, ${Us}>,`) : ns.push(`\t${os.name}: ${Zs.wgsl},`);
        us += Us ? xs * Us : Zs.floats
      }
      return {
        slots: Gs,
        floats: Math.max(4, 4 * Math.ceil(us / 4)),
        wgsl: `${cs.join("\n")}\nstruct ${ss} {\n${ns.join("\n")}\n}\n`,
        stridedArrays: Es
      }
    }
    const JG = [{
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
      KG = "BloxdSpSkyUniforms",
      jG = [{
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
      }, ...JG],
      bG = EG(KG, [...jG, {
        name: "sunDir",
        type: "vec3"
      }]),
      oG = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      ZG = 0,
      UG = 1,
      PG = 2,
      xG = "bloxdSpSky",
      qG = "bloxdSpScatter",
      kG = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function QG(ss, ws) {
      const Gs = `${Sw.l}.lit != 0u`,
        us = {
          ...ws,
          luminance: `${ss}.exposure`,
          turbidity: `${ss}.turbidity`,
          rayleigh: `${ss}.rayleigh`,
          yCameraOffset: `${ss}.zenithOffset.y`,
          fogColour: `${ss}.fogColour`,
          sunOpacity: `${ss}.sunOpacity`,
          moonOpacity: `${ss}.moonOpacity`,
          starOpacity: `${ss}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${ss}.skyLightColour, ${Gs})`,
          ambientLightColour: `select(vec3f(1.0), ${ss}.ambientLightColour, ${Gs})`
        };
      return `BloxdSkyIn(${kG.map((ss=>us[ss])).join(", ")})`
    }

    function MG(ss, ws, Gs) {
      const us = function(ss, ws) {
          return {
            position: `${ss}.position`,
            exposure: `${ss}.luminance`,
            turbidity: `${ss}.turbidity`,
            rayleigh: `${ss}.rayleigh`,
            zenithOffset: `vec3f(${ws}.zenithOffset.x, ${ss}.yCameraOffset, ${ws}.zenithOffset.z)`,
            tint: `${ss}.tint`
          }
        }("bloxdSpIn", ss),
        ns = iw(ss, us.position, us.tint),
        cs = Object.keys(us).filter((ss => us[ss] !== ns[ss])).map((ss => `all(vec3f(${us[ss]}) == vec3f(${ns[ss]}))`)),
        Es = GG(ss, ns, "let bloxdSpPlain", !0 === Gs ? "" : ws, Gs);
      return `fn ${nG.h}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${cs.join(" && ")}) {\n${Es.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${GG(ss,us,"let bloxdSpColour",ws)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const lG = "bloxdSpSkyPixel";

    function CG(ss, ws) {
      return ss ? `\n\t${lG} = ${ws};\n` : ""
    }
    const mG = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${xG}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${xG}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${xG}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${xG}.cubeLevel;\n`;

    function gG(ss, ws) {
      if (!ss) return "";
      const Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!ws) return `fn ${nG.h}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${nG.e}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${Gs}`;
      const us = Sw.g,
        ns = Sw.y,
        cs = xG;
      return `${bG.wgsl}@group(${us}) @binding(${ns.lookup}) var ${oG.texture}: texture_2d<f32>;\n@group(${us}) @binding(${ns.lookupSampler}) var ${oG.sampler}: sampler;\n@group(${us}) @binding(${ns.uniform}) var<uniform> ${cs}: ${KG};\n@group(${us}) @binding(${ns.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${us}) @binding(${ns.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${lG}: vec2f;\n${dw(qG)}${uG("bloxdSpSkyFog",`${cs}.fogInfos`)}\n${MG(xG,qG,oG)}${Gs}fn ${nG.e}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${cs}.kind == ${UG}.0) {\n${function(ss){return`\t\tlet bloxdSpFrom = ${xG}.viewFrom - ${xG}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${xG}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${xG}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${QG(xG,{position:`${xG}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:lG,tint:`${xG}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${ss}(bloxdSpIn).colour;\n`}(ss)}\t}\n\tif (${cs}.kind == ${PG}.0) {\n${mG}\t}\n\treturn ${cs}.clear;\n}\n`
    }
    const rG = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function DG(ss, ws) {
      const Gs = new Map(ws),
        us = [],
        ns = [],
        cs = () => 0 === ns.length || ns[ns.length - 1].active;
      let Es = null;
      const Ks = () => {
        const ss = [...Gs].filter((ss => {
            let [, ws] = ss;
            return !0 !== ws
          })),
          ws = ss.map((ss => {
            let [ws] = ss;
            return ws
          })).join("|");
        Es = ss.length ? new RegExp(`\\b(${ws})\\b`, "g") : null
      };
      Ks();
      for (const bs of ss.split("\n")) {
        const ss = rG.exec(bs);
        if (!ss) {
          cs() && us.push(Es ? yG(bs, Es, Gs) : bs);
          continue
        }
        const ws = ss[1],
          os = ss[2].trim();
        if ("ifdef" === ws || "ifndef" === ws || "if" === ws) {
          const ss = cs(),
            us = "if" === ws ? FG(os, Gs) : Gs.has(os) === ("ifdef" === ws);
          ns.push({
            active: ss && us,
            parentActive: ss,
            taken: us
          })
        } else if ("elif" === ws || "else" === ws) {
          const ss = ns[ns.length - 1];
          if (!ss) throw new Error(`#${ws} without #if`);
          const us = !ss.taken && ("else" === ws || FG(os, Gs));
          ss.active = ss.parentActive && us, ss.taken = ss.taken || us
        } else if ("endif" === ws) {
          if (!ns.pop()) throw new Error("#endif without #if")
        } else if (cs()) {
          const [ss, ...us] = os.split(/\s+/);
          "undef" === ws ? Gs.delete(ss) : Gs.set(ss, !us.length || us.join(" ")), Ks()
        }
      }
      if (ns.length) throw new Error("Unterminated #if");
      return us.join("\n")
    }

    function yG(ss, ws, Gs) {
      return ss.replace(ws, (ss => {
        const ws = Gs.get(ss);
        return "string" === typeof ws ? ws : ss
      }))
    }

    function FG(ss, ws) {
      var Gs;
      const us = null !== (Gs = ss.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== Gs ? Gs : [];
      let ns = 0;
      const cs = () => us[ns],
        Es = () => us[ns++],
        Ks = ss => {
          const Gs = /^\d/.test(ss) ? ss : ws.get(ss);
          return "string" === typeof Gs ? parseInt(Gs) : Number.NaN
        },
        bs = () => {
          const ss = Es();
          if ("!" === ss) return !bs();
          if ("(" === ss) {
            const ss = Zs();
            return Es(), ss
          }
          if ("defined" === ss) {
            const ss = "(" === cs();
            ss && Es();
            const Gs = Es();
            return ss && Es(), ws.has(Gs)
          }
          const Gs = cs();
          if ("==" === Gs || "!=" === Gs || ">" === Gs || "<" === Gs || ">=" === Gs || "<=" === Gs) {
            Es();
            const ws = Ks(ss),
              us = Ks(Es());
            if (Number.isNaN(ws) || Number.isNaN(us)) return !1;
            switch (Gs) {
              case "==":
                return ws === us;
              case "!=":
                return ws !== us;
              case ">":
                return ws > us;
              case "<":
                return ws < us;
              case ">=":
                return ws >= us;
              default:
                return ws <= us
            }
          }
          return ws.has(ss)
        },
        os = () => {
          let ss = bs();
          for (;
            "&&" === cs();) {
            Es();
            const ws = bs();
            ss = ss && ws
          }
          return ss
        },
        Zs = () => {
          let ss = os();
          for (;
            "||" === cs();) {
            Es();
            const ws = os();
            ss = ss || ws
          }
          return ss
        },
        Us = Zs();
      if (ns !== us.length) throw new Error(`Cannot evaluate #if ${ss}`);
      return Us
    }
    var zG = Gs(41302),
      OG = Gs(41407),
      IG = Gs(41409);
    const eG = 32,
      BG = [10, 3, 10],
      HG = [21, 7, 21],
      TG = HG[0] * HG[1] * HG[2],
      hG = 0,
      SG = 1,
      tG = 2,
      RG = 3,
      WG = 64,
      VG = 512,
      LG = 4 * TG,
      pG = 1536,
      vG = LG + TG * pG,
      YG = 1073741824,
      aG = vG + 1;

    function fG(ss, ws) {
      const Gs = ss % ws;
      return Gs < 0 ? Gs + ws : Gs
    }

    function NG(ss, ws, Gs) {
      return us = fG(ss, HG[0]), ns = fG(ws, HG[1]), cs = fG(Gs, HG[2]), us + HG[0] * (ns + HG[1] * cs);
      var us, ns, cs
    }

    function XG(ss, ws, Gs) {
      return ss + 8 * (ws + 8 * Gs)
    }

    function AG(ss, ws, Gs) {
      return ss + 4 * (ws + 4 * Gs)
    }
    const dG = 65535,
      iG = 0,
      su = 1,
      wu = 2,
      Gu = 3;

    function uu(ss) {
      return Math.ceil(ss * ss / 32)
    }
    const nu = 8192,
      cu = 1 << 18,
      Eu = 65536,
      Ju = 294912,
      Ku = 128,
      ju = 4096,
      bu = 16,
      ou = 16385,
      Zu = 81921,
      Uu = 147457,
      Pu = 4194304;
    const xu = [0, 0, 0],
      qu = [0, 0, 0];

    function ku(ss, ws, Gs, us) {
      ! function(ss, ws, Gs) {
        const [us, ns, cs] = [ss[0], ss[1], ss[2]];
        let Es, Ks, bs;
        Math.abs(ns) < .99 ? (Es = cs, Ks = 0, bs = -us) : (Es = -ns, Ks = us, bs = 0);
        const os = Math.hypot(Es, Ks, bs);
        ws[0] = Es / os, ws[1] = Ks / os, ws[2] = bs / os, Gs[0] = ns * ws[2] - cs * ws[1], Gs[1] = cs * ws[0] - us * ws[2], Gs[2] = us * ws[1] - ns * ws[0]
      }(us, xu, qu);
      const ns = 1 / 32;
      for (const [cs, Es] of [
          [0, xu],
          [4, qu]
        ]) {
        for (let Gs = 0; Gs < 3; Gs++) ss[ws + cs + Gs] = Es[Gs] * ns;
        ss[ws + cs + 3] = -(Es[0] * Gs[0] + Es[1] * Gs[1] + Es[2] * Gs[2]) * ns
      }
    }
    class Qu {
      constructor() {
        this.words = new Uint32Array(Uu), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      Io(ss, ws) {
        this.parts = 0, this.refs = 0, this.view = ss, this.viewAt = ws;
        const Gs = ss[ws + 1] * ss[ws + 6] - ss[ws + 2] * ss[ws + 5],
          us = ss[ws + 2] * ss[ws + 4] - ss[ws] * ss[ws + 6],
          ns = ss[ws] * ss[ws + 5] - ss[ws + 1] * ss[ws + 4],
          cs = Math.hypot(Gs, us, ns) || 1;
        this.light[0] = Gs / cs, this.light[1] = us / cs, this.light[2] = ns / cs
      }
      add(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= ju || ! function(ss, ws, Gs) {
            const us = ss[ws],
              ns = ss[ws + 1],
              cs = ss[ws + 2],
              Es = ss[ws + 3],
              Ks = ss[ws + 4],
              bs = ss[ws + 5],
              os = ss[ws + 6],
              Zs = ss[ws + 7],
              Us = ss[ws + 8],
              Ps = ss[ws + 9],
              xs = ss[ws + 10],
              qs = ss[ws + 11],
              ks = ss[ws + 12],
              Qs = ss[ws + 13],
              Ms = ss[ws + 14],
              ls = ss[ws + 15],
              Cs = us * bs - ns * Ks,
              ms = us * os - cs * Ks,
              gs = us * Zs - Es * Ks,
              rs = ns * os - cs * bs,
              Ds = ns * Zs - Es * bs,
              ys = cs * Zs - Es * os,
              Fs = Us * Qs - Ps * ks,
              zs = Us * Ms - xs * ks,
              Os = Us * ls - qs * ks,
              Is = Ps * Ms - xs * Qs,
              es = Ps * ls - qs * Qs,
              Bs = xs * ls - qs * Ms,
              Hs = Cs * Bs - ms * es + gs * Is + rs * Os - Ds * zs + ys * Fs;
            if (!(Math.abs(Hs) > 1e-12)) return !1;
            const Ts = 1 / Hs;
            return Gs[0] = (bs * Bs - os * es + Zs * Is) * Ts, Gs[1] = (cs * es - ns * Bs - Es * Is) * Ts, Gs[2] = (Qs * ys - Ms * Ds + ls * rs) * Ts, Gs[3] = (xs * Ds - Ps * ys - qs * rs) * Ts, Gs[4] = (os * Os - Ks * Bs - Zs * zs) * Ts, Gs[5] = (us * Bs - cs * Os + Es * zs) * Ts, Gs[6] = (Ms * gs - ks * ys - ls * ms) * Ts, Gs[7] = (Us * ys - xs * gs + qs * ms) * Ts, Gs[8] = (Ks * es - bs * Os + Zs * Fs) * Ts, Gs[9] = (ns * Os - us * es - Es * Fs) * Ts, Gs[10] = (ks * Ds - Qs * gs + ls * Cs) * Ts, Gs[11] = (Ps * gs - Us * Ds - qs * Cs) * Ts, Gs[12] = (bs * zs - Ks * Is - os * Fs) * Ts, Gs[13] = (us * Is - ns * zs + cs * Fs) * Ts, Gs[14] = (Qs * ms - ks * rs - Ms * Cs) * Ts, Gs[15] = (Us * rs - Ps * ms + xs * Cs) * Ts, !0
          }(ws, Gs, this.inverse)) return;
        const {
          view: us,
          viewAt: ns
        } = this, cs = Gs;
        let Es = 1 / 0,
          Ks = 1 / 0,
          bs = -1 / 0,
          os = -1 / 0,
          Zs = -1 / 0;
        const [Us, Ps, xs] = this.light;
        for (let gs = 0; gs < 8; gs++) {
          const Gs = 1 & gs ? ss.hi[0] : ss.lo[0],
            qs = 2 & gs ? ss.hi[1] : ss.lo[1],
            ks = 4 & gs ? ss.hi[2] : ss.lo[2],
            Qs = Gs * ws[cs] + qs * ws[cs + 4] + ks * ws[cs + 8] + ws[cs + 12],
            Ms = Gs * ws[cs + 1] + qs * ws[cs + 5] + ks * ws[cs + 9] + ws[cs + 13],
            ls = Gs * ws[cs + 2] + qs * ws[cs + 6] + ks * ws[cs + 10] + ws[cs + 14],
            Cs = us[ns] * Qs + us[ns + 1] * Ms + us[ns + 2] * ls + us[ns + 3],
            ms = us[ns + 4] * Qs + us[ns + 5] * Ms + us[ns + 6] * ls + us[ns + 7];
          Es = Math.min(Es, Cs), Ks = Math.min(Ks, ms), bs = Math.max(bs, Cs), os = Math.max(os, ms), Zs = Math.max(Zs, Us * Qs + Ps * Ms + xs * ls)
        }
        if (bs < -1 || os < -1 || Es >= 1 || Ks >= 1) return;
        const qs = this.parts++,
          ks = this.rects;
        ks[4 * qs] = Mu(Es), ks[4 * qs + 1] = Mu(Ks), ks[4 * qs + 2] = Mu(bs), ks[4 * qs + 3] = Mu(os);
        const Qs = this.inverse,
          {
            cell: Ms,
            dims: ls,
            lo: Cs
          } = ss,
          ms = Zu + qs * bu;
        for (let gs = 0; gs < 3; gs++) this.floats[ms + 4 * gs] = Qs[gs] / Ms, this.floats[ms + 4 * gs + 1] = Qs[4 + gs] / Ms, this.floats[ms + 4 * gs + 2] = Qs[8 + gs] / Ms, this.floats[ms + 4 * gs + 3] = (Qs[12 + gs] - Cs[gs]) / Ms;
        this.words[ms + 12] = ss.at, this.floats[ms + 13] = Zs + .001 * (1 + Math.abs(Zs)), this.words[ms + 14] = ls[0] | ls[1] << 8 | ls[2] << 16
      }
      finish() {
        const ss = Ku,
          {
            counts: ws,
            rects: Gs,
            words: us
          } = this;
        ws.fill(0);
        let ns = 0,
          cs = 0;
        for (; cs < this.parts; cs++) {
          const us = 4 * cs,
            Es = (Gs[us + 2] - Gs[us] + 1) * (Gs[us + 3] - Gs[us + 1] + 1);
          if (ns + Es > 65536) break;
          ns += Es;
          for (let ns = Gs[us + 1]; ns <= Gs[us + 3]; ns++)
            for (let cs = Gs[us]; cs <= Gs[us + 2]; cs++) ws[ns * ss + cs]++
        }
        let Es = 0;
        for (let bs = 0; bs < 16384; bs++) us[bs] = Es, Es += ws[bs], ws[bs] = us[bs];
        us[16384] = Es;
        for (let bs = 0; bs < cs; bs++) {
          const ns = 4 * bs;
          for (let cs = Gs[ns + 1]; cs <= Gs[ns + 3]; cs++)
            for (let Es = Gs[ns]; Es <= Gs[ns + 2]; Es++) us[ou + ws[cs * ss + Es]++] = bs
        }
        const Ks = this.floats;
        for (let bs = 0; bs < 16384; bs++) {
          const ss = ou + us[bs],
            ws = ss + Math.min(us[bs + 1] - us[bs], 64);
          for (let Gs = ss + 1; Gs < ws; Gs++) {
            const ws = us[Gs],
              ns = Ks[81934 + ws * bu];
            let cs = Gs - 1;
            for (; cs >= ss && Ks[81934 + us[cs] * bu] < ns; cs--) us[cs + 1] = us[cs];
            us[cs + 1] = ws
          }
        }
        this.refs = ns
      }
    }

    function Mu(ss) {
      return Math.min(127, Math.max(0, Math.floor((.5 * ss + .5) * Ku)))
    }

    function lu(ss, ws, Gs, us, ns) {
      for (let cs = 0; cs < 4; cs++)
        for (let Es = 0; Es < 4; Es++) ns[4 * cs + Es] = ss[ws + 4 * cs] * Gs[us + Es] + ss[ws + 4 * cs + 1] * Gs[us + 4 + Es] + ss[ws + 4 * cs + 2] * Gs[us + 8 + Es] + ss[ws + 4 * cs + 3] * Gs[us + 12 + Es]
    }

    function Cu(ss, ws, Gs, us, ns) {
      const cs = ss[0] - ws,
        Es = ss[1] - Gs,
        Ks = ss[2] - us,
        bs = ss[3] - ws,
        os = ss[4] - Gs,
        Zs = ss[5] - us,
        Us = ss[6] - ws,
        Ps = ss[7] - Gs,
        xs = ss[8] - us;
      if (Math.min(cs, bs, Us) > ns || Math.max(cs, bs, Us) < -ns) return !1;
      if (Math.min(Es, os, Ps) > ns || Math.max(Es, os, Ps) < -ns) return !1;
      if (Math.min(Ks, Zs, xs) > ns || Math.max(Ks, Zs, xs) < -ns) return !1;
      const qs = bs - cs,
        ks = os - Es,
        Qs = Zs - Ks,
        Ms = Us - bs,
        ls = Ps - os,
        Cs = xs - Zs,
        ms = ks * Cs - Qs * ls,
        gs = Qs * Ms - qs * Cs,
        rs = qs * ls - ks * Ms;
      if (Math.abs(ms * cs + gs * Es + rs * Ks) > ns * (Math.abs(ms) + Math.abs(gs) + Math.abs(rs))) return !1;
      const Ds = [qs, ks, Qs, Ms, ls, Cs, cs - Us, Es - Ps, Ks - xs];
      for (let ys = 0; ys < 3; ys++) {
        const ss = Ds[3 * ys],
          ws = Ds[3 * ys + 1],
          Gs = Ds[3 * ys + 2];
        for (let us = 0; us < 3; us++) {
          const qs = 0 === us ? 0 : 1 === us ? Gs : -ws,
            ks = 0 === us ? -Gs : 1 === us ? 0 : ss,
            Qs = 0 === us ? ws : 1 === us ? -ss : 0,
            Ms = qs * cs + ks * Es + Qs * Ks,
            ls = qs * bs + ks * os + Qs * Zs,
            Cs = qs * Us + ks * Ps + Qs * xs,
            ms = ns * (Math.abs(qs) + Math.abs(ks) + Math.abs(Qs));
          if (Math.min(Ms, ls, Cs) > ms || Math.max(Ms, ls, Cs) < -ms) return !1
        }
      }
      return !0
    }
    const mu = new Float32Array(1);
    new Uint32Array(mu.buffer);
    var gu = Gs(42813);

    function ru(ss) {
      const [ws, Gs, us] = gu.j;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${ss.group}) @binding(${ss.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${ws-1}, ${Gs-1}, ${us-1});\n}\n`
    }

    function Du(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [ns, cs, Es] = HG, [Ks, bs, os] = BG, Zs = Math.log2(eG), Us = us ? "var<private> bloxdSpCrossed: bool;\n" : "", Ps = us ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${ss.group}) @binding(${ss.UU}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${ss.group}) @binding(${ss.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${Gs?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${Us}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${su}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${wu}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${Gs?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${Gu}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${ns}, ${cs}, ${Es});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${ns} * (s.y + ${cs} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${Ks}, ${bs}, ${os}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${Zs}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${RG}u) {\n\t\treturn named && state == ${tG}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${LG}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${vG}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${ws?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${ws?`\t\tif (exits && step > 0 && step % ${zu} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${Zs}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${hG}u || kind == ${SG}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${tG}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${LG}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${Ps}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const yu = {
      group: 0,
      uniform: 0,
      UU: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function Fu() {
      const ss = yu;
      return `${ru(ss)}${Du(ss,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${gu.b}>,\n}\n@group(${ss.group}) @binding(${ss.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${ss.group}) @binding(${ss.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${gu.f})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${gu.b}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${gu.d}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const zu = 2;
    const Ou = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function Iu(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const us = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${ws.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        ns = "trace" === Gs || "lit" === Gs,
        cs = "maskEdge" === Gs ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        Es = ns ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${ws.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${ws.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===Gs?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${cs};\n`,
        Ks = ss.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${ns?function(){const[ss,ws,Gs]=gu.j;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${ss}.0, ${ws}.0, ${Gs}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${Es}}\n` : "",
        bs = ss.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${ws.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${ws.renderOffset});\n}\n${function(ss){const[ws,Gs,us]=gu.j;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${ws}.0, ${Gs}.0, ${us}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${ss.eyePosition} - vec3f(bloxdSpLo - ${ss.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${ss.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(ws)}` : "";
      return `${us}${Ks}${bs}`
    }
    const eu = "bloxdSpOwnTexture";

    function Bu(ss) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${ss.texture}) - 1u)))`
    }
    const Hu = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((ss => {
        const ws = (ss, ws) => 0 === ss ? `-bloxdSpStep.${ws}` : 1 === ss ? "0.0" : `bloxdSpStep.${ws}`;
        return `vec2f(${ws(ss%3,"x")}, ${ws(Math.floor(ss/3),"y")})`
      })),
      Tu = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const hu = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${Hw.i.map((ss=>{let[ws,Gs]=ss;return`\tbloxdSpOut.${ws} = (bloxdSpWord & ${Gs}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function Su(ss) {
      return `bloxdSpFlags(${ss})`
    }
    const tu = `${Sw.l}.eyePosition`;

    function Ru(ss, ws, Gs, us, ns) {
      const cs = ss.indexOf(ws);
      if (cs < 0 || ss.indexOf(ws, cs + 1) >= 0) throw new Error(`Lite's ${ns} program changed at the shader pack ${us} hook: ${cs<0?"no":"more than one"} anchor (lite/${ns}ShaderPack.ts)`);
      return ss.slice(0, cs) + Gs + ss.slice(cs + ws.length)
    }

    function Wu(ss) {
      return ss.sunShadow || ss.airShadow
    }

    function Vu(ss, ws) {
      return ws && Wu(ss)
    }
    const Lu = {
      group: Sw.g,
      ...Sw.A
    };

    function pu(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!Wu(ss)) return "";
      if (ws) {
        const ws = Lu,
          ns = "trace" === Gs || "lit" === Gs;
        let cs = "";
        ss.sunShadow && (cs = ns ? `${Du(ws,!0,"lit"===Gs)}${us=ws,`@group(${us.group}) @binding(${us.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${us.group}) @binding(${us.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(ss, ws, Gs) {
          const us = `@group(${ss}) @binding(${ws}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return Gs ? `${us}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${Ou}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((ss=>`\t{\n\t\tlet o = vec2i(${ss});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : us
        }(ws.group, Sw.D, "maskEdge" === Gs));
        const Es = {
          shadowDirection: `${Sw.l}.shadowDirection`,
          renderOffset: `${Sw.l}.renderOffset`,
          eyePosition: `${Sw.l}.eyePosition`
        };
        return `${ru(ws)}${cs}${function(ss){const[ws,Gs,us]=gu.j;return`@group(${ss.group}) @binding(${ss.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${ss.group}) @binding(${ss.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${ws}.0, ${Gs}.0, ${us}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(ws)}${Iu(ss,Es,Gs)}`
      }
      var us;
      return `${ss.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${ss.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function vu(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!ws) return "";
      const cs = (Es = "fragmentInputs.vPositionW", Ks = ss.sunShadow ? {
        normal: Gs,
        flags: us
      } : null, `\n\tbloxdSpShadowPosition = ${Es};\n${Ks?`\tbloxdSpShadowNormal = normalize(${Ks.normal});\n\tbloxdSpShadowEmissive = (${Ks.flags} & ${Hw.e.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${Ks.flags} & ${Hw.m}u) != 0u;\n`:""}`);
      var Es, Ks;
      return ss.sunShadow && ("mask" === ns || "maskEdge" === ns) ? `${cs}${bs="fragmentInputs.position",os="maskEdge"===ns,`\n\tbloxdSpShadowPixel = vec2i(${bs}.xy);\n${os?`\tbloxdSpShadowZ = ${bs}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${bs}.z), dpdy(${bs}.z));\n`:""}`}` : cs;
      var bs, os
    }
    const Yu = "bloxdSpTextureRotation",
      au = "bloxdSpTextureLayers",
      fu = "bloxdSpOwnLayer",
      Nu = `@group(${Sw.g}) @binding(${Sw.H}) var<storage, read> ${au}: array<u32>;\n`;

    function Xu(ss) {
      const ws = "vertexOutputs.vPackTexture";
      return `\t${ws} = ${au}[min(u32(${ss}), arrayLength(&${au}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${ws} |= select(0u, 0x80000000u, (${ws} & 0xffffu) == u32(${ss}) + 1u);\n`:""}`
    }

    function Au(ss) {
      return void 0 !== ss.uv
    }

    function du(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const Gs = function(ss) {
        if (!ss) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (Au(ss)) return function(ss) {
          const {
            texture: ws,
            cells: Gs,
            layers: us
          } = ss, ns = `textureDimensions(${ws}, bloxdSpLevel)`, cs = Gs ? `max(vec2u(vec2f(${ns}) / ${Gs}), vec2u(1u))` : ns, Es = Gs ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${cs};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${Gs}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${Gs}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${ws}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${ns} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${cs};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${ws}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let Ks;
          if (Gs)
            if (1 === us.length) Ks = `\treturn bloxdSpOwnTexel(${us[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const ss = us.length - 1;
              Ks = `\tvar bloxdSpColour = bloxdSpOwnTexel(${us[ss]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let ws = ss - 1; ws >= 0; ws--) Ks += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${us[ws]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              Ks += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else Ks = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${ss.id?`var<private> ${eu}: u32;\n`:""}${Es}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${Bu(ss)};\n\treturn ${cs};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${ss.id?eu:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${Bu(ss)};\n${Ks}}\n`
        }(ss);
        const ws = ss,
          Gs = ss => {
            const Gs = ss > 0 ? `bloxdSpLayer - ${ws.layers*ss}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${ss}, ${ws.sampler}, bloxdSpTurned, ${Gs}, round(bloxdSpMipLevel));`
          };
        let us = "";
        for (let cs = 0; cs < ws.count - 1; cs++) us += `\tif (bloxdSpLayer < ${ws.layers*(cs+1)}u) {\n\t\t${Gs(cs)}\n\t}\n`;
        const ns = ws.ownLayer ? `var<private> ${eu}: u32;\nvar<private> ${fu}: f32;\n` : "";
        return `var<private> ${Yu}: u32;\n${ns}${Nu}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${Yu} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${Yu} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${Yu} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${iu(ws)}${us}\t${Gs(ws.count-1)}\n}\n`
      }(ss);
      return ws.includes("bloxdTexelNeighbourhood") ? `${Gs}${ss&&!Au(ss)?function(ss,ws,Gs){const us=Hu.map(((ss,ws)=>`\tlet bloxdSpTurned${ws} = bloxdSpTurn(bloxdSpUv + ${ss});\n`)),ns=(ws,Gs)=>{const us=ws>0?`bloxdSpLayer - ${ss.layers*ws}u`:"bloxdSpLayer",ns=Hu.map(((ns,cs)=>`${Gs}\ttextureSampleLevel(textureAtlas${ws}, ${ss.sampler}, bloxdSpTurned${cs}, ${us}, bloxdSpLevel),\n`));return`${Gs}return array<vec4f, 9>(\n${ns.join("")}${Gs});\n`};let cs="";for(let Es=0;Es<ss.count-1;Es++)cs+=`\
      tif(bloxdSpLayer < $ {
          ss.layers * (Es + 1)
        }
        u) {
        \
        n$ {
          ns(Es, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          Gs
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        Tu
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        us.join("")
      }
      $ {
        ws
      }
      $ {
        cs
      }
      $ {
        ns(ss.count - 1, "\t")
      }
    }\
    n`}(ss,iu(ss),Yu):function(){const ss=Hu.map((ss=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      ss
    }, bloxdSpMipLevel), \n`));return`
    $ {
      Tu
    }\
    treturn array < vec4f, 9 > (\n$ {
        ss.join("")
      }\
      t);\
    n
  }\
  n`}()}`: Gs
}

function iu(ss) {
  if (!ss.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const ws = ss.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return ss.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${fu}));\n\tif (bloxdSpTextureId != ${eu}) {${ws.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${ws}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function sn(ss, ws, Gs) {
  return !!ss.surface && "bloxdDefaultSurface" !== ss.surface && function(ss, ws) {
    return "liquid" === ws || !ss
  }(ws, Gs)
}

function wn(ss, ws) {
  return ss.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${ws.vertexLocalPosition}, ${Su(ws.vertexFlags)});\n\t\tlet bloxdSpVertex = ${ss.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function Gn(ss, ws, Gs, us, ns) {
  if (!ss.surface) return "";
  const cs = (ss, ws) => `\n\tlet bloxdSpTexelUV = ${ss};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${ws}) - 1u));`;
  let Es = "",
    Ks = "0u, 0u, vec2f(0.0), 0.0";
  const bs = us && Au(us) ? us : null,
    os = us && !Au(us) ? us : null;
  if (bs) {
    Es = `${bs.id?`\n\tlet bloxdSpTexture = ${bs.id};\n\t${eu} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${bs.uv};${cs(function(ss,ws){var Gs;return`${null!==(Gs=ss.levelUv)&&void 0!==Gs?Gs:ss.cells?`${ws} / ${ss.cells}`:ws} * vec2f(textureDimensions(${ss.texture}))`}(bs,"bloxdSpUv"),bs.texture)}`, Ks = (bs.id ? `${eu}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (os) {
    Es = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${os.ownLayer?`\n\t${Yu} = (bloxdSpTexture >> 16u) & 3u;\n\t${eu} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${fu} = ${os.ownLayer};`:`\n\t${Yu} = bloxdSpTexture >> 16u;`}${cs(`fragmentInputs.vMainUV1 * ${(0,zG.sb)(os.width)}`,"textureAtlas0")}`, Ks = `bloxdSpTexture & 0xffffu, ${Yu}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const Zs = ns.overlayColour,
    Us = Zs ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    Ps = "bloxdDefaultSurface" !== ss.surface || Zs ? `\n\tbaseColor = vec4f(${Us}, baseColor.a);` : "",
    xs = sn(ss, ws, Gs) ? `\n\t${ns.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${Es}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${ns.alpha}, ${ns.enchantTier}, ${ns.enchantColour}, ${ns.enchantSpeed}, ${null!==Zs&&void 0!==Zs?Zs:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${ns.normal}, ${ns.localPosition}, ${Su(ns.flags)}, ${Ks});\n\tlet bloxdSpSurface = ${ss.surface}(bloxdSpSurfaceIn);${Ps}${xs}\n`
}
const un = "bloxdSpLightIn";

function nn(ss, ws, Gs, us) {
  if (!ss.light) return "";
  const {
    lambert: ns,
    diffuse: cs,
    emissive: Es,
    ambient: Ks,
    fogColour: bs,
    fogAlpha: os,
    normal: Zs,
    glow: Us
  } = us, Ps = [`${zG.k}.rgb`, `${zG.k}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", zG.h], xs = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function qs(ss, ws) {
    return null === Us ? ss : `mix(${ss}, ${ws}, ${Us})`
  }
  const ks = (ws ? Ps.map(((ss, ws) => qs(ss, xs[ws]))) : xs).join(", "),
    Qs = Gs ? qs(ns, "0.0") : "0.0";
  return `\tvar ${un} = BloxdLightIn(vec3f(0.0), ${Qs}, ${cs}, ${qs(Es,"vec3f(1.0)")}, ${Ks}, ${ks}, ${bs}, ${os}, fragmentInputs.vPositionW, ${Zs}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${un}.litColour = bloxdLitColour(bloxdSpSurface, ${un});\n`
}

function cn(ss) {
  return ss.light ? `\n\t{\n\t\tlet bloxdSpLight = ${ss.light}(bloxdSpSurface, ${un});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const En = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  Jn = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  Kn = "\treturn color;\n}",
  jn = {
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
const bn = Object.freeze({});

function Zn(ss) {
  var ws;
  return !(null === (ws = (0, tw.e)(ss)) || void 0 === ws || !ws.sceneDepth)
}

function Un(ss) {
  const ws = (0, tw.e)(ss);
  return !!ws && sn(ws.hooks, ws.strict, ws.program)
}

function Pn(ss) {
  return ss.animated && xn(ss).texel
}

function xn(ss) {
  return (0, tw.c)(ss.packVariant, ss.liquid ? "liquid" : "terrain")
}

function qn(ss, ws, Gs, us) {
  return Ru(ss, ws, Gs, us, "terrain")
}

function kn(ss, ws, Gs) {
  let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const cs = xn(ss),
    {
      hooks: Es
    } = cs,
    Ks = Vu(cs, us),
    bs = "edge" === ns ? "maskEdge" : "plain" === ns ? "mask" : "trace",
    os = wn(Es, jn);
  os && (ws = qn(ws, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${os}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const Zs = "atlas" === ss.texture ? {
      count: ss.atlasCount,
      layers: ss.atlasLayers,
      width: ss.xGs,
      sampler: "atlasSampler",
      frame: ss.animated ? Gs : null,
      ownLayer: Pn(ss) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    Us = `${CG(cs.sky,"fragmentInputs.position.xy")}${cs.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${vu(cs,Ks,jn.normal,jn.flags,bs)}${Gn(Es,cs.strict,cs.program,Zs,jn)}`;
  Us && (ws = qn(ws, En, `${En.slice(0,-1)}${Us}`, "surface"));
  const Ps = cn(Es);
  Ps && (ws = qn(ws, Jn, `${nn(Es,ss.lighting,ss.dirLightCount>0,jn)}${Jn}`, "light input"), ws = qn(ws, Kn, `${Ps.slice(1)}${Kn}`, "light"));
  const xs = `${cs.sceneDepth?`@group(${Sw.g}) @binding(${Sw.w}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${tu};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${pu(cs,Ks,bs)}${gG(cs.sky,!0,cs.stars)}${du(Zs,cs.code)}`;
  return `${(0,Sw.M)()}${xs}${hu}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${cs.code}${ws}`
}
const Qn = rs.d.WGSL;

function Mn(ss) {
  return void 0 !== ss.packVariant
}
const Cn = {
    Nbs: 0,
    Xbs: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  mn = Cn.aoLevels + 4,
  gn = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  rn = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  Dn = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  yn = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  Fn = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  zn = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  On = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  In = 0,
  en = 3,
  Bn = 4,
  Hn = 5,
  Tn = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${OG.b}, ${OG.b}, corner == 0u || corner == 3u);\n\tlet dv = select(-${OG.b}, ${OG.b}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  hn = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((ss=>IG.d>>ss&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const Sn = {
  vo: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: ss => `animDataPerTex[${ss}]`
};

function tn(ss, ws) {
  let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sn;
  return `\n\tlet atlasIdxIn = ${ss};\n\tlet animTick = ${Gs.vo};\n\tlet animTickStride = ${Gs.stride};\n\tlet numAnimTextures = ${Gs.count};\n\t${(0,Ds.f)(rs.d.WGSL,Gs.perTexture)}\n\t${ws}animLayer;\n`
}

function Rn(ss) {
  const ws = (ws, Gs) => {
    const us = ws > 0 ? `fragmentInputs.texAtlasIndex - ${ss.atlasLayers.toFixed(1)} * ${ws.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${Gs?"textureSampleLevel":"textureSample"}(textureAtlas${ws}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${us}))${Gs?", atlasLod":""})`
  };
  if (1 === ss.atlasCount) return `baseColor = ${ws(0,!1)};`;
  let Gs = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,zG.sb)(ss.xGs)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let us = 0; us < ss.atlasCount; us++) {
    const ns = ss.atlasLayers * (us + 1) - .5;
    Gs += `${us>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,zG.sb)(ns)}) {\n\t\tbaseColor = ${ws(us,!0)};\n\t}`
  }
  return Gs
}

function Wn(ss) {
  return `terrain-${ss.texture}${"atlas"===ss.texture?ss.atlasCount:""}${ss.animated?"-anim":""}${ss.alphaTest?"-test":""}${ss.lighting?"-lit":""}-dir${ss.dirLightCount}${ss.packed?"-packed":""}${Mn(ss)?`-sp${ss.packVariant}`:""}${ss.liquid?"-liquid":""}${ss.resting?"-rest":""}`
}

function Vn(ss) {
  let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const us = function(ss) {
    let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const Gs = "none" !== ss.texture,
      us = "atlas" === ss.texture,
      ns = ss.dirLightCount > 0,
      cs = Mn(ss);
    if (ss.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${ss.dirLightCount}`);
    let Es = 1,
      Ks = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (us) {
      ss.animated && (Ks += `@group(2) @binding(${Es++}) var<storage, read> animDataPerTex: array<f32>;\n`), Ks += `@group(2) @binding(${Es++}) var atlasSampler: sampler;\n`;
      for (let ws = 0; ws < ss.atlasCount; ws++) Ks += `@group(2) @binding(${Es++}) var textureAtlas${ws}: texture_2d_array<f32>;\n`
    } else "single" === ss.texture && (Ks += `@group(2) @binding(${Es++}) var diffuseSamplerSampler: sampler;\n`, Ks += `@group(2) @binding(${Es++}) var diffuseSampler: texture_2d<f32>;\n`);
    const bs = function(ss) {
        const ws = On,
          Gs = "none" !== ss.texture,
          us = "atlas" === ss.texture,
          ns = Mn(ss),
          cs = ss.dirLightCount > 0;
        return ss.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${Gs?"uv: vec2f,":""}\n\t${us?"texAtlasIndices: f32,":""}\n\t${ss.lighting?"aPackedLightLevels: f32,":""}\n\t${ns?"blockFlagWords: vec2u,":""}\n}\n${Tn}\n${hn}\n${"single"===ss.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${Gs?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===ss.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${us?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${ss.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${ns?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${cs?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${ws.position}) position: vec3f,\n\t@location(${ws.normal}) normal: vec4f,\n\t@location(${ws.color}) color: vec4f,\n\t${Gs?`@location(${ws.uv}) uv: vec2f,`:""}\n\t${ss.lighting?`@location(${ws.packedLight}) aPackedLightLevels: f32,`:""}\n\t${ns?`@location(${ws.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: cs ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(ss),
      os = `\n${yn}\n${rn}\n${Dn}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${Ks}\n${Mw}\n${bs.declarations}\nstruct Varyings {\n\t${"none"===ws?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t// Flat, as is vTerrainLambert: every face here is the voxel mesher's, axis-aligned with one unit normal at each corner\n\t@location(1) @interpolate(flat) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${ss.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${ns?"@location(5) @interpolate(flat) vTerrainLambert: f32,":""}\n\t${Gs?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${us?"@location(7) texAtlasIndex: f32,":""}\n\t${ss.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${cs?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${cs&&us?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${ss.resting?"":(0,zG.s)(Qn)}\n${zn}\n\n@vertex\nfn mainVertex(${bs.parameter}) -> Varyings {\n\t${bs.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${cs?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${Hw.e.placed}u;`:""}\n\t${cs&&us?function(ss){return Xu("vertexInputs.texAtlasIndices",Pn(ss)).trim()}(ss):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${ss.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${Gs?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${us?function(ss){return ss?tn("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(ss.animated):""}\n\t${"single"===ss.texture&&ss.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,zG.db)(Qn)}\n\t${(0,zG.L)(Qn,ss.dirLightCount)}\n\t${ns?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${ss.resting?"":Fn}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${us?Rn(ss):""}\n\t${"single"===ss.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${Gs?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${ss.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${ns?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${Qw}));\n\t${Mn(ss)?(0,zG.ob)(rs.d.WGSL):(0,zG.X)(Qn)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      Zs = new Set;
    ss.lighting && Zs.add("BLOXD_LIGHTING");
    ns && Zs.add("BLOXD_TERRAIN_DIRECTIONAL");
    return DG(os, new Map([...Zs].map((ss => [ss, !0]))))
  }(ss, Gs);
  if (!Mn(ss)) return us;
  const ns = kn(ss, us, tn, ws, Gs);
  return "none" === Gs ? ns : `${ns}${function(ss){const ws="none"!==ss.texture&&ss.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${ss.resting?"":Fn}\n\t${ss.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${ws&&"atlas"===ss.texture?Rn(ss):""}\n\t${ws&&"single"===ss.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${ws?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${Hw.e.emissive}u) != 0u;\n\treturn vec4f(fragmentInputs.vNormalW * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(ss)}`
}
const Ln = [{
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
  pn = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  vn = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function Yn(ss, ws) {
  return `#if defined(${ss}) && ${ss}DIRECTUV == 0\nvarying v${ws}UV: vec2f;\n#endif`
}

function an(ss, ws, Gs) {
  return `#if defined(${ss}) && ${ss}DIRECTUV == 0\nif (uniforms.v${ws}Infos.x==0.)\n{vertexOutputs.v${ws}UV= (uniforms.${Gs}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${ws}UV= (uniforms.${Gs}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function fn(ss, ws, Gs) {
  return `#ifdef ${ss}\n#if ${ss}DIRECTUV == 1\n#define v${ws}UV vMainUV1\n#elif ${ss}DIRECTUV == 2\n#define v${ws}UV vMainUV2\n#else\nvarying v${ws}UV: vec2f;\n#endif\nvar ${Gs}SamplerSampler: sampler;\nvar ${Gs}Sampler: texture_2d<f32>;\n#endif`
}
const Nn = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  Xn = 256,
  An = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  dn = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  sc = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  wc = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  Gc = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  uc = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  nc = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  cc = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${dn}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${Yn("OPACITY","Opacity")}\n${Yn("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${nc}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${sc}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${an("OPACITY","Opacity","opacity")}\n${an("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${wc}\n#define CUSTOM_VERTEX_MAIN_END\n${Gc}\n}\n`;
const Ec = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${fn("OPACITY","Opacity","opacity")}\n${fn("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${nc}\n${uc}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((ss,ws)=>function(ss){const ws=`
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
  ws
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  ss
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  ws
}.vLightData, diffuse$ {
  ss
}.rgb, $ {
  ws
}.vLightSpecular.rgb, diffuse$ {
  ss
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(ws))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, Jc = /^([gimus]+)!/, Kc = new Set;

function jc(ss) {
  Kc.has(ss) || (Kc.add(ss), console.warn(`Lite: no place for plugin code at ${ss} in the standard shader: it is left out`))
}

function bc(ss, ws) {
  let Gs = ss;
  const us = new Map;
  for (const [cs, Es] of ws) {
    var ns;
    us.set(cs, `${null!==(ns=us.get(cs))&&void 0!==ns?ns:""}${Es}\n`)
  }
  for (const [cs, Es] of us) {
    if (!cs.startsWith("!")) {
      const ss = `#define ${cs}`;
      if (!Gs.includes(ss)) {
        jc(cs);
        continue
      }
      Gs = Gs.replace(ss, (() => `\n${Es}\n${ss}`));
      continue
    }
    let ss = cs.substring(1),
      ws = "g";
    if (ss.startsWith("!")) ws = "", ss = ss.substring(1);
    else {
      const Gs = Jc.exec(ss);
      Gs && (ws = Gs[1], ss = ss.substring(ws.length + 1))
    }
    const us = new RegExp(ss, ws.includes("g") ? ws : `${ws}g`);
    let ns = us.exec(Gs);
    for (ns || jc(cs); ns;) {
      const ss = ns,
        ws = Es.replace(/\$(\d+)/g, ((ws, Gs) => Number(Gs) < ss.length ? ss[Number(Gs)] : ""));
      Gs = Gs.substring(0, ss.index) + ws + Gs.substring(ss.index + ss[0].length), us.lastIndex = ss.index + ws.length, ns = us.exec(Gs)
    }
  }
  return Gs
}
const oc = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  Zc = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  Uc = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function Pc(ss) {
  const ws = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let Gs = ss.replace(oc, ((ss, Gs, us, ns, cs, Es) => ("attribute" === Gs ? ws.attributes.push({
    name: cs,
    type: Es
  }) : void 0 === Gs ? ws.varyings.push({
    name: cs,
    type: Es,
    interpolation: qc(Es, us, ns)
  }) : ws.uniforms.push({
    name: cs,
    type: xc(Es)
  }), "")));
  return Gs = Gs.replace(Zc, ((ss, Gs) => (ws.samplers.add(Gs), ""))), Gs = Gs.replace(Uc, ((ss, Gs, us) => (ws.textures.push({
    name: Gs,
    type: us
  }), ""))), ws.body = Gs, ws
}

function xc(ss) {
  const ws = ss.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    Gs = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(ws);
  if (!Gs) throw new Error(`Lite: unsupported uniform type ${ss}`);
  return Gs
}

function qc(ss, ws, Gs) {
  return void 0 === ws && void 0 === Gs ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(ss.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === ws ? "@interpolate(flat) " : `@interpolate(${null!==ws&&void 0!==ws?ws:"perspective"}, ${null!==Gs&&void 0!==Gs?Gs:"center"}) `
}

function kc(ss) {
  return Cc({
    defines: ss.defines,
    vertex: bc(cc, ss.vertexCode),
    fragment: bc(Ec, ss.fragmentCode),
    members: [...Ln, ...ss.defines.has("OPACITY") ? pn : [], ...ss.defines.has("EMISSIVE") ? vn : [], ...ss.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function Qc(ss) {
  const ws = ss.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (ws === ss) throw new Error("Lite: fragment main has no return");
  return ws
}
const Mc = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${dn}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${sc}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${wc}\n${Gc}\n}\n`,
  lc = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${uc}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function Cc(ss) {
  const ws = ss.defines,
    Gs = Pc(DG(ss.vertex, ws)),
    us = Pc(DG(ss.fragment, ws)),
    ns = new Map;
  for (const Cs of [...Gs.varyings, ...us.varyings]) ns.has(Cs.name) || ns.set(Cs.name, Cs);
  const cs = [...ns.values()].map(((ss, ws) => `\t@location(${ws}) ${ss.interpolation}${ss.name}: ${ss.type},`)),
    Es = [...ss.members];
  for (const Cs of [...Gs.uniforms, ...us.uniforms]) Es.some((ss => ss.name === Cs.name)) || Es.push(Cs);
  const Ks = EG(ss.structName, Es),
    bs = [],
    os = [];
  let Zs = 1;
  const Us = new Set;
  for (const Cs of [...Gs.textures, ...us.textures]) {
    if (Us.has(Cs.name)) continue;
    Us.add(Cs.name);
    const ss = `${Cs.name}Sampler`,
      ws = Zs++,
      Gs = Zs++,
      us = Cs.type.startsWith("texture_2d_array") ? "2d-array" : Cs.type.startsWith("texture_cube") ? "cube" : "2d";
    bs.push({
      name: Cs.name,
      binding: ws,
      samplerBinding: Gs,
      dimension: us
    }), os.push(`@group(2) @binding(${ws}) var ${Cs.name}: ${Cs.type};`), os.push(`@group(2) @binding(${Gs}) var ${ss}: sampler;`)
  }
  for (const Cs of [...Gs.samplers, ...us.samplers])
    if (!Us.has(Cs.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${Cs} has no texture`);
  const Ps = [yn, An, Ks.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${ss.structName};`, ...os].join("\n"),
    xs = Gs.attributes,
    qs = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...Gs.attributes.map(((ss, ws) => `\t@location(${ws}) ${ss.name}: ${ss.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    ks = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...cs, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    Qs = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...us.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...cs, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", Mw, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${Qw}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    Ms = ss => {
      for (const ws of Ks.stridedArrays) ss = ss.replace(new RegExp(`\\b${ws}\\s*\\[(.*?)\\]`, "g"), `${ws}[$1].el`);
      return ss
    };
  return {
    vertex: `${Ps}\n${qs}\n${ks}\n${Ms(Gs.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${Ps}\n${Qs}\n${Qc((ls=Ms(us.body),ls.includes("fragmentInputs.position")?ls.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):ls))}`,
    attributes: xs,
    material: Ks,
    textures: bs
  };
  var ls
}
const mc = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  gc = ss => ({
    name: ss,
    type: "vec3"
  }),
  rc = ss => ({
    name: ss,
    type: "float"
  }),
  Dc = [gc("viewFrom"), rc("exposureScale"), gc("zenithOffset"), rc("fogOn"), gc("up"), rc("ditherOn"), gc("sun"), rc("turbidity"), gc("tint"), rc("rayleigh"), gc("sunDir"), rc("mieStrength"), gc("inScatterR"), rc("mieFocus"), gc("inScatterM"), rc("sunE"), gc("extinctionBeta"), rc("sunsetMix"), rc("mieScale"), rc("mieBase"), rc("mieSlope"), rc("sunDiscE"), rc("exposure")],
  yc = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  Fc = EG("EarthSkyUniforms", [...Dc, rc("stars")]),
  zc = EG("EarthSkyUniforms", [...Dc, ...JG]),
  Oc = "starsCovered",
  Ic = "EARTH_SKY_GATE_OPEN",
  ec = EG("EarthSkyUniforms", [...Dc, rc(Oc), ...JG]),
  Bc = "cone",
  Hc = {
    name: Bc,
    type: "vec4",
    arraySize: 2
  },
  Tc = EG("EarthSkyUniforms", [...Dc, rc(Oc), ...JG, Hc]),
  hc = EG("EarthSkyUniforms", [...Dc, ...JG, rc("stars")]),
  Sc = EG("EarthSkyUniforms", [...Dc, rc(Oc), ...JG, rc("stars")]),
  tc = EG("EarthSkyUniforms", [...Dc, rc(Oc), ...JG, rc("stars"), Hc]),
  Rc = EG("EarthSkyUniforms", [...Dc, rc("stars"), Hc]),
  [Wc, Vc, Lc, pc] = ["input.position.x", "input.position.y", `sky.${Bc}[0]`, `sky.${Bc}[1]`],
  vc = `dot(${pc}.yzw, vec3f(${Wc}, ${Vc}, 1.0))`,
  Yc = `${vc} * abs(${vc}) > ${Wc} * (${Lc}.x * ${Wc} + ${Lc}.y * ${Vc} + ${Lc}.w) + ${Vc} * (${Lc}.z * ${Vc} + ${pc}.x) + 1.0`;

function ac(ss) {
  return `${yn}\n${An}\n${ss.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const fc = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${mc.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  Nc = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  Xc = Object.entries(vw).map((ss => {
    let [ws, Gs] = ss;
    return `const TONE_${ws}: f32 = ${Gs};`
  })).join(" "),
  Ac = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  dc = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  ic = `@group(2) @binding(${dc.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${dc.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function sE(ss, ws) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${fw};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${ss};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${ws};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function wE() {
  const [ss, ws] = sG;
  return `${Fc.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${Nc}\n${Xc}\n${Ac}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${sE("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${ss-1}.0, ${ws-1}.0))) * ${Yw}, 1.0);\n}\n`
}
const GE = `@group(2) @binding(${yc.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${yc.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  uE = `override ${Ic}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function nE(ss, ws) {
  let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${Mw}\n${ws?GE:""}${Nc}\n${ic}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${Xc}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${Ac}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${sE("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${Yw};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${uG("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${ss}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===ws?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":"shown"===ws?"\t// The stars, unfogged, by the share the cloud cover leaves clear, as the stars-only pass adds them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom) * clamp(bloxdSpStarsShown, 0.0, 1.0), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${Qw}) { colour.a = ${Gs}; }\n\treturn colour;\n}\n`
}

function cE(ss) {
  return `earthSky-sp${ss}`
}

function EE(ss) {
  let {
    stars: ws = !0,
    cover: Gs = !1,
    fold: us = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === ss) {
    const ss = ac(Fc),
      Gs = GG("sky", iw("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      us = [dc, yc];
    return {
      vertex: ss + fc,
      fragment: ss + nE(Gs, ws ? "add" : "read"),
      attributes: [],
      material: Fc,
      textures: us
    }
  }
  const ns = (0, tw.c)(ss, "sky"),
    cs = us ? Gs ? tc : ns.stars ? Sc : hc : Gs ? Tc : ns.stars ? ec : zc,
    Es = ac(cs),
    Ks = QG("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    bs = `\tlet skyColour = ${ns.hooks.light}(${Ks}).colour;\n`,
    {
      scattering: os,
      defaultLight: Zs
    } = {
      scattering: dw(qG),
      defaultLight: MG("sky", qG, !0)
    },
    Us = ns.stars ? uE : "",
    Ps = `${Ic} && sky.${Oc} != 0.0`,
    xs = Gs ? `(${Ps}) || ${Yc}` : Ps,
    qs = ns.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${xs})` : "1.0";
  return {
    vertex: Es + fc,
    fragment: `${(0,Sw.M)()}${os}${Zs}${Us}${ns.code}${Es}${nE(bs,us?ns.stars?"shown":"add":null,qs)}`,
    attributes: [],
    material: cs,
    textures: us ? [dc, yc] : [dc]
  }
}

function JE() {
  let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const ws = ss ? Rc : Fc,
    Gs = ac(ws);
  return {
    vertex: Gs + fc,
    fragment: Gs + `${GE}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${ss?`select(1.0, 0.0, ${Yc})`:"1.0"});\n}\n`,
    attributes: [],
    material: ws,
    textures: [yc]
  }
}
const KE = {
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
class jE {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(ss, ws, Gs, us, ns) {
    Gs !== this.pipeline && (ss.setPipeline(Gs), this.pipeline = Gs), ss.setBindGroup(1, us, [ns]);
    const cs = ws.material.bindGroup;
    cs !== this.materialGroup && (ss.setBindGroup(2, cs), this.materialGroup = cs);
    const Es = ws.program.packGroup;
    Es && Es !== this.packGroup && (ss.setBindGroup(Sw.g, Es), this.packGroup = Es);
    const {
      vertexBuffers: Ks,
      vertexOffsets: bs
    } = this;
    for (let os = 0; os < ws.vertexBuffers.length; os++) Ks[os] === ws.vertexBuffers[os] && bs[os] === ws.vertexOffsets[os] || (ss.setVertexBuffer(os, ws.vertexBuffers[os], ws.vertexOffsets[os]), Ks[os] = ws.vertexBuffers[os], bs[os] = ws.vertexOffsets[os]);
    ws.indexBuffer && ws.indexBuffer !== this.indexBuffer && (ss.setIndexBuffer(ws.indexBuffer, ws.indexFormat), this.indexBuffer = ws.indexBuffer)
  }
}
class bE {
  constructor(ss, ws, Gs, us) {
    this.modelMeshes = ss, this.Gus = ws, this.maker = Gs, this.warnOnce = us, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (ss, ws) => {
      (ws < -1 || ws > 1) && this.warnOnce(`group:${ws}`, `rendering group ${ws} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(ss) {
    this.collectGroup(ss, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(ss, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(ss, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.Gus.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(oE), this.transparentDraws.sort(ZE)
  }
  collectGroup(ss, ws, Gs, us, ns) {
    const cs = this.modelMeshes.group(ws),
      Es = this.Gus.group(ws),
      Ks = 0 === ws ? null === Es || void 0 === Es ? void 0 : Es.opaque : void 0;
    this.collectList(ss, null === cs || void 0 === cs ? void 0 : cs.opaque, Ks || null === Es || void 0 === Es ? void 0 : Es.opaque, ws, !1, Gs, ns), Ks && (this.Gus.drawn += this.maker.bundleDraws(ss, Ks, ws)), this.collectList(ss, null === cs || void 0 === cs ? void 0 : cs.alphaTest, void 0, ws, !1, Gs, ns), this.collectList(ss, null === cs || void 0 === cs ? void 0 : cs.transparent, null === Es || void 0 === Es ? void 0 : Es.transparent, ws, !0, us, ns)
  }
  collectList(ss, ws, Gs, us, ns, cs, Es) {
    var Ks;
    const bs = cs.length;
    ws && this.maker.pushDraws(ss, ws.units, ws.units.length, us, ns, cs, ws.rows), Gs && (this.Gus.drawn += this.maker.pushDraws(ss, Gs, Gs.length, us, ns, cs));
    const os = ns ? null === (Ks = this.modelMeshes.group(us)) || void 0 === Ks ? void 0 : Ks.text : void 0;
    os && this.maker.pushDraws(ss, os.units, os.units.length, us, !0, cs, os.rows), Es && UE(cs, bs)
  }
}

function oE(ss, ws) {
  return ss.program.id - ws.program.id || ss.material.owner.uniqueId - ws.material.owner.uniqueId
}

function ZE(ss, ws) {
  return ss.material.owner.uniqueId - ws.material.owner.uniqueId
}

function UE(ss, ws) {
  for (let Gs = ws + 1; Gs < ss.length; Gs++) {
    const us = ss[Gs];
    let ns = Gs - 1;
    for (; ns >= ws && ZE(ss[ns], us) > 0; ns--) ss[ns + 1] = ss[ns];
    ss[ns + 1] = us
  }
}
const PE = {};

function xE(ss) {
  return ss.hasThinInstances ? "thin" : ss.Abs || ss._userInstancedBuffersStorage ? "instanced" : "none"
}

function qE(ss, ws, Gs) {
  return ss ? (Gs._needUVs = !0, ss.optimizeUVAllocation && (0, Os.H)(ss.matrix) ? (Gs[`${ws}DIRECTUV`] = ss.uvSet + 1, Gs[`MAINUV${ss.uvSet+1}`] = !0) : Gs[`${ws}DIRECTUV`] = 0, !0) : (Gs[`${ws}DIRECTUV`] = 0, !1)
}

function kE(ss) {
  const ws = new Map;
  for (const Gs in ss) {
    if (95 === Gs.charCodeAt(0)) continue;
    const us = ss[Gs],
      ns = typeof us;
    "number" === ns || "string" === ns ? ws.set(Gs, String(us)) : us && "function" !== ns && ws.set(Gs, !0)
  }
  return ws
}

function QE(ss) {
  let ws = "";
  for (const [Gs, us] of ss) ws += !0 === us ? `${Gs};` : `${Gs}=${us};`;
  return ws
}

function ME(ss) {
  const ws = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: Gs
    }
    of ss.features)
    for (const ss in Gs) ws[ss] = Gs[ss];
  return ws
}

function lE(ss) {
  const ws = ss.parts.geometry;
  return null !== ws && void 0 !== ws && ws.live ? ws : null
}

function CE(ss) {
  var ws;
  return null !== (ws = lE(ss)) && void 0 !== ws ? ws : PE
}
class mE {
  constructor(ss, ws, Gs) {
    let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = ss, this.warnOnce = ws, this.programWithModel = Gs, this.packFailed = us, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(ss, ws, Gs, us, ns) {
    const cs = ws.owner;
    let Es = this.drawStates.get(ws);
    if (!Es) {
      const ss = ws.parts.materials[ws.range];
      if (!ss) return this.warnOnce("model", `${Gs.name} on ${cs.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      Es = {
        defines: ME(ss),
        model: ss,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: ns,
        groupId: us,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(ws, Es)
    }
    if (this.programCurrent(Es, ws, ns, us)) return Es.program;
    const {
      model: Ks
    } = Es, bs = CE(ws), os = this.instanceLayout(cs, ns), Zs = this.definesBits(cs);
    if (!this.prepareModelDefines(ss, cs, Ks, Es.defines, us, ns)) return null;
    Es.instancing = ns, Es.groupId = us, Es.modelVersion = Ks.version, Es.geometry = bs, Es.instanceLayout = os, Es.definesBits = Zs;
    const Us = QE(kE(Es.defines));
    return Us === Es.definesKey && Es.packVariant === this.modelPackVariant && Es.program && !this.packFailed(Es.program) || (Es.definesKey = Us, Es.packVariant = this.modelPackVariant, Es.program = this.programWithModel(Ks, Es.defines, Us)), Es.program
  }
  programCurrent(ss, ws, Gs, us) {
    return null !== ss.program && !this.packFailed(ss.program) && ss.instancing === Gs && ss.groupId === us && this.definesHold(ss, ws, Gs)
  }
  definesHold(ss, ws, Gs) {
    return ss.modelVersion === ss.model.version && ss.geometry === CE(ws) && ss.instanceLayout === this.instanceLayout(ws.owner, Gs) && ss.definesBits === this.definesBits(ws.owner) && ss.packVariant === this.modelPackVariant
  }
  modelPackKind(ss) {
    var ws;
    return 0 === this.modelPackVariant ? null : null !== (ws = (0, Fs.s)(ss, ys.k.name)) && void 0 !== ws && ws.active ? "placed" : ss.item ? "item" : ss.lifeform ? "lifeform" : ss.box ? "box" : null
  }
  instanceLayout(ss, ws) {
    var Gs, us, ns;
    return "thin" === ws ? null !== (ns = this.resources.SGs.get(ss)) && void 0 !== ns ? ns : null : "instanced" === ws && null !== (Gs = null === (us = ss._userInstancedBuffersStorage) || void 0 === us ? void 0 : us.interleavedKinds) && void 0 !== Gs ? Gs : null
  }
  definesBits(ss) {
    const ws = this.view;
    return (ss.visibility < 1 ? 1 : 0) | (ss.hasVertexAlpha ? 2 : 0) | (ss.applyFog ? 4 : 0) | (ss.useVertexColors ? 8 : 0) | (ss.nonUniformScaling ? 16 : 0) | (ws.fogEnabled && 0 !== ws.fogMode ? 32 : 0) | (ws.lightsEnabled ? 64 : 0) | ws.lightCount << 7
  }
  prepareLightDefines(ss, ws, Gs) {
    let us = 0;
    if (this.view.lightsEnabled && !ws) {
      const ws = Math.min(Gs, 4);
      for (; us < this.view.lightCount && (ss[`LIGHT${us}`] = !0, ss[`LITE_LIGHT${us}_SLOT`] = us, us++, ss._needNormals = !0, us !== ws););
    }
    for (let ns = us; ns < 4; ns++) ss[`LIGHT${ns}`] = !1, ss[`LITE_LIGHT${ns}_SLOT`] = void 0
  }
  prepareModelDefines(ss, ws, Gs, us, ns, cs) {
    const {
      features: Es
    } = Gs;
    us._needNormals = !1, us._needUVs = !1;
    const Ks = this.view;
    this.prepareLightDefines(us, Gs.disableLighting, Gs.maxSimultaneousLights), us.MAINUV1 = !1, us.MAINUV2 = !1;
    const bs = Gs.diffuseTexture;
    bs ? (us._needUVs = !0, us.DIFFUSE = !0, bs.optimizeUVAllocation && (0, Os.H)(bs.matrix) ? (us.DIFFUSEDIRECTUV = bs.uvSet + 1, us[`MAINUV${bs.uvSet+1}`] = !0) : us.DIFFUSEDIRECTUV = 0, bs.uvSet > 1 && this.warnOnce(`uvset:${Gs.name}`, `${Gs.name} samples UV set ${bs.uvSet+1}, which is not supported`)) : (us.DIFFUSE = !1, us.DIFFUSEDIRECTUV = 0);
    const os = Gs.opacityTexture,
      Zs = Gs.emissiveTexture;
    us.OPACITY = qE(os, "OPACITY", us), us.OPACITYRGB = null !== os && os.getAlphaFromRGB, us.EMISSIVE = qE(Zs, "EMISSIVE", us), (os && os.uvSet > 1 || Zs && Zs.uvSet > 1) && this.warnOnce(`uvset:${Gs.name}`, `${Gs.name} samples a UV set past 2, which is not supported`);
    const Us = Gs.reflectionTexture,
      Ps = null !== Us;
    if (Ps) {
      if (!this.resources.boundTexture(Us)) return !1;
      us._needNormals = !0
    }
    us.REFLECTION = Ps, us.REFLECTIONMAP_3D = Ps, us.REFLECTIONMAP_SKYBOX = Ps, us.REFLECTIONMAP_OPPOSITEZ = Ps && (ss.useRightHandedSystem ? !Us.invertZ : Us.invertZ), us.ROUGHNESS = Ps && Gs.roughness > 0, us.REFLECTIONOVERALPHA = Ps && Gs.useReflectionOverAlpha, us.LITE_REFLECTION_LUMINANCE = Ps && "cube" === Us.source.kind && Us.source.luminance, (ws.skeleton || ws.morphTargetManager) && this.warnOnce(`skin:${ws.name}`, `${ws.name} has bones or morph targets, which are not supported`), us.FOG = Gs.fogEnabled && ws.applyFog && Ks.fogEnabled && 0 !== Ks.fogMode, us.NONUNIFORMSCALING = ws.nonUniformScaling;
    const {
      visibility: xs,
      hasVertexAlpha: qs
    } = ws;
    us.ALPHATEST = (0, Fs.Y)(Gs, xs, qs), us.ALPHAFROMDIFFUSE = (0, Fs.nb)(Gs), us.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== Gs.transparencyMode, us.ALPHABLEND = null === Gs.transparencyMode || (0, Fs.U)(Gs, xs, qs), us.PREMULTIPLYALPHA = 7 === Gs.alphaMode || 8 === Gs.alphaMode, us.EMISSIVEASILLUMINATION = Gs.useEmissiveAsIllumination, us.LINKEMISSIVEWITHDIFFUSE = Gs.linkEmissiveWithDiffuse, us.TWOSIDEDLIGHTING = !Gs.backFaceCulling && Gs.twoSidedLighting, us.INSTANCES = "none" !== cs, us.THIN_INSTANCES = "thin" === cs, us.LITE_FRONT_LAYER = ns >= 1;
    for (const {
        feature: Ds,
        state: ys,
        active: Fs
      }
      of Es) {
      var ks, Qs;
      if (Fs) null === (ks = (Qs = (0, hw.h)(Ds)).prepareDefinesBeforeAttributes) || void 0 === ks || ks.call(Qs, ys, us, ss, ws)
    }
    this.modelPackKind(Gs) && (us._needNormals = !0), us.NORMAL = us._needNormals && ws.isVerticesDataPresent("normal"), us.UV1 = us._needUVs && ws.isVerticesDataPresent("uv"), us.UV2 = us._needUVs && ws.isVerticesDataPresent("uv2");
    const Ms = ws.useVertexColors && ws.isVerticesDataPresent("color");
    us.VERTEXCOLOR = Ms, us.VERTEXALPHA = ws.hasVertexAlpha && Ms, us.INSTANCESCOLOR = "none" !== cs && ws.isVerticesDataPresent("instanceColor");
    for (const {
        feature: Ds,
        state: ys,
        active: Fs
      }
      of Es) {
      var ls, Cs;
      if (Fs) null === (ls = (Cs = (0, hw.h)(Ds)).prepareDefines) || void 0 === ls || ls.call(Cs, ys, us, ss, ws, Gs)
    }
    const ms = ss.NP();
    for (const {
        feature: Ds,
        state: ys,
        active: Fs
      }
      of Es) {
      var gs, rs;
      if (Fs && !1 === (null === (gs = (rs = (0, hw.h)(Ds)).isReadyForSubMesh) || void 0 === gs ? void 0 : gs.call(rs, ys, us, ss, ms))) return !1
    }
    return !0
  }
}

function gE(ss, ws, Gs) {
  return ss.codeVersion !== ws.version && function(ss, ws) {
    const Gs = [],
      us = [];
    for (const {
        feature: Ps,
        state: xs,
        active: qs
      }
      of ws.features) {
      var ns, cs, Es, Ks;
      if (qs) rE(null === (ns = (cs = (0, hw.h)(Ps)).getCustomCode) || void 0 === ns ? void 0 : ns.call(cs, xs, "vertex", rs.d.WGSL), Gs), rE(null === (Es = (Ks = (0, hw.h)(Ps)).getCustomCode) || void 0 === Es ? void 0 : Es.call(Ks, xs, "fragment", rs.d.WGSL), us)
    }
    const bs = [];
    for (const {
        feature: Ps,
        state: xs
      }
      of ws.features) {
      var os, Zs;
      const ss = null === (os = (Zs = (0, hw.h)(Ps)).getUniforms) || void 0 === os ? void 0 : os.call(Zs, xs, rs.d.WGSL);
      for (const ws of null !== (Us = null === ss || void 0 === ss ? void 0 : ss.ubo) && void 0 !== Us ? Us : []) {
        var Us;
        ws.size && ws.type && bs.push({
          name: ws.name,
          type: ws.type,
          arraySize: ws.arraySize
        })
      }
    }
    ss.vertexCode = Gs, ss.fragmentCode = us, ss.pluginUniforms = bs, ss.codeKey = JSON.stringify([Gs, us, bs]), ss.codeVersion = ws.version
  }(ss, ws), `${Gs}#${ss.codeKey}`
}

function rE(ss, ws) {
  if (ss)
    for (const Gs in ss) ss[Gs] && ws.push([Gs, ss[Gs]])
}
const DE = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class yE {
  constructor(ss) {
    this.warnOnce = ss, this.states = new Map
  }
  renderState(ss, ws, Gs, us) {
    var ns;
    let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      Es = null !== (ns = ss.sideOrientation) && void 0 !== ns ? ns : ws.sideOrientation;
    ws._getWorldMatrixDeterminant() < 0 && (Es = 0 === Es ? 1 : 0);
    const Ks = "triangle-list" === cs,
      bs = Gs ? ss.alphaMode : 0,
      os = (!Gs || (0 === bs || ss.forceDepthWrite)) && !ss.disableDepthWrite,
      Zs = Ks && ss.backFaceCulling ? ss.cullBackFaces ? "back" : "front" : "none",
      Us = Ks && 0 !== Es ? "ccw" : "cw",
      Ps = ss.depthFunction,
      xs = Ks ? ss.zOffset : 0,
      qs = Ks ? ss.zOffsetUnits : 0,
      ks = !ss.disableColorWrite;
    return us && us.alphaMode === bs && us.depthWrite === os && us.depthFunction === Ps && us.cullMode === Zs && us.frontFace === Us && us.zOffset === xs && us.zOffsetUnits === qs && us.colourWrite === ks && us.topology === cs ? us : this.stateFor(bs, os, Ps, Zs, Us, xs, qs, ks, cs)
  }
  stateFor(ss, ws, Gs, us, ns, cs, Es, Ks, bs) {
    const os = `${ss}|${ws}|${Gs}|${us}|${ns}|${cs}|${Es}|${Ks}|${bs}`;
    let Zs = this.states.get(os);
    if (!Zs) {
      var Us;
      const Ps = ss ? Kw(ss) : null;
      ss && !Ps && this.warnOnce(`alpha:${ss}`, `alpha mode ${ss} is not supported`), Zs = {
        key: os,
        alphaMode: ss,
        depthFunction: Gs,
        zOffset: cs,
        zOffsetUnits: Es,
        topology: bs,
        blend: Ps,
        depthWrite: ws,
        depthCompare: Gs && null !== (Us = DE.get(Gs)) && void 0 !== Us ? Us : null,
        cullMode: us,
        frontFace: ns,
        depthBias: -Es,
        depthBiasSlopeScale: -cs,
        colourWrite: Ks
      }, this.states.set(os, Zs)
    }
    return Zs
  }
}
var FE = Gs(41322);

function zE(ss) {
  if (!ss.frozen) return -1;
  let ws = ss.version;
  for (const {
      feature: Gs,
      state: us,
      active: ns
    }
    of ss.features) {
    if (!ns || !Gs.bind) continue;
    const ss = (0, hw.h)(Gs).uniformsVersion;
    if (!ss) return -1;
    ws += ss(us)
  }
  return ws
}
class OE {
  constructor(ss, ws, Gs) {
    this.slots = ss, this.data = ws, this.textures = Gs, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(ss, ws) {
    this.write4(ss, ws, 0, 0, 0, 1)
  }
  updateFloat2(ss, ws, Gs) {
    this.write4(ss, ws, Gs, 0, 0, 2)
  }
  updateFloat3(ss, ws, Gs, us) {
    this.write4(ss, ws, Gs, us, 0, 3)
  }
  updateFloat4(ss, ws, Gs, us, ns) {
    this.write4(ss, ws, Gs, us, ns, 4)
  }
  updateVector3(ss, ws) {
    this.write4(ss, ws.x, ws.y, ws.z, 0, 3)
  }
  updateVector4(ss, ws) {
    this.write4(ss, ws.x, ws.y, ws.z, ws.w, 4)
  }
  updateColor3(ss, ws) {
    this.write4(ss, ws.r, ws.g, ws.b, 0, 3)
  }
  updateColor4(ss, ws, Gs) {
    this.write4(ss, ws.r, ws.g, ws.b, Gs, 4)
  }
  updateFloatsFrom(ss, ws, Gs, us) {
    const ns = this.slots.get(ss);
    if (!ns) return;
    const cs = this.data,
      Es = ns.offset;
    for (let Ks = 0; Ks < us; Ks++) cs[Es + Ks] = ws[Gs + Ks]
  }
  updateFloat3TimesFloats(ss, ws, Gs, us) {
    const ns = this.slots.get(ss);
    if (!ns) return;
    const cs = this.data,
      Es = ns.offset;
    cs[Es] = ws[Gs] * us[0], cs[Es + 1] = ws[Gs + 1] * us[1], cs[Es + 2] = ws[Gs + 2] * us[2]
  }
  kus(ss, ws) {
    const Gs = this.slots.get(ss);
    Gs && this.data.set(ws.m, Gs.offset)
  }
  updateMatrixFloats(ss, ws) {
    const Gs = this.slots.get(ss);
    Gs && this.data.set(ws, Gs.offset)
  }
  updateFloatArray(ss, ws) {
    const Gs = this.slots.get(ss);
    if (!Gs) return;
    if (!Gs.arraySize || Gs.stride === Gs.floats) return void this.data.set(ws, Gs.offset);
    const us = Math.min(ws.length, Gs.floats * Gs.arraySize);
    for (let ns = 0; ns < us; ns++) this.data[Gs.offset + Math.floor(ns / Gs.floats) * Gs.stride + ns % Gs.floats] = ws[ns]
  }
  updateArray(ss, ws) {
    this.updateFloatArray(ss, ws)
  }
  setTexture(ss, ws) {
    this.textures.set(ss, ws), this.expected.delete(ss)
  }
  expectTexture(ss) {
    this.textures.set(ss, null), this.expected.add(ss)
  }
  write4(ss, ws, Gs, us, ns, cs) {
    const Es = this.slots.get(ss);
    if (!Es) return;
    const Ks = this.data,
      bs = Es.offset;
    Ks[bs] = ws, cs > 1 && (Ks[bs + 1] = Gs), cs > 2 && (Ks[bs + 2] = us), cs > 3 && (Ks[bs + 3] = ns)
  }
}

function IE(ss, ws) {
  const Gs = Nn,
    us = FE.i,
    ns = ss.lights,
    cs = Math.min(ss.lightCount, 8);
  for (let Es = 0; Es < cs; Es++) {
    const ss = Gs.lights + Es * Gs.lightStride,
      cs = Es * FE.e;
    ws[ss] = ns[cs + us.vector], ws[ss + 1] = ns[cs + us.vector + 1], ws[ss + 2] = ns[cs + us.vector + 2], ws[ss + 3] = ns[cs + us.kind] === FE.g.directional ? 1 : 0, ws[ss + 4] = ns[cs + us.diffuse], ws[ss + 5] = ns[cs + us.diffuse + 1], ws[ss + 6] = ns[cs + us.diffuse + 2], ws[ss + 7] = ns[cs + us.range], ws[ss + 8] = ns[cs + us.specular], ws[ss + 9] = ns[cs + us.specular + 1], ws[ss + 10] = ns[cs + us.specular + 2], ws[ss + 11] = ns[cs + us.range]
  }
  ws[Gs.fogInfos] = ss.fogMode, ws[Gs.fogInfos + 1] = ss.fogStart, ws[Gs.fogInfos + 2] = ss.fogEnd, ws[Gs.fogInfos + 3] = ss.fogDensity, ws[Gs.fogColour] = ss.fogColour[0], ws[Gs.fogColour + 1] = ss.fogColour[1], ws[Gs.fogColour + 2] = ss.fogColour[2], ws[Gs.outputHeight] = ss.renderHeight, ws[Gs.animTick] = ss.animTick, ws[Gs.timeMs] = ss.timeMs
}
class eE {
  constructor(ss) {
    this.instancesOf = ss
  }
  refreshModelUniforms(ss, ws, Gs, us) {
    const ns = zE(Gs);
    if (ns >= 0 && ns === ws.heldVersion && ws.textures.get("diffuseSampler") === Gs.diffuseTexture && ws.textures.get("reflectionCubeSampler") === Gs.reflectionTexture && ws.textures.get("opacitySampler") === Gs.opacityTexture && ws.textures.get("emissiveSampler") === Gs.emissiveTexture) return !0;
    if (ns < 0)
      for (const cs of this.instancesOf(Gs)) cs.heldVersion = -1;
    return this.writeModelUniforms(ss, ws, Gs, us), ws.heldVersion = ns, !1
  }
  writeModelUniforms(ss, ws, Gs, us) {
    const {
      ubo: ns
    } = ws, cs = Gs.diffuseTexture, Es = Gs.diffuseColor;
    ns.updateFloat4("vDiffuseColor", Es[0], Es[1], Es[2], Gs.alpha), cs && (ns.updateFloat2("vDiffuseInfos", cs.uvSet, cs.level), ns.updateMatrixFloats("diffuseMatrix", cs.matrix)), ns.updateFloat("alphaCutOff", Gs.alphaCutOff), ns.updateFloatsFrom("vEmissiveColor", Gs.emissiveColor, 0, 3), ns.updateFloat3TimesFloats("vAmbientColor", us.ambientColour, 0, Gs.ambientColor);
    const Ks = Gs.specularColor;
    ns.updateFloat4("vSpecularColor", Ks[0], Ks[1], Ks[2], Gs.specularPower), ns.setTexture("diffuseSampler", cs);
    const bs = Gs.opacityTexture;
    bs && (ns.updateFloat2("vOpacityInfos", bs.uvSet, bs.level), ns.updateMatrixFloats("opacityMatrix", bs.matrix)), ns.setTexture("opacitySampler", bs);
    const os = Gs.emissiveTexture;
    os && (ns.updateFloat2("vEmissiveInfos", os.uvSet, os.level), ns.updateMatrixFloats("emissiveMatrix", os.matrix)), ns.setTexture("emissiveSampler", os);
    const Zs = Gs.reflectionTexture;
    Zs && ns.updateMatrixFloats("reflectionMatrix", Zs.matrix), ns.updateFloat2("vReflectionInfos", Zs ? Zs.level * ss.iblIntensity : 0, Gs.roughness), ns.setTexture("reflectionCubeSampler", Zs);
    const Us = ss.NP();
    for (const {
        feature: qs,
        state: ks,
        active: Qs
      }
      of Gs.features) {
      var Ps, xs;
      if (Qs) null === (Ps = (xs = (0, hw.h)(qs)).bind) || void 0 === Ps || Ps.call(xs, ks, ns, ss, Us)
    }
  }
}

function BE(ss) {
  const ws = ss.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(ws) ? "u32" : /i32|^vec\di$/.test(ws) ? "i32" : "f32"
}

function HE(ss, ws) {
  const Gs = ss.getSize(),
    us = BE(ws),
    ns = ss => 4 === Gs ? `${ss}x4` : 2 === Gs ? `${ss}x2` : null;
  if ("f32" === us) {
    if (5126 === ss.type) return 1 === Gs ? "float32" : Gs >= 2 && Gs <= 4 ? `float32x${Gs}` : null;
    if (!ss.normalized) return null;
    switch (ss.type) {
      case 5121:
        return ns("unorm8");
      case 5120:
        return ns("snorm8");
      case 5123:
        return ns("unorm16");
      case 5122:
        return ns("snorm16")
    }
    return null
  }
  const cs = "u32" === us ? "uint" : "sint";
  switch (ss.type) {
    case 5125:
    case 5124:
      return 1 === Gs ? `${cs}32` : Gs <= 4 ? `${cs}32x${Gs}` : null;
    case 5121:
    case 5120:
      return ns(`${cs}8`);
    case 5123:
    case 5122:
      return ns(`${cs}16`)
  }
  return null
}

function TE(ss) {
  var ws;
  const Gs = /(8|16|32)(?:x(\d))?$/.exec(ss);
  return Gs ? Number(Gs[1]) / 8 * Number(null !== (ws = Gs[2]) && void 0 !== ws ? ws : 1) : 4
}
class hE {
  constructor(ss, ws, Gs) {
    this.resources = ss, this.limits = ws, this.warnOnce = Gs, this.layouts = new Map
  }
  resolveInputs(ss, ws, Gs, us) {
    const ns = [],
      cs = Gs.program.attributes,
      Es = [];
    for (let Zs = 0; Zs < cs.length; Zs++) {
      const Gs = cs[Zs],
        Ks = Gs.optional ? null : this.resources.vertexInput(ss, Gs.name, us);
      if (!Ks) {
        const ss = BE(Gs.type),
          ws = "u32" === ss ? "uint32x4" : "i32" === ss ? "sint32x4" : "float32x4";
        Es.push(null);
        const us = ns.find((ss => null === ss.data));
        us ? us.attributes.push({
          shaderLocation: Zs,
          offset: 0,
          format: ws
        }) : ns.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: Zs,
            offset: 0,
            format: ws
          }]
        });
        continue
      }
      const bs = Ks.getBuffer();
      Es.push(Ks);
      const os = HE(Ks, Gs.type);
      if (!os) return this.warnOnce(`format:${ws}:${Gs.name}`, `${ws}'s ${Gs.name} (type ${Ks.type}, size ${Ks.getSize()}) has no WebGPU vertex format`), null;
      const Us = Ks.getIsInstanced() ? "instance" : "vertex",
        Ps = Ks.byteStride,
        xs = TE(os),
        qs = ns.find((ss => ss.data === bs && ss.stride === Ps && ss.step === Us && Ks.byteOffset >= ss.base && Ks.byteOffset - ss.base + xs <= Ps));
      qs ? qs.attributes.push({
        shaderLocation: Zs,
        offset: Ks.byteOffset - qs.base,
        format: os
      }) : ns.push({
        data: bs,
        base: Ks.byteOffset,
        stride: Ps,
        step: Us,
        attributes: [{
          shaderLocation: Zs,
          offset: 0,
          format: os
        }]
      })
    }
    if (ns.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${ws}`, `${ws} needs ${ns.length} vertex buffers`), null;
    let Ks = "";
    for (const Zs of ns) {
      Ks += `${Zs.stride}${"instance"===Zs.step?"i":"v"}`;
      for (const ss of Zs.attributes) Ks += `,${ss.shaderLocation}:${ss.offset}:${ss.format}`;
      Ks += ";"
    }
    let bs = this.layouts.get(Ks);
    bs || (bs = {
      key: Ks,
      buffers: ns.map((ss => ({
        arrayStride: ss.stride,
        stepMode: ss.step,
        attributes: ss.attributes
      }))),
      instanceEnds: ns.map((ss => {
        let ws = -1;
        if ("instance" === ss.step)
          for (const Gs of ss.attributes) ws = Math.max(ws, Gs.offset + TE(Gs.format));
        return ws
      }))
    }, this.layouts.set(Ks, bs));
    const os = ns.map((ss => ss.base));
    return {
      program: Gs,
      sources: Es,
      layout: bs,
      slotData: ns.map((ss => ss.data)),
      YV: os,
      buffers: [],
      offsets: os,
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

function SE(ss, ws, Gs, us) {
  const ns = ws.program.program.attributes;
  for (let cs = 0; cs < ns.length; cs++) {
    if ((ns[cs].optional ? null : Gs.vertexInput(ss, ns[cs].name, us)) !== ws.sources[cs]) return !1
  }
  return !0
}
var tE = Gs(41090);
const RE = new tE.AP,
  WE = new tE.AP,
  VE = new tE.Quaternion,
  LE = new Float64Array(3),
  pE = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  vE = new WeakMap,
  YE = new Float64Array(16);

function aE(ss, ws, Gs) {
  var us;
  const ns = Gs.worldMatrix;
  ss.updateFloat3("viewFrom", ns[12], ns[13], ns[14]), ss.updateFloatsFrom("zenithOffset", ws.cameraOffset, 0, 3), ss.updateFloatsFrom("up", ws.up, 0, 3), ws.luminance > 0 && vE.set(ws, ws.luminance);
  const cs = null !== (us = vE.get(ws)) && void 0 !== us ? us : 0;
  var Es;
  ss.updateFloat("exposure", cs), ss.updateFloat("exposureScale", cs > 0 ? (Es = cs, Math.log2(2 / Math.pow(Es, 4))) : 0), ss.updateFloat("turbidity", ws.turbidity), ss.updateFloat("rayleigh", ws.rayleigh), ss.updateFloat("mieStrength", ws.mieCoefficient), ss.updateFloat("mieFocus", ws.mieDirectionalG), ss.updateFloatsFrom("tint", ws.tint, 0, 3), ss.updateFloat("fogOn", ws.fog && Gs.fogEnabled && 0 !== Gs.fogMode ? 1 : 0), ss.updateFloat("ditherOn", ws.dithering ? 1 : 0);
  const Ks = ws.sunPosition;
  if (RE.set(Ks[0], Ks[1], Ks[2]), !ws.useSunPosition) {
    const ss = Math.PI * (ws.inclination - .5),
      Gs = 2 * Math.PI * (ws.azimuth - .5);
    RE.set(ws.oU * Math.cos(Gs) * Math.cos(ss), ws.oU * Math.sin(-ss), ws.oU * Math.sin(Gs) * Math.cos(ss)), tE.Quaternion.FromUnitVectorsToRef(tE.AP.UpReadOnly, WE.set(ws.up[0], ws.up[1], ws.up[2]), VE), RE.rotateByQuaternionToRef(VE, RE)
  }
  ss.updateVector3("sun", RE), LE[0] = RE.x, LE[1] = RE.y, LE[2] = RE.z;
  const bs = pw(ws, LE, pE);
  ss.updateFloatsFrom("sunDir", bs.sunDir, 0, 3), ss.updateFloat("sunE", bs.sunE), ss.updateFloatsFrom("inScatterR", bs.inScatterR, 0, 3), ss.updateFloatsFrom("inScatterM", bs.inScatterM, 0, 3), ss.updateFloatsFrom("extinctionBeta", bs.extinctionBeta, 0, 3), ss.updateFloat("sunsetMix", bs.sunsetMix), ss.updateFloat("sunDiscE", bs.sunDiscE), ss.updateFloat("mieScale", bs.mieScale), ss.updateFloat("mieBase", bs.mieBase), ss.updateFloat("mieSlope", bs.mieSlope)
}

function fE(ss, ws) {
  const Gs = ws.fogEnabled && 0 !== ws.fogMode ? 1 : 0,
    us = ws.fogColour;
  ss.updateFloat3("fogColour", us[0] * Gs, us[1] * Gs, us[2] * Gs), ss.updateFloatsFrom("skyLightColour", ws.skyLightColour, 0, 3), ss.updateFloatsFrom("ambientLightColour", ws.ambientLightColour, 0, 3);
  const ns = ws.sEs;
  ss.updateFloat("sunOpacity", ns[0]), ss.updateFloat("moonOpacity", ns[1]), ss.updateFloat("starOpacity", ns[2])
}

function NE(ss, ws) {
  const Gs = YE;
  Gs[0] = ws.far, Gs[5] = ws.far, Gs[10] = ws.far, Gs[15] = 1;
  const us = ss.infiniteDistance;
  for (let ns = 0; ns < 3; ns++) Gs[12 + ns] = ss.position[ns] + (us ? ws.worldMatrix[12 + ns] : 0);
  return YE
}
var XE;
const AE = "earth-sky-lut",
  dE = new WeakMap;

function iE(ss) {
  let ws = dE.get(ss);
  if (!ws) {
    const Gs = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    ws = {
      view: ss.createTexture({
        label: AE,
        size: [...sG],
        format: "rgba16float",
        usage: Gs
      }).createView(),
      sampler: ss.createSampler({
        label: AE,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, dE.set(ss, ws)
  }
  return ws
}

function sJ() {
  const {
    lookup: ss,
    lookupSampler: ws
  } = Sw.y, Gs = GPUShaderStage.FRAGMENT;
  return [{
    binding: ss,
    visibility: Gs,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: ws,
    visibility: Gs,
    sampler: {
      type: "filtering"
    }
  }]
}

function wJ(ss) {
  const {
    view: ws,
    sampler: Gs
  } = iE(ss), {
    lookup: us,
    lookupSampler: ns
  } = Sw.y;
  return [{
    binding: us,
    resource: ws
  }, {
    binding: ns,
    resource: Gs
  }]
}
const GJ = [...new Set((null !== (XE = wE().match(/\bsky\.\w+/g)) && void 0 !== XE ? XE : []).map((ss => ss.slice(4))))].map((ss => Fc.slots.get(ss)));
class uJ {
  constructor(ss, ws) {
    this.device = ss, this.handle = {}, this.drawn = new Float32Array(Fc.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const Gs = iE(ss);
    this.target = Gs.view, ws.bindEngineTexture(this.handle, Gs), this.layout = ss.createBindGroupLayout({
      label: AE,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(ss, ws) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: Gs
    } = this;
    if (GJ.every((ws => {
        let {
          offset: us,
          floats: ns
        } = ws;
        for (let cs = us; cs < us + ns; cs++)
          if (ss[cs] !== Gs[cs]) return !1;
        return !0
      }))) return;
    let us = this.groups.get(ws);
    us || (us = this.device.createBindGroup({
      label: AE,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: ws
        }
      }]
    }), this.groups.set(ws, us)), this.pending = {
      data: ss,
      group: us
    }
  }
  encode(ss) {
    const {
      pending: ws,
      pipeline: Gs
    } = this;
    if (!ws || !Gs) return;
    this.pending = null, this.drawn.set(ws.data.subarray(0, this.drawn.length));
    const us = ss.beginRenderPass({
      label: AE,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    us.setPipeline(Gs), us.setBindGroup(0, ws.group), us.draw(3), us.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const ss = this.device.createShaderModule({
      label: AE,
      code: wE()
    });
    this.device.createRenderPipelineAsync({
      label: AE,
      layout: this.device.createPipelineLayout({
        label: AE,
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
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", ss), Uw(this.device, "mesh", AE, ss)
    }))
  }
}
var nJ = Gs(41506),
  cJ = Gs(41363);
const EJ = new Float64Array(9),
  JJ = new Float64Array(3),
  KJ = new Float64Array(4);

function jJ(ss, ws) {
  return EJ[3 * ss] * EJ[3 * ws] + EJ[3 * ss + 1] * EJ[3 * ws + 1] + EJ[3 * ss + 2] * EJ[3 * ws + 2]
}

function bJ(ss, ws, Gs) {
  return JJ[ss] * JJ[ws] - jJ(ss, ws) / Gs
}

function oJ(ss, ws, Gs, us, ns) {
  const cs = Math.sqrt(ws * ws - ss * Gs),
    Es = Math.floor((ws - cs) / Gs) - 2,
    Ks = Math.ceil((ws + cs) / Gs) + 2,
    bs = Gs > 0 && Es <= Ks;
  KJ[ns] = bs ? Math.min(Math.max(Es, 0), us) : 0, KJ[ns + 1] = bs ? Math.min(Math.max(Ks, 0), us) : us
}

function ZJ(ss, ws, Gs, us, ns, cs) {
  ss[4 * ws] = Gs, ss[4 * ws + 1] = us, ss[4 * ws + 2] = ns, ss[4 * ws + 3] = cs
}

function UJ(ss, ws, Gs, us, ns) {
  const cs = ws;
  if (cs[1] || cs[3] || cs[4] || cs[7] || cs[12] || cs[13] || cs[15] || !(cs[0] && cs[5] && cs[11] && us > 0 && ns > 0)) return !1;
  const Es = 1 / cs[11],
    Ks = 2 / (cs[0] * us),
    bs = -2 / (cs[5] * ns),
    os = -(1 + cs[8] * Es) / cs[0],
    Zs = (1 - cs[9] * Es) / cs[5];
  for (let ks = 0; ks < 3; ks++) EJ[ks] = Gs[ks] * Ks, EJ[3 + ks] = Gs[4 + ks] * bs, EJ[6 + ks] = Gs[ks] * os + Gs[4 + ks] * Zs + Gs[8 + ks] * Es;
  const Us = jJ(2, 2),
    Ps = Math.cos(ss.angle) * Math.sqrt(Us);
  if (!(Ps > 0)) return !1;
  const xs = ss.uniform,
    qs = ss.screen;
  qs[0] = jJ(0, 0) / Us, qs[1] = 2 * jJ(0, 1) / Us, qs[2] = jJ(1, 1) / Us, qs[3] = 2 * jJ(0, 2) / Us, qs[4] = 2 * jJ(1, 2) / Us;
  for (let ks = 0; ks < 3; ks++) JJ[ks] = (EJ[3 * ks] * xs[0] + EJ[3 * ks + 1] * xs[1] + EJ[3 * ks + 2] * xs[2]) / Ps, qs[5 + ks] = JJ[ks];
  return function(ss, ws, Gs, us) {
    const ns = bJ(0, 0, ss),
      cs = bJ(0, 1, ss),
      Es = bJ(1, 1, ss),
      Ks = bJ(0, 2, ss),
      bs = bJ(1, 2, ss),
      os = bJ(2, 2, ss),
      Zs = ns * Es - cs ** 2;
    oJ(Es * os - bs ** 2, cs * bs - Ks * Es, Zs, ws, 0), oJ(ns * os - Ks ** 2, cs * Ks - ns * bs, Zs, Gs, 2);
    const Us = KJ[0],
      Ps = KJ[1],
      xs = KJ[2],
      qs = KJ[3];
    ZJ(us, 0, 0, 0, ws, xs), ZJ(us, 1, 0, qs, ws, Gs - qs), ZJ(us, 2, 0, xs, Us, qs - xs), ZJ(us, 3, Ps, xs, ws - Ps, qs - xs), ZJ(us, 4, Us, xs, Ps - Us, qs - xs)
  }(Us, us, ns, ss.cut), ss.width = us, ss.height = ns, !0
}
class PJ {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function xJ(ss, ws, Gs, us, ns) {
  const cs = ss[ws + 12] - Gs[0],
    Es = ss[ws + 13] - Gs[1],
    Ks = ss[ws + 14] - Gs[2],
    bs = Math.hypot(cs, Es, Ks),
    os = Math.hypot(ss[ws], ss[ws + 1], ss[ws + 2]),
    Zs = Math.hypot(ss[ws + 4], ss[ws + 5], ss[ws + 6]);
  return bs > 0 && os > 0 && Zs > 0 && (ns.angle = Math.atan(Math.hypot(os, Zs) / (2 * bs)) + us, ns.pad = us, ns.ringTan = 1.6 * Math.min(os, Zs) / (2 * bs), ns.uniform[0] = cs / bs, ns.uniform[1] = Es / bs, ns.uniform[2] = Ks / bs, ns.uniform[3] = Math.cos(ns.angle), !0)
}

function qJ(ss, ws, Gs) {
  const us = Math.min(Math.abs(ss[0]) * ws, Math.abs(ss[5]) * Gs) / 2;
  return us > 0 ? Math.atan(1 / us) : Math.PI / 2
}

function kJ(ss, ws) {
  const Gs = ss.angle + ws;
  return ws <= ss.pad && Gs < Math.PI / 2 && Math.tan(Gs) <= ss.ringTan
}

function QJ(ss, ws) {
  const Gs = ss.uniform,
    us = -Math.sin(ss.angle);
  for (let ns = 8; ns < 24; ns += 4)
    if (ws[ns] * Gs[0] + ws[ns + 1] * Gs[1] + ws[ns + 2] * Gs[2] < us) return !1;
  return !0
}
const MJ = (ss, ws) => ({
    srcFactor: ss,
    dstFactor: ws,
    operation: "add"
  }),
  lJ = new WeakMap,
  CJ = {
    color: KE.color,
    alpha: MJ("one", "one-minus-src-alpha")
  };
class mJ {
  constructor() {
    this.geometry = (0, cJ.l)(function() {
      const ss = (0, nJ.g)({
          width: 1,
          height: 1
        }),
        {
          positions: ws,
          normals: Gs,
          uvs: us,
          indices: ns
        } = ss,
        cs = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const Es of [1, 1.6])
        for (let ns = 0; ns < 4; ns++) ws.push(ss.positions[3 * ns] * Es, ss.positions[3 * ns + 1] * Es, 0), Gs.push(0, 0, -1), us.push((ss.uvs[2 * ns] - .5) * Es + .5, (ss.uvs[2 * ns + 1] - .5) * Es + .5), cs.push(1, 1, 1, 0);
      for (let Es = 0; Es < 4; Es++) {
        const ss = (Es + 1) % 4;
        ns.push(4 + Es, 8 + Es, 8 + ss, 4 + Es, 8 + ss, 4 + ss)
      }
      return {
        positions: ws,
        normals: Gs,
        uvs: us,
        indices: ns,
        named: {
          color: cs
        }
      }
    }()), this.cone = new PJ, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new PJ, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  IU(ss, ws, Gs) {
    this.projection.set(Gs.projectionMatrix);
    const us = qJ(Gs.projectionMatrix, Gs.renderWidth, Gs.renderHeight),
      ns = this.eye;
    for (let Es = 0; Es < 3; Es++) ns[Es] = Gs.worldMatrix[12 + Es];
    this.width = Gs.renderWidth, this.height = Gs.renderHeight, this.sighted = null;
    let cs = null;
    for (const Es of ss) {
      const ss = Es.material.model,
        Ks = Es.slotOffset / 4,
        bs = this.spare;
      if (null !== ss && void 0 !== ss && ss.skyBody && ss.alpha * ws[Ks + 16] > 0 && (this.sighted ??= Es, xJ(ws, Ks, ns, us, bs) && QJ(bs, Gs.frustum) && kJ(bs, us))) {
        if (cs) return null;
        cs = Es, this.spare = this.cone, this.cone = bs, this.opaque = ss.alpha * ws[Ks + 16] >= 1
      }
    }
    return cs && UJ(this.cone, Gs.projectionMatrix, Gs.worldMatrix, Gs.renderWidth, Gs.renderHeight) ? cs : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(ss, ws, Gs) {
    const us = this.madeOf;
    return us[0] === ss && us[1] === ws && us[2] === Gs.program && us[3] === Gs.state || (us.splice(0, 4, ss, ws, Gs.program, Gs.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(ss, ws) {
    (this.building ? ws && this.complete : this.warmOn.has(ss)) ? this.warmOn.add(ss): (this.warmOn.delete(ss), this.cold = !0)
  }
  secondKey(ss) {
    let ws = this.secondKeys.get(ss);
    return ws || (ws = {}, this.secondKeys.set(ss, ws)), ws
  }
  warm(ss) {
    for (const ws of ss) this.warmDraw(ws)
  }
  warmDraw(ss) {
    let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    ss ? ws.push(ss) : this.complete = !1
  }
  set(ss, ws, Gs, us, ns, cs, Es) {
    for (const Ks of ss) Ks === ns ? this.list.push(cs, Es) : this.list.push(Ks === ss[0] ? ws : Ks === Gs ? us : Ks);
    this.twins.set(ws, ss[0]), this.needs.push(ws, ss[0]), us && (this.twins.set(us, Gs), this.needs.push(us, Gs)), this.needs.push(cs, Es)
  }
  setNight(ss, ws, Gs, us) {
    this.list.push(ss[0], us, ws);
    for (const ns of ss) ns !== ss[0] && ns !== ws && ns !== Gs && this.list.push(ns);
    this.needs.push(ss[0], ws, us)
  }
  draw(ss, ws) {
    if (0 === this.twins.size) return ws(this.list);
    const {
      cut: Gs,
      width: us,
      height: ns
    } = this.cone, cs = this.one;
    let Es = 0;
    for (const Ks of this.list) {
      const bs = this.twins.get(Ks);
      if (cs[0] = Ks, bs) {
        for (let us = 0; us < Gs.length; us += 4) Gs[us + 2] > 0 && Gs[us + 3] > 0 && (ss.setScissorRect(Gs[us], Gs[us + 1], Gs[us + 2], Gs[us + 3]), cs[0] = us < 16 ? bs : Ks, Es += ws(cs));
        ss.setScissorRect(0, 0, us, ns)
      } else Es += ws(cs)
    }
    return Es
  }
  fits(ss) {
    const {
      targetWidth: ws,
      targetHeight: Gs
    } = ss;
    return ws === this.cone.width && Gs === this.cone.height && kJ(this.cone, qJ(this.projection, ws, Gs))
  }
  aheadOn(ss) {
    return this.ahead && ss.targetWidth === this.width && ss.targetHeight === this.height
  }
}
class gJ {
  constructor(ss, ws) {
    this.device = ss, this.resources = ws, this.version = 0, this.data = new Float32Array(bG.floats), this.ubo = new OE(bG.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(ss, ws, Gs, us) {
    var ns;
    if (! function(ss) {
        return !!ss && nG.b.some((ws => {
          var Gs;
          return !(null === (Gs = (0, tw.e)(ss.defineFor(ws))) || void 0 === Gs || !Gs.sky)
        }))
      }(us)) return;
    const cs = this.ubo;
    let Es = ZG;
    ws && (aE(cs, ws, ss), fE(cs, ss), cs.updateFloat4("fogInfos", ss.fogMode, ss.fogStart, ss.fogEnd, ss.fogDensity), cs.updateFloatsFrom("boxCentre", NE(ws, ss), 12, 3), cs.updateFloat("boxHalf", ss.far / 2), Es = UG);
    let Ks = null;
    !ws && Gs && (Ks = this.resources.boundTexture(Gs), Ks && (cs.updateMatrixFloats("cubeMatrix", Gs.matrix), cs.updateFloat("cubeLevel", Gs.level), cs.updateFloat("cubeOppositeZ", Gs.invertZ ? 1 : 0), cs.updateFloat("cubeLuminance", "cube" === Gs.source.kind && Gs.source.luminance ? 1 : 0), Es = PG)), cs.updateFloatsFrom("clear", ss.clearColour, 0, 3), cs.updateFloat("kind", Es), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (ns = Ks) && void 0 !== ns ? ns : this.standInCube())
  }
  entries() {
    var ss;
    const ws = Sw.y,
      Gs = null !== (ss = this.cube) && void 0 !== ss ? ss : this.standInCube();
    return [{
      binding: ws.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: ws.cube,
      resource: Gs.view
    }, {
      binding: ws.sampler,
      resource: Gs.sampler
    }, ...wJ(this.device)]
  }
  bindCube(ss) {
    var ws;
    (null === (ws = this.cube) || void 0 === ws ? void 0 : ws.view) === ss.view && this.cube.sampler === ss.sampler || (this.cube = ss, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * bG.floats,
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
var rJ = Gs(42808);
const DJ = new WeakMap,
  yJ = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  FJ = new WeakMap;

function zJ(ss) {
  let ws = FJ.get(ss);
  if (!ws) {
    const Gs = Sw.t,
      us = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      ns = ss.createTexture({
        label: "shader-pack-noise",
        size: [Gs, Gs],
        format: "rgba8unorm",
        usage: us
      });
    ss.queue.writeTexture({
      texture: ns
    }, (0, Sw.P)(), {
      bytesPerRow: 4 * Gs
    }, [Gs, Gs]);
    const cs = ss.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    ws = {
      view: ns.createView(),
      sampler: cs
    }, FJ.set(ss, ws)
  }
  return ws
}
const OJ = {
  tile: new WeakMap,
  reach: new WeakMap
};

function IJ(ss, ws) {
  let Gs = OJ[ws].get(ss);
  if (!Gs) {
    const us = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [ns, cs] = "tile" === ws ? ["sky-cells", "r32float"] : ["sky-cell-reach", rJ.g.reach.format];
    Gs = ss.createTexture({
      label: ns,
      size: [rJ.g.size, rJ.g.size],
      format: cs,
      usage: us
    }).createView(), OJ[ws].set(ss, Gs)
  }
  return Gs
}

function eJ(ss) {
  return IJ(ss, "tile")
}

function BJ(ss) {
  return IJ(ss, "reach")
}

function HJ(ss) {
  return `${ss.depth?"-depth":""}${ss.sunShadow?"-shadow":""}${ss.shadowMask?"-mask":""}${ss.sky?"-sky":""}${ss.noise?"-noise":""}${ss.cells?"-cells":""}${"reach"===ss.cells?"-reach":""}`
}

function TJ(ss) {
  let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${ss.depth||ws&&ss.shadowMask?"terrain-":""}shader-pack-inputs${HJ(ss)}`
}

function hJ(ss, ws) {
  let Gs = DJ.get(ss);
  Gs || (Gs = new Map, DJ.set(ss, Gs));
  const us = HJ(ws);
  let ns = Gs.get(us);
  if (!ns) {
    const cs = [{
      binding: Sw.c,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: Sw.h
      }
    }, {
      binding: Sw.H,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (ws.depth && cs.push({
        binding: Sw.w,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), ws.sunShadow && cs.push(... function() {
        const ss = GPUShaderStage.FRAGMENT,
          ws = Sw.A;
        return [{
          binding: ws.uniform,
          visibility: ss,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: ws.UU,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ws.special,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ws.volume,
          visibility: ss,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: ws.sampler,
          visibility: ss,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: ws.entities,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ws.entityGrids,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), ws.shadowMask && cs.push({
        binding: Sw.D,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), ws.sky && cs.push(... function() {
        const ss = GPUShaderStage.FRAGMENT,
          ws = Sw.y;
        return [{
          binding: ws.uniform,
          visibility: ss,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * bG.floats
          }
        }, {
          binding: ws.cube,
          visibility: ss,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: ws.sampler,
          visibility: ss,
          sampler: {
            type: "filtering"
          }
        }, ...sJ()]
      }()), ws.noise && cs.push(... function() {
        const ss = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: Sw.q.texture,
          visibility: ss,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: Sw.q.sampler,
          visibility: ss,
          sampler: {
            type: "filtering"
          }
        }]
      }()), ws.cells) {
      const ss = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      cs.push({
        binding: rJ.g.texture,
        visibility: ss,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === ws.cells && cs.push({
        binding: rJ.g.reach.texture,
        visibility: ss,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    ns = ss.createBindGroupLayout({
      label: TJ(ws),
      entries: cs
    }), Gs.set(us, ns)
  }
  return ns
}

function SJ(ss) {
  return hJ(ss, yJ)
}

function tJ(ss, ws) {
  if (!ws) return !1;
  const Gs = (0, tw.e)(ss);
  return !!Gs && Vu(Gs, ws)
}

function RJ(ss) {
  var ws;
  return !(null === (ws = (0, tw.e)(ss)) || void 0 === ws || !ws.sky)
}

function WJ(ss) {
  var ws;
  return !(null === (ws = (0, tw.e)(ss)) || void 0 === ws || !ws.noise)
}

function VJ(ss) {
  const ws = (0, tw.e)(ss);
  return null !== ws && void 0 !== ws && ws.skyCellReach ? "reach" : !(null === ws || void 0 === ws || !ws.skyCells) && "tile"
}

function LJ(ss, ws) {
  let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!Mn(ws)) return [];
  return [hJ(ss, {
    depth: Zn(ws.packVariant),
    sunShadow: tJ(ws.packVariant, Gs),
    shadowMask: us,
    sky: RJ(ws.packVariant),
    noise: WJ(ws.packVariant),
    cells: VJ(ws.packVariant)
  })]
}
class pJ {
  constructor(ss, ws) {
    let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = ss, this.sunShadow = Gs, this.sky = us, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(Sw.h), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = ss.createBuffer({
      label: "shader-pack-inputs",
      size: Sw.h,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const ns = (0, Sw.J)(ws);
    this.textures = ss.createBuffer({
      label: "shader-pack-textures",
      size: ns.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), ss.queue.writeBuffer(this.textures, 0, ns), this.bindGroup = ss.createBindGroup({
      label: "shader-pack-inputs",
      layout: SJ(ss),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: Sw.c,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: Sw.H,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(ss, ws, Gs) {
    (0, Sw.T)(this.data, {
      seconds: ss.seconds(),
      lit: Gs,
      renderOffset: ss.renderOffset(),
      sunDirection: ss.sunDirection(),
      eyePosition: ws,
      shadowDirection: ss.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(ss, ws) {
    var Gs;
    let us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      cs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const Ks = ws ? this.sunShadow : null;
    if ((ws || us) && !Ks) throw new Error("A shader pack program binds sun shadows on a page without them");
    const bs = ns ? this.sky : null;
    if (ns && !bs) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!ss && !Ks && !bs && !cs && !Es) return this.bindGroup;
    ss && this.depthView !== ss && (this.depthView = ss, this.forgetGroups((ss => ss.depth))), us && this.maskView !== us && (this.maskView = us, this.forgetGroups((ss => !!ss.shadowMask))), bs && this.skyVersion !== bs.version && (this.skyVersion = bs.version, this.forgetGroups((ss => !!ss.sky)));
    const os = (ss ? 1 : 0) | (Ks ? 2 : 0) | (us ? 4 : 0) | (bs ? 8 : 0) | (cs ? 16 : 0) | (Es ? 32 : 0) | ("reach" === Es ? 64 : 0);
    let Zs = null === (Gs = this.partsBindGroups[os]) || void 0 === Gs ? void 0 : Gs.group;
    if (!Zs) {
      const ws = {
          depth: !!ss,
          sunShadow: !!Ks,
          shadowMask: !!us,
          sky: ns,
          noise: cs,
          cells: Es
        },
        Gs = this.entries();
      if (ss && Gs.push({
          binding: Sw.w,
          resource: ss
        }), Ks && Gs.push(...Ks.entries()), us && Gs.push({
          binding: Sw.D,
          resource: us
        }), bs && Gs.push(...bs.entries()), cs) {
        const {
          view: ss,
          sampler: ws
        } = zJ(this.device);
        Gs.push({
          binding: Sw.q.texture,
          resource: ss
        }, {
          binding: Sw.q.sampler,
          resource: ws
        })
      }
      Es && Gs.push({
        binding: rJ.g.texture,
        resource: eJ(this.device)
      }), "reach" === Es && Gs.push({
        binding: rJ.g.reach.texture,
        resource: BJ(this.device)
      }), Zs = this.device.createBindGroup({
        label: TJ(ws, !0),
        layout: hJ(this.device, ws),
        entries: Gs
      }), this.partsBindGroups[os] = {
        parts: ws,
        group: Zs
      }
    }
    return Zs
  }
  forgetGroups(ss) {
    for (const [ws, Gs] of this.partsBindGroups.entries()) Gs && ss(Gs.parts) && (this.partsBindGroups[ws] = void 0)
  }
  bind(ss, ws) {
    let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    ss.setBindGroup(Sw.g, this.bindGroupFor(ws, Gs, us, ns, cs, Es))
  }
}
const vJ = {
  name: "earthSky",
  uniqueId: -1
};
class YJ {
  constructor(ss, ws, Gs) {
    this.meshes = ss, this.device = ws, this.resources = Gs, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new mJ, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0, this.readsStars = void 0, this.readsStars = function(ss) {
      var ws;
      return "arm" === (null === (ws = ss.adapterInfo) || void 0 === ws ? void 0 : ws.vendor)
    }(ws)
  }
  starsInSky() {
    return null !== null ? null : this.readsStars
  }
  foldedSkyProgram() {
    return this.packProgram(!0)
  }
  packProgram(ss) {
    const ws = ss ? "the shader pack's sky program reading the stars" : "the shader pack's sky program, so the sky draws without the pack",
      Gs = this.skyPackVariant,
      us = ss ? `${cE(Gs)}-fold` : cE(Gs),
      ns = this.meshes.programOnce(us, us, {
        ...yJ,
        noise: WJ(Gs),
        cells: VJ(Gs)
      }, ws, (() => EE(Gs, {
        fold: ss
      })));
    return ns && !ns.failed ? ns : null
  }
  packSkyProgram() {
    var ss;
    return null !== (ss = this.packProgram(!1)) && void 0 !== ss ? ss : this.plainEarthSky(!1)
  }
  plainEarthSky(ss) {
    return ss ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", EE(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", EE(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const ss = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(cE(this.skyPackVariant));
    return ss && !ss.failed ? ss.key : "earthSky"
  }
  pushEarthSky(ss, ws) {
    this.earthSkyLut ??= new uJ(this.device, this.resources);
    const Gs = this.meshes.lists.skyDraws[0],
      us = Gs && function(ss) {
        var ws;
        const Gs = ss.material.model,
          us = null === Gs || void 0 === Gs ? void 0 : Gs.reflectionTexture,
          ns = null === (ws = ss.unit) || void 0 === ws ? void 0 : ws.owner;
        if (null === Gs || void 0 === Gs || !Gs.stars || !us || "cube" !== us.source.kind || !us.source.luminance || us.invertZ || !ns) return !1;
        return function(ss) {
          for (let ws = 0; ws < 16; ws++)
            if (ss[ws] !== (ws % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(us.matrix) && ns.infiniteDistance && function(ss) {
          const ws = ss[0];
          return ws > 0 && ss[5] === ws && ss[10] === ws && 0 === ss[1] && 0 === ss[2] && 0 === ss[4] && 0 === ss[6] && 0 === ss[8] && 0 === ss[9]
        }(ns.getWorldMatrix().m) && !(Gs.fogEnabled && ns.applyFog)
      }(Gs) ? Gs : null;
    let ns = null;
    if (us) {
      const ss = us.material.model.reflectionTexture;
      ns = this.starsAt ??= {
        cube: ss,
        brightness: 0
      }, ns.cube = ss, ns.brightness = function(ss, ws) {
        var Gs, us;
        const ns = ss.material.model;
        return ns.reflectionTexture.level * ws * ns.alpha * (null !== (Gs = null === (us = ss.unit) || void 0 === us ? void 0 : us.owner.visibility) && void 0 !== Gs ? Gs : 1)
      }(us, ws)
    } else this.starsAt = null;
    if (0 !== this.skyPackVariant) return void this.pushPackSky(ss, us, ns);
    const cs = !!ns && ns.brightness > 0,
      Es = this.earthSkyDraw(this.plainEarthSky(cs), ss, ns);
    if (!Es) return;
    this.placeEarthSky(Es, ss);
    const Ks = this.meshes.compiling > 0 || !Es.inputs.pipeline;
    !cs && Ks ? this.standIn(Es, this.plainEarthSky(!0), ss, ns) : Ks && this.earthSkyStarless && this.standIn(Es, this.earthSkyStarless, ss, null), us && this.meshes.lists.skyDraws.shift(), Es.warms = us, this.meshes.lists.skyDraws.unshift(Es)
  }
  pushPackSky(ss, ws, Gs) {
    const us = this.packSkyProgram(),
      ns = us.program.material.slots.has(Oc),
      cs = "earthSky" !== us.kind && this.starsInSky(),
      Es = ws && cs ? this.foldedSkyProgram() : null;
    if (Es && Gs && Gs.brightness > 0 && this.pushFoldedSky(ss, Gs, us, Es, ns)) return;
    const Ks = ws && Gs.brightness > 0 && ns ? this.starsProgram(!1) : null,
      bs = Ks && this.earthSkyDraw(Ks, ss, Gs),
      os = this.earthSkyDraw(us, ss, null);
    if (!os) return;
    this.placeEarthSky(os, ss), Es && (os.warms = this.earthSkyDraw(Es, ss, null));
    const Zs = bs && this.earthSkyDraw(us, ss, null, !0);
    Zs && (Zs.slotOffset = bs.slotOffset = os.slotOffset, Zs.whileCompiling = os, Zs.needs = bs, bs.whileCompiling = ws, bs.needs = Zs, this.meshes.lists.skyDraws[0] = bs), this.meshes.lists.skyDraws.unshift(Zs || os), ns && this.pushSkyBodyCover(ss, us, Zs ? bs : null, Gs, cs)
  }
  pushFoldedSky(ss, ws, Gs, us, ns) {
    const cs = this.earthSkyDraw(us, ss, ws);
    if (!cs) return !1;
    this.placeEarthSky(cs, ss), (this.meshes.compiling > 0 || !cs.inputs.pipeline) && this.standIn(cs, Gs, ss, null);
    const Es = this.meshes.lists.skyDraws;
    return Es.shift(), Es.unshift(cs), ns && this.pushSkyBodyCover(ss, us, null, ws, !0), !0
  }
  pushSkyBodyCover(ss, ws, Gs, us, ns) {
    const cs = this.skyBodyCover,
      Es = this.meshes.lists.skyDraws,
      Ks = cs.IU(Es, this.meshes.meshSlots.data, this.meshes.view),
      bs = cs.sighted;
    if (!bs && !us) return;
    if (this.coverProgram(ws), !Ks) {
      if (bs && (cs.ahead = !0, cs.warming("ahead", ws, bs))) {
        if (cs.warmDraw(this.bodyCoverDraw(bs, bs.program, 2)), this.ringedProgram(bs)) {
          const Es = this.coverDraws(ss, ws, Gs, us, bs);
          cs.warm(Gs ? Es : [Es[0], Es[2], Es[3]]), this.warmOther(ss, ws, Gs, ns)
        }
        Gs || this.warmDusk(ss, ws, ns)
      }
      return
    }
    const os = null !== Gs && cs.opaque,
      Zs = cs.warming(os ? "once" : Gs ? "pass" : "day", ws, Ks);
    if (os) {
      const ns = this.bodyCoverDraw(Ks, Ks.program, 2);
      return void(ns && (ns.count = 6, cs.setNight(Es, Gs, Ks, ns), Zs && this.ringedProgram(Ks) && (cs.warm(this.coverDraws(ss, ws, Gs, us, Ks)), this.warmCoverGate(ss, ws, Gs))))
    }
    const Us = this.coverDraws(ss, ws, Gs, us, Ks),
      Ps = Us[0],
      xs = Us[1],
      qs = Us[2],
      ks = Us[3];
    Ps && qs && ks && (xs || !Gs) && (Ps.slotOffset = Es[0].slotOffset, xs && (xs.slotOffset = Ps.slotOffset), cs.set(Es, Ps, Gs, xs, Ks, qs, ks), Zs && (cs.warmDraw(this.bodyCoverDraw(Ks, Ks.program, 2)), this.warmOther(ss, ws, Gs, ns))), Zs && !Gs && (cs.ahead ||= !this.ringedProgram(Ks), this.warmDusk(ss, ws, ns))
  }
  warmOther(ss, ws, Gs, us) {
    if (!us) return void this.warmCoverGate(ss, ws, Gs);
    const ns = aJ(ws) ? this.packProgram(!1) : this.foldedSkyProgram();
    if (!ns) return void this.warmCoverGate(ss, ws, Gs);
    const cs = this.coverProgram(ns);
    this.skyBodyCover.warmDraw(cs && this.earthSkyDraw(cs, ss, null, !1, this.skyBodyCover.cone.screen)), this.coverProgram(ws)
  }
  warmCoverGate(ss, ws, Gs) {
    const us = this.coverProgram(ws);
    this.skyBodyCover.warmDraw(us && this.earthSkyDraw(us, ss, null, null === Gs, this.skyBodyCover.cone.screen))
  }
  warmDusk(ss, ws, Gs) {
    const us = this.skyBodyCover;
    if (Gs && aJ(ws)) return;
    const ns = Gs ? this.foldedSkyProgram() : null;
    ns ? us.warmDraw(this.earthSkyDraw(ns, ss, null), us.dusk) : (us.warmDraw(this.earthSkyDraw(this.starsProgram(!1), ss, null), us.dusk), us.warmDraw(this.earthSkyDraw(this.starsProgram(!0), ss, null, !1, us.cone.screen), us.dusk), us.warmDraw(this.earthSkyDraw(ws, ss, null, !0), us.dusk))
  }
  coverDraws(ss, ws, Gs, us, ns) {
    const cs = this.coverProgram(ws),
      Es = this.skyBodyCover.cone.screen,
      Ks = this.coverMade;
    Ks[0] = cs && this.earthSkyDraw(cs, ss, null, null !== Gs, Es), Ks[1] = Gs && this.earthSkyDraw(this.starsProgram(!0), ss, us, !1, Es);
    const bs = this.ringedProgram(ns);
    return Ks[2] = bs && this.bodyCoverDraw(ns, bs, 0), Ks[3] = bs && Ks[2] && this.bodyCoverDraw(ns, bs, 1), Ks
  }
  coverProgram(ss) {
    var ws;
    if ((null === (ws = this.covered) || void 0 === ws ? void 0 : ws[0]) !== ss) {
      const ws = this.meshes.programOnce(`${ss.key}-cover`, `${ss.key}-cover`, ss.packParts, "the sky's cover of the sun and moon", (() => EE(this.skyPackVariant, {
        cover: !0,
        fold: aJ(ss)
      })));
      this.covered = [ss, ws], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(ss) {
    return ss ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", JE(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", JE(), "earthSky")
  }
  ringedProgram(ss) {
    const ws = this.ringedPrograms.get(ss.program);
    if (void 0 !== ws) return ws;
    const Gs = this.meshes.drawDefines.drawStates.get(ss.unit);
    if (!Gs) return null;
    const us = Gs.defines,
      ns = {
        ...us,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      cs = us.ALPHABLEND && !(us.ALPHATEST || us.VERTEXCOLOR || us.INSTANCES || us.PREMULTIPLYALPHA) ? this.meshes.programWithModel(Gs.model, ns, QE(kE(ns))) : null;
    return this.ringedPrograms.set(ss.program, cs), cs
  }
  bodyCoverDraw(ss, ws, Gs) {
    const us = this.skyBodyCover.geometry,
      ns = ss.material.model,
      cs = this.meshes.modelInstance(ns, ws),
      Es = cs.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(ss.unit.owner.RY(), cs, ns, this.meshes.view),
      Ks = 1 === Gs ? this.skyBodyCover.secondKey(cs) : cs,
      bs = this.meshes.bindMaterial(cs, Es) && this.meshes.vertexInputs(Ks, us, "skyBodyCover", ws, us),
      os = this.resources.modelIndex(us),
      Zs = this.resources.gpuBuffer(os);
    if (!bs || !Zs) return null;
    const Us = this.meshes.makeDraw(ws, bs, function(ss) {
      let ws = lJ.get(ss);
      if (!ws) {
        const Gs = MJ("dst-alpha", "one-minus-dst-alpha");
        ws = [{
          ...ss,
          key: `${ss.key}|cover-body1`,
          blend: MJ("zero", "one"),
          blendAlpha: MJ("zero", "src-alpha")
        }, {
          ...ss,
          key: `${ss.key}|cover-body2`,
          blend: Gs,
          blendAlpha: MJ("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...ss,
          key: `${ss.key}|cover-night`,
          blend: Gs,
          blendAlpha: MJ("zero", "zero"),
          canvasAlphaOne: !0
        }], lJ.set(ss, ws)
      }
      return ws
    }(ss.state)[Gs], cs, 1);
    return Us.indexBuffer = Zs, Us.indexFormat = this.resources.indexFormat(os), Us.count = 30, Us.slotOffset = ss.slotOffset, Us
  }
  placeEarthSky(ss, ws) {
    this.earthSkyLut.update(ss.material.data, ss.material.buffer);
    const Gs = NE(ws, this.meshes.view);
    ss.slotOffset = this.meshes.writeMeshSlot(Gs, 1), ss.whileCompiling = null, ss.warms = null
  }
  standIn(ss, ws, Gs, us) {
    const ns = ws === ss.program ? null : this.earthSkyDraw(ws, Gs, us);
    ns && (ns.slotOffset = ss.slotOffset, ns.whileCompiling = ns.needs = ns.warms = null, ss.whileCompiling = ns)
  }
  earthSkyDraw(ss, ws, Gs) {
    let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const cs = us ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let Es = cs.get(ss);
    if (Es || (Es = this.meshes.newMaterialInstance(vJ, null, ss), Es.ubo.setTexture(dc.name, this.earthSkyLut.handle), cs.set(ss, Es)), aE(Es.ubo, ws, this.meshes.view), ns && Es.ubo.updateFloatsFrom(Bc, ns, 0, 8), "earthSky" === ss.kind) Es.ubo.updateFloat("stars", Gs ? Gs.brightness : 0), Es.ubo.setTexture(yc.name, Gs ? Gs.cube : this.noStarsCube());
    else if (fE(Es.ubo, this.meshes.view), Es.ubo.updateFloat(Oc, us ? 1 : 0), aJ(ss)) {
      const ss = null !== Gs && void 0 !== Gs ? Gs : this.starsAt;
      Es.ubo.updateFloat("stars", ss ? ss.brightness : 0), Es.ubo.setTexture(yc.name, ss ? ss.cube : this.noStarsCube())
    }
    const Ks = this.meshes.vertexInputs(Es, vJ, "earthSky", ss, null);
    if (ss.failed || !Ks || !this.meshes.bindMaterial(Es, !1)) return null;
    let bs = Ks.state;
    if (!bs)
      if (bs = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), ss === this.earthSkyStarsOnly || ss === this.earthSkyStarsCover) {
        const {
          color: ws,
          alpha: Gs
        } = ss === this.earthSkyStarsOnly ? KE : CJ;
        bs = {
          ...bs,
          key: `${bs.key}|stars`,
          blend: ws,
          blendAlpha: Gs
        }
      } else us && (bs = {
        ...bs,
        key: `${bs.key}|open`,
        gateOpen: !0
      });
    const os = this.meshes.makeDraw(ss, Ks, bs, Es, 1);
    return os.count = mc.length, os
  }
  noStarsCube() {
    if (!this.noStars) {
      const ss = "earth-sky-no-stars",
        ws = this.device.createTexture({
          label: ss,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: ws.createView({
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

function aJ(ss) {
  return ss.program.material.slots.has("stars")
}
const fJ = "sky-cells",
  NJ = new WeakMap;

function XJ(ss, ws) {
  return ss.createBindGroupLayout({
    label: fJ,
    entries: ws
  })
}
class AJ {
  constructor(ss) {
    this.device = ss, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const ws = GPUShaderStage.COMPUTE,
      {
        out: Gs
      } = rJ.g.bindings,
      us = XJ(ss, [{
        binding: Gs,
        visibility: ws,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      ns = XJ(ss, [{
        binding: Sw.c,
        visibility: ws,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: Sw.q.texture,
        visibility: ws,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: Sw.q.sampler,
        visibility: ws,
        sampler: {
          type: "filtering"
        }
      }]),
      cs = XJ(ss, []);
    this.layout = ss.createPipelineLayout({
      label: fJ,
      bindGroupLayouts: [us, cs, cs, ns]
    });
    const Es = ss.createBuffer({
        label: fJ,
        size: Sw.h,
        usage: GPUBufferUsage.UNIFORM
      }),
      Ks = zJ(ss);
    this.groups = {
      own: ss.createBindGroup({
        label: fJ,
        layout: us,
        entries: [{
          binding: Gs,
          resource: eJ(ss)
        }]
      }),
      empty: ss.createBindGroup({
        label: fJ,
        layout: cs,
        entries: []
      }),
      pack: ss.createBindGroup({
        label: fJ,
        layout: ns,
        entries: [{
          binding: Sw.c,
          resource: {
            buffer: Es
          }
        }, {
          binding: Sw.q.texture,
          resource: Ks.view
        }, {
          binding: Sw.q.sampler,
          resource: Ks.sampler
        }]
      })
    }
  }
  update(ss) {
    var ws, Gs;
    const us = null !== (ws = null === ss || void 0 === ss ? void 0 : ss.skyCellsCodeId()) && void 0 !== ws ? ws : 0;
    this.readsReach = 0 !== us && !0 === (null === ss || void 0 === ss ? void 0 : ss.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), us !== this.codeId && (this.codeId = us, this.pipeline = null, this.failed = !1, 0 === us || this.baked || this.build(us));
    const ns = this.baked ? null : this.pipeline;
    (ns || (this.baked || this.failed) && this.reachDue && null !== (Gs = this.reach) && void 0 !== Gs && Gs.pipeline) && this.submit(ns), NJ.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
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
    var ws;
    const {
      own: Gs,
      empty: us,
      pack: ns
    } = this.groups, cs = this.device.createCommandEncoder({
      label: fJ
    }), Es = cs.beginComputePass({
      label: fJ
    });
    ss && (Es.setPipeline(ss), Es.setBindGroup(0, Gs), Es.setBindGroup(1, us), Es.setBindGroup(2, us), Es.setBindGroup(Sw.g, ns), Es.dispatchWorkgroups(rJ.g.workgroups, rJ.g.workgroups), this.tile = this.codeId);
    const Ks = this.reachDue ? null === (ws = this.reach) || void 0 === ws ? void 0 : ws.pipeline : null;
    Ks && (Es.setPipeline(Ks), Es.setBindGroup(0, this.reach.group), Es.dispatchWorkgroups(rJ.g.reach.workgroups, rJ.g.reach.workgroups), this.reached = this.tile), Es.end(), this.device.queue.submit([cs.finish()])
  }
  build(ss) {
    const ws = (0, tw.e)(ss).code,
      Gs = this.device.createShaderModule({
        label: fJ,
        code: (0, Sw.M)() + ws + rJ.b
      }),
      us = rJ.g.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${fJ}-${us}`,
      layout: this.layout,
      compute: {
        module: Gs,
        entryPoint: us
      }
    }).then((ws => {
      this.codeId === ss && (this.pipeline = ws)
    }), (ws => {
      this.codeId === ss && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", ws), Uw(this.device, "mesh", fJ, ws))
    }))
  }
  buildReach() {
    const {
      bindings: ss,
      entry: ws
    } = rJ.g.reach, Gs = GPUShaderStage.COMPUTE, us = XJ(this.device, [{
      binding: ss.values,
      visibility: Gs,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: ss.out,
      visibility: Gs,
      storageTexture: {
        access: "write-only",
        format: rJ.g.reach.format
      }
    }]), ns = [{
      binding: ss.values,
      resource: eJ(this.device)
    }, {
      binding: ss.out,
      resource: BJ(this.device)
    }], cs = {
      group: this.device.createBindGroup({
        label: fJ,
        layout: us,
        entries: ns
      }),
      pipeline: null,
      failed: !1
    }, Es = this.device.createShaderModule({
      label: `${fJ}-reach`,
      code: rJ.f
    }), Ks = this.device.createPipelineLayout({
      label: `${fJ}-reach`,
      bindGroupLayouts: [us]
    });
    return this.device.createComputePipelineAsync({
      label: `${fJ}-${ws}`,
      layout: Ks,
      compute: {
        module: Es,
        entryPoint: ws
      }
    }).then((ss => {
      cs.pipeline = ss
    }), (ss => {
      cs.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", ss), Uw(this.device, "mesh", `${fJ}-reach`, ss)
    })), cs
  }
}
const dJ = 64;
class iJ {
  constructor(ss, ws, Gs, us) {
    this.device = ss, this.layout = ws, this.frameBuffer = Gs, this.label = us, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(ss) {
    if (ss * dJ <= this.data.length) return !1;
    let ws = 2 * this.data.length;
    for (; ss * dJ > ws;) ws *= 2;
    const Gs = new Float32Array(ws);
    return Gs.set(this.data), this.data = Gs, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(ss, ws, Gs) {
    let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const ns = this.data,
      cs = ss * dJ;
    let Es = ns[cs + 16] !== Gs;
    for (let Ks = 0; Ks < 16 && !Es; Ks++) Es = ns[cs + Ks] !== ws[us + Ks];
    if (Es) {
      for (let ss = 0; ss < 16; ss++) ns[cs + ss] = ws[us + ss];
      ns[cs + 16] = Gs
    }
    return Es
  }
  upload(ss, ws) {
    this.device.queue.writeBuffer(this.buffer, ss * Xn, this.data, ss * dJ, (ws - ss) * dJ)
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

function sK(ss) {
  return ss.gpu[Os.e.lite] ??= ss.materials.map(((ws, Gs) => ({
    parts: ss,
    range: Gs,
    owner: ss.owner
  })))
}

function wK(ss) {
  var ws, Gs, us;
  return null !== (ws = null !== (Gs = null === (us = ss.parts.materials[ss.range]) || void 0 === us ? void 0 : us.mirror) && void 0 !== Gs ? Gs : ss.owner.material) && void 0 !== ws ? ws : null
}
const GK = ["opaque", "alphaTest", "transparent", "text"];

function uK(ss) {
  for (const ws of GK) ss[ws].units.length = 0, ss[ws].rows.length = 0
}
class nK {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, Tw.b)("Lite: ")
  }
  attach(ss, ws) {
    this.model = ss, this.mirror = ws
  }
  get worlds() {
    return this.model.nodes.Xo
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
    for (const [ws, Gs] of this.groups)
      for (const us of GK)
        for (const ns of Gs[us].units) ss(ns.owner, "text" === us ? "transparent" : us, ws)
  }
  select(ss, ws) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(uK);
    const {
      model: Gs,
      mirror: us
    } = this;
    if (!Gs || !us || !ss) return;
    this.rows.length < Gs.nodes.capacity && (this.rows = new Int32Array(Gs.nodes.capacity));
    const ns = this.rows,
      cs = Gs.meshes;
    for (let Ks = 0; Ks < cs.looseCount; Ks++) {
      const ss = cs.loose[Ks],
        Gs = us.nodes[ss];
      Gs && !Gs.isBlocked && Gs.isEnabled() && !Gs.Ro.hasAZeroComponent && cs.selects(ss, ws.frustum) && (this.activate(Gs, ss), this.selectedCount++)
    }
    const Es = cs.selectTextPlanes(ws.frustum, ns);
    for (let Ks = 0; Ks < Es; Ks++) {
      const ws = ns[Ks],
        cs = us.nodes[ws],
        Es = Gs.meshes.parts[ws];
      if (!cs.isVisible || !(cs.visibility > 0) || 0 === (cs.layerMask & ss.layerMask) || !Es) continue;
      const bs = this.groupOf(Gs.meshes.layer[ws]).text;
      for (const ss of sK(Es)) bs.units.push(ss), bs.rows.push(ws);
      this.selectedCount++
    }
  }
  instanceBatch(ss) {
    const ws = this.batchOf(ss);
    return ws.dispatched || (ws.dispatched = ws.renderSelf = !0, ws.row = this.rowOf(ss)), ws
  }
  rowOf(ss) {
    return ss.row
  }
  activate(ss, ws) {
    if (!ss.kN) {
      const Gs = ss;
      if (Gs.Abs) {
        const ss = this.batchOf(Gs);
        ss.dispatched = !0, ss.renderSelf = !0, ss.row = ws
      }
      return void this.dispatch(Gs, ws, ws)
    }
    const Gs = ss,
      us = Gs.dbs;
    if (us._getWorldMatrixDeterminant() >= 0 !== Gs._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${us.name}`, `A mirrored InstancedMesh of ${us.name} is not drawn yet`);
    const ns = this.batchOf(us);
    ns.instances.push(Gs), ns.rows.push(ws), ns.dispatched || (ns.dispatched = !0, this.dispatch(us, ws, this.rowOf(us)))
  }
  batchOf(ss) {
    let ws = this.batches.get(ss);
    return ws || (ws = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(ss, ws)), ws.frame !== this.frame && (ws.frame = this.frame, ws.dispatched = !1, ws.renderSelf = !1, ws.instances.length = 0, ws.rows.length = 0), ws
  }
  dispatch(ss, ws, Gs) {
    const {
      layer: us,
      parts: ns
    } = this.model.meshes;
    if (!ns[ws]) return;
    const cs = this.groupOf(us[ws]),
      Es = ss;
    for (const Ks of sK(ns[ws])) {
      const ss = wK(Ks);
      if (!ss) continue;
      const ws = ss.needAlphaBlendingForMesh(Es) ? cs.transparent : ss.needAlphaTestingForMesh(Es) ? cs.alphaTest : cs.opaque;
      ws.units.push(Ks), ws.rows.push(Gs)
    }
  }
  groupOf(ss) {
    let ws = this.groups.get(ss);
    return ws || (ws = {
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
    }, this.groups.set(ss, ws)), ws
  }
}

function cK(ss) {
  ss.opaque.length = 0, ss.transparent.length = 0
}
class EK {
  constructor() {
    this.held = new Map, this.enabled = [], this.groups = new Map, this.Uo = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(ss) {
    if (this.held.has(ss)) return;
    const ws = {
      mesh: ss,
      observer: ss.onEffectiveEnabledStateChangedObservable.add((ss => {
        this.Rm(ws, ss)
      })),
      index: -1,
      steady: null
    };
    this.held.set(ss, ws), this.Rm(ws, ss.isEnabled())
  }
  remove(ss) {
    const ws = this.held.get(ss);
    ws && (ws.observer.remove(!0), this.Rm(ws, !1), this.held.delete(ss))
  }
  dropSteady() {
    for (const ss of this.held.values()) ss.steady = null
  }
  base(ss) {
    return this.held.get(ss)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      held: this.held.size
    }
  }
  forEachSelected(ss) {
    for (const [ws, Gs] of this.groups) {
      for (const us of Gs.opaque) ss(us.owner, "opaque", ws);
      for (const us of Gs.transparent) ss(us.owner, "transparent", ws)
    }
    for (const ws of this.Uo) ss(ws.mesh, "opaque", 0)
  }
  group(ss) {
    return this.groups.get(ss)
  }
  forEachGroup(ss) {
    this.groups.forEach(ss)
  }
  select(ss, ws) {
    if (this.drawn = 0, this.selected = 0, this.Uo.length = 0, this.groups.forEach(cK), !ss) return;
    const Gs = this.enabled;
    for (let us = 0; us < Gs.length; us++) {
      const ns = Gs[us];
      if (ns.steady && ws(ns, ss)) {
        this.selected++, this.Uo.push(ns);
        continue
      }
      const cs = ns.mesh;
      if (cs.isBlocked || cs.Ro.hasAZeroComponent) continue;
      if (!cs.isVisible || cs.visibility <= 0 || 0 === (cs.layerMask & ss.layerMask)) continue;
      if (cs.Abs) {
        this.warned.has(cs.name) || (this.warned.add(cs.name), console.warn(`Lite: thin instance base ${cs.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: Es
      } = cs;
      if (!Es) continue;
      cs.computeWorldMatrix(), this.selected++;
      const Ks = this.listsFor(cs.renderingGroupId);
      for (const ss of sK(Es)) {
        const ws = wK(ss);
        ws && (ws.needAlphaBlendingForMesh(cs) ? Ks.transparent.push(ss) : Ks.opaque.push(ss))
      }
    }
  }
  Rm(ss, ws) {
    if (ws === ss.index >= 0) return;
    ss.steady = null;
    const Gs = this.enabled;
    if (ws) ss.index = Gs.length, Gs.push(ss);
    else {
      const ws = Gs.pop();
      ws !== ss && (Gs[ss.index] = ws, ws.index = ss.index), ss.index = -1
    }
  }
  listsFor(ss) {
    let ws = this.groups.get(ss);
    return ws || (ws = {
      opaque: [],
      transparent: []
    }, this.groups.set(ss, ws)), ws
  }
}
var JK = Gs(43855);
class KK {
  constructor() {
    this.bundle = null, this.stale = !0, this.held = new Set
  }
}
class jK {
  constructor(ss, ws, Gs) {
    this.device = ss, this.slots = ws, this.host = Gs, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new KK, this.cL = new KK, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new jE, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = ss => {
      ss.seen !== this.frame && (ss.draw && (ss.draw = null, this.args[5 * ss.slot + 1] = 0, this.argsDirty = !0, this.cL.stale ||= ss.cL), this.frame - ss.seen > 120 && (this.records.delete(ss.unit), this.freeSlots.push(ss.slot), ss.recorded && (this.bundleOf(ss).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(ss) {
      var ws, Gs;
      let us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (ws = null === (Gs = globalThis.navigator) || void 0 === Gs ? void 0 : Gs.userAgent) && void 0 !== ws ? ws : "";
      const ns = ss.adapterInfo;
      return "intel" === (null === ns || void 0 === ns ? void 0 : ns.vendor) && "gen-12lp" === ns.architecture && us.includes("Windows")
    }(ss), (0, JK.N)(this.direct)
  }
  lF() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, JK.N)(this.directThisFrame)
  }
  add(ss, ws, Gs, us) {
    let ns = this.records.get(ss);
    return ns || (ns = this.createRecord(ss), this.records.set(ss, ns)), ns.recorded && oK(ns, ws) || (this.bundleOf(ns).stale = !0), this.place(ns, ws, Gs, us), ns
  }
  bundleOf(ss) {
    return ss.cL ? this.cL : this.main
  }
  addAgain(ss, ws, Gs, us) {
    ss.recorded || (this.bundleOf(ss).stale = !0), this.place(ss, ws, Gs, us)
  }
  place(ss, ws, Gs, us) {
    ss.seen = this.frame, ss.cL && null === ss.draw && (this.cL.stale = !0), ss.draw = ws, this.drawn++, Gs && this.slots.write(ss.slot, Gs, us) && (this.slotsFrom = Math.min(this.slotsFrom, ss.slot), this.slotsTo = Math.max(this.slotsTo, ss.slot));
    const ns = this.args,
      cs = 5 * ss.slot;
    ns[cs] === ws.count && ns[cs + 1] === ws.instances && ns[cs + 2] === ws.first || (ns[cs] = ws.count, ns[cs + 1] = ws.instances, ns[cs + 2] = ws.first, this.argsDirty = !0, this.cL.stale ||= ss.cL)
  }
  ho() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(ss) {
    for (const ws of this.records.values()) ws.draw && ws.seen === this.frame && !ws.cL && ss(ws.draw, this.slots.data, ws.slot * Xn / 4)
  }
  resourceDestroyed(ss) {
    this.main.stale ||= this.main.held.has(ss), this.cL.stale ||= this.cL.held.has(ss)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.cL.stale = !0
  }
  execute(ss, ws, Gs) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(ss, ws, Gs, "direct"), this.drawn;
    const us = this.host.sceneGroup(ws);
    if (!us) return this.main.bundle = null, this.cL.bundle = null, this.recordedSceneGroup = null, this.encode(ss, ws, Gs, "direct"), this.drawn;
    this.recordedTarget === Gs && this.recordedSceneGroup === us || (this.recordedTarget = Gs, this.recordedSceneGroup = us, this.main.stale = !0, this.cL.stale = !0);
    const ns = this.main,
      cs = this.cL;
    let Es = !1;
    !ns.stale && ns.bundle || (ns.bundle = this.record(ws, Gs, us, "indirect"), Es = !0);
    const Ks = (0, JK.m)();
    return (cs.stale || this.rangedEpoch !== Ks) && (this.rangedEpoch = Ks, cs.bundle = this.drawsRanged() ? this.record(ws, Gs, us, "cL") : this.noRangedBundle(), Es = !0), Es && (this.bundles = cs.bundle ? [ns.bundle, cs.bundle] : [ns.bundle]), ss.executeBundles(this.bundles), ss.setBindGroup(0, us), this.drawn
  }
  record(ss, ws, Gs, us) {
    const ns = this.device.createRenderBundleEncoder({
      label: "cL" === us ? "thin-bases-ranged" : "thin-bases",
      colorFormats: ss._colorFormat ? [ss._colorFormat] : [],
      depthStencilFormat: ss._depthStencilFormat,
      sampleCount: ss._sampleCount
    });
    return ns.setBindGroup(0, Gs), this.encode(ns, ss, ws, us), ns.finish()
  }
  noRangedBundle() {
    for (const ss of this.records.values()) ss.cL && (ss.recorded = !1);
    return this.cL.held.clear(), this.cL.stale = !1, null
  }
  drawsRanged() {
    for (const ss of this.records.values())
      if (ss.cL && ss.draw) return !0;
    return !1
  }
  encode(ss, ws, Gs, us) {
    const ns = [];
    for (const bs of this.records.values()) "direct" !== us && bs.cL !== ("cL" === us) || (bs.recorded = !1, bs.draw && ns.push(bs));
    ns.sort(ZK);
    const cs = "direct" === us ? null : "cL" === us ? this.cL : this.main;
    null === cs || void 0 === cs || cs.held.clear(), this.binder.reset();
    let Es = !1;
    for (const bs of ns) {
      var Ks;
      const ns = bs.draw,
        os = this.host.pipelineFor(ns, ws, Gs);
      if (!os) {
        this.host.pipelineCompiling(ns, Gs) ? Es = !0 : cs && this.keep(bs, ns, cs.held);
        continue
      }
      let Zs;
      if (bs.cL && "indirect" !== us) {
        const ss = bs.unit.owner;
        Zs = "direct" === us && (0, JK.x)(ss) || (0, JK.q)(ss) || void 0
      }
      if (cs && this.keep(bs, ns, cs.held), 0 === (null === (Ks = Zs) || void 0 === Ks ? void 0 : Ks.count)) continue;
      this.binder.bind(ss, ns, os, this.slots.bindGroup, bs.slot * Xn);
      const Us = 5 * bs.slot;
      if ("indirect" === us) {
        ns.indexBuffer ? ss.drawIndexedIndirect(this.argsBuffer, 4 * Us) : ss.drawIndirect(this.argsBuffer, 4 * Us);
        continue
      }
      const Ps = this.args;
      Zs ? bK(ss, null !== ns.indexBuffer, Ps, Us, Zs) : ns.indexBuffer ? ss.drawIndexed(Ps[Us], Ps[Us + 1], Ps[Us + 2], 0, 0) : ss.draw(Ps[Us], Ps[Us + 1], Ps[Us + 2], 0)
    }
    cs && (cs.stale = Es)
  }
  keep(ss, ws, Gs) {
    ss.recorded = !0, ss.pipelineKey = ws.pipelineKey, ss.materialGroup = ws.material.bindGroup, ss.vertexBuffers.length = 0, ss.vertexBuffers.push(...ws.vertexBuffers), ss.vertexOffsets = ws.vertexOffsets, ss.indexBuffer = ws.indexBuffer, ss.indexFormat = ws.indexFormat;
    for (const us of ws.vertexBuffers) Gs.add(us);
    ws.indexBuffer && Gs.add(ws.indexBuffer), Gs.add(ws.material.buffer);
    for (const us of ws.material.bound) us && Gs.add(us)
  }
  createRecord(ss) {
    let ws = this.freeSlots.pop();
    return void 0 === ws && (ws = this.slotCount++, this.grow()), {
      unit: ss,
      slot: ws,
      cL: void 0 !== (0, JK.q)(ss.owner),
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
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.cL.stale = !0), 5 * this.slotCount > this.args.length) {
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

function bK(ss, ws, Gs, us, ns) {
  const cs = Gs[us + 1],
    Es = ns.data;
  for (let Ks = 0; Ks < ns.count; Ks++) {
    const ns = Math.min(Es[2 * Ks], cs),
      bs = Math.min(Es[2 * Ks + 1], cs - ns);
    0 !== bs && (ws ? ss.drawIndexed(Gs[us], bs, Gs[us + 2], 0, ns) : ss.draw(Gs[us], bs, Gs[us + 2], ns))
  }
}

function oK(ss, ws) {
  if (ss.pipelineKey !== ws.pipelineKey || ss.materialGroup !== ws.material.bindGroup || ss.indexBuffer !== ws.indexBuffer || ss.indexFormat !== ws.indexFormat || ss.vertexOffsets !== ws.vertexOffsets || ss.vertexBuffers.length !== ws.vertexBuffers.length) return !1;
  for (let Gs = 0; Gs < ss.vertexBuffers.length; Gs++)
    if (ss.vertexBuffers[Gs] !== ws.vertexBuffers[Gs]) return !1;
  return !0
}

function ZK(ss, ws) {
  return oE(ss.draw, ws.draw)
}

function UK(ss, ws, Gs) {
  if (ss.gpuVersion === ws.gpuBuffersVersion) return !0;
  let us;
  do {
    if (us = ws.gpuBuffersVersion, !PK(ss, ws, Gs)) return !1
  } while (ws.gpuBuffersVersion !== us);
  return ss.gpuVersion = us, ss.fitInstances = 0, !0
}

function PK(ss, ws, Gs) {
  let us = null;
  for (let cs = 0; cs < ss.slotData.length; cs++) {
    var ns;
    const Es = ss.slotData[cs],
      Ks = Es ? ws.gpuBuffer(Es) : Gs;
    if (!Ks) return !1;
    Es && ss.layout.instanceEnds[cs] < 0 && ws.cover(Es, Number.POSITIVE_INFINITY), ss.buffers[cs] = Ks;
    const bs = ss.YV[cs] + (Es ? ws.gpuOffset(Es) : 0);
    bs !== (null !== (ns = us) && void 0 !== ns ? ns : ss.offsets)[cs] && (us ??= ss.offsets.slice(), us[cs] = bs), ss.ends[cs] = Es ? ws.gpuEnd(Es) : Ks.size
  }
  return us && (ss.offsets = us), !0
}

function xK(ss, ws, Gs, us) {
  if (ws <= ss.fitInstances) return null;
  const {
    layout: ns,
    ends: cs,
    offsets: Es,
    slotData: Ks,
    YV: bs
  } = ss;
  let os = !1;
  for (let Zs = 0; Zs < ns.buffers.length; Zs++) {
    const ss = ns.instanceEnds[Zs];
    if (ss < 0) continue;
    const us = (ws - 1) * ns.buffers[Zs].arrayStride + ss;
    if (cs[Zs] - Es[Zs] < us) return {
      index: Zs,
      needed: us
    };
    const Us = Ks[Zs];
    Us && Gs.cover(Us, bs[Zs] + us) && (os = !0)
  }
  return os && UK(ss, Gs, us), ss.fitInstances = ws, null
}
var qK = Gs(41814),
  kK = Gs(41839);
const QK = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  MK = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  lK = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  CK = "atlasIdxIn",
  mK = `((vertexInputs.aPackedLightLevels >> 16u) | ${Hw.e.placed}u)`,
  gK = "u32(vertexInputs.aShaderPackItem.x)",
  rK = `${Hw.e.lifeform}u`;

function DK(ss) {
  return "item" === ss.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const yK = "bloxdSpEnchant",
  FK = "floor(finalWorld[3].xyz)";

function zK(ss, ws, Gs) {
  return "placed" === ws.kind && ss.reads[Gs].includes("bloxdFragmentBlockPosition")
}

function OK(ss, ws) {
  let [Gs, us] = ss;
  return Gs === ws.point && us === ws.code
}

function IK(ss, ws) {
  var Gs;
  return null === (Gs = ss.find((ss => ss[ws]))) || void 0 === Gs ? void 0 : Gs[ws]
}

function eK(ss, ws) {
  const Gs = IK(ss, "texture"),
    us = IK(ss, "enchantTier"),
    ns = IK(ss, "glow"),
    cs = IK(ss, "overlay"),
    Es = cs ? ws.filter((ss => OK(ss, cs))).length : 0;
  return cs && 1 === Es ? {
    texture: Gs,
    overlay: cs,
    enchantTier: us,
    glow: ns
  } : {
    texture: Gs,
    enchantTier: us,
    glow: ns
  }
}

function BK(ss) {
  if ("item" === ss.kind) {
    return {
      vertexFlags: `(${gK} & 0xffffu)`,
      varying: "vPackItem",
      value: gK,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return ss.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: mK,
    varying: "vPackFlags",
    value: mK,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function HK(ss) {
  return "lifeform" === ss.kind ? rK : "0u"
}

function TK(ss) {
  return !!ss.BLOXD_PLUGIN_ENCHANTMENT
}

function hK(ss, ws) {
  const {
    enchantTier: Gs
  } = ws;
  return Gs && TK(ws.defines) && "lifeform" === ws.kind && LK(ss, "enchantTier") ? Gs : null
}

function SK(ss, ws) {
  return TK(ws.defines) && LK(ss, "enchantSpeed")
}

function tK(ss) {
  const {
    overlay: ws,
    defines: Gs
  } = ss;
  if (!ws || !Gs.DIFFUSE) return null;
  const us = Gs.VERTEXCOLOR || Gs.INSTANCESCOLOR && Gs.INSTANCES;
  return `vec4f(${ws.colour}.rgb * uniforms.vDiffuseInfos.y${us?" * fragmentInputs.vColor.rgb":""}, ${ws.colour}.a)`
}
const RK = "fragmentInputs.vPackTexture";

function WK(ss) {
  const {
    atlas: ws,
    defines: Gs,
    texture: us
  } = ss;
  if (ws || !Gs.DIFFUSE) return null;
  if (us) return {
    texture: "diffuseSampler",
    ...us
  };
  const ns = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===Gs.DIFFUSEDIRECTUV?"vMainUV1":2===Gs.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== ss.kind) return ns;
  if (!Gs.BLOXD_PLUGIN_ANIMATED) return {
    ...ns,
    id: RK
  };
  const cs = rs.d.WGSL,
    Es = (0, rs.Gb)(cs, "uAnimStatesNum"),
    Ks = (0, rs.gb)(cs, (0, qK.d)(cs), Es),
    bs = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${Es})`,
    layers: [Ks],
    uv: `vec2f(${bs}.x, ${bs}.y * ${Es} - ${Ks})`,
    levelUv: bs,
    id: RK
  }
}

function VK(ss, ws) {
  return "box" === ws.kind && !!ss.hooks.surface && null !== WK(ws)
}

function LK(ss, ws) {
  return ss.reads.fragment.includes(ws)
}

function pK(ss) {
  return !!ss.BLOXD_LIGHTING && !ss.BLOXD_UNLIT
}

function vK(ss, ws, Gs, us) {
  const ns = ss.filter((ss => {
    let [Gs, us] = ss;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === Gs && us === ws
  }));
  if (1 !== ns.length) throw new Error(`A model program for shader packs has ${0===ns.length?"no":"more than one"} ${us} code before fog (lite/modelShaderPack.ts)`);
  return ss.map((ss => ss === ns[0] ? [ss[0], Gs] : ss))
}

function YK(ss, ws, Gs, us) {
  const {
    hooks: ns
  } = ss, {
    kind: cs,
    defines: Es
  } = ws, Ks = [...Gs];
  var bs;
  ws.atlas && ns.surface && Ks.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", Xu(CK)]), "item" === cs && Ks.push(["CUSTOM_VERTEX_DEFINITIONS", (0, rs.g)(rs.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), VK(ss, ws) && Ks.push(["CUSTOM_VERTEX_DEFINITIONS", (0, rs.g)(rs.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (bs = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${au}[min(u32(${bs}) - 1u, arrayLength(&${au}) - 1u)], ${bs} > 0.5);\n`)]);
  const os = BK(ws);
  os && (ns.surface || ns.light) && Ks.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${os.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${os.varying} = ${os.value};`]);
  let Zs = us;
  if (zK(ss, ws, "fragment") && (Ks.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${FK});`]), Zs = [...Zs, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), LK(ss, "localPosition") && Ks.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${DK(ws)};`]), TK(Es) && ns.surface) {
    SK(ss, ws) && Ks.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const Gs = hK(ss, ws);
    Gs && Ks.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${Gs});`]);
    const us = (0, rs.rb)(rs.d.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    Zs = [...vK(Zs, (0, kK.f)(rs.d.WGSL), us, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, kK.b)(yK)]]
  }
  const {
    overlay: Us
  } = ws;
  Us && tK(ws) && ns.surface && (Zs = Zs.filter((ss => !OK(ss, Us))));
  const Ps = ns.light ? function(ss) {
    return "placed" === ss.kind ? {
      name: "terrain",
      engine: (0, zG.X)(rs.d.WGSL),
      pack: (0, zG.ob)(rs.d.WGSL)
    } : ss.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, zG.P)(rs.d.WGSL),
      pack: (0, zG.gb)(rs.d.WGSL)
    } : null
  }(ws) : null;
  if (Ps && (Zs = vK(Zs, Ps.engine, Ps.pack, `${Ps.name} light`), "placed" !== cs && pK(Es))) {
    const ss = Es.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, rs.Gb)(rs.d.WGSL, "uEntityLightLevels") : (0, rs.Pb)(rs.d.WGSL, "aLightLevels");
    Ks.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${zG.e}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, zG.kb)(rs.d.WGSL, ss)])
  }
  return {
    vertexCode: Ks,
    fragmentCode: Zs
  }
}

function aK(ss, ws, Gs, us) {
  return Ru(ss, ws, Gs, us, "model")
}
const fK = "\t@builtin(position) position: vec4f,\n";

function NK(ss, ws) {
  const Gs = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(ss)[0];
  return `${Gs}${ws}${ss.slice(Gs.length)}`
}

function XK(ss, ws, Gs) {
  let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: ns
  } = ws, cs = Vu(ws, us), {
    kind: Es,
    defines: Ks
  } = Gs, bs = function(ss, ws) {
    var Gs, us, ns, cs;
    const {
      defines: Es
    } = ws, Ks = BK(ws), bs = !!Es.FOG, os = TK(Es), Zs = null !== (Gs = null === Ks || void 0 === Ks ? void 0 : Ks.enchantTier) && void 0 !== Gs ? Gs : hK(ss, ws) ? "fragmentInputs.vPackEnchantTier" : "0u", Us = "lifeform" === ws.kind && !Es.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (us = null === Ks || void 0 === Ks ? void 0 : Ks.vertexFlags) && void 0 !== us ? us : HK(ws),
      vertexLocalPosition: DK(ws),
      flags: null !== (ns = null === Ks || void 0 === Ks ? void 0 : Ks.flags) && void 0 !== ns ? ns : HK(ws),
      normal: "normalW",
      alpha: Us ? "alpha * baseColor.a" : "alpha",
      alphaOut: Us ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: bs ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: bs ? "1.0 - fog" : "0.0",
      enchantTier: Zs,
      enchantColour: os ? `${yK}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: SK(ss, ws) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: LK(ss, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: tK(ws),
      glow: null !== (cs = ws.glow) && void 0 !== cs ? cs : null
    }
  }(ws, Gs), os = ss.material.slots.has("uAnimDataPerTex"), Zs = ss.textures.filter((ss => /^textureAtlas\d+$/.test(ss.name))).length, Us = Gs.atlas && Zs > 0 ? {
    count: Zs,
    layers: Gs.atlas.layers,
    width: Gs.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: os ? (ws, Gs) => tn(ws, Gs, function(ss) {
      const ws = ss.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        vo: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: ss => `uniforms.uAnimDataPerTex[${ss}]${ws}`
      }
    }(ss)) : null,
    ownLayer: os && ws.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, Ps = "placed" === Es ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", xs = null !== Us && void 0 !== Us ? Us : WK(Gs), qs = function(ss, Gs, us) {
    let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const cs = `${pu(ws,Gs)}${gG(ws.sky,us,ws.stars)}${ns}${du(ss,ws.code)}`;
    return `${(0,Sw.M)()}${cs}${hu}${Ps}${ws.code}`
  };
  let {
    vertex: ks,
    fragment: Qs
  } = ss;
  null !== Us && void 0 !== Us && Us.ownLayer && (ks = aK(ks, Xu(CK).trim(), Xu(CK, !0).trim(), "texture word"));
  const Ms = wn(ns, bs);
  if (Ms) {
    const ss = zK(ws, Gs, "vertex") ? `\tbloxdSpCell = ${FK};\n` : "";
    ks = aK(ks, QK, `${ss}${Ms.slice(1)}${QK}`, "vertex")
  }
  const ls = `${CG(ws.sky,"input.position.xy")}${vu(ws,cs,function(ss,ws){return ws.TWOSIDEDLIGHTING?ss:`select(-(${ss}), ${ss}, fragmentInputs.frontFacing)`}(bs.normal,Ks),bs.flags)}${Gn(ns,ws.strict,ws.program,xs,bs)}`;
  ls && (Qs = aK(Qs, MK, `${ls.slice(1)}${MK}`, "surface")), cs && ws.sunShadow && !Ks.TWOSIDEDLIGHTING && (Qs = aK(Qs, fK, `${fK}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const Cs = cn(ns);
  if (Cs) {
    const ss = nn(ns, pK(Ks), !0, bs);
    Qs = aK(Qs, lK, `${ss}${Cs.slice(1)}${lK}`, "light")
  }
  const ms = VK(ws, Gs) ? Nu : "";
  return {
    ...ss,
    vertex: NK(ks, qs(Us, !1, !1, ms)),
    fragment: NK(Qs, qs(xs, cs, !0))
  }
}
class AK {
  constructor(ss, ws) {
    this.resources = ss, this.epoch = ws, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const ss of this.instances.values()) ss.released = !0, this.resources.destroyBuffer(ss.buffer);
    this.instances.clear()
  }
}

function dK(ss) {
  return ss.failed && null !== ss.packGroup
}
class iK {
  constructor(ss, ws, Gs) {
    let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new EK,
      ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new nK;
    this.device = ss, this.resources = ws, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.Gus = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new jE, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new eE((ss => this.modelSlot(ss).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, Tw.b)("Lite: "), this.renderStates = new yE(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (ss, ws) => this.keepSteady(ss, ws), this.lists = void 0, this.slotCount = 0, this.Gus = us, this.modelMeshes = ns, this.lists = new bE(ns, us, this, this.warnOnce), this.earthSkyDraws = new YJ(this, ss, ws), this.drawDefines = new mE(ws, this.warnOnce, ((ss, ws, Gs) => this.programWithModel(ss, ws, Gs)), dK), this.vertexLayouts = new hE(ws, ss.limits, this.warnOnce), this.sceneLayout = yw(ss), this.frameLayout = ss.createBindGroupLayout({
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
    }), this.meshSlots = new iJ(ss, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = ss.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new jK(ss, new iJ(ss, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (ss, ws, Gs) => this.pipelineFor(ss, ws, Gs),
      pipelineCompiling: (ss, ws) => !ss.program.failed && !1 !== this.pipelines.get(`${ss.pipelineKey}|${ws}`),
      sceneGroup: ss => {
        const ws = Gs(ss);
        return ws || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), ws
      }
    }), ws.onDestroy = ss => {
      this.thinBundle.resourceDestroyed(ss)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(ss, ws, Gs) {
    let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const ns = {
      order: ss,
      isTransparent: ws,
      _direct: !ws,
      bind: (ss, ws) => this.createBinding(ns, ws, Gs, us)
    };
    return ns
  }
  get pipelinesCompiling() {
    var ss;
    return this.compiling + (null !== (ss = this.skyCells) && void 0 !== ss && ss.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(ss) {
    var ws;
    null === (ws = this.earthSkyDraws.earthSkyLut) || void 0 === ws || ws.encode(ss)
  }
  prepare(ss, ws, Gs) {
    var us, ns, cs;
    let Es = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = ws, this.drawDefines.view = ws, this.thinBundle.lF(), this.writeFrameUniforms();
    const Ks = null !== (us = null === Es || void 0 === Es ? void 0 : Es.defineFor("model")) && void 0 !== us ? us : 0;
    this.drawDefines.modelPackVariant = Ks, this.earthSkyDraws.skyPackVariant = null !== (ns = null === Es || void 0 === Es ? void 0 : Es.defineFor("sky")) && void 0 !== ns ? ns : 0, !Es || 0 === Ks && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new pJ(this.device, Es.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(Es, ws.eye, Es.Jq()), this.refreshSkyPackGroups()), (0 !== (null !== (cs = null === Es || void 0 === Es ? void 0 : Es.skyCellsCodeId()) && void 0 !== cs ? cs : 0) || this.skyCells) && (this.skyCells ??= new AJ(this.device), this.skyCells.update(Es)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const bs = ss.activeCamera;
    this.Gus.select(bs, this.keepSteadyBase), this.modelMeshes.select(bs, ws), this.lists.collect(ss), Gs && this.earthSkyDraws.pushEarthSky(Gs, ss.iblIntensity), this.thinBundle.ho(), this.uploadMeshSlots()
  }
  pushDraws(ss, ws, Gs, us, ns, cs) {
    let Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const Ks = cs.length;
    for (let bs = 0; bs < Gs; bs++) {
      const Gs = ws[bs];
      let Ks = this.retainedDraw(ss, Gs, us, ns);
      if (void 0 === Ks && (Ks = this.drawFor(ss, Gs, us, ns), this.retain(Gs, Ks)), Ks) {
        const ss = Gs.owner,
          ws = Es ? Es[bs] : -1;
        Ks.slotOffset = ws < 0 ? this.writeMeshSlot(ss.getWorldMatrix().m, ss.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[ws], 16 * ws), cs.push(Ks)
      }
    }
    return cs.length - Ks
  }
  bundleDraws(ss, ws, Gs) {
    let us = 0;
    for (const ns of ws) {
      let ws = this.retainedDraw(ss, ns, Gs, !1);
      const cs = void 0 !== ws;
      if (void 0 === ws && (ws = this.drawFor(ss, ns, Gs, !1), this.retain(ns, ws)), ws) {
        const ss = ns.owner,
          Gs = this.thinBundle.add(ns, ws, ss.getWorldMatrix().m, ss.visibility);
        cs && this.steadyFrom(ns, ws, Gs), us++
      }
    }
    return us
  }
  steadyFrom(ss, ws, Gs) {
    const us = ss.owner,
      ns = this.Gus.base(us),
      cs = us.material,
      {
        drawState: Es,
        instance: Ks
      } = ws.inputs.retained;
    if (!ns || !cs || 1 !== ss.parts.materials.length || wK(ss) !== cs) return;
    const bs = ns.steady ??= {
      unit: ss,
      material: cs,
      visibility: 1,
      draw: ws,
      record: Gs,
      drawState: Es,
      instance: Ks,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    bs.unit = ss, bs.material = cs, bs.visibility = us.visibility, bs.draw = ws, bs.record = Gs, bs.drawState = Es, bs.instance = Ks, bs.bindGroup = Ks.bindGroup, bs.gpuVersion = this.resources.gpuBuffersVersion, bs.fitInstances = ws.inputs.fitInstances, bs.worldFlag = us.getWorldMatrix().updateFlag, bs.handedFrame = this.frame
  }
  keepSteady(ss, ws) {
    const Gs = ss.steady;
    if (Gs.handedFrame !== this.frame - 1 || (this.frame + Gs.phase) % 8 === 0) return !1;
    const us = ss.mesh,
      {
        unit: ns,
        draw: cs,
        instance: Es,
        drawState: Ks
      } = Gs,
      bs = us.forcedInstanceCount || us.Kus;
    if (!us.isVisible || us.Abs || us.visibility !== Gs.visibility || 0 === (us.layerMask & ws.layerMask) || us.material !== Gs.material || 0 !== us.renderingGroupId || us.hasVertexAlpha || !this.drawDefines.definesHold(Ks, ns, Ks.instancing) || Gs.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(cs.inputs, ns, Ks.instancing, cs.program) || cs.program.failed || Es.released || bs <= 0 || bs > Gs.fitInstances) return !1;
    if (Es.frame !== this.frame && this.bindMaterial(Es, this.modelUniforms.refreshModelUniforms(us.RY(), Es, Es.model, this.view)), !Es.bindable || Es.bindGroup !== Gs.bindGroup) return !1;
    const os = us.computeWorldMatrix(),
      Zs = os.updateFlag !== Gs.worldFlag;
    return Gs.worldFlag = os.updateFlag, cs.instances = bs, this.thinBundle.addAgain(Gs.record, cs, Zs ? os.m : null, Gs.visibility), Gs.handedFrame = this.frame, this.Gus.drawn++, !0
  }
  retainedDraw(ss, ws, Gs, us) {
    const ns = this.inputs.get(ws),
      cs = null === ns || void 0 === ns ? void 0 : ns.retained;
    if (!ns || !cs) return;
    const {
      drawState: Es,
      program: Ks,
      instance: bs,
      instancing: os
    } = cs, Zs = ws.owner;
    if (xE(Zs) !== os) return;
    const Us = this.instanceCount(Zs, os);
    if (Us <= 0) return null;
    if (bs.released || Ks.failed || Es.program !== Ks || !this.drawDefines.programCurrent(Es, ws, os, Gs) || !this.inputsStamped(ns, ws, os, Ks) || Zs.isUnIndexed !== cs.unIndexed || this.indexKey(ws) !== cs.indexData) return;
    if (cs.indexBuffer && cs.gpuVersion !== this.resources.gpuBuffersVersion) {
      const ss = this.resources.gpuBuffer(cs.indexData);
      if (!ss) return;
      cs.indexBuffer = ss, cs.gpuVersion = this.resources.gpuBuffersVersion
    }
    let Ps = !1;
    if (bs.frame !== this.frame && (Ps = this.modelUniforms.refreshModelUniforms(ss, bs, bs.model, this.view)), !this.bindMaterial(bs, Ps) || !this.withGpuBuffers(ns) || !this.instanceBuffersFit(Zs.name, ns, Us)) return null;
    const xs = this.makeDraw(Ks, ns, this.renderStates.renderState(Es.model, Zs, us, ns.state), bs, Us);
    return this.setRange(xs, ws, cs.indexBuffer, cs.indexData), xs
  }
  retain(ss, ws) {
    const Gs = this.drawDefines.drawStates.get(ss);
    if (!ws || !Gs || Gs.program !== ws.program) {
      const ws = this.inputs.get(ss);
      return void(ws && (ws.retained = null))
    }
    const us = ss.owner,
      ns = Gs.instancing,
      cs = this.indexKey(ss),
      Es = ws.inputs.retained;
    Es ? (Es.drawState = Gs, Es.instancing = ns, Es.program = ws.program, Es.instance = ws.material, Es.indexData = cs, Es.unIndexed = us.isUnIndexed, Es.indexBuffer = ws.indexBuffer, Es.gpuVersion = this.resources.gpuBuffersVersion) : ws.inputs.retained = {
      drawState: Gs,
      instancing: ns,
      program: ws.program,
      instance: ws.material,
      indexData: cs,
      unIndexed: us.isUnIndexed,
      indexBuffer: ws.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(ss, ws, Gs, us) {
    const ns = ws.owner,
      cs = wK(ws);
    if (!cs) return null;
    const Es = cs.getClassName();
    let Ks = null;
    if (function(ss) {
        return "LinesMesh" === ss.getClassName()
      }(ns)) {
      if (! function(ss) {
          return "ShaderMaterial" === ss.getClassName() && "color" === ss.shaderPath
        }(cs)) return this.warnOnce(`lines:${Es}`, `A LinesMesh with a ${Es} is not drawn yet (${cs.name})`), null;
      Ks = ns
    } else if ("StandardMaterial" !== Es && "LiteMaterial" !== Es) return this.warnOnce(`class:${Es}`, `${Es} is not drawn yet (${cs.name})`), null;
    const bs = xE(ns),
      os = this.instanceCount(ns, bs);
    if (os <= 0) return null;
    const Zs = Ks ? this.lineProgramFor(ns, Gs, bs) : this.drawDefines.programFor(ss, ws, cs, Gs, bs);
    if (!Zs || Zs.failed) return null;
    const Us = Ks ? null : this.drawDefines.drawStates.get(ws).model,
      Ps = Us ? this.modelInstance(Us, Zs) : this.materialInstance(ns, Zs);
    let xs = !1;
    if (Ps.frame !== this.frame && (Ks ? ls(Ps.ubo, Ks) : xs = this.modelUniforms.refreshModelUniforms(ss, Ps, Ps.model, this.view)), !this.bindMaterial(Ps, xs)) return null;
    const qs = this.meshInputs(ws, Zs, bs);
    if (!qs || !this.instanceBuffersFit(ns.name, qs, os)) return null;
    const ks = this.indexKey(ws);
    let Qs = null;
    if (ks && !ns.isUnIndexed && (Qs = this.resources.gpuBuffer(ks), !Qs)) return null;
    const Ms = this.renderStates.renderState(null !== Us && void 0 !== Us ? Us : cs, ns, us, qs.state, Ks ? "line-list" : "triangle-list"),
      Cs = this.makeDraw(Zs, qs, Ms, Ps, os);
    return this.setRange(Cs, ws, Qs, ks), Cs
  }
  indexKey(ss) {
    const ws = lE(ss);
    return ws ? this.resources.modelIndex(ws) : null
  }
  setRange(ss, ws, Gs, us) {
    Gs && (ss.indexBuffer = Gs, ss.indexFormat = this.resources.indexFormat(us));
    const ns = 4 * ws.range + (Gs ? 0 : 2);
    ss.unit = ws, ss.first = ws.parts.Sq[ns], ss.count = ws.parts.Sq[ns + 1]
  }
  makeDraw(ss, ws, Gs, us, ns) {
    ws.state !== Gs && (ws.state = Gs, ws.pipelineKey = `${ss.id}|${ws.layout.key}|${Gs.key}`, ws.pipeline = null);
    const cs = ws.draw ??= {
      program: ss,
      inputs: ws,
      pipelineKey: "",
      layout: ws.layout,
      state: Gs,
      material: us,
      slotOffset: 0,
      vertexBuffers: ws.buffers,
      vertexOffsets: ws.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: ns,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return cs.program = ss, cs.pipelineKey = ws.pipelineKey, cs.state = Gs, cs.material = us, cs.vertexOffsets = ws.offsets, cs.indexBuffer = null, cs.instances = ns, cs
  }
  instanceCount(ss, ws) {
    switch (ws) {
      case "thin":
        return ss.forcedInstanceCount || ss.Kus;
      case "instanced":
        return this.prepareInstances(ss);
      case "none":
        return 1
    }
  }
  prepareInstances(ss) {
    const ws = function(ss, ws) {
      const Gs = ws._userInstancedBuffersStorage,
        us = ss.batchUploads.get(ws);
      if (us) {
        var ns;
        if (us.layout === (null !== (ns = null === Gs || void 0 === Gs ? void 0 : Gs.interleavedKinds) && void 0 !== ns ? ns : null)) return us;
        us.release()
      }
      return new qw(ss, ws, Gs)
    }(this.resources, ss);
    return ws.frame !== this.frame && ws.pack(ss, this.modelMeshes.instanceBatch(ss), this.modelMeshes.worlds, this.frame), ws.count
  }
  programWithModel(ss, ws, Gs) {
    const us = this.modelSlot(ss),
      ns = gE(us, ss, Gs),
      cs = this.drawDefines.modelPackKind(ss),
      Es = cs ? function(ss, ws, Gs, us) {
        const ns = (0, Fs.s)(ss, Ds.j.name),
          cs = [];
        for (const {
            feature: bs,
            state: os,
            active: Zs
          }
          of ss.features) {
          var Es, Ks;
          const ss = Zs ? null === (Es = (Ks = (0, hw.h)(bs)).zP) || void 0 === Es ? void 0 : Es.call(Ks, os) : void 0;
          ss && cs.push(ss)
        }
        return {
          kind: ws,
          atlas: null !== ns && void 0 !== ns && ns.active ? (0, Ds.e)(ns.state) : null,
          defines: Gs,
          ...eK(cs, us)
        }
      }(ss, cs, ws, us.fragmentCode) : null;
    if (Es && function(ss) {
        const ws = ss.defines;
        return (null === ss.atlas || !!ws.DIFFUSE && 1 === ws.DIFFUSEDIRECTUV) && !!ws.NORMAL && !ws.REFLECTION && !ws.EMISSIVEASILLUMINATION && !ws.LINKEMISSIVEWITHDIFFUSE
      }(Es)) {
      const Gs = this.modelPackProgram(ss, ws, `${ns}#${cs}#sp${this.drawDefines.modelPackVariant}`, us, Es);
      if (Gs && !Gs.failed) return Gs
    }
    return this.programOnce(ns, "standard", null, `a program for ${ss.name}`, (() => kc({
      defines: kE(ws),
      vertexCode: us.vertexCode,
      fragmentCode: us.fragmentCode,
      pluginUniforms: us.pluginUniforms
    })))
  }
  programOnce(ss, ws, Gs, us, ns) {
    const cs = this.programs.get(ss);
    if (cs || this.unbuildable.has(ss)) return null !== cs && void 0 !== cs ? cs : null;
    let Es;
    try {
      Es = ns()
    } catch (Ks) {
      return this.unbuildable.add(ss), this.warnOnce(`build:${ss}`, `could not build ${us}: ${String(Ks)}`), null
    }
    return this.createProgram(ss, Es, ws, Gs)
  }
  refreshSkyPackGroups() {
    const ss = this.shaderPackSky;
    if (!ss || ss.version === this.packSkyVersion) return;
    this.packSkyVersion = ss.version;
    let ws = !1;
    for (const Gs of this.programs.values()) {
      const ss = Gs.packParts;
      null !== ss && void 0 !== ss && ss.sky && (Gs.packGroup = this.packInputs.bindGroupFor(null, ss.sunShadow, null, ss.sky, ss.noise, ss.cells), ws = !0)
    }
    ws && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(ss, ws, Gs, us, ns) {
    const cs = this.drawDefines.modelPackVariant,
      Es = {
        depth: !1,
        sunShadow: tJ(cs, !!this.sunShadow),
        sky: RJ(cs),
        noise: WJ(cs),
        cells: VJ(cs)
      };
    return this.programOnce(Gs, `standard-sp${cs}`, Es, `a shader pack program for ${ss.name}, which draws without the pack`, (() => {
      const ss = function(ss) {
          return (0, tw.c)(ss, "model")
        }(cs),
        Gs = YK(ss, ns, us.vertexCode, us.fragmentCode);
      return XK(kc({
        defines: kE(ws),
        ...Gs,
        pluginUniforms: us.pluginUniforms
      }), ss, ns, !!this.sunShadow)
    }))
  }
  lineProgramFor(ss, ws, Gs) {
    const us = Ms(ss, Gs, ws, this.view);
    let ns = this.linePrograms.get(us);
    var cs;
    return ns || (ns = this.createProgram(`lines#${us}`, (cs = function(ss) {
      const ws = new Map;
      for (let Gs = 0; Gs < os.length; Gs++) ss & 1 << Gs && ws.set(os[Gs], !0);
      return ws
    }(us), Cc({
      defines: cs,
      vertex: Mc,
      fragment: lc,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(us, ns)), ns
  }
  createProgram(ss, ws, Gs) {
    let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const ns = this.nextProgramId++,
      cs = `${Gs}-${ns}`,
      Es = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      Ks = [{
        binding: 0,
        visibility: Es,
        buffer: {
          type: "uniform"
        }
      }];
    for (const Zs of ws.textures) Ks.push({
      binding: Zs.binding,
      visibility: Es,
      texture: {
        viewDimension: Zs.dimension
      }
    }), Ks.push({
      binding: Zs.samplerBinding,
      visibility: Es,
      sampler: {}
    });
    const bs = this.device.createBindGroupLayout({
        label: cs,
        entries: Ks
      }),
      os = {
        key: ss,
        id: ns,
        kind: Gs,
        program: ws,
        vertex: this.device.createShaderModule({
          label: `${cs}-vertex`,
          code: ws.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${cs}-fragment`,
          code: ws.fragment
        }),
        materialLayout: bs,
        pipelineLayout: this.device.createPipelineLayout({
          label: cs,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, bs, ...us ? [hJ(this.device, us)] : []]
        }),
        packGroup: us ? this.packInputs.bindGroupFor(null, us.sunShadow, null, us.sky, us.noise, us.cells) : null,
        packParts: us,
        failed: !1
      };
    return this.programs.set(ss, os), os
  }
  writeFrameUniforms() {
    const ss = this.frameUniforms;
    IE(this.view, ss), this.device.queue.writeBuffer(this.frameBuffer, 0, ss)
  }
  materialInstance(ss, ws) {
    let Gs = this.materials.get(ss);
    if (!Gs) {
      const ws = new Map;
      this.materials.set(ss, ws);
      const {
        resources: us,
        materials: ns
      } = this;
      ss.VY.addOnce((() => {
        for (const ss of ws.values()) ss.released = !0, us.destroyBuffer(ss.buffer);
        ns.delete(ss)
      })), Gs = ws
    }
    let us = Gs.get(ws.key);
    return us || (us = this.newMaterialInstance(ss, null, ws), Gs.set(ws.key, us)), us
  }
  modelInstance(ss, ws) {
    const Gs = this.modelSlot(ss);
    let us = Gs.instances.get(ws.key);
    return us || (us = this.newMaterialInstance(ss, ss, ws), Gs.instances.set(ws.key, us)), us
  }
  modelSlot(ss) {
    var ws;
    let Gs = ss.gpu[Os.e.lite];
    return (null === (ws = Gs) || void 0 === ws ? void 0 : ws.epoch) !== this.resources.epoch && (Gs = new AK(this.resources, this.resources.epoch), ss.gpu[Os.e.lite] = Gs), Gs
  }
  newMaterialInstance(ss, ws, Gs) {
    const us = Gs.program.material.floats,
      ns = new Float32Array(us),
      cs = new Map;
    return {
      owner: ss,
      model: ws,
      program: Gs,
      data: ns,
      uploaded: new Float32Array(us).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${ss.name}-uniforms`,
        size: Math.max(16, 4 * us),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: cs,
      ubo: new OE(Gs.program.material.slots, ns, cs),
      bindGroup: null,
      bound: new Array(2 * Gs.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(ss) {
    const {
      data: ws,
      uploaded: Gs
    } = ss;
    for (let us = 0; us < ws.length; us++)
      if (ws[us] !== Gs[us]) return Gs.set(ws), void this.device.queue.writeBuffer(ss.buffer, 0, ws)
  }
  bindMaterial(ss, ws) {
    return ss.frame !== this.frame && (ss.frame = this.frame, ws || this.uploadIfChanged(ss), ss.bindable = this.bindTextures(ss)), ss.bindable
  }
  bindTextures(ss) {
    const {
      program: ws,
      bound: Gs
    } = ss, us = ws.program.textures;
    let ns = !ss.bindGroup,
      cs = !0;
    for (let Es = 0; Es < us.length; Es++) {
      const ws = ss.textures.get(us[Es].name),
        Ks = ws ? this.resources.boundTexture(ws) : null;
      Ks ? Gs[2 * Es] === Ks.view && Gs[2 * Es + 1] === Ks.sampler || (Gs[2 * Es] = Ks.view, Gs[2 * Es + 1] = Ks.sampler, ns = !0) : (ws || ss.ubo.expected.has(us[Es].name) || this.warnOnce(`texture:${ss.owner.name}:${us[Es].name}`, `${ss.owner.name} has no ${us[Es].name}`), cs = !1)
    }
    if (!cs) return ns && (ss.bindGroup = null), !1;
    if (ns) {
      const ns = [{
        binding: 0,
        resource: {
          buffer: ss.buffer
        }
      }];
      for (let ss = 0; ss < us.length; ss++) ns.push({
        binding: us[ss].binding,
        resource: Gs[2 * ss]
      }), ns.push({
        binding: us[ss].samplerBinding,
        resource: Gs[2 * ss + 1]
      });
      ss.bindGroup = this.device.createBindGroup({
        label: `${ss.owner.name}-material`,
        layout: ws.materialLayout,
        entries: ns
      })
    }
    return !0
  }
  writeMeshSlot(ss, ws) {
    let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, ss, ws, Gs), this.slotCount++ * Xn
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(ss, ws, Gs, us, ns) {
    let cs = this.inputs.get(ss);
    if (!cs || cs.program !== us || !SE(ws, cs, this.resources, ns)) {
      var Es;
      if (cs = null !== (Es = this.vertexLayouts.resolveInputs(ws, Gs, us, ns)) && void 0 !== Es ? Es : void 0, !cs) return null;
      this.inputs.set(ss, cs)
    }
    return this.withGpuBuffers(cs)
  }
  meshInputs(ss, ws, Gs) {
    const us = this.inputs.get(ss);
    if (us && this.inputsStamped(us, ss, Gs, ws)) return this.withGpuBuffers(us);
    const ns = ss.owner,
      cs = lE(ss),
      Es = this.vertexInputs(ss, ns, ns.name, ws, cs);
    return Es && (Es.geometry = CE(ss), Es.instanceLayout = this.drawDefines.instanceLayout(ns, Gs)), Es
  }
  inputsStamped(ss, ws, Gs, us) {
    return function(ss, ws, Gs, us) {
      return ss.program === Gs && ss.geometry === CE(ws) && ss.instanceLayout === us
    }(ss, ws, us, this.drawDefines.instanceLayout(ws.owner, Gs))
  }
  withGpuBuffers(ss) {
    return UK(ss, this.resources, this.zeroBuffer) ? ss : null
  }
  instanceBuffersFit(ss, ws, Gs) {
    const us = xK(ws, Gs, this.resources, this.zeroBuffer);
    if (us) {
      const ns = ws.ends[us.index] - ws.offsets[us.index] + ws.YV[us.index];
      return this.warnOnce(`overrun:${ss}`, `${ss} draws ${Gs} instances from a ${ns}-byte buffer (${us.needed} needed)`), !1
    }
    return !0
  }
  createBinding(ss, ws, Gs, us) {
    const ns = `${ws._colorFormat}|${ws._depthStencilFormat}|${ws._depthCompare}|${ws._sampleCount}`,
      cs = ew(this.device, ws);
    if (ss === this.skyLastRenderable) {
      let Gs = null;
      return {
        renderable: ss,
        pipeline: cs,
        draw: ss => Gs ? this.drawSky(ss, ws, ns, Gs) : 0,
        update: ss => {
          Gs = ss
        }
      }
    }
    return {
      renderable: ss,
      pipeline: cs,
      draw: ss => (us ? us.execute(ss, ws, ns) : 0) + this.drawList(ss, ws, ns, Gs)
    }
  }
  drawSky(ss, ws, Gs, us) {
    const ns = this.skyCovered(ws, Gs, us),
      cs = ns ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      Es = cs.length > 0;
    if (Es) {
      var Ks;
      const Gs = (null !== (Ks = ws._depthCompare) && void 0 !== Ks ? Ks : Fw).startsWith("greater") ? 0 : 1;
      ss.setViewport(0, 0, us.targetWidth, us.targetHeight, Gs, Gs)
    }
    const bs = ns ? this.earthSkyDraws.skyBodyCover.draw(ss, (us => this.drawList(ss, ws, Gs, us))) : this.drawList(ss, ws, Gs, cs);
    return Es && ss.setViewport(0, 0, us.targetWidth, us.targetHeight, 0, 1), bs
  }
  skyCovered(ss, ws, Gs) {
    const us = this.earthSkyDraws.skyBodyCover,
      ns = us.needs.length > 0 && us.fits(Gs);
    if (!ns && !us.aheadOn(Gs)) return !1;
    for (const Ks of this.lists.skyDraws) this.readyDraw(Ks, ss, ws);
    let cs = ns;
    for (const Ks of us.needs) cs = null !== this.pipelineFor(Ks, ss, ws) && cs;
    let Es = !0;
    for (const Ks of us.warms) Es = this.settledOn(Ks, ss, ws) && Es;
    for (const Ks of us.dusk) Es = this.settledOn(Ks, ss, ws) && Es;
    return us.warmedOn(ws, Es), cs
  }
  settledOn(ss, ws, Gs) {
    return null !== this.pipelineFor(ss, ws, Gs) || ss.program.failed || !1 === this.pipelines.get(`${ss.pipelineKey}|${Gs}`)
  }
  drawList(ss, ws, Gs, us) {
    let ns = 0;
    const cs = this.binder;
    cs.reset();
    for (const Es of us) {
      const us = this.readyDraw(Es, ws, Gs);
      us && (cs.bind(ss, us, us.inputs.pipeline, this.meshSlots.bindGroup, us.slotOffset), us.indexBuffer ? ss.drawIndexed(us.count, us.instances, us.first, 0, 0) : ss.draw(us.count, us.instances, us.first, 0), ns++)
    }
    return ns
  }
  awaitsCells(ss) {
    var ws;
    return !(null === (ws = ss.packParts) || void 0 === ws || !ws.cells) && ! function(ss) {
      var ws;
      return null !== (ws = NJ.get(ss)) && void 0 !== ws && ws
    }(this.device)
  }
  readyDraw(ss, ws, Gs) {
    const us = ss.whileCompiling && this.readyDraw(ss.whileCompiling, ws, Gs),
      ns = !!this.pipelineFor(ss, ws, Gs) && (!ss.needs || !!this.pipelineFor(ss.needs, ws, Gs));
    return ss.warms && this.pipelineFor(ss.warms, ws, Gs), ns ? ss : us
  }
  pipelineFor(ss, ws, Gs) {
    var us, ns;
    if (ss.program.failed) return null;
    const cs = this.awaitsCells(ss.program),
      Es = ss.inputs;
    if (Es.pipeline && Es.pipelineTarget === Gs) return cs ? null : Es.pipeline;
    const Ks = `${ss.pipelineKey}|${Gs}`,
      bs = this.pipelines.get(Ks);
    if (void 0 !== bs) return bs && (Es.pipeline = bs, Es.pipelineTarget = Gs), cs ? null : bs || null;
    this.pipelines.set(Ks, null);
    const {
      program: os,
      layout: Zs,
      state: Us
    } = ss;
    let Ps;
    Us.canvasAlphaOne && (Ps = {
      [Qw]: 1
    }), Us.gateOpen && (Ps = {
      ...Ps,
      [Ic]: 1
    });
    const xs = {
      label: `standard-${os.id}`,
      layout: os.pipelineLayout,
      vertex: {
        module: os.vertex,
        entryPoint: "main",
        buffers: Zs.buffers
      },
      fragment: Cw({
        module: os.fragment,
        entryPoint: "main",
        constants: Ps
      }, ws, Us.blend, Us.colourWrite, Us.blendAlpha),
      depthStencil: ws._depthStencilFormat ? {
        format: ws._depthStencilFormat,
        depthCompare: null !== (us = null !== (ns = Us.depthCompare) && void 0 !== ns ? ns : ws._depthCompare) && void 0 !== us ? us : Fw,
        depthWriteEnabled: Us.depthWrite,
        depthBias: Us.depthBias,
        depthBiasSlopeScale: Us.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: ws._sampleCount
      },
      primitive: {
        topology: Us.topology,
        frontFace: Us.frontFace,
        cullMode: Us.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(xs).then((ss => {
      this.compiling--, this.pipelines.set(Ks, ss)
    }), (ss => {
      this.compiling--, this.reportFailure(os, Ks, ss)
    })), null
  }
  forEachSunShadowCaster(ss) {
    const ws = this.caster,
      Gs = (Gs, us, ns) => {
        const cs = Gs.unit && function(ss) {
          const ws = ss.material.model;
          return null !== ws && (ws.lifeform || ws.item) && ws.castsSunShadow && "triangle-list" === ss.state.topology
        }(Gs) ? lE(Gs.unit) : null;
        if (!cs) return;
        const Es = Gs.unit.owner;
        switch (ws.geometry = cs, ws.skip = Es.noSunShadowVertices, ws.indexed = null !== Gs.indexBuffer, ws.first = Gs.first, ws.count = Gs.count, ws.Xo = us, ws.worldAt = ns, ws.instances = null, ws.instanceCount = 1, ws.thin = !1, xE(Es)) {
          case "thin": {
            const ss = Es._thinInstanceDataStorage.matrixData;
            if (!ss) return;
            ws.instances = ss, ws.instanceCount = Math.min(Gs.instances, ss.length / 16), ws.thin = !0;
            break
          }
          case "instanced": {
            const ss = this.resources.batchUploads.get(Es);
            if (!ss || ss.frame !== this.frame || !this.writeBatchCasters(ss)) return;
            break
          }
        }
        ss(ws)
      };
    for (const us of this.lists.opaqueDraws) Gs(us, this.meshSlots.data, us.slotOffset / 4);
    this.thinBundle.forEachDrawn(Gs)
  }
  writeBatchCasters(ss) {
    const {
      caster: ws
    } = this, Gs = ss.packedMatrices, us = ss.count;
    ws.instances = Gs, ws.instanceCount = us;
    let ns = -1;
    for (let cs = 0; cs < us; cs++) {
      const ws = sj(ss.packedRowMesh(cs));
      ws && ns < 0 ? (this.casterWorlds.length < 16 * us && (this.casterWorlds = new Float32Array(Gs.length)), this.casterWorlds.set(Gs.subarray(0, 16 * cs)), ns = cs) : !ws && ns >= 0 && (this.casterWorlds.set(Gs.subarray(16 * cs, 16 * cs + 16), 16 * ns), ns++)
    }
    return ns >= 0 && (ws.instances = this.casterWorlds, ws.instanceCount = ns), ws.instanceCount > 0
  }
  async reportFailure(ss, ws, Gs) {
    const us = [];
    let ns = !0;
    for (const [cs, Es] of [
        ["vertex", ss.vertex],
        ["fragment", ss.fragment]
      ]) {
      const ss = await Es.getCompilationInfo();
      for (const ws of ss.messages) ns &&= "error" !== ws.type, us.push(`${cs}:${ws.lineNum}:${ws.linePos} ${ws.type}: ${ws.message}`)
    }
    if (ns && !ss.packGroup) return this.pipelines.set(ws, !1), console.error(`Lite: pipeline ${ws} failed`, Gs), void Uw(this.device, "mesh", ss.kind, Gs);
    ss.failed || (ss.failed = !0, console.error(`Lite: program ${ss.id} failed`, Gs, us.join("\n"), {
      program: ss.program,
      key: ss.key
    }), Uw(this.device, "mesh", ss.kind, Gs, ns ? null : us[0]))
  }
}

function sj(ss) {
  var ws, Gs;
  const us = null === (ws = ss.U_) || void 0 === ws || null === (Gs = ws.aShaderPackItem) || void 0 === Gs ? void 0 : Gs.x;
  return void 0 !== us && 0 !== (us & Hw.m)
}
var wj = Gs(57588),
  Gj = Gs(57591),
  uj = Gs(57593),
  nj = Gs(57542);
const cj = [0, 3, 1, 4, 2, 5];

function Ej(ss, ws, Gs, us, ns) {
  const cs = Gs[0].width;
  try {
    return ns ? function(ss, ws, Gs) {
      const us = (0, nj.b)(ss, Gs, Gs, 6);
      for (let ns = 0; ns < 6; ns++)(0, nj.e)(ss, us, ns, ws[cj[ns]], {
        invertY: !1
      });
      return us.texture
    }(ss, Gs, cs) : function(ss, ws, Gs, us) {
      const ns = ss.createTexture({
        label: "sink-cube",
        size: {
          width: Gs,
          height: Gs,
          depthOrArrayLayers: 6
        },
        format: us,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let cs = 0; cs < 6; cs++) ss.queue.copyExternalImageToTexture({
        source: ws[cj[cs]]
      }, {
        texture: ns,
        origin: {
          x: 0,
          y: 0,
          z: cs
        }
      }, {
        width: Gs,
        height: Gs
      });
      return ns
    }(ws, Gs, cs, 1 === us ? "r8unorm" : "rgba8unorm")
  } finally {
    Jj(Gs)
  }
}

function Jj(ss) {
  for (const ws of null !== ss && void 0 !== ss ? ss : []) null === ws || void 0 === ws || ws.close()
}
async function Kj(ss) {
  const ws = [],
    Gs = [];
  if (await Promise.all(ss.map(((ss, us) => (ws[us] = null, ss.then((ss => {
      ws[us] = ss
    }), (ss => {
      Gs.push(ss)
    })))))), Gs.length > 0) throw Jj(ws), Gs[0];
  return ws
}
class jj {
  constructor(ss) {
    this.capacity = ss, this.starts = [], this.lengths = [], this.used = 0, ss > 0 && (this.starts.push(0), this.lengths.push(ss))
  }
  allocate(ss) {
    let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.capacity;
    const {
      starts: Gs,
      lengths: us
    } = this;
    for (let ns = 0; ns < Gs.length && Gs[ns] + ss <= ws; ns++) {
      if (us[ns] < ss) continue;
      const ws = Gs[ns];
      return us[ns] === ss ? (Gs.splice(ns, 1), us.splice(ns, 1)) : (Gs[ns] += ss, us[ns] -= ss), this.used += ss, ws
    }
    return -1
  }
  free(ss, ws) {
    this.used -= ws;
    const Gs = Math.min(ss + ws, this.capacity);
    Gs > ss && this.release(ss, Gs - ss)
  }
  take(ss, ws) {
    const {
      starts: Gs,
      lengths: us
    } = this;
    let ns = Gs.length - 1;
    for (; ns >= 0 && Gs[ns] > ss;) ns--;
    if (ns < 0 || ss + ws > Gs[ns] + us[ns]) throw new Error(`RangeAllocator: [${ss}, ${ss+ws}) is not free`);
    const cs = Gs[ns] + us[ns];
    Gs[ns] === ss ? cs === ss + ws ? (Gs.splice(ns, 1), us.splice(ns, 1)) : (Gs[ns] = ss + ws, us[ns] = cs - ss - ws) : (us[ns] = ss - Gs[ns], cs > ss + ws && (Gs.splice(ns + 1, 0, ss + ws), us.splice(ns + 1, 0, cs - ss - ws))), this.used += ws
  }
  grow(ss) {
    const ws = this.capacity;
    this.capacity = ss, this.release(ws, ss - ws)
  }
  truncate(ss) {
    const {
      starts: ws,
      lengths: Gs
    } = this;
    for (let us = ws.length - 1; us >= 0 && ws[us] + Gs[us] > ss; us--) ws[us] >= ss ? (ws.splice(us, 1), Gs.splice(us, 1)) : Gs[us] = ss - ws[us];
    this.capacity = ss
  }
  release(ss, ws) {
    const {
      starts: Gs,
      lengths: us
    } = this;
    let ns = 0,
      cs = Gs.length;
    for (; ns < cs;) {
      const ws = ns + cs >> 1;
      Gs[ws] < ss ? ns = ws + 1 : cs = ws
    }
    const Es = ns,
      Ks = Es > 0 && Gs[Es - 1] + us[Es - 1] === ss,
      bs = Es < Gs.length && ss + ws === Gs[Es];
    Ks && bs ? (us[Es - 1] += ws + us[Es], Gs.splice(Es, 1), us.splice(Es, 1)) : Ks ? us[Es - 1] += ws : bs ? (Gs[Es] = ss, us[Es] += ws) : (Gs.splice(Es, 0, ss), us.splice(Es, 0, ws))
  }
}
const bj = 256;
class oj {
  constructor(ss, ws) {
    let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = ss, this.onReplaced = ws, this.mergeGap = Gs, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.Sq = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const ns = Math.max(bj, Math.ceil(us / bj) * bj);
    this.bytes = new Uint8Array(ns), this.words = new Uint32Array(this.bytes.buffer), this.Sq = new jj(ns / bj)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(ss) {
    return Math.max(1, Math.ceil(ss / bj)) * bj
  }
  allocate(ss) {
    let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss;
    const us = oj.slotBytes(ss),
      ns = us / bj;
    let cs = this.Sq.allocate(ns);
    cs < 0 && (this.grow(this.Sq.capacity + ns), cs = this.Sq.allocate(ns));
    const Es = cs * bj;
    return this.growTo(Es + Math.max(Gs, us)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, Es, Es + us), ws && this.bytes.set(new Uint8Array(ws.buffer, ws.byteOffset, Math.min(ws.byteLength, us)), Es), this.markDirty(Es, Es + us), Es
  }
  growTo(ss) {
    const ws = Math.ceil(ss / bj);
    ws > this.Sq.capacity && this.grow(ws)
  }
  free(ss, ws) {
    this.freed.push(ss, ws)
  }
  write(ss, ws, Gs, us) {
    let ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (us <= 0) return;
    us <= 1024 && 0 === (3 & (ss | Gs | us)) ? this.copyWords(ss >> 2, ws.buffer, Gs >> 2, us >> 2) : this.bytes.set(new Uint8Array(ws.buffer, Gs, us), ss);
    let cs = ss + us;
    if (ns) {
      const ws = ss + 4 * Math.ceil(us / 4);
      this.bytes.fill(0, cs, ws), cs = ws
    }
    this.markDirty(ss, cs)
  }
  copyWords(ss, ws, Gs, us) {
    let ns = this.sourceWords.get(ws);
    ns || (ns = new Uint32Array(ws, 0, ws.byteLength >> 2), this.sourceWords.set(ws, ns));
    const cs = this.words;
    for (let Es = 0; Es < us; Es++) cs[ss + Es] = ns[Gs + Es]
  }
  move(ss, ws, Gs) {
    this.bytes.copyWithin(ws, ss, ss + Gs), this.markDirty(ws, ws + Gs)
  }
  flush() {
    for (const ws of this.retired) this.onReplaced(ws), ws.destroy();
    this.retired.length = 0;
    const ss = this.dirtyStarts.length;
    if (ss > 0) {
      const {
        dirtyStarts: ws,
        dirtyEnds: Gs,
        order: us
      } = this;
      us.length = ss;
      for (let Ks = 0; Ks < ss; Ks++) us[Ks] = Ks;
      ss > 1 && us.sort(((ss, Gs) => ws[ss] - ws[Gs]));
      const ns = this.mergeGap;
      let cs = ws[us[0]],
        Es = Gs[us[0]];
      for (let Ks = 1; Ks < ss; Ks++) {
        const ss = us[Ks];
        ws[ss] - Es <= ns ? Es = Math.max(Es, Gs[ss]) : (this.send(cs, Es), cs = ws[ss], Es = Gs[ss])
      }
      this.send(cs, Es), ws.length = 0, Gs.length = 0
    }
    this.holding = !1
  }
  ho() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const ss = this.freed;
    for (let ws = 0; ws < ss.length; ws += 2) this.Sq.free(ss[ws] / bj, ss[ws + 1] / bj);
    ss.length = 0
  }
  send(ss, ws) {
    this.device.queue.writeBuffer(this.gpu, ss, this.bytes.buffer, ss, ws - ss);
    for (const Gs of this.replaced) {
      const us = Math.min(ws, Gs.size);
      us > ss && this.device.queue.writeBuffer(Gs, ss, this.bytes.buffer, ss, us - ss)
    }
  }
  markDirty(ss, ws) {
    ss &= -4, ws = ws + 3 & -4, this.holding ? (this.dirtyStarts.push(ss), this.dirtyEnds.push(ws)) : this.send(ss, ws)
  }
  grow(ss) {
    const ws = this.Sq.capacity,
      Gs = Math.max(2 * ws, ss),
      us = new Uint8Array(Gs * bj);
    us.set(this.bytes);
    const ns = this.gpu;
    this.gpu = this.createGpu(us.byteLength), this.bytes = us, this.words = new Uint32Array(us.buffer), this.Sq.grow(Gs), ns && (this.replaced.push(ns), this.onReplaced(ns)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, ws * bj)
  }
  createGpu(ss) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: ss,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function Zj(ss) {
  return Array.isArray(ss) ? new Float32Array(ss) : ss
}

function Uj(ss, ws, Gs, us, ns) {
  const cs = Ns(ns),
    Es = Math.min(ns, us.byteLength);
  if (cs === Es && us.byteOffset % 4 === 0) return void ss.queue.writeBuffer(ws, Gs, us.buffer, us.byteOffset, cs);
  const Ks = new Uint8Array(cs);
  Ks.set(new Uint8Array(us.buffer, us.byteOffset, Es)), ss.queue.writeBuffer(ws, Gs, Ks)
}

function Pj(ss, ws, Gs) {
  const us = "linear",
    ns = "nearest";
  let cs = ns,
    Es = ns,
    Ks = "nearest",
    bs = !ws;
  switch (ss) {
    case 11:
      cs = us, Es = us;
      break;
    case 3:
      cs = us, Es = us, Ks = ws ? "linear" : "nearest";
      break;
    case 8:
      Ks = ws ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      Es = us;
      break;
    case 6:
      Es = us, Ks = ws ? "linear" : "nearest";
      break;
    case 7:
      Es = us, bs = !0;
      break;
    case 9:
      cs = us;
      break;
    case 10:
      cs = us, Ks = ws ? "linear" : "nearest";
      break;
    case 2:
      cs = us, Es = us, Gs > 1 ? (Ks = "linear", bs = !1) : bs = !0;
      break;
    case 12:
      cs = us, bs = !0;
      break;
    default:
      bs = !0
  }
  return Gs > 1 && !bs ? {
    magFilter: us,
    minFilter: us,
    mipmapFilter: "linear",
    maxAnisotropy: Gs
  } : {
    magFilter: cs,
    minFilter: Es,
    mipmapFilter: Ks,
    ...bs ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function xj(ss) {
  return 0 === ss ? "clamp-to-edge" : 2 === ss ? "mirror-repeat" : "repeat"
}
class qj {
  constructor(ss, ws) {
    let {
      vertexArena: Gs = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = ss, this.device = ws, this.buffers = new WeakMap, this.SGs = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = Gs ? this.createArena() : null
  }
  createArena() {
    return new oj(this.device, (ss => {
      var ws;
      null === (ws = this.onDestroy) || void 0 === ws || ws.call(this, ss), this.gpuBuffersVersion++
    }))
  }
  rebind(ss, ws) {
    this.engine = ss, this.device = ws, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const Gs of this.liveUploads) Gs.rebind();
    for (const Gs of this.rebindWaiters.splice(0)) Gs()
  }
  flushUploads() {
    var ss;
    null === (ss = this.arena) || void 0 === ss || ss.flush()
  }
  endUploadFrame() {
    var ss;
    null === (ss = this.arena) || void 0 === ss || ss.ho()
  }
  vertexBufferCreated(ss, ws, Gs) {
    let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Gs ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(ss);
    const ns = Zj(ws);
    ss.capacity = ns.byteLength, this.buffers.set(ss, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: Gs && null !== this.arena,
      pending: ns,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: us
    })
  }
  vertexBufferUpdated(ss, ws) {
    let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      us = arguments.length > 3 ? arguments[3] : void 0;
    const ns = this.buffers.get(ss);
    if (!ns) return;
    const cs = Zj(ws),
      Es = void 0 === us ? cs.byteLength : Math.min(us, cs.byteLength);
    this.update(ns, cs, Gs, Es)
  }
  vertexBufferFloatsUpdated(ss, ws, Gs, us) {
    const ns = this.buffers.get(ss);
    if (!ns) return;
    const cs = Gs * Float32Array.BYTES_PER_ELEMENT,
      Es = (us - Gs) * Float32Array.BYTES_PER_ELEMENT;
    ns.slot >= 0 && Es > 0 && cs + Es <= ns.size ? this.writeSlot(ns, cs, ws, ws.byteOffset + cs, Es, !1) : ns.gpu && Es > 0 && cs + Es <= ns.gpu.size ? this.device.queue.writeBuffer(ns.gpu, cs, ws.buffer, ws.byteOffset + cs, Es) : this.update(ns, ws.subarray(Gs, us), cs, Es)
  }
  indexBufferCreated(ss, ws) {
    let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(ss);
    const us = function(ss) {
      if (ss instanceof Uint16Array || ss instanceof Uint32Array) return ss;
      for (let ws = 0; ws < ss.length; ws++)
        if (ss[ws] >= 65535) return new Uint32Array(ss);
      return new Uint16Array(ss)
    }(ws);
    ss.is32Bits = 4 === us.BYTES_PER_ELEMENT, ss.capacity = us.byteLength, this.buffers.set(ss, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: us,
      ownsPending: us !== ws,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: Gs
    })
  }
  bufferDeleted(ss) {
    const ws = this.buffers.get(ss);
    null !== ws && void 0 !== ws && ws.gpu ? (this.destroyBuffer(ws.gpu), this.gpuBuffersVersion++) : ws && ws.slot >= 0 && (this.arena.free(ws.slot, ws.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(ss)
  }
  update(ss, ws, Gs, us) {
    if (ss.slot >= 0) this.updateSlot(ss, ws, Gs, us);
    else if (ss.gpu) {
      if (Gs + Ns(us) > ss.gpu.size) {
        const ws = this.device.createBuffer({
            label: ss.label,
            size: Ns(Math.max(2 * ss.gpu.size, Gs + us)),
            usage: ss.usage | GPUBufferUsage.COPY_SRC
          }),
          ns = this.device.createCommandEncoder();
        ns.copyBufferToBuffer(ss.gpu, 0, ws, 0, ss.gpu.size), this.device.queue.submit([ns.finish()]), this.destroyBuffer(ss.gpu), this.gpuBuffersVersion++, ss.gpu = ws
      }
      Uj(this.device, ss.gpu, Gs, ws, us)
    } else {
      const cs = new Uint8Array(ws.buffer, ws.byteOffset, us),
        Es = ss.pending;
      if (Es && ss.ownsPending && Gs + us <= Es.byteLength) new Uint8Array(Es.buffer, Es.byteOffset, Es.byteLength).set(cs, Gs);
      else if (Es && 0 === Gs && us === Es.byteLength && ws.byteLength === us) ss.pending = ws, ss.ownsPending = !1;
      else {
        var ns;
        const ws = new Uint8Array(Math.max(null !== (ns = null === Es || void 0 === Es ? void 0 : Es.byteLength) && void 0 !== ns ? ns : 0, Gs + us));
        Es && ws.set(new Uint8Array(Es.buffer, Es.byteOffset, Es.byteLength)), ws.set(cs, Gs), ss.pending = ws, ss.ownsPending = !0
      }
    }
  }
  updateSlot(ss, ws, Gs, us) {
    const ns = this.arena;
    Gs + Ns(us) > ss.size && (ss.size = Ns(Math.max(2 * ss.size, Gs + us)), ns.growTo(ss.slot + ss.size), this.gpuBuffersVersion++), 0 === us ? this.writeSlot(ss, Gs, Qj, 0, 4, !1) : this.writeSlot(ss, Gs, ws, ws.byteOffset, us, !0)
  }
  writeSlot(ss, ws, Gs, us, ns, cs) {
    const Es = ws + (cs ? Ns(ns) : ns);
    Es > ss.slotBytes && this.moveSlot(ss, Es), this.arena.write(ss.slot + ws, Gs, us, ns, cs)
  }
  moveSlot(ss, ws) {
    const Gs = this.arena,
      us = oj.slotBytes(Math.max(ws, Math.min(2 * ss.slotBytes, ss.size))),
      ns = Gs.allocate(us, null, ss.size);
    Gs.move(ss.slot, ns, ss.slotBytes), Gs.free(ss.slot, ss.slotBytes), ss.slot = ns, ss.slotBytes = us, this.gpuBuffersVersion++
  }
  cover(ss, ws) {
    const Gs = this.buffers.get(ss);
    if (!Gs || Gs.slot < 0) return !1;
    const us = Math.min(ws, Gs.size);
    return !(us <= Gs.slotBytes) && (this.moveSlot(Gs, us), !0)
  }
  destroyBuffer(ss) {
    var ws;
    null === (ws = this.onDestroy) || void 0 === ws || ws.call(this, ss), ss.destroy()
  }
  gpuBuffer(ss) {
    const ws = this.buffers.get(ss);
    if (!ws) return null;
    if (ws.slot >= 0) return this.arena.buffer;
    if (ws.arena && ws.pending) {
      const ss = ws.pending,
        Gs = this.arena;
      return ws.size = Ns(ss.byteLength), ws.slotBytes = oj.slotBytes(function(ss) {
        const ws = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength);
        let Gs = ws.length;
        if (ss.byteOffset % 4 === 0) {
          for (; Gs % 4 !== 0 && 0 === ws[Gs - 1];) Gs--;
          if (Gs % 4 === 0) {
            const ws = new Uint32Array(ss.buffer, ss.byteOffset, Gs / 4);
            let us = ws.length;
            for (; us > 0 && 0 === ws[us - 1];) us--;
            Gs = 4 * us
          }
        }
        for (; Gs > 0 && 0 === ws[Gs - 1];) Gs--;
        return Gs
      }(ss)), ws.slot = Gs.allocate(ws.slotBytes, ss, ws.size), ws.pending = null, Gs.buffer
    }
    if (!ws.gpu && ws.pending) {
      const ss = ws.pending;
      ws.gpu = this.device.createBuffer({
        label: ws.label,
        size: Ns(ss.byteLength),
        usage: ws.usage
      }), Uj(this.device, ws.gpu, 0, ss, ss.byteLength), ws.pending = null
    }
    return ws.gpu
  }
  gpuOffset(ss) {
    var ws, Gs;
    const us = null !== (ws = null === (Gs = this.buffers.get(ss)) || void 0 === Gs ? void 0 : Gs.slot) && void 0 !== ws ? ws : -1;
    return us < 0 ? 0 : us
  }
  gpuEnd(ss) {
    var ws, Gs;
    const us = this.buffers.get(ss);
    return us ? us.slot >= 0 ? us.slot + us.size : null !== (ws = null === (Gs = us.gpu) || void 0 === Gs ? void 0 : Gs.size) && void 0 !== ws ? ws : 0 : 0
  }
  vertexInput(ss, ws, Gs) {
    var us, ns, cs, Es;
    return null !== (us = null !== (ns = Gs && this.modelInput(Gs, ws)) && void 0 !== ns ? ns : null === (cs = null !== (Es = this.SGs.get(ss)) && void 0 !== Es ? Es : this.batchUploads.get(ss)) || void 0 === cs ? void 0 : cs.inputs[ws]) && void 0 !== us ? us : null
  }
  modelInput(ss, ws) {
    const Gs = this.geometrySlot(ss);
    let us = Gs.inputs.get(ws);
    if (void 0 === us) {
      const ns = ss.vertexAttributes.find((ss => ss.kind === ws));
      us = ns ? new kw(this.modelKey(Gs, ns.data, !1), ns.offset, ns.stride, ns.components, !1, ns.glType, ns.isNormalized) : null, Gs.inputs.set(ws, us)
    }
    return us
  }
  modelIndex(ss) {
    return ss.indexData && this.modelKey(this.geometrySlot(ss), ss.indexData, !0)
  }
  geometrySlot(ss) {
    var ws;
    let Gs = ss.gpu[Os.e.lite];
    if ((null === (ws = Gs) || void 0 === ws ? void 0 : ws.epoch) !== this.epoch) {
      const ws = new Map,
        us = () => {
          for (const ss of ws.values()) this.bufferDeleted(ss)
        },
        ns = ss => {
          const Gs = ws.get(ss);
          Gs && this.vertexBufferUpdated(Gs, ss)
        };
      Gs = {
        keys: ws,
        inputs: new Map,
        release: us,
        updated: ns,
        epoch: this.epoch
      }, ss.gpu[Os.e.lite] = Gs
    }
    return Gs
  }
  modelKey(ss, ws, Gs) {
    let us = ss.keys.get(ws);
    if (!us) {
      if (Gs) {
        const ss = {
          capacity: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(ss, ws, "model-indices"), us = ss
      } else us = {
        capacity: 0
      }, this.vertexBufferCreated(us, ws, !1, "model-vertices");
      ss.keys.set(ws, us)
    }
    return us
  }
  indexFormat(ss) {
    return ss.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(ss, ws) {
    --ss.refs > 0 || (this.releaseTexture(ss), Jj(ss.images), null !== ws && this.textures.delete(ws))
  }
  load(ss, ws) {
    const {
      epoch: Gs
    } = this, us = ws.decoded = async function(ss) {
      if ("cube" === ss.kind) return async function(ss) {
        if (6 !== ss.length) throw new Error(`${ss.length} files where six faces were expected`);
        const ws = await Kj(ss.map((ss => ww(ss)))),
          Gs = ws[0].width;
        return Kj(ws.map((async ss => {
          if (ss.width === Gs && ss.height === Gs) return ss;
          try {
            return await createImageBitmap(ss, {
              ...is,
              resizeWidth: Gs,
              resizeHeight: Gs
            })
          } finally {
            ss.close()
          }
        })))
      }(ss.files);
      if ("data" === ss.kind && ss.data) return [await createImageBitmap(new Blob([ss.data]), is)];
      return [await ww(kj(ss))]
    }(ss.source).then((ss => {
      0 === ws.refs || Gs !== this.epoch ? Jj(ss) : ws.images = ss
    }));
    this.track(ws, kj(ss.source), us, (() => {
      ws.wanted && !ws.failed && ws.refs > 0 && this.upload(ss, ws)
    }))
  }
  canvasUpdated(ss, ws, Gs) {
    const {
      state: us
    } = this.textureSlot(ss);
    us.dynamicSource = {
      invertY: ws,
      premultiplied: Gs
    }, us.dynamic && this.pushDynamic(ss.source, us)
  }
  bindEngineTexture(ss, ws) {
    this.handleBindings.set(ss, ws)
  }
  async atlasArrays(ss) {
    const {
      device: ws,
      epoch: Gs
    } = this;
    let us;
    try {
      us = await uw(ws, ss)
    } catch (cs) {
      if (Gs === this.epoch) {
        if (!Zw(ws)) throw cs;
        await new Promise((ss => {
          this.rebindWaiters.push(ss)
        }))
      }
      return this.atlasArrays(ss)
    }
    if (us.forEach(((ws, Gs) => {
        this.atlasSources.has(ws) || this.atlasSources.set(ws, {
          sources: ss,
          index: Gs,
          stride: us[0].layers
        })
      })), Gs !== this.epoch) return us;
    const ns = (0, wj.c)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const Es of us) this.handleBindings.has(Es) || this.handleBindings.set(Es, {
      view: Es.texture.createView({
        dimension: "2d-array"
      }),
      sampler: ns
    });
    return us
  }
  boundTexture(ss) {
    const ws = this.handleBindings.get(ss);
    if (ws) return ws;
    const Gs = this.atlasSources.get(ss);
    if (Gs) return this.rebuildAtlas(ss, Gs), null;
    const us = ss;
    if (us.released) return null;
    const ns = this.textureSlot(us, !0),
      {
        state: cs
      } = ns;
    if (!cs.view && (cs.wanted = !0, cs.loading || cs.failed || this.upload(us, cs), !cs.view)) return null;
    const Es = this.chosenSampler(us, ns),
      Ks = ns.bound;
    return Ks && Ks.view === cs.view && Ks.sampler === Es ? Ks : (ns.bound = {
      view: cs.view,
      sampler: Es
    }, ns.bound)
  }
  rebuildAtlas(ss, ws) {
    let {
      sources: Gs,
      index: us,
      stride: ns
    } = ws;
    if (this.atlasRebuilds.has(ss)) return;
    this.atlasRebuilds.add(ss);
    const {
      epoch: cs
    } = this;
    this.atlasArrays(Gs).then((ws => {
      ws[0].layers === ns && ws[us] ? cs === this.epoch && this.handleBindings.set(ss, this.handleBindings.get(ws[us])) : console.error(`Lite: the new device splits the atlas ${sw(Gs.urls[0])} into other arrays than its materials read`)
    }), (ss => {
      console.error(`Lite: could not build the atlas ${sw(Gs.urls[0])} again on a new device`, ss)
    }))
  }
  textureLoaded(ss) {
    var ws, Gs;
    return null !== (ws = null === (Gs = this.heldSlot(ss)) || void 0 === Gs ? void 0 : Gs.state.decoded) && void 0 !== ws ? ws : null
  }
  textureFailed(ss) {
    var ws;
    return !0 === (null === (ws = this.heldSlot(ss)) || void 0 === ws ? void 0 : ws.state.failed)
  }
  heldSlot(ss) {
    const ws = ss.gpu[Os.e.lite];
    return (null === ws || void 0 === ws ? void 0 : ws.epoch) === this.epoch ? ws : void 0
  }
  chosenSampler(ss, ws) {
    const {
      samplingMode: Gs,
      wrapU: us,
      wrapV: ns
    } = ss.sampler, cs = ws.state.hasMips, Es = function(ss, ws) {
      const {
        bilinear: Gs,
        trilinear: us
      } = Os.g;
      return !ws && ss !== Gs || 11 !== ss && ss !== us && ss !== Gs ? 1 : 4
    }(Gs, cs), Ks = ws.sampler;
    if (Ks && Ks.samplingMode === Gs && Ks.hasMips === cs && Ks.anisotropy === Es && Ks.wrapU === us && Ks.wrapV === ns) return Ks.sampler;
    const bs = this.samplerFor(Gs, cs, Es, us, ns);
    return ws.sampler = {
      samplingMode: Gs,
      hasMips: cs,
      anisotropy: Es,
      wrapU: us,
      wrapV: ns,
      sampler: bs
    }, bs
  }
  releaseTexture(ss) {
    var ws, Gs;
    ss.view && (null === (Gs = this.onDestroy) || void 0 === Gs || Gs.call(this, ss.view));
    null === (ws = ss.destroy) || void 0 === ws || ws.call(ss)
  }
  textureSlot(ss) {
    let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const Gs = ss.gpu[Os.e.lite];
    if ((null === Gs || void 0 === Gs ? void 0 : Gs.epoch) === this.epoch) return Gs;
    const us = function(ss) {
      let {
        source: ws,
        sampler: Gs
      } = ss;
      return "canvas" === ws.kind ? null : `${ws.kind}|${kj(ws)}|${Gs.noMipmap}|${Gs.samplingMode}|${Gs.invertY}`
    }(ss);
    let ns = null === us ? void 0 : this.textures.get(us);
    var cs;
    ns || (ns = {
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
      dynamicSource: null !== (cs = null === Gs || void 0 === Gs ? void 0 : Gs.state.dynamicSource) && void 0 !== cs ? cs : null
    }, null !== us && (this.textures.set(us, ns), this.load(ss, ns), ws && !Gs && this.firstBindDecodes++));
    ns.refs++;
    const Es = ns,
      {
        epoch: Ks
      } = this,
      bs = {
        state: ns,
        bound: null,
        sampler: null,
        release: () => {
          Ks === this.epoch && this.releaseSlot(Es, us)
        },
        epoch: Ks
      };
    return ss.gpu[Os.e.lite] = bs, bs
  }
  samplerFor(ss, ws, Gs, us, ns) {
    const cs = `${ss}|${ws}|${Gs}|${us}|${ns}`;
    let Es = this.samplers.get(cs);
    if (!Es) {
      const Ks = {
        ...Pj(ss, ws, Gs),
        addressModeU: xj(us),
        addressModeV: xj(ns)
      };
      Es = (0, wj.c)(this.engine, Ks), this.samplers.set(cs, Es)
    }
    return Es
  }
  upload(ss, ws) {
    const {
      source: Gs,
      sampler: us
    } = ss;
    ws.hasMips = !us.noMipmap, "canvas" === Gs.kind ? this.createDynamic(Gs, ws) : "cube" === Gs.kind ? this.uploadCube(ws, Gs.luminance) : this.uploadImage(ws, !0 === us.invertY, Gs.url)
  }
  uploadImage(ss, ws, Gs) {
    const [us] = ss.images;
    ss.images = null;
    const {
      epoch: ns
    } = this, cs = (0, Gj.e)(this.engine, us, {
      mipMaps: ss.hasMips,
      invertY: ws,
      srgb: !1
    }).then((ws => {
      us.close(), 0 !== ss.refs && ns === this.epoch ? (ss.view = ws.view, ss.destroy = ws.texture.destroy.bind(ws.texture)) : ws.texture.destroy()
    }));
    this.track(ss, Gs, cs)
  }
  track(ss, ws, Gs, us) {
    const {
      epoch: ns
    } = this;
    ss.loading = !0, this.pending++, Gs.catch((Gs => {
      ns === this.epoch && (ss.failed = !0, console.warn(`Lite: could not load texture ${sw(ws)}`, Gs), (0, Os.Z)(ws, Gs))
    })).finally((() => {
      ns === this.epoch && (ss.loading = !1, this.pending--, null === us || void 0 === us || us())
    }))
  }
  uploadCube(ss, ws) {
    const Gs = ss.images;
    ss.images = null;
    const us = Ej(this.engine, this.device, Gs, (0, Os.v)(ws), ss.hasMips);
    ss.view = us.createView({
      dimension: "cube"
    }), ss.destroy = () => {
      us.destroy()
    }
  }
  createDynamic(ss, ws) {
    const {
      canvas: Gs
    } = ss, us = (0, uj.b)(this.engine, Math.max(1, Gs.width), Math.max(1, Gs.height), {
      mipMaps: ws.hasMips,
      srgb: !1
    });
    ws.dynamic = us, ws.view = us.view, ws.destroy = () => {
      us.texture.destroy()
    }, this.pushDynamic(ss, ws)
  }
  pushDynamic(ss, ws) {
    const Gs = ws.dynamicSource,
      us = ws.dynamic,
      {
        canvas: ns
      } = ss;
    if (Gs && us && 0 !== ns.width && 0 !== ns.height) return ns.width !== us.width || ns.height !== us.height ? (this.releaseTexture(ws), ws.dynamic = null, ws.view = null, void this.createDynamic(ss, ws)) : void(0, uj.d)(this.engine, us, ns, {
      invertY: Gs.invertY,
      premultiplyAlpha: Gs.premultiplied
    })
  }
}

function kj(ss) {
  return "cube" === ss.kind ? ss.rootUrl : "canvas" === ss.kind ? "canvas" : ss.url
}
const Qj = new Uint8Array(4);
var Mj = Gs(42798);

function lj(ss) {
  const ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  ss._colorAttachment.storeOp = ss._targetSignature._sampleCount > 1 ? ws : "store";
  const Gs = ss._renderPassDescriptor.depthStencilAttachment;
  Gs && (Gs.depthStoreOp = ws, Gs.stencilStoreOp && (Gs.stencilStoreOp = ws))
}
var Cj = Gs(41747),
  mj = Gs(41284),
  gj = Gs(41319),
  rj = Gs(41351),
  Dj = Gs(43857);
const yj = new Float64Array([1, 1, 1]),
  Fj = new Float64Array([0, 1, 0]),
  zj = new Float64Array(4),
  Oj = new Float32Array(16),
  Ij = new Float64Array(3),
  ej = new Float64Array(4);

function Bj(ss, ws, Gs) {
  ss.fov = ws.fov, ss.near = ws.near, ss.far = ws.far, ss.renderWidth = Gs.renderWidth, ss.renderHeight = Gs.renderHeight, (0, rj.p)(ws.holderRotation, 0, zj, 0), (0, rj.b)(yj, 0, zj, 0, ws.holderPosition, 0, Oj);
  const us = ws.Lws;
  Ij[0] = us[0], Ij[1] = us[1], Ij[2] = us[2] + 1;
  const ns = ss.viewMatrix;
  (0, rj.h)(us, Ij, Fj, ns), (0, rj.f)(ns, 0, ns), (0, rj.k)(ns, Oj, 0, ns), (0, rj.f)(ns, 0, ns);
  const cs = ss.worldMatrix;
  (0, rj.f)(ns, 0, cs), ss.eye[0] = cs[12], ss.eye[1] = cs[13], ss.eye[2] = cs[14], ej[0] = ss.fov, ej[1] = ss.renderWidth / ss.renderHeight, ej[2] = ss.near, ej[3] = ss.far, (0, rj.o)(ej, ss.projectionMatrix), (0, rj.k)(ns, ss.projectionMatrix, 0, ss.viewProjectionMatrix), (0, Dj.e)(ss.viewProjectionMatrix, ss.frustum)
}

function Hj(ss, ws) {
  let Gs = ss.frustumPlanes;
  Gs || (Gs = ss.frustumPlanes = Array.from({
    length: 6
  }, (() => new Cj.e(0, 0, 0, 0))));
  for (let us = 0; us < 6; us++) {
    const ss = Gs[us].normal;
    ss._x = ws[4 * us], ss._y = ws[4 * us + 1], ss._z = ws[4 * us + 2], ss._isDirty = !0, Gs[us].d = ws[4 * us + 3]
  }
}

function Tj(ss, ws) {
  const Gs = ws.clearColor;
  ss.clearColour[0] = Gs.r, ss.clearColour[1] = Gs.g, ss.clearColour[2] = Gs.b, ss.clearColour[3] = Gs.a;
  const us = ws.ambientColor;
  ss.ambientColour[0] = us.r, ss.ambientColour[1] = us.g, ss.ambientColour[2] = us.b, ss.animationRatio = ws.animationRatio, ss.frameId = ws.frameId, ss.version++
}

function hj(ss, ws) {
  (0, gj.I)(ws, ss.skyLightColour, 0, ss.ambientLightColour, 0), ss.sEs.set(ws.sEs)
}

function Sj(ss) {
  const ws = ss.model.view;
  return ws.animTick = (0, mj.d)(), ws.timeMs = performance.now(), Tj(ws, ss.Zq), ss.YZ.zP && hj(ws, ss), ss.model.update(ws.frameId), ws
}

function tj(ss) {
  const ws = ss.Zq,
    {
      view: Gs,
      Vws: us
    } = ss.model;
  return Bj(Gs, us, ws.NP()), ws.onBeforeRenderObservable.notifyObservers(ws), Hj(ws, Gs.frustum), ws.onBeforeCameraRenderObservable.notifyObservers(ws.activeCamera), Sj(ss)
}
var Rj = Gs(41422),
  Wj = Gs(41805);

function Vj(ss) {
  var ws, Gs;
  const us = (0, Fs.hb)(ss);
  if (!us || us.diffuseTexture && (0, Wj.i)(ss)) return null;
  const ns = null === (ws = (0, Fs.s)(us, Ds.j.name)) || void 0 === ws ? void 0 : ws.state,
    cs = null === (Gs = (0, Fs.s)(us, qK.c.name)) || void 0 === Gs ? void 0 : Gs.state,
    Es = new Float32Array(16);
  return function(ss, ws, Gs, us, ns) {
    var cs, Es;
    const Ks = gn;
    ns.set(ss.diffuseColor, Ks.diffuse), ns[Ks.diffuse + 3] = ss.alpha, ns.set(ss.ambientColor, Ks.ambientAndCutoff), ns[Ks.ambientAndCutoff + 3] = ss.alphaCutOff, ns.set(ss.emissiveColor, Ks.emissiveAndLevel), ns[Ks.emissiveAndLevel + 3] = null !== (cs = null === (Es = ss.diffuseTexture) || void 0 === Es ? void 0 : Es.level) && void 0 !== cs ? cs : 1, ns[Ks.anim + 3] = us ? 1 : 0, null !== ws && void 0 !== ws && ws.animDataPerTex ? (ns[Ks.anim + 1] = mj.c, ns[Ks.anim + 2] = ws.animDataPerTex.length / 3 - 1) : Gs && (ns[Ks.anim + 1] = Gs.numAnimStates, ns[Ks.anim + 2] = Gs.ticksPerAnimState)
  }(us, ns, cs, (0, Wj.k)(ss), Es), {
    model: us,
    atlas: ns,
    texture: ns ? "atlas" : us.diffuseTexture ? "single" : "none",
    animated: ns ? !!ns.animDataPerTex : !!cs,
    liquid: (0, Wj.j)(ss),
    customRenderMat: (0, Wj.i)(ss),
    uniformData: Es
  }
}
var Lj = Gs(5262);
class pj {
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
class vj {
  constructor(ss, ws) {
    this.arena = ss, this.Sq = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.Sq = new jj(ws);
    const Gs = new pj(ws);
    Gs.buffer = this.createBuffer(Gs, !1), this.backings.push(Gs), this.refresh()
  }
  get capacity() {
    return this.Sq.capacity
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
    for (const ws of this.backings) ss += ws.units * (this.arena.unitBytes + (ws.twin ? this.arena.twinUnitBytes : 0));
    return ss
  }
  holds(ss) {
    return ss.start + ss.length <= this.usable
  }
  bindable(ss) {
    return !ss || !!this.twin
  }
  draws(ss, ws) {
    return this.holds(ss) && this.bindable(ws)
  }
  lost(ss) {
    return this.dropped || ss.start + ss.length > this.capacity
  }
  write(ss, ws) {
    const {
      device: Gs,
      unitBytes: us
    } = this.arena;
    for (const ns of this.backings) {
      const cs = (ns.units - ss.start) * us;
      cs > 0 && Gs.queue.writeBuffer(ns.buffer, ss.start * us, ws, 0, Math.min(ws.byteLength, cs))
    }
  }
  writeLight(ss, ws) {
    const {
      device: Gs,
      twinUnitBytes: us,
      verticesPerUnit: ns
    } = this.arena, {
      light: cs,
      count: Es
    } = this.arena.twinLight(ws, Math.min(ws.length, ss.length * ns));
    for (const Ks of this.backings) {
      Ks.twin || (Ks.twin = this.createBuffer(Ks, !0));
      const ws = (Ks.units - ss.start) * ns;
      ws > 0 && Gs.queue.writeBuffer(Ks.twin, ss.start * us, cs, 0, Math.min(Es, ws))
    }
  }
  grow(ss) {
    this.arena.assertNotDrawing();
    const {
      device: ws,
      unitBytes: Gs,
      label: us
    } = this.arena, ns = this.backings[this.backings.length - 1], cs = new pj(ss), Es = ws.createCommandEncoder({
      label: `${us}-grow`
    });
    cs.buffer = this.createBuffer(cs, !1), Es.copyBufferToBuffer(ns.buffer, 0, cs.buffer, 0, ns.units * Gs), ns.twin && (cs.twin = this.createBuffer(cs, !0), Es.copyBufferToBuffer(ns.twin, 0, cs.twin, 0, ns.units * this.arena.twinUnitBytes)), ws.queue.submit([Es.finish()]), this.backings.push(cs), this.Sq.grow(ss)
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
  createBuffer(ss, ws) {
    const {
      device: Gs,
      unitBytes: us,
      twinUnitBytes: ns,
      usage: cs,
      label: Es
    } = this.arena;
    Gs.pushErrorScope("out-of-memory");
    const Ks = Gs.createBuffer({
      label: ws ? `${Es}-light` : Es,
      size: ss.units * (ws ? ns : us),
      usage: (ws ? this.arena.twinUsage : cs) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, Gs.popErrorScope().then((Gs => {
      this.arena.awaitingVerdict--, this.settle(ss, ws, !Gs, !0)
    }), (Gs => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${Es} buffer, taken as failed: ${String(Gs)}`), this.settle(ss, ws, !1, !1)
    })), Ks
  }
  settle(ss, ws, Gs, us) {
    const ns = this.backings.indexOf(ss);
    if (!(this.dropped || ns < 0)) {
      if (!Gs) {
        if (us && this.arena.ranOutOfMemory(ss.units, ss.units * (ws ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === ns) return void this.drop();
        for (const ss of this.backings.splice(ns)) ss.destroy();
        return this.Sq.truncate(this.backings[ns - 1].units), this.growable = !1, void this.promote()
      }
      ws ? ss.twinReady = !0 : (ss.bufferReady = !0, this.arena.allocatedBuffer(ss.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: ss
    } = this;
    let ws = 0;
    for (; ws + 1 < ss.length && ss[ws].ready && ss[ws + 1].ready;) ws++;
    for (const Gs of ss.splice(0, ws)) Gs.destroy();
    this.refresh()
  }
  refresh() {
    const ss = this.backings[0];
    this.buffer = ss.buffer, this.twin = ss.twinReady ? ss.twin : null, this.usable = !this.dropped && ss.bufferReady ? ss.units : 0
  }
}
class Yj {
  constructor(ss, ws, Gs, us) {
    let {
      verticesPerUnit: ns = 1,
      twinUsage: cs = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = ss, this.unitBytes = ws, this.usage = Gs, this.label = us, this.pages = [], this.Ho = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, Tw.b)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), ws % 4 !== 0) throw new Error(`${us}: ${ws}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = ns, this.twinUsage = cs, this.twinValueBytes = ns > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * ns
  }
  twinLight(ss, ws) {
    if (4 === this.twinValueBytes) return this.widened.length < ws && (this.widened = new Float32Array(Math.max(ws, 2 * this.widened.length))), this.widened.set(ss.subarray(0, ws)), {
      light: this.widened,
      count: ws
    };
    const Gs = ws % this.verticesPerUnit;
    if (0 === Gs) return {
      light: ss,
      count: ws
    };
    const us = ws - Gs + this.verticesPerUnit;
    return this.padded.length < us && (this.padded = new Uint16Array(Math.max(us, 2 * this.padded.length))), this.padded.set(ss.subarray(0, ws)), this.padded.fill(0, ws, us), {
      light: this.padded,
      count: us
    }
  }
  allocate(ss) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), ss > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const ns of this.pages) {
      const ws = ns.Sq.allocate(ss);
      if (ws >= 0) return {
        page: ns,
        start: ws,
        length: ss
      }
    }
    const ws = this.pages[this.pages.length - 1];
    if (null !== ws && void 0 !== ws && ws.canGrow) {
      const Gs = Math.min(this.ceiling, Math.max(2 * ws.capacity, ws.capacity + ss));
      if (Gs - ws.capacity >= ss) return ws.grow(Gs), {
        page: ws,
        start: ws.Sq.allocate(ss),
        length: ss
      }
    }
    ws && ws !== this.pages[0] && 0 === ws.Sq.used && ws.drop();
    const Gs = Math.floor(1048576 / this.unitBytes),
      us = new vj(this, Math.max(ss, Math.min(this.ceiling, Gs)));
    return this.pages.push(us), {
      page: us,
      start: us.Sq.allocate(ss),
      length: ss
    }
  }
  free(ss) {
    this.assertNotDrawing(), ss.page.Sq.free(ss.start, ss.length), this.dropIfEmpty(ss.page)
  }
  reallocate(ss, ws, Gs) {
    if (this.assertNotDrawing(), !ss.page.draws(ss, Gs)) {
      this.free(ss);
      const Gs = this.allocate(ws);
      return Gs && {
        range: Gs,
        Uo: !1
      }
    }
    if (ss.page.Sq.free(ss.start, ss.length), ws <= this.limit)
      for (const ns of this.pages) {
        const us = ns.bindable(Gs) ? ns.Sq.allocate(ws, ns.usable) : -1;
        if (us >= 0) return this.dropIfEmpty(ss.page), {
          range: {
            page: ns,
            start: us,
            length: ws
          },
          Uo: !1
        }
      }
    ss.page.Sq.take(ss.start, ss.length);
    const us = this.allocate(ws);
    return !us || us.page.draws(us, Gs) ? (this.free(ss), us && {
      range: us,
      Uo: !1
    }) : {
      range: us,
      Uo: !0
    }
  }
  dropIfEmpty(ss) {
    0 === ss.Sq.used && ss !== this.pages[0] && ss !== this.pages[this.pages.length - 1] && ss.drop()
  }
  retire() {
    for (const ss of this.pages) ss.retire()
  }
  remove(ss) {
    const ws = this.pages.indexOf(ss);
    ws >= 0 && this.pages.splice(ws, 1)
  }
  ranOutOfMemory(ss, ws) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${ws}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, ss), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, ss) / 2));
    const Gs = performance.now();
    Gs >= this.shortageUntil && (this.forgetFailedAt = Gs + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = Gs + 1e3)
  }
  allocatedBuffer(ss) {
    ss >= this.failed && (this.failed = 1 / 0);
    const ws = Math.min(2 * ss, Math.floor((ss + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, ws))
  }
  stats() {
    let ss = 0,
      ws = 0,
      Gs = 0,
      us = 0;
    for (const ns of this.pages) ss += ns.capacity, ws += ns.Sq.used, Gs += ns.hasTwin ? ns.capacity * this.twinUnitBytes : 0, us += ns.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: ss * this.unitBytes,
      usedBytes: ws * this.unitBytes,
      twinBytes: Gs,
      allocatedBytes: us
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: ss,
      maxStorageBufferBindingSize: ws
    } = this.device.limits;
    let Gs = Math.floor(Math.min(67108864, ss) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (Gs = Math.min(Gs, Math.floor(ws / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (Gs = Math.min(Gs, Math.floor(ws / this.twinUnitBytes))), Gs
  }
}
const aj = 16383;

function fj(ss, ws, Gs, us, ns) {
  let cs = 0;
  for (let Es = Gs; Es < us; Es += aj) ss.drawIndexed(6 * Math.min(aj, us - Es), 1, 0, ws + 4 * Es, ns), cs++;
  return cs
}
class Nj {
  constructor(ss, ws) {
    this.recordsGroup = ws, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const Gs = OG.d.strideWithoutAtlas;
    this.vertexArena = new Yj(ss, Gs, GPUBufferUsage.VERTEX, `terrain-vertices-${Gs}`), this.quadArena = new Yj(ss, Rj.d, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const us = (0, IG.h)(new Uint16Array(98298), aj);
    this.quadPattern = ss.createBuffer({
      label: "terrain-quad-pattern",
      size: us.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), ss.queue.writeBuffer(this.quadPattern, 0, us)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  replace(ss, ws, Gs, us, ns) {
    const cs = ws.packedVertices,
      Es = cs ? this.quadArena : this.vertexArena,
      Ks = cs ? Gs : us,
      bs = ss.vertices;
    let os;
    if (bs && bs.page.arena === Es) os = Es.reallocate(bs, Ks, ns);
    else {
      const ss = Es.allocate(Ks),
        ws = !!ss && !!bs && bs.page.draws(bs, ns) && !ss.page.draws(ss, ns);
      !ws && bs && bs.page.arena.free(bs), os = ss && {
        range: ss,
        Uo: ws
      }
    }
    if (!os) return ss.vertices = null, ss.lit = !1, "tooBig";
    const {
      range: Zs
    } = os, Us = cs ? new Uint8Array(cs.buffer, cs.byteOffset, cs.byteLength) : new Uint8Array(ws.vertices);
    return Zs.page.write(Zs, Us), os.Uo ? Zs : (ss.vertices = Zs, ss.lit = !1, "placed")
  }
  setLight(ss, ws) {
    const {
      vertices: Gs
    } = ss;
    Gs && 0 !== ws.length && Gs.page.live && (ws.length < ss.vertexCount ? Gs.page.arena.warnOnce("shortLight", `a part's ${ws.length} light values are fewer than its ${ss.vertexCount} vertices, so its light is left as it was`) : (Gs.page.writeLight(Gs, ws), ss.lit = !0))
  }
  lightFullSky(ss, ws) {
    this.fullSky.length < ws && (this.fullSky = new Uint16Array(Math.max(ws, 4096)).fill(Lj.f));
    for (const Gs of ss) {
      const ss = Gs.vertices;
      ss.page.live && (ss.page.writeLight(ss, this.fullSky), Gs.lit = !0)
    }
  }
  backed(ss) {
    const {
      vertices: ws
    } = ss;
    return !!ws && ws.page.holds(ws)
  }
  lost(ss) {
    const {
      vertices: ws
    } = ss;
    return !!ws && ws.page.lost(ws)
  }
  release(ss) {
    ss.vertices && ss.vertices.page.arena.free(ss.vertices), ss.vertices = null, ss.lit = !1
  }
  setDrawing(ss) {
    this.forgetBound()
  }
  draw(ss, ws, Gs) {
    let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ws.faceCount;
    const cs = ws.vertices,
      Es = cs.page,
      Ks = Gs ? Es.twin : null;
    if (!Es.holds(cs) || Gs && !Ks) return 0;
    const {
      verticesPerUnit: bs
    } = Es.arena;
    let os = cs.start * bs;
    this.boundPattern || (ss.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const Zs = us + ns;
    if (bs > 1) return Es.buffer === this.boundRecords && Ks === this.boundRecordsLight || (ss.setBindGroup(1, this.recordsGroup(Es.buffer, Ks)), this.boundRecords = Es.buffer, this.boundRecordsLight = Ks), fj(ss, os, us, Zs, ws.slot);
    Es.buffer !== this.boundVertices && (ss.setVertexBuffer(0, Es.buffer), this.boundVertices = Es.buffer), Ks && Ks !== this.boundLight && (ss.setVertexBuffer(1, Ks), this.boundLight = Ks);
    const Us = ws.faceCount;
    return Zs <= Us ? fj(ss, os, us, Zs, ws.slot) : fj(ss, os, us, Us, ws.slot) + fj(ss, os, Math.max(us, Us) - Us, Zs - Us, ws.slot)
  }
  get buffersAwaitingVerdict() {
    let ss = 0;
    for (const ws of this.arenas()) ss += ws.awaitingVerdict;
    return ss
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class Xj {
  constructor(ss, ws, Gs, us) {
    this.device = ss, this.splitBefore = ws, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = ss.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const ns = ss.createShaderModule({
      label: "scene-depth-copy",
      code: (cs = Gs._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${cs?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var cs;
    ss.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: ns,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: ns,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((ss => {
      this.pipeline = ss, this.building = !1
    }), (ss => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", ss)
    })), Gs._executeWithTransmission = () => this.execute(Gs, us)
  }
  get compiling() {
    return this.building
  }
  setWanted(ss) {
    this.wanted = ss
  }
  setPlanes(ss, ws) {
    ss === this.near && ws === this.far || (this.near = ss, this.far = ws, this.unproject[0] = ss / (ws - ss), this.unproject[1] = ws * ss / (ws - ss), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var ss, ws;
    return null !== (ss = null === (ws = this.copy) || void 0 === ws ? void 0 : ws.view) && void 0 !== ss ? ss : null
  }
  execute(ss, ws) {
    var Gs;
    null === (Gs = this.retired) || void 0 === Gs || Gs.destroy(), this.retired = null;
    const us = Dw(ws),
      ns = ss._transparentBindings,
      cs = this.wanted && this.pipeline ? this.splitIndex(ns) : -1,
      Es = ss._colorAttachment,
      Ks = Es.resolveTarget;
    cs >= 0 && (Es.resolveTarget = void 0, lj(ss, !0));
    let bs = us.beginRenderPass(ss._renderPassDescriptor);
    bs.setBindGroup(0, ss._sceneBG);
    let os = this.drawList(bs, ws, ss._opaqueBindings, 0, ss._opaqueBindings.length);
    if (os += this.drawList(bs, ws, ss._directBindings, 0, ss._directBindings.length), os += this.drawList(bs, ws, ns, 0, cs >= 0 ? cs : ns.length), bs.end(), cs < 0) return os;
    lj(ss);
    const Zs = ss._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: Us,
        stencilLoadOp: Ps
      } = Zs,
      xs = Es.loadOp;
    Es.resolveTarget = Ks;
    try {
      this.copyDepth(us, ss), Es.loadOp = "load", Zs.depthLoadOp = "load", Ps && (Zs.stencilLoadOp = "load"), bs = us.beginRenderPass(ss._renderPassDescriptor), bs.setBindGroup(0, ss._sceneBG), os += this.drawList(bs, ws, ns, cs, ns.length), bs.end()
    } finally {
      Es.loadOp = xs, Zs.depthLoadOp = Us, Zs.stencilLoadOp = Ps
    }
    return os
  }
  splitIndex(ss) {
    for (let ws = 0; ws < ss.length; ws++)
      if (ss[ws].renderable === this.splitBefore) return ws;
    return -1
  }
  drawList(ss, ws, Gs, us, ns) {
    let cs = null,
      Es = 0;
    for (let Ks = us; Ks < ns; Ks++) {
      const us = Gs[Ks],
        ns = us.renderable.mesh;
      ns && !1 === ns.visible || (us.pipeline !== cs && (ss.setPipeline(us.pipeline), cs = us.pipeline), Es += us.draw(ss, ws))
    }
    return Es
  }
  copyDepth(ss, ws) {
    var Gs, us;
    const ns = (null !== (Gs = ws._config.depth) && void 0 !== Gs ? Gs : ws._config.rt)._depthTexture,
      cs = (null === (us = this.copy) || void 0 === us ? void 0 : us.source) === ns ? this.copy : this.remakeCopy(ns),
      Es = ss.beginRenderPass(cs.pass);
    Es.setPipeline(this.pipeline), Es.setBindGroup(0, cs.bindGroup), Es.draw(3), Es.end()
  }
  remakeCopy(ss) {
    var ws, Gs;
    this.retired = null !== (ws = null === (Gs = this.copy) || void 0 === Gs ? void 0 : Gs.texture) && void 0 !== ws ? ws : null;
    const us = this.device.createTexture({
        label: "scene-depth",
        size: [ss.width, ss.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      ns = us.createView(),
      cs = this.device.createBindGroup({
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
      Es = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: ns,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: ss,
      texture: us,
      view: ns,
      bindGroup: cs,
      pass: Es
    }, this.copy
  }
}
const Aj = "rgba8unorm";

function dj(ss) {
  return ss ? 15 : 1
}
class ij {
  constructor(ss, ws, Gs, us) {
    this.device = ss, this.terrain = us, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = ws._targetSignature._sampleCount > 1, this.cameraBuffer = ss.createBuffer({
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
    const ns = ss.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = ss.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: ns,
      entries: []
    });
    const cs = ss.createShaderModule({
      label: "sun-shadow-mask",
      code: (Es = this.edge, `${(0,Sw.M)()}${pu({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${Es?Ou:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${dj(Es)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${Es?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var Es;
    ss.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: ss.createPipelineLayout({
        bindGroupLayouts: [this.layout, ns, ns, hJ(ss, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: cs,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: cs,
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
    const Ks = ws._executeWithTransmission;
    ws._executeWithTransmission = ss => this.execute(ws, Gs, (() => Ks ? Ks(ss) : function(ss, ws) {
      const Gs = Dw(ws).beginRenderPass(ss._renderPassDescriptor);
      Gs.setBindGroup(0, ss._sceneBG);
      let us = sb(Gs, ws, ss._opaqueBindings);
      return us += sb(Gs, ws, ss._directBindings), us += sb(Gs, ws, ss._transparentBindings), Gs.end(), us
    }(ws, Gs)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var ss, ws;
    return null !== (ss = null === (ws = this.targets) || void 0 === ws ? void 0 : ws.maskView) && void 0 !== ss ? ss : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(ss) {
    ! function(ss, ws) {
      const Gs = ss.worldMatrix,
        us = ss.projectionMatrix,
        ns = 1 / us[0],
        cs = 1 / us[5],
        Es = ss.far * ss.near / (ss.far - ss.near);
      ws[0] = ss.eye[0], ws[1] = ss.eye[1], ws[2] = ss.eye[2], ws[3] = 2 ** -23 / Es, ws[4] = Gs[0] * ns, ws[5] = Gs[1] * ns, ws[6] = Gs[2] * ns, ws[7] = Es, ws[8] = Gs[4] * cs, ws[9] = Gs[5] * cs, ws[10] = Gs[6] * cs, ws[11] = ss.near / (ss.far - ss.near), ws[12] = Gs[8], ws[13] = Gs[9], ws[14] = Gs[10], ws[15] = 0
    }(ss, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(ss, ws, Gs) {
    if (this.retire(), !this.terrain.readsMask) return Gs();
    const us = this.targetsFor(ss),
      ns = Dw(ws),
      cs = ss._renderPassDescriptor.depthStencilAttachment;
    this.edge || (us.prepass.depthStencilAttachment.view = cs.view);
    const Es = this.terrain.drawPrepass(ns, us.prepass, ss._sceneBG);
    if (0 === Es) return Gs();
    if (this.trace(ns, us), this.edge) return Es + 1 + Gs();
    const {
      depthLoadOp: Ks,
      stencilLoadOp: bs
    } = cs;
    cs.depthLoadOp = "load", bs && (cs.stencilLoadOp = "load");
    try {
      return Es + 1 + Gs()
    } finally {
      cs.depthLoadOp = Ks, cs.stencilLoadOp = bs
    }
  }
  trace(ss, ws) {
    const Gs = this.terrain.sunShadowGroup(),
      us = ss.beginRenderPass(ws.trace);
    this.pipeline && Gs && (us.setPipeline(this.pipeline), us.setBindGroup(0, ws.bindGroup), us.setBindGroup(1, this.empty), us.setBindGroup(2, this.empty), us.setBindGroup(3, Gs), us.draw(3)), us.end()
  }
  retire() {
    const ss = this.retired;
    var ws;
    ss && (ss.mask.destroy(), ss.normals.destroy(), null === (ws = ss.depth) || void 0 === ws || ws.destroy(), this.retired = null)
  }
  targetsFor(ss) {
    var ws, Gs;
    const us = (null !== (ws = ss._config.depth) && void 0 !== ws ? ws : ss._config.rt)._depthTexture;
    return (null === (Gs = this.targets) || void 0 === Gs ? void 0 : Gs.source) === us ? this.targets : this.remake(ss, us)
  }
  remake(ss, ws) {
    var Gs;
    this.retired = this.targets;
    const us = [ws.width, ws.height],
      ns = this.device.createTexture({
        label: "sun-shadow-mask",
        size: us,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      cs = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: us,
        format: Aj,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Es = null !== (Gs = ss._targetSignature._depthStencilFormat) && void 0 !== Gs ? Gs : ws.format,
      Ks = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: us,
        format: Es,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      bs = ss._renderPassDescriptor.depthStencilAttachment,
      os = Es.includes("stencil"),
      Zs = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: cs.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: Ks ? Ks.createView() : bs.view,
          depthClearValue: bs.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...os ? {
            stencilClearValue: bs.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      Us = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== Ks && void 0 !== Ks ? Ks : ws).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: cs.createView()
        }]
      }),
      Ps = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: ns.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [dj(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: ws,
      mask: ns,
      maskView: ns.createView(),
      normals: cs,
      depth: Ks,
      bindGroup: Us,
      prepass: Zs,
      trace: Ps
    }, this.targets
  }
}

function sb(ss, ws, Gs) {
  let us = null,
    ns = 0;
  for (const cs of Gs) {
    const Gs = cs.renderable.mesh;
    Gs && !1 === Gs.visible || (cs.pipeline !== us && (ss.setPipeline(cs.pipeline), us = cs.pipeline), ns += cs.draw(ss, ws))
  }
  return ns
}
const wb = 6e4,
  Gb = {
    status: "ok"
  },
  ub = {
    status: "skipped"
  };
async function nb(ss, ws) {
  const {
    isCancelled: Gs
  } = ss;
  if (Gs()) return {
    status: "Kc"
  };
  const {
    target: us
  } = ws;
  if (!us) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const ns = [],
    cs = Promise.all(Array.from(new Set(ss.materials), (async Gs => {
      ns.push(await async function(ss, ws, Gs, us) {
        const ns = {
          lighting: ss.lighting,
          dirLightCount: Math.min(ss.dirLightCount, 4),
          zP: ss.runtime
        };
        try {
          const cs = ws.material(us);
          return cs && Mn(ws.programKey(cs, !1, ns)) ? (await cs.ready, ss.isCancelled() ? Gb : cs.bindGroupLayout ? await async function(ss, ws, Gs, us) {
            const {
              device: ns
            } = ss;
            let cs, Es;
            ns.pushErrorScope("validation");
            try {
              cs = ss.pipelineBuild(ws, Gs, us)
            } finally {
              Es = ns.popErrorScope().catch((() => null))
            }
            const [Ks, bs] = await Promise.all([Es, cs.built.then((() => null), (ss => null !== ss && void 0 !== ss ? ss : new Error("pipeline failed")))]);
            if (!Ks && !bs) return Gb;
            const os = await cb(cs.module),
              Zs = os.length > 0 ? os.map((ss => `${cs.name} ${ss.lineNum}:${ss.linePos}: ${ss.message}`)).join("\n") : `${cs.name}: ${Eb(null!==bs&&void 0!==bs?bs:Ks)}`;
            return {
              status: "failed",
              material: ws.model.name,
              message: Zs
            }
          }(ws, cs, ws.programKey(cs, "none" !== cs.texture, ns), Gs): (console.warn(`Shader pack: skipped the compile check for "${us.name}", whose textures failed to load`), ub)) : Gb
        } catch (cs) {
          return {
            status: "failed",
            material: us.name,
            message: Eb(cs)
          }
        }
      }(ss, ws, us, Gs))
    }))),
    Es = function(ss, ws) {
      let Gs, us, ns = !1;
      const cs = new Promise((cs => {
        var Es;
        Gs = setTimeout((() => {
          cs("timeout")
        }), null !== (Es = ws.timeoutMs) && void 0 !== Es ? Es : wb), us = setInterval((() => {
          ws.isCancelled() && cs("Kc")
        }), 50), ss.lost.then((() => {
          ns = !0, cs("lost")
        }))
      }));
      return {
        signal: cs,
        lost: () => ns,
        dispose: () => {
          clearTimeout(Gs), clearInterval(us)
        }
      }
    }(ws.device, ss);
  let Ks;
  try {
    Ks = await Promise.race([cs.then((() => "done")), Es.signal])
  } finally {
    Es.dispose()
  }
  if ("Kc" === Ks || Gs()) return {
    status: "Kc"
  };
  const bs = ns.find((ss => "failed" === ss.status));
  return bs && "lost" !== Ks && !Es.lost() && await new Promise((ss => {
    setTimeout(ss, 0)
  })), "lost" === Ks || Es.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : bs ? {
    status: "failed",
    failure: {
      material: bs.material,
      message: bs.message
    }
  } : "timeout" === Ks ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(os=ss.timeoutMs)&&void 0!==os?os:wb)/1e3} s`), {
    status: "skipped"
  }) : ns.some((ss => "skipped" === ss.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var os
}
async function cb(ss) {
  if (!ss) return [];
  try {
    return (await ss.getCompilationInfo()).messages.filter((ss => "error" === ss.type))
  } catch {
    return []
  }
}

function Eb(ss) {
  var ws;
  return null !== (ws = null === ss || void 0 === ss ? void 0 : ss.message) && void 0 !== ws ? ws : String(ss)
}

function Jb(ss, ws, Gs, us, ns) {
  Mn(ws) ? cb(us).then((ws => {
    const [us] = ws;
    Uw(ss, "terrain", Gs, ns, us ? `${us.lineNum}:${us.linePos} error: ${us.message}` : null)
  })) : Uw(ss, "terrain", Gs, ns)
}
var Kb = Gs(41431),
  jb = Gs(41437),
  bb = Gs(41445),
  ob = Gs(5245);

function Zb(ss, ws, Gs, us, ns) {
  const cs = Math.hypot(Gs[0], Gs[1], Gs[2]);
  if (!(cs > 0)) return;
  const Es = [Gs[0] / cs, Gs[1] / cs, Gs[2] / cs],
    Ks = [Math.floor(ws[0]), Math.floor(ws[1]), Math.floor(ws[2])],
    bs = [0, 0, 0],
    os = [1 / 0, 1 / 0, 1 / 0],
    Zs = [1 / 0, 1 / 0, 1 / 0];
  for (let xs = 0; xs < 3; xs++) Es[xs] > 0 ? (bs[xs] = 1, os[xs] = (Ks[xs] + 1 - ws[xs]) / Es[xs], Zs[xs] = 1 / Es[xs]) : Es[xs] < 0 && (bs[xs] = -1, os[xs] = (Ks[xs] - ws[xs]) / Es[xs], Zs[xs] = -1 / Es[xs]);
  const {
    zo: Us
  } = ss;
  let Ps = ss.Hss(Ks[0], Ks[1], Ks[2]);
  for (;;) {
    const ws = os[0] < os[1] ? os[0] < os[2] ? 0 : 2 : os[1] < os[2] ? 1 : 2;
    if (os[ws] > us) return;
    const Gs = bs[ws] > 0 ? Ks[ws] + 1 : Ks[ws];
    Ks[ws] += bs[ws], os[ws] += Zs[ws];
    const cs = ss.Hss(Ks[0], Ks[1], Ks[2]),
      Es = cs !== Ps && !(ss.opaque[Ps] && ss.opaque[cs]);
    if (Es) {
      const us = [Ks[0], Ks[1], Ks[2]];
      us[ws] = Gs;
      const cs = Math.floor(us[0] / Us),
        Es = Math.floor(us[1] / Us),
        bs = Math.floor(us[2] / Us);
      !ss.isDrawn(cs, Es, bs) && ss.hasParts(cs, Es, bs) && ns.add(`${cs},${Es},${bs}`)
    }
    if (Es && ss.occluders[cs]) return;
    Ps = cs
  }
}

function Ub(ss, ws) {
  return ss.group - ws.group || ss.nearest - ws.nearest
}
class Pb {
  constructor(ss, ws) {
    this.device = ss, this.ZC = ws, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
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
    const ws = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.next++;
    if (8 * ws >= this.data.length) {
      const ss = new Float32Array(2 * this.data.length);
      ss.set(this.data), this.data = ss, this.words = new Uint32Array(ss.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.ZC()
    }
    return ws
  }
  release(ss) {
    this.free.push(ss)
  }
  set(ss, ws, Gs, us, ns) {
    const cs = 8 * ss + In;
    this.data[cs] = ws, this.data[cs + 1] = Gs, this.data[cs + 2] = us, this.setVisibility(ss, ns)
  }
  setVisibility(ss, ws) {
    this.data[8 * ss + en] = ws, this.markDirty(ss, ss)
  }
  setFaces(ss, ws, Gs) {
    const us = 8 * ss;
    this.words[us + Bn] = ws, this.words[us + Hn] = Gs, this.markDirty(ss, ss)
  }
  markDirty(ss, ws) {
    this.dirtyMin = Math.min(this.dirtyMin, ss), this.dirtyMax = Math.max(this.dirtyMax, ws)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const xb = On,
  qb = !0;
const kb = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: xb.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  Qb = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class Mb {
  constructor(ss) {
    this.device = ss, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(mn), this.dirLightUniforms = this.frameUniforms.subarray(Cn.dirLights, Cn.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, Tw.b)(), this.faceGroups = !0, this.visibilityGraph = qb, this.visCull = qb, this.visCheck = !1, this.visCullMinDistance = bb.d, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new gb, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.zP = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new Nj(ss, ((ss, ws) => this.recordsGroup(ss, ws))), this.slots = new Pb(ss, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = yw(ss), this.frameLayout = ss.createBindGroupLayout({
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
      bind: (ss, ws) => this.createBinding(this.opaqueRenderable, ws, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (ss, ws) => this.createBinding(this.transparentRenderable, ws, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(ss, ws) {
    this.sceneDepth = new Xj(this.device, this.transparentRenderable, ss, ws)
  }
  createFrameBindGroup() {
    let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
          buffer: null !== ws && void 0 !== ws ? ws : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(ss, ws) {
    const Gs = null !== ws && void 0 !== ws ? ws : ss;
    let us = this.recordsGroups.get(Gs);
    return us || (us = this.createFrameBindGroup(ss, ws), this.recordsGroups.set(Gs, us)), us
  }
  setChunkMesh(ss, ws, Gs) {
    var us;
    let ns = this.chunks.get(ss);
    ns ? (this.dropPending(ns), this.remeshOwed.delete(ns)) : (ns = {
      mesh: ss,
      slot: this.slots.allocate(),
      origin: [Gs[0], Gs[1], Gs[2]],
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
      oU: 0,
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
    }, this.chunks.set(ss, ns), this.writeSlot(ns));
    const cs = (0, Rj.e)(ws),
      Es = {
        material: ss.material ? this.materialFor(ss.material) : null,
        packed: !!ws.packedVertices,
        vertexCount: cs,
        faceCount: cs / 4,
        faceGroups: null !== (us = ws.faceGroups) && void 0 !== us ? us : null
      };
    if (0 === Es.faceCount) return this.geometry.release(ns), void this.setShape(ns, Es);
    const Ks = this.geometry.replace(ns, ws, Es.faceCount, cs, this.lighting);
    if ("tooBig" === Ks) return this.setShape(ns, Es), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${ns.vertexCount} vertices is more than a buffer may hold, and is left out.`);
    "placed" === Ks ? (ns.pendingLosses = 0, this.setShape(ns, Es), this.setFaces(ns)) : this.pending.set(ns, {
      ...Es,
      slot: ns.slot,
      vertices: Ks,
      lit: !1
    }), ws.eP && this.setChunkMeshLight(ss, ws.eP)
  }
  setChunkMeshLight(ss, ws) {
    const Gs = this.chunks.get(ss);
    var us;
    Gs && this.geometry.setLight(null !== (us = this.pending.get(Gs)) && void 0 !== us ? us : Gs, ws)
  }
  setShape(ss, ws) {
    ss.material = ws.material, ss.packed = ws.packed, ss.vertexCount = ws.vertexCount, ss.faceCount = ws.faceCount;
    const {
      faceGroups: Gs
    } = ws;
    if (ss.faceGroups = Gs, Gs) {
      const ws = Kb.p;
      ss.planePX = Gs[ws], ss.planeNX = Gs[ws + 1], ss.planePY = Gs[ws + 2], ss.planeNY = Gs[ws + 3], ss.planePZ = Gs[ws + 4], ss.planeNZ = Gs[ws + 5]
    }
    this.drawWhole(ss)
  }
  setFaces(ss) {
    ss.packed && this.slots.setFaces(ss.slot, ss.vertices.start + ss.faceCount, ss.faceCount)
  }
  dropPending(ss) {
    const ws = this.pending.get(ss);
    ws && (this.geometry.release(ws), this.pending.delete(ss))
  }
  settlePending(ss, ws) {
    const Gs = ws.vertices,
      {
        page: us
      } = Gs;
    us.lost(Gs) ? (this.dropPending(ss), this.remeshOwed.add(ss)) : us.draws(Gs, this.lighting) ? (ss.pendingLosses = 0, this.geometry.release(ss), this.pending.delete(ss), this.setShape(ss, ws), ss.vertices = Gs, ss.lit = ws.lit, this.setFaces(ss)) : this.lighting && !ws.lit && this.geometry.lightFullSky([ws], ws.vertexCount)
  }
  drawStats() {
    let ss = this.transparent.length;
    for (const ws of this.opaqueBatches) ss += ws.meshes.length;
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
    const ws = this.chunks.get(ss);
    ws && (this.dropPending(ws), this.remeshOwed.delete(ws), this.geometry.release(ws), this.slots.release(ws.slot), this.chunks.delete(ss))
  }
  remeshLost(ss, ws) {
    this.geometry.release(ws), this.remesh(ss, ws, ws.lostRemeshes++)
  }
  remesh(ss, ws, Gs) {
    ws.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** Gs);
    const us = ss.Xo,
      [ns, cs, Es] = us.XEs(ws.origin[0], ws.origin[1], ws.origin[2]),
      Ks = us.Rx.Wx(ns, cs, Es);
    Ks && (Ks.Sx = !0, Ks.Lx = !0, us.tx(Ks, !1))
  }
  chooseFaceRanges(ss, ws, Gs) {
    const us = this.faceRanges;
    ss.faceMask = Gs, ss.rangeCount = (0, jb.j)(ws, Gs, us), ss.first0 = us[0], ss.count0 = us[1], ss.first1 = us[2], ss.count1 = us[3]
  }
  drawWhole(ss) {
    ss.faceMask = -1, ss.faceEpoch = -1, ss.rangeCount = 1, ss.first0 = 0, ss.count0 = ss.faceCount
  }
  writeSlot(ss) {
    const [ws, Gs, us] = this.originOffset;
    this.slots.set(ss.slot, ss.origin[0] - ws, ss.origin[1] - Gs, ss.origin[2] - us, ss.visibility)
  }
  materialFor(ss) {
    const ws = this.materials.get(ss);
    if (ws) return ws;
    const Gs = Vj(ss);
    if (!Gs) return this.warnOnce(`material:${ss.name}`, `Lite terrain cannot draw material "${ss.name}"; its chunks are skipped.`), null;
    const {
      model: us,
      atlas: ns,
      texture: cs,
      animated: Es,
      uniformData: Ks
    } = Gs, bs = {
      id: this.materials.size,
      model: us,
      texture: cs,
      animated: Es,
      uniformData: Ks,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${ss.name}`,
        size: Ks.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: Gs.liquid,
      customRenderMat: Gs.customRenderMat,
      atlasCount: 0,
      xGs: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(ss, bs), this.device.queue.writeBuffer(bs.uniformBuffer, 0, Ks), bs.ready = this.createMaterialBindGroup(bs, ns).catch((ws => {
      console.error(`Lite terrain failed to load the textures of material "${ss.name}"`, ws)
    })), bs
  }
  materialLayout(ss) {
    const ws = function(ss) {
        const ws = ["uniforms"];
        if ("atlas" === ss.texture) {
          ss.animated && ws.push("animData"), ws.push("sampler");
          for (let Gs = 0; Gs < ss.atlasCount; Gs++) ws.push("textureArray")
        } else "single" === ss.texture && ws.push("sampler", "texture");
        return ws
      }(ss),
      Gs = ws.join(",");
    let us = this.materialLayouts.get(Gs);
    if (!us) {
      const ss = GPUShaderStage.FRAGMENT;
      us = this.device.createBindGroupLayout({
        label: `terrain-material-${Gs}`,
        entries: ws.map(((ws, Gs) => {
          switch (ws) {
            case "uniforms":
              return {
                binding: Gs, visibility: GPUShaderStage.VERTEX | ss, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: Gs, visibility: GPUShaderStage.VERTEX | ss, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: Gs, visibility: ss, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: Gs, visibility: ss, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: Gs, visibility: ss, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(Gs, us)
    }
    return us
  }
  async createMaterialBindGroup(ss, ws) {
    const Gs = [{
      buffer: ss.uniformBuffer
    }];
    if (ws) {
      const us = await uw(this.device, ws.sources);
      ss.atlasCount = us.length, ss.xGs = us[0].layerWidth, ss.atlasLayers = us[0].layers, ws.animDataPerTex && Gs.push({
        buffer: Xs(this.device, Float32Array.from(ws.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), Gs.push(this.sampler);
      for (const ss of us) Gs.push(ss.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === ss.texture) {
      const {
        url: ws
      } = ss.model.diffuseTexture.source, {
        pixels: us,
        width: ns,
        height: cs
      } = await Gw(ws);
      Gs.push(this.sampler), Gs.push(ds(this.device, us, ns, cs, 1, `terrain-${ws}`).createView({
        dimension: "2d"
      }))
    }
    const us = this.materialLayout(this.programKey(ss, !1));
    ss.bindGroupLayout = us, ss.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${ss.model.name}`,
      layout: us,
      entries: Gs.map(((ss, ws) => ({
        binding: ws,
        resource: ss
      })))
    })
  }
  programKey(ss, ws) {
    let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const us = Gs ? Gs.lighting : this.lighting,
      ns = Gs ? Gs.zP : this.zP,
      cs = {
        texture: ss.texture,
        atlasCount: ss.atlasCount,
        xGs: ss.xGs,
        atlasLayers: ss.atlasLayers,
        animated: ss.animated,
        alphaTest: ss.model.transparencyMode === Fs.n.alphaTest,
        lighting: us,
        dirLightCount: Gs ? Gs.dirLightCount : this.dirLightCount,
        packed: ws
      };
    if (!ns) return cs;
    const Es = this.shaderPackFields(ss, ns),
      Ks = "atlas" === ss.texture && ss.model.transparencyMode === Fs.n.opaque && Un(Es.packVariant);
    return {
      ...cs,
      ...Es,
      alphaTest: cs.alphaTest || Ks
    }
  }
  shaderPackFields(ss, ws) {
    const Gs = this.packVariant(ss, ws);
    return void 0 === Gs ? bn : {
      packVariant: Gs,
      liquid: ss.liquid
    }
  }
  packVariant(ss, ws) {
    return ss.customRenderMat ? void 0 : function(ss, ws) {
      const Gs = ss ? ss.defineFor(ws ? "liquid" : "terrain") : 0;
      return 0 === Gs ? void 0 : Gs
    }(ws, ss.liquid)
  }
  isBlended(ss) {
    return ss.model.transparencyMode === Fs.n.alphaBlend
  }
  shaderModule(ss, ws) {
    let Gs = this.modules.get(ss);
    return Gs || (Gs = this.device.createShaderModule({
      label: ws,
      code: ss
    }), this.modules.set(ss, Gs)), Gs
  }
  pipelineFor(ss, ws, Gs) {
    let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!ss.bindGroupLayout) return null;
    if (!us) return this.pipelineOf(ss, ws, Gs);
    const ns = this.pipelineIdNow(ss, ws, !0, Gs),
      cs = this.pipelines.get(ns);
    if (cs) return cs;
    const Es = this.pipelineOf(ss, ws, Gs);
    return Es && void 0 === cs && this.startPipeline(ns, ss, {
      ...this.programKey(ss, ws),
      resting: us
    }, Gs), Es
  }
  pipelineOf(ss, ws, Gs) {
    const us = this.pipelineIdNow(ss, ws, !1, Gs),
      ns = this.pipelines.get(us);
    return void 0 !== ns ? ns : (this.startPipeline(us, ss, this.programKey(ss, ws), Gs), null)
  }
  pipelineIdNow(ss, ws, Gs, us) {
    const {
      lighting: ns,
      dirLightCount: cs
    } = this, {
      transparencyMode: Es,
      backFaceCulling: Ks
    } = ss.model, bs = this.packVariant(ss, this.zP), os = (ws ? 2 : 0) + (Gs ? 1 : 0), Zs = ss.pipelineIds[os];
    if (null !== Zs && Zs.lighting === ns && Zs.dirLightCount === cs && Zs.packVariant === bs && Zs.transparencyMode === Es && Zs.cull === Ks && Zs.atlasCount === ss.atlasCount && Zs.xGs === ss.xGs && Zs.atlasLayers === ss.atlasLayers && Zs.colorFormat === us._colorFormat && Zs.depthStencilFormat === us._depthStencilFormat && Zs.sampleCount === us._sampleCount) return Zs.id;
    const Us = this.programKey(ss, ws),
      Ps = this.pipelineId(ss, Gs ? {
        ...Us,
        resting: Gs
      } : Us, us);
    return ss.pipelineIds[os] = {
      id: Ps,
      lighting: ns,
      dirLightCount: cs,
      packVariant: bs,
      transparencyMode: Es,
      cull: Ks,
      atlasCount: ss.atlasCount,
      xGs: ss.xGs,
      atlasLayers: ss.atlasLayers,
      colorFormat: us._colorFormat,
      depthStencilFormat: us._depthStencilFormat,
      sampleCount: us._sampleCount
    }, Ps
  }
  pipelineId(ss, ws, Gs) {
    return lb(ws, this.isBlended(ss), ss.model.backFaceCulling, Gs)
  }
  pipelineBuild(ss, ws, Gs) {
    var us;
    const ns = this.pipelineId(ss, ws, Gs);
    return null !== (us = this.builds.get(ns)) && void 0 !== us ? us : this.startPipeline(ns, ss, ws, Gs)
  }
  startPipeline(ss, ws, Gs, us) {
    var ns;
    this.pipelines.set(ss, null);
    const cs = Wn(Gs),
      Es = this.isBlended(ws),
      Ks = this.shadowMask && us._depthStencilFormat ? function(ss, ws, Gs, us) {
        if (void 0 === ss.packVariant || ss.liquid || ws) return "none";
        const ns = (0, tw.e)(ss.packVariant);
        return null === ns || void 0 === ns || !ns.sunShadow || !Vu(ns, Gs) || ns.discards || ss.alphaTest && Un(ss.packVariant) ? "none" : us ? "edge" : "plain"
      }(Gs, Es, !!this.sunShadow, us._sampleCount > 1) : "none";
    let bs;
    try {
      bs = Vn(Gs, !!this.sunShadow, Ks)
    } catch (Qs) {
      if (!Mn(Gs)) throw Qs;
      return this.failedPackBuild(ss, Gs, cs, Qs)
    }
    const os = this.shaderModule(bs, cs),
      Zs = [];
    Gs.packed || (Zs.push(function(ss, ws) {
      const Gs = [{
        shaderLocation: xb.position,
        offset: OG.d.FG,
        format: "float32x3"
      }, {
        shaderLocation: xb.normal,
        offset: OG.d.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: xb.color,
        offset: OG.d.colorOffset,
        format: "unorm8x4"
      }];
      return ss && Gs.push({
        shaderLocation: xb.uv,
        offset: OG.d.uvOffset,
        format: "float32x2"
      }), ws && Gs.push({
        shaderLocation: xb.blockFlagWords,
        offset: OG.d.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: OG.d.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: Gs
      }
    }("none" !== Gs.texture, Mn(Gs))), Gs.lighting && Zs.push(kb));
    const Us = ws.model.backFaceCulling,
      Ps = {
        label: cs,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, ws.bindGroupLayout, ...LJ(this.device, Gs, !!this.sunShadow, "none" !== Ks)]
        }),
        vertex: {
          module: os,
          entryPoint: "mainVertex",
          buffers: Zs
        },
        fragment: Cw({
          module: os,
          entryPoint: "mainFragment"
        }, us, Es ? Qb : null),
        depthStencil: us._depthStencilFormat ? {
          format: us._depthStencilFormat,
          depthCompare: null !== (ns = us._depthCompare) && void 0 !== ns ? ns : Fw,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: us._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: Us ? "back" : "none"
        }
      },
      xs = Gs.resting ? 0 : 1;
    this.compiling += xs;
    const qs = "none" === Ks ? this.device.createRenderPipelineAsync(Ps) : this.startMaskPipelines(os, Ps, "edge" === Ks);
    qs.then((ws => {
      this.compiling -= xs, this.pipelines.set(ss, ws)
    }), (ss => {
      this.compiling -= xs, console.error(`Lite terrain pipeline ${cs} failed`, ss), Jb(this.device, Gs, cs, os, ss)
    }));
    const ks = {
      name: cs,
      module: os,
      built: qs
    };
    return this.builds.set(ss, ks), ks
  }
  startMaskPipelines(ss, ws, Gs) {
    const us = ws.depthStencil,
      ns = this.device.createRenderPipelineAsync(Gs ? ws : {
        ...ws,
        depthStencil: {
          ...us,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      cs = this.device.createRenderPipelineAsync({
        ...ws,
        label: `${ws.label}-prepass`,
        fragment: {
          module: ss,
          entryPoint: "prepassFragment",
          targets: [{
            format: Aj
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([ns, cs]).then((ss => {
      let [ws, Gs] = ss;
      return this.prepassOf.set(ws, Gs), this.maskPipelines++, ws
    }))
  }
  failedPackBuild(ss, ws, Gs, us) {
    console.error(`Lite terrain pipeline ${Gs} failed`, us), Jb(this.device, ws, Gs, null, us);
    const ns = Promise.reject(us);
    ns.catch((() => {}));
    const cs = {
      name: Gs,
      module: null,
      built: ns
    };
    return this.builds.set(ss, cs), cs
  }
  checkShaderPack(ss) {
    return nb(ss, {
      device: this.device,
      target: this.target,
      material: ss => this.materialFor(ss),
      programKey: (ss, ws, Gs) => this.programKey(ss, ws, Gs),
      pipelineBuild: (ss, ws, Gs) => this.pipelineBuild(ss, ws, Gs)
    })
  }
  createBinding(ss, ws, Gs) {
    return this.target = ws, {
      renderable: ss,
      pipeline: ew(this.device, ws),
      draw: ss => {
        this.geometry.setDrawing(!0);
        try {
          return Gs ? this.drawTransparent(ss, ws) : this.drawOpaque(ss, ws)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(ss, ws) {
    var Gs, us, ns, cs;
    const {
      YZ: Es
    } = ss;
    this.lighting = ss.Jq;
    const Ks = (0, gj.B)(ws);
    this.dirLightCount = Math.min(Ks, 4), this.zP = null !== (Gs = Es.zP) && void 0 !== Gs ? Gs : null, Ks > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(ss, ws), this.animateMaterials(ws.animTick);
    const bs = Es.KU,
      os = bs[0] !== this.originOffset[0] || bs[1] !== this.originOffset[1] || bs[2] !== this.originOffset[2];
    os && (this.originOffset[0] = bs[0], this.originOffset[1] = bs[1], this.originOffset[2] = bs[2]);
    const Zs = ws.eye;
    this.eye[0] = Zs[0], this.eye[1] = Zs[1], this.eye[2] = Zs[2], this.writeShaderPackInputs();
    const Us = ws.projectionMatrix,
      Ps = 0 === Us[15];
    let xs = 0;
    (os || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: qs
    } = this;
    Bw(this.transparentRenderable._worldCenter, ws, Ow), this.resetBatches(Ps), this.transparent.length = 0, this.unlit.length = 0;
    const ks = Es.Xo.Oo,
      Qs = ks / 2 * Math.sqrt(3);
    let Ms = 0;
    const ls = !!this.zP && Zn(this.zP.defineFor("liquid"));
    let Cs = !1;
    const ms = null !== (us = null === (ns = Es.mF) || void 0 === ns ? void 0 : ns.visibility) && void 0 !== us ? us : null,
      gs = this.visCull && Ps && 0 === this.compiling && null !== ms && Es.Xo.Kbs[0] >= this.visCullMinDistance ? this.target : null,
      rs = this.visPassable,
      Ds = this.visCandidates,
      ys = this.visCandidateBatches;
    rs.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let Fs = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let zs = 0;
    const Os = (ss, Gs) => {
      if (!Gs) return this.transparent.push(ss), void(zs += 2 * ss.faceCount);
      if (null !== ss.faceGroups && Gs.faceCull) {
        if (0 === xs && (xs = (0, jb.b)(Us, ws.renderWidth, ws.renderHeight), xs !== this.faceFocalPx && (this.faceFocalPx = xs, qs = ++this.faceEpoch)), ss.faceEpoch !== qs) {
          ss.faceEpoch = qs;
          const ws = Math.sqrt(ss.oU) + Qs,
            Gs = (0, jb.g)(ss.planePX, ss.planeNX, ss.planePY, ss.planeNY, ss.planePZ, ss.planeNZ, this.eye[0] - (ss.origin[0] - this.originOffset[0]), this.eye[1] - (ss.origin[1] - this.originOffset[1]), this.eye[2] - (ss.origin[2] - this.originOffset[2]), (0, jb.e)(ws, xs));
          Gs !== ss.faceMask && this.chooseFaceRanges(ss, ss.faceGroups, Gs)
        }
        if (0 === ss.rangeCount) return
      } else - 1 !== ss.faceMask && this.drawWhole(ss);
      Gs.meshes.push(ss), zs += 2 * ((ss.rangeCount > 0 ? ss.count0 : 0) + (ss.rangeCount > 1 ? ss.count1 : 0))
    };
    for (const [es, Bs] of this.pending) this.settlePending(es, Bs);
    for (const es of this.remeshOwed) performance.now() >= es.lostRetryAt && (this.remeshOwed.delete(es), this.remesh(Es, es, es.pendingLosses++));
    for (const es of this.chunks.values()) {
      os && this.writeSlot(es);
      const ss = es.mesh.visibility;
      ss !== es.visibility && (es.visibility = ss, this.slots.setVisibility(es.slot, ss));
      const {
        material: Gs
      } = es;
      this.geometry.lost(es) && performance.now() >= es.lostRetryAt && this.remeshLost(Es, es);
      const us = !(null === Gs || void 0 === Gs || !Gs.bindGroup) && this.geometry.backed(es),
        ns = us && this.lighting && !es.vertices.page.twin;
      if (gs && (Number.isNaN(es.key) && (es.ci = Math.floor(es.origin[0] / ks), es.cj = Math.floor(es.origin[1] / ks), es.ck = Math.floor(es.origin[2] / ks), es.key = (0, ob.g)(es.ci, es.cj, es.ck)), (!us || ss < 1 || ns || !this.batchDraws(Gs, es.packed, gs)) && this.visSeeThrough(es, gs) && rs.add(es.key)), !us) continue;
      ns || (es.lostRemeshes = 0);
      const cs = es.origin[0] - this.originOffset[0],
        Ks = es.origin[1] - this.originOffset[1],
        bs = es.origin[2] - this.originOffset[2];
      if (!(0, Dj.c)(ws.frustum, cs, Ks, bs, ks)) continue;
      const Zs = cs + ks / 2 - this.eye[0],
        Us = Ks + ks / 2 - this.eye[1],
        xs = bs + ks / 2 - this.eye[2];
      if (es.oU = Zs * Zs + Us * Us + xs * xs, this.lighting && !es.lit && (Ms = Math.max(Ms, es.vertexCount), this.unlit.push(es)), ns) continue;
      const qs = this.isBlended(Gs) ? null : this.batchFor(Gs, es.packed, es.vertices.page, 1 === ss, Ps);
      gs ? (Ds[Fs] = es, ys[Fs++] = qs) : Os(es, qs)
    }
    const Is = gs ? this.sweepVisibility(ss, ws, ms) : null;
    null === (cs = (0, JK.z)(Es)) || void 0 === cs || cs.update(ws.frustum, this.originOffset, ks, Is);
    for (let es = 0; es < Fs; es++) {
      const ss = Ds[es];
      !Is || Is.isDrawn(ss.ci, ss.cj, ss.ck) ? Os(ss, ys[es]) : (this.visCulledParts++, this.visCulledTriangles += 2 * ss.faceCount)
    }
    for (const es of this.transparent) Cs ||= ls && es.material.liquid && !es.material.customRenderMat;
    this.submittedTriangles = zs, Is && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(ss, ws, Is)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(Cs) : Cs && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && Ms > 0 && this.geometry.lightFullSky(this.unlit, Ms);
    for (const es of this.opaqueBatches) this.chunkSorter.sort(es.meshes, 1) || es.meshes.sort(Cb);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(mb)
  }
  sweepVisibility(ss, ws, Gs) {
    const {
      Xo: us
    } = ss.YZ, ns = us.Oo, cs = this.visPassable, Es = this.eye[0] + this.originOffset[0], Ks = this.eye[1] + this.originOffset[1], bs = this.eye[2] + this.originOffset[2];
    if (!Gs.eyeClear(Es, Ks, bs, ws.near, ws.projectionMatrix, us)) return null;
    const [os, Zs] = us.Kbs, Us = Gs.update(Es, Ks, bs, ns, os, Zs, cs);
    return this.visSweeps = Gs.sweeps, Us ? Gs : null
  }
  visSeeThrough(ss, ws) {
    const {
      material: Gs
    } = ss;
    return (!Gs || !this.isBlended(Gs)) && (ss.mesh.visibility < 1 || !(null !== Gs && void 0 !== Gs && Gs.bindGroup) || ss.faceCount > 0 && (!this.geometry.backed(ss) || this.lighting && !ss.vertices.page.twin) || !this.batchDraws(Gs, ss.packed, ws))
  }
  batchDraws(ss, ws, Gs) {
    var us;
    const ns = ws ? 2 : 0;
    if (ss === this.visDrawsMaterial && function(ss, ws) {
        return 0 !== (ss & 1 << ws)
      }(this.visDrawsBits, ns)) return 0 !== (this.visDrawsBits & 2 << ns);
    let cs = null !== (us = this.visBatchDraws.get(ss)) && void 0 !== us ? us : 0;
    if (!(cs & 1 << ns)) {
      cs |= 1 << ns | (!!ss.bindGroupLayout && this.canDraw(ss, ws) && !!this.pipelines.get(this.pipelineIdNow(ss, ws, !1, Gs)) ? 2 << ns : 0), this.visBatchDraws.set(ss, cs)
    }
    return this.visDrawsMaterial = ss, this.visDrawsBits = cs, 0 !== (cs & 2 << ns)
  }
  runVisCheck(ss, ws, Gs) {
    const {
      YZ: us
    } = ss, {
      Xo: ns
    } = us, cs = ns.Oo, Es = new Set;
    for (const xs of this.chunks.values()) Es.add(xs.key);
    const Ks = tE.Matrix.FromArray(ws.viewProjectionMatrix).invert(),
      [bs, os, Zs] = this.originOffset,
      Us = new tE.AP,
      Ps = function(ss, ws, Gs, us) {
        const ns = new Set;
        for (let cs = 0; cs < 27; cs++)
          for (let Es = 0; Es < 48; Es++) {
            const Ks = Gs((Es + .5) / 48 * 2 - 1, (cs + .5) / 27 * 2 - 1);
            Zb(ss, ws, [Ks[0] - ws[0], Ks[1] - ws[1], Ks[2] - ws[2]], us, ns)
          }
        return ns
      }({
        Hss: (ss, ws, Gs) => ns.Hss(ss, ws, Gs),
        occluders: Gs.occluders,
        opaque: Gs.opaque,
        zo: cs,
        isDrawn: (ss, ws, us) => Gs.isDrawn(ss, ws, us),
        hasParts: (ss, ws, Gs) => Es.has((0, ob.g)(ss, ws, Gs))
      }, [this.eye[0] + bs, this.eye[1] + os, this.eye[2] + Zs], ((ss, ws) => (tE.AP.TransformCoordinatesFromFloatsToRef(ss, ws, .5, Ks, Us), [Us.x + bs, Us.y + os, Us.z + Zs])), (ns.Kbs[0] + 1) * cs);
    this.visViolations = Ps.size;
    for (const xs of Ps) this.warnOnce(`vis:${xs}`, `Lite terrain cave culling skipped chunk ${xs}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const ss = this.zP;
    !ss || 0 === ss.defineFor("terrain") && 0 === ss.defineFor("liquid") || (this.shaderPackInputs ??= new pJ(this.device, ss.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(ss, this.eye, this.lighting))
  }
  bindShaderPackInputs(ss, ws, Gs) {
    var us, ns, cs, Es;
    let Ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const bs = this.packVariant(ws, Gs);
    if (void 0 === bs) return;
    this.shaderPackInputs || (this.shaderPackInputs = new pJ(this.device, Gs.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(Gs, this.eye, this.lighting));
    const os = Zn(bs) ? null !== (us = null === (ns = this.sceneDepth) || void 0 === ns ? void 0 : ns.view) && void 0 !== us ? us : this.standIn() : null,
      Zs = Ks ? null !== (cs = null === (Es = this.shadowMask) || void 0 === Es ? void 0 : Es.view) && void 0 !== cs ? cs : this.standIn() : null;
    this.shaderPackInputs.bind(ss, os, tJ(bs, !!this.sunShadow), Zs, RJ(bs), WJ(bs), VJ(bs))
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
    var ss, ws;
    return null !== (ss = null === (ws = this.shaderPackInputs) || void 0 === ws ? void 0 : ws.bindGroupFor(null, !0)) && void 0 !== ss ? ss : null
  }
  resetBatches(ss) {
    const ws = this.opaqueBatches;
    let Gs = 0;
    for (const us of ws) us.meshes.length > 0 && (us.meshes.length = 0, us.faceCull = this.batchFaceCull(us.material, ss), ws[Gs++] = us);
    ws.length = Gs
  }
  orderBatches() {
    const ss = this.opaqueBatches;
    for (let ws = 0; ws < ss.length; ws++) {
      const Gs = ss[ws];
      Gs.group = ws;
      for (let us = 0; us < ws; us++) {
        const ws = ss[us];
        if (ws.material === Gs.material && ws.packed === Gs.packed) {
          Gs.group = ws.group;
          break
        }
      }
      Gs.nearest = Gs.meshes.length > 0 ? Gs.meshes[0].oU : 1 / 0
    }
    ss.sort(Ub)
  }
  batchFor(ss, ws, Gs, us, ns) {
    for (const Es of this.opaqueBatches)
      if (Es.material === ss && Es.packed === ws && Es.page === Gs && Es.resting === us) return Es;
    const cs = {
      material: ss,
      packed: ws,
      page: Gs,
      resting: us,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(ss, ns)
    };
    return this.opaqueBatches.push(cs), cs
  }
  batchFaceCull(ss, ws) {
    return !(!ws || !(0, Kb.u)(ss.model)) && (!this.zP || ! function(ss) {
      var ws;
      return !(null === (ws = (0, tw.e)(ss)) || void 0 === ws || !ws.movesVertices)
    }(this.packVariant(ss, this.zP)))
  }
  writeFrameUniforms(ss, ws) {
    const Gs = this.frameUniforms,
      us = Cn;
    if ((0, gj.F)(ss, Gs), Gs[us.fogInfos] = ws.fogEnabled ? ws.fogMode : 0, Gs[us.fogInfos + 1] = ws.fogStart, Gs[us.fogInfos + 2] = ws.fogEnd, Gs[us.fogInfos + 3] = ws.fogDensity, Gs.set(ws.fogColour, us.fogColour), Gs[us.outputHeight] = ws.renderHeight, Gs.set(ws.ambientColour, us.sceneAmbient), (0, gj.x)(ws, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const ws = (0, Rj.f)(ss.lx, ss.vP, ss.YP);
      for (let ss = 0; ss < 4; ss++) Gs[us.aoLevels + ss] = ws[ss] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, Gs)
  }
  animateMaterials(ss) {
    const ws = gn.anim;
    for (const Gs of this.materials.values()) Gs.animated && (Gs.uniformData[ws] = ss, this.device.queue.writeBuffer(Gs.uniformBuffer, 4 * ws, Gs.uniformData, ws, 1))
  }
  canDraw(ss, ws) {
    return !("atlas" === ss.texture && !ws) || (this.warnOnce(`stride:${ss.id}`, `Lite terrain: material "${ss.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(ss, ws) {
    let Gs = 0;
    ss.setBindGroup(1, this.frameBindGroup);
    for (const us of this.opaqueBatches) {
      if (!us.meshes.length || !this.canDraw(us.material, us.packed)) continue;
      const ns = this.pipelineFor(us.material, us.packed, ws, us.resting);
      ns && (ss.setPipeline(ns), ss.setBindGroup(2, us.material.bindGroup), this.zP && this.bindShaderPackInputs(ss, us.material, this.zP, this.prepassOf.has(ns)), Gs += this.drawBatch(ss, us))
    }
    return Gs
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(ss, ws, Gs) {
    const us = this.target,
      ns = this.zP;
    if (!us || !ns || 0 === this.maskPipelines) return 0;
    let cs = 0,
      Es = null;
    this.geometry.setDrawing(!0);
    try {
      for (const Ks of this.opaqueBatches) {
        if (!Ks.meshes.length || !this.canDraw(Ks.material, Ks.packed)) continue;
        const bs = this.pipelineFor(Ks.material, Ks.packed, us, Ks.resting),
          os = bs && this.prepassOf.get(bs);
        os && (Es || (Es = ss.beginRenderPass(ws), Es.setBindGroup(0, Gs), Es.setBindGroup(1, this.frameBindGroup)), Es.setPipeline(os), Es.setBindGroup(2, Ks.material.bindGroup), this.bindShaderPackInputs(Es, Ks.material, ns, !0), cs += this.drawBatch(Es, Ks))
      }
    } finally {
      var Ks;
      null === (Ks = Es) || void 0 === Ks || Ks.end(), this.geometry.setDrawing(!1)
    }
    return cs
  }
  drawBatch(ss, ws) {
    let Gs = 0;
    for (const us of ws.meshes) {
      const {
        rangeCount: ws
      } = us;
      ws > 0 && (Gs += this.geometry.draw(ss, us, this.lighting, us.first0, us.count0), ws > 1 && (Gs += this.geometry.draw(ss, us, this.lighting, us.first1, us.count1)))
    }
    return Gs
  }
  drawTransparent(ss, ws) {
    let Gs = 0,
      us = null,
      ns = null;
    ss.setBindGroup(1, this.frameBindGroup);
    for (const cs of this.transparent) {
      const Es = cs.material;
      if (!this.canDraw(Es, cs.packed)) continue;
      const Ks = this.pipelineFor(Es, cs.packed, ws);
      Ks && (Ks !== us && (ss.setPipeline(Ks), us = Ks, this.zP && this.bindShaderPackInputs(ss, Es, this.zP)), Es !== ns && (ss.setBindGroup(2, Es.bindGroup), ns = Es), Gs += this.geometry.draw(ss, cs, this.lighting))
    }
    return Gs
  }
}

function lb(ss, ws, Gs, us) {
  return `${Wn(ss)}|${ss.atlasLayers}|${ss.xGs}|${ws}|${Gs}|${us._colorFormat}|${us._depthStencilFormat}|${us._sampleCount}`
}

function Cb(ss, ws) {
  return ss.oU - ws.oU
}

function mb(ss, ws) {
  return ws.oU - ss.oU
}
class gb {
  constructor() {
    this.left = []
  }
  sort(ss, ws) {
    for (let Gs = 0; Gs < ss.length; Gs++) {
      const ws = ss[Gs].oU;
      if (ws - ws !== 0) return !1
    }
    return this.sortRange(ss, 0, ss.length, ws), !0
  }
  sortRange(ss, ws, Gs, us) {
    if (Gs - ws <= 16) {
      for (let ns = ws + 1; ns < Gs; ns++) {
        const Gs = ss[ns],
          cs = us * Gs.oU;
        let Es = ns - 1;
        for (; Es >= ws && us * ss[Es].oU > cs; Es--) ss[Es + 1] = ss[Es];
        ss[Es + 1] = Gs
      }
      return
    }
    const ns = ws + Gs >>> 1;
    if (this.sortRange(ss, ws, ns, us), this.sortRange(ss, ns, Gs, us), us * ss[ns - 1].oU <= us * ss[ns].oU) return;
    const {
      left: cs
    } = this, Es = ns - ws;
    for (let Zs = 0; Zs < Es; Zs++) cs[Zs] = ss[ws + Zs];
    let Ks = 0,
      bs = ns,
      os = ws;
    for (; Ks < Es && bs < Gs;) ss[os++] = us * ss[bs].oU < us * cs[Ks].oU ? ss[bs++] : cs[Ks++];
    for (; Ks < Es;) ss[os++] = cs[Ks++]
  }
}
const rb = Math.ceil(102);

function Db(ss, ws, Gs, us) {
  let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ws;
  const cs = Math.min(ws, Gs),
    Es = new Uint32Array(uu(us));
  for (let Ks = 0; Ks < us; Ks++) {
    const ws = Math.floor(Ks * cs / us),
      Gs = Math.max(ws + 1, Math.floor((Ks + 1) * cs / us));
    for (let bs = 0; bs < us; bs++) {
      const os = Math.floor(bs * cs / us),
        Zs = Math.max(os + 1, Math.floor((bs + 1) * cs / us));
      let Us = 0;
      for (let us = ws; us < Gs; us++)
        for (let ws = os; ws < Zs; ws++) ss[us * ns + ws] >= rb && Us++;
      if (2 * Us >= (Gs - ws) * (Zs - os)) {
        const ss = bs + us * Ks;
        Es[ss >>> 5] |= 1 << (31 & ss)
      }
    }
  }
  return Es
}

function yb(ss) {
  return Math.max(1, Math.min(16, ss))
}
class Fb {
  constructor(ss, ws) {
    let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = ss, this.loadTexture = ws, this.warn = Gs, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(ss, ws) {
    return (ss.R6 !== this.builtVersion || this.blockCaster.length !== ws) && (this.build(ss, ws), !0)
  }
  build(ss, ws) {
    this.builtVersion = ss.R6;
    const Gs = new Uint16Array(ws),
      us = new Map;
    for (let ns = 1; ns < ws; ns++) {
      const ws = this.classify(ss, ns, us);
      if (null === ws || ws === dG) {
        Gs[ns] = null === ws ? 0 : dG;
        continue
      }
      let cs = this.byKey.get(ws.key);
      void 0 === cs && (cs = this.allocate(ws), this.byKey.set(ws.key, cs)), Gs[ns] = cs
    }
    this.blockCaster = Gs, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(ss, ws) {
    const Gs = ss.OGs[ws];
    if ("function" !== typeof Gs) return Gs;
    try {
      return Gs()
    } catch (us) {
      return this.warnOnce(`Sun shadows: no caster option for block ${ws}: ${us instanceof Error?us.message:String(us)}`), null
    }
  }
  classify(ss, ws, Gs) {
    const us = this.option(ss, ws);
    if ("none" === us) return null;
    if (us && us.planes.length > 0) {
      const ss = us.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(ss)}`,
        planes: ss
      }
    }
    if (ss.pU[ws]) return null;
    const ns = ss.vU[ws] ? ss.Gss(ws) : null;
    if (ns && ns.length >= 6) {
      const ss = function(ss) {
        const ws = new Uint32Array(16);
        for (let Gs = 0; Gs + 6 <= ss.length; Gs += 6) {
          const us = [0, 1, 2].map((ws => Math.max(0, Math.ceil(8 * ss[Gs + ws] - .5)))),
            ns = [0, 1, 2].map((ws => Math.min(7, Math.floor(8 * ss[Gs + ws + 3] - .5))));
          for (let ss = us[2]; ss <= ns[2]; ss++)
            for (let Gs = us[1]; Gs <= ns[1]; Gs++)
              for (let cs = us[0]; cs <= ns[0]; cs++) {
                const us = cs + 8 * (Gs + 8 * ss);
                ws[us >>> 5] |= 1 << (31 & us)
              }
        }
        return ws
      }(ns);
      return function(ss) {
        return ss.every((ss => 4294967295 === ss))
      }(ss) ? dG : ss.every((ss => 0 === ss)) ? null : {
        kind: "shape",
        key: `shape:${ss.join(",")}`,
        mask: ss
      }
    }
    if (ss.fT[ws] || !ss.Cx[ws]) return null;
    const cs = [0, 1, 2, 3, 4, 5].map((us => {
      const ns = ss.mx[6 * ws + us];
      let cs = Gs.get(ns);
      return void 0 === cs && (cs = function(ss) {
        if (!ss || ss.Tx) return null;
        const {
          PGs: ws,
          xGs: Gs,
          UGs: us
        } = ss;
        if (!ws || !Gs || !(Gs > 0) || void 0 === us || !(us >= 0)) return null;
        const ns = ws[0],
          cs = Gs * Gs * 4;
        if (!ns || ns.byteLength < cs) return null;
        const Es = Math.floor(ns.byteLength / cs),
          Ks = ws[Math.floor(us / Es)];
        if (!Ks) return null;
        const bs = new Uint8Array(Ks.buffer, Ks.byteOffset, Ks.byteLength),
          os = us % Es * cs;
        if (os + cs > bs.length) return null;
        const Zs = new Uint8Array(Gs * Gs);
        let Us = !1;
        for (let Ps = 0; Ps < Zs.length; Ps++) Zs[Ps] = bs[os + 4 * Ps + 3], Us ||= Zs[Ps] < rb;
        return Us ? {
          alpha: Zs,
          width: Gs
        } : null
      }(ss.Hx(ns)), Gs.set(ns, cs)), cs
    }));
    if (cs.every((ss => null === ss))) return dG;
    const Es = yb(Math.max(...cs.map((ss => {
        var ws;
        return null !== (ws = null === ss || void 0 === ss ? void 0 : ss.width) && void 0 !== ws ? ws : 1
      })))),
      Ks = new Uint32Array(uu(Es)).fill(4294967295),
      bs = cs.map((ss => null === ss ? Ks : Db(ss.alpha, ss.width, ss.width, Es)));
    return {
      kind: "cutout",
      key: `cutout:${Es}:${bs.map((ss=>ss.join(","))).join("|")}`,
      size: Es,
      faces: bs
    }
  }
  allocate(ss) {
    if (this.nextCaster >= nu) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const ws = this.nextCaster++;
    if (this.writeCaster(ws, iG, 0, 0, 0), "shape" === ss.kind) {
      const Gs = this.allocateMask(ss.mask.length);
      Gs >= 0 && (this.sink(Gs, ss.mask), this.writeCaster(ws, su, Gs, 0, 8))
    } else if ("cutout" === ss.kind) {
      const Gs = uu(ss.size),
        us = this.allocateMask(6 * Gs);
      if (us >= 0) {
        const ns = new Uint32Array(6 * Gs);
        ss.faces.forEach(((ss, ws) => {
          ns.set(ss, ws * Gs)
        })), this.sink(us, ns), this.writeCaster(ws, Gu, us, 0, ss.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(ws, ss.planes).finally((() => {
      this.planesLoading--
    })));
    return ws
  }
  async loadPlanes(ss, ws) {
    const Gs = await Promise.all(ws.map((ss => this.texture(ss.texture))));
    if (Gs.some((ss => null === ss))) return;
    const us = Gs,
      ns = yb(Math.max(...us.map((ss => Math.min(ss.width, ss.height))))),
      cs = uu(ns),
      Es = this.allocateMask(ws.length * (4 + cs));
    if (Es < 0) return;
    const Ks = new Uint32Array(ws.length * (4 + cs)),
      bs = 4 * ws.length;
    ws.forEach(((ss, ws) => {
      const Gs = Es + bs + ws * cs;
      Ks.set(function(ss, ws) {
        const [Gs, us] = ss.tangent, ns = Math.hypot(Gs, us) || 1, cs = Gs / ns, Es = us / ns, Ks = ss.centre[0] * Es - ss.centre[1] * cs, bs = new Uint32Array(4);
        return new Float32Array(bs.buffer, 0, 3).set([cs, Es, Ks]), bs[3] = ws, bs
      }(ss, Gs), 4 * ws), Ks.set(Db(us[ws].alpha, us[ws].width, us[ws].height, ns), bs + ws * cs)
    })), this.sink(Es, Ks), this.writeCaster(ss, wu, Es, ws.length, ns)
  }
  texture(ss) {
    let ws = this.textures.get(ss);
    return ws || (ws = this.loadTexture(ss).catch((ws => (this.warn(`Sun shadows: no mask for ${ss}: ${ws instanceof Error?ws.message:String(ws)}`), null))), this.textures.set(ss, ws)), ws
  }
  allocateMask(ss) {
    if (this.nextMaskWord + ss > cu) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const ws = 32768 + this.nextMaskWord;
    return this.nextMaskWord += ss, ws
  }
  writeCaster(ss, ws, Gs, us, ns) {
    this.sink(0 + 4 * ss, Uint32Array.of(ws, Gs, us, ns))
  }
  warnOnce(ss) {
    this.warned.has(ss) || (this.warned.add(ss), this.warn(ss))
  }
}
var zb = Gs(5227);

function Ob(ss) {
  return !ss.Sx && !ss.WH && !ss.bx
}

function Ib() {
  return {
    bricks: new Uint32Array(pG),
    cells: new Uint16Array(32768),
    special: new Uint8Array(VG)
  }
}
class eb {
  constructor(ss, ws, Gs) {
    let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = ss, this.writeVoxels = ws, this.writePool = Gs, this.warn = us, this.eyeChunk = null, this.slotChunk = new Array(TG).fill(null), this.slotVersion = new Float64Array(TG).fill(-1), this.slotPool = new Array(TG).fill(null), this.starved = new Uint8Array(TG), this.queue = [], this.queued = new Uint8Array(TG), this.queueSorted = !0, this.freePool = new Uint32Array(Eu), this.freeCount = Eu, this.casterTable = null, this.warnedPool = !1, this.scratch = Ib(), this.victimScratch = Ib(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * TG), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let ns = 0; ns < Eu; ns++) this.freePool[ns] = 65535 - ns
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return Eu - this.freeCount
  }
  chunkAdded(ss) {
    if (null === this.eyeChunk || !this.inRadius(ss.i, ss.j, ss.k)) return;
    const ws = NG(ss.i, ss.j, ss.k);
    this.slotChunk[ws] = ss, this.slotVersion[ws] = -1, this.enqueue(ws)
  }
  update(ss, ws, Gs) {
    const us = this.casters.blockCaster;
    if (us !== this.casterTable) {
      this.casterTable = us;
      for (let ss = 0; ss < TG; ss++) this.slotVersion[ss] = -1, this.slotChunk[ss] && this.enqueue(ss)
    }
    const ns = Math.floor(ss[0] / 32),
      cs = Math.floor(ss[1] / 32),
      Es = Math.floor(ss[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== ns || this.eyeChunk[1] !== cs || this.eyeChunk[2] !== Es) && (this.eyeChunk = [ns, cs, Es], this.follow(ws), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let Ks = 0; Ks < TG; Ks++) {
      const ss = this.slotChunk[Ks];
      ss && (ss.IH || ss.Px !== this.slotVersion[Ks]) && this.enqueue(Ks)
    }
    this.drain(Gs), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(ss, ws) {
    this.records.set(ws, 4 * ss), this.windowTopStale = !0, this.writeVoxels(4 * ss, ws)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const ss = this.records;
    let ws = -1 / 0;
    for (let us = 0; us < ss.length; us += 4) {
      const Gs = 255 & ss[us + 3];
      Gs !== tG && Gs !== RG || !this.inRadius(ss[us], ss[us + 1], ss[us + 2]) || (ws = Math.max(ws, ss[us + 1] * eG + (ss[us + 3] >>> 8)))
    }
    const Gs = ws === -1 / 0 ? 1 : ws + YG;
    Gs !== this.windowTop[0] && (this.windowTop[0] = Gs, this.writeVoxels(vG, this.windowTop))
  }
  follow(ss) {
    const ws = this.eyeChunk,
      [Gs, us, ns] = BG;
    for (let Es = -ns; Es <= ns; Es++)
      for (let ns = -us; ns <= us; ns++)
        for (let us = -Gs; us <= Gs; us++) {
          var cs;
          const Gs = ws[0] + us,
            Ks = ws[1] + ns,
            bs = ws[2] + Es,
            os = NG(Gs, Ks, bs),
            Zs = this.slotChunk[os];
          if (Zs && !Zs.IH && Zs.i === Gs && Zs.j === Ks && Zs.k === bs) continue;
          const Us = null !== (cs = ss(Gs, Ks, bs)) && void 0 !== cs ? cs : null;
          Zs && (Zs.i !== Gs || Zs.j !== Ks || Zs.k !== bs) && this.slotPool[os] && (this.release(os), this.record.fill(0), this.writeRecord(os, this.record)), this.slotChunk[os] = Us, this.slotVersion[os] = -1, (Us || Zs) && this.enqueue(os)
        }
  }
  requeueStarved() {
    for (let ss = 0; ss < TG; ss++) this.starved[ss] && this.slotChunk[ss] && this.enqueue(ss)
  }
  enqueue(ss) {
    this.queued[ss] || (this.queued[ss] = 1, this.queue.push(ss), this.queueSorted = !1)
  }
  drain(ss) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const ss = new Map;
      for (const ws of this.queue) ss.set(ws, this.slotDistance(ws));
      this.queue.sort(((ws, Gs) => ss.get(Gs) - ss.get(ws))), this.queueSorted = !0
    }
    const ws = performance.now();
    let Gs = 0;
    const us = [];
    for (; this.queue.length > 0 && (0 === Gs || performance.now() - ws < ss);) {
      const ss = this.queue.pop(),
        ws = this.slotChunk[ss];
      !ws || ws.IH || Ob(ws) ? (this.queued[ss] = 0, this.encodeSlot(ss), Gs++) : us.push(ss)
    }
    for (let ns = us.length - 1; ns >= 0; ns--) this.queue.push(us[ns])
  }
  slotDistance(ss) {
    const ws = this.slotChunk[ss],
      Gs = this.eyeChunk;
    return ws ? Math.max(Math.abs(ws.i - Gs[0]), Math.abs(ws.j - Gs[1]), Math.abs(ws.k - Gs[2])) : 0
  }
  inRadius(ss, ws, Gs) {
    const us = this.eyeChunk,
      [ns, cs, Es] = BG;
    return Math.abs(ss - us[0]) <= ns && Math.abs(ws - us[1]) <= cs && Math.abs(Gs - us[2]) <= Es
  }
  release(ss) {
    const ws = this.slotPool[ss];
    if (ws) {
      for (let ss = ws.length - 1; ss >= 0; ss--) this.freePool[this.freeCount++] = ws[ss];
      this.slotPool[ss] = null
    }
  }
  encodeSlot(ss) {
    var ws, Gs, us, ns, cs;
    let Es = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      Ks = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const bs = null !== (ws = null === (Gs = this.slotPool[ss]) || void 0 === Gs ? void 0 : Gs.length) && void 0 !== ws ? ws : 0;
    this.release(ss), this.starved[ss] = 0;
    const os = this.slotChunk[ss],
      Zs = this.record;
    if (!os || os.IH || !os.UU) return this.slotChunk[ss] = null, this.slotVersion[ss] = -1, Zs.fill(0), this.writeRecord(ss, Zs), void(bs > 0 && this.requeueStarved());
    this.slotVersion[ss] = os.Px;
    const Us = this.encodeBricks(os, ss, Es, Ks);
    Zs[0] = os.i, Zs[1] = os.j, Zs[2] = os.k, Zs[3] = Us, this.writeRecord(ss, Zs), null === (us = this.encoded) || void 0 === us || us.call(this, os), Ks && (null !== (ns = null === (cs = this.slotPool[ss]) || void 0 === cs ? void 0 : cs.length) && void 0 !== ns ? ns : 0) < bs && this.requeueStarved()
  }
  encodeBricks(ss, ws, Gs, us) {
    if (ss.HP) return SG;
    const ns = this.casters.blockCaster,
      {
        data: cs,
        stride: Es,
        offset: Ks
      } = ss.UU,
      [bs, os, Zs] = Es,
      Us = eG,
      {
        bricks: Ps,
        cells: xs,
        special: qs
      } = Gs;
    Ps.fill(0), qs.fill(0);
    let ks = 0,
      Qs = 0,
      Ms = 0;
    for (let ls = 0; ls < Us; ls++) {
      const ws = ls >> 2,
        Gs = 3 & ls,
        us = ss.JP[ls],
        Es = us === zb.d ? -1 : us < ns.length ? ns[us] : 0;
      if (0 !== Es)
        for (let ss = 0; ss < Us; ss++) {
          const us = ss >> 2,
            Cs = 3 & ss;
          let ms = Ks + ss * bs + ls * os;
          for (let ss = 0; ss < Us; ss++, ms += Zs) {
            let Ks = Es;
            if (Ks < 0) {
              const ss = cs[ms];
              if (Ks = ss < ns.length ? ns[ss] : 0, 0 === Ks) continue
            }
            const bs = XG(us, ws, ss >> 2),
              os = AG(Cs, Gs, 3 & ss);
            Ps[3 * bs + (os >>> 5)] |= 1 << (31 & os), xs[bs * WG + os] = Ks, ks++, Ms = ls, Ks === dG ? Qs++ : qs[bs] = 1
          }
        }
    }
    return 0 === ks ? SG : 32768 === Qs ? tG | Ms << 8 : (this.writePoolEntries(ws, Gs, us), this.writeVoxels(LG + ws * pG, Ps), RG | Ms << 8)
  }
  writePoolEntries(ss, ws, Gs) {
    const {
      bricks: us,
      cells: ns,
      special: cs
    } = ws, Es = this.entry;
    let Ks = 0;
    for (let Zs = 0; Zs < VG; Zs++) Ks += cs[Zs];
    if (0 === Ks) return;
    Gs && this.freeCount < Ks && this.evictBeyond(ss, Ks);
    const bs = new Uint32Array(Gs ? Math.min(Ks, this.freeCount) : 0);
    let os = 0;
    for (let Zs = 0; Zs < VG; Zs++) {
      if (!cs[Zs]) continue;
      const Gs = 3 * Zs;
      if (os === bs.length) {
        this.dropSpecials(ws, Zs), this.starved[ss] = 1;
        continue
      }
      const Ks = this.freePool[--this.freeCount];
      bs[os++] = Ks;
      for (let ss = 0; ss < WG; ss++) {
        const ws = us[Gs + (ss >>> 5)] >>> (31 & ss) & 1 ? ns[Zs * WG + ss] : 0;
        1 & ss ? Es[ss >> 1] |= ws << 16 : Es[ss >> 1] = ws
      }
      us[Gs + 2] = Ks + 1, this.writePool(Ju + 32 * Ks, Es)
    }
    bs.length > 0 && (this.slotPool[ss] = bs)
  }
  evictBeyond(ss, ws) {
    const Gs = this.slotDistance(ss),
      us = [];
    for (let ns = 0; ns < TG; ns++) ns !== ss && this.slotPool[ns] && this.slotDistance(ns) > Gs && us.push(ns);
    us.sort(((ss, ws) => this.slotDistance(ws) - this.slotDistance(ss)));
    for (const ns of us) {
      if (this.freeCount >= ws) return;
      const ss = this.slotChunk[ns];
      ss && !ss.IH && ss.UU && (ss.Px === this.slotVersion[ns] || Ob(ss)) && this.encodeSlot(ns, this.victimScratch, !1)
    }
  }
  dropSpecials(ss, ws) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const Gs = 3 * ws;
    for (let us = 0; us < WG; us++) ss.cells[ws * WG + us] !== dG && (ss.bricks[Gs + (us >>> 5)] &= ~(1 << (31 & us)))
  }
}
class Bb {
  constructor(ss) {
    this.device = ss, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new Qu, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.Xo = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = ss.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = ss.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(ss, ws, Gs) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: us
    } = this;
    us.Io(ss, ws), Gs.forEachSunShadowCaster((ss => {
      this.add(ss)
    })), us.finish();
    const ns = 0 === us.parts;
    if (ns && this.uploadedEmpty) return;
    this.uploadedEmpty = ns;
    const {
      queue: cs
    } = this.device, {
      words: Es
    } = us;
    cs.writeBuffer(this.frameBuffer, 0, Es, 0, 16385), us.refs > 0 && cs.writeBuffer(this.frameBuffer, 65540, Es, ou, us.refs), ns || cs.writeBuffer(this.frameBuffer, 327684, Es, Zu, us.parts * bu)
  }
  add(ss) {
    const ws = this.gridFor(ss);
    if (!ws) return;
    const {
      frame: Gs
    } = this, {
      Xo: us,
      worldAt: ns,
      instances: cs,
      instanceCount: Es,
      thin: Ks
    } = ss;
    if (cs)
      for (let bs = 0; bs < Es; bs++) Ks ? (lu(cs, 16 * bs, us, ns, this.Xo), Gs.add(ws, this.Xo)) : Gs.add(ws, cs, 16 * bs);
    else Gs.add(ws, us, ns)
  }
  gridFor(ss) {
    let {
      geometry: ws,
      indexed: Gs,
      first: us,
      count: ns,
      skip: cs
    } = ss, Es = this.grids.get(ws);
    Es || (Es = new Map, this.grids.set(ws, Es));
    const Ks = `${Gs?us:-1-us}:${ns}:${null!==cs&&void 0!==cs?cs:""}`;
    let bs = Es.get(Ks);
    if (void 0 !== bs || this.gridsFull) return bs;
    const os = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = os + 2;
    else if (os > this.bakeDeadline) return;
    return bs = this.bake(ws, Gs, us, ns, cs), void 0 !== bs && Es.set(Ks, bs), bs
  }
  bake(ss, ws, Gs, us, ns) {
    const cs = ss.vertexAttributes.find((ss => "position" === ss.kind)),
      Es = cs ? function(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const cs = ss => ws ? ws[Gs + ss] : Gs + ss,
          Es = ss => null !== ns && [0, 1, 2].some((ws => {
            const Gs = cs(ss + ws);
            return Gs >= ns[0] && Gs < ns[1]
          })),
          Ks = [1 / 0, 1 / 0, 1 / 0],
          bs = [-1 / 0, -1 / 0, -1 / 0];
        for (let ls = 0; ls + 2 < us; ls += 3)
          if (!Es(ls))
            for (let ws = 0; ws < 3; ws++) {
              const Gs = cs(ls + ws);
              for (let ws = 0; ws < 3; ws++) Ks[ws] = Math.min(Ks[ws], ss[3 * Gs + ws]), bs[ws] = Math.max(bs[ws], ss[3 * Gs + ws])
            }
        const os = Math.max(bs[0] - Ks[0], bs[1] - Ks[1], bs[2] - Ks[2]);
        if (!(os > 0)) return null;
        const Zs = os / 64,
          Us = [0, 0, 0],
          Ps = [0, 0, 0],
          xs = [0, 0, 0];
        for (let ls = 0; ls < 3; ls++) Us[ls] = Math.min(65, Math.ceil((bs[ls] - Ks[ls]) / Zs) + 1), Ps[ls] = Ks[ls] - Zs / 2, xs[ls] = Ps[ls] + Us[ls] * Zs;
        const qs = new Uint32Array(Math.ceil(Us[0] * Us[1] * Us[2] / 32)),
          ks = new Float64Array(9),
          Qs = [0, 0, 0],
          Ms = [0, 0, 0];
        for (let ls = 0; ls + 2 < us; ls += 3)
          if (!Es(ls)) {
            for (let ws = 0; ws < 3; ws++) {
              const Gs = cs(ls + ws);
              for (let us = 0; us < 3; us++) ks[3 * ws + us] = ss[3 * Gs + us]
            }
            for (let ss = 0; ss < 3; ss++) {
              const ws = Math.min(ks[ss], ks[3 + ss], ks[6 + ss]),
                Gs = Math.max(ks[ss], ks[3 + ss], ks[6 + ss]);
              Qs[ss] = Math.max(0, Math.floor((ws - Ps[ss]) / Zs - 1e-6)), Ms[ss] = Math.min(Us[ss] - 1, Math.floor((Gs - Ps[ss]) / Zs + 1e-6))
            }
            for (let ss = Qs[2]; ss <= Ms[2]; ss++)
              for (let ws = Qs[1]; ws <= Ms[1]; ws++)
                for (let Gs = Qs[0]; Gs <= Ms[0]; Gs++)
                  if (Cu(ks, Ps[0] + (Gs + .5) * Zs, Ps[1] + (ws + .5) * Zs, Ps[2] + (ss + .5) * Zs, Zs / 2)) {
                    const us = Gs + Us[0] * (ws + Us[1] * ss);
                    qs[us >>> 5] |= 1 << (31 & us)
                  }
          } return {
          words: qs,
          lo: Ps,
          hi: xs,
          cell: Zs,
          dims: Us
        }
      }((0, cJ.j)(cs, ss.vertexCount), ws ? ss.indexData : null, Gs, us, ns) : null;
    if (!Es) return null;
    const {
      words: Ks,
      ...bs
    } = Es;
    if (this.gridTop + Ks.length > Pu) return void(this.gridsFull = !0);
    const os = this.gridTop;
    return this.gridTop += Ks.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * os, Ks), {
      ...bs,
      at: os
    }
  }
}
const Hb = Math.cos(1 * Math.PI / 180);

function Tb(ss, ws) {
  return ss[0] * ws[0] + ss[1] * ws[1] + ss[2] * ws[2] < Hb
}
async function hb(ss) {
  const {
    pixels: ws,
    width: Gs,
    height: us
  } = await Gw(ss), ns = new Uint8Array(Gs * us);
  for (let cs = 0; cs < ns.length; cs++) ns[cs] = ws[4 * cs + 3];
  return {
    width: Gs,
    height: us,
    alpha: ns
  }
}
class Sb {
  constructor(ss, ws) {
    this.device = ss, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(gu.h), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = ss.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = ss.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * aG,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = ss.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [Gs, us, ns] = gu.j;
    this.volume = ss.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: Gs,
        height: us,
        depthOrArrayLayers: ns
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
      size: gu.h,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = ws ? new Bb(ss) : null, this.entityStandIn = ws ? null : ss.createBuffer({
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
    var ss, ws;
    const Gs = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || Gs.push("Lite sun shadow volume pipeline compiling");
    const us = null !== (ss = null === (ws = this.casters) || void 0 === ws ? void 0 : ws.planesLoading) && void 0 !== ss ? ss : 0;
    return us > 0 && Gs.push(`${us} Lite sun shadow plane casters loading their textures`), Gs
  }
  entries() {
    var ss, ws, Gs, us;
    const ns = Sw.A;
    return [{
      binding: ns.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: ns.UU,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: ns.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: ns.volume,
      resource: this.volumeView
    }, {
      binding: ns.sampler,
      resource: this.volumeSampler
    }, {
      binding: ns.entities,
      resource: {
        buffer: null !== (ss = null === (ws = this.entities) || void 0 === ws ? void 0 : ws.frameBuffer) && void 0 !== ss ? ss : this.entityStandIn
      }
    }, {
      binding: ns.entityGrids,
      resource: {
        buffer: null !== (Gs = null === (us = this.entities) || void 0 === us ? void 0 : us.gridBuffer) && void 0 !== Gs ? Gs : this.entityStandIn
      }
    }]
  }
  prepare(ss, ws, Gs) {
    var us;
    this.entitiesThisFrame = !1;
    const ns = null !== (us = null === Gs || void 0 === Gs ? void 0 : Gs.sunShadowReach()) && void 0 !== us ? us : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!Gs || !ns.sunShadow && !ns.airShadow) return void(this.volumeHolds = null);
    if (ss.Xo.Oo !== eG) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${ss.Xo.Oo}; everything is lit.`)));
    const cs = this.start(ss);
    this.casters.update(ss.Co, ss.Co.vU.length);
    const Es = ss.KU;
    for (let Ps = 0; Ps < 3; Ps++) this.eye[Ps] = ws[Ps] + Es[Ps];
    const Ks = (0, gu.s)(this.eye);
    this.staleNear = Ks;
    const bs = ss.Xo.Rx;
    cs.update(this.eye, ((ss, ws, Gs) => bs.Wx(ss, ws, Gs)), 1);
    const os = (0, gu.l)(Gs.sunDirection()),
      Zs = cs.eyeChunk,
      Us = this.uniformInts;
    for (let Ps = 0; Ps < 3; Ps++) Us[Ps] = Zs[Ps], Us[4 + Ps] = Ks[Ps];
    this.entitiesThisFrame = null !== this.entities && ns.sunShadow, this.entitiesThisFrame && ku(this.uniformFloats, 8, ws, os), null !== this.volumeHolds && (this.castersWritten || Tb(os, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(Ks, os, Zs)
  }
  markStale(ss) {
    const ws = this.staleNear,
      Gs = eG,
      us = [ss.i * Gs, ss.j * Gs, ss.k * Gs];
    for (let cs = 0; cs < 3; cs++)
      if (us[cs] + Gs <= ws[cs] - Gs || us[cs] >= ws[cs] + gu.j[cs] + Gs) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const ns = this.stale;
    for (let cs = 0; cs < ns.length; cs += 4)
      if (ns[cs] === ss.i && ns[cs + 1] === ss.j && ns[cs + 2] === ss.k) return void(ns[cs + 3] = this.swept);
    if (16 === ns.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    ns.push(ss.i, ss.j, ss.k, this.swept)
  }
  writeStale() {
    const ss = this.swept,
      ws = this.stale;
    this.staleAll && ss - this.staleAllSwept >= gu.e && (this.staleAll = !1, ws.length = 0);
    let Gs = 0;
    for (let ns = 0; ns < ws.length; ns += 4)
      if (ss - ws[ns + 3] < gu.e) {
        for (let ss = 0; ss < 4; ss++) ws[Gs + ss] = ws[ns + ss];
        Gs += 4
      } ws.length = Gs;
    const us = this.uniformInts;
    us[3] = this.staleAll ? 5 : Gs / 4;
    for (let ns = 0; ns < 4; ns++)
      for (let ss = 0; ss < 3; ss++) us[16 + 4 * ns + ss] = 4 * ns < Gs ? ws[4 * ns + ss] * eG : 0
  }
  writeUniform() {
    const ss = this.uniformInts;
    let ws = this.uniformWritten;
    if (ws) {
      let Gs = !0;
      for (let us = 0; us < ss.length && Gs; us++) Gs = ss[us] === ws[us];
      if (Gs) return
    }
    ws ??= this.uniformWritten = new Int32Array(ss.length), ws.set(ss), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(ss) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, ss)
  }
  computeVolume(ss, ws, Gs) {
    const us = this.buildVolumePass();
    if (!us) return void(this.volumeHolds = null);
    const ns = (0, gu.p)(this.volumeHolds, ss);
    this.volumeHolds = ss;
    const cs = 1 === ns.length && ns[0].size.every(((ss, ws) => ss === gu.j[ws])),
      Es = this.sweptChunk,
      Ks = this.sweptLight,
      bs = ws[0] !== Ks[0] || ws[1] !== Ks[1] || ws[2] !== Ks[2],
      os = Gs[0] !== Es[0] || Gs[1] !== Es[1] || Gs[2] !== Es[2],
      Zs = bs && Tb(ws, Ks);
    if ((cs || this.written || os || Zs) && (this.fastLeft = gu.e), cs || this.written || bs || os) {
      this.written = !1;
      for (let ss = 0; ss < 3; ss++) Es[ss] = Gs[ss], Ks[ss] = ws[ss];
      this.sweepLeft = cs ? 0 : gu.e
    }
    if (cs ? this.swept += gu.e : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, ns.push(...(0, gu.v)(ss, this.slice)), this.slice = (this.slice + 1) % gu.e, this.swept++), 0 === ns.length) return;
    const Us = (0, gu.w)(this.workData, ws, ns);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const Ps = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      xs = Ps.beginComputePass({
        label: "sun-shadow-volume"
      });
    xs.setPipeline(us.pipeline), xs.setBindGroup(yu.group, us.bindGroup), xs.dispatchWorkgroups(Math.ceil(Us / gu.f)), xs.end(), this.device.queue.submit([Ps.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const ss = yu,
      ws = GPUShaderStage.COMPUTE,
      Gs = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: ss.uniform,
          visibility: ws,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: ss.UU,
          visibility: ws,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ss.special,
          visibility: ws,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ss.work,
          visibility: ws,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: ss.volume,
          visibility: ws,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      us = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: Gs,
        entries: [{
          binding: ss.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: ss.UU,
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
        bindGroupLayouts: [Gs]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: Fu()
        }),
        entryPoint: "main"
      }
    }).then((ss => {
      this.volumePass = {
        pipeline: ss,
        bindGroup: us
      }
    }), (ss => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(ss)}`)
    })), null
  }
  start(ss) {
    if (this.window) return this.window;
    const ws = (ss, ws) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * ss, ws)
    };
    this.casters = new Fb(((ss, Gs) => {
      this.castersWritten = !0, ws(ss, Gs)
    }), hb);
    const Gs = new eb(this.casters, ((ss, ws) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * ss, ws)
    }), ws);
    Gs.encoded = ss => {
      this.markStale(ss)
    };
    const us = ss => {
      Gs.chunkAdded(ss)
    };
    return ss.Xo.on("chunkAdded", us), this.stopWindow = () => {
      ss.Xo.removeListener("chunkAdded", us)
    }, this.window = Gs, Gs
  }
}
var tb = Gs(42752),
  Rb = Gs(42757);
const Wb = 0,
  Vb = 3,
  Lb = 4,
  pb = 5;

function vb(ss, ws, Gs, us) {
  ss.drawOffset(ws, us + Wb), ws[us + Vb] = ss.drawTime(), Gs[us + Lb] = ss.ring.drawStart(), Gs[us + pb] = ss.ring.drawCount()
}
const Yb = `\n${yn}\n\nconst MAX_STOPS = ${Rb.e}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${Rb.e/4}>,\n\tcolor1: array<vec4f, ${Rb.e}>,\n\tcolor2: array<vec4f, ${Rb.e}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${Rb.e}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${Rb.e}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var ab = Gs(57488);
class fb {
  constructor(ss, ws, Gs, us) {
    this.device = ss, this.system = ws, this.frameIndex = Gs, this.bindings = us, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, ab.c)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (ss, ws) => {
      this.device.queue.writeBuffer(this.ring, ss * Rb.f * 4, this.system.ring.records, ss * Rb.f, (ws - ss) * Rb.f)
    };
    const {
      name: ns
    } = ws;
    this.ring = ss.createBuffer({
      label: `particles-${ns}`,
      size: ws.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = ss.createBuffer({
      label: `particles-uniforms-${ns}`,
      size: 4 * Rb.j,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(ss) {
    const ws = (0, ab.b)(this.system, this.uniformBits, ss);
    ws && (this.uniformBits = ws, this.device.queue.writeBuffer(this.uniforms, 0, ws))
  }
  bind() {
    const {
      system: ss
    } = this, ws = this.texture;
    (0, ab.h)(ss, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${ss.name}`,
      size: [Rb.h, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * Rb.h
    }, [Rb.h, 1]));
    const Gs = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === ws.view && this.boundSampler === ws.sampler && this.boundRamp === Gs || (this.boundView = ws.view, this.boundSampler = ws.sampler, this.boundRamp = Gs, this.bindGroup = this.device.createBindGroup({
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
        resource: ws.sampler
      }, {
        binding: 3,
        resource: ws.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: Gs
      }]
    }))
  }
  destroy() {
    var ss;
    this.ring.destroy(), this.uniforms.destroy(), null === (ss = this.ramp) || void 0 === ss || ss.destroy()
  }
}
class Nb {
  constructor(ss, ws) {
    this.device = ss, this.resources = ws, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, Tw.b)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (ss, ws) => (this.bindTarget(ws), {
        renderable: this.renderable,
        pipeline: ew(this.device, ws),
        draw: ss => ws === this.preparedTarget ? this.draw(ss) : 0
      })
    }
  }
  rebind(ss) {
    this.device = ss, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [ws, Gs] of this.systems) {
      const us = new fb(ss, ws, Gs.frameIndex, this.bindings),
        ns = ws.ring.drawCount();
      ns > 0 && us.upload(0, ns), this.systems.set(ws, us)
    }
  }
  build() {
    const {
      device: ss
    } = this, ws = ss.createBindGroupLayout({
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
      bindGroupLayouts: [yw(ss), ws, this.frameLayout]
    }), this.module = ss.createShaderModule({
      label: "particles",
      code: Yb
    });
    const Gs = ss.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    ss.queue.writeTexture({
      texture: Gs
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: ws,
      rampSampler: ss.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: Gs.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get Gos() {
    return this.systems.size
  }
  reset() {
    for (const ss of this.systems.keys()) ss.reset()
  }
  describePendingWork() {
    return (0, tb.c)(this.systems.keys(), "Lite")
  }
  j_(ss, ws) {
    const Gs = new tb.b(ss, ws, this);
    return this.systems.set(Gs, new fb(this.device, Gs, this.allocateFrameIndex(), this.bindings)), Gs
  }
  Bus(ss, ws) {
    for (const Gs of this.systems.keys()) Gs.Bus(ss, ws)
  }
  canDraw(ss) {
    const ws = this.systems.get(ss),
      Gs = ss.texture ? this.resources.boundTexture(ss.texture) : null;
    if (!ws || !Gs || !this.targetPipelines) return !1;
    if (ws.texture = Gs, ws.pipelines.length = 0, !Jw(ss.blendMode)) return this.warnOnce(`blend:${ss.blendMode}`, `particle blend mode ${ss.blendMode} is not drawn (${ss.name})`), !0;
    const us = (0, fs.j)(ss.blendMode);
    for (const ns of us) {
      const ss = this.pipelineFor(ns);
      if (!1 === ss) return ws.pipelines.length = 0, !0;
      ss && ws.pipelines.push(ss)
    }
    return ws.pipelines.length === us.length
  }
  disposeStopped(ss) {
    ss.dispose()
  }
  remove(ss) {
    const ws = this.systems.get(ss);
    ws && (this.systems.delete(ss), ws.destroy(), this.freeFrameIndices.push(ws.frameIndex))
  }
  prepare(ss) {
    const ws = ss.animationRatio || 1;
    Bw(this.renderable._worldCenter, ss, zw), this.preparedTarget = this.target, this.draws.length = 0;
    let Gs = 0;
    for (const us of this.systems.values()) {
      const ss = us.system;
      if (!ss.animateIfActive(ws)) continue;
      if (ss.ring.takeUploads(us.upload), !ss.hasLiveParticles() || 0 === us.pipelines.length) continue;
      us.writeUniforms(this.warnOnce), us.bind();
      const ns = 64 * us.frameIndex;
      us.count = ss.ring.drawCount(), vb(ss, this.frameData, this.frameBits, ns), Gs = Math.max(Gs, ns + 64), this.draws.push(us)
    }
    Gs > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, Gs)
  }
  draw(ss) {
    let ws = 0,
      Gs = null;
    for (const us of this.draws) {
      ss.setBindGroup(1, us.bindGroup), ss.setBindGroup(2, this.frameBindGroup, [256 * us.frameIndex]);
      for (const ns of us.pipelines) ns !== Gs && (ss.setPipeline(ns), Gs = ns), ss.draw(4, us.count), ws++
    }
    return ws
  }
  bindTarget(ss) {
    this.target = ss;
    const ws = `${ss._colorFormat}|${ss._depthStencilFormat}|${ss._depthCompare}|${ss._sampleCount}`;
    let Gs = this.pipelines.get(ws);
    Gs || (Gs = new Map, this.pipelines.set(ws, Gs)), this.targetPipelines = Gs
  }
  pipelineFor(ss) {
    var ws;
    const Gs = this.targetPipelines,
      us = Gs.get(ss);
    if (void 0 !== us) return us;
    Gs.set(ss, null);
    const ns = this.target,
      cs = ss === fs.c,
      Es = null !== (ws = ns._depthCompare) && void 0 !== ws ? ws : Fw,
      {
        device: Ks
      } = this;
    return Ks.createRenderPipelineAsync({
      label: `particles-${ss}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: Cw({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: cs ? 1 : 0
        }
      }, ns, Kw((0, fs.f)(ss))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: ns._depthStencilFormat ? {
        format: ns._depthStencilFormat,
        depthCompare: Es,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: ns._sampleCount
      }
    }).then((ws => {
      Gs.set(ss, ws)
    }), (ws => {
      Gs.set(ss, !1), console.error("Lite particle pipeline failed", ws), Uw(Ks, "particles", `blend-${ss}`, ws)
    })), null
  }
  allocateFrameIndex() {
    const ss = this.freeFrameIndices.pop();
    if (void 0 !== ss) return ss;
    const ws = this.nextFrameIndex++;
    if (64 * (ws + 1) > this.frameData.length) {
      const ss = new Float32Array(2 * this.frameData.length);
      ss.set(this.frameData), this.frameData = ss, this.frameBits = new Uint32Array(ss.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return ws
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
class Xb {
  constructor(ss, ws, Gs, us, ns) {
    this.lite = ss, this.canvas = ws, this.info = Gs, this.resources = ns, this.qJs = !1, this.needPOTTextures = !1, this.HGs = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = ws.width, this.renderHeight = ws.height, this.caps = {
      maxTextureSize: us.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: us.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(ss) {
    this.lite = ss, (0, Ls.n)(ss, this.renderWidth, this.renderHeight)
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
  setSize(ss, ws) {
    if (this.renderWidth === ss && this.renderHeight === ws) return !1;
    const Gs = this.renderWidth,
      us = this.renderHeight;
    this.renderWidth = ss, this.renderHeight = ws;
    const ns = this.lite;
    if (null === ns) return !0;
    try {
      (0, Ls.n)(ns, ss, ws)
    } catch (cs) {
      if (cs instanceof DOMException && "InvalidStateError" === cs.name) {
        this.renderWidth = Gs, this.renderHeight = us;
        try {
          (0, Ls.n)(ns, Gs, us)
        } catch {
          this.canvas.width = Gs, this.canvas.height = us
        }
        return console.warn("WebGPU could not allocate render targets for resize", ss, ws, cs.message), !1
      }
      throw cs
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
  lF() {
    const ss = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : ss - this.lastFrameTime, this.lastFrameTime = ss
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(ss, ws) {
    const Gs = document.createElement("canvas");
    return Gs.width = ss, Gs.height = ws, Gs
  }
  SGs(ss, ws) {
    var Gs;
    return null !== (Gs = this.resources.SGs.get(ss)) && void 0 !== Gs ? Gs : new xw(this.resources, ss, ws)
  }
  atlasArrays(ss) {
    return this.resources.atlasArrays(ss)
  }
}
class Ab {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(ss) {
    this.fov = ss.fov, this.nearPlane = ss.near, this.farPlane = ss.far;
    const ws = ss.worldMatrix;
    for (let Gs = 0; Gs < 16; Gs++)
      if (this.worldMatrix[Gs] !== ws[Gs]) return this.worldMatrix.set(ws), void this.worldMatrixVersion++
  }
}
class db {
  constructor(ss, ws, Gs, us) {
    this.canvas = ws, this.options = Gs, this.tcs = void 0, this.backendName = "WebGPU (Lite)", this.Gus = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new Ab, this.lastFrameTime = 0, this.engine = void 0, this.Zq = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.Vo = null, this.firstTerrain = null, this.trialFrames = 0, this.install(ss);
    const {
      resources: ns,
      meshes: cs
    } = ss;
    this.resources = ns, this.particles = ss.particles, this.tcs = new Xb(ss.engine, ws, us, ss.device.limits, ns), (0, Os.D)({
      held: ss => {
        Hs(ss) && ns.textureSlot(ss)
      },
      loaded: ss => Hs(ss) ? ns.textureLoaded(ss) : null,
      canvasUpdated: (ss, ws, Gs) => {
        Hs(ss) && ns.canvasUpdated(ss, ws, Gs)
      }
    }), this.Gus = cs.Gus, this.modelMeshes = cs.modelMeshes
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
    this.engine = ss.engine, this.Zq = ss.Zq, this.sceneTask = ss.sceneTask, this.device = ss.device, this.liteTerrain = ss.terrain, this.meshes = ss.meshes, this.sunShadow = ss.sunShadow, this.shaderPackSky = ss.shaderPackSky;
    const ws = new Ys(ss.device.lost);
    this.refusals = ws, ws.deviceLost.then((() => {
      var ws;
      ws = ss.device, ow.add(ws)
    })), ss.Zq.camera = this.camera
  }
  async rebuild() {
    var ss, ws, Gs, us, ns;
    const cs = await Go();
    this.halted = !0, this.liteTerrain.retire(), null === (ss = this.sunShadow) || void 0 === ss || ss.dispose(), this.tcs.detach();
    try {
      (0, ps.e)(this.engine)
    } catch (Zs) {
      console.warn("Lite: disposing the lost device's engine threw", Zs)
    }
    const Es = {
        width: this.tcs.renderWidth,
        height: this.tcs.renderHeight
      },
      Ks = await uo(this.canvas, this.options, Es, cs),
      bs = gw(Ks),
      os = no(bs);
    try {
      this.resources.rebind(Ks, bs), this.particles.rebind(bs), this.Gus.dropSteady();
      const ss = {
          resources: this.resources,
          particles: this.particles,
          Gus: this.Gus,
          modelMeshes: this.modelMeshes
        },
        ws = await co(Ks, bs, this.options, ss),
        Gs = os();
      if (null !== Gs) throw new Error(`WebGPU device lost while Lite was rebuilding (${Gs.reason}): ${Gs.message}`);
      const {
        r: us,
        g: ns,
        b: cs
      } = this.Zq.clearColor;
      this.install(ws), this.setClearColour(us, ns, cs), this.tcs.rebind(Ks)
    } catch (Zs) {
      throw bs.destroy(), Zs
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (ws = this.Vo) || void 0 === ws || ws.resize(), null === (Gs = this.Vo) || void 0 === Gs || null === (us = Gs.YZ) || void 0 === us || null === (ns = us.mF) || void 0 === ns || ns.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((ss, ws) => {
      this.firstTerrain = {
        drawn: ss,
        failed: ws
      }
    }))
  }
  get castsEntitySunShadows() {
    var ss, ws;
    return null !== (ss = null === (ws = this.sunShadow) || void 0 === ws ? void 0 : ws.tracesEntities) && void 0 !== ss && ss
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(ss) {
    this.Vo = ss, this.modelMeshes.attach(ss.model, ss.sceneMirror);
    const ws = ss.Zq;
    this.setClearColour(ws.clearColor.r, ws.clearColor.g, ws.clearColor.b), ws.draw = () => {
      this.drawFrame(ss, ws)
    }
  }
  get Ho() {
    return !this.refusals.lost && !this.halted
  }
  render(ss) {
    if (this.Ho) {
      try {
        this.tcs.lF(), ss.Zq.render()
      } catch (ws) {
        throw this.refusals.frameFailed(ws), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(ws), this.firstTerrain = null), ws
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
    var ss, ws, Gs, us;
    const ns = [...this.particles.describePendingWork(), ...null !== (ss = null === (ws = this.sunShadow) || void 0 === ws ? void 0 : ws.describePendingWork()) && void 0 !== ss ? ss : []],
      cs = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (Gs = this.terrain.sceneDepth) && void 0 !== Gs && Gs.compiling ? 1 : 0) + (null !== (us = this.terrain.shadowMask) && void 0 !== us && us.compiling ? 1 : 0);
    cs > 0 && ns.push(`${cs} Lite pipelines compiling`);
    const Es = this.terrain.buffersAwaitingVerdict;
    Es > 0 && ns.push(`${Es} Lite terrain buffers awaiting their out-of-memory verdict`);
    const Ks = this.resources.texturesLoading;
    return Ks > 0 && ns.push(`${Ks} Lite textures loading`), ns
  }
  prepareTexture(ss) {
    return null !== this.resources.boundTexture(ss) || this.resources.textureFailed(ss)
  }
  drawFrame(ss, ws) {
    var Gs, us, ns, cs, Es, Ks, bs;
    const os = tj(ss);
    this.camera.copyFromView(os), this.setClearColour(os.clearColour[0], os.clearColour[1], os.clearColour[2]), null === (Gs = this.sunShadow) || void 0 === Gs || Gs.prepare(ss.YZ, os.eye, null !== (us = ss.YZ.zP) && void 0 !== us ? us : null), this.shaderPackSky.prepare(os, ss.model.earthSky, ss.model.skyCube, null !== (ns = ss.YZ.zP) && void 0 !== ns ? ns : null), this.terrain.prepare(ss, os), null === (cs = this.terrain.sceneDepth) || void 0 === cs || cs.setPlanes(os.near, os.far), null === (Es = this.terrain.shadowMask) || void 0 === Es || Es.prepare(os), lj(this.sceneTask), this.meshes.prepare(ws, os, ss.model.earthSky, null !== (Ks = ss.YZ.zP) && void 0 !== Ks ? Ks : null), this.particles.prepare(os);
    const Zs = performance.now();
    this.resources.flushUploads(), null === (bs = this.sunShadow) || void 0 === bs || bs.traceEntities(this.meshes);
    try {
      (0, Ls.m)(this.engine, this.lastFrameTime > 0 ? Zs - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = Zs, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(Zs), this.firstTerrain = null)
  }
  setClearColour(ss, ws, Gs) {
    const us = this.Zq.clearColor;
    us.r = ss, us.g = ws, us.b = Gs, us.a = 1
  }
}

function ib(ss) {
  const ws = {};
  for (const Gs in ss.limits) {
    const us = ss.limits[Gs];
    "number" === typeof us && (ws[Gs] = us)
  }
  return ws
}
const so = "WebGPU device lost while Lite was starting";
async function wo(ss, ws) {
  const Gs = await Go(),
    us = Gs.info,
    ns = {
      vendor: (null === us || void 0 === us ? void 0 : us.vendor) || "unknown vendor",
      renderer: (null === us || void 0 === us ? void 0 : us.architecture) || "unknown renderer",
      version: (null === us || void 0 === us ? void 0 : us.description) || "unknown version"
    };
  ss.style.background = "black";
  const cs = await uo(ss, ws, ws.bufferSize, Gs),
    Es = gw(cs),
    Ks = no(Es);
  try {
    const Gs = new db(await co(cs, Es, ws, null), ss, ws, ns),
      us = Ks();
    if (null !== us) {
      const {
        reason: ss,
        message: ws
      } = us;
      throw Object.assign(new Error(`${so} (${ss}): ${ws}`), {
        fallbackReason: so
      })
    }
    return Gs
  } catch (bs) {
    throw Es.destroy(), null === Ks() ? bs : (0, Mj.g)(bs, "device")
  }
}
async function Go() {
  const ss = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!ss) throw (0, Mj.g)(new Error("No WebGPU adapter"), "no_adapter");
  return ss
}
async function uo(ss, ws, Gs, us) {
  let ns;
  try {
    ns = await (0, Ls.f)(ss, {
      msaaSamples: ws.Dp ? 4 : 1,
      requiredLimits: ib(us),
      alphaMode: "premultiplied"
    })
  } catch (Es) {
    throw (0, Mj.g)(Es, "#47" === (null === (cs = Es) || void 0 === cs ? void 0 : cs.message) ? "no_adapter" : "device")
  }
  var cs;
  return null !== Gs && (0, Ls.n)(ns, Gs.width, Gs.height), ns
}

function no(ss) {
  let ws = null;
  return ss.lost.then((ss => {
    ws = ss, console.error(`WebGPU device lost (${ss.reason}): ${ss.message}`)
  })), () => ws
}
async function co(ss, ws, Gs, us) {
  var ns, cs;
  let {
    sceneDepth: Es,
    sunShadow: Ks
  } = Gs;
  const bs = (0, vs.d)(ss),
    os = null !== (ns = null === us || void 0 === us ? void 0 : us.resources) && void 0 !== ns ? ns : new qj(ss, ws),
    Zs = new Mb(ws),
    Us = new iK(ws, os, (ss => function(ss, ws) {
      for (const us of rw(ss)) {
        var Gs;
        if (us._targetSignature === ws) return null !== (Gs = us._sceneBG) && void 0 !== Gs ? Gs : null
      }
      return null
    }(bs, ss)), null === us || void 0 === us ? void 0 : us.Gus, null === us || void 0 === us ? void 0 : us.modelMeshes),
    Ps = null !== (cs = null === us || void 0 === us ? void 0 : us.particles) && void 0 !== cs ? cs : new Nb(ws, os);
  for (const Qs of function(ss, ws, Gs) {
      return [ws.opaqueRenderable, ss.opaqueRenderable, ss.skyLastRenderable, Gs.renderable, ws.transparentRenderable, ss.transparentRenderable, ss.frontRenderable]
    }(Us, Zs, Ps)) mw(bs, Qs);
  ! function(ss, ws) {
    ss._prePasses.push({
      execute: ss => (ws(ss), 0)
    })
  }(bs, (ss => {
    Us.encodeEarthSkyLut(ss)
  }));
  const xs = function(ss) {
    for (const ws of rw(ss))
      if ("Zq" === ws.name) return ws;
    throw new Error("Lite: the scene has no render task named scene")
  }(bs);
  Es && Zs.installSceneDepth(xs, ss);
  const qs = Ks ? new Sb(ws, Ks.entities) : null;
  Zs.sunShadow = qs, qs && null !== Ks && void 0 !== Ks && Ks.entities && (Zs.shadowMask = new ij(ws, xs, ss, Zs)), Us.sunShadow = qs;
  const ks = new gJ(ws, os);
  return Zs.shaderPackSky = ks, Us.shaderPackSky = ks, await (0, vs.g)(bs), {
    engine: ss,
    Zq: bs,
    sceneTask: xs,
    device: ws,
    terrain: Zs,
    meshes: Us,
    sunShadow: qs,
    shaderPackSky: ks,
    resources: os,
    particles: Ps
  }
}
}, 40006: (ss, ws, Gs) => {
  Gs.d(ws, {
    A: () => Ks,
    D: () => bs,
    H: () => Es,
    J: () => Cs,
    M: () => Qs,
    P: () => Ms,
    T: () => ls,
    c: () => ns,
    g: () => us,
    h: () => ks,
    l: () => xs,
    n: () => ms,
    q: () => Zs,
    t: () => Us,
    w: () => cs,
    y: () => os
  });
  const us = 3,
    ns = 0,
    cs = 1,
    Es = 2,
    Ks = {
      uniform: 3,
      UU: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    bs = 10,
    os = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    Zs = {
      texture: 14,
      sampler: 15
    },
    Us = 256,
    Ps = "BloxdPackInputs",
    xs = "bloxdPackInputs",
    qs = [{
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
    ks = 80;

  function Qs() {
    const ss = qs.map((ss => {
        let {
          name: ws,
          type: Gs
        } = ss;
        return `    ${ws}: ${Gs},\n`
      })).join(""),
      ws = `@group(${us})`,
      Gs = Zs;
    return `struct ${Ps} {\n${ss}}\n${ws} @binding(${ns}) var<uniform> ${xs}: ${Ps};\n${ws} @binding(${Gs.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${ws} @binding(${Gs.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function Ms() {
    const ss = new Uint8Array(Us * Us * 4);
    for (let ws = 0; ws < ss.length; ws++) {
      let Gs = ws ^ ws >>> 16;
      Gs = Math.imul(Gs, 2146121005), Gs ^= Gs >>> 15, Gs = Math.imul(Gs, 2221713035), ss[ws] = (Gs ^ Gs >>> 16) >>> 24
    }
    return ss
  }

  function ls(ss, ws) {
    const Gs = new DataView(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ks),
      [us, ns, cs, Es, Ks, bs] = qs;
    Gs.setFloat32(us.offset, ws.seconds, !0), Gs.setUint32(ns.offset, ws.lit ? 1 : 0, !0);
    for (let os = 0; os < 3; os++) Gs.setInt32(cs.offset + 4 * os, ws.renderOffset[os], !0), Gs.setFloat32(Es.offset + 4 * os, ws.sunDirection[os], !0), Gs.setFloat32(Ks.offset + 4 * os, ws.eyePosition[os], !0), Gs.setFloat32(bs.offset + 4 * os, ws.shadowDirection[os], !0)
  }

  function Cs(ss) {
    const ws = new Uint32Array(Math.max(1, ss.length));
    return ss.forEach(((ss, Gs) => {
      let {
        id: us,
        rotation: ns
      } = ss;
      ws[Gs] = 65535 & us | (3 & ns) << 16
    })), ws
  }
  const ms = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);