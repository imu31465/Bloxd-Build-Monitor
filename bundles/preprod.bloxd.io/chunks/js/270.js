export const id = 270;
export const ids = [270];
export const modules = {
  56509: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Fs,
      g: () => Xs,
      h: () => Ys,
      l: () => Es
    });
    var fs = xs(40387),
      Bs = xs(42036),
      Gs = xs(42029);

    function Ys(ss, ds, xs, fs) {
      const Bs = Gs.q;
      ds.fill(0), ss.gravity.toArray(ds, Bs.gravity), ss.colorDead.toArray(ds, Bs.colorDead), xs[Bs.ramp] = ss.useRampGradients ? 1 : 0;
      const Ys = ss.getColorGradients(),
        Xs = Ks(ss, Ys, "colour", fs);
      xs[Bs.colorCount] = Xs;
      for (let Gs = 0; Gs < Xs; Gs++) {
        var rs;
        const ss = Ys[ws(Ys, Gs)];
        ds[Bs.colorPositions + Gs] = ss.gradient, ss.color1.toArray(ds, Bs.color1 + 4 * Gs), (null !== (rs = ss.color2) && void 0 !== rs ? rs : ss.color1).toArray(ds, Bs.color2 + 4 * Gs)
      }
      const Es = ss.getVelocityGradients(),
        qs = Ks(ss, Es, "RL", fs);
      xs[Bs.velocityCount] = qs;
      for (let Gs = 0; Gs < qs; Gs++) Os(ds, Bs.RL + 4 * Gs, Es[ws(Es, Gs)]);
      const Ns = ss.useRampGradients ? ss.getColorRemapGradients() : null,
        Ls = Ks(ss, Ns, "colour remap", fs);
      xs[Bs.remapCount] = Ls;
      for (let Gs = 0; Gs < Ls; Gs++) Os(ds, Bs.remap + 4 * Gs, Ns[ws(Ns, Gs)])
    }

    function Xs() {
      return {
        key: [],
        texels: new Uint8Array(4 * Gs.i)
      }
    }
    const rs = [];

    function Es(ss, ds) {
      return qs(ss, rs), !is(rs, ds.key) && (ds.key.length = 0, ds.key.push(...rs), ds.key.length > 0 && function(ss, ds) {
        for (let xs = 0; xs < Gs.i; xs++) Bs.i.GetCurrentGradient(xs / Gs.i, ss, ((ss, ds, xs) => {
          fs.Color3.LerpToRef(ss.color, ds.color, xs, Ns)
        })), ds[4 * xs] = 255 * Ns.r, ds[4 * xs + 1] = 255 * Ns.g, ds[4 * xs + 2] = 255 * Ns.b, ds[4 * xs + 3] = 255
      }(ss.getRampGradients(), ds.texels), !0)
    }

    function qs(ss, ds) {
      ds.length = 0;
      const xs = ss.useRampGradients ? ss.getRampGradients() : null;
      if (null !== xs && void 0 !== xs && xs.length) {
        ds.push(xs.length);
        for (const ss of xs) ds.push(ss.gradient, ss.color.r, ss.color.g, ss.color.b)
      }
    }
    const Ns = new fs.Color3;

    function Ks(ss, ds, xs, fs) {
      return ds ? ds.length > Gs.b ? (fs(`particleStops:${xs}`, `GPU particles use the first 2 and last ${Gs.b-2} of more than ${Gs.b} ${xs} gradient stops (${ss.name})`), Gs.b) : ds.length : 0
    }

    function ws(ss, ds) {
      return ds < 2 || ss.length <= Gs.b ? ds : ss.length - Gs.b + ds
    }
    const Ls = new Float32Array(Gs.l),
      Vs = new Uint32Array(Ls.buffer);

    function Fs(ss, ds, xs) {
      return Ys(ss, Ls, Vs, xs), ds && is(Vs, ds) ? null : Vs.slice()
    }

    function is(ss, ds) {
      if (ss.length !== ds.length) return !1;
      for (let xs = 0; xs < ss.length; xs++)
        if (ss[xs] !== ds[xs]) return !1;
      return !0
    }

    function Os(ss, ds, xs) {
      var fs;
      ss[ds] = xs.gradient, ss[ds + 1] = xs.factor1, ss[ds + 2] = null !== (fs = xs.factor2) && void 0 !== fs ? fs : xs.factor1
    }
  },
  44891: (ss, ds, xs) => {
    function fs(ss, ds, xs) {
      const fs = ds * ds * 4,
        Bs = ss[0].layers,
        Gs = Bs * (ss.length - 1) + ss[ss.length - 1].layers,
        Ys = new Uint8Array(Gs * fs);
      ss.forEach(((ds, xs) => {
        const Gs = xs + 1 < ss.length ? Math.min(ds.layers, Bs) : ds.layers;
        Ys.set(new Uint8Array(ds.pixels.buffer, ds.pixels.byteOffset, Gs * fs), xs * Bs * fs)
      }));
      const Xs = Math.max(1, Math.min(Gs, xs || Gs));
      if (Xs === Gs) return [{
        pixels: Ys,
        layers: Gs
      }];
      const rs = [];
      for (let Es = 0; Es < Gs; Es += Xs) {
        const ss = Math.min(Gs, Es + Xs);
        rs.push({
          pixels: Ys.slice(Es * fs, ss * fs),
          layers: ss - Es
        })
      }
      return rs
    }
    xs.d(ds, {
      e: () => fs,
      i: () => Gs
    });
    const Bs = new WeakMap;

    function Gs(ss, ds, xs) {
      var fs, Gs;
      const Ys = null !== (fs = Bs.get(ss)) && void 0 !== fs ? fs : new Map;
      Bs.set(ss, Ys);
      const Xs = null !== (Gs = Ys.get(ds[0])) && void 0 !== Gs ? Gs : [];
      Ys.set(ds[0], Xs);
      const rs = Xs.find((ss => ss.urls.length === ds.length && ss.urls.every(((ss, xs) => ss === ds[xs]))));
      if (rs) return rs.built;
      const Es = {
        urls: [...ds],
        built: xs()
      };
      return Xs.push(Es), Es.built.catch((() => {
        Xs.splice(Xs.indexOf(Es), 1)
      })), Es.built
    }
  },
  56504: (ss, ds, xs) => {
    function fs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const ds = new Set;
      return (xs, fs) => {
        ds.has(xs) || (ds.add(xs), console.warn(ss + fs))
      }
    }
    xs.d(ds, {
      c: () => fs
    })
  },
  56561: (ss, ds, xs) => {
    xs.d(ds, {
      createLiteRendererAsync: () => tr,
      liteBabylonBackend: () => ls,
      setPipelineFailureHook: () => Xj
    });
    var fs = xs(40387),
      Bs = xs(40730),
      Gs = xs(41142),
      Ys = xs(40445),
      Xs = xs(41159);
    class rs extends Xs.d {
      constructor() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        super(...ds), this.color = new fs.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: ds[0].x_().getUniqueId(),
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
    const Es = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      qs = ss => 1 << Es.indexOf(ss),
      Ns = qs("VERTEXCOLOR"),
      Ks = qs("INSTANCES"),
      ws = qs("THIN_INSTANCES"),
      Ls = qs("INSTANCESCOLOR"),
      Vs = qs("FOG"),
      Fs = qs("LITE_FRONT_LAYER");

    function is(ss, ds, xs, fs) {
      let Bs = 0;
      return ss.isVerticesDataPresent("color") && (Bs |= Ns), "none" !== ds && (Bs |= Ks), "thin" === ds && (Bs |= ws, ss.isVerticesDataPresent("instanceColor") && (Bs |= Ls)), fs.fogEnabled && ss.applyFog && 0 !== fs.fogMode && (Bs |= Vs), xs >= 1 && (Bs |= Fs), Bs
    }

    function Os(ss, ds) {
      ss.updateColor4("color", ds.color, ds.alpha)
    }
    var ps = xs(41083),
      us = xs(40527);
    var gs = xs(40455),
      es = xs(40406),
      Rs = xs(41070),
      Ss = xs(41079),
      bs = xs(40434),
      Ws = xs(40437),
      cs = xs(40451);
    const Hs = es.c.GLSL;
    class vs {
      constructor(ss, ds) {
        this.name = ss, this.Dw = ds, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.f_ = {
          addOnce: ss => {
            this.disposers.push(ss)
          }
        }, this.uniqueId = ds.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      x_() {
        return this.Dw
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
        return (0, bs.Y)(this.model, ss.visibility, ss.hasVertexAlpha)
      }
      needAlphaTestingForMesh(ss) {
        return (0, bs.$)(this.model, ss.visibility, ss.hasVertexAlpha)
      }
      dispose() {
        (0, us.h)(this);
        for (const ss of this.disposers.splice(0)) ss()
      }
      get model() {
        return (0, bs.jb)(this)
      }
    }
    const Us = new WeakSet;

    function Ts(ss) {
      return Us.has(ss)
    }

    function ys(ss) {
      Us.add(ss)
    }
    const Zs = {
      create: (ss, ds) => ((0, gs.j)(ss, new vs(ss.name, ds)), Ws.d.defines()),
      write: () => {},
      addFeature: (ss, ds) => {
        const xs = ss.mirror;
        ds.feature === Ss.f && ds.state.dirLightCount > 0 && (ss.disableLighting = !0, (0, bs.hb)(ss)), "BLOXD_LIGHTING" in ds.defines && (0, us.f)(xs), ds.feature === Rs.k && ((0, ps.p)(ds.state, Hs), function(ss, ds) {
          const xs = ss.x_().IK();
          setTimeout((() => {
            xs.atlasArrays(ds.sources).then((xs => {
              (0, ps.e)(ss, ds, xs.map((ss => ({
                atlas: ss,
                layers: ss.layers
              }))), xs[0].layerWidth, Hs)
            })).catch((ss => {
              console.error("Failed to build the atlas's texture arrays", ss)
            }))
          }))
        }(xs, ds.state))
      },
      texture: (ss, ds, xs) => {
        let {
          data: fs,
          sets: Bs
        } = xs;
        var Gs;
        (ys(ss), fs) && (ss.uvSet = null !== (Gs = null === Bs || void 0 === Bs ? void 0 : Bs.coordinatesIndex) && void 0 !== Gs ? Gs : 0, (0, gs.P)(ss.matrix, null !== Bs && void 0 !== Bs ? Bs : {}))
      },
      cube: ys,
      canvas: (ss, ds, xs) => {
        let {
          width: fs,
          height: Bs,
          mipmaps: Gs,
          samplingMode: Ys = cs.i.trilinear,
          hasAlpha: Xs = !1,
          wrap: rs = cs.e.clamp
        } = xs;
        const Es = function(ss) {
            return ss.getContext("2d", {
              willReadFrequently: !0
            }), ss
          }(ss.IK().createCanvas(fs, Bs)),
          qs = new cs.j("2d", {
            kind: "canvas",
            width: fs,
            height: Bs,
            canvas: Es
          }, {
            samplingMode: Ys,
            wrapU: rs,
            wrapV: rs,
            noMipmap: !Gs,
            invertY: !0
          });
        return qs.hasAlpha = Xs, ys(qs), qs
      }
    };
    var Cs = xs(40542),
      As = xs(40298);
    class zs {
      constructor(ss, ds, xs) {
        this.engine = ss, this.clearColor = ds, this.ambientColor = xs, this.onBeforeRenderObservable = new As.c, this.onBeforeCameraRenderObservable = new As.c, this.onAfterRenderObservable = new As.c, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.pU = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      IK() {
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
        const ds = this.pending.indexOf(ss); - 1 !== ds && this.pending.splice(ds, 1)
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

    function as() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const ls = {
      UBs: as,
      GEs: (ss, ds) => {
        const xs = new zs(ss.engine, fs.b.FromArray(ds.clearColor), fs.Color3.FromArray(ds.ambientColor));
        (0, Ys.c)(Zs, xs), ss.Dw = xs,
          function(ss, ds) {
            const xs = Object.assign((0, Cs.i)(ss, "camera"), {
              layerMask: 268435455
            });
            ss.model.nodes.setWorldSource(xs.row, ss.model.view.worldMatrix), ss.camera = ds.activeCamera = xs
          }(ss, xs), (0, Bs.j)(ss, ((ss, ds, xs) => (0, Gs.j)(ss, ds, xs, Xs.d)))
      },
      xEs: () => {},
      setBabylonFog: () => {},
      XEs: as,
      NEs: () => {},
      linesFromArrays: (ss, ds, xs) => (0, Gs.j)(ss, ds, xs, rs),
      sL: () => {},
      qEs: as
    };
    var os = xs(56613),
      ms = xs(56629),
      Is = xs(56645);
    class Qs {
      constructor(ss) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const ds = new Promise((ss => {
          this.refused = ss
        }));
        this.deviceLost = Promise.race([ss, ds]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(ss) {
        (function(ss) {
          const {
            name: ds,
            message: xs
          } = null !== ss && void 0 !== ss ? ss : {};
          return "InvalidStateError" === ds && "string" === typeof xs && xs.startsWith("GPUDevice.")
        })(ss) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: ss.message,
          framesRefused: !0
        }))
      }
    }
    var ks = xs(44891),
      Ps = xs(42047);

    function ns(ss) {
      return Math.max(4, 4 * Math.ceil(ss / 4))
    }

    function Ms(ss, ds, xs, fs) {
      const Bs = ss.createBuffer({
        label: fs,
        size: ns(ds.byteLength),
        usage: xs,
        mappedAtCreation: !0
      });
      return new Uint8Array(Bs.getMappedRange(), 0, ds.byteLength).set(new Uint8Array(ds.buffer, ds.byteOffset, ds.byteLength)), Bs.unmap(), Bs
    }

    function ts(ss, ds) {
      return Math.floor(Math.log2(Math.max(ss, ds))) + 1
    }

    function hs(ss, ds, xs, fs, Bs, Gs) {
      const Ys = ss.createTexture({
          label: Gs,
          size: {
            width: xs,
            height: fs,
            depthOrArrayLayers: Bs
          },
          format: "rgba8unorm",
          mipLevelCount: ts(xs, fs),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        Xs = (ds, xs, fs, Gs) => {
          ss.queue.writeTexture({
            texture: Ys,
            mipLevel: xs
          }, ds, {
            bytesPerRow: 4 * fs,
            rowsPerImage: Gs
          }, {
            width: fs,
            height: Gs,
            depthOrArrayLayers: Bs
          })
        };
      Xs(ds, 0, xs, fs);
      let rs = 1;
      for (const Es of function*(ss, ds, xs, fs) {
          let Bs = ss,
            Gs = ds,
            Ys = xs;
          for (; Gs > 1 || Ys > 1;) {
            const ss = Math.max(1, Gs >> 1),
              ds = Math.max(1, Ys >> 1),
              xs = new Uint8Array(ss * ds * fs * 4),
              Xs = 4 * Gs;
            let rs = 0;
            for (let Es = 0; Es < fs; Es++) {
              const fs = Es * Xs * Ys;
              for (let Es = 0; Es < ds; Es++) {
                const ds = fs + Math.min(2 * Es, Ys - 1) * Xs,
                  qs = fs + Math.min(2 * Es + 1, Ys - 1) * Xs;
                for (let fs = 0; fs < ss; fs++) {
                  const ss = 4 * Math.min(2 * fs, Gs - 1),
                    Ys = 4 * Math.min(2 * fs + 1, Gs - 1);
                  for (let fs = 0; fs < 4; fs++) xs[rs++] = Bs[ds + ss + fs] + Bs[ds + Ys + fs] + Bs[qs + ss + fs] + Bs[qs + Ys + fs] + 2 >> 2
                }
              }
            }
            yield {
              data: xs,
              width: ss,
              height: ds
            }, Bs = xs, Gs = ss, Ys = ds
          }
        }(ds, xs, fs, Bs)) Xs(Es.data, rs++, Es.width, Es.height);
      return Ys
    }
    const Ds = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function sj(ss) {
      if (ss.startsWith("data:")) {
        const ds = ss.search(/[;,]/);
        return `data:${ds>5?ss.slice(5,ds):""} URL of ${ss.length} characters`
      }
      return ss.length > 80 ? `${ss.slice(0,80)}...` : ss
    }
    async function jj(ss) {
      const ds = await fetch(ss);
      if (!ds.ok) throw new Error(`${sj(ss)}: ${ds.status} ${ds.statusText}`);
      return createImageBitmap(await ds.blob(), Ds)
    }
    async function dj(ss) {
      const ds = await jj(ss),
        xs = new OffscreenCanvas(ds.width, ds.height),
        fs = xs.getContext("2d", {
          willReadFrequently: !0
        });
      if (!fs) throw new Error("No 2D context to decode an image");
      fs.drawImage(ds, 0, 0);
      const {
        data: Bs
      } = fs.getImageData(0, 0, ds.width, ds.height);
      return ds.close(), {
        pixels: new Uint8Array(Bs.buffer, Bs.byteOffset, Bs.byteLength),
        width: xs.width,
        height: xs.height
      }
    }

    function xj(ss, ds) {
      return (0, ks.i)(ss, ds.urls, (async () => {
        const xs = await Promise.all(ds.urls.map((async (ss, xs) => {
            var fs, Bs, Gs, Ys, Xs;
            return null !== (Ys = null !== (Bs = null === (Gs = ds.pixels) || void 0 === Gs ? void 0 : Gs[xs]) && void 0 !== Bs ? Bs : null, Xs = ds.layerWidth, fs = null !== Ys && void 0 !== Ys && Ys.byteLength && Xs && Ys.byteLength % (Xs * Xs * 4) === 0 ? {
              pixels: Ys,
              layerWidth: Xs,
              layers: Ys.byteLength / (Xs * Xs * 4)
            } : null) && void 0 !== fs ? fs : await async function(ss) {
              const {
                pixels: ds,
                width: xs
              } = await dj(ss);
              return {
                pixels: ds,
                layerWidth: xs,
                layers: ds.byteLength / (xs * xs * 4)
              }
            }(ss)
          }))),
          fs = xs[0].layerWidth;
        return (0, ks.e)(xs, fs, ss.limits.maxTextureArrayLayers).map(((xs, Bs) => {
          let {
            pixels: Gs,
            layers: Ys
          } = xs;
          return {
            texture: hs(ss, Gs, fs, fs, Ys, `atlas-${Bs}-${sj(ds.urls[0])}`),
            layerWidth: fs,
            layers: Ys
          }
        }))
      }))
    }
    const fj = new Map([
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
      Jj = new Map([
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

    function Bj(ss) {
      for (const ds of (0, Ps.h)(ss))
        if (!Jj.has((0, Ps.g)(ds))) return !1;
      return !0
    }

    function Gj(ss) {
      const ds = Jj.get(ss);
      if (!ds) return null;
      const [xs, fs, Bs] = ds;
      return {
        srcFactor: fj.get(xs),
        dstFactor: fj.get(fs),
        operation: Bs
      }
    }
    let Yj = null;

    function Xj(ss) {
      Yj = ss
    }
    const rj = new WeakSet;

    function Ej(ss) {
      return rj.has(ss)
    }

    function qj(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var Gs;
      Ej(ss) || (null === (Gs = Yj) || void 0 === Gs || Gs(ds, xs, fs, Bs))
    }
    class Nj {
      constructor(ss) {
        this.resources = ss, this.matrixKey = {
          capacity: 0
        }, this.attributesKey = {
          capacity: 0
        }, this.inputs = Object.create(null);
        for (let ds = 0; ds < 4; ds++) this.inputs[`world${ds}`] = new Lj(this.matrixKey, 16 * ds, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(ss, ds) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, ss, !0), ds && this.resources.vertexBufferCreated(this.attributesKey, ds, !0)
      }
    }
    class Kj extends Nj {
      constructor(ss, ds, xs) {
        super(ss), this.mesh = ds, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const fs = this.inputs;
        let Bs = 0;
        for (const {
            size: Ys
          }
          of xs) Bs += Ys;
        for (const {
            name: Ys,
            offset: Xs,
            size: rs,
            type: Es
          }
          of xs) fs[Ys] = new Lj(this.attributesKey, 4 * Xs, 4 * Bs, rs, !0, Es);
        this.rowStride = Bs, ss.Kxs.set(ds, this);
        const Gs = ds.isVerticesDataPresent;
        ds.isVerticesDataPresent = (ss, xs) => ss in fs || Gs.call(ds, ss, xs)
      }
      attach(ss, ds) {
        this.matrices = ss, this.attributes = ds, this.bind(ss, ds), this.mirror(ss, ss.length, ss.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      kxs(ss) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, ss ? 64 * ss : void 0)
      }
      Pxs() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(ss, ds) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * ss, 16 * ds)
      }
      attributeRows(ss, ds) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, ss * this.rowStride, ds * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(ss, ds, xs) {
        const fs = this.mesh._thinInstanceDataStorage;
        fs.matrixData = ss, fs.matrixBufferSize = ds, fs.worldMatrices = null, fs.instancesCount = xs
      }
    }
    class wj extends Nj {
      constructor(ss, ds, xs) {
        var fs, Bs, Gs, Ys;
        super(ss), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (fs = null === xs || void 0 === xs ? void 0 : xs.interleavedKinds) && void 0 !== fs ? fs : null, this.offsets = null !== (Bs = null === xs || void 0 === xs ? void 0 : xs.interleavedOffsets) && void 0 !== Bs ? Bs : [], this.rowStride = null !== (Gs = null === xs || void 0 === xs ? void 0 : xs.interleavedRowStride) && void 0 !== Gs ? Gs : 0, null === (Ys = this.layout) || void 0 === Ys || Ys.forEach(((ss, ds) => {
          this.inputs[ss] = new Lj(this.attributesKey, 4 * this.offsets[ds], 4 * this.rowStride, xs.strides[ss])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), ss.batchUploads.set(ds, this), ds.f_.addOnce((() => {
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
        const ds = this.packedBatch;
        return ds.renderSelf ? 0 === ss ? this.packedSource : ds.instances[ss - 1] : ds.instances[ss]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(ss, ds, xs, fs) {
        const Bs = (ds.renderSelf ? 1 : 0) + ds.rows.length;
        if (this.frame = fs, this.count = Bs, this.packedSource = ss, this.packedBatch = ds, 0 === Bs) return;
        if (ss.getWorldMatrix(), 16 * Bs > this.matrices.length) {
          let ss = this.matrices.length / 16;
          for (; ss < Bs;) ss *= 2;
          this.matrices = new Float32Array(16 * ss), this.attributes &&= new Float32Array(ss * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let Gs = 0;
        ds.renderSelf && this.packRow(Gs++, ss, ds.row, xs);
        for (let Ys = 0; Ys < ds.rows.length; Ys++) this.packRow(Gs++, ds.instances[Ys], ds.rows[Ys], xs);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * Bs), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, Bs * this.rowStride)
      }
      packRow(ss, ds, xs, fs) {
        const Bs = this.matrices;
        if (xs < 0) Bs.set(ds.getWorldMatrix().m, 16 * ss);
        else
          for (let Es = 0; Es < 16; Es++) Bs[16 * ss + Es] = fs[16 * xs + Es];
        const Gs = this.attributes;
        if (!Gs) return;
        const Ys = ds.y_,
          Xs = this.layout;
        for (let Es = 0; Es < Xs.length; Es++) {
          var rs;
          const ds = null !== (rs = Ys[Xs[Es]]) && void 0 !== rs ? rs : 0,
            xs = ss * this.rowStride + this.offsets[Es];
          ds.toArray ? ds.toArray(Gs, xs) : ds.copyToArray ? ds.copyToArray(Gs, xs) : Gs[xs] = ds
        }
      }
    }
    class Lj {
      constructor(ss, ds, xs, fs) {
        let Bs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = ss, this.byteOffset = ds, this.byteStride = xs, this.size = fs, this.instanced = Bs, this.type = Gs, this.normalized = Ys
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
    const Vj = "CANVAS_ALPHA_ONE",
      Fj = `override ${Vj}: bool = false;`,
      ij = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function Oj(ss, ds, xs) {
      var fs;
      let Bs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ij;
      const Ys = null !== (fs = ds._colorFormat) && void 0 !== fs ? fs : "bgra8unorm",
        Xs = Bs ? 15 : 0;
      return xs ? {
        ...ss,
        targets: [{
          format: Ys,
          blend: {
            color: xs,
            alpha: Gs
          },
          writeMask: Xs
        }]
      } : {
        ...ss,
        constants: {
          ...ss.constants,
          [Vj]: 1
        },
        targets: [{
          format: Ys,
          writeMask: Xs
        }]
      }
    }

    function pj(ss, ds) {
      ss._renderables.push(ds)
    }

    function uj(ss) {
      return ss._device
    }

    function gj(ss) {
      var ds, xs;
      return null !== (ds = null === (xs = ss._frameGraph) || void 0 === xs ? void 0 : xs._tasks) && void 0 !== ds ? ds : []
    }

    function ej(ss) {
      return ss._currentEncoder
    }

    function Rj(ss) {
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
    const Sj = "greater-equal",
      bj = 2e5,
      Wj = 1e5,
      cj = new WeakMap;

    function Hj(ss, ds) {
      let xs = cj.get(ss);
      if (!xs) {
        xs = {
          module: ss.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, cj.set(ss, xs)
      }
      const fs = `${ds._colorFormat}|${ds._depthStencilFormat}|${ds._sampleCount}`;
      let Bs = xs.pipelines.get(fs);
      if (!Bs) {
        var Gs;
        const {
          module: Ys
        } = xs;
        Bs = ss.createRenderPipeline({
          label: `placeholder ${fs}`,
          layout: ss.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: Ys,
            entryPoint: "v"
          },
          fragment: {
            module: Ys,
            entryPoint: "f",
            targets: [{
              format: null !== (Gs = ds._colorFormat) && void 0 !== Gs ? Gs : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: ds._depthStencilFormat ? {
            format: ds._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: ds._sampleCount
          }
        }), xs.pipelines.set(fs, Bs)
      }
      return Bs
    }

    function vj(ss, ds, xs) {
      const fs = ds.eye,
        Bs = ds.viewMatrix;
      ss[0] = fs[0] + Bs[2] * xs, ss[1] = fs[1] + Bs[6] * xs, ss[2] = fs[2] + Bs[10] * xs
    }
    var Uj = xs(41196),
      Tj = xs(56504),
      yj = xs(40418),
      Zj = xs(39265),
      Cj = xs(42076);
    const Aj = Math.PI,
      zj = Aj / 1.95,
      aj = [5e-4 / 94, 125e-7, 5e-4 / 18],
      lj = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((ss => {
        let [ds, xs] = ss;
        return .434 * Aj * Math.pow(2 * Aj / ds, 2) * xs
      }));

    function oj(ss, ds, xs) {
      const {
        up: fs,
        mieDirectionalG: Bs
      } = ss, Gs = 1 - Qj(1 - Math.exp(ds[1] / 45e4), 0, 1), Ys = ss.rayleigh - (1 - Gs), Xs = Math.hypot(ds[0], ds[1], ds[2]), rs = Xs > 0 ? 1 / Xs : 0, Es = xs.sunDir;
      for (let ws = 0; ws < 3; ws++) Es[ws] = ds[ws] * rs;
      const qs = Es[0] * fs[0] + Es[1] * fs[1] + Es[2] * fs[2],
        Ns = 1e3 * Math.max(0, 1 - Math.exp(-(zj - Math.acos(Qj(qs, -1, 1))) / 1.5));
      xs.sunE = Ns;
      const Ks = .2 * ss.turbidity * 1e-17 * ss.mieCoefficient;
      for (let ws = 0; ws < 3; ws++) {
        const ss = aj[ws] * Ys,
          ds = lj[ws] * Ks,
          fs = Ns / (ss + ds);
        xs.inScatterR[ws] = ss * fs, xs.inScatterM[ws] = ds * fs, xs.extinctionBeta[ws] = 8400 * ss + 1250 * ds
      }
      return xs.sunsetMix = Qj(Math.pow(1 - qs, 5), 0, 1), xs.sunDiscE = 19e3 * Ns, xs.mieScale = (1 - Bs * Bs) / (4 * Aj), xs.mieBase = 1 + Bs * Bs, xs.mieSlope = 2 * Bs, xs
    }
    const mj = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const Ij = 1 / function(ss) {
      const {
        A: ds,
        B: xs,
        C: fs,
        D: Bs,
        E: Gs,
        F: Ys
      } = mj;
      return (ss * (ds * ss + fs * xs) + Bs * Gs) / (ss * (ds * ss + xs) + Bs * Ys) - Gs / Ys
    }(1e3);

    function Qj(ss, ds, xs) {
      return Math.min(Math.max(ss, ds), xs)
    }
    const kj = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      Pj = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${kj};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      nj = Pj.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function Mj(ss, ds) {
      return ds ? `${ds}${ss[0].toUpperCase()}${ss.slice(1)}` : ss
    }

    function tj(ss) {
      return Pj.replace(new RegExp(`\\b(${nj.join("|")})\\b`, "g"), (ds => Mj(ds, ss)))
    }

    function hj(ss, ds, xs) {
      return {
        position: ds,
        exposure: `${ss}.exposure`,
        turbidity: `${ss}.turbidity`,
        rayleigh: `${ss}.rayleigh`,
        zenithOffset: `${ss}.zenithOffset`,
        tint: xs
      }
    }
    const Dj = [128, 64],
      sd = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function jd(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !fs;
      const Gs = ss => Mj(ss, fs),
        {
          position: Ys,
          exposure: Xs,
          turbidity: rs,
          rayleigh: Es,
          zenithOffset: qs,
          tint: Ns
        } = ds,
        Ks = `let radiance = ${Gs("earthSkyRadiance")}(${Gs("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${qs}), ${ss}.sun, ${ss}.up, ${rs}, ${Es}, ${ss}.mieStrength, ${ss}.mieFocus));`;
      if (!Bs) return `\tlet toSky = ${Ys} - ${ss}.viewFrom;\n\t${Ks}\n\t${xs} = ${Gs("earthSkyColour")}(radiance, ${Xs}) * ${Ns};\n`;
      const [ws, Ls] = Dj, {
        texture: Vs,
        sampler: Fs
      } = !0 === Bs ? sd : Bs;
      return `\tlet toSky = ${Ys} - ${ss}.viewFrom;\n\tlet cosTheta = dot(toSky, ${ss}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${qs};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${ss}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${Vs}, ${Fs}, (uv * vec2f(${ws-1}.0, ${Ls-1}.0) + 0.5) / vec2f(${ws}.0, ${Ls}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${Gs("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${Ks}\n\t\tlutColour = ${Gs("earthSkyColour")}(radiance, ${Xs});\n\t}\n\t${xs} = lutColour * ${Ns};\n`
    }

    function dd(ss, ds) {
      return `fn ${ss}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${ds}.y;\n\tlet fogEnd = ${ds}.z;\n\tlet fogDensity = ${ds}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${ds}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${ds}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${ds}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var xd = xs(8411);
    const fd = new Map([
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

    function Jd(ss, ds) {
      const xs = new Map;
      let fs = 0;
      const Bs = [],
        Gs = [],
        Ys = [];
      for (const Es of ds) {
        var Xs, rs;
        const ds = null !== (Xs = Es.type.trim().split(/\s+/).pop()) && void 0 !== Xs ? Xs : Es.type,
          qs = fd.get(ds);
        if (!qs) throw new Error(`Lite: no uniform layout for ${Es.name}: ${Es.type}`);
        const Ns = null !== (rs = Es.arraySize) && void 0 !== rs ? rs : 0,
          Ks = Ns ? 4 : qs.align;
        fs = Math.ceil(fs / Ks) * Ks;
        const ws = Ns ? 4 * Math.ceil(qs.floats / 4) : qs.floats;
        if (xs.set(Es.name, {
            offset: fs,
            floats: qs.floats,
            arraySize: Ns,
            stride: ws
          }), Ns && qs.floats <= 2) {
          const ds = `${ss}_${Ys.length}_strided`;
          Gs.push(`struct ${ds} {\n\t@size(16) el: ${qs.wgsl},\n}`), Ys.push(Es.name), Bs.push(`\t@align(16) ${Es.name}: array<${ds}, ${Ns}>,`)
        } else Ns ? Bs.push(`\t@align(16) ${Es.name}: array<${qs.wgsl}, ${Ns}>,`) : Bs.push(`\t${Es.name}: ${qs.wgsl},`);
        fs += Ns ? ws * Ns : qs.floats
      }
      return {
        slots: xs,
        floats: Math.max(4, 4 * Math.ceil(fs / 4)),
        wgsl: `${Gs.join("\n")}\nstruct ${ss} {\n${Bs.join("\n")}\n}\n`,
        stridedArrays: Ys
      }
    }
    const Bd = [{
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
      Gd = "BloxdSpSkyUniforms",
      Yd = [{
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
      }, ...Bd],
      Xd = Jd(Gd, [...Yd, {
        name: "sunDir",
        type: "vec3"
      }]),
      rd = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      Ed = 0,
      qd = 1,
      Nd = 2,
      Kd = "bloxdSpSky",
      wd = "bloxdSpScatter",
      Ld = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function Vd(ss, ds) {
      const xs = `${Zj.i}.lit != 0u`,
        fs = {
          ...ds,
          luminance: `${ss}.exposure`,
          turbidity: `${ss}.turbidity`,
          rayleigh: `${ss}.rayleigh`,
          yCameraOffset: `${ss}.zenithOffset.y`,
          fogColour: `${ss}.fogColour`,
          sunOpacity: `${ss}.sunOpacity`,
          moonOpacity: `${ss}.moonOpacity`,
          starOpacity: `${ss}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${ss}.skyLightColour, ${xs})`,
          ambientLightColour: `select(vec3f(1.0), ${ss}.ambientLightColour, ${xs})`
        };
      return `BloxdSkyIn(${Ld.map((ss=>fs[ss])).join(", ")})`
    }

    function Fd(ss, ds, xs) {
      const fs = function(ss, ds) {
          return {
            position: `${ss}.position`,
            exposure: `${ss}.luminance`,
            turbidity: `${ss}.turbidity`,
            rayleigh: `${ss}.rayleigh`,
            zenithOffset: `vec3f(${ds}.zenithOffset.x, ${ss}.yCameraOffset, ${ds}.zenithOffset.z)`,
            tint: `${ss}.tint`
          }
        }("bloxdSpIn", ss),
        Bs = hj(ss, fs.position, fs.tint),
        Gs = Object.keys(fs).filter((ss => fs[ss] !== Bs[ss])).map((ss => `all(vec3f(${fs[ss]}) == vec3f(${Bs[ss]}))`)),
        Ys = jd(ss, Bs, "let bloxdSpPlain", !0 === xs ? "" : ds, xs);
      return `fn ${xd.i}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${Gs.join(" && ")}) {\n${Ys.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${jd(ss,fs,"let bloxdSpColour",ds)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const Od = "bloxdSpSkyPixel";

    function pd(ss, ds) {
      return ss ? `\n\t${Od} = ${ds};\n` : ""
    }
    const ud = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${Kd}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${Kd}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${Kd}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${Kd}.cubeLevel;\n`;

    function gd(ss, ds) {
      if (!ss) return "";
      const xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!ds) return `fn ${xd.i}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${xd.h}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${xs}`;
      const fs = Zj.d,
        Bs = Zj.w,
        Gs = Kd;
      return `${Xd.wgsl}@group(${fs}) @binding(${Bs.lookup}) var ${rd.texture}: texture_2d<f32>;\n@group(${fs}) @binding(${Bs.lookupSampler}) var ${rd.sampler}: sampler;\n@group(${fs}) @binding(${Bs.uniform}) var<uniform> ${Gs}: ${Gd};\n@group(${fs}) @binding(${Bs.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${fs}) @binding(${Bs.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${Od}: vec2f;\n${tj(wd)}${dd("bloxdSpSkyFog",`${Gs}.fogInfos`)}\n${Fd(Kd,wd,rd)}${xs}fn ${xd.h}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${Gs}.kind == ${qd}.0) {\n${function(ss){return`\t\tlet bloxdSpFrom = ${Kd}.viewFrom - ${Kd}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${Kd}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${Kd}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${Vd(Kd,{position:`${Kd}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:Od,tint:`${Kd}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${ss}(bloxdSpIn).colour;\n`}(ss)}\t}\n\tif (${Gs}.kind == ${Nd}.0) {\n${ud}\t}\n\treturn ${Gs}.clear;\n}\n`
    }
    const ed = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function Rd(ss, ds) {
      const xs = new Map(ds),
        fs = [],
        Bs = [],
        Gs = () => 0 === Bs.length || Bs[Bs.length - 1].active;
      let Ys = null;
      const Xs = () => {
        const ss = [...xs].filter((ss => {
            let [, ds] = ss;
            return !0 !== ds
          })),
          ds = ss.map((ss => {
            let [ds] = ss;
            return ds
          })).join("|");
        Ys = ss.length ? new RegExp(`\\b(${ds})\\b`, "g") : null
      };
      Xs();
      for (const rs of ss.split("\n")) {
        const ss = ed.exec(rs);
        if (!ss) {
          Gs() && fs.push(Ys ? Sd(rs, Ys, xs) : rs);
          continue
        }
        const ds = ss[1],
          Es = ss[2].trim();
        if ("ifdef" === ds || "ifndef" === ds || "if" === ds) {
          const ss = Gs(),
            fs = "if" === ds ? bd(Es, xs) : xs.has(Es) === ("ifdef" === ds);
          Bs.push({
            active: ss && fs,
            parentActive: ss,
            taken: fs
          })
        } else if ("elif" === ds || "else" === ds) {
          const ss = Bs[Bs.length - 1];
          if (!ss) throw new Error(`#${ds} without #if`);
          const fs = !ss.taken && ("else" === ds || bd(Es, xs));
          ss.active = ss.parentActive && fs, ss.taken = ss.taken || fs
        } else if ("endif" === ds) {
          if (!Bs.pop()) throw new Error("#endif without #if")
        } else if (Gs()) {
          const [ss, ...fs] = Es.split(/\s+/);
          "undef" === ds ? xs.delete(ss) : xs.set(ss, !fs.length || fs.join(" ")), Xs()
        }
      }
      if (Bs.length) throw new Error("Unterminated #if");
      return fs.join("\n")
    }

    function Sd(ss, ds, xs) {
      return ss.replace(ds, (ss => {
        const ds = xs.get(ss);
        return "string" === typeof ds ? ds : ss
      }))
    }

    function bd(ss, ds) {
      var xs;
      const fs = null !== (xs = ss.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== xs ? xs : [];
      let Bs = 0;
      const Gs = () => fs[Bs],
        Ys = () => fs[Bs++],
        Xs = ss => {
          const xs = /^\d/.test(ss) ? ss : ds.get(ss);
          return "string" === typeof xs ? parseInt(xs) : Number.NaN
        },
        rs = () => {
          const ss = Ys();
          if ("!" === ss) return !rs();
          if ("(" === ss) {
            const ss = qs();
            return Ys(), ss
          }
          if ("defined" === ss) {
            const ss = "(" === Gs();
            ss && Ys();
            const xs = Ys();
            return ss && Ys(), ds.has(xs)
          }
          const xs = Gs();
          if ("==" === xs || "!=" === xs || ">" === xs || "<" === xs || ">=" === xs || "<=" === xs) {
            Ys();
            const ds = Xs(ss),
              fs = Xs(Ys());
            if (Number.isNaN(ds) || Number.isNaN(fs)) return !1;
            switch (xs) {
              case "==":
                return ds === fs;
              case "!=":
                return ds !== fs;
              case ">":
                return ds > fs;
              case "<":
                return ds < fs;
              case ">=":
                return ds >= fs;
              default:
                return ds <= fs
            }
          }
          return ds.has(ss)
        },
        Es = () => {
          let ss = rs();
          for (;
            "&&" === Gs();) {
            Ys();
            const ds = rs();
            ss = ss && ds
          }
          return ss
        },
        qs = () => {
          let ss = Es();
          for (;
            "||" === Gs();) {
            Ys();
            const ds = Es();
            ss = ss || ds
          }
          return ss
        },
        Ns = qs();
      if (Bs !== fs.length) throw new Error(`Cannot evaluate #if ${ss}`);
      return Ns
    }
    var Wd = xs(40511),
      cd = xs(40614),
      Hd = xs(40623);
    const vd = 32,
      Ud = [10, 3, 10],
      Td = [21, 7, 21],
      yd = Td[0] * Td[1] * Td[2],
      Zd = 0,
      Cd = 1,
      Ad = 2,
      zd = 3,
      ld = 64,
      od = 512,
      md = 4 * yd,
      Id = 1536,
      Qd = md + yd * Id,
      kd = 1073741824,
      Pd = Qd + 1;

    function nd(ss, ds) {
      const xs = ss % ds;
      return xs < 0 ? xs + ds : xs
    }

    function Md(ss, ds, xs) {
      return fs = nd(ss, Td[0]), Bs = nd(ds, Td[1]), Gs = nd(xs, Td[2]), fs + Td[0] * (Bs + Td[1] * Gs);
      var fs, Bs, Gs
    }

    function td(ss, ds, xs) {
      return ss + 8 * (ds + 8 * xs)
    }

    function hd(ss, ds, xs) {
      return ss + 4 * (ds + 4 * xs)
    }
    const Dd = 65535,
      sx = 0,
      jx = 1,
      dx = 2,
      xx = 3;

    function fx(ss) {
      return Math.ceil(ss * ss / 32)
    }
    const Jx = 8192,
      Bx = 1 << 18,
      Gx = 65536,
      Yx = 294912,
      Xx = 128,
      rx = 4096,
      Ex = 16,
      qx = 16385,
      Nx = 81921,
      Kx = 147457,
      wx = 4194304;
    const Lx = [0, 0, 0],
      Vx = [0, 0, 0];

    function Fx(ss, ds, xs, fs) {
      ! function(ss, ds, xs) {
        const [fs, Bs, Gs] = [ss[0], ss[1], ss[2]];
        let Ys, Xs, rs;
        Math.abs(Bs) < .99 ? (Ys = Gs, Xs = 0, rs = -fs) : (Ys = -Bs, Xs = fs, rs = 0);
        const Es = Math.hypot(Ys, Xs, rs);
        ds[0] = Ys / Es, ds[1] = Xs / Es, ds[2] = rs / Es, xs[0] = Bs * ds[2] - Gs * ds[1], xs[1] = Gs * ds[0] - fs * ds[2], xs[2] = fs * ds[1] - Bs * ds[0]
      }(fs, Lx, Vx);
      const Bs = 1 / 32;
      for (const [Gs, Ys] of [
          [0, Lx],
          [4, Vx]
        ]) {
        for (let xs = 0; xs < 3; xs++) ss[ds + Gs + xs] = Ys[xs] * Bs;
        ss[ds + Gs + 3] = -(Ys[0] * xs[0] + Ys[1] * xs[1] + Ys[2] * xs[2]) * Bs
      }
    }
    class ix {
      constructor() {
        this.words = new Uint32Array(Kx), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      WE(ss, ds) {
        this.parts = 0, this.refs = 0, this.view = ss, this.viewAt = ds;
        const xs = ss[ds + 1] * ss[ds + 6] - ss[ds + 2] * ss[ds + 5],
          fs = ss[ds + 2] * ss[ds + 4] - ss[ds] * ss[ds + 6],
          Bs = ss[ds] * ss[ds + 5] - ss[ds + 1] * ss[ds + 4],
          Gs = Math.hypot(xs, fs, Bs) || 1;
        this.light[0] = xs / Gs, this.light[1] = fs / Gs, this.light[2] = Bs / Gs
      }
      add(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= rx || ! function(ss, ds, xs) {
            const fs = ss[ds],
              Bs = ss[ds + 1],
              Gs = ss[ds + 2],
              Ys = ss[ds + 3],
              Xs = ss[ds + 4],
              rs = ss[ds + 5],
              Es = ss[ds + 6],
              qs = ss[ds + 7],
              Ns = ss[ds + 8],
              Ks = ss[ds + 9],
              ws = ss[ds + 10],
              Ls = ss[ds + 11],
              Vs = ss[ds + 12],
              Fs = ss[ds + 13],
              is = ss[ds + 14],
              Os = ss[ds + 15],
              ps = fs * rs - Bs * Xs,
              us = fs * Es - Gs * Xs,
              gs = fs * qs - Ys * Xs,
              es = Bs * Es - Gs * rs,
              Rs = Bs * qs - Ys * rs,
              Ss = Gs * qs - Ys * Es,
              bs = Ns * Fs - Ks * Vs,
              Ws = Ns * is - ws * Vs,
              cs = Ns * Os - Ls * Vs,
              Hs = Ks * is - ws * Fs,
              vs = Ks * Os - Ls * Fs,
              Us = ws * Os - Ls * is,
              Ts = ps * Us - us * vs + gs * Hs + es * cs - Rs * Ws + Ss * bs;
            if (!(Math.abs(Ts) > 1e-12)) return !1;
            const ys = 1 / Ts;
            return xs[0] = (rs * Us - Es * vs + qs * Hs) * ys, xs[1] = (Gs * vs - Bs * Us - Ys * Hs) * ys, xs[2] = (Fs * Ss - is * Rs + Os * es) * ys, xs[3] = (ws * Rs - Ks * Ss - Ls * es) * ys, xs[4] = (Es * cs - Xs * Us - qs * Ws) * ys, xs[5] = (fs * Us - Gs * cs + Ys * Ws) * ys, xs[6] = (is * gs - Vs * Ss - Os * us) * ys, xs[7] = (Ns * Ss - ws * gs + Ls * us) * ys, xs[8] = (Xs * vs - rs * cs + qs * bs) * ys, xs[9] = (Bs * cs - fs * vs - Ys * bs) * ys, xs[10] = (Vs * Rs - Fs * gs + Os * ps) * ys, xs[11] = (Ks * gs - Ns * Rs - Ls * ps) * ys, xs[12] = (rs * Ws - Xs * Hs - Es * bs) * ys, xs[13] = (fs * Hs - Bs * Ws + Gs * bs) * ys, xs[14] = (Fs * us - Vs * es - is * ps) * ys, xs[15] = (Ns * es - Ks * us + ws * ps) * ys, !0
          }(ds, xs, this.inverse)) return;
        const {
          view: fs,
          viewAt: Bs
        } = this, Gs = xs;
        let Ys = 1 / 0,
          Xs = 1 / 0,
          rs = -1 / 0,
          Es = -1 / 0,
          qs = -1 / 0;
        const [Ns, Ks, ws] = this.light;
        for (let gs = 0; gs < 8; gs++) {
          const xs = 1 & gs ? ss.hi[0] : ss.lo[0],
            Ls = 2 & gs ? ss.hi[1] : ss.lo[1],
            Vs = 4 & gs ? ss.hi[2] : ss.lo[2],
            Fs = xs * ds[Gs] + Ls * ds[Gs + 4] + Vs * ds[Gs + 8] + ds[Gs + 12],
            is = xs * ds[Gs + 1] + Ls * ds[Gs + 5] + Vs * ds[Gs + 9] + ds[Gs + 13],
            Os = xs * ds[Gs + 2] + Ls * ds[Gs + 6] + Vs * ds[Gs + 10] + ds[Gs + 14],
            ps = fs[Bs] * Fs + fs[Bs + 1] * is + fs[Bs + 2] * Os + fs[Bs + 3],
            us = fs[Bs + 4] * Fs + fs[Bs + 5] * is + fs[Bs + 6] * Os + fs[Bs + 7];
          Ys = Math.min(Ys, ps), Xs = Math.min(Xs, us), rs = Math.max(rs, ps), Es = Math.max(Es, us), qs = Math.max(qs, Ns * Fs + Ks * is + ws * Os)
        }
        if (rs < -1 || Es < -1 || Ys >= 1 || Xs >= 1) return;
        const Ls = this.parts++,
          Vs = this.rects;
        Vs[4 * Ls] = Ox(Ys), Vs[4 * Ls + 1] = Ox(Xs), Vs[4 * Ls + 2] = Ox(rs), Vs[4 * Ls + 3] = Ox(Es);
        const Fs = this.inverse,
          {
            cell: is,
            dims: Os,
            lo: ps
          } = ss,
          us = Nx + Ls * Ex;
        for (let gs = 0; gs < 3; gs++) this.floats[us + 4 * gs] = Fs[gs] / is, this.floats[us + 4 * gs + 1] = Fs[4 + gs] / is, this.floats[us + 4 * gs + 2] = Fs[8 + gs] / is, this.floats[us + 4 * gs + 3] = (Fs[12 + gs] - ps[gs]) / is;
        this.words[us + 12] = ss.at, this.floats[us + 13] = qs + .001 * (1 + Math.abs(qs)), this.words[us + 14] = Os[0] | Os[1] << 8 | Os[2] << 16
      }
      finish() {
        const ss = Xx,
          {
            counts: ds,
            rects: xs,
            words: fs
          } = this;
        ds.fill(0);
        let Bs = 0,
          Gs = 0;
        for (; Gs < this.parts; Gs++) {
          const fs = 4 * Gs,
            Ys = (xs[fs + 2] - xs[fs] + 1) * (xs[fs + 3] - xs[fs + 1] + 1);
          if (Bs + Ys > 65536) break;
          Bs += Ys;
          for (let Bs = xs[fs + 1]; Bs <= xs[fs + 3]; Bs++)
            for (let Gs = xs[fs]; Gs <= xs[fs + 2]; Gs++) ds[Bs * ss + Gs]++
        }
        let Ys = 0;
        for (let rs = 0; rs < 16384; rs++) fs[rs] = Ys, Ys += ds[rs], ds[rs] = fs[rs];
        fs[16384] = Ys;
        for (let rs = 0; rs < Gs; rs++) {
          const Bs = 4 * rs;
          for (let Gs = xs[Bs + 1]; Gs <= xs[Bs + 3]; Gs++)
            for (let Ys = xs[Bs]; Ys <= xs[Bs + 2]; Ys++) fs[qx + ds[Gs * ss + Ys]++] = rs
        }
        const Xs = this.floats;
        for (let rs = 0; rs < 16384; rs++) {
          const ss = qx + fs[rs],
            ds = ss + Math.min(fs[rs + 1] - fs[rs], 64);
          for (let xs = ss + 1; xs < ds; xs++) {
            const ds = fs[xs],
              Bs = Xs[81934 + ds * Ex];
            let Gs = xs - 1;
            for (; Gs >= ss && Xs[81934 + fs[Gs] * Ex] < Bs; Gs--) fs[Gs + 1] = fs[Gs];
            fs[Gs + 1] = ds
          }
        }
        this.refs = Bs
      }
    }

    function Ox(ss) {
      return Math.min(127, Math.max(0, Math.floor((.5 * ss + .5) * Xx)))
    }

    function px(ss, ds, xs, fs, Bs) {
      for (let Gs = 0; Gs < 4; Gs++)
        for (let Ys = 0; Ys < 4; Ys++) Bs[4 * Gs + Ys] = ss[ds + 4 * Gs] * xs[fs + Ys] + ss[ds + 4 * Gs + 1] * xs[fs + 4 + Ys] + ss[ds + 4 * Gs + 2] * xs[fs + 8 + Ys] + ss[ds + 4 * Gs + 3] * xs[fs + 12 + Ys]
    }

    function ux(ss, ds, xs, fs, Bs) {
      const Gs = ss[0] - ds,
        Ys = ss[1] - xs,
        Xs = ss[2] - fs,
        rs = ss[3] - ds,
        Es = ss[4] - xs,
        qs = ss[5] - fs,
        Ns = ss[6] - ds,
        Ks = ss[7] - xs,
        ws = ss[8] - fs;
      if (Math.min(Gs, rs, Ns) > Bs || Math.max(Gs, rs, Ns) < -Bs) return !1;
      if (Math.min(Ys, Es, Ks) > Bs || Math.max(Ys, Es, Ks) < -Bs) return !1;
      if (Math.min(Xs, qs, ws) > Bs || Math.max(Xs, qs, ws) < -Bs) return !1;
      const Ls = rs - Gs,
        Vs = Es - Ys,
        Fs = qs - Xs,
        is = Ns - rs,
        Os = Ks - Es,
        ps = ws - qs,
        us = Vs * ps - Fs * Os,
        gs = Fs * is - Ls * ps,
        es = Ls * Os - Vs * is;
      if (Math.abs(us * Gs + gs * Ys + es * Xs) > Bs * (Math.abs(us) + Math.abs(gs) + Math.abs(es))) return !1;
      const Rs = [Ls, Vs, Fs, is, Os, ps, Gs - Ns, Ys - Ks, Xs - ws];
      for (let Ss = 0; Ss < 3; Ss++) {
        const ss = Rs[3 * Ss],
          ds = Rs[3 * Ss + 1],
          xs = Rs[3 * Ss + 2];
        for (let fs = 0; fs < 3; fs++) {
          const Ls = 0 === fs ? 0 : 1 === fs ? xs : -ds,
            Vs = 0 === fs ? -xs : 1 === fs ? 0 : ss,
            Fs = 0 === fs ? ds : 1 === fs ? -ss : 0,
            is = Ls * Gs + Vs * Ys + Fs * Xs,
            Os = Ls * rs + Vs * Es + Fs * qs,
            ps = Ls * Ns + Vs * Ks + Fs * ws,
            us = Bs * (Math.abs(Ls) + Math.abs(Vs) + Math.abs(Fs));
          if (Math.min(is, Os, ps) > us || Math.max(is, Os, ps) < -us) return !1
        }
      }
      return !0
    }
    const gx = new Float32Array(1);
    new Uint32Array(gx.buffer);
    var ex = xs(42084);

    function Rx(ss) {
      const [ds, xs, fs] = ex.m;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${ss.group}) @binding(${ss.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${ds-1}, ${xs-1}, ${fs-1});\n}\n`
    }

    function Sx(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Bs, Gs, Ys] = Td, [Xs, rs, Es] = Ud, qs = Math.log2(vd), Ns = fs ? "var<private> bloxdSpCrossed: bool;\n" : "", Ks = fs ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${ss.group}) @binding(${ss.YN}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${ss.group}) @binding(${ss.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${xs?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${Ns}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${jx}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${dx}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${xs?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${xx}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${Bs}, ${Gs}, ${Ys});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${Bs} * (s.y + ${Gs} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${Xs}, ${rs}, ${Es}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${qs}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${zd}u) {\n\t\treturn named && state == ${Ad}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${md}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${Qd}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${ds?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${ds?`\t\tif (exits && step > 0 && step % ${cx} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${qs}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${Zd}u || kind == ${Cd}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${Ad}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${md}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${Ks}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const bx = {
      group: 0,
      uniform: 0,
      YN: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function Wx() {
      const ss = bx;
      return `${Rx(ss)}${Sx(ss,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${ex.c}>,\n}\n@group(${ss.group}) @binding(${ss.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${ss.group}) @binding(${ss.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${ex.i})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${ex.c}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${ex.e}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const cx = 2;
    const Hx = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function vx(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const fs = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${ds.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        Bs = "trace" === xs || "lit" === xs,
        Gs = "maskEdge" === xs ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        Ys = Bs ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${ds.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${ds.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===xs?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${Gs};\n`,
        Xs = ss.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${Bs?function(){const[ss,ds,xs]=ex.m;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${ss}.0, ${ds}.0, ${xs}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${Ys}}\n` : "",
        rs = ss.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${ds.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${ds.renderOffset});\n}\n${function(ss){const[ds,xs,fs]=ex.m;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${ds}.0, ${xs}.0, ${fs}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${ss.eyePosition} - vec3f(bloxdSpLo - ${ss.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${ss.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(ds)}` : "";
      return `${fs}${Xs}${rs}`
    }
    const Ux = "bloxdSpOwnTexture";

    function Tx(ss) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${ss.texture}) - 1u)))`
    }
    const yx = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((ss => {
        const ds = (ss, ds) => 0 === ss ? `-bloxdSpStep.${ds}` : 1 === ss ? "0.0" : `bloxdSpStep.${ds}`;
        return `vec2f(${ds(ss%3,"x")}, ${ds(Math.floor(ss/3),"y")})`
      })),
      Zx = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const Cx = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${Uj.f.map((ss=>{let[ds,xs]=ss;return`\tbloxdSpOut.${ds} = (bloxdSpWord & ${xs}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function Ax(ss) {
      return `bloxdSpFlags(${ss})`
    }
    const zx = `${Zj.i}.eyePosition`;

    function ax(ss, ds, xs, fs, Bs) {
      const Gs = ss.indexOf(ds);
      if (Gs < 0 || ss.indexOf(ds, Gs + 1) >= 0) throw new Error(`Lite's ${Bs} program changed at the shader pack ${fs} hook: ${Gs<0?"no":"more than one"} anchor (lite/${Bs}ShaderPack.ts)`);
      return ss.slice(0, Gs) + xs + ss.slice(Gs + ds.length)
    }

    function lx(ss) {
      return ss.sunShadow || ss.airShadow
    }

    function ox(ss, ds) {
      return ds && lx(ss)
    }
    const mx = {
      group: Zj.d,
      ...Zj.z
    };

    function Ix(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!lx(ss)) return "";
      if (ds) {
        const ds = mx,
          Bs = "trace" === xs || "lit" === xs;
        let Gs = "";
        ss.sunShadow && (Gs = Bs ? `${Sx(ds,!0,"lit"===xs)}${fs=ds,`@group(${fs.group}) @binding(${fs.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${fs.group}) @binding(${fs.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(ss, ds, xs) {
          const fs = `@group(${ss}) @binding(${ds}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return xs ? `${fs}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${Hx}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((ss=>`\t{\n\t\tlet o = vec2i(${ss});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : fs
        }(ds.group, Zj.D, "maskEdge" === xs));
        const Ys = {
          shadowDirection: `${Zj.i}.shadowDirection`,
          renderOffset: `${Zj.i}.renderOffset`,
          eyePosition: `${Zj.i}.eyePosition`
        };
        return `${Rx(ds)}${Gs}${function(ss){const[ds,xs,fs]=ex.m;return`@group(${ss.group}) @binding(${ss.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${ss.group}) @binding(${ss.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${ds}.0, ${xs}.0, ${fs}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(ds)}${vx(ss,Ys,xs)}`
      }
      var fs;
      return `${ss.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${ss.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function Qx(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!ds) return "";
      const Gs = (Ys = "fragmentInputs.vPositionW", Xs = ss.sunShadow ? {
        normal: xs,
        flags: fs
      } : null, `\n\tbloxdSpShadowPosition = ${Ys};\n${Xs?`\tbloxdSpShadowNormal = normalize(${Xs.normal});\n\tbloxdSpShadowEmissive = (${Xs.flags} & ${Uj.c.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${Xs.flags} & ${Uj.g}u) != 0u;\n`:""}`);
      var Ys, Xs;
      return ss.sunShadow && ("mask" === Bs || "maskEdge" === Bs) ? `${Gs}${rs="fragmentInputs.position",Es="maskEdge"===Bs,`\n\tbloxdSpShadowPixel = vec2i(${rs}.xy);\n${Es?`\tbloxdSpShadowZ = ${rs}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${rs}.z), dpdy(${rs}.z));\n`:""}`}` : Gs;
      var rs, Es
    }
    const kx = "bloxdSpTextureRotation",
      Px = "bloxdSpTextureLayers",
      nx = "bloxdSpOwnLayer",
      Mx = `@group(${Zj.d}) @binding(${Zj.G}) var<storage, read> ${Px}: array<u32>;\n`;

    function tx(ss) {
      const ds = "vertexOutputs.vPackTexture";
      return `\t${ds} = ${Px}[min(u32(${ss}), arrayLength(&${Px}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${ds} |= select(0u, 0x80000000u, (${ds} & 0xffffu) == u32(${ss}) + 1u);\n`:""}`
    }

    function hx(ss) {
      return void 0 !== ss.uv
    }

    function Dx(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const xs = function(ss) {
        if (!ss) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (hx(ss)) return function(ss) {
          const {
            texture: ds,
            cells: xs,
            layers: fs
          } = ss, Bs = `textureDimensions(${ds}, bloxdSpLevel)`, Gs = xs ? `max(vec2u(vec2f(${Bs}) / ${xs}), vec2u(1u))` : Bs, Ys = xs ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Gs};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${xs}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${xs}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${ds}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${Bs} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Gs};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${ds}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let Xs;
          if (xs)
            if (1 === fs.length) Xs = `\treturn bloxdSpOwnTexel(${fs[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const ss = fs.length - 1;
              Xs = `\tvar bloxdSpColour = bloxdSpOwnTexel(${fs[ss]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let ds = ss - 1; ds >= 0; ds--) Xs += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${fs[ds]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              Xs += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else Xs = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${ss.id?`var<private> ${Ux}: u32;\n`:""}${Ys}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${Tx(ss)};\n\treturn ${Gs};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${ss.id?Ux:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${Tx(ss)};\n${Xs}}\n`
        }(ss);
        const ds = ss,
          xs = ss => {
            const xs = ss > 0 ? `bloxdSpLayer - ${ds.layers*ss}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${ss}, ${ds.sampler}, bloxdSpTurned, ${xs}, round(bloxdSpMipLevel));`
          };
        let fs = "";
        for (let Gs = 0; Gs < ds.count - 1; Gs++) fs += `\tif (bloxdSpLayer < ${ds.layers*(Gs+1)}u) {\n\t\t${xs(Gs)}\n\t}\n`;
        const Bs = ds.ownLayer ? `var<private> ${Ux}: u32;\nvar<private> ${nx}: f32;\n` : "";
        return `var<private> ${kx}: u32;\n${Bs}${Mx}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${kx} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${kx} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${kx} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${sf(ds)}${fs}\t${xs(ds.count-1)}\n}\n`
      }(ss);
      return ds.includes("bloxdTexelNeighbourhood") ? `${xs}${ss&&!hx(ss)?function(ss,ds,xs){const fs=yx.map(((ss,ds)=>`\tlet bloxdSpTurned${ds} = bloxdSpTurn(bloxdSpUv + ${ss});\n`)),Bs=(ds,xs)=>{const fs=ds>0?`bloxdSpLayer - ${ss.layers*ds}u`:"bloxdSpLayer",Bs=yx.map(((Bs,Gs)=>`${xs}\ttextureSampleLevel(textureAtlas${ds}, ${ss.sampler}, bloxdSpTurned${Gs}, ${fs}, bloxdSpLevel),\n`));return`${xs}return array<vec4f, 9>(\n${Bs.join("")}${xs});\n`};let Gs="";for(let Ys=0;Ys<ss.count-1;Ys++)Gs+=`\
      tif(bloxdSpLayer < $ {
          ss.layers * (Ys + 1)
        }
        u) {
        \
        n$ {
          Bs(Ys, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          xs
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        Zx
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        fs.join("")
      }
      $ {
        ds
      }
      $ {
        Gs
      }
      $ {
        Bs(ss.count - 1, "\t")
      }
    }\
    n`}(ss,sf(ss),kx):function(){const ss=yx.map((ss=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      ss
    }, bloxdSpMipLevel), \n`));return`
    $ {
      Zx
    }\
    treturn array < vec4f, 9 > (\n$ {
        ss.join("")
      }\
      t);\
    n
  }\
  n`}()}`: xs
}

function sf(ss) {
  if (!ss.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const ds = ss.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return ss.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${nx}));\n\tif (bloxdSpTextureId != ${Ux}) {${ds.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${ds}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function jf(ss, ds, xs) {
  return !!ss.surface && "bloxdDefaultSurface" !== ss.surface && function(ss, ds) {
    return "liquid" === ds || !ss
  }(ds, xs)
}

function df(ss, ds) {
  return ss.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${ds.vertexLocalPosition}, ${Ax(ds.vertexFlags)});\n\t\tlet bloxdSpVertex = ${ss.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function xf(ss, ds, xs, fs, Bs) {
  if (!ss.surface) return "";
  const Gs = (ss, ds) => `\n\tlet bloxdSpTexelUV = ${ss};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${ds}) - 1u));`;
  let Ys = "",
    Xs = "0u, 0u, vec2f(0.0), 0.0";
  const rs = fs && hx(fs) ? fs : null,
    Es = fs && !hx(fs) ? fs : null;
  if (rs) {
    Ys = `${rs.id?`\n\tlet bloxdSpTexture = ${rs.id};\n\t${Ux} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${rs.uv};${Gs(function(ss,ds){var xs;return`${null!==(xs=ss.levelUv)&&void 0!==xs?xs:ss.cells?`${ds} / ${ss.cells}`:ds} * vec2f(textureDimensions(${ss.texture}))`}(rs,"bloxdSpUv"),rs.texture)}`, Xs = (rs.id ? `${Ux}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (Es) {
    Ys = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${Es.ownLayer?`\n\t${kx} = (bloxdSpTexture >> 16u) & 3u;\n\t${Ux} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${nx} = ${Es.ownLayer};`:`\n\t${kx} = bloxdSpTexture >> 16u;`}${Gs(`fragmentInputs.vMainUV1 * ${(0,Wd.tb)(Es.width)}`,"textureAtlas0")}`, Xs = `bloxdSpTexture & 0xffffu, ${kx}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const qs = Bs.overlayColour,
    Ns = qs ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    Ks = "bloxdDefaultSurface" !== ss.surface || qs ? `\n\tbaseColor = vec4f(${Ns}, baseColor.a);` : "",
    ws = jf(ss, ds, xs) ? `\n\t${Bs.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${Ys}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${Bs.alpha}, ${Bs.enchantTier}, ${Bs.enchantColour}, ${Bs.enchantSpeed}, ${null!==qs&&void 0!==qs?qs:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${Bs.normal}, ${Bs.localPosition}, ${Ax(Bs.flags)}, ${Xs});\n\tlet bloxdSpSurface = ${ss.surface}(bloxdSpSurfaceIn);${Ks}${ws}\n`
}
const ff = "bloxdSpLightIn";

function Jf(ss, ds, xs, fs) {
  if (!ss.light) return "";
  const {
    lambert: Bs,
    diffuse: Gs,
    emissive: Ys,
    ambient: Xs,
    fogColour: rs,
    fogAlpha: Es,
    normal: qs,
    glow: Ns
  } = fs, Ks = [`${Wd.o}.rgb`, `${Wd.o}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", Wd.l], ws = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function Ls(ss, ds) {
    return null === Ns ? ss : `mix(${ss}, ${ds}, ${Ns})`
  }
  const Vs = (ds ? Ks.map(((ss, ds) => Ls(ss, ws[ds]))) : ws).join(", "),
    Fs = xs ? Ls(Bs, "0.0") : "0.0";
  return `\tvar ${ff} = BloxdLightIn(vec3f(0.0), ${Fs}, ${Gs}, ${Ls(Ys,"vec3f(1.0)")}, ${Xs}, ${Vs}, ${rs}, ${Es}, fragmentInputs.vPositionW, ${qs}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${ff}.litColour = bloxdLitColour(bloxdSpSurface, ${ff});\n`
}

function Bf(ss) {
  return ss.light ? `\n\t{\n\t\tlet bloxdSpLight = ${ss.light}(bloxdSpSurface, ${ff});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const Gf = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  Yf = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  Xf = "\treturn color;\n}",
  rf = {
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
const Ef = Object.freeze({});

function qf(ss) {
  var ds;
  return !(null === (ds = (0, Cj.d)(ss)) || void 0 === ds || !ds.sceneDepth)
}

function Nf(ss) {
  const ds = (0, Cj.d)(ss);
  return !!ds && jf(ds.hooks, ds.strict, ds.program)
}

function Kf(ss) {
  return ss.animated && wf(ss).texel
}

function wf(ss) {
  return (0, Cj.c)(ss.packVariant, ss.liquid ? "liquid" : "terrain")
}

function Lf(ss, ds, xs, fs) {
  return ax(ss, ds, xs, fs, "terrain")
}

function Vf(ss, ds, xs) {
  let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const Gs = wf(ss),
    {
      hooks: Ys
    } = Gs,
    Xs = ox(Gs, fs),
    rs = "edge" === Bs ? "maskEdge" : "plain" === Bs ? "mask" : "trace",
    Es = df(Ys, rf);
  Es && (ds = Lf(ds, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${Es}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const qs = "atlas" === ss.texture ? {
      count: ss.atlasCount,
      layers: ss.atlasLayers,
      width: ss.Qds,
      sampler: "atlasSampler",
      frame: ss.animated ? xs : null,
      ownLayer: Kf(ss) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    Ns = `${pd(Gs.sky,"fragmentInputs.position.xy")}${Gs.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${Qx(Gs,Xs,rf.normal,rf.flags,rs)}${xf(Ys,Gs.strict,Gs.program,qs,rf)}`;
  Ns && (ds = Lf(ds, Gf, `${Gf.slice(0,-1)}${Ns}`, "surface"));
  const Ks = Bf(Ys);
  Ks && (ds = Lf(ds, Yf, `${Jf(Ys,ss.lighting,ss.dirLightCount>0,rf)}${Yf}`, "light input"), ds = Lf(ds, Xf, `${Ks.slice(1)}${Xf}`, "light"));
  const ws = `${Gs.sceneDepth?`@group(${Zj.d}) @binding(${Zj.s}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${zx};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${Ix(Gs,Xs,rs)}${gd(Gs.sky,!0,Gs.stars)}${Dx(qs,Gs.code)}`;
  return `${(0,Zj.L)()}${ws}${Cx}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${Gs.code}${ds}`
}
const Ff = es.c.WGSL;

function Of(ss) {
  return void 0 !== ss.packVariant
}
const pf = {
    KEs: 0,
    wEs: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  uf = pf.aoLevels + 4,
  gf = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  ef = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  Rf = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  Sf = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  bf = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  Wf = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  Hf = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  vf = 0,
  Uf = 3,
  Tf = 4,
  yf = 5,
  Zf = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${cd.b}, ${cd.b}, corner == 0u || corner == 3u);\n\tlet dv = select(-${cd.b}, ${cd.b}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  Cf = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((ss=>Hd.c>>ss&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const Af = {
  zE: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: ss => `animDataPerTex[${ss}]`
};

function zf(ss, ds) {
  let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Af;
  return `\n\tlet atlasIdxIn = ${ss};\n\tlet animTick = ${xs.zE};\n\tlet animTickStride = ${xs.stride};\n\tlet numAnimTextures = ${xs.count};\n\t${(0,Rs.g)(es.c.WGSL,xs.perTexture)}\n\t${ds}animLayer;\n`
}

function af(ss) {
  const ds = (ds, xs) => {
    const fs = ds > 0 ? `fragmentInputs.texAtlasIndex - ${ss.atlasLayers.toFixed(1)} * ${ds.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${xs?"textureSampleLevel":"textureSample"}(textureAtlas${ds}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${fs}))${xs?", atlasLod":""})`
  };
  if (1 === ss.atlasCount) return `baseColor = ${ds(0,!1)};`;
  let xs = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,Wd.tb)(ss.Qds)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let fs = 0; fs < ss.atlasCount; fs++) {
    const Bs = ss.atlasLayers * (fs + 1) - .5;
    xs += `${fs>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,Wd.tb)(Bs)}) {\n\t\tbaseColor = ${ds(fs,!0)};\n\t}`
  }
  return xs
}

function lf(ss) {
  return `terrain-${ss.texture}${"atlas"===ss.texture?ss.atlasCount:""}${ss.animated?"-anim":""}${ss.alphaTest?"-test":""}${ss.lighting?"-lit":""}-dir${ss.dirLightCount}${ss.packed?"-packed":""}${Of(ss)?`-sp${ss.packVariant}`:""}${ss.liquid?"-liquid":""}${ss.resting?"-rest":""}`
}

function of(ss) {
  let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const fs = function(ss) {
    let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const xs = "none" !== ss.texture,
      fs = "atlas" === ss.texture,
      Bs = ss.dirLightCount > 0,
      Gs = Of(ss);
    if (ss.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${ss.dirLightCount}`);
    let Ys = 1,
      Xs = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (fs) {
      ss.animated && (Xs += `@group(2) @binding(${Ys++}) var<storage, read> animDataPerTex: array<f32>;\n`), Xs += `@group(2) @binding(${Ys++}) var atlasSampler: sampler;\n`;
      for (let ds = 0; ds < ss.atlasCount; ds++) Xs += `@group(2) @binding(${Ys++}) var textureAtlas${ds}: texture_2d_array<f32>;\n`
    } else "single" === ss.texture && (Xs += `@group(2) @binding(${Ys++}) var diffuseSamplerSampler: sampler;\n`, Xs += `@group(2) @binding(${Ys++}) var diffuseSampler: texture_2d<f32>;\n`);
    const rs = function(ss) {
        const ds = Hf,
          xs = "none" !== ss.texture,
          fs = "atlas" === ss.texture,
          Bs = Of(ss),
          Gs = ss.dirLightCount > 0;
        return ss.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${xs?"uv: vec2f,":""}\n\t${fs?"texAtlasIndices: f32,":""}\n\t${ss.lighting?"aPackedLightLevels: f32,":""}\n\t${Bs?"blockFlagWords: vec2u,":""}\n}\n${Zf}\n${Cf}\n${"single"===ss.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${xs?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===ss.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${fs?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${ss.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${Bs?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${Gs?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${ds.position}) position: vec3f,\n\t@location(${ds.normal}) normal: vec4f,\n\t@location(${ds.color}) color: vec4f,\n\t${xs?`@location(${ds.uv}) uv: vec2f,`:""}\n\t${ss.lighting?`@location(${ds.packedLight}) aPackedLightLevels: f32,`:""}\n\t${Bs?`@location(${ds.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: Gs ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(ss),
      Es = `\n${Sf}\n${ef}\n${Rf}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${Xs}\n${Fj}\n${rs.declarations}\nstruct Varyings {\n\t${"none"===ds?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${ss.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${Bs?"@location(5) vTerrainLambert: f32,":""}\n\t${xs?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${fs?"@location(7) texAtlasIndex: f32,":""}\n\t${ss.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${Gs?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${Gs&&fs?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${ss.resting?"":(0,Wd.w)(Ff)}\n${Wf}\n\n@vertex\nfn mainVertex(${rs.parameter}) -> Varyings {\n\t${rs.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${Gs?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${Uj.c.placed}u;`:""}\n\t${Gs&&fs?function(ss){return tx("vertexInputs.texAtlasIndices",Kf(ss)).trim()}(ss):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${ss.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${xs?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${fs?function(ss){return ss?zf("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(ss.animated):""}\n\t${"single"===ss.texture&&ss.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,Wd.cb)(Ff)}\n\t${(0,Wd.J)(Ff,ss.dirLightCount)}\n\t${Bs?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${ss.resting?"":bf}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${fs?af(ss):""}\n\t${"single"===ss.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${xs?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${ss.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${Bs?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${Vj}));\n\t${Of(ss)?(0,Wd.mb)(es.c.WGSL):(0,Wd.S)(Ff)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      qs = new Set;
    ss.lighting && qs.add("BLOXD_LIGHTING");
    Bs && qs.add("BLOXD_TERRAIN_DIRECTIONAL");
    return Rd(Es, new Map([...qs].map((ss => [ss, !0]))))
  }(ss, xs);
  if (!Of(ss)) return fs;
  const Bs = Vf(ss, fs, zf, ds, xs);
  return "none" === xs ? Bs : `${Bs}${function(ss){const ds="none"!==ss.texture&&ss.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${ss.resting?"":bf}\n\t${ss.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${ds&&"atlas"===ss.texture?af(ss):""}\n\t${ds&&"single"===ss.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${ds?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${Uj.c.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(ss)}`
}
const mf = [{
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
  If = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  Qf = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function kf(ss, ds) {
  return `#if defined(${ss}) && ${ss}DIRECTUV == 0\nvarying v${ds}UV: vec2f;\n#endif`
}

function Pf(ss, ds, xs) {
  return `#if defined(${ss}) && ${ss}DIRECTUV == 0\nif (uniforms.v${ds}Infos.x==0.)\n{vertexOutputs.v${ds}UV= (uniforms.${xs}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${ds}UV= (uniforms.${xs}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function nf(ss, ds, xs) {
  return `#ifdef ${ss}\n#if ${ss}DIRECTUV == 1\n#define v${ds}UV vMainUV1\n#elif ${ss}DIRECTUV == 2\n#define v${ds}UV vMainUV2\n#else\nvarying v${ds}UV: vec2f;\n#endif\nvar ${xs}SamplerSampler: sampler;\nvar ${xs}Sampler: texture_2d<f32>;\n#endif`
}
const Mf = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  tf = 256,
  hf = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  Df = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  sJ = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  jJ = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  dJ = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  xJ = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  fJ = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  JJ = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Df}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${kf("OPACITY","Opacity")}\n${kf("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${fJ}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${sJ}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${Pf("OPACITY","Opacity","opacity")}\n${Pf("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${jJ}\n#define CUSTOM_VERTEX_MAIN_END\n${dJ}\n}\n`;
const BJ = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${nf("OPACITY","Opacity","opacity")}\n${nf("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${fJ}\n${xJ}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((ss,ds)=>function(ss){const ds=`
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
  ds
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  ss
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  ds
}.vLightData, diffuse$ {
  ss
}.rgb, $ {
  ds
}.vLightSpecular.rgb, diffuse$ {
  ss
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(ds))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, GJ = /^([gimus]+)!/, YJ = new Set;

function XJ(ss) {
  YJ.has(ss) || (YJ.add(ss), console.warn(`Lite: no place for plugin code at ${ss} in the standard shader: it is left out`))
}

function rJ(ss, ds) {
  let xs = ss;
  const fs = new Map;
  for (const [Gs, Ys] of ds) {
    var Bs;
    fs.set(Gs, `${null!==(Bs=fs.get(Gs))&&void 0!==Bs?Bs:""}${Ys}\n`)
  }
  for (const [Gs, Ys] of fs) {
    if (!Gs.startsWith("!")) {
      const ss = `#define ${Gs}`;
      if (!xs.includes(ss)) {
        XJ(Gs);
        continue
      }
      xs = xs.replace(ss, (() => `\n${Ys}\n${ss}`));
      continue
    }
    let ss = Gs.substring(1),
      ds = "g";
    if (ss.startsWith("!")) ds = "", ss = ss.substring(1);
    else {
      const xs = GJ.exec(ss);
      xs && (ds = xs[1], ss = ss.substring(ds.length + 1))
    }
    const fs = new RegExp(ss, ds.includes("g") ? ds : `${ds}g`);
    let Bs = fs.exec(xs);
    for (Bs || XJ(Gs); Bs;) {
      const ss = Bs,
        ds = Ys.replace(/\$(\d+)/g, ((ds, xs) => Number(xs) < ss.length ? ss[Number(xs)] : ""));
      xs = xs.substring(0, ss.index) + ds + xs.substring(ss.index + ss[0].length), fs.lastIndex = ss.index + ds.length, Bs = fs.exec(xs)
    }
  }
  return xs
}
const EJ = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  qJ = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  NJ = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function KJ(ss) {
  const ds = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let xs = ss.replace(EJ, ((ss, xs, fs, Bs, Gs, Ys) => ("attribute" === xs ? ds.attributes.push({
    name: Gs,
    type: Ys
  }) : void 0 === xs ? ds.varyings.push({
    name: Gs,
    type: Ys,
    interpolation: LJ(Ys, fs, Bs)
  }) : ds.uniforms.push({
    name: Gs,
    type: wJ(Ys)
  }), "")));
  return xs = xs.replace(qJ, ((ss, xs) => (ds.samplers.add(xs), ""))), xs = xs.replace(NJ, ((ss, xs, fs) => (ds.textures.push({
    name: xs,
    type: fs
  }), ""))), ds.body = xs, ds
}

function wJ(ss) {
  const ds = ss.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    xs = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(ds);
  if (!xs) throw new Error(`Lite: unsupported uniform type ${ss}`);
  return xs
}

function LJ(ss, ds, xs) {
  return void 0 === ds && void 0 === xs ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(ss.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === ds ? "@interpolate(flat) " : `@interpolate(${null!==ds&&void 0!==ds?ds:"perspective"}, ${null!==xs&&void 0!==xs?xs:"center"}) `
}

function VJ(ss) {
  return pJ({
    defines: ss.defines,
    vertex: rJ(JJ, ss.vertexCode),
    fragment: rJ(BJ, ss.fragmentCode),
    members: [...mf, ...ss.defines.has("OPACITY") ? If : [], ...ss.defines.has("EMISSIVE") ? Qf : [], ...ss.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function FJ(ss) {
  const ds = ss.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (ds === ss) throw new Error("Lite: fragment main has no return");
  return ds
}
const iJ = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Df}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${sJ}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${jJ}\n${dJ}\n}\n`,
  OJ = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${xJ}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function pJ(ss) {
  const ds = ss.defines,
    xs = KJ(Rd(ss.vertex, ds)),
    fs = KJ(Rd(ss.fragment, ds)),
    Bs = new Map;
  for (const ps of [...xs.varyings, ...fs.varyings]) Bs.has(ps.name) || Bs.set(ps.name, ps);
  const Gs = [...Bs.values()].map(((ss, ds) => `\t@location(${ds}) ${ss.interpolation}${ss.name}: ${ss.type},`)),
    Ys = [...ss.members];
  for (const ps of [...xs.uniforms, ...fs.uniforms]) Ys.some((ss => ss.name === ps.name)) || Ys.push(ps);
  const Xs = Jd(ss.structName, Ys),
    rs = [],
    Es = [];
  let qs = 1;
  const Ns = new Set;
  for (const ps of [...xs.textures, ...fs.textures]) {
    if (Ns.has(ps.name)) continue;
    Ns.add(ps.name);
    const ss = `${ps.name}Sampler`,
      ds = qs++,
      xs = qs++,
      fs = ps.type.startsWith("texture_2d_array") ? "2d-array" : ps.type.startsWith("texture_cube") ? "cube" : "2d";
    rs.push({
      name: ps.name,
      binding: ds,
      samplerBinding: xs,
      dimension: fs
    }), Es.push(`@group(2) @binding(${ds}) var ${ps.name}: ${ps.type};`), Es.push(`@group(2) @binding(${xs}) var ${ss}: sampler;`)
  }
  for (const ps of [...xs.samplers, ...fs.samplers])
    if (!Ns.has(ps.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${ps} has no texture`);
  const Ks = [Sf, hf, Xs.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${ss.structName};`, ...Es].join("\n"),
    ws = xs.attributes,
    Ls = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...xs.attributes.map(((ss, ds) => `\t@location(${ds}) ${ss.name}: ${ss.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    Vs = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...Gs, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    Fs = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...fs.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...Gs, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", Fj, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${Vj}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    is = ss => {
      for (const ds of Xs.stridedArrays) ss = ss.replace(new RegExp(`\\b${ds}\\s*\\[(.*?)\\]`, "g"), `${ds}[$1].el`);
      return ss
    };
  return {
    vertex: `${Ks}\n${Ls}\n${Vs}\n${is(xs.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${Ks}\n${Fs}\n${FJ((Os=is(fs.body),Os.includes("fragmentInputs.position")?Os.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):Os))}`,
    attributes: ws,
    material: Xs,
    textures: rs
  };
  var Os
}
const uJ = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  gJ = ss => ({
    name: ss,
    type: "vec3"
  }),
  eJ = ss => ({
    name: ss,
    type: "float"
  }),
  RJ = [gJ("viewFrom"), eJ("exposureScale"), gJ("zenithOffset"), eJ("fogOn"), gJ("up"), eJ("ditherOn"), gJ("sun"), eJ("turbidity"), gJ("tint"), eJ("rayleigh"), gJ("sunDir"), eJ("mieStrength"), gJ("inScatterR"), eJ("mieFocus"), gJ("inScatterM"), eJ("sunE"), gJ("extinctionBeta"), eJ("sunsetMix"), eJ("mieScale"), eJ("mieBase"), eJ("mieSlope"), eJ("sunDiscE"), eJ("exposure")],
  SJ = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  bJ = Jd("EarthSkyUniforms", [...RJ, eJ("stars")]),
  WJ = Jd("EarthSkyUniforms", [...RJ, ...Bd]),
  cJ = "starsCovered",
  HJ = "EARTH_SKY_GATE_OPEN",
  vJ = Jd("EarthSkyUniforms", [...RJ, eJ(cJ), ...Bd]),
  UJ = "cone",
  TJ = {
    name: UJ,
    type: "vec4",
    arraySize: 2
  },
  yJ = Jd("EarthSkyUniforms", [...RJ, eJ(cJ), ...Bd, TJ]),
  ZJ = Jd("EarthSkyUniforms", [...RJ, eJ("stars"), TJ]),
  [CJ, AJ, zJ, aJ] = ["input.position.x", "input.position.y", `sky.${UJ}[0]`, `sky.${UJ}[1]`],
  lJ = `dot(${aJ}.yzw, vec3f(${CJ}, ${AJ}, 1.0))`,
  oJ = `${lJ} * abs(${lJ}) > ${CJ} * (${zJ}.x * ${CJ} + ${zJ}.y * ${AJ} + ${zJ}.w) + ${AJ} * (${zJ}.z * ${AJ} + ${aJ}.x) + 1.0`;

function mJ(ss) {
  return `${Sf}\n${hf}\n${ss.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const IJ = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${uJ.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  QJ = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  kJ = Object.entries(mj).map((ss => {
    let [ds, xs] = ss;
    return `const TONE_${ds}: f32 = ${xs};`
  })).join(" "),
  PJ = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  nJ = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  MJ = `@group(2) @binding(${nJ.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${nJ.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function tJ(ss, ds) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${kj};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${ss};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${ds};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function hJ() {
  const [ss, ds] = Dj;
  return `${bJ.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${QJ}\n${kJ}\n${PJ}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${tJ("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${ss-1}.0, ${ds-1}.0))) * ${Ij}, 1.0);\n}\n`
}
const DJ = `@group(2) @binding(${SJ.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${SJ.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  sB = `override ${HJ}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function jB(ss, ds) {
  let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${Fj}\n${ds?DJ:""}${QJ}\n${MJ}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${kJ}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${PJ}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${tJ("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${Ij};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${dd("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${ss}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===ds?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${Vj}) { colour.a = ${xs}; }\n\treturn colour;\n}\n`
}

function dB(ss) {
  return `earthSky-sp${ss}`
}

function xB(ss) {
  let {
    stars: ds = !0,
    cover: xs = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === ss) {
    const ss = mJ(bJ),
      xs = jd("sky", hj("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      fs = [nJ, SJ];
    return {
      vertex: ss + IJ,
      fragment: ss + jB(xs, ds ? "add" : "read"),
      attributes: [],
      material: bJ,
      textures: fs
    }
  }
  const fs = (0, Cj.c)(ss, "sky"),
    Bs = xs ? yJ : fs.stars ? vJ : WJ,
    Gs = mJ(Bs),
    Ys = Vd("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    Xs = `\tlet skyColour = ${fs.hooks.light}(${Ys}).colour;\n`,
    {
      scattering: rs,
      defaultLight: Es
    } = {
      scattering: tj(wd),
      defaultLight: Fd("sky", wd, !0)
    },
    qs = fs.stars ? sB : "",
    Ns = `${HJ} && sky.${cJ} != 0.0`,
    Ks = xs ? `(${Ns}) || ${oJ}` : Ns,
    ws = fs.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${Ks})` : "1.0";
  return {
    vertex: Gs + IJ,
    fragment: `${(0,Zj.L)()}${rs}${Es}${qs}${fs.code}${Gs}${jB(Xs,null,ws)}`,
    attributes: [],
    material: Bs,
    textures: [nJ]
  }
}

function fB() {
  let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const ds = ss ? ZJ : bJ,
    xs = mJ(ds);
  return {
    vertex: xs + IJ,
    fragment: xs + `${DJ}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${ss?`select(1.0, 0.0, ${oJ})`:"1.0"});\n}\n`,
    attributes: [],
    material: ds,
    textures: [SJ]
  }
}
const JB = {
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
class BB {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(ss, ds, xs, fs, Bs) {
    xs !== this.pipeline && (ss.setPipeline(xs), this.pipeline = xs), ss.setBindGroup(1, fs, [Bs]);
    const Gs = ds.material.bindGroup;
    Gs !== this.materialGroup && (ss.setBindGroup(2, Gs), this.materialGroup = Gs);
    const Ys = ds.program.packGroup;
    Ys && Ys !== this.packGroup && (ss.setBindGroup(Zj.d, Ys), this.packGroup = Ys);
    const {
      vertexBuffers: Xs,
      vertexOffsets: rs
    } = this;
    for (let Es = 0; Es < ds.vertexBuffers.length; Es++) Xs[Es] === ds.vertexBuffers[Es] && rs[Es] === ds.vertexOffsets[Es] || (ss.setVertexBuffer(Es, ds.vertexBuffers[Es], ds.vertexOffsets[Es]), Xs[Es] = ds.vertexBuffers[Es], rs[Es] = ds.vertexOffsets[Es]);
    ds.indexBuffer && ds.indexBuffer !== this.indexBuffer && (ss.setIndexBuffer(ds.indexBuffer, ds.indexFormat), this.indexBuffer = ds.indexBuffer)
  }
}
class GB {
  constructor(ss, ds, xs, fs) {
    this.modelMeshes = ss, this.Uxs = ds, this.maker = xs, this.warnOnce = fs, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (ss, ds) => {
      (ds < -1 || ds > 1) && this.warnOnce(`group:${ds}`, `rendering group ${ds} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(ss) {
    this.collectGroup(ss, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(ss, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(ss, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.Uxs.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(YB), this.transparentDraws.sort(XB)
  }
  collectGroup(ss, ds, xs, fs, Bs) {
    const Gs = this.modelMeshes.group(ds),
      Ys = this.Uxs.group(ds),
      Xs = 0 === ds ? null === Ys || void 0 === Ys ? void 0 : Ys.opaque : void 0;
    this.collectList(ss, null === Gs || void 0 === Gs ? void 0 : Gs.opaque, Xs || null === Ys || void 0 === Ys ? void 0 : Ys.opaque, ds, !1, xs, Bs), Xs && (this.Uxs.drawn += this.maker.bundleDraws(ss, Xs, ds)), this.collectList(ss, null === Gs || void 0 === Gs ? void 0 : Gs.alphaTest, void 0, ds, !1, xs, Bs), this.collectList(ss, null === Gs || void 0 === Gs ? void 0 : Gs.transparent, null === Ys || void 0 === Ys ? void 0 : Ys.transparent, ds, !0, fs, Bs)
  }
  collectList(ss, ds, xs, fs, Bs, Gs, Ys) {
    var Xs;
    const rs = Gs.length;
    ds && this.maker.pushDraws(ss, ds.units, ds.units.length, fs, Bs, Gs, ds.rows), xs && (this.Uxs.drawn += this.maker.pushDraws(ss, xs, xs.length, fs, Bs, Gs));
    const Es = Bs ? null === (Xs = this.modelMeshes.group(fs)) || void 0 === Xs ? void 0 : Xs.text : void 0;
    Es && this.maker.pushDraws(ss, Es.units, Es.units.length, fs, !0, Gs, Es.rows), Ys && rB(Gs, rs)
  }
}

function YB(ss, ds) {
  return ss.program.id - ds.program.id || ss.material.owner.uniqueId - ds.material.owner.uniqueId
}

function XB(ss, ds) {
  return ss.material.owner.uniqueId - ds.material.owner.uniqueId
}

function rB(ss, ds) {
  for (let xs = ds + 1; xs < ss.length; xs++) {
    const fs = ss[xs];
    let Bs = xs - 1;
    for (; Bs >= ds && XB(ss[Bs], fs) > 0; Bs--) ss[Bs + 1] = ss[Bs];
    ss[Bs + 1] = fs
  }
}
const EB = {};

function qB(ss) {
  return ss.hasThinInstances ? "thin" : ss.LEs || ss._userInstancedBuffersStorage ? "instanced" : "none"
}

function NB(ss, ds, xs) {
  return ss ? (xs._needUVs = !0, ss.optimizeUVAllocation && (0, cs.F)(ss.matrix) ? (xs[`${ds}DIRECTUV`] = ss.uvSet + 1, xs[`MAINUV${ss.uvSet+1}`] = !0) : xs[`${ds}DIRECTUV`] = 0, !0) : (xs[`${ds}DIRECTUV`] = 0, !1)
}

function KB(ss) {
  const ds = new Map;
  for (const xs in ss) {
    if (95 === xs.charCodeAt(0)) continue;
    const fs = ss[xs],
      Bs = typeof fs;
    "number" === Bs || "string" === Bs ? ds.set(xs, String(fs)) : fs && "function" !== Bs && ds.set(xs, !0)
  }
  return ds
}

function wB(ss) {
  let ds = "";
  for (const [xs, fs] of ss) ds += !0 === fs ? `${xs};` : `${xs}=${fs};`;
  return ds
}

function LB(ss) {
  const ds = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: xs
    }
    of ss.features)
    for (const ss in xs) ds[ss] = xs[ss];
  return ds
}

function VB(ss) {
  const ds = ss.parts.geometry;
  return null !== ds && void 0 !== ds && ds.live ? ds : null
}

function FB(ss) {
  var ds;
  return null !== (ds = VB(ss)) && void 0 !== ds ? ds : EB
}
class iB {
  constructor(ss, ds, xs) {
    let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = ss, this.warnOnce = ds, this.programWithModel = xs, this.packFailed = fs, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(ss, ds, xs, fs, Bs) {
    const Gs = ds.owner;
    let Ys = this.drawStates.get(ds);
    if (!Ys) {
      const ss = ds.parts.materials[ds.range];
      if (!ss) return this.warnOnce("model", `${xs.name} on ${Gs.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      Ys = {
        defines: LB(ss),
        model: ss,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: Bs,
        groupId: fs,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(ds, Ys)
    }
    if (this.programCurrent(Ys, ds, Bs, fs)) return Ys.program;
    const {
      model: Xs
    } = Ys, rs = FB(ds), Es = this.instanceLayout(Gs, Bs), qs = this.definesBits(Gs);
    if (!this.prepareModelDefines(ss, Gs, Xs, Ys.defines, fs, Bs)) return null;
    Ys.instancing = Bs, Ys.groupId = fs, Ys.modelVersion = Xs.version, Ys.geometry = rs, Ys.instanceLayout = Es, Ys.definesBits = qs;
    const Ns = wB(KB(Ys.defines));
    return Ns === Ys.definesKey && Ys.packVariant === this.modelPackVariant && Ys.program && !this.packFailed(Ys.program) || (Ys.definesKey = Ns, Ys.packVariant = this.modelPackVariant, Ys.program = this.programWithModel(Xs, Ys.defines, Ns)), Ys.program
  }
  programCurrent(ss, ds, xs, fs) {
    return null !== ss.program && !this.packFailed(ss.program) && ss.instancing === xs && ss.groupId === fs && this.definesHold(ss, ds, xs)
  }
  definesHold(ss, ds, xs) {
    return ss.modelVersion === ss.model.version && ss.geometry === FB(ds) && ss.instanceLayout === this.instanceLayout(ds.owner, xs) && ss.definesBits === this.definesBits(ds.owner) && ss.packVariant === this.modelPackVariant
  }
  modelPackKind(ss) {
    var ds;
    return 0 === this.modelPackVariant ? null : null !== (ds = (0, bs.C)(ss, Ss.f.name)) && void 0 !== ds && ds.active ? "placed" : ss.item ? "item" : ss.lifeform ? "lifeform" : ss.box ? "box" : null
  }
  instanceLayout(ss, ds) {
    var xs, fs, Bs;
    return "thin" === ds ? null !== (Bs = this.resources.Kxs.get(ss)) && void 0 !== Bs ? Bs : null : "instanced" === ds && null !== (xs = null === (fs = ss._userInstancedBuffersStorage) || void 0 === fs ? void 0 : fs.interleavedKinds) && void 0 !== xs ? xs : null
  }
  definesBits(ss) {
    const ds = this.view;
    return (ss.visibility < 1 ? 1 : 0) | (ss.hasVertexAlpha ? 2 : 0) | (ss.applyFog ? 4 : 0) | (ss.useVertexColors ? 8 : 0) | (ss.nonUniformScaling ? 16 : 0) | (ds.fogEnabled && 0 !== ds.fogMode ? 32 : 0) | (ds.lightsEnabled ? 64 : 0) | ds.lightCount << 7
  }
  prepareLightDefines(ss, ds, xs) {
    let fs = 0;
    if (this.view.lightsEnabled && !ds) {
      const ds = Math.min(xs, 4);
      for (; fs < this.view.lightCount && (ss[`LIGHT${fs}`] = !0, ss[`LITE_LIGHT${fs}_SLOT`] = fs, fs++, ss._needNormals = !0, fs !== ds););
    }
    for (let Bs = fs; Bs < 4; Bs++) ss[`LIGHT${Bs}`] = !1, ss[`LITE_LIGHT${Bs}_SLOT`] = void 0
  }
  prepareModelDefines(ss, ds, xs, fs, Bs, Gs) {
    const {
      features: Ys
    } = xs;
    fs._needNormals = !1, fs._needUVs = !1;
    const Xs = this.view;
    this.prepareLightDefines(fs, xs.disableLighting, xs.maxSimultaneousLights), fs.MAINUV1 = !1, fs.MAINUV2 = !1;
    const rs = xs.diffuseTexture;
    rs ? (fs._needUVs = !0, fs.DIFFUSE = !0, rs.optimizeUVAllocation && (0, cs.F)(rs.matrix) ? (fs.DIFFUSEDIRECTUV = rs.uvSet + 1, fs[`MAINUV${rs.uvSet+1}`] = !0) : fs.DIFFUSEDIRECTUV = 0, rs.uvSet > 1 && this.warnOnce(`uvset:${xs.name}`, `${xs.name} samples UV set ${rs.uvSet+1}, which is not supported`)) : (fs.DIFFUSE = !1, fs.DIFFUSEDIRECTUV = 0);
    const Es = xs.opacityTexture,
      qs = xs.emissiveTexture;
    fs.OPACITY = NB(Es, "OPACITY", fs), fs.OPACITYRGB = null !== Es && Es.getAlphaFromRGB, fs.EMISSIVE = NB(qs, "EMISSIVE", fs), (Es && Es.uvSet > 1 || qs && qs.uvSet > 1) && this.warnOnce(`uvset:${xs.name}`, `${xs.name} samples a UV set past 2, which is not supported`);
    const Ns = xs.reflectionTexture,
      Ks = null !== Ns;
    if (Ks) {
      if (!this.resources.boundTexture(Ns)) return !1;
      fs._needNormals = !0
    }
    fs.REFLECTION = Ks, fs.REFLECTIONMAP_3D = Ks, fs.REFLECTIONMAP_SKYBOX = Ks, fs.REFLECTIONMAP_OPPOSITEZ = Ks && (ss.useRightHandedSystem ? !Ns.invertZ : Ns.invertZ), fs.ROUGHNESS = Ks && xs.roughness > 0, fs.REFLECTIONOVERALPHA = Ks && xs.useReflectionOverAlpha, fs.LITE_REFLECTION_LUMINANCE = Ks && "cube" === Ns.source.kind && Ns.source.luminance, (ds.skeleton || ds.morphTargetManager) && this.warnOnce(`skin:${ds.name}`, `${ds.name} has bones or morph targets, which are not supported`), fs.FOG = xs.fogEnabled && ds.applyFog && Xs.fogEnabled && 0 !== Xs.fogMode, fs.NONUNIFORMSCALING = ds.nonUniformScaling;
    const {
      visibility: ws,
      hasVertexAlpha: Ls
    } = ds;
    fs.ALPHATEST = (0, bs.$)(xs, ws, Ls), fs.ALPHAFROMDIFFUSE = (0, bs.sb)(xs), fs.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== xs.transparencyMode, fs.ALPHABLEND = null === xs.transparencyMode || (0, bs.Y)(xs, ws, Ls), fs.PREMULTIPLYALPHA = 7 === xs.alphaMode || 8 === xs.alphaMode, fs.EMISSIVEASILLUMINATION = xs.useEmissiveAsIllumination, fs.LINKEMISSIVEWITHDIFFUSE = xs.linkEmissiveWithDiffuse, fs.TWOSIDEDLIGHTING = !xs.backFaceCulling && xs.twoSidedLighting, fs.INSTANCES = "none" !== Gs, fs.THIN_INSTANCES = "thin" === Gs, fs.LITE_FRONT_LAYER = Bs >= 1;
    for (const {
        feature: Rs,
        state: Ss,
        active: bs
      }
      of Ys) {
      var Vs, Fs;
      if (bs) null === (Vs = (Fs = (0, yj.g)(Rs)).prepareDefinesBeforeAttributes) || void 0 === Vs || Vs.call(Fs, Ss, fs, ss, ds)
    }
    this.modelPackKind(xs) && (fs._needNormals = !0), fs.NORMAL = fs._needNormals && ds.isVerticesDataPresent("normal"), fs.UV1 = fs._needUVs && ds.isVerticesDataPresent("uv"), fs.UV2 = fs._needUVs && ds.isVerticesDataPresent("uv2");
    const is = ds.useVertexColors && ds.isVerticesDataPresent("color");
    fs.VERTEXCOLOR = is, fs.VERTEXALPHA = ds.hasVertexAlpha && is, fs.INSTANCESCOLOR = "none" !== Gs && ds.isVerticesDataPresent("instanceColor");
    for (const {
        feature: Rs,
        state: Ss,
        active: bs
      }
      of Ys) {
      var Os, ps;
      if (bs) null === (Os = (ps = (0, yj.g)(Rs)).prepareDefines) || void 0 === Os || Os.call(ps, Ss, fs, ss, ds, xs)
    }
    const us = ss.IK();
    for (const {
        feature: Rs,
        state: Ss,
        active: bs
      }
      of Ys) {
      var gs, es;
      if (bs && !1 === (null === (gs = (es = (0, yj.g)(Rs)).isReadyForSubMesh) || void 0 === gs ? void 0 : gs.call(es, Ss, fs, ss, us))) return !1
    }
    return !0
  }
}

function OB(ss, ds, xs) {
  return ss.codeVersion !== ds.version && function(ss, ds) {
    const xs = [],
      fs = [];
    for (const {
        feature: Ks,
        state: ws,
        active: Ls
      }
      of ds.features) {
      var Bs, Gs, Ys, Xs;
      if (Ls) pB(null === (Bs = (Gs = (0, yj.g)(Ks)).getCustomCode) || void 0 === Bs ? void 0 : Bs.call(Gs, ws, "vertex", es.c.WGSL), xs), pB(null === (Ys = (Xs = (0, yj.g)(Ks)).getCustomCode) || void 0 === Ys ? void 0 : Ys.call(Xs, ws, "fragment", es.c.WGSL), fs)
    }
    const rs = [];
    for (const {
        feature: Ks,
        state: ws
      }
      of ds.features) {
      var Es, qs;
      const ss = null === (Es = (qs = (0, yj.g)(Ks)).getUniforms) || void 0 === Es ? void 0 : Es.call(qs, ws, es.c.WGSL);
      for (const ds of null !== (Ns = null === ss || void 0 === ss ? void 0 : ss.ubo) && void 0 !== Ns ? Ns : []) {
        var Ns;
        ds.size && ds.type && rs.push({
          name: ds.name,
          type: ds.type,
          arraySize: ds.arraySize
        })
      }
    }
    ss.vertexCode = xs, ss.fragmentCode = fs, ss.pluginUniforms = rs, ss.codeKey = JSON.stringify([xs, fs, rs]), ss.codeVersion = ds.version
  }(ss, ds), `${xs}#${ss.codeKey}`
}

function pB(ss, ds) {
  if (ss)
    for (const xs in ss) ss[xs] && ds.push([xs, ss[xs]])
}
const uB = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class gB {
  constructor(ss) {
    this.warnOnce = ss, this.states = new Map
  }
  renderState(ss, ds, xs, fs) {
    var Bs;
    let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      Ys = null !== (Bs = ss.sideOrientation) && void 0 !== Bs ? Bs : ds.sideOrientation;
    ds._getWorldMatrixDeterminant() < 0 && (Ys = 0 === Ys ? 1 : 0);
    const Xs = "triangle-list" === Gs,
      rs = xs ? ss.alphaMode : 0,
      Es = (!xs || (0 === rs || ss.forceDepthWrite)) && !ss.disableDepthWrite,
      qs = Xs && ss.backFaceCulling ? ss.cullBackFaces ? "back" : "front" : "none",
      Ns = Xs && 0 !== Ys ? "ccw" : "cw",
      Ks = ss.depthFunction,
      ws = Xs ? ss.zOffset : 0,
      Ls = Xs ? ss.zOffsetUnits : 0,
      Vs = !ss.disableColorWrite;
    return fs && fs.alphaMode === rs && fs.depthWrite === Es && fs.depthFunction === Ks && fs.cullMode === qs && fs.frontFace === Ns && fs.zOffset === ws && fs.zOffsetUnits === Ls && fs.colourWrite === Vs && fs.topology === Gs ? fs : this.stateFor(rs, Es, Ks, qs, Ns, ws, Ls, Vs, Gs)
  }
  stateFor(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs) {
    const Es = `${ss}|${ds}|${xs}|${fs}|${Bs}|${Gs}|${Ys}|${Xs}|${rs}`;
    let qs = this.states.get(Es);
    if (!qs) {
      var Ns;
      const Ks = ss ? Gj(ss) : null;
      ss && !Ks && this.warnOnce(`alpha:${ss}`, `alpha mode ${ss} is not supported`), qs = {
        key: Es,
        alphaMode: ss,
        depthFunction: xs,
        zOffset: Gs,
        zOffsetUnits: Ys,
        topology: rs,
        blend: Ks,
        depthWrite: ds,
        depthCompare: xs && null !== (Ns = uB.get(xs)) && void 0 !== Ns ? Ns : null,
        cullMode: fs,
        frontFace: Bs,
        depthBias: -Ys,
        depthBiasSlopeScale: -Gs,
        colourWrite: Xs
      }, this.states.set(Es, qs)
    }
    return qs
  }
}
var eB = xs(40538);

function RB(ss) {
  if (!ss.frozen) return -1;
  let ds = ss.version;
  for (const {
      feature: xs,
      state: fs,
      active: Bs
    }
    of ss.features) {
    if (!Bs || !xs.bind) continue;
    const ss = (0, yj.g)(xs).uniformsVersion;
    if (!ss) return -1;
    ds += ss(fs)
  }
  return ds
}
class SB {
  constructor(ss, ds, xs) {
    this.slots = ss, this.data = ds, this.textures = xs, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(ss, ds) {
    this.write4(ss, ds, 0, 0, 0, 1)
  }
  updateFloat2(ss, ds, xs) {
    this.write4(ss, ds, xs, 0, 0, 2)
  }
  updateFloat3(ss, ds, xs, fs) {
    this.write4(ss, ds, xs, fs, 0, 3)
  }
  updateFloat4(ss, ds, xs, fs, Bs) {
    this.write4(ss, ds, xs, fs, Bs, 4)
  }
  updateVector3(ss, ds) {
    this.write4(ss, ds.x, ds.y, ds.z, 0, 3)
  }
  updateVector4(ss, ds) {
    this.write4(ss, ds.x, ds.y, ds.z, ds.w, 4)
  }
  updateColor3(ss, ds) {
    this.write4(ss, ds.r, ds.g, ds.b, 0, 3)
  }
  updateColor4(ss, ds, xs) {
    this.write4(ss, ds.r, ds.g, ds.b, xs, 4)
  }
  updateFloatsFrom(ss, ds, xs, fs) {
    const Bs = this.slots.get(ss);
    if (!Bs) return;
    const Gs = this.data,
      Ys = Bs.offset;
    for (let Xs = 0; Xs < fs; Xs++) Gs[Ys + Xs] = ds[xs + Xs]
  }
  updateFloat3TimesFloats(ss, ds, xs, fs) {
    const Bs = this.slots.get(ss);
    if (!Bs) return;
    const Gs = this.data,
      Ys = Bs.offset;
    Gs[Ys] = ds[xs] * fs[0], Gs[Ys + 1] = ds[xs + 1] * fs[1], Gs[Ys + 2] = ds[xs + 2] * fs[2]
  }
  Qxs(ss, ds) {
    const xs = this.slots.get(ss);
    xs && this.data.set(ds.m, xs.offset)
  }
  updateMatrixFloats(ss, ds) {
    const xs = this.slots.get(ss);
    xs && this.data.set(ds, xs.offset)
  }
  updateFloatArray(ss, ds) {
    const xs = this.slots.get(ss);
    if (!xs) return;
    if (!xs.arraySize || xs.stride === xs.floats) return void this.data.set(ds, xs.offset);
    const fs = Math.min(ds.length, xs.floats * xs.arraySize);
    for (let Bs = 0; Bs < fs; Bs++) this.data[xs.offset + Math.floor(Bs / xs.floats) * xs.stride + Bs % xs.floats] = ds[Bs]
  }
  updateArray(ss, ds) {
    this.updateFloatArray(ss, ds)
  }
  setTexture(ss, ds) {
    this.textures.set(ss, ds), this.expected.delete(ss)
  }
  expectTexture(ss) {
    this.textures.set(ss, null), this.expected.add(ss)
  }
  write4(ss, ds, xs, fs, Bs, Gs) {
    const Ys = this.slots.get(ss);
    if (!Ys) return;
    const Xs = this.data,
      rs = Ys.offset;
    Xs[rs] = ds, Gs > 1 && (Xs[rs + 1] = xs), Gs > 2 && (Xs[rs + 2] = fs), Gs > 3 && (Xs[rs + 3] = Bs)
  }
}

function bB(ss, ds) {
  const xs = Mf,
    fs = eB.e,
    Bs = ss.lights,
    Gs = Math.min(ss.lightCount, 8);
  for (let Ys = 0; Ys < Gs; Ys++) {
    const ss = xs.lights + Ys * xs.lightStride,
      Gs = Ys * eB.b;
    ds[ss] = Bs[Gs + fs.vector], ds[ss + 1] = Bs[Gs + fs.vector + 1], ds[ss + 2] = Bs[Gs + fs.vector + 2], ds[ss + 3] = Bs[Gs + fs.kind] === eB.d.directional ? 1 : 0, ds[ss + 4] = Bs[Gs + fs.diffuse], ds[ss + 5] = Bs[Gs + fs.diffuse + 1], ds[ss + 6] = Bs[Gs + fs.diffuse + 2], ds[ss + 7] = Bs[Gs + fs.range], ds[ss + 8] = Bs[Gs + fs.specular], ds[ss + 9] = Bs[Gs + fs.specular + 1], ds[ss + 10] = Bs[Gs + fs.specular + 2], ds[ss + 11] = Bs[Gs + fs.range]
  }
  ds[xs.fogInfos] = ss.fogMode, ds[xs.fogInfos + 1] = ss.fogStart, ds[xs.fogInfos + 2] = ss.fogEnd, ds[xs.fogInfos + 3] = ss.fogDensity, ds[xs.fogColour] = ss.fogColour[0], ds[xs.fogColour + 1] = ss.fogColour[1], ds[xs.fogColour + 2] = ss.fogColour[2], ds[xs.outputHeight] = ss.renderHeight, ds[xs.animTick] = ss.animTick, ds[xs.timeMs] = ss.timeMs
}
class WB {
  constructor(ss) {
    this.instancesOf = ss
  }
  refreshModelUniforms(ss, ds, xs, fs) {
    const Bs = RB(xs);
    if (Bs >= 0 && Bs === ds.heldVersion && ds.textures.get("diffuseSampler") === xs.diffuseTexture && ds.textures.get("reflectionCubeSampler") === xs.reflectionTexture && ds.textures.get("opacitySampler") === xs.opacityTexture && ds.textures.get("emissiveSampler") === xs.emissiveTexture) return !0;
    if (Bs < 0)
      for (const Gs of this.instancesOf(xs)) Gs.heldVersion = -1;
    return this.writeModelUniforms(ss, ds, xs, fs), ds.heldVersion = Bs, !1
  }
  writeModelUniforms(ss, ds, xs, fs) {
    const {
      ubo: Bs
    } = ds, Gs = xs.diffuseTexture, Ys = xs.diffuseColor;
    Bs.updateFloat4("vDiffuseColor", Ys[0], Ys[1], Ys[2], xs.alpha), Gs && (Bs.updateFloat2("vDiffuseInfos", Gs.uvSet, Gs.level), Bs.updateMatrixFloats("diffuseMatrix", Gs.matrix)), Bs.updateFloat("alphaCutOff", xs.alphaCutOff), Bs.updateFloatsFrom("vEmissiveColor", xs.emissiveColor, 0, 3), Bs.updateFloat3TimesFloats("vAmbientColor", fs.ambientColour, 0, xs.ambientColor);
    const Xs = xs.specularColor;
    Bs.updateFloat4("vSpecularColor", Xs[0], Xs[1], Xs[2], xs.specularPower), Bs.setTexture("diffuseSampler", Gs);
    const rs = xs.opacityTexture;
    rs && (Bs.updateFloat2("vOpacityInfos", rs.uvSet, rs.level), Bs.updateMatrixFloats("opacityMatrix", rs.matrix)), Bs.setTexture("opacitySampler", rs);
    const Es = xs.emissiveTexture;
    Es && (Bs.updateFloat2("vEmissiveInfos", Es.uvSet, Es.level), Bs.updateMatrixFloats("emissiveMatrix", Es.matrix)), Bs.setTexture("emissiveSampler", Es);
    const qs = xs.reflectionTexture;
    qs && Bs.updateMatrixFloats("reflectionMatrix", qs.matrix), Bs.updateFloat2("vReflectionInfos", qs ? qs.level * ss.iblIntensity : 0, xs.roughness), Bs.setTexture("reflectionCubeSampler", qs);
    const Ns = ss.IK();
    for (const {
        feature: Ls,
        state: Vs,
        active: Fs
      }
      of xs.features) {
      var Ks, ws;
      if (Fs) null === (Ks = (ws = (0, yj.g)(Ls)).bind) || void 0 === Ks || Ks.call(ws, Vs, Bs, ss, Ns)
    }
  }
}

function cB(ss) {
  const ds = ss.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(ds) ? "u32" : /i32|^vec\di$/.test(ds) ? "i32" : "f32"
}

function HB(ss, ds) {
  const xs = ss.getSize(),
    fs = cB(ds),
    Bs = ss => 4 === xs ? `${ss}x4` : 2 === xs ? `${ss}x2` : null;
  if ("f32" === fs) {
    if (5126 === ss.type) return 1 === xs ? "float32" : xs >= 2 && xs <= 4 ? `float32x${xs}` : null;
    if (!ss.normalized) return null;
    switch (ss.type) {
      case 5121:
        return Bs("unorm8");
      case 5120:
        return Bs("snorm8");
      case 5123:
        return Bs("unorm16");
      case 5122:
        return Bs("snorm16")
    }
    return null
  }
  const Gs = "u32" === fs ? "uint" : "sint";
  switch (ss.type) {
    case 5125:
    case 5124:
      return 1 === xs ? `${Gs}32` : xs <= 4 ? `${Gs}32x${xs}` : null;
    case 5121:
    case 5120:
      return Bs(`${Gs}8`);
    case 5123:
    case 5122:
      return Bs(`${Gs}16`)
  }
  return null
}

function vB(ss) {
  var ds;
  const xs = /(8|16|32)(?:x(\d))?$/.exec(ss);
  return xs ? Number(xs[1]) / 8 * Number(null !== (ds = xs[2]) && void 0 !== ds ? ds : 1) : 4
}
class UB {
  constructor(ss, ds, xs) {
    this.resources = ss, this.limits = ds, this.warnOnce = xs, this.layouts = new Map
  }
  resolveInputs(ss, ds, xs, fs) {
    const Bs = [],
      Gs = xs.program.attributes,
      Ys = [];
    for (let qs = 0; qs < Gs.length; qs++) {
      const xs = Gs[qs],
        Xs = xs.optional ? null : this.resources.vertexInput(ss, xs.name, fs);
      if (!Xs) {
        const ss = cB(xs.type),
          ds = "u32" === ss ? "uint32x4" : "i32" === ss ? "sint32x4" : "float32x4";
        Ys.push(null);
        const fs = Bs.find((ss => null === ss.data));
        fs ? fs.attributes.push({
          shaderLocation: qs,
          offset: 0,
          format: ds
        }) : Bs.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: qs,
            offset: 0,
            format: ds
          }]
        });
        continue
      }
      const rs = Xs.getBuffer();
      Ys.push(Xs);
      const Es = HB(Xs, xs.type);
      if (!Es) return this.warnOnce(`format:${ds}:${xs.name}`, `${ds}'s ${xs.name} (type ${Xs.type}, size ${Xs.getSize()}) has no WebGPU vertex format`), null;
      const Ns = Xs.getIsInstanced() ? "instance" : "vertex",
        Ks = Xs.byteStride,
        ws = vB(Es),
        Ls = Bs.find((ss => ss.data === rs && ss.stride === Ks && ss.step === Ns && Xs.byteOffset >= ss.base && Xs.byteOffset - ss.base + ws <= Ks));
      Ls ? Ls.attributes.push({
        shaderLocation: qs,
        offset: Xs.byteOffset - Ls.base,
        format: Es
      }) : Bs.push({
        data: rs,
        base: Xs.byteOffset,
        stride: Ks,
        step: Ns,
        attributes: [{
          shaderLocation: qs,
          offset: 0,
          format: Es
        }]
      })
    }
    if (Bs.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${ds}`, `${ds} needs ${Bs.length} vertex buffers`), null;
    let Xs = "";
    for (const qs of Bs) {
      Xs += `${qs.stride}${"instance"===qs.step?"i":"v"}`;
      for (const ss of qs.attributes) Xs += `,${ss.shaderLocation}:${ss.offset}:${ss.format}`;
      Xs += ";"
    }
    let rs = this.layouts.get(Xs);
    rs || (rs = {
      key: Xs,
      buffers: Bs.map((ss => ({
        arrayStride: ss.stride,
        stepMode: ss.step,
        attributes: ss.attributes
      }))),
      instanceEnds: Bs.map((ss => {
        let ds = -1;
        if ("instance" === ss.step)
          for (const xs of ss.attributes) ds = Math.max(ds, xs.offset + vB(xs.format));
        return ds
      }))
    }, this.layouts.set(Xs, rs));
    const Es = Bs.map((ss => ss.base));
    return {
      program: xs,
      sources: Ys,
      layout: rs,
      slotData: Bs.map((ss => ss.data)),
      pM: Es,
      buffers: [],
      offsets: Es,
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

function TB(ss, ds, xs, fs) {
  const Bs = ds.program.program.attributes;
  for (let Gs = 0; Gs < Bs.length; Gs++) {
    if ((Bs[Gs].optional ? null : xs.vertexInput(ss, Bs[Gs].name, fs)) !== ds.sources[Gs]) return !1
  }
  return !0
}
var yB = xs(40271);
const ZB = new yB.kK,
  CB = new yB.kK,
  AB = new yB.Quaternion,
  zB = new Float64Array(3),
  aB = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  lB = new WeakMap,
  oB = new Float64Array(16);

function mB(ss, ds, xs) {
  var fs;
  const Bs = xs.worldMatrix;
  ss.updateFloat3("viewFrom", Bs[12], Bs[13], Bs[14]), ss.updateFloatsFrom("zenithOffset", ds.cameraOffset, 0, 3), ss.updateFloatsFrom("up", ds.up, 0, 3), ds.luminance > 0 && lB.set(ds, ds.luminance);
  const Gs = null !== (fs = lB.get(ds)) && void 0 !== fs ? fs : 0;
  var Ys;
  ss.updateFloat("exposure", Gs), ss.updateFloat("exposureScale", Gs > 0 ? (Ys = Gs, Math.log2(2 / Math.pow(Ys, 4))) : 0), ss.updateFloat("turbidity", ds.turbidity), ss.updateFloat("rayleigh", ds.rayleigh), ss.updateFloat("mieStrength", ds.mieCoefficient), ss.updateFloat("mieFocus", ds.mieDirectionalG), ss.updateFloatsFrom("tint", ds.tint, 0, 3), ss.updateFloat("fogOn", ds.fog && xs.fogEnabled && 0 !== xs.fogMode ? 1 : 0), ss.updateFloat("ditherOn", ds.dithering ? 1 : 0);
  const Xs = ds.sunPosition;
  if (ZB.set(Xs[0], Xs[1], Xs[2]), !ds.useSunPosition) {
    const ss = Math.PI * (ds.inclination - .5),
      xs = 2 * Math.PI * (ds.azimuth - .5);
    ZB.set(ds.distance * Math.cos(xs) * Math.cos(ss), ds.distance * Math.sin(-ss), ds.distance * Math.sin(xs) * Math.cos(ss)), yB.Quaternion.FromUnitVectorsToRef(yB.kK.UpReadOnly, CB.set(ds.up[0], ds.up[1], ds.up[2]), AB), ZB.rotateByQuaternionToRef(AB, ZB)
  }
  ss.updateVector3("sun", ZB), zB[0] = ZB.x, zB[1] = ZB.y, zB[2] = ZB.z;
  const rs = oj(ds, zB, aB);
  ss.updateFloatsFrom("sunDir", rs.sunDir, 0, 3), ss.updateFloat("sunE", rs.sunE), ss.updateFloatsFrom("inScatterR", rs.inScatterR, 0, 3), ss.updateFloatsFrom("inScatterM", rs.inScatterM, 0, 3), ss.updateFloatsFrom("extinctionBeta", rs.extinctionBeta, 0, 3), ss.updateFloat("sunsetMix", rs.sunsetMix), ss.updateFloat("sunDiscE", rs.sunDiscE), ss.updateFloat("mieScale", rs.mieScale), ss.updateFloat("mieBase", rs.mieBase), ss.updateFloat("mieSlope", rs.mieSlope)
}

function IB(ss, ds) {
  const xs = ds.fogEnabled && 0 !== ds.fogMode ? 1 : 0,
    fs = ds.fogColour;
  ss.updateFloat3("fogColour", fs[0] * xs, fs[1] * xs, fs[2] * xs), ss.updateFloatsFrom("skyLightColour", ds.skyLightColour, 0, 3), ss.updateFloatsFrom("ambientLightColour", ds.ambientLightColour, 0, 3);
  const Bs = ds.qBs;
  ss.updateFloat("sunOpacity", Bs[0]), ss.updateFloat("moonOpacity", Bs[1]), ss.updateFloat("starOpacity", Bs[2])
}

function QB(ss, ds) {
  const xs = oB;
  xs[0] = ds.far, xs[5] = ds.far, xs[10] = ds.far, xs[15] = 1;
  const fs = ss.infiniteDistance;
  for (let Bs = 0; Bs < 3; Bs++) xs[12 + Bs] = ss.position[Bs] + (fs ? ds.worldMatrix[12 + Bs] : 0);
  return oB
}
var kB;
const PB = "earth-sky-lut",
  nB = new WeakMap;

function MB(ss) {
  let ds = nB.get(ss);
  if (!ds) {
    const xs = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    ds = {
      view: ss.createTexture({
        label: PB,
        size: [...Dj],
        format: "rgba16float",
        usage: xs
      }).createView(),
      sampler: ss.createSampler({
        label: PB,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, nB.set(ss, ds)
  }
  return ds
}

function tB() {
  const {
    lookup: ss,
    lookupSampler: ds
  } = Zj.w, xs = GPUShaderStage.FRAGMENT;
  return [{
    binding: ss,
    visibility: xs,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: ds,
    visibility: xs,
    sampler: {
      type: "filtering"
    }
  }]
}

function hB(ss) {
  const {
    view: ds,
    sampler: xs
  } = MB(ss), {
    lookup: fs,
    lookupSampler: Bs
  } = Zj.w;
  return [{
    binding: fs,
    resource: ds
  }, {
    binding: Bs,
    resource: xs
  }]
}
const DB = [...new Set((null !== (kB = hJ().match(/\bsky\.\w+/g)) && void 0 !== kB ? kB : []).map((ss => ss.slice(4))))].map((ss => bJ.slots.get(ss)));
class sG {
  constructor(ss, ds) {
    this.device = ss, this.handle = {}, this.drawn = new Float32Array(bJ.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const xs = MB(ss);
    this.target = xs.view, ds.bindEngineTexture(this.handle, xs), this.layout = ss.createBindGroupLayout({
      label: PB,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(ss, ds) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: xs
    } = this;
    if (DB.every((ds => {
        let {
          offset: fs,
          floats: Bs
        } = ds;
        for (let Gs = fs; Gs < fs + Bs; Gs++)
          if (ss[Gs] !== xs[Gs]) return !1;
        return !0
      }))) return;
    let fs = this.groups.get(ds);
    fs || (fs = this.device.createBindGroup({
      label: PB,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: ds
        }
      }]
    }), this.groups.set(ds, fs)), this.pending = {
      data: ss,
      group: fs
    }
  }
  encode(ss) {
    const {
      pending: ds,
      pipeline: xs
    } = this;
    if (!ds || !xs) return;
    this.pending = null, this.drawn.set(ds.data.subarray(0, this.drawn.length));
    const fs = ss.beginRenderPass({
      label: PB,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    fs.setPipeline(xs), fs.setBindGroup(0, ds.group), fs.draw(3), fs.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const ss = this.device.createShaderModule({
      label: PB,
      code: hJ()
    });
    this.device.createRenderPipelineAsync({
      label: PB,
      layout: this.device.createPipelineLayout({
        label: PB,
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
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", ss), qj(this.device, "mesh", PB, ss)
    }))
  }
}
var jG = xs(40737),
  dG = xs(40569);
const xG = new Float64Array(9),
  fG = new Float64Array(3),
  JG = new Float64Array(4);

function BG(ss, ds) {
  return xG[3 * ss] * xG[3 * ds] + xG[3 * ss + 1] * xG[3 * ds + 1] + xG[3 * ss + 2] * xG[3 * ds + 2]
}

function GG(ss, ds, xs) {
  return fG[ss] * fG[ds] - BG(ss, ds) / xs
}

function YG(ss, ds, xs, fs, Bs) {
  const Gs = Math.sqrt(ds * ds - ss * xs),
    Ys = Math.floor((ds - Gs) / xs) - 2,
    Xs = Math.ceil((ds + Gs) / xs) + 2,
    rs = xs > 0 && Ys <= Xs;
  JG[Bs] = rs ? Math.min(Math.max(Ys, 0), fs) : 0, JG[Bs + 1] = rs ? Math.min(Math.max(Xs, 0), fs) : fs
}

function XG(ss, ds, xs, fs, Bs, Gs) {
  ss[4 * ds] = xs, ss[4 * ds + 1] = fs, ss[4 * ds + 2] = Bs, ss[4 * ds + 3] = Gs
}

function rG(ss, ds, xs, fs, Bs) {
  const Gs = ds;
  if (Gs[1] || Gs[3] || Gs[4] || Gs[7] || Gs[12] || Gs[13] || Gs[15] || !(Gs[0] && Gs[5] && Gs[11] && fs > 0 && Bs > 0)) return !1;
  const Ys = 1 / Gs[11],
    Xs = 2 / (Gs[0] * fs),
    rs = -2 / (Gs[5] * Bs),
    Es = -(1 + Gs[8] * Ys) / Gs[0],
    qs = (1 - Gs[9] * Ys) / Gs[5];
  for (let Vs = 0; Vs < 3; Vs++) xG[Vs] = xs[Vs] * Xs, xG[3 + Vs] = xs[4 + Vs] * rs, xG[6 + Vs] = xs[Vs] * Es + xs[4 + Vs] * qs + xs[8 + Vs] * Ys;
  const Ns = BG(2, 2),
    Ks = Math.cos(ss.angle) * Math.sqrt(Ns);
  if (!(Ks > 0)) return !1;
  const ws = ss.uniform,
    Ls = ss.screen;
  Ls[0] = BG(0, 0) / Ns, Ls[1] = 2 * BG(0, 1) / Ns, Ls[2] = BG(1, 1) / Ns, Ls[3] = 2 * BG(0, 2) / Ns, Ls[4] = 2 * BG(1, 2) / Ns;
  for (let Vs = 0; Vs < 3; Vs++) fG[Vs] = (xG[3 * Vs] * ws[0] + xG[3 * Vs + 1] * ws[1] + xG[3 * Vs + 2] * ws[2]) / Ks, Ls[5 + Vs] = fG[Vs];
  return function(ss, ds, xs, fs) {
    const Bs = GG(0, 0, ss),
      Gs = GG(0, 1, ss),
      Ys = GG(1, 1, ss),
      Xs = GG(0, 2, ss),
      rs = GG(1, 2, ss),
      Es = GG(2, 2, ss),
      qs = Bs * Ys - Gs ** 2;
    YG(Ys * Es - rs ** 2, Gs * rs - Xs * Ys, qs, ds, 0), YG(Bs * Es - Xs ** 2, Gs * Xs - Bs * rs, qs, xs, 2);
    const Ns = JG[0],
      Ks = JG[1],
      ws = JG[2],
      Ls = JG[3];
    XG(fs, 0, 0, 0, ds, ws), XG(fs, 1, 0, Ls, ds, xs - Ls), XG(fs, 2, 0, ws, Ns, Ls - ws), XG(fs, 3, Ks, ws, ds - Ks, Ls - ws), XG(fs, 4, Ns, ws, Ks - Ns, Ls - ws)
  }(Ns, fs, Bs, ss.cut), ss.width = fs, ss.height = Bs, !0
}
class EG {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function qG(ss, ds, xs, fs, Bs) {
  const Gs = ss[ds + 12] - xs[0],
    Ys = ss[ds + 13] - xs[1],
    Xs = ss[ds + 14] - xs[2],
    rs = Math.hypot(Gs, Ys, Xs),
    Es = Math.hypot(ss[ds], ss[ds + 1], ss[ds + 2]),
    qs = Math.hypot(ss[ds + 4], ss[ds + 5], ss[ds + 6]);
  return rs > 0 && Es > 0 && qs > 0 && (Bs.angle = Math.atan(Math.hypot(Es, qs) / (2 * rs)) + fs, Bs.pad = fs, Bs.ringTan = 1.6 * Math.min(Es, qs) / (2 * rs), Bs.uniform[0] = Gs / rs, Bs.uniform[1] = Ys / rs, Bs.uniform[2] = Xs / rs, Bs.uniform[3] = Math.cos(Bs.angle), !0)
}

function NG(ss, ds, xs) {
  const fs = Math.min(Math.abs(ss[0]) * ds, Math.abs(ss[5]) * xs) / 2;
  return fs > 0 ? Math.atan(1 / fs) : Math.PI / 2
}

function KG(ss, ds) {
  const xs = ss.angle + ds;
  return ds <= ss.pad && xs < Math.PI / 2 && Math.tan(xs) <= ss.ringTan
}

function wG(ss, ds) {
  const xs = ss.uniform,
    fs = -Math.sin(ss.angle);
  for (let Bs = 8; Bs < 24; Bs += 4)
    if (ds[Bs] * xs[0] + ds[Bs + 1] * xs[1] + ds[Bs + 2] * xs[2] < fs) return !1;
  return !0
}
const LG = (ss, ds) => ({
    srcFactor: ss,
    dstFactor: ds,
    operation: "add"
  }),
  VG = new WeakMap,
  FG = {
    color: JB.color,
    alpha: LG("one", "one-minus-src-alpha")
  };
class iG {
  constructor() {
    this.geometry = (0, dG.j)(function() {
      const ss = (0, jG.f)({
          width: 1,
          height: 1
        }),
        {
          positions: ds,
          normals: xs,
          uvs: fs,
          indices: Bs
        } = ss,
        Gs = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const Ys of [1, 1.6])
        for (let Bs = 0; Bs < 4; Bs++) ds.push(ss.positions[3 * Bs] * Ys, ss.positions[3 * Bs + 1] * Ys, 0), xs.push(0, 0, -1), fs.push((ss.uvs[2 * Bs] - .5) * Ys + .5, (ss.uvs[2 * Bs + 1] - .5) * Ys + .5), Gs.push(1, 1, 1, 0);
      for (let Ys = 0; Ys < 4; Ys++) {
        const ss = (Ys + 1) % 4;
        Bs.push(4 + Ys, 8 + Ys, 8 + ss, 4 + Ys, 8 + ss, 4 + ss)
      }
      return {
        positions: ds,
        normals: xs,
        uvs: fs,
        indices: Bs,
        named: {
          color: Gs
        }
      }
    }()), this.cone = new EG, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new EG, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  RN(ss, ds, xs) {
    this.projection.set(xs.projectionMatrix);
    const fs = NG(xs.projectionMatrix, xs.renderWidth, xs.renderHeight),
      Bs = this.eye;
    for (let Ys = 0; Ys < 3; Ys++) Bs[Ys] = xs.worldMatrix[12 + Ys];
    this.width = xs.renderWidth, this.height = xs.renderHeight, this.sighted = null;
    let Gs = null;
    for (const Ys of ss) {
      const ss = Ys.material.model,
        Xs = Ys.slotOffset / 4,
        rs = this.spare;
      if (null !== ss && void 0 !== ss && ss.skyBody && ss.alpha * ds[Xs + 16] > 0 && (this.sighted ??= Ys, qG(ds, Xs, Bs, fs, rs) && wG(rs, xs.frustum) && KG(rs, fs))) {
        if (Gs) return null;
        Gs = Ys, this.spare = this.cone, this.cone = rs, this.opaque = ss.alpha * ds[Xs + 16] >= 1
      }
    }
    return Gs && rG(this.cone, xs.projectionMatrix, xs.worldMatrix, xs.renderWidth, xs.renderHeight) ? Gs : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(ss, ds, xs) {
    const fs = this.madeOf;
    return fs[0] === ss && fs[1] === ds && fs[2] === xs.program && fs[3] === xs.state || (fs.splice(0, 4, ss, ds, xs.program, xs.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(ss, ds) {
    (this.building ? ds && this.complete : this.warmOn.has(ss)) ? this.warmOn.add(ss): (this.warmOn.delete(ss), this.cold = !0)
  }
  secondKey(ss) {
    let ds = this.secondKeys.get(ss);
    return ds || (ds = {}, this.secondKeys.set(ss, ds)), ds
  }
  warm(ss) {
    for (const ds of ss) this.warmDraw(ds)
  }
  warmDraw(ss) {
    let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    ss ? ds.push(ss) : this.complete = !1
  }
  set(ss, ds, xs, fs, Bs, Gs, Ys) {
    for (const Xs of ss) Xs === Bs ? this.list.push(Gs, Ys) : this.list.push(Xs === ss[0] ? ds : Xs === xs ? fs : Xs);
    this.twins.set(ds, ss[0]), this.needs.push(ds, ss[0]), fs && (this.twins.set(fs, xs), this.needs.push(fs, xs)), this.needs.push(Gs, Ys)
  }
  setNight(ss, ds, xs, fs) {
    this.list.push(ss[0], fs, ds);
    for (const Bs of ss) Bs !== ss[0] && Bs !== ds && Bs !== xs && this.list.push(Bs);
    this.needs.push(ss[0], ds, fs)
  }
  draw(ss, ds) {
    if (0 === this.twins.size) return ds(this.list);
    const {
      cut: xs,
      width: fs,
      height: Bs
    } = this.cone, Gs = this.one;
    let Ys = 0;
    for (const Xs of this.list) {
      const rs = this.twins.get(Xs);
      if (Gs[0] = Xs, rs) {
        for (let fs = 0; fs < xs.length; fs += 4) xs[fs + 2] > 0 && xs[fs + 3] > 0 && (ss.setScissorRect(xs[fs], xs[fs + 1], xs[fs + 2], xs[fs + 3]), Gs[0] = fs < 16 ? rs : Xs, Ys += ds(Gs));
        ss.setScissorRect(0, 0, fs, Bs)
      } else Ys += ds(Gs)
    }
    return Ys
  }
  fits(ss) {
    const {
      targetWidth: ds,
      targetHeight: xs
    } = ss;
    return ds === this.cone.width && xs === this.cone.height && KG(this.cone, NG(this.projection, ds, xs))
  }
  aheadOn(ss) {
    return this.ahead && ss.targetWidth === this.width && ss.targetHeight === this.height
  }
}
class OG {
  constructor(ss, ds) {
    this.device = ss, this.resources = ds, this.version = 0, this.data = new Float32Array(Xd.floats), this.ubo = new SB(Xd.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(ss, ds, xs, fs) {
    var Bs;
    if (! function(ss) {
        return !!ss && xd.e.some((ds => {
          var xs;
          return !(null === (xs = (0, Cj.d)(ss.defineFor(ds))) || void 0 === xs || !xs.sky)
        }))
      }(fs)) return;
    const Gs = this.ubo;
    let Ys = Ed;
    ds && (mB(Gs, ds, ss), IB(Gs, ss), Gs.updateFloat4("fogInfos", ss.fogMode, ss.fogStart, ss.fogEnd, ss.fogDensity), Gs.updateFloatsFrom("boxCentre", QB(ds, ss), 12, 3), Gs.updateFloat("boxHalf", ss.far / 2), Ys = qd);
    let Xs = null;
    !ds && xs && (Xs = this.resources.boundTexture(xs), Xs && (Gs.updateMatrixFloats("cubeMatrix", xs.matrix), Gs.updateFloat("cubeLevel", xs.level), Gs.updateFloat("cubeOppositeZ", xs.invertZ ? 1 : 0), Gs.updateFloat("cubeLuminance", "cube" === xs.source.kind && xs.source.luminance ? 1 : 0), Ys = Nd)), Gs.updateFloatsFrom("clear", ss.clearColour, 0, 3), Gs.updateFloat("kind", Ys), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (Bs = Xs) && void 0 !== Bs ? Bs : this.standInCube())
  }
  entries() {
    var ss;
    const ds = Zj.w,
      xs = null !== (ss = this.cube) && void 0 !== ss ? ss : this.standInCube();
    return [{
      binding: ds.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: ds.cube,
      resource: xs.view
    }, {
      binding: ds.sampler,
      resource: xs.sampler
    }, ...hB(this.device)]
  }
  bindCube(ss) {
    var ds;
    (null === (ds = this.cube) || void 0 === ds ? void 0 : ds.view) === ss.view && this.cube.sampler === ss.sampler || (this.cube = ss, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * Xd.floats,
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
var pG = xs(42078);
const uG = new WeakMap,
  gG = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  eG = new WeakMap;

function RG(ss) {
  let ds = eG.get(ss);
  if (!ds) {
    const xs = Zj.r,
      fs = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      Bs = ss.createTexture({
        label: "shader-pack-noise",
        size: [xs, xs],
        format: "rgba8unorm",
        usage: fs
      });
    ss.queue.writeTexture({
      texture: Bs
    }, (0, Zj.N)(), {
      bytesPerRow: 4 * xs
    }, [xs, xs]);
    const Gs = ss.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    ds = {
      view: Bs.createView(),
      sampler: Gs
    }, eG.set(ss, ds)
  }
  return ds
}
const SG = {
  tile: new WeakMap,
  reach: new WeakMap
};

function bG(ss, ds) {
  let xs = SG[ds].get(ss);
  if (!xs) {
    const fs = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [Bs, Gs] = "tile" === ds ? ["sky-cells", "r32float"] : ["sky-cell-reach", pG.g.reach.format];
    xs = ss.createTexture({
      label: Bs,
      size: [pG.g.size, pG.g.size],
      format: Gs,
      usage: fs
    }).createView(), SG[ds].set(ss, xs)
  }
  return xs
}

function WG(ss) {
  return bG(ss, "tile")
}

function cG(ss) {
  return bG(ss, "reach")
}

function HG(ss) {
  return `${ss.depth?"-depth":""}${ss.sunShadow?"-shadow":""}${ss.shadowMask?"-mask":""}${ss.sky?"-sky":""}${ss.noise?"-noise":""}${ss.cells?"-cells":""}${"reach"===ss.cells?"-reach":""}`
}

function vG(ss) {
  let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${ss.depth||ds&&ss.shadowMask?"terrain-":""}shader-pack-inputs${HG(ss)}`
}

function UG(ss, ds) {
  let xs = uG.get(ss);
  xs || (xs = new Map, uG.set(ss, xs));
  const fs = HG(ds);
  let Bs = xs.get(fs);
  if (!Bs) {
    const Gs = [{
      binding: Zj.b,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: Zj.e
      }
    }, {
      binding: Zj.G,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (ds.depth && Gs.push({
        binding: Zj.s,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), ds.sunShadow && Gs.push(... function() {
        const ss = GPUShaderStage.FRAGMENT,
          ds = Zj.z;
        return [{
          binding: ds.uniform,
          visibility: ss,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: ds.YN,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ds.special,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ds.volume,
          visibility: ss,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: ds.sampler,
          visibility: ss,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: ds.entities,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ds.entityGrids,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), ds.shadowMask && Gs.push({
        binding: Zj.D,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), ds.sky && Gs.push(... function() {
        const ss = GPUShaderStage.FRAGMENT,
          ds = Zj.w;
        return [{
          binding: ds.uniform,
          visibility: ss,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * Xd.floats
          }
        }, {
          binding: ds.cube,
          visibility: ss,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: ds.sampler,
          visibility: ss,
          sampler: {
            type: "filtering"
          }
        }, ...tB()]
      }()), ds.noise && Gs.push(... function() {
        const ss = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: Zj.o.texture,
          visibility: ss,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: Zj.o.sampler,
          visibility: ss,
          sampler: {
            type: "filtering"
          }
        }]
      }()), ds.cells) {
      const ss = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      Gs.push({
        binding: pG.g.texture,
        visibility: ss,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === ds.cells && Gs.push({
        binding: pG.g.reach.texture,
        visibility: ss,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    Bs = ss.createBindGroupLayout({
      label: vG(ds),
      entries: Gs
    }), xs.set(fs, Bs)
  }
  return Bs
}

function TG(ss) {
  return UG(ss, gG)
}

function yG(ss, ds) {
  if (!ds) return !1;
  const xs = (0, Cj.d)(ss);
  return !!xs && ox(xs, ds)
}

function ZG(ss) {
  var ds;
  return !(null === (ds = (0, Cj.d)(ss)) || void 0 === ds || !ds.sky)
}

function CG(ss) {
  var ds;
  return !(null === (ds = (0, Cj.d)(ss)) || void 0 === ds || !ds.noise)
}

function AG(ss) {
  const ds = (0, Cj.d)(ss);
  return null !== ds && void 0 !== ds && ds.skyCellReach ? "reach" : !(null === ds || void 0 === ds || !ds.skyCells) && "tile"
}

function zG(ss, ds) {
  let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!Of(ds)) return [];
  return [UG(ss, {
    depth: qf(ds.packVariant),
    sunShadow: yG(ds.packVariant, xs),
    shadowMask: fs,
    sky: ZG(ds.packVariant),
    noise: CG(ds.packVariant),
    cells: AG(ds.packVariant)
  })]
}
class aG {
  constructor(ss, ds) {
    let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = ss, this.sunShadow = xs, this.sky = fs, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(Zj.e), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = ss.createBuffer({
      label: "shader-pack-inputs",
      size: Zj.e,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const Bs = (0, Zj.H)(ds);
    this.textures = ss.createBuffer({
      label: "shader-pack-textures",
      size: Bs.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), ss.queue.writeBuffer(this.textures, 0, Bs), this.bindGroup = ss.createBindGroup({
      label: "shader-pack-inputs",
      layout: TG(ss),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: Zj.b,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: Zj.G,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(ss, ds, xs) {
    (0, Zj.R)(this.data, {
      seconds: ss.seconds(),
      lit: xs,
      renderOffset: ss.renderOffset(),
      sunDirection: ss.sunDirection(),
      eyePosition: ds,
      shadowDirection: ss.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(ss, ds) {
    var xs;
    let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      Bs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      Gs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const Xs = ds ? this.sunShadow : null;
    if ((ds || fs) && !Xs) throw new Error("A shader pack program binds sun shadows on a page without them");
    const rs = Bs ? this.sky : null;
    if (Bs && !rs) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!ss && !Xs && !rs && !Gs && !Ys) return this.bindGroup;
    ss && this.depthView !== ss && (this.depthView = ss, this.forgetGroups((ss => ss.depth))), fs && this.maskView !== fs && (this.maskView = fs, this.forgetGroups((ss => !!ss.shadowMask))), rs && this.skyVersion !== rs.version && (this.skyVersion = rs.version, this.forgetGroups((ss => !!ss.sky)));
    const Es = (ss ? 1 : 0) | (Xs ? 2 : 0) | (fs ? 4 : 0) | (rs ? 8 : 0) | (Gs ? 16 : 0) | (Ys ? 32 : 0) | ("reach" === Ys ? 64 : 0);
    let qs = null === (xs = this.partsBindGroups[Es]) || void 0 === xs ? void 0 : xs.group;
    if (!qs) {
      const ds = {
          depth: !!ss,
          sunShadow: !!Xs,
          shadowMask: !!fs,
          sky: Bs,
          noise: Gs,
          cells: Ys
        },
        xs = this.entries();
      if (ss && xs.push({
          binding: Zj.s,
          resource: ss
        }), Xs && xs.push(...Xs.entries()), fs && xs.push({
          binding: Zj.D,
          resource: fs
        }), rs && xs.push(...rs.entries()), Gs) {
        const {
          view: ss,
          sampler: ds
        } = RG(this.device);
        xs.push({
          binding: Zj.o.texture,
          resource: ss
        }, {
          binding: Zj.o.sampler,
          resource: ds
        })
      }
      Ys && xs.push({
        binding: pG.g.texture,
        resource: WG(this.device)
      }), "reach" === Ys && xs.push({
        binding: pG.g.reach.texture,
        resource: cG(this.device)
      }), qs = this.device.createBindGroup({
        label: vG(ds, !0),
        layout: UG(this.device, ds),
        entries: xs
      }), this.partsBindGroups[Es] = {
        parts: ds,
        group: qs
      }
    }
    return qs
  }
  forgetGroups(ss) {
    for (const [ds, xs] of this.partsBindGroups.entries()) xs && ss(xs.parts) && (this.partsBindGroups[ds] = void 0)
  }
  bind(ss, ds) {
    let xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    ss.setBindGroup(Zj.d, this.bindGroupFor(ds, xs, fs, Bs, Gs, Ys))
  }
}
const lG = {
  name: "earthSky",
  uniqueId: -1
};
class oG {
  constructor(ss, ds, xs) {
    this.meshes = ss, this.device = ds, this.resources = xs, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new iG, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0
  }
  packSkyProgram() {
    const ss = this.skyPackVariant,
      ds = dB(ss),
      xs = this.meshes.programOnce(ds, ds, {
        ...gG,
        noise: CG(ss),
        cells: AG(ss)
      }, "the shader pack's sky program, so the sky draws without the pack", (() => xB(ss)));
    return xs && !xs.failed ? xs : this.plainEarthSky(!1)
  }
  plainEarthSky(ss) {
    return ss ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", xB(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", xB(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const ss = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(dB(this.skyPackVariant));
    return ss && !ss.failed ? ss.key : "earthSky"
  }
  pushEarthSky(ss, ds) {
    this.earthSkyLut ??= new sG(this.device, this.resources);
    const xs = this.meshes.lists.skyDraws[0],
      fs = xs && function(ss) {
        var ds;
        const xs = ss.material.model,
          fs = null === xs || void 0 === xs ? void 0 : xs.reflectionTexture,
          Bs = null === (ds = ss.unit) || void 0 === ds ? void 0 : ds.owner;
        if (null === xs || void 0 === xs || !xs.stars || !fs || "cube" !== fs.source.kind || !fs.source.luminance || fs.invertZ || !Bs) return !1;
        return function(ss) {
          for (let ds = 0; ds < 16; ds++)
            if (ss[ds] !== (ds % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(fs.matrix) && Bs.infiniteDistance && function(ss) {
          const ds = ss[0];
          return ds > 0 && ss[5] === ds && ss[10] === ds && 0 === ss[1] && 0 === ss[2] && 0 === ss[4] && 0 === ss[6] && 0 === ss[8] && 0 === ss[9]
        }(Bs.getWorldMatrix().m) && !(xs.fogEnabled && Bs.applyFog)
      }(xs) ? xs : null;
    let Bs = null;
    if (fs) {
      const ss = fs.material.model.reflectionTexture;
      Bs = this.starsAt ??= {
        cube: ss,
        brightness: 0
      }, Bs.cube = ss, Bs.brightness = function(ss, ds) {
        var xs, fs;
        const Bs = ss.material.model;
        return Bs.reflectionTexture.level * ds * Bs.alpha * (null !== (xs = null === (fs = ss.unit) || void 0 === fs ? void 0 : fs.owner.visibility) && void 0 !== xs ? xs : 1)
      }(fs, ds)
    }
    if (0 !== this.skyPackVariant) return void this.pushPackSky(ss, fs, Bs);
    const Gs = !!Bs && Bs.brightness > 0,
      Ys = this.earthSkyDraw(this.plainEarthSky(Gs), ss, Bs);
    if (!Ys) return;
    this.placeEarthSky(Ys, ss);
    const Xs = this.meshes.compiling > 0 || !Ys.inputs.pipeline;
    !Gs && Xs ? this.standIn(Ys, this.plainEarthSky(!0), ss, Bs) : Xs && this.earthSkyStarless && this.standIn(Ys, this.earthSkyStarless, ss, null), fs && this.meshes.lists.skyDraws.shift(), Ys.warms = fs, this.meshes.lists.skyDraws.unshift(Ys)
  }
  pushPackSky(ss, ds, xs) {
    const fs = this.packSkyProgram(),
      Bs = fs.program.material.slots.has(cJ),
      Gs = ds && xs.brightness > 0 && Bs ? this.starsProgram(!1) : null,
      Ys = Gs && this.earthSkyDraw(Gs, ss, xs),
      Xs = this.earthSkyDraw(fs, ss, null);
    if (!Xs) return;
    this.placeEarthSky(Xs, ss);
    const rs = Ys && this.earthSkyDraw(fs, ss, null, !0);
    rs && (rs.slotOffset = Ys.slotOffset = Xs.slotOffset, rs.whileCompiling = Xs, rs.needs = Ys, Ys.whileCompiling = ds, Ys.needs = rs, this.meshes.lists.skyDraws[0] = Ys), this.meshes.lists.skyDraws.unshift(rs || Xs), Bs && this.pushSkyBodyCover(ss, fs, rs ? Ys : null, xs)
  }
  pushSkyBodyCover(ss, ds, xs, fs) {
    const Bs = this.skyBodyCover,
      Gs = this.meshes.lists.skyDraws,
      Ys = Bs.RN(Gs, this.meshes.meshSlots.data, this.meshes.view),
      Xs = Bs.sighted;
    if (!Xs && !fs) return;
    if (this.coverProgram(ds), !Ys) {
      if (Xs && (Bs.ahead = !0, Bs.warming("ahead", ds, Xs))) {
        if (Bs.warmDraw(this.bodyCoverDraw(Xs, Xs.program, 2)), this.ringedProgram(Xs)) {
          const Gs = this.coverDraws(ss, ds, xs, fs, Xs);
          Bs.warm(xs ? Gs : [Gs[0], Gs[2], Gs[3]]), this.warmCoverGate(ss, ds, xs)
        }
        xs || this.warmDusk(ss, ds)
      }
      return
    }
    const rs = null !== xs && Bs.opaque,
      Es = Bs.warming(rs ? "once" : xs ? "pass" : "day", ds, Ys);
    if (rs) {
      const Xs = this.bodyCoverDraw(Ys, Ys.program, 2);
      return void(Xs && (Xs.count = 6, Bs.setNight(Gs, xs, Ys, Xs), Es && this.ringedProgram(Ys) && (Bs.warm(this.coverDraws(ss, ds, xs, fs, Ys)), this.warmCoverGate(ss, ds, xs))))
    }
    const qs = this.coverDraws(ss, ds, xs, fs, Ys),
      Ns = qs[0],
      Ks = qs[1],
      ws = qs[2],
      Ls = qs[3];
    Ns && ws && Ls && (Ks || !xs) && (Ns.slotOffset = Gs[0].slotOffset, Ks && (Ks.slotOffset = Ns.slotOffset), Bs.set(Gs, Ns, xs, Ks, Ys, ws, Ls), Es && (Bs.warmDraw(this.bodyCoverDraw(Ys, Ys.program, 2)), this.warmCoverGate(ss, ds, xs))), Es && !xs && (Bs.ahead ||= !this.ringedProgram(Ys), this.warmDusk(ss, ds))
  }
  warmCoverGate(ss, ds, xs) {
    const fs = this.coverProgram(ds);
    this.skyBodyCover.warmDraw(fs && this.earthSkyDraw(fs, ss, null, null === xs, this.skyBodyCover.cone.screen))
  }
  warmDusk(ss, ds) {
    const xs = this.skyBodyCover;
    xs.warmDraw(this.earthSkyDraw(this.starsProgram(!1), ss, null), xs.dusk), xs.warmDraw(this.earthSkyDraw(this.starsProgram(!0), ss, null, !1, xs.cone.screen), xs.dusk), xs.warmDraw(this.earthSkyDraw(ds, ss, null, !0), xs.dusk)
  }
  coverDraws(ss, ds, xs, fs, Bs) {
    const Gs = this.coverProgram(ds),
      Ys = this.skyBodyCover.cone.screen,
      Xs = this.coverMade;
    Xs[0] = Gs && this.earthSkyDraw(Gs, ss, null, null !== xs, Ys), Xs[1] = xs && this.earthSkyDraw(this.starsProgram(!0), ss, fs, !1, Ys);
    const rs = this.ringedProgram(Bs);
    return Xs[2] = rs && this.bodyCoverDraw(Bs, rs, 0), Xs[3] = rs && Xs[2] && this.bodyCoverDraw(Bs, rs, 1), Xs
  }
  coverProgram(ss) {
    var ds;
    if ((null === (ds = this.covered) || void 0 === ds ? void 0 : ds[0]) !== ss) {
      const ds = this.meshes.programOnce(`${ss.key}-cover`, `${ss.key}-cover`, ss.packParts, "the sky's cover of the sun and moon", (() => xB(this.skyPackVariant, {
        cover: !0
      })));
      this.covered = [ss, ds], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(ss) {
    return ss ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", fB(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", fB(), "earthSky")
  }
  ringedProgram(ss) {
    const ds = this.ringedPrograms.get(ss.program);
    if (void 0 !== ds) return ds;
    const xs = this.meshes.drawDefines.drawStates.get(ss.unit);
    if (!xs) return null;
    const fs = xs.defines,
      Bs = {
        ...fs,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      Gs = fs.ALPHABLEND && !(fs.ALPHATEST || fs.VERTEXCOLOR || fs.INSTANCES || fs.PREMULTIPLYALPHA) ? this.meshes.programWithModel(xs.model, Bs, wB(KB(Bs))) : null;
    return this.ringedPrograms.set(ss.program, Gs), Gs
  }
  bodyCoverDraw(ss, ds, xs) {
    const fs = this.skyBodyCover.geometry,
      Bs = ss.material.model,
      Gs = this.meshes.modelInstance(Bs, ds),
      Ys = Gs.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(ss.unit.owner.x_(), Gs, Bs, this.meshes.view),
      Xs = 1 === xs ? this.skyBodyCover.secondKey(Gs) : Gs,
      rs = this.meshes.bindMaterial(Gs, Ys) && this.meshes.vertexInputs(Xs, fs, "skyBodyCover", ds, fs),
      Es = this.resources.modelIndex(fs),
      qs = this.resources.gpuBuffer(Es);
    if (!rs || !qs) return null;
    const Ns = this.meshes.makeDraw(ds, rs, function(ss) {
      let ds = VG.get(ss);
      if (!ds) {
        const xs = LG("dst-alpha", "one-minus-dst-alpha");
        ds = [{
          ...ss,
          key: `${ss.key}|cover-body1`,
          blend: LG("zero", "one"),
          blendAlpha: LG("zero", "src-alpha")
        }, {
          ...ss,
          key: `${ss.key}|cover-body2`,
          blend: xs,
          blendAlpha: LG("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...ss,
          key: `${ss.key}|cover-night`,
          blend: xs,
          blendAlpha: LG("zero", "zero"),
          canvasAlphaOne: !0
        }], VG.set(ss, ds)
      }
      return ds
    }(ss.state)[xs], Gs, 1);
    return Ns.indexBuffer = qs, Ns.indexFormat = this.resources.indexFormat(Es), Ns.count = 30, Ns.slotOffset = ss.slotOffset, Ns
  }
  placeEarthSky(ss, ds) {
    this.earthSkyLut.update(ss.material.data, ss.material.buffer);
    const xs = QB(ds, this.meshes.view);
    ss.slotOffset = this.meshes.writeMeshSlot(xs, 1), ss.whileCompiling = null, ss.warms = null
  }
  standIn(ss, ds, xs, fs) {
    const Bs = ds === ss.program ? null : this.earthSkyDraw(ds, xs, fs);
    Bs && (Bs.slotOffset = ss.slotOffset, Bs.whileCompiling = Bs.needs = Bs.warms = null, ss.whileCompiling = Bs)
  }
  earthSkyDraw(ss, ds, xs) {
    let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const Gs = fs ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let Ys = Gs.get(ss);
    Ys || (Ys = this.meshes.newMaterialInstance(lG, null, ss), Ys.ubo.setTexture(nJ.name, this.earthSkyLut.handle), Gs.set(ss, Ys)), mB(Ys.ubo, ds, this.meshes.view), Bs && Ys.ubo.updateFloatsFrom(UJ, Bs, 0, 8), "earthSky" === ss.kind ? (Ys.ubo.updateFloat("stars", xs ? xs.brightness : 0), Ys.ubo.setTexture(SJ.name, xs ? xs.cube : this.noStarsCube())) : (IB(Ys.ubo, this.meshes.view), Ys.ubo.updateFloat(cJ, fs ? 1 : 0));
    const Xs = this.meshes.vertexInputs(Ys, lG, "earthSky", ss, null);
    if (ss.failed || !Xs || !this.meshes.bindMaterial(Ys, !1)) return null;
    let rs = Xs.state;
    if (!rs)
      if (rs = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), ss === this.earthSkyStarsOnly || ss === this.earthSkyStarsCover) {
        const {
          color: ds,
          alpha: xs
        } = ss === this.earthSkyStarsOnly ? JB : FG;
        rs = {
          ...rs,
          key: `${rs.key}|stars`,
          blend: ds,
          blendAlpha: xs
        }
      } else fs && (rs = {
        ...rs,
        key: `${rs.key}|open`,
        gateOpen: !0
      });
    const Es = this.meshes.makeDraw(ss, Xs, rs, Ys, 1);
    return Es.count = uJ.length, Es
  }
  noStarsCube() {
    if (!this.noStars) {
      const ss = "earth-sky-no-stars",
        ds = this.device.createTexture({
          label: ss,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: ds.createView({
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
const mG = "sky-cells",
  IG = new WeakMap;

function QG(ss, ds) {
  return ss.createBindGroupLayout({
    label: mG,
    entries: ds
  })
}
class kG {
  constructor(ss) {
    this.device = ss, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const ds = GPUShaderStage.COMPUTE,
      {
        out: xs
      } = pG.g.bindings,
      fs = QG(ss, [{
        binding: xs,
        visibility: ds,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      Bs = QG(ss, [{
        binding: Zj.b,
        visibility: ds,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: Zj.o.texture,
        visibility: ds,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: Zj.o.sampler,
        visibility: ds,
        sampler: {
          type: "filtering"
        }
      }]),
      Gs = QG(ss, []);
    this.layout = ss.createPipelineLayout({
      label: mG,
      bindGroupLayouts: [fs, Gs, Gs, Bs]
    });
    const Ys = ss.createBuffer({
        label: mG,
        size: Zj.e,
        usage: GPUBufferUsage.UNIFORM
      }),
      Xs = RG(ss);
    this.groups = {
      own: ss.createBindGroup({
        label: mG,
        layout: fs,
        entries: [{
          binding: xs,
          resource: WG(ss)
        }]
      }),
      empty: ss.createBindGroup({
        label: mG,
        layout: Gs,
        entries: []
      }),
      pack: ss.createBindGroup({
        label: mG,
        layout: Bs,
        entries: [{
          binding: Zj.b,
          resource: {
            buffer: Ys
          }
        }, {
          binding: Zj.o.texture,
          resource: Xs.view
        }, {
          binding: Zj.o.sampler,
          resource: Xs.sampler
        }]
      })
    }
  }
  update(ss) {
    var ds, xs;
    const fs = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.skyCellsCodeId()) && void 0 !== ds ? ds : 0;
    this.readsReach = 0 !== fs && !0 === (null === ss || void 0 === ss ? void 0 : ss.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), fs !== this.codeId && (this.codeId = fs, this.pipeline = null, this.failed = !1, 0 === fs || this.baked || this.build(fs));
    const Bs = this.baked ? null : this.pipeline;
    (Bs || (this.baked || this.failed) && this.reachDue && null !== (xs = this.reach) && void 0 !== xs && xs.pipeline) && this.submit(Bs), IG.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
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
    var ds;
    const {
      own: xs,
      empty: fs,
      pack: Bs
    } = this.groups, Gs = this.device.createCommandEncoder({
      label: mG
    }), Ys = Gs.beginComputePass({
      label: mG
    });
    ss && (Ys.setPipeline(ss), Ys.setBindGroup(0, xs), Ys.setBindGroup(1, fs), Ys.setBindGroup(2, fs), Ys.setBindGroup(Zj.d, Bs), Ys.dispatchWorkgroups(pG.g.workgroups, pG.g.workgroups), this.tile = this.codeId);
    const Xs = this.reachDue ? null === (ds = this.reach) || void 0 === ds ? void 0 : ds.pipeline : null;
    Xs && (Ys.setPipeline(Xs), Ys.setBindGroup(0, this.reach.group), Ys.dispatchWorkgroups(pG.g.reach.workgroups, pG.g.reach.workgroups), this.reached = this.tile), Ys.end(), this.device.queue.submit([Gs.finish()])
  }
  build(ss) {
    const ds = (0, Cj.d)(ss).code,
      xs = this.device.createShaderModule({
        label: mG,
        code: (0, Zj.L)() + ds + pG.e
      }),
      fs = pG.g.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${mG}-${fs}`,
      layout: this.layout,
      compute: {
        module: xs,
        entryPoint: fs
      }
    }).then((ds => {
      this.codeId === ss && (this.pipeline = ds)
    }), (ds => {
      this.codeId === ss && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", ds), qj(this.device, "mesh", mG, ds))
    }))
  }
  buildReach() {
    const {
      bindings: ss,
      entry: ds
    } = pG.g.reach, xs = GPUShaderStage.COMPUTE, fs = QG(this.device, [{
      binding: ss.values,
      visibility: xs,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: ss.out,
      visibility: xs,
      storageTexture: {
        access: "write-only",
        format: pG.g.reach.format
      }
    }]), Bs = [{
      binding: ss.values,
      resource: WG(this.device)
    }, {
      binding: ss.out,
      resource: cG(this.device)
    }], Gs = {
      group: this.device.createBindGroup({
        label: mG,
        layout: fs,
        entries: Bs
      }),
      pipeline: null,
      failed: !1
    }, Ys = this.device.createShaderModule({
      label: `${mG}-reach`,
      code: pG.f
    }), Xs = this.device.createPipelineLayout({
      label: `${mG}-reach`,
      bindGroupLayouts: [fs]
    });
    return this.device.createComputePipelineAsync({
      label: `${mG}-${ds}`,
      layout: Xs,
      compute: {
        module: Ys,
        entryPoint: ds
      }
    }).then((ss => {
      Gs.pipeline = ss
    }), (ss => {
      Gs.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", ss), qj(this.device, "mesh", `${mG}-reach`, ss)
    })), Gs
  }
}
const PG = 64;
class nG {
  constructor(ss, ds, xs, fs) {
    this.device = ss, this.layout = ds, this.frameBuffer = xs, this.label = fs, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(ss) {
    if (ss * PG <= this.data.length) return !1;
    let ds = 2 * this.data.length;
    for (; ss * PG > ds;) ds *= 2;
    const xs = new Float32Array(ds);
    return xs.set(this.data), this.data = xs, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(ss, ds, xs) {
    let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const Bs = this.data,
      Gs = ss * PG;
    let Ys = Bs[Gs + 16] !== xs;
    for (let Xs = 0; Xs < 16 && !Ys; Xs++) Ys = Bs[Gs + Xs] !== ds[fs + Xs];
    if (Ys) {
      for (let ss = 0; ss < 16; ss++) Bs[Gs + ss] = ds[fs + ss];
      Bs[Gs + 16] = xs
    }
    return Ys
  }
  upload(ss, ds) {
    this.device.queue.writeBuffer(this.buffer, ss * tf, this.data, ss * PG, (ds - ss) * PG)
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

function MG(ss) {
  return ss.gpu[cs.h.lite] ??= ss.materials.map(((ds, xs) => ({
    parts: ss,
    range: xs,
    owner: ss.owner
  })))
}

function tG(ss) {
  var ds, xs, fs;
  return null !== (ds = null !== (xs = null === (fs = ss.parts.materials[ss.range]) || void 0 === fs ? void 0 : fs.mirror) && void 0 !== xs ? xs : ss.owner.material) && void 0 !== ds ? ds : null
}
const hG = ["opaque", "alphaTest", "transparent", "text"];

function DG(ss) {
  for (const ds of hG) ss[ds].units.length = 0, ss[ds].rows.length = 0
}
class sY {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, Tj.c)("Lite: ")
  }
  attach(ss, ds) {
    this.model = ss, this.mirror = ds
  }
  get worlds() {
    return this.model.nodes.mE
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
    for (const [ds, xs] of this.groups)
      for (const fs of hG)
        for (const Bs of xs[fs].units) ss(Bs.owner, "text" === fs ? "transparent" : fs, ds)
  }
  select(ss, ds) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(DG);
    const {
      model: xs,
      mirror: fs
    } = this;
    if (!xs || !fs || !ss) return;
    this.rows.length < xs.nodes.capacity && (this.rows = new Int32Array(xs.nodes.capacity));
    const Bs = this.rows,
      Gs = xs.meshes;
    for (let Xs = 0; Xs < Gs.looseCount; Xs++) {
      const ss = Gs.loose[Xs],
        xs = fs.nodes[ss];
      xs && !xs.isBlocked && xs.isEnabled() && !xs.yE.hasAZeroComponent && Gs.selects(ss, ds.frustum) && (this.activate(xs, ss), this.selectedCount++)
    }
    const Ys = Gs.selectTextPlanes(ds.frustum, Bs);
    for (let Xs = 0; Xs < Ys; Xs++) {
      const ds = Bs[Xs],
        Gs = fs.nodes[ds],
        Ys = xs.meshes.parts[ds];
      if (!Gs.isVisible || !(Gs.visibility > 0) || 0 === (Gs.layerMask & ss.layerMask) || !Ys) continue;
      const rs = this.groupOf(xs.meshes.layer[ds]).text;
      for (const ss of MG(Ys)) rs.units.push(ss), rs.rows.push(ds);
      this.selectedCount++
    }
  }
  instanceBatch(ss) {
    const ds = this.batchOf(ss);
    return ds.dispatched || (ds.dispatched = ds.renderSelf = !0, ds.row = this.rowOf(ss)), ds
  }
  rowOf(ss) {
    return ss.row
  }
  activate(ss, ds) {
    if (!ss.J_) {
      const xs = ss;
      if (xs.LEs) {
        const ss = this.batchOf(xs);
        ss.dispatched = !0, ss.renderSelf = !0, ss.row = ds
      }
      return void this.dispatch(xs, ds, ds)
    }
    const xs = ss,
      fs = xs.VEs;
    if (fs._getWorldMatrixDeterminant() >= 0 !== xs._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${fs.name}`, `A mirrored InstancedMesh of ${fs.name} is not drawn yet`);
    const Bs = this.batchOf(fs);
    Bs.instances.push(xs), Bs.rows.push(ds), Bs.dispatched || (Bs.dispatched = !0, this.dispatch(fs, ds, this.rowOf(fs)))
  }
  batchOf(ss) {
    let ds = this.batches.get(ss);
    return ds || (ds = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(ss, ds)), ds.frame !== this.frame && (ds.frame = this.frame, ds.dispatched = !1, ds.renderSelf = !1, ds.instances.length = 0, ds.rows.length = 0), ds
  }
  dispatch(ss, ds, xs) {
    const {
      layer: fs,
      parts: Bs
    } = this.model.meshes;
    if (!Bs[ds]) return;
    const Gs = this.groupOf(fs[ds]),
      Ys = ss;
    for (const Xs of MG(Bs[ds])) {
      const ss = tG(Xs);
      if (!ss) continue;
      const ds = ss.needAlphaBlendingForMesh(Ys) ? Gs.transparent : ss.needAlphaTestingForMesh(Ys) ? Gs.alphaTest : Gs.opaque;
      ds.units.push(Xs), ds.rows.push(xs)
    }
  }
  groupOf(ss) {
    let ds = this.groups.get(ss);
    return ds || (ds = {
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
    }, this.groups.set(ss, ds)), ds
  }
}

function jY(ss) {
  ss.opaque.length = 0, ss.transparent.length = 0
}
class dY {
  constructor() {
    this.er = new Map, this.enabled = [], this.groups = new Map, this.KE = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(ss) {
    if (this.er.has(ss)) return;
    const ds = {
      mesh: ss,
      observer: ss.onEffectiveEnabledStateChangedObservable.add((ss => {
        this.dW(ds, ss)
      })),
      index: -1,
      steady: null
    };
    this.er.set(ss, ds), this.dW(ds, ss.isEnabled())
  }
  remove(ss) {
    const ds = this.er.get(ss);
    ds && (ds.observer.remove(!0), this.dW(ds, !1), this.er.delete(ss))
  }
  dropSteady() {
    for (const ss of this.er.values()) ss.steady = null
  }
  base(ss) {
    return this.er.get(ss)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      er: this.er.size
    }
  }
  forEachSelected(ss) {
    for (const [ds, xs] of this.groups) {
      for (const fs of xs.opaque) ss(fs.owner, "opaque", ds);
      for (const fs of xs.transparent) ss(fs.owner, "transparent", ds)
    }
    for (const ds of this.KE) ss(ds.mesh, "opaque", 0)
  }
  group(ss) {
    return this.groups.get(ss)
  }
  forEachGroup(ss) {
    this.groups.forEach(ss)
  }
  select(ss, ds) {
    if (this.drawn = 0, this.selected = 0, this.KE.length = 0, this.groups.forEach(jY), !ss) return;
    const xs = this.enabled;
    for (let fs = 0; fs < xs.length; fs++) {
      const Bs = xs[fs];
      if (Bs.steady && ds(Bs, ss)) {
        this.selected++, this.KE.push(Bs);
        continue
      }
      const Gs = Bs.mesh;
      if (Gs.isBlocked || Gs.yE.hasAZeroComponent) continue;
      if (!Gs.isVisible || Gs.visibility <= 0 || 0 === (Gs.layerMask & ss.layerMask)) continue;
      if (Gs.LEs) {
        this.warned.has(Gs.name) || (this.warned.add(Gs.name), console.warn(`Lite: thin instance base ${Gs.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: Ys
      } = Gs;
      if (!Ys) continue;
      Gs.computeWorldMatrix(), this.selected++;
      const Xs = this.listsFor(Gs.renderingGroupId);
      for (const ss of MG(Ys)) {
        const ds = tG(ss);
        ds && (ds.needAlphaBlendingForMesh(Gs) ? Xs.transparent.push(ss) : Xs.opaque.push(ss))
      }
    }
  }
  dW(ss, ds) {
    if (ds === ss.index >= 0) return;
    ss.steady = null;
    const xs = this.enabled;
    if (ds) ss.index = xs.length, xs.push(ss);
    else {
      const ds = xs.pop();
      ds !== ss && (xs[ss.index] = ds, ds.index = ss.index), ss.index = -1
    }
  }
  listsFor(ss) {
    let ds = this.groups.get(ss);
    return ds || (ds = {
      opaque: [],
      transparent: []
    }, this.groups.set(ss, ds)), ds
  }
}
var xY = xs(43106);
class fY {
  constructor() {
    this.bundle = null, this.stale = !0, this.er = new Set
  }
}
class JY {
  constructor(ss, ds, xs) {
    this.device = ss, this.slots = ds, this.host = xs, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new fY, this.qD = new fY, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new BB, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = ss => {
      ss.seen !== this.frame && (ss.draw && (ss.draw = null, this.args[5 * ss.slot + 1] = 0, this.argsDirty = !0, this.qD.stale ||= ss.qD), this.frame - ss.seen > 120 && (this.records.delete(ss.unit), this.freeSlots.push(ss.slot), ss.recorded && (this.bundleOf(ss).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(ss) {
      var ds, xs;
      let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (ds = null === (xs = globalThis.navigator) || void 0 === xs ? void 0 : xs.userAgent) && void 0 !== ds ? ds : "";
      const Bs = ss.adapterInfo;
      return "intel" === (null === Bs || void 0 === Bs ? void 0 : Bs.vendor) && "gen-12lp" === Bs.architecture && fs.includes("Windows")
    }(ss), (0, xY.L)(this.direct)
  }
  lH() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, xY.L)(this.directThisFrame)
  }
  add(ss, ds, xs, fs) {
    let Bs = this.records.get(ss);
    return Bs || (Bs = this.createRecord(ss), this.records.set(ss, Bs)), Bs.recorded && GY(Bs, ds) || (this.bundleOf(Bs).stale = !0), this.place(Bs, ds, xs, fs), Bs
  }
  bundleOf(ss) {
    return ss.qD ? this.qD : this.main
  }
  addAgain(ss, ds, xs, fs) {
    ss.recorded || (this.bundleOf(ss).stale = !0), this.place(ss, ds, xs, fs)
  }
  place(ss, ds, xs, fs) {
    ss.seen = this.frame, ss.qD && null === ss.draw && (this.qD.stale = !0), ss.draw = ds, this.drawn++, xs && this.slots.write(ss.slot, xs, fs) && (this.slotsFrom = Math.min(this.slotsFrom, ss.slot), this.slotsTo = Math.max(this.slotsTo, ss.slot));
    const Bs = this.args,
      Gs = 5 * ss.slot;
    Bs[Gs] === ds.count && Bs[Gs + 1] === ds.instances && Bs[Gs + 2] === ds.first || (Bs[Gs] = ds.count, Bs[Gs + 1] = ds.instances, Bs[Gs + 2] = ds.first, this.argsDirty = !0, this.qD.stale ||= ss.qD)
  }
  TE() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(ss) {
    for (const ds of this.records.values()) ds.draw && ds.seen === this.frame && !ds.qD && ss(ds.draw, this.slots.data, ds.slot * tf / 4)
  }
  resourceDestroyed(ss) {
    this.main.stale ||= this.main.er.has(ss), this.qD.stale ||= this.qD.er.has(ss)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.qD.stale = !0
  }
  execute(ss, ds, xs) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(ss, ds, xs, "direct"), this.drawn;
    const fs = this.host.sceneGroup(ds);
    if (!fs) return this.main.bundle = null, this.qD.bundle = null, this.recordedSceneGroup = null, this.encode(ss, ds, xs, "direct"), this.drawn;
    this.recordedTarget === xs && this.recordedSceneGroup === fs || (this.recordedTarget = xs, this.recordedSceneGroup = fs, this.main.stale = !0, this.qD.stale = !0);
    const Bs = this.main,
      Gs = this.qD;
    let Ys = !1;
    !Bs.stale && Bs.bundle || (Bs.bundle = this.record(ds, xs, fs, "indirect"), Ys = !0);
    const Xs = (0, xY.n)();
    return (Gs.stale || this.rangedEpoch !== Xs) && (this.rangedEpoch = Xs, Gs.bundle = this.drawsRanged() ? this.record(ds, xs, fs, "qD") : this.noRangedBundle(), Ys = !0), Ys && (this.bundles = Gs.bundle ? [Bs.bundle, Gs.bundle] : [Bs.bundle]), ss.executeBundles(this.bundles), ss.setBindGroup(0, fs), this.drawn
  }
  record(ss, ds, xs, fs) {
    const Bs = this.device.createRenderBundleEncoder({
      label: "qD" === fs ? "thin-bases-ranged" : "thin-bases",
      colorFormats: ss._colorFormat ? [ss._colorFormat] : [],
      depthStencilFormat: ss._depthStencilFormat,
      sampleCount: ss._sampleCount
    });
    return Bs.setBindGroup(0, xs), this.encode(Bs, ss, ds, fs), Bs.finish()
  }
  noRangedBundle() {
    for (const ss of this.records.values()) ss.qD && (ss.recorded = !1);
    return this.qD.er.clear(), this.qD.stale = !1, null
  }
  drawsRanged() {
    for (const ss of this.records.values())
      if (ss.qD && ss.draw) return !0;
    return !1
  }
  encode(ss, ds, xs, fs) {
    const Bs = [];
    for (const rs of this.records.values()) "direct" !== fs && rs.qD !== ("qD" === fs) || (rs.recorded = !1, rs.draw && Bs.push(rs));
    Bs.sort(YY);
    const Gs = "direct" === fs ? null : "qD" === fs ? this.qD : this.main;
    null === Gs || void 0 === Gs || Gs.er.clear(), this.binder.reset();
    let Ys = !1;
    for (const rs of Bs) {
      var Xs;
      const Bs = rs.draw,
        Es = this.host.pipelineFor(Bs, ds, xs);
      if (!Es) {
        this.host.pipelineCompiling(Bs, xs) ? Ys = !0 : Gs && this.keep(rs, Bs, Gs.er);
        continue
      }
      let qs;
      if (rs.qD && "indirect" !== fs) {
        const ss = rs.unit.owner;
        qs = "direct" === fs && (0, xY.y)(ss) || (0, xY.p)(ss) || void 0
      }
      if (Gs && this.keep(rs, Bs, Gs.er), 0 === (null === (Xs = qs) || void 0 === Xs ? void 0 : Xs.count)) continue;
      this.binder.bind(ss, Bs, Es, this.slots.bindGroup, rs.slot * tf);
      const Ns = 5 * rs.slot;
      if ("indirect" === fs) {
        Bs.indexBuffer ? ss.drawIndexedIndirect(this.argsBuffer, 4 * Ns) : ss.drawIndirect(this.argsBuffer, 4 * Ns);
        continue
      }
      const Ks = this.args;
      qs ? BY(ss, null !== Bs.indexBuffer, Ks, Ns, qs) : Bs.indexBuffer ? ss.drawIndexed(Ks[Ns], Ks[Ns + 1], Ks[Ns + 2], 0, 0) : ss.draw(Ks[Ns], Ks[Ns + 1], Ks[Ns + 2], 0)
    }
    Gs && (Gs.stale = Ys)
  }
  keep(ss, ds, xs) {
    ss.recorded = !0, ss.pipelineKey = ds.pipelineKey, ss.materialGroup = ds.material.bindGroup, ss.vertexBuffers.length = 0, ss.vertexBuffers.push(...ds.vertexBuffers), ss.vertexOffsets = ds.vertexOffsets, ss.indexBuffer = ds.indexBuffer, ss.indexFormat = ds.indexFormat;
    for (const fs of ds.vertexBuffers) xs.add(fs);
    ds.indexBuffer && xs.add(ds.indexBuffer), xs.add(ds.material.buffer);
    for (const fs of ds.material.bound) fs && xs.add(fs)
  }
  createRecord(ss) {
    let ds = this.freeSlots.pop();
    return void 0 === ds && (ds = this.slotCount++, this.grow()), {
      unit: ss,
      slot: ds,
      qD: void 0 !== (0, xY.p)(ss.owner),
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
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.qD.stale = !0), 5 * this.slotCount > this.args.length) {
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

function BY(ss, ds, xs, fs, Bs) {
  const Gs = xs[fs + 1],
    Ys = Bs.data;
  for (let Xs = 0; Xs < Bs.count; Xs++) {
    const Bs = Math.min(Ys[2 * Xs], Gs),
      rs = Math.min(Ys[2 * Xs + 1], Gs - Bs);
    0 !== rs && (ds ? ss.drawIndexed(xs[fs], rs, xs[fs + 2], 0, Bs) : ss.draw(xs[fs], rs, xs[fs + 2], Bs))
  }
}

function GY(ss, ds) {
  if (ss.pipelineKey !== ds.pipelineKey || ss.materialGroup !== ds.material.bindGroup || ss.indexBuffer !== ds.indexBuffer || ss.indexFormat !== ds.indexFormat || ss.vertexOffsets !== ds.vertexOffsets || ss.vertexBuffers.length !== ds.vertexBuffers.length) return !1;
  for (let xs = 0; xs < ss.vertexBuffers.length; xs++)
    if (ss.vertexBuffers[xs] !== ds.vertexBuffers[xs]) return !1;
  return !0
}

function YY(ss, ds) {
  return YB(ss.draw, ds.draw)
}

function XY(ss, ds, xs) {
  if (ss.gpuVersion === ds.gpuBuffersVersion) return !0;
  let fs;
  do {
    if (fs = ds.gpuBuffersVersion, !rY(ss, ds, xs)) return !1
  } while (ds.gpuBuffersVersion !== fs);
  return ss.gpuVersion = fs, ss.fitInstances = 0, !0
}

function rY(ss, ds, xs) {
  let fs = null;
  for (let Gs = 0; Gs < ss.slotData.length; Gs++) {
    var Bs;
    const Ys = ss.slotData[Gs],
      Xs = Ys ? ds.gpuBuffer(Ys) : xs;
    if (!Xs) return !1;
    Ys && ss.layout.instanceEnds[Gs] < 0 && ds.cover(Ys, Number.POSITIVE_INFINITY), ss.buffers[Gs] = Xs;
    const rs = ss.pM[Gs] + (Ys ? ds.gpuOffset(Ys) : 0);
    rs !== (null !== (Bs = fs) && void 0 !== Bs ? Bs : ss.offsets)[Gs] && (fs ??= ss.offsets.slice(), fs[Gs] = rs), ss.ends[Gs] = Ys ? ds.gpuEnd(Ys) : Xs.size
  }
  return fs && (ss.offsets = fs), !0
}

function EY(ss, ds, xs, fs) {
  if (ds <= ss.fitInstances) return null;
  const {
    layout: Bs,
    ends: Gs,
    offsets: Ys,
    slotData: Xs,
    pM: rs
  } = ss;
  let Es = !1;
  for (let qs = 0; qs < Bs.buffers.length; qs++) {
    const ss = Bs.instanceEnds[qs];
    if (ss < 0) continue;
    const fs = (ds - 1) * Bs.buffers[qs].arrayStride + ss;
    if (Gs[qs] - Ys[qs] < fs) return {
      index: qs,
      needed: fs
    };
    const Ns = Xs[qs];
    Ns && xs.cover(Ns, rs[qs] + fs) && (Es = !0)
  }
  return Es && XY(ss, xs, fs), ss.fitInstances = ds, null
}
var qY = xs(41064),
  NY = xs(41086);
const KY = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  wY = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  LY = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  VY = "atlasIdxIn",
  FY = `((vertexInputs.aPackedLightLevels >> 16u) | ${Uj.c.placed}u)`,
  iY = "u32(vertexInputs.aShaderPackItem.x)",
  OY = `${Uj.c.lifeform}u`;

function pY(ss) {
  return "item" === ss.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const uY = "bloxdSpEnchant",
  gY = "floor(finalWorld[3].xyz)";

function eY(ss, ds, xs) {
  return "placed" === ds.kind && ss.reads[xs].includes("bloxdFragmentBlockPosition")
}

function RY(ss, ds) {
  let [xs, fs] = ss;
  return xs === ds.point && fs === ds.code
}

function SY(ss, ds) {
  var xs;
  return null === (xs = ss.find((ss => ss[ds]))) || void 0 === xs ? void 0 : xs[ds]
}

function bY(ss, ds) {
  const xs = SY(ss, "texture"),
    fs = SY(ss, "enchantTier"),
    Bs = SY(ss, "glow"),
    Gs = SY(ss, "overlay"),
    Ys = Gs ? ds.filter((ss => RY(ss, Gs))).length : 0;
  return Gs && 1 === Ys ? {
    texture: xs,
    overlay: Gs,
    enchantTier: fs,
    glow: Bs
  } : {
    texture: xs,
    enchantTier: fs,
    glow: Bs
  }
}

function WY(ss) {
  if ("item" === ss.kind) {
    return {
      vertexFlags: `(${iY} & 0xffffu)`,
      varying: "vPackItem",
      value: iY,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return ss.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: FY,
    varying: "vPackFlags",
    value: FY,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function cY(ss) {
  return "lifeform" === ss.kind ? OY : "0u"
}

function HY(ss) {
  return !!ss.BLOXD_PLUGIN_ENCHANTMENT
}

function vY(ss, ds) {
  const {
    enchantTier: xs
  } = ds;
  return xs && HY(ds.defines) && "lifeform" === ds.kind && AY(ss, "enchantTier") ? xs : null
}

function UY(ss, ds) {
  return HY(ds.defines) && AY(ss, "enchantSpeed")
}

function TY(ss) {
  const {
    overlay: ds,
    defines: xs
  } = ss;
  if (!ds || !xs.DIFFUSE) return null;
  const fs = xs.VERTEXCOLOR || xs.INSTANCESCOLOR && xs.INSTANCES;
  return `vec4f(${ds.colour}.rgb * uniforms.vDiffuseInfos.y${fs?" * fragmentInputs.vColor.rgb":""}, ${ds.colour}.a)`
}
const yY = "fragmentInputs.vPackTexture";

function ZY(ss) {
  const {
    atlas: ds,
    defines: xs,
    texture: fs
  } = ss;
  if (ds || !xs.DIFFUSE) return null;
  if (fs) return {
    texture: "diffuseSampler",
    ...fs
  };
  const Bs = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===xs.DIFFUSEDIRECTUV?"vMainUV1":2===xs.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== ss.kind) return Bs;
  if (!xs.BLOXD_PLUGIN_ANIMATED) return {
    ...Bs,
    id: yY
  };
  const Gs = es.c.WGSL,
    Ys = (0, es.xb)(Gs, "uAnimStatesNum"),
    Xs = (0, es.$)(Gs, (0, qY.g)(Gs), Ys),
    rs = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${Ys})`,
    layers: [Xs],
    uv: `vec2f(${rs}.x, ${rs}.y * ${Ys} - ${Xs})`,
    levelUv: rs,
    id: yY
  }
}

function CY(ss, ds) {
  return "box" === ds.kind && !!ss.hooks.surface && null !== ZY(ds)
}

function AY(ss, ds) {
  return ss.reads.fragment.includes(ds)
}

function zY(ss) {
  return !!ss.BLOXD_LIGHTING && !ss.BLOXD_UNLIT
}

function aY(ss, ds, xs, fs) {
  const Bs = ss.filter((ss => {
    let [xs, fs] = ss;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === xs && fs === ds
  }));
  if (1 !== Bs.length) throw new Error(`A model program for shader packs has ${0===Bs.length?"no":"more than one"} ${fs} code before fog (lite/modelShaderPack.ts)`);
  return ss.map((ss => ss === Bs[0] ? [ss[0], xs] : ss))
}

function lY(ss, ds, xs, fs) {
  const {
    hooks: Bs
  } = ss, {
    kind: Gs,
    defines: Ys
  } = ds, Xs = [...xs];
  var rs;
  ds.atlas && Bs.surface && Xs.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", tx(VY)]), "item" === Gs && Xs.push(["CUSTOM_VERTEX_DEFINITIONS", (0, es.f)(es.c.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), CY(ss, ds) && Xs.push(["CUSTOM_VERTEX_DEFINITIONS", (0, es.f)(es.c.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (rs = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${Px}[min(u32(${rs}) - 1u, arrayLength(&${Px}) - 1u)], ${rs} > 0.5);\n`)]);
  const Es = WY(ds);
  Es && (Bs.surface || Bs.light) && Xs.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${Es.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${Es.varying} = ${Es.value};`]);
  let qs = fs;
  if (eY(ss, ds, "fragment") && (Xs.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${gY});`]), qs = [...qs, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), AY(ss, "localPosition") && Xs.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${pY(ds)};`]), HY(Ys) && Bs.surface) {
    UY(ss, ds) && Xs.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const xs = vY(ss, ds);
    xs && Xs.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${xs});`]);
    const fs = (0, es.jb)(es.c.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    qs = [...aY(qs, (0, NY.e)(es.c.WGSL), fs, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, NY.b)(uY)]]
  }
  const {
    overlay: Ns
  } = ds;
  Ns && TY(ds) && Bs.surface && (qs = qs.filter((ss => !RY(ss, Ns))));
  const Ks = Bs.light ? function(ss) {
    return "placed" === ss.kind ? {
      name: "terrain",
      engine: (0, Wd.S)(es.c.WGSL),
      pack: (0, Wd.mb)(es.c.WGSL)
    } : ss.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, Wd.K)(es.c.WGSL),
      pack: (0, Wd.ib)(es.c.WGSL)
    } : null
  }(ds) : null;
  if (Ks && (qs = aY(qs, Ks.engine, Ks.pack, `${Ks.name} light`), "placed" !== Gs && zY(Ys))) {
    const ss = Ys.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, es.xb)(es.c.WGSL, "uEntityLightLevels") : (0, es.Gb)(es.c.WGSL, "aLightLevels");
    Xs.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${Wd.d}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, Wd.lb)(es.c.WGSL, ss)])
  }
  return {
    vertexCode: Xs,
    fragmentCode: qs
  }
}

function oY(ss, ds, xs, fs) {
  return ax(ss, ds, xs, fs, "model")
}
const mY = "\t@builtin(position) position: vec4f,\n";

function IY(ss, ds) {
  const xs = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(ss)[0];
  return `${xs}${ds}${ss.slice(xs.length)}`
}

function QY(ss, ds, xs) {
  let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: Bs
  } = ds, Gs = ox(ds, fs), {
    kind: Ys,
    defines: Xs
  } = xs, rs = function(ss, ds) {
    var xs, fs, Bs, Gs;
    const {
      defines: Ys
    } = ds, Xs = WY(ds), rs = !!Ys.FOG, Es = HY(Ys), qs = null !== (xs = null === Xs || void 0 === Xs ? void 0 : Xs.enchantTier) && void 0 !== xs ? xs : vY(ss, ds) ? "fragmentInputs.vPackEnchantTier" : "0u", Ns = "lifeform" === ds.kind && !Ys.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (fs = null === Xs || void 0 === Xs ? void 0 : Xs.vertexFlags) && void 0 !== fs ? fs : cY(ds),
      vertexLocalPosition: pY(ds),
      flags: null !== (Bs = null === Xs || void 0 === Xs ? void 0 : Xs.flags) && void 0 !== Bs ? Bs : cY(ds),
      normal: "normalW",
      alpha: Ns ? "alpha * baseColor.a" : "alpha",
      alphaOut: Ns ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: rs ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: rs ? "1.0 - fog" : "0.0",
      enchantTier: qs,
      enchantColour: Es ? `${uY}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: UY(ss, ds) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: AY(ss, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: TY(ds),
      glow: null !== (Gs = ds.glow) && void 0 !== Gs ? Gs : null
    }
  }(ds, xs), Es = ss.material.slots.has("uAnimDataPerTex"), qs = ss.textures.filter((ss => /^textureAtlas\d+$/.test(ss.name))).length, Ns = xs.atlas && qs > 0 ? {
    count: qs,
    layers: xs.atlas.layers,
    width: xs.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: Es ? (ds, xs) => zf(ds, xs, function(ss) {
      const ds = ss.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        zE: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: ss => `uniforms.uAnimDataPerTex[${ss}]${ds}`
      }
    }(ss)) : null,
    ownLayer: Es && ds.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, Ks = "placed" === Ys ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", ws = null !== Ns && void 0 !== Ns ? Ns : ZY(xs), Ls = function(ss, xs, fs) {
    let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const Gs = `${Ix(ds,xs)}${gd(ds.sky,fs,ds.stars)}${Bs}${Dx(ss,ds.code)}`;
    return `${(0,Zj.L)()}${Gs}${Cx}${Ks}${ds.code}`
  };
  let {
    vertex: Vs,
    fragment: Fs
  } = ss;
  null !== Ns && void 0 !== Ns && Ns.ownLayer && (Vs = oY(Vs, tx(VY).trim(), tx(VY, !0).trim(), "texture word"));
  const is = df(Bs, rs);
  if (is) {
    const ss = eY(ds, xs, "vertex") ? `\tbloxdSpCell = ${gY};\n` : "";
    Vs = oY(Vs, KY, `${ss}${is.slice(1)}${KY}`, "vertex")
  }
  const Os = `${pd(ds.sky,"input.position.xy")}${Qx(ds,Gs,function(ss,ds){return ds.TWOSIDEDLIGHTING?ss:`select(-(${ss}), ${ss}, fragmentInputs.frontFacing)`}(rs.normal,Xs),rs.flags)}${xf(Bs,ds.strict,ds.program,ws,rs)}`;
  Os && (Fs = oY(Fs, wY, `${Os.slice(1)}${wY}`, "surface")), Gs && ds.sunShadow && !Xs.TWOSIDEDLIGHTING && (Fs = oY(Fs, mY, `${mY}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const ps = Bf(Bs);
  if (ps) {
    const ss = Jf(Bs, zY(Xs), !0, rs);
    Fs = oY(Fs, LY, `${ss}${ps.slice(1)}${LY}`, "light")
  }
  const us = CY(ds, xs) ? Mx : "";
  return {
    ...ss,
    vertex: IY(Vs, Ls(Ns, !1, !1, us)),
    fragment: IY(Fs, Ls(ws, Gs, !0))
  }
}
class kY {
  constructor(ss, ds) {
    this.resources = ss, this.epoch = ds, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const ss of this.instances.values()) ss.released = !0, this.resources.destroyBuffer(ss.buffer);
    this.instances.clear()
  }
}

function PY(ss) {
  return ss.failed && null !== ss.packGroup
}
class nY {
  constructor(ss, ds, xs) {
    let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new dY,
      Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new sY;
    this.device = ss, this.resources = ds, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.Uxs = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new BB, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new WB((ss => this.modelSlot(ss).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, Tj.c)("Lite: "), this.renderStates = new gB(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (ss, ds) => this.keepSteady(ss, ds), this.lists = void 0, this.slotCount = 0, this.Uxs = fs, this.modelMeshes = Bs, this.lists = new GB(Bs, fs, this, this.warnOnce), this.earthSkyDraws = new oG(this, ss, ds), this.drawDefines = new iB(ds, this.warnOnce, ((ss, ds, xs) => this.programWithModel(ss, ds, xs)), PY), this.vertexLayouts = new UB(ds, ss.limits, this.warnOnce), this.sceneLayout = Rj(ss), this.frameLayout = ss.createBindGroupLayout({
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
    }), this.meshSlots = new nG(ss, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = ss.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new JY(ss, new nG(ss, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (ss, ds, xs) => this.pipelineFor(ss, ds, xs),
      pipelineCompiling: (ss, ds) => !ss.program.failed && !1 !== this.pipelines.get(`${ss.pipelineKey}|${ds}`),
      sceneGroup: ss => {
        const ds = xs(ss);
        return ds || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), ds
      }
    }), ds.onDestroy = ss => {
      this.thinBundle.resourceDestroyed(ss)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(ss, ds, xs) {
    let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const Bs = {
      order: ss,
      isTransparent: ds,
      _direct: !ds,
      bind: (ss, ds) => this.createBinding(Bs, ds, xs, fs)
    };
    return Bs
  }
  get pipelinesCompiling() {
    var ss;
    return this.compiling + (null !== (ss = this.skyCells) && void 0 !== ss && ss.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(ss) {
    var ds;
    null === (ds = this.earthSkyDraws.earthSkyLut) || void 0 === ds || ds.encode(ss)
  }
  prepare(ss, ds, xs) {
    var fs, Bs, Gs;
    let Ys = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = ds, this.drawDefines.view = ds, this.thinBundle.lH(), this.writeFrameUniforms();
    const Xs = null !== (fs = null === Ys || void 0 === Ys ? void 0 : Ys.defineFor("model")) && void 0 !== fs ? fs : 0;
    this.drawDefines.modelPackVariant = Xs, this.earthSkyDraws.skyPackVariant = null !== (Bs = null === Ys || void 0 === Ys ? void 0 : Ys.defineFor("sky")) && void 0 !== Bs ? Bs : 0, !Ys || 0 === Xs && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new aG(this.device, Ys.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(Ys, ds.eye, Ys.Pw()), this.refreshSkyPackGroups()), (0 !== (null !== (Gs = null === Ys || void 0 === Ys ? void 0 : Ys.skyCellsCodeId()) && void 0 !== Gs ? Gs : 0) || this.skyCells) && (this.skyCells ??= new kG(this.device), this.skyCells.update(Ys)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const rs = ss.activeCamera;
    this.Uxs.select(rs, this.keepSteadyBase), this.modelMeshes.select(rs, ds), this.lists.collect(ss), xs && this.earthSkyDraws.pushEarthSky(xs, ss.iblIntensity), this.thinBundle.TE(), this.uploadMeshSlots()
  }
  pushDraws(ss, ds, xs, fs, Bs, Gs) {
    let Ys = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const Xs = Gs.length;
    for (let rs = 0; rs < xs; rs++) {
      const xs = ds[rs];
      let Xs = this.retainedDraw(ss, xs, fs, Bs);
      if (void 0 === Xs && (Xs = this.drawFor(ss, xs, fs, Bs), this.retain(xs, Xs)), Xs) {
        const ss = xs.owner,
          ds = Ys ? Ys[rs] : -1;
        Xs.slotOffset = ds < 0 ? this.writeMeshSlot(ss.getWorldMatrix().m, ss.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[ds], 16 * ds), Gs.push(Xs)
      }
    }
    return Gs.length - Xs
  }
  bundleDraws(ss, ds, xs) {
    let fs = 0;
    for (const Bs of ds) {
      let ds = this.retainedDraw(ss, Bs, xs, !1);
      const Gs = void 0 !== ds;
      if (void 0 === ds && (ds = this.drawFor(ss, Bs, xs, !1), this.retain(Bs, ds)), ds) {
        const ss = Bs.owner,
          xs = this.thinBundle.add(Bs, ds, ss.getWorldMatrix().m, ss.visibility);
        Gs && this.steadyFrom(Bs, ds, xs), fs++
      }
    }
    return fs
  }
  steadyFrom(ss, ds, xs) {
    const fs = ss.owner,
      Bs = this.Uxs.base(fs),
      Gs = fs.material,
      {
        drawState: Ys,
        instance: Xs
      } = ds.inputs.retained;
    if (!Bs || !Gs || 1 !== ss.parts.materials.length || tG(ss) !== Gs) return;
    const rs = Bs.steady ??= {
      unit: ss,
      material: Gs,
      visibility: 1,
      draw: ds,
      record: xs,
      drawState: Ys,
      instance: Xs,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    rs.unit = ss, rs.material = Gs, rs.visibility = fs.visibility, rs.draw = ds, rs.record = xs, rs.drawState = Ys, rs.instance = Xs, rs.bindGroup = Xs.bindGroup, rs.gpuVersion = this.resources.gpuBuffersVersion, rs.fitInstances = ds.inputs.fitInstances, rs.worldFlag = fs.getWorldMatrix().updateFlag, rs.handedFrame = this.frame
  }
  keepSteady(ss, ds) {
    const xs = ss.steady;
    if (xs.handedFrame !== this.frame - 1 || (this.frame + xs.phase) % 8 === 0) return !1;
    const fs = ss.mesh,
      {
        unit: Bs,
        draw: Gs,
        instance: Ys,
        drawState: Xs
      } = xs,
      rs = fs.forcedInstanceCount || fs.Axs;
    if (!fs.isVisible || fs.LEs || fs.visibility !== xs.visibility || 0 === (fs.layerMask & ds.layerMask) || fs.material !== xs.material || 0 !== fs.renderingGroupId || fs.hasVertexAlpha || !this.drawDefines.definesHold(Xs, Bs, Xs.instancing) || xs.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(Gs.inputs, Bs, Xs.instancing, Gs.program) || Gs.program.failed || Ys.released || rs <= 0 || rs > xs.fitInstances) return !1;
    if (Ys.frame !== this.frame && this.bindMaterial(Ys, this.modelUniforms.refreshModelUniforms(fs.x_(), Ys, Ys.model, this.view)), !Ys.bindable || Ys.bindGroup !== xs.bindGroup) return !1;
    const Es = fs.computeWorldMatrix(),
      qs = Es.updateFlag !== xs.worldFlag;
    return xs.worldFlag = Es.updateFlag, Gs.instances = rs, this.thinBundle.addAgain(xs.record, Gs, qs ? Es.m : null, xs.visibility), xs.handedFrame = this.frame, this.Uxs.drawn++, !0
  }
  retainedDraw(ss, ds, xs, fs) {
    const Bs = this.inputs.get(ds),
      Gs = null === Bs || void 0 === Bs ? void 0 : Bs.retained;
    if (!Bs || !Gs) return;
    const {
      drawState: Ys,
      program: Xs,
      instance: rs,
      instancing: Es
    } = Gs, qs = ds.owner;
    if (qB(qs) !== Es) return;
    const Ns = this.instanceCount(qs, Es);
    if (Ns <= 0) return null;
    if (rs.released || Xs.failed || Ys.program !== Xs || !this.drawDefines.programCurrent(Ys, ds, Es, xs) || !this.inputsStamped(Bs, ds, Es, Xs) || qs.isUnIndexed !== Gs.unIndexed || this.indexKey(ds) !== Gs.indexData) return;
    if (Gs.indexBuffer && Gs.gpuVersion !== this.resources.gpuBuffersVersion) {
      const ss = this.resources.gpuBuffer(Gs.indexData);
      if (!ss) return;
      Gs.indexBuffer = ss, Gs.gpuVersion = this.resources.gpuBuffersVersion
    }
    let Ks = !1;
    if (rs.frame !== this.frame && (Ks = this.modelUniforms.refreshModelUniforms(ss, rs, rs.model, this.view)), !this.bindMaterial(rs, Ks) || !this.withGpuBuffers(Bs) || !this.instanceBuffersFit(qs.name, Bs, Ns)) return null;
    const ws = this.makeDraw(Xs, Bs, this.renderStates.renderState(Ys.model, qs, fs, Bs.state), rs, Ns);
    return this.setRange(ws, ds, Gs.indexBuffer, Gs.indexData), ws
  }
  retain(ss, ds) {
    const xs = this.drawDefines.drawStates.get(ss);
    if (!ds || !xs || xs.program !== ds.program) {
      const ds = this.inputs.get(ss);
      return void(ds && (ds.retained = null))
    }
    const fs = ss.owner,
      Bs = xs.instancing,
      Gs = this.indexKey(ss),
      Ys = ds.inputs.retained;
    Ys ? (Ys.drawState = xs, Ys.instancing = Bs, Ys.program = ds.program, Ys.instance = ds.material, Ys.indexData = Gs, Ys.unIndexed = fs.isUnIndexed, Ys.indexBuffer = ds.indexBuffer, Ys.gpuVersion = this.resources.gpuBuffersVersion) : ds.inputs.retained = {
      drawState: xs,
      instancing: Bs,
      program: ds.program,
      instance: ds.material,
      indexData: Gs,
      unIndexed: fs.isUnIndexed,
      indexBuffer: ds.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(ss, ds, xs, fs) {
    const Bs = ds.owner,
      Gs = tG(ds);
    if (!Gs) return null;
    const Ys = Gs.getClassName();
    let Xs = null;
    if (function(ss) {
        return "LinesMesh" === ss.getClassName()
      }(Bs)) {
      if (! function(ss) {
          return "ShaderMaterial" === ss.getClassName() && "color" === ss.shaderPath
        }(Gs)) return this.warnOnce(`lines:${Ys}`, `A LinesMesh with a ${Ys} is not drawn yet (${Gs.name})`), null;
      Xs = Bs
    } else if ("StandardMaterial" !== Ys && "LiteMaterial" !== Ys) return this.warnOnce(`class:${Ys}`, `${Ys} is not drawn yet (${Gs.name})`), null;
    const rs = qB(Bs),
      Es = this.instanceCount(Bs, rs);
    if (Es <= 0) return null;
    const qs = Xs ? this.lineProgramFor(Bs, xs, rs) : this.drawDefines.programFor(ss, ds, Gs, xs, rs);
    if (!qs || qs.failed) return null;
    const Ns = Xs ? null : this.drawDefines.drawStates.get(ds).model,
      Ks = Ns ? this.modelInstance(Ns, qs) : this.materialInstance(Bs, qs);
    let ws = !1;
    if (Ks.frame !== this.frame && (Xs ? Os(Ks.ubo, Xs) : ws = this.modelUniforms.refreshModelUniforms(ss, Ks, Ks.model, this.view)), !this.bindMaterial(Ks, ws)) return null;
    const Ls = this.meshInputs(ds, qs, rs);
    if (!Ls || !this.instanceBuffersFit(Bs.name, Ls, Es)) return null;
    const Vs = this.indexKey(ds);
    let Fs = null;
    if (Vs && !Bs.isUnIndexed && (Fs = this.resources.gpuBuffer(Vs), !Fs)) return null;
    const is = this.renderStates.renderState(null !== Ns && void 0 !== Ns ? Ns : Gs, Bs, fs, Ls.state, Xs ? "line-list" : "triangle-list"),
      ps = this.makeDraw(qs, Ls, is, Ks, Es);
    return this.setRange(ps, ds, Fs, Vs), ps
  }
  indexKey(ss) {
    const ds = VB(ss);
    return ds ? this.resources.modelIndex(ds) : null
  }
  setRange(ss, ds, xs, fs) {
    xs && (ss.indexBuffer = xs, ss.indexFormat = this.resources.indexFormat(fs));
    const Bs = 4 * ds.range + (xs ? 0 : 2);
    ss.unit = ds, ss.first = ds.parts.pL[Bs], ss.count = ds.parts.pL[Bs + 1]
  }
  makeDraw(ss, ds, xs, fs, Bs) {
    ds.state !== xs && (ds.state = xs, ds.pipelineKey = `${ss.id}|${ds.layout.key}|${xs.key}`, ds.pipeline = null);
    const Gs = ds.draw ??= {
      program: ss,
      inputs: ds,
      pipelineKey: "",
      layout: ds.layout,
      state: xs,
      material: fs,
      slotOffset: 0,
      vertexBuffers: ds.buffers,
      vertexOffsets: ds.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: Bs,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return Gs.program = ss, Gs.pipelineKey = ds.pipelineKey, Gs.state = xs, Gs.material = fs, Gs.vertexOffsets = ds.offsets, Gs.indexBuffer = null, Gs.instances = Bs, Gs
  }
  instanceCount(ss, ds) {
    switch (ds) {
      case "thin":
        return ss.forcedInstanceCount || ss.Axs;
      case "instanced":
        return this.prepareInstances(ss);
      case "none":
        return 1
    }
  }
  prepareInstances(ss) {
    const ds = function(ss, ds) {
      const xs = ds._userInstancedBuffersStorage,
        fs = ss.batchUploads.get(ds);
      if (fs) {
        var Bs;
        if (fs.layout === (null !== (Bs = null === xs || void 0 === xs ? void 0 : xs.interleavedKinds) && void 0 !== Bs ? Bs : null)) return fs;
        fs.release()
      }
      return new wj(ss, ds, xs)
    }(this.resources, ss);
    return ds.frame !== this.frame && ds.pack(ss, this.modelMeshes.instanceBatch(ss), this.modelMeshes.worlds, this.frame), ds.count
  }
  programWithModel(ss, ds, xs) {
    const fs = this.modelSlot(ss),
      Bs = OB(fs, ss, xs),
      Gs = this.drawDefines.modelPackKind(ss),
      Ys = Gs ? function(ss, ds, xs, fs) {
        const Bs = (0, bs.C)(ss, Rs.k.name),
          Gs = [];
        for (const {
            feature: rs,
            state: Es,
            active: qs
          }
          of ss.features) {
          var Ys, Xs;
          const ss = qs ? null === (Ys = (Xs = (0, yj.g)(rs)).eK) || void 0 === Ys ? void 0 : Ys.call(Xs, Es) : void 0;
          ss && Gs.push(ss)
        }
        return {
          kind: ds,
          atlas: null !== Bs && void 0 !== Bs && Bs.active ? (0, Rs.c)(Bs.state) : null,
          defines: xs,
          ...bY(Gs, fs)
        }
      }(ss, Gs, ds, fs.fragmentCode) : null;
    if (Ys && function(ss) {
        const ds = ss.defines;
        return (null === ss.atlas || !!ds.DIFFUSE && 1 === ds.DIFFUSEDIRECTUV) && !!ds.NORMAL && !ds.REFLECTION && !ds.EMISSIVEASILLUMINATION && !ds.LINKEMISSIVEWITHDIFFUSE
      }(Ys)) {
      const xs = this.modelPackProgram(ss, ds, `${Bs}#${Gs}#sp${this.drawDefines.modelPackVariant}`, fs, Ys);
      if (xs && !xs.failed) return xs
    }
    return this.programOnce(Bs, "standard", null, `a program for ${ss.name}`, (() => VJ({
      defines: KB(ds),
      vertexCode: fs.vertexCode,
      fragmentCode: fs.fragmentCode,
      pluginUniforms: fs.pluginUniforms
    })))
  }
  programOnce(ss, ds, xs, fs, Bs) {
    const Gs = this.programs.get(ss);
    if (Gs || this.unbuildable.has(ss)) return null !== Gs && void 0 !== Gs ? Gs : null;
    let Ys;
    try {
      Ys = Bs()
    } catch (Xs) {
      return this.unbuildable.add(ss), this.warnOnce(`build:${ss}`, `could not build ${fs}: ${String(Xs)}`), null
    }
    return this.createProgram(ss, Ys, ds, xs)
  }
  refreshSkyPackGroups() {
    const ss = this.shaderPackSky;
    if (!ss || ss.version === this.packSkyVersion) return;
    this.packSkyVersion = ss.version;
    let ds = !1;
    for (const xs of this.programs.values()) {
      const ss = xs.packParts;
      null !== ss && void 0 !== ss && ss.sky && (xs.packGroup = this.packInputs.bindGroupFor(null, ss.sunShadow, null, ss.sky, ss.noise, ss.cells), ds = !0)
    }
    ds && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(ss, ds, xs, fs, Bs) {
    const Gs = this.drawDefines.modelPackVariant,
      Ys = {
        depth: !1,
        sunShadow: yG(Gs, !!this.sunShadow),
        sky: ZG(Gs),
        noise: CG(Gs),
        cells: AG(Gs)
      };
    return this.programOnce(xs, `standard-sp${Gs}`, Ys, `a shader pack program for ${ss.name}, which draws without the pack`, (() => {
      const ss = function(ss) {
          return (0, Cj.c)(ss, "model")
        }(Gs),
        xs = lY(ss, Bs, fs.vertexCode, fs.fragmentCode);
      return QY(VJ({
        defines: KB(ds),
        ...xs,
        pluginUniforms: fs.pluginUniforms
      }), ss, Bs, !!this.sunShadow)
    }))
  }
  lineProgramFor(ss, ds, xs) {
    const fs = is(ss, xs, ds, this.view);
    let Bs = this.linePrograms.get(fs);
    var Gs;
    return Bs || (Bs = this.createProgram(`lines#${fs}`, (Gs = function(ss) {
      const ds = new Map;
      for (let xs = 0; xs < Es.length; xs++) ss & 1 << xs && ds.set(Es[xs], !0);
      return ds
    }(fs), pJ({
      defines: Gs,
      vertex: iJ,
      fragment: OJ,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(fs, Bs)), Bs
  }
  createProgram(ss, ds, xs) {
    let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const Bs = this.nextProgramId++,
      Gs = `${xs}-${Bs}`,
      Ys = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      Xs = [{
        binding: 0,
        visibility: Ys,
        buffer: {
          type: "uniform"
        }
      }];
    for (const qs of ds.textures) Xs.push({
      binding: qs.binding,
      visibility: Ys,
      texture: {
        viewDimension: qs.dimension
      }
    }), Xs.push({
      binding: qs.samplerBinding,
      visibility: Ys,
      sampler: {}
    });
    const rs = this.device.createBindGroupLayout({
        label: Gs,
        entries: Xs
      }),
      Es = {
        key: ss,
        id: Bs,
        kind: xs,
        program: ds,
        vertex: this.device.createShaderModule({
          label: `${Gs}-vertex`,
          code: ds.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${Gs}-fragment`,
          code: ds.fragment
        }),
        materialLayout: rs,
        pipelineLayout: this.device.createPipelineLayout({
          label: Gs,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, rs, ...fs ? [UG(this.device, fs)] : []]
        }),
        packGroup: fs ? this.packInputs.bindGroupFor(null, fs.sunShadow, null, fs.sky, fs.noise, fs.cells) : null,
        packParts: fs,
        failed: !1
      };
    return this.programs.set(ss, Es), Es
  }
  writeFrameUniforms() {
    const ss = this.frameUniforms;
    bB(this.view, ss), this.device.queue.writeBuffer(this.frameBuffer, 0, ss)
  }
  materialInstance(ss, ds) {
    let xs = this.materials.get(ss);
    if (!xs) {
      const ds = new Map;
      this.materials.set(ss, ds);
      const {
        resources: fs,
        materials: Bs
      } = this;
      ss.f_.addOnce((() => {
        for (const ss of ds.values()) ss.released = !0, fs.destroyBuffer(ss.buffer);
        Bs.delete(ss)
      })), xs = ds
    }
    let fs = xs.get(ds.key);
    return fs || (fs = this.newMaterialInstance(ss, null, ds), xs.set(ds.key, fs)), fs
  }
  modelInstance(ss, ds) {
    const xs = this.modelSlot(ss);
    let fs = xs.instances.get(ds.key);
    return fs || (fs = this.newMaterialInstance(ss, ss, ds), xs.instances.set(ds.key, fs)), fs
  }
  modelSlot(ss) {
    var ds;
    let xs = ss.gpu[cs.h.lite];
    return (null === (ds = xs) || void 0 === ds ? void 0 : ds.epoch) !== this.resources.epoch && (xs = new kY(this.resources, this.resources.epoch), ss.gpu[cs.h.lite] = xs), xs
  }
  newMaterialInstance(ss, ds, xs) {
    const fs = xs.program.material.floats,
      Bs = new Float32Array(fs),
      Gs = new Map;
    return {
      owner: ss,
      model: ds,
      program: xs,
      data: Bs,
      uploaded: new Float32Array(fs).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${ss.name}-uniforms`,
        size: Math.max(16, 4 * fs),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: Gs,
      ubo: new SB(xs.program.material.slots, Bs, Gs),
      bindGroup: null,
      bound: new Array(2 * xs.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(ss) {
    const {
      data: ds,
      uploaded: xs
    } = ss;
    for (let fs = 0; fs < ds.length; fs++)
      if (ds[fs] !== xs[fs]) return xs.set(ds), void this.device.queue.writeBuffer(ss.buffer, 0, ds)
  }
  bindMaterial(ss, ds) {
    return ss.frame !== this.frame && (ss.frame = this.frame, ds || this.uploadIfChanged(ss), ss.bindable = this.bindTextures(ss)), ss.bindable
  }
  bindTextures(ss) {
    const {
      program: ds,
      bound: xs
    } = ss, fs = ds.program.textures;
    let Bs = !ss.bindGroup,
      Gs = !0;
    for (let Ys = 0; Ys < fs.length; Ys++) {
      const ds = ss.textures.get(fs[Ys].name),
        Xs = ds ? this.resources.boundTexture(ds) : null;
      Xs ? xs[2 * Ys] === Xs.view && xs[2 * Ys + 1] === Xs.sampler || (xs[2 * Ys] = Xs.view, xs[2 * Ys + 1] = Xs.sampler, Bs = !0) : (ds || ss.ubo.expected.has(fs[Ys].name) || this.warnOnce(`texture:${ss.owner.name}:${fs[Ys].name}`, `${ss.owner.name} has no ${fs[Ys].name}`), Gs = !1)
    }
    if (!Gs) return Bs && (ss.bindGroup = null), !1;
    if (Bs) {
      const Bs = [{
        binding: 0,
        resource: {
          buffer: ss.buffer
        }
      }];
      for (let ss = 0; ss < fs.length; ss++) Bs.push({
        binding: fs[ss].binding,
        resource: xs[2 * ss]
      }), Bs.push({
        binding: fs[ss].samplerBinding,
        resource: xs[2 * ss + 1]
      });
      ss.bindGroup = this.device.createBindGroup({
        label: `${ss.owner.name}-material`,
        layout: ds.materialLayout,
        entries: Bs
      })
    }
    return !0
  }
  writeMeshSlot(ss, ds) {
    let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, ss, ds, xs), this.slotCount++ * tf
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(ss, ds, xs, fs, Bs) {
    let Gs = this.inputs.get(ss);
    if (!Gs || Gs.program !== fs || !TB(ds, Gs, this.resources, Bs)) {
      var Ys;
      if (Gs = null !== (Ys = this.vertexLayouts.resolveInputs(ds, xs, fs, Bs)) && void 0 !== Ys ? Ys : void 0, !Gs) return null;
      this.inputs.set(ss, Gs)
    }
    return this.withGpuBuffers(Gs)
  }
  meshInputs(ss, ds, xs) {
    const fs = this.inputs.get(ss);
    if (fs && this.inputsStamped(fs, ss, xs, ds)) return this.withGpuBuffers(fs);
    const Bs = ss.owner,
      Gs = VB(ss),
      Ys = this.vertexInputs(ss, Bs, Bs.name, ds, Gs);
    return Ys && (Ys.geometry = FB(ss), Ys.instanceLayout = this.drawDefines.instanceLayout(Bs, xs)), Ys
  }
  inputsStamped(ss, ds, xs, fs) {
    return function(ss, ds, xs, fs) {
      return ss.program === xs && ss.geometry === FB(ds) && ss.instanceLayout === fs
    }(ss, ds, fs, this.drawDefines.instanceLayout(ds.owner, xs))
  }
  withGpuBuffers(ss) {
    return XY(ss, this.resources, this.zeroBuffer) ? ss : null
  }
  instanceBuffersFit(ss, ds, xs) {
    const fs = EY(ds, xs, this.resources, this.zeroBuffer);
    if (fs) {
      const Bs = ds.ends[fs.index] - ds.offsets[fs.index] + ds.pM[fs.index];
      return this.warnOnce(`overrun:${ss}`, `${ss} draws ${xs} instances from a ${Bs}-byte buffer (${fs.needed} needed)`), !1
    }
    return !0
  }
  createBinding(ss, ds, xs, fs) {
    const Bs = `${ds._colorFormat}|${ds._depthStencilFormat}|${ds._depthCompare}|${ds._sampleCount}`,
      Gs = Hj(this.device, ds);
    if (ss === this.skyLastRenderable) {
      let xs = null;
      return {
        renderable: ss,
        pipeline: Gs,
        draw: ss => xs ? this.drawSky(ss, ds, Bs, xs) : 0,
        update: ss => {
          xs = ss
        }
      }
    }
    return {
      renderable: ss,
      pipeline: Gs,
      draw: ss => (fs ? fs.execute(ss, ds, Bs) : 0) + this.drawList(ss, ds, Bs, xs)
    }
  }
  drawSky(ss, ds, xs, fs) {
    const Bs = this.skyCovered(ds, xs, fs),
      Gs = Bs ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      Ys = Gs.length > 0;
    if (Ys) {
      var Xs;
      const xs = (null !== (Xs = ds._depthCompare) && void 0 !== Xs ? Xs : Sj).startsWith("greater") ? 0 : 1;
      ss.setViewport(0, 0, fs.targetWidth, fs.targetHeight, xs, xs)
    }
    const rs = Bs ? this.earthSkyDraws.skyBodyCover.draw(ss, (fs => this.drawList(ss, ds, xs, fs))) : this.drawList(ss, ds, xs, Gs);
    return Ys && ss.setViewport(0, 0, fs.targetWidth, fs.targetHeight, 0, 1), rs
  }
  skyCovered(ss, ds, xs) {
    const fs = this.earthSkyDraws.skyBodyCover,
      Bs = fs.needs.length > 0 && fs.fits(xs);
    if (!Bs && !fs.aheadOn(xs)) return !1;
    for (const Xs of this.lists.skyDraws) this.readyDraw(Xs, ss, ds);
    let Gs = Bs;
    for (const Xs of fs.needs) Gs = null !== this.pipelineFor(Xs, ss, ds) && Gs;
    let Ys = !0;
    for (const Xs of fs.warms) Ys = this.settledOn(Xs, ss, ds) && Ys;
    for (const Xs of fs.dusk) Ys = this.settledOn(Xs, ss, ds) && Ys;
    return fs.warmedOn(ds, Ys), Gs
  }
  settledOn(ss, ds, xs) {
    return null !== this.pipelineFor(ss, ds, xs) || ss.program.failed || !1 === this.pipelines.get(`${ss.pipelineKey}|${xs}`)
  }
  drawList(ss, ds, xs, fs) {
    let Bs = 0;
    const Gs = this.binder;
    Gs.reset();
    for (const Ys of fs) {
      const fs = this.readyDraw(Ys, ds, xs);
      fs && (Gs.bind(ss, fs, fs.inputs.pipeline, this.meshSlots.bindGroup, fs.slotOffset), fs.indexBuffer ? ss.drawIndexed(fs.count, fs.instances, fs.first, 0, 0) : ss.draw(fs.count, fs.instances, fs.first, 0), Bs++)
    }
    return Bs
  }
  awaitsCells(ss) {
    var ds;
    return !(null === (ds = ss.packParts) || void 0 === ds || !ds.cells) && ! function(ss) {
      var ds;
      return null !== (ds = IG.get(ss)) && void 0 !== ds && ds
    }(this.device)
  }
  readyDraw(ss, ds, xs) {
    const fs = ss.whileCompiling && this.readyDraw(ss.whileCompiling, ds, xs),
      Bs = !!this.pipelineFor(ss, ds, xs) && (!ss.needs || !!this.pipelineFor(ss.needs, ds, xs));
    return ss.warms && this.pipelineFor(ss.warms, ds, xs), Bs ? ss : fs
  }
  pipelineFor(ss, ds, xs) {
    var fs, Bs;
    if (ss.program.failed) return null;
    const Gs = this.awaitsCells(ss.program),
      Ys = ss.inputs;
    if (Ys.pipeline && Ys.pipelineTarget === xs) return Gs ? null : Ys.pipeline;
    const Xs = `${ss.pipelineKey}|${xs}`,
      rs = this.pipelines.get(Xs);
    if (void 0 !== rs) return rs && (Ys.pipeline = rs, Ys.pipelineTarget = xs), Gs ? null : rs || null;
    this.pipelines.set(Xs, null);
    const {
      program: Es,
      layout: qs,
      state: Ns
    } = ss;
    let Ks;
    Ns.canvasAlphaOne && (Ks = {
      [Vj]: 1
    }), Ns.gateOpen && (Ks = {
      ...Ks,
      [HJ]: 1
    });
    const ws = {
      label: `standard-${Es.id}`,
      layout: Es.pipelineLayout,
      vertex: {
        module: Es.vertex,
        entryPoint: "main",
        buffers: qs.buffers
      },
      fragment: Oj({
        module: Es.fragment,
        entryPoint: "main",
        constants: Ks
      }, ds, Ns.blend, Ns.colourWrite, Ns.blendAlpha),
      depthStencil: ds._depthStencilFormat ? {
        format: ds._depthStencilFormat,
        depthCompare: null !== (fs = null !== (Bs = Ns.depthCompare) && void 0 !== Bs ? Bs : ds._depthCompare) && void 0 !== fs ? fs : Sj,
        depthWriteEnabled: Ns.depthWrite,
        depthBias: Ns.depthBias,
        depthBiasSlopeScale: Ns.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: ds._sampleCount
      },
      primitive: {
        topology: Ns.topology,
        frontFace: Ns.frontFace,
        cullMode: Ns.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(ws).then((ss => {
      this.compiling--, this.pipelines.set(Xs, ss)
    }), (ss => {
      this.compiling--, this.reportFailure(Es, Xs, ss)
    })), null
  }
  forEachSunShadowCaster(ss) {
    const ds = this.caster,
      xs = (xs, fs, Bs) => {
        const Gs = xs.unit && function(ss) {
          const ds = ss.material.model;
          return null !== ds && (ds.lifeform || ds.item) && ds.castsSunShadow && "triangle-list" === ss.state.topology
        }(xs) ? VB(xs.unit) : null;
        if (!Gs) return;
        const Ys = xs.unit.owner;
        switch (ds.geometry = Gs, ds.skip = Ys.noSunShadowVertices, ds.indexed = null !== xs.indexBuffer, ds.first = xs.first, ds.count = xs.count, ds.mE = fs, ds.worldAt = Bs, ds.instances = null, ds.instanceCount = 1, ds.thin = !1, qB(Ys)) {
          case "thin": {
            const ss = Ys._thinInstanceDataStorage.matrixData;
            if (!ss) return;
            ds.instances = ss, ds.instanceCount = Math.min(xs.instances, ss.length / 16), ds.thin = !0;
            break
          }
          case "instanced": {
            const ss = this.resources.batchUploads.get(Ys);
            if (!ss || ss.frame !== this.frame || !this.writeBatchCasters(ss)) return;
            break
          }
        }
        ss(ds)
      };
    for (const fs of this.lists.opaqueDraws) xs(fs, this.meshSlots.data, fs.slotOffset / 4);
    this.thinBundle.forEachDrawn(xs)
  }
  writeBatchCasters(ss) {
    const {
      caster: ds
    } = this, xs = ss.packedMatrices, fs = ss.count;
    ds.instances = xs, ds.instanceCount = fs;
    let Bs = -1;
    for (let Gs = 0; Gs < fs; Gs++) {
      const ds = MY(ss.packedRowMesh(Gs));
      ds && Bs < 0 ? (this.casterWorlds.length < 16 * fs && (this.casterWorlds = new Float32Array(xs.length)), this.casterWorlds.set(xs.subarray(0, 16 * Gs)), Bs = Gs) : !ds && Bs >= 0 && (this.casterWorlds.set(xs.subarray(16 * Gs, 16 * Gs + 16), 16 * Bs), Bs++)
    }
    return Bs >= 0 && (ds.instances = this.casterWorlds, ds.instanceCount = Bs), ds.instanceCount > 0
  }
  async reportFailure(ss, ds, xs) {
    const fs = [];
    let Bs = !0;
    for (const [Gs, Ys] of [
        ["vertex", ss.vertex],
        ["fragment", ss.fragment]
      ]) {
      const ss = await Ys.getCompilationInfo();
      for (const ds of ss.messages) Bs &&= "error" !== ds.type, fs.push(`${Gs}:${ds.lineNum}:${ds.linePos} ${ds.type}: ${ds.message}`)
    }
    if (Bs && !ss.packGroup) return this.pipelines.set(ds, !1), console.error(`Lite: pipeline ${ds} failed`, xs), void qj(this.device, "mesh", ss.kind, xs);
    ss.failed || (ss.failed = !0, console.error(`Lite: program ${ss.id} failed`, xs, fs.join("\n"), {
      program: ss.program,
      key: ss.key
    }), qj(this.device, "mesh", ss.kind, xs, Bs ? null : fs[0]))
  }
}

function MY(ss) {
  var ds, xs;
  const fs = null === (ds = ss.y_) || void 0 === ds || null === (xs = ds.aShaderPackItem) || void 0 === xs ? void 0 : xs.x;
  return void 0 !== fs && 0 !== (fs & Uj.g)
}
var tY = xs(56603),
  hY = xs(56605),
  DY = xs(56611),
  sX = xs(56566);
const jX = [0, 3, 1, 4, 2, 5];

function dX(ss, ds, xs, fs, Bs) {
  const Gs = xs[0].width;
  try {
    return Bs ? function(ss, ds, xs) {
      const fs = (0, sX.c)(ss, xs, xs, 6);
      for (let Bs = 0; Bs < 6; Bs++)(0, sX.d)(ss, fs, Bs, ds[jX[Bs]], {
        invertY: !1
      });
      return fs.texture
    }(ss, xs, Gs) : function(ss, ds, xs, fs) {
      const Bs = ss.createTexture({
        label: "sink-cube",
        size: {
          width: xs,
          height: xs,
          depthOrArrayLayers: 6
        },
        format: fs,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let Gs = 0; Gs < 6; Gs++) ss.queue.copyExternalImageToTexture({
        source: ds[jX[Gs]]
      }, {
        texture: Bs,
        origin: {
          x: 0,
          y: 0,
          z: Gs
        }
      }, {
        width: xs,
        height: xs
      });
      return Bs
    }(ds, xs, Gs, 1 === fs ? "r8unorm" : "rgba8unorm")
  } finally {
    xX(xs)
  }
}

function xX(ss) {
  for (const ds of null !== ss && void 0 !== ss ? ss : []) null === ds || void 0 === ds || ds.close()
}
async function fX(ss) {
  const ds = [],
    xs = [];
  if (await Promise.all(ss.map(((ss, fs) => (ds[fs] = null, ss.then((ss => {
      ds[fs] = ss
    }), (ss => {
      xs.push(ss)
    })))))), xs.length > 0) throw xX(ds), xs[0];
  return ds
}
class JX {
  constructor(ss) {
    this.capacity = ss, this.starts = [], this.lengths = [], this.used = 0, ss > 0 && (this.starts.push(0), this.lengths.push(ss))
  }
  allocate(ss) {
    let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.capacity;
    const {
      starts: xs,
      lengths: fs
    } = this;
    for (let Bs = 0; Bs < xs.length && xs[Bs] + ss <= ds; Bs++) {
      if (fs[Bs] < ss) continue;
      const ds = xs[Bs];
      return fs[Bs] === ss ? (xs.splice(Bs, 1), fs.splice(Bs, 1)) : (xs[Bs] += ss, fs[Bs] -= ss), this.used += ss, ds
    }
    return -1
  }
  free(ss, ds) {
    this.used -= ds;
    const xs = Math.min(ss + ds, this.capacity);
    xs > ss && this.release(ss, xs - ss)
  }
  take(ss, ds) {
    const {
      starts: xs,
      lengths: fs
    } = this;
    let Bs = xs.length - 1;
    for (; Bs >= 0 && xs[Bs] > ss;) Bs--;
    if (Bs < 0 || ss + ds > xs[Bs] + fs[Bs]) throw new Error(`RangeAllocator: [${ss}, ${ss+ds}) is not free`);
    const Gs = xs[Bs] + fs[Bs];
    xs[Bs] === ss ? Gs === ss + ds ? (xs.splice(Bs, 1), fs.splice(Bs, 1)) : (xs[Bs] = ss + ds, fs[Bs] = Gs - ss - ds) : (fs[Bs] = ss - xs[Bs], Gs > ss + ds && (xs.splice(Bs + 1, 0, ss + ds), fs.splice(Bs + 1, 0, Gs - ss - ds))), this.used += ds
  }
  grow(ss) {
    const ds = this.capacity;
    this.capacity = ss, this.release(ds, ss - ds)
  }
  truncate(ss) {
    const {
      starts: ds,
      lengths: xs
    } = this;
    for (let fs = ds.length - 1; fs >= 0 && ds[fs] + xs[fs] > ss; fs--) ds[fs] >= ss ? (ds.splice(fs, 1), xs.splice(fs, 1)) : xs[fs] = ss - ds[fs];
    this.capacity = ss
  }
  release(ss, ds) {
    const {
      starts: xs,
      lengths: fs
    } = this;
    let Bs = 0,
      Gs = xs.length;
    for (; Bs < Gs;) {
      const ds = Bs + Gs >> 1;
      xs[ds] < ss ? Bs = ds + 1 : Gs = ds
    }
    const Ys = Bs,
      Xs = Ys > 0 && xs[Ys - 1] + fs[Ys - 1] === ss,
      rs = Ys < xs.length && ss + ds === xs[Ys];
    Xs && rs ? (fs[Ys - 1] += ds + fs[Ys], xs.splice(Ys, 1), fs.splice(Ys, 1)) : Xs ? fs[Ys - 1] += ds : rs ? (xs[Ys] = ss, fs[Ys] += ds) : (xs.splice(Ys, 0, ss), fs.splice(Ys, 0, ds))
  }
}
const BX = 256;
class GX {
  constructor(ss, ds) {
    let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = ss, this.onReplaced = ds, this.mergeGap = xs, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.pL = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const Bs = Math.max(BX, Math.ceil(fs / BX) * BX);
    this.bytes = new Uint8Array(Bs), this.words = new Uint32Array(this.bytes.buffer), this.pL = new JX(Bs / BX)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(ss) {
    return Math.max(1, Math.ceil(ss / BX)) * BX
  }
  allocate(ss) {
    let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss;
    const fs = GX.slotBytes(ss),
      Bs = fs / BX;
    let Gs = this.pL.allocate(Bs);
    Gs < 0 && (this.grow(this.pL.capacity + Bs), Gs = this.pL.allocate(Bs));
    const Ys = Gs * BX;
    return this.growTo(Ys + Math.max(xs, fs)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, Ys, Ys + fs), ds && this.bytes.set(new Uint8Array(ds.buffer, ds.byteOffset, Math.min(ds.byteLength, fs)), Ys), this.markDirty(Ys, Ys + fs), Ys
  }
  growTo(ss) {
    const ds = Math.ceil(ss / BX);
    ds > this.pL.capacity && this.grow(ds)
  }
  free(ss, ds) {
    this.freed.push(ss, ds)
  }
  write(ss, ds, xs, fs) {
    let Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (fs <= 0) return;
    fs <= 1024 && 0 === (3 & (ss | xs | fs)) ? this.copyWords(ss >> 2, ds.buffer, xs >> 2, fs >> 2) : this.bytes.set(new Uint8Array(ds.buffer, xs, fs), ss);
    let Gs = ss + fs;
    if (Bs) {
      const ds = ss + 4 * Math.ceil(fs / 4);
      this.bytes.fill(0, Gs, ds), Gs = ds
    }
    this.markDirty(ss, Gs)
  }
  copyWords(ss, ds, xs, fs) {
    let Bs = this.sourceWords.get(ds);
    Bs || (Bs = new Uint32Array(ds, 0, ds.byteLength >> 2), this.sourceWords.set(ds, Bs));
    const Gs = this.words;
    for (let Ys = 0; Ys < fs; Ys++) Gs[ss + Ys] = Bs[xs + Ys]
  }
  move(ss, ds, xs) {
    this.bytes.copyWithin(ds, ss, ss + xs), this.markDirty(ds, ds + xs)
  }
  flush() {
    for (const ds of this.retired) this.onReplaced(ds), ds.destroy();
    this.retired.length = 0;
    const ss = this.dirtyStarts.length;
    if (ss > 0) {
      const {
        dirtyStarts: ds,
        dirtyEnds: xs,
        order: fs
      } = this;
      fs.length = ss;
      for (let Xs = 0; Xs < ss; Xs++) fs[Xs] = Xs;
      ss > 1 && fs.sort(((ss, xs) => ds[ss] - ds[xs]));
      const Bs = this.mergeGap;
      let Gs = ds[fs[0]],
        Ys = xs[fs[0]];
      for (let Xs = 1; Xs < ss; Xs++) {
        const ss = fs[Xs];
        ds[ss] - Ys <= Bs ? Ys = Math.max(Ys, xs[ss]) : (this.send(Gs, Ys), Gs = ds[ss], Ys = xs[ss])
      }
      this.send(Gs, Ys), ds.length = 0, xs.length = 0
    }
    this.holding = !1
  }
  TE() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const ss = this.freed;
    for (let ds = 0; ds < ss.length; ds += 2) this.pL.free(ss[ds] / BX, ss[ds + 1] / BX);
    ss.length = 0
  }
  send(ss, ds) {
    this.device.queue.writeBuffer(this.gpu, ss, this.bytes.buffer, ss, ds - ss);
    for (const xs of this.replaced) {
      const fs = Math.min(ds, xs.size);
      fs > ss && this.device.queue.writeBuffer(xs, ss, this.bytes.buffer, ss, fs - ss)
    }
  }
  markDirty(ss, ds) {
    ss &= -4, ds = ds + 3 & -4, this.holding ? (this.dirtyStarts.push(ss), this.dirtyEnds.push(ds)) : this.send(ss, ds)
  }
  grow(ss) {
    const ds = this.pL.capacity,
      xs = Math.max(2 * ds, ss),
      fs = new Uint8Array(xs * BX);
    fs.set(this.bytes);
    const Bs = this.gpu;
    this.gpu = this.createGpu(fs.byteLength), this.bytes = fs, this.words = new Uint32Array(fs.buffer), this.pL.grow(xs), Bs && (this.replaced.push(Bs), this.onReplaced(Bs)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, ds * BX)
  }
  createGpu(ss) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: ss,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function YX(ss) {
  return Array.isArray(ss) ? new Float32Array(ss) : ss
}

function XX(ss, ds, xs, fs, Bs) {
  const Gs = ns(Bs),
    Ys = Math.min(Bs, fs.byteLength);
  if (Gs === Ys && fs.byteOffset % 4 === 0) return void ss.queue.writeBuffer(ds, xs, fs.buffer, fs.byteOffset, Gs);
  const Xs = new Uint8Array(Gs);
  Xs.set(new Uint8Array(fs.buffer, fs.byteOffset, Ys)), ss.queue.writeBuffer(ds, xs, Xs)
}

function rX(ss, ds, xs) {
  const fs = "linear",
    Bs = "nearest";
  let Gs = Bs,
    Ys = Bs,
    Xs = "nearest",
    rs = !ds;
  switch (ss) {
    case 11:
      Gs = fs, Ys = fs;
      break;
    case 3:
      Gs = fs, Ys = fs, Xs = ds ? "linear" : "nearest";
      break;
    case 8:
      Xs = ds ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      Ys = fs;
      break;
    case 6:
      Ys = fs, Xs = ds ? "linear" : "nearest";
      break;
    case 7:
      Ys = fs, rs = !0;
      break;
    case 9:
      Gs = fs;
      break;
    case 10:
      Gs = fs, Xs = ds ? "linear" : "nearest";
      break;
    case 2:
      Gs = fs, Ys = fs, xs > 1 ? (Xs = "linear", rs = !1) : rs = !0;
      break;
    case 12:
      Gs = fs, rs = !0;
      break;
    default:
      rs = !0
  }
  return xs > 1 && !rs ? {
    magFilter: fs,
    minFilter: fs,
    mipmapFilter: "linear",
    maxAnisotropy: xs
  } : {
    magFilter: Gs,
    minFilter: Ys,
    mipmapFilter: Xs,
    ...rs ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function EX(ss) {
  return 0 === ss ? "clamp-to-edge" : 2 === ss ? "mirror-repeat" : "repeat"
}
class qX {
  constructor(ss, ds) {
    let {
      vertexArena: xs = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = ss, this.device = ds, this.buffers = new WeakMap, this.Kxs = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = xs ? this.createArena() : null
  }
  createArena() {
    return new GX(this.device, (ss => {
      var ds;
      null === (ds = this.onDestroy) || void 0 === ds || ds.call(this, ss), this.gpuBuffersVersion++
    }))
  }
  rebind(ss, ds) {
    this.engine = ss, this.device = ds, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const xs of this.liveUploads) xs.rebind();
    for (const xs of this.rebindWaiters.splice(0)) xs()
  }
  flushUploads() {
    var ss;
    null === (ss = this.arena) || void 0 === ss || ss.flush()
  }
  endUploadFrame() {
    var ss;
    null === (ss = this.arena) || void 0 === ss || ss.TE()
  }
  vertexBufferCreated(ss, ds, xs) {
    let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xs ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(ss);
    const Bs = YX(ds);
    ss.capacity = Bs.byteLength, this.buffers.set(ss, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: xs && null !== this.arena,
      pending: Bs,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: fs
    })
  }
  vertexBufferUpdated(ss, ds) {
    let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      fs = arguments.length > 3 ? arguments[3] : void 0;
    const Bs = this.buffers.get(ss);
    if (!Bs) return;
    const Gs = YX(ds),
      Ys = void 0 === fs ? Gs.byteLength : Math.min(fs, Gs.byteLength);
    this.update(Bs, Gs, xs, Ys)
  }
  vertexBufferFloatsUpdated(ss, ds, xs, fs) {
    const Bs = this.buffers.get(ss);
    if (!Bs) return;
    const Gs = xs * Float32Array.BYTES_PER_ELEMENT,
      Ys = (fs - xs) * Float32Array.BYTES_PER_ELEMENT;
    Bs.slot >= 0 && Ys > 0 && Gs + Ys <= Bs.size ? this.writeSlot(Bs, Gs, ds, ds.byteOffset + Gs, Ys, !1) : Bs.gpu && Ys > 0 && Gs + Ys <= Bs.gpu.size ? this.device.queue.writeBuffer(Bs.gpu, Gs, ds.buffer, ds.byteOffset + Gs, Ys) : this.update(Bs, ds.subarray(xs, fs), Gs, Ys)
  }
  indexBufferCreated(ss, ds) {
    let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(ss);
    const fs = function(ss) {
      if (ss instanceof Uint16Array || ss instanceof Uint32Array) return ss;
      for (let ds = 0; ds < ss.length; ds++)
        if (ss[ds] >= 65535) return new Uint32Array(ss);
      return new Uint16Array(ss)
    }(ds);
    ss.is32Bits = 4 === fs.BYTES_PER_ELEMENT, ss.capacity = fs.byteLength, this.buffers.set(ss, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: fs,
      ownsPending: fs !== ds,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: xs
    })
  }
  bufferDeleted(ss) {
    const ds = this.buffers.get(ss);
    null !== ds && void 0 !== ds && ds.gpu ? (this.destroyBuffer(ds.gpu), this.gpuBuffersVersion++) : ds && ds.slot >= 0 && (this.arena.free(ds.slot, ds.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(ss)
  }
  update(ss, ds, xs, fs) {
    if (ss.slot >= 0) this.updateSlot(ss, ds, xs, fs);
    else if (ss.gpu) {
      if (xs + ns(fs) > ss.gpu.size) {
        const ds = this.device.createBuffer({
            label: ss.label,
            size: ns(Math.max(2 * ss.gpu.size, xs + fs)),
            usage: ss.usage | GPUBufferUsage.COPY_SRC
          }),
          Bs = this.device.createCommandEncoder();
        Bs.copyBufferToBuffer(ss.gpu, 0, ds, 0, ss.gpu.size), this.device.queue.submit([Bs.finish()]), this.destroyBuffer(ss.gpu), this.gpuBuffersVersion++, ss.gpu = ds
      }
      XX(this.device, ss.gpu, xs, ds, fs)
    } else {
      const Gs = new Uint8Array(ds.buffer, ds.byteOffset, fs),
        Ys = ss.pending;
      if (Ys && ss.ownsPending && xs + fs <= Ys.byteLength) new Uint8Array(Ys.buffer, Ys.byteOffset, Ys.byteLength).set(Gs, xs);
      else if (Ys && 0 === xs && fs === Ys.byteLength && ds.byteLength === fs) ss.pending = ds, ss.ownsPending = !1;
      else {
        var Bs;
        const ds = new Uint8Array(Math.max(null !== (Bs = null === Ys || void 0 === Ys ? void 0 : Ys.byteLength) && void 0 !== Bs ? Bs : 0, xs + fs));
        Ys && ds.set(new Uint8Array(Ys.buffer, Ys.byteOffset, Ys.byteLength)), ds.set(Gs, xs), ss.pending = ds, ss.ownsPending = !0
      }
    }
  }
  updateSlot(ss, ds, xs, fs) {
    const Bs = this.arena;
    xs + ns(fs) > ss.size && (ss.size = ns(Math.max(2 * ss.size, xs + fs)), Bs.growTo(ss.slot + ss.size), this.gpuBuffersVersion++), 0 === fs ? this.writeSlot(ss, xs, KX, 0, 4, !1) : this.writeSlot(ss, xs, ds, ds.byteOffset, fs, !0)
  }
  writeSlot(ss, ds, xs, fs, Bs, Gs) {
    const Ys = ds + (Gs ? ns(Bs) : Bs);
    Ys > ss.slotBytes && this.moveSlot(ss, Ys), this.arena.write(ss.slot + ds, xs, fs, Bs, Gs)
  }
  moveSlot(ss, ds) {
    const xs = this.arena,
      fs = GX.slotBytes(Math.max(ds, Math.min(2 * ss.slotBytes, ss.size))),
      Bs = xs.allocate(fs, null, ss.size);
    xs.move(ss.slot, Bs, ss.slotBytes), xs.free(ss.slot, ss.slotBytes), ss.slot = Bs, ss.slotBytes = fs, this.gpuBuffersVersion++
  }
  cover(ss, ds) {
    const xs = this.buffers.get(ss);
    if (!xs || xs.slot < 0) return !1;
    const fs = Math.min(ds, xs.size);
    return !(fs <= xs.slotBytes) && (this.moveSlot(xs, fs), !0)
  }
  destroyBuffer(ss) {
    var ds;
    null === (ds = this.onDestroy) || void 0 === ds || ds.call(this, ss), ss.destroy()
  }
  gpuBuffer(ss) {
    const ds = this.buffers.get(ss);
    if (!ds) return null;
    if (ds.slot >= 0) return this.arena.buffer;
    if (ds.arena && ds.pending) {
      const ss = ds.pending,
        xs = this.arena;
      return ds.size = ns(ss.byteLength), ds.slotBytes = GX.slotBytes(function(ss) {
        const ds = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength);
        let xs = ds.length;
        if (ss.byteOffset % 4 === 0) {
          for (; xs % 4 !== 0 && 0 === ds[xs - 1];) xs--;
          if (xs % 4 === 0) {
            const ds = new Uint32Array(ss.buffer, ss.byteOffset, xs / 4);
            let fs = ds.length;
            for (; fs > 0 && 0 === ds[fs - 1];) fs--;
            xs = 4 * fs
          }
        }
        for (; xs > 0 && 0 === ds[xs - 1];) xs--;
        return xs
      }(ss)), ds.slot = xs.allocate(ds.slotBytes, ss, ds.size), ds.pending = null, xs.buffer
    }
    if (!ds.gpu && ds.pending) {
      const ss = ds.pending;
      ds.gpu = this.device.createBuffer({
        label: ds.label,
        size: ns(ss.byteLength),
        usage: ds.usage
      }), XX(this.device, ds.gpu, 0, ss, ss.byteLength), ds.pending = null
    }
    return ds.gpu
  }
  gpuOffset(ss) {
    var ds, xs;
    const fs = null !== (ds = null === (xs = this.buffers.get(ss)) || void 0 === xs ? void 0 : xs.slot) && void 0 !== ds ? ds : -1;
    return fs < 0 ? 0 : fs
  }
  gpuEnd(ss) {
    var ds, xs;
    const fs = this.buffers.get(ss);
    return fs ? fs.slot >= 0 ? fs.slot + fs.size : null !== (ds = null === (xs = fs.gpu) || void 0 === xs ? void 0 : xs.size) && void 0 !== ds ? ds : 0 : 0
  }
  vertexInput(ss, ds, xs) {
    var fs, Bs, Gs, Ys;
    return null !== (fs = null !== (Bs = xs && this.modelInput(xs, ds)) && void 0 !== Bs ? Bs : null === (Gs = null !== (Ys = this.Kxs.get(ss)) && void 0 !== Ys ? Ys : this.batchUploads.get(ss)) || void 0 === Gs ? void 0 : Gs.inputs[ds]) && void 0 !== fs ? fs : null
  }
  modelInput(ss, ds) {
    const xs = this.geometrySlot(ss);
    let fs = xs.inputs.get(ds);
    if (void 0 === fs) {
      const Bs = ss.vertexAttributes.find((ss => ss.kind === ds));
      fs = Bs ? new Lj(this.modelKey(xs, Bs.data, !1), Bs.offset, Bs.stride, Bs.components, !1, Bs.glType, Bs.isNormalized) : null, xs.inputs.set(ds, fs)
    }
    return fs
  }
  modelIndex(ss) {
    return ss.indexData && this.modelKey(this.geometrySlot(ss), ss.indexData, !0)
  }
  geometrySlot(ss) {
    var ds;
    let xs = ss.gpu[cs.h.lite];
    if ((null === (ds = xs) || void 0 === ds ? void 0 : ds.epoch) !== this.epoch) {
      const ds = new Map,
        fs = () => {
          for (const ss of ds.values()) this.bufferDeleted(ss)
        },
        Bs = ss => {
          const xs = ds.get(ss);
          xs && this.vertexBufferUpdated(xs, ss)
        };
      xs = {
        keys: ds,
        inputs: new Map,
        release: fs,
        updated: Bs,
        epoch: this.epoch
      }, ss.gpu[cs.h.lite] = xs
    }
    return xs
  }
  modelKey(ss, ds, xs) {
    let fs = ss.keys.get(ds);
    if (!fs) {
      if (xs) {
        const ss = {
          capacity: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(ss, ds, "model-indices"), fs = ss
      } else fs = {
        capacity: 0
      }, this.vertexBufferCreated(fs, ds, !1, "model-vertices");
      ss.keys.set(ds, fs)
    }
    return fs
  }
  indexFormat(ss) {
    return ss.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(ss, ds) {
    --ss.refs > 0 || (this.releaseTexture(ss), xX(ss.images), null !== ds && this.textures.delete(ds))
  }
  load(ss, ds) {
    const {
      epoch: xs
    } = this, fs = ds.decoded = async function(ss) {
      if ("cube" === ss.kind) return async function(ss) {
        if (6 !== ss.length) throw new Error(`${ss.length} files where six faces were expected`);
        const ds = await fX(ss.map((ss => jj(ss)))),
          xs = ds[0].width;
        return fX(ds.map((async ss => {
          if (ss.width === xs && ss.height === xs) return ss;
          try {
            return await createImageBitmap(ss, {
              ...Ds,
              resizeWidth: xs,
              resizeHeight: xs
            })
          } finally {
            ss.close()
          }
        })))
      }(ss.files);
      if ("data" === ss.kind && ss.data) return [await createImageBitmap(new Blob([ss.data]), Ds)];
      return [await jj(NX(ss))]
    }(ss.source).then((ss => {
      0 === ds.refs || xs !== this.epoch ? xX(ss) : ds.images = ss
    }));
    this.track(ds, NX(ss.source), fs, (() => {
      ds.wanted && !ds.failed && ds.refs > 0 && this.upload(ss, ds)
    }))
  }
  canvasUpdated(ss, ds, xs) {
    const {
      state: fs
    } = this.textureSlot(ss);
    fs.dynamicSource = {
      invertY: ds,
      premultiplied: xs
    }, fs.dynamic && this.pushDynamic(ss.source, fs)
  }
  bindEngineTexture(ss, ds) {
    this.handleBindings.set(ss, ds)
  }
  async atlasArrays(ss) {
    const {
      device: ds,
      epoch: xs
    } = this;
    let fs;
    try {
      fs = await xj(ds, ss)
    } catch (Gs) {
      if (xs === this.epoch) {
        if (!Ej(ds)) throw Gs;
        await new Promise((ss => {
          this.rebindWaiters.push(ss)
        }))
      }
      return this.atlasArrays(ss)
    }
    if (fs.forEach(((ds, xs) => {
        this.atlasSources.has(ds) || this.atlasSources.set(ds, {
          sources: ss,
          index: xs,
          stride: fs[0].layers
        })
      })), xs !== this.epoch) return fs;
    const Bs = (0, tY.c)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const Ys of fs) this.handleBindings.has(Ys) || this.handleBindings.set(Ys, {
      view: Ys.texture.createView({
        dimension: "2d-array"
      }),
      sampler: Bs
    });
    return fs
  }
  boundTexture(ss) {
    const ds = this.handleBindings.get(ss);
    if (ds) return ds;
    const xs = this.atlasSources.get(ss);
    if (xs) return this.rebuildAtlas(ss, xs), null;
    const fs = ss;
    if (fs.released) return null;
    const Bs = this.textureSlot(fs, !0),
      {
        state: Gs
      } = Bs;
    if (!Gs.view && (Gs.wanted = !0, Gs.loading || Gs.failed || this.upload(fs, Gs), !Gs.view)) return null;
    const Ys = this.chosenSampler(fs, Bs),
      Xs = Bs.bound;
    return Xs && Xs.view === Gs.view && Xs.sampler === Ys ? Xs : (Bs.bound = {
      view: Gs.view,
      sampler: Ys
    }, Bs.bound)
  }
  rebuildAtlas(ss, ds) {
    let {
      sources: xs,
      index: fs,
      stride: Bs
    } = ds;
    if (this.atlasRebuilds.has(ss)) return;
    this.atlasRebuilds.add(ss);
    const {
      epoch: Gs
    } = this;
    this.atlasArrays(xs).then((ds => {
      ds[0].layers === Bs && ds[fs] ? Gs === this.epoch && this.handleBindings.set(ss, this.handleBindings.get(ds[fs])) : console.error(`Lite: the new device splits the atlas ${sj(xs.urls[0])} into other arrays than its materials read`)
    }), (ss => {
      console.error(`Lite: could not build the atlas ${sj(xs.urls[0])} again on a new device`, ss)
    }))
  }
  textureLoaded(ss) {
    var ds, xs;
    return null !== (ds = null === (xs = this.heldSlot(ss)) || void 0 === xs ? void 0 : xs.state.decoded) && void 0 !== ds ? ds : null
  }
  textureFailed(ss) {
    var ds;
    return !0 === (null === (ds = this.heldSlot(ss)) || void 0 === ds ? void 0 : ds.state.failed)
  }
  heldSlot(ss) {
    const ds = ss.gpu[cs.h.lite];
    return (null === ds || void 0 === ds ? void 0 : ds.epoch) === this.epoch ? ds : void 0
  }
  chosenSampler(ss, ds) {
    const {
      samplingMode: xs,
      wrapU: fs,
      wrapV: Bs
    } = ss.sampler, Gs = ds.state.hasMips, Ys = function(ss, ds) {
      const {
        bilinear: xs,
        trilinear: fs
      } = cs.i;
      return !ds && ss !== xs || 11 !== ss && ss !== fs && ss !== xs ? 1 : 4
    }(xs, Gs), Xs = ds.sampler;
    if (Xs && Xs.samplingMode === xs && Xs.hasMips === Gs && Xs.anisotropy === Ys && Xs.wrapU === fs && Xs.wrapV === Bs) return Xs.sampler;
    const rs = this.samplerFor(xs, Gs, Ys, fs, Bs);
    return ds.sampler = {
      samplingMode: xs,
      hasMips: Gs,
      anisotropy: Ys,
      wrapU: fs,
      wrapV: Bs,
      sampler: rs
    }, rs
  }
  releaseTexture(ss) {
    var ds, xs;
    ss.view && (null === (xs = this.onDestroy) || void 0 === xs || xs.call(this, ss.view));
    null === (ds = ss.destroy) || void 0 === ds || ds.call(ss)
  }
  textureSlot(ss) {
    let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const xs = ss.gpu[cs.h.lite];
    if ((null === xs || void 0 === xs ? void 0 : xs.epoch) === this.epoch) return xs;
    const fs = function(ss) {
      let {
        source: ds,
        sampler: xs
      } = ss;
      return "canvas" === ds.kind ? null : `${ds.kind}|${NX(ds)}|${xs.noMipmap}|${xs.samplingMode}|${xs.invertY}`
    }(ss);
    let Bs = null === fs ? void 0 : this.textures.get(fs);
    var Gs;
    Bs || (Bs = {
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
      dynamicSource: null !== (Gs = null === xs || void 0 === xs ? void 0 : xs.state.dynamicSource) && void 0 !== Gs ? Gs : null
    }, null !== fs && (this.textures.set(fs, Bs), this.load(ss, Bs), ds && !xs && this.firstBindDecodes++));
    Bs.refs++;
    const Ys = Bs,
      {
        epoch: Xs
      } = this,
      rs = {
        state: Bs,
        bound: null,
        sampler: null,
        release: () => {
          Xs === this.epoch && this.releaseSlot(Ys, fs)
        },
        epoch: Xs
      };
    return ss.gpu[cs.h.lite] = rs, rs
  }
  samplerFor(ss, ds, xs, fs, Bs) {
    const Gs = `${ss}|${ds}|${xs}|${fs}|${Bs}`;
    let Ys = this.samplers.get(Gs);
    if (!Ys) {
      const Xs = {
        ...rX(ss, ds, xs),
        addressModeU: EX(fs),
        addressModeV: EX(Bs)
      };
      Ys = (0, tY.c)(this.engine, Xs), this.samplers.set(Gs, Ys)
    }
    return Ys
  }
  upload(ss, ds) {
    const {
      source: xs,
      sampler: fs
    } = ss;
    ds.hasMips = !fs.noMipmap, "canvas" === xs.kind ? this.createDynamic(xs, ds) : "cube" === xs.kind ? this.uploadCube(ds, xs.luminance) : this.uploadImage(ds, !0 === fs.invertY, xs.url)
  }
  uploadImage(ss, ds, xs) {
    const [fs] = ss.images;
    ss.images = null;
    const {
      epoch: Bs
    } = this, Gs = (0, hY.c)(this.engine, fs, {
      mipMaps: ss.hasMips,
      invertY: ds,
      srgb: !1
    }).then((ds => {
      fs.close(), 0 !== ss.refs && Bs === this.epoch ? (ss.view = ds.view, ss.destroy = ds.texture.destroy.bind(ds.texture)) : ds.texture.destroy()
    }));
    this.track(ss, xs, Gs)
  }
  track(ss, ds, xs, fs) {
    const {
      epoch: Bs
    } = this;
    ss.loading = !0, this.pending++, xs.catch((xs => {
      Bs === this.epoch && (ss.failed = !0, console.warn(`Lite: could not load texture ${sj(ds)}`, xs))
    })).finally((() => {
      Bs === this.epoch && (ss.loading = !1, this.pending--, null === fs || void 0 === fs || fs())
    }))
  }
  uploadCube(ss, ds) {
    const xs = ss.images;
    ss.images = null;
    const fs = dX(this.engine, this.device, xs, (0, cs.u)(ds), ss.hasMips);
    ss.view = fs.createView({
      dimension: "cube"
    }), ss.destroy = () => {
      fs.destroy()
    }
  }
  createDynamic(ss, ds) {
    const {
      canvas: xs
    } = ss, fs = (0, DY.e)(this.engine, Math.max(1, xs.width), Math.max(1, xs.height), {
      mipMaps: ds.hasMips,
      srgb: !1
    });
    ds.dynamic = fs, ds.view = fs.view, ds.destroy = () => {
      fs.texture.destroy()
    }, this.pushDynamic(ss, ds)
  }
  pushDynamic(ss, ds) {
    const xs = ds.dynamicSource,
      fs = ds.dynamic,
      {
        canvas: Bs
      } = ss;
    if (xs && fs && 0 !== Bs.width && 0 !== Bs.height) return Bs.width !== fs.width || Bs.height !== fs.height ? (this.releaseTexture(ds), ds.dynamic = null, ds.view = null, void this.createDynamic(ss, ds)) : void(0, DY.f)(this.engine, fs, Bs, {
      invertY: xs.invertY,
      premultiplyAlpha: xs.premultiplied
    })
  }
}

function NX(ss) {
  return "cube" === ss.kind ? ss.rootUrl : "canvas" === ss.kind ? "canvas" : ss.url
}
const KX = new Uint8Array(4);
var wX = xs(42069);

function LX(ss) {
  const ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  ss._colorAttachment.storeOp = ss._targetSignature._sampleCount > 1 ? ds : "store";
  const xs = ss._renderPassDescriptor.depthStencilAttachment;
  xs && (xs.depthStoreOp = ds, xs.stencilStoreOp && (xs.stencilStoreOp = ds))
}
var VX = xs(40997),
  FX = xs(40487),
  iX = xs(40531),
  OX = xs(40565),
  pX = xs(43112);
const uX = new Float64Array([1, 1, 1]),
  gX = new Float64Array([0, 1, 0]),
  eX = new Float64Array(4),
  RX = new Float32Array(16),
  SX = new Float64Array(3),
  bX = new Float64Array(4);

function WX(ss, ds, xs) {
  ss.fov = ds.fov, ss.near = ds.near, ss.far = ds.far, ss.renderWidth = xs.renderWidth, ss.renderHeight = xs.renderHeight, (0, OX.w)(ds.holderRotation, 0, eX, 0), (0, OX.c)(uX, 0, eX, 0, ds.holderPosition, 0, RX);
  const fs = ds.Vds;
  SX[0] = fs[0], SX[1] = fs[1], SX[2] = fs[2] + 1;
  const Bs = ss.viewMatrix;
  (0, OX.o)(fs, SX, gX, Bs), (0, OX.k)(Bs, 0, Bs), (0, OX.r)(Bs, RX, 0, Bs), (0, OX.k)(Bs, 0, Bs);
  const Gs = ss.worldMatrix;
  (0, OX.k)(Bs, 0, Gs), ss.eye[0] = Gs[12], ss.eye[1] = Gs[13], ss.eye[2] = Gs[14], bX[0] = ss.fov, bX[1] = ss.renderWidth / ss.renderHeight, bX[2] = ss.near, bX[3] = ss.far, (0, OX.t)(bX, ss.projectionMatrix), (0, OX.r)(Bs, ss.projectionMatrix, 0, ss.viewProjectionMatrix), (0, pX.g)(ss.viewProjectionMatrix, ss.frustum)
}

function cX(ss, ds) {
  let xs = ss.frustumPlanes;
  xs || (xs = ss.frustumPlanes = Array.from({
    length: 6
  }, (() => new VX.b(0, 0, 0, 0))));
  for (let fs = 0; fs < 6; fs++) {
    const ss = xs[fs].normal;
    ss._x = ds[4 * fs], ss._y = ds[4 * fs + 1], ss._z = ds[4 * fs + 2], ss._isDirty = !0, xs[fs].d = ds[4 * fs + 3]
  }
}

function HX(ss, ds) {
  const xs = ds.clearColor;
  ss.clearColour[0] = xs.r, ss.clearColour[1] = xs.g, ss.clearColour[2] = xs.b, ss.clearColour[3] = xs.a;
  const fs = ds.ambientColor;
  ss.ambientColour[0] = fs.r, ss.ambientColour[1] = fs.g, ss.ambientColour[2] = fs.b, ss.animationRatio = ds.animationRatio, ss.frameId = ds.frameId, ss.version++
}

function vX(ss, ds) {
  (0, iX.E)(ds, ss.skyLightColour, 0, ss.ambientLightColour, 0), ss.qBs.set(ds.qBs)
}

function UX(ss) {
  const ds = ss.model.view;
  return ds.animTick = (0, FX.f)(), ds.timeMs = performance.now(), HX(ds, ss.Dw), ss.lq.eK && vX(ds, ss), ss.model.update(ds.frameId), ds
}

function TX(ss) {
  const ds = ss.Dw,
    {
      view: xs,
      Lds: fs
    } = ss.model;
  return WX(xs, fs, ds.IK()), ds.onBeforeRenderObservable.notifyObservers(ds), cX(ds, xs.frustum), ds.onBeforeCameraRenderObservable.notifyObservers(ds.activeCamera), UX(ss)
}
var yX = xs(40642),
  ZX = xs(41057);

function CX(ss) {
  var ds, xs;
  const fs = (0, bs.jb)(ss);
  if (!fs || fs.diffuseTexture && (0, ZX.h)(ss)) return null;
  const Bs = null === (ds = (0, bs.C)(fs, Rs.k.name)) || void 0 === ds ? void 0 : ds.state,
    Gs = null === (xs = (0, bs.C)(fs, qY.c.name)) || void 0 === xs ? void 0 : xs.state,
    Ys = new Float32Array(16);
  return function(ss, ds, xs, fs, Bs) {
    var Gs, Ys;
    const Xs = gf;
    Bs.set(ss.diffuseColor, Xs.diffuse), Bs[Xs.diffuse + 3] = ss.alpha, Bs.set(ss.ambientColor, Xs.ambientAndCutoff), Bs[Xs.ambientAndCutoff + 3] = ss.alphaCutOff, Bs.set(ss.emissiveColor, Xs.emissiveAndLevel), Bs[Xs.emissiveAndLevel + 3] = null !== (Gs = null === (Ys = ss.diffuseTexture) || void 0 === Ys ? void 0 : Ys.level) && void 0 !== Gs ? Gs : 1, Bs[Xs.anim + 3] = fs ? 1 : 0, null !== ds && void 0 !== ds && ds.animDataPerTex ? (Bs[Xs.anim + 1] = FX.c, Bs[Xs.anim + 2] = ds.animDataPerTex.length / 3 - 1) : xs && (Bs[Xs.anim + 1] = xs.numAnimStates, Bs[Xs.anim + 2] = xs.ticksPerAnimState)
  }(fs, Bs, Gs, (0, ZX.n)(ss), Ys), {
    model: fs,
    atlas: Bs,
    texture: Bs ? "atlas" : fs.diffuseTexture ? "single" : "none",
    animated: Bs ? !!Bs.animDataPerTex : !!Gs,
    liquid: (0, ZX.l)(ss),
    customRenderMat: (0, ZX.h)(ss),
    uniformData: Ys
  }
}
var AX = xs(4609);
class zX {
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
class aX {
  constructor(ss, ds) {
    this.arena = ss, this.pL = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.pL = new JX(ds);
    const xs = new zX(ds);
    xs.buffer = this.createBuffer(xs, !1), this.backings.push(xs), this.refresh()
  }
  get capacity() {
    return this.pL.capacity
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
    for (const ds of this.backings) ss += ds.units * (this.arena.unitBytes + (ds.twin ? this.arena.twinUnitBytes : 0));
    return ss
  }
  holds(ss) {
    return ss.start + ss.length <= this.usable
  }
  bindable(ss) {
    return !ss || !!this.twin
  }
  draws(ss, ds) {
    return this.holds(ss) && this.bindable(ds)
  }
  lost(ss) {
    return this.dropped || ss.start + ss.length > this.capacity
  }
  write(ss, ds) {
    const {
      device: xs,
      unitBytes: fs
    } = this.arena;
    for (const Bs of this.backings) {
      const Gs = (Bs.units - ss.start) * fs;
      Gs > 0 && xs.queue.writeBuffer(Bs.buffer, ss.start * fs, ds, 0, Math.min(ds.byteLength, Gs))
    }
  }
  writeLight(ss, ds) {
    const {
      device: xs,
      twinUnitBytes: fs,
      verticesPerUnit: Bs
    } = this.arena, {
      light: Gs,
      count: Ys
    } = this.arena.twinLight(ds, Math.min(ds.length, ss.length * Bs));
    for (const Xs of this.backings) {
      Xs.twin || (Xs.twin = this.createBuffer(Xs, !0));
      const ds = (Xs.units - ss.start) * Bs;
      ds > 0 && xs.queue.writeBuffer(Xs.twin, ss.start * fs, Gs, 0, Math.min(Ys, ds))
    }
  }
  grow(ss) {
    this.arena.assertNotDrawing();
    const {
      device: ds,
      unitBytes: xs,
      label: fs
    } = this.arena, Bs = this.backings[this.backings.length - 1], Gs = new zX(ss), Ys = ds.createCommandEncoder({
      label: `${fs}-grow`
    });
    Gs.buffer = this.createBuffer(Gs, !1), Ys.copyBufferToBuffer(Bs.buffer, 0, Gs.buffer, 0, Bs.units * xs), Bs.twin && (Gs.twin = this.createBuffer(Gs, !0), Ys.copyBufferToBuffer(Bs.twin, 0, Gs.twin, 0, Bs.units * this.arena.twinUnitBytes)), ds.queue.submit([Ys.finish()]), this.backings.push(Gs), this.pL.grow(ss)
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
  createBuffer(ss, ds) {
    const {
      device: xs,
      unitBytes: fs,
      twinUnitBytes: Bs,
      usage: Gs,
      label: Ys
    } = this.arena;
    xs.pushErrorScope("out-of-memory");
    const Xs = xs.createBuffer({
      label: ds ? `${Ys}-light` : Ys,
      size: ss.units * (ds ? Bs : fs),
      usage: (ds ? this.arena.twinUsage : Gs) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, xs.popErrorScope().then((xs => {
      this.arena.awaitingVerdict--, this.settle(ss, ds, !xs, !0)
    }), (xs => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${Ys} buffer, taken as failed: ${String(xs)}`), this.settle(ss, ds, !1, !1)
    })), Xs
  }
  settle(ss, ds, xs, fs) {
    const Bs = this.backings.indexOf(ss);
    if (!(this.dropped || Bs < 0)) {
      if (!xs) {
        if (fs && this.arena.ranOutOfMemory(ss.units, ss.units * (ds ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === Bs) return void this.drop();
        for (const ss of this.backings.splice(Bs)) ss.destroy();
        return this.pL.truncate(this.backings[Bs - 1].units), this.growable = !1, void this.promote()
      }
      ds ? ss.twinReady = !0 : (ss.bufferReady = !0, this.arena.allocatedBuffer(ss.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: ss
    } = this;
    let ds = 0;
    for (; ds + 1 < ss.length && ss[ds].ready && ss[ds + 1].ready;) ds++;
    for (const xs of ss.splice(0, ds)) xs.destroy();
    this.refresh()
  }
  refresh() {
    const ss = this.backings[0];
    this.buffer = ss.buffer, this.twin = ss.twinReady ? ss.twin : null, this.usable = !this.dropped && ss.bufferReady ? ss.units : 0
  }
}
class lX {
  constructor(ss, ds, xs, fs) {
    let {
      verticesPerUnit: Bs = 1,
      twinUsage: Gs = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = ss, this.unitBytes = ds, this.usage = xs, this.label = fs, this.pages = [], this.UE = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, Tj.c)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), ds % 4 !== 0) throw new Error(`${fs}: ${ds}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = Bs, this.twinUsage = Gs, this.twinValueBytes = Bs > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * Bs
  }
  twinLight(ss, ds) {
    if (4 === this.twinValueBytes) return this.widened.length < ds && (this.widened = new Float32Array(Math.max(ds, 2 * this.widened.length))), this.widened.set(ss.subarray(0, ds)), {
      light: this.widened,
      count: ds
    };
    const xs = ds % this.verticesPerUnit;
    if (0 === xs) return {
      light: ss,
      count: ds
    };
    const fs = ds - xs + this.verticesPerUnit;
    return this.padded.length < fs && (this.padded = new Uint16Array(Math.max(fs, 2 * this.padded.length))), this.padded.set(ss.subarray(0, ds)), this.padded.fill(0, ds, fs), {
      light: this.padded,
      count: fs
    }
  }
  allocate(ss) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), ss > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const Bs of this.pages) {
      const ds = Bs.pL.allocate(ss);
      if (ds >= 0) return {
        page: Bs,
        start: ds,
        length: ss
      }
    }
    const ds = this.pages[this.pages.length - 1];
    if (null !== ds && void 0 !== ds && ds.canGrow) {
      const xs = Math.min(this.ceiling, Math.max(2 * ds.capacity, ds.capacity + ss));
      if (xs - ds.capacity >= ss) return ds.grow(xs), {
        page: ds,
        start: ds.pL.allocate(ss),
        length: ss
      }
    }
    ds && ds !== this.pages[0] && 0 === ds.pL.used && ds.drop();
    const xs = Math.floor(1048576 / this.unitBytes),
      fs = new aX(this, Math.max(ss, Math.min(this.ceiling, xs)));
    return this.pages.push(fs), {
      page: fs,
      start: fs.pL.allocate(ss),
      length: ss
    }
  }
  free(ss) {
    this.assertNotDrawing(), ss.page.pL.free(ss.start, ss.length), this.dropIfEmpty(ss.page)
  }
  reallocate(ss, ds, xs) {
    if (this.assertNotDrawing(), !ss.page.draws(ss, xs)) {
      this.free(ss);
      const xs = this.allocate(ds);
      return xs && {
        range: xs,
        KE: !1
      }
    }
    if (ss.page.pL.free(ss.start, ss.length), ds <= this.limit)
      for (const Bs of this.pages) {
        const fs = Bs.bindable(xs) ? Bs.pL.allocate(ds, Bs.usable) : -1;
        if (fs >= 0) return this.dropIfEmpty(ss.page), {
          range: {
            page: Bs,
            start: fs,
            length: ds
          },
          KE: !1
        }
      }
    ss.page.pL.take(ss.start, ss.length);
    const fs = this.allocate(ds);
    return !fs || fs.page.draws(fs, xs) ? (this.free(ss), fs && {
      range: fs,
      KE: !1
    }) : {
      range: fs,
      KE: !0
    }
  }
  dropIfEmpty(ss) {
    0 === ss.pL.used && ss !== this.pages[0] && ss !== this.pages[this.pages.length - 1] && ss.drop()
  }
  retire() {
    for (const ss of this.pages) ss.retire()
  }
  remove(ss) {
    const ds = this.pages.indexOf(ss);
    ds >= 0 && this.pages.splice(ds, 1)
  }
  ranOutOfMemory(ss, ds) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${ds}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, ss), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, ss) / 2));
    const xs = performance.now();
    xs >= this.shortageUntil && (this.forgetFailedAt = xs + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = xs + 1e3)
  }
  allocatedBuffer(ss) {
    ss >= this.failed && (this.failed = 1 / 0);
    const ds = Math.min(2 * ss, Math.floor((ss + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, ds))
  }
  stats() {
    let ss = 0,
      ds = 0,
      xs = 0,
      fs = 0;
    for (const Bs of this.pages) ss += Bs.capacity, ds += Bs.pL.used, xs += Bs.hasTwin ? Bs.capacity * this.twinUnitBytes : 0, fs += Bs.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: ss * this.unitBytes,
      usedBytes: ds * this.unitBytes,
      twinBytes: xs,
      allocatedBytes: fs
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: ss,
      maxStorageBufferBindingSize: ds
    } = this.device.limits;
    let xs = Math.floor(Math.min(67108864, ss) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (xs = Math.min(xs, Math.floor(ds / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (xs = Math.min(xs, Math.floor(ds / this.twinUnitBytes))), xs
  }
}
const oX = 16383;

function mX(ss, ds, xs, fs, Bs) {
  let Gs = 0;
  for (let Ys = xs; Ys < fs; Ys += oX) ss.drawIndexed(6 * Math.min(oX, fs - Ys), 1, 0, ds + 4 * Ys, Bs), Gs++;
  return Gs
}
class IX {
  constructor(ss, ds) {
    this.recordsGroup = ds, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const xs = cd.f.strideWithoutAtlas;
    this.vertexArena = new lX(ss, xs, GPUBufferUsage.VERTEX, `terrain-vertices-${xs}`), this.quadArena = new lX(ss, yX.d, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const fs = (0, Hd.f)(new Uint16Array(98298), oX);
    this.quadPattern = ss.createBuffer({
      label: "terrain-quad-pattern",
      size: fs.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), ss.queue.writeBuffer(this.quadPattern, 0, fs)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  replace(ss, ds, xs, fs, Bs) {
    const Gs = ds.packedVertices,
      Ys = Gs ? this.quadArena : this.vertexArena,
      Xs = Gs ? xs : fs,
      rs = ss.vertices;
    let Es;
    if (rs && rs.page.arena === Ys) Es = Ys.reallocate(rs, Xs, Bs);
    else {
      const ss = Ys.allocate(Xs),
        ds = !!ss && !!rs && rs.page.draws(rs, Bs) && !ss.page.draws(ss, Bs);
      !ds && rs && rs.page.arena.free(rs), Es = ss && {
        range: ss,
        KE: ds
      }
    }
    if (!Es) return ss.vertices = null, ss.lit = !1, "tooBig";
    const {
      range: qs
    } = Es, Ns = Gs ? new Uint8Array(Gs.buffer, Gs.byteOffset, Gs.byteLength) : new Uint8Array(ds.vertices);
    return qs.page.write(qs, Ns), Es.KE ? qs : (ss.vertices = qs, ss.lit = !1, "placed")
  }
  setLight(ss, ds) {
    const {
      vertices: xs
    } = ss;
    xs && 0 !== ds.length && xs.page.live && (ds.length < ss.vertexCount ? xs.page.arena.warnOnce("shortLight", `a part's ${ds.length} light values are fewer than its ${ss.vertexCount} vertices, so its light is left as it was`) : (xs.page.writeLight(xs, ds), ss.lit = !0))
  }
  lightFullSky(ss, ds) {
    this.fullSky.length < ds && (this.fullSky = new Uint16Array(Math.max(ds, 4096)).fill(AX.k));
    for (const xs of ss) {
      const ss = xs.vertices;
      ss.page.live && (ss.page.writeLight(ss, this.fullSky), xs.lit = !0)
    }
  }
  backed(ss) {
    const {
      vertices: ds
    } = ss;
    return !!ds && ds.page.holds(ds)
  }
  lost(ss) {
    const {
      vertices: ds
    } = ss;
    return !!ds && ds.page.lost(ds)
  }
  release(ss) {
    ss.vertices && ss.vertices.page.arena.free(ss.vertices), ss.vertices = null, ss.lit = !1
  }
  setDrawing(ss) {
    this.forgetBound()
  }
  draw(ss, ds, xs) {
    let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ds.faceCount;
    const Gs = ds.vertices,
      Ys = Gs.page,
      Xs = xs ? Ys.twin : null;
    if (!Ys.holds(Gs) || xs && !Xs) return 0;
    const {
      verticesPerUnit: rs
    } = Ys.arena;
    let Es = Gs.start * rs;
    this.boundPattern || (ss.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const qs = fs + Bs;
    if (rs > 1) return Ys.buffer === this.boundRecords && Xs === this.boundRecordsLight || (ss.setBindGroup(1, this.recordsGroup(Ys.buffer, Xs)), this.boundRecords = Ys.buffer, this.boundRecordsLight = Xs), mX(ss, Es, fs, qs, ds.slot);
    Ys.buffer !== this.boundVertices && (ss.setVertexBuffer(0, Ys.buffer), this.boundVertices = Ys.buffer), Xs && Xs !== this.boundLight && (ss.setVertexBuffer(1, Xs), this.boundLight = Xs);
    const Ns = ds.faceCount;
    return qs <= Ns ? mX(ss, Es, fs, qs, ds.slot) : mX(ss, Es, fs, Ns, ds.slot) + mX(ss, Es, Math.max(fs, Ns) - Ns, qs - Ns, ds.slot)
  }
  get buffersAwaitingVerdict() {
    let ss = 0;
    for (const ds of this.arenas()) ss += ds.awaitingVerdict;
    return ss
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class QX {
  constructor(ss, ds, xs, fs) {
    this.device = ss, this.splitBefore = ds, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = ss.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const Bs = ss.createShaderModule({
      label: "scene-depth-copy",
      code: (Gs = xs._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${Gs?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var Gs;
    ss.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: Bs,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: Bs,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((ss => {
      this.pipeline = ss, this.building = !1
    }), (ss => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", ss)
    })), xs._executeWithTransmission = () => this.execute(xs, fs)
  }
  get compiling() {
    return this.building
  }
  setWanted(ss) {
    this.wanted = ss
  }
  setPlanes(ss, ds) {
    ss === this.near && ds === this.far || (this.near = ss, this.far = ds, this.unproject[0] = ss / (ds - ss), this.unproject[1] = ds * ss / (ds - ss), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var ss, ds;
    return null !== (ss = null === (ds = this.copy) || void 0 === ds ? void 0 : ds.view) && void 0 !== ss ? ss : null
  }
  execute(ss, ds) {
    var xs;
    null === (xs = this.retired) || void 0 === xs || xs.destroy(), this.retired = null;
    const fs = ej(ds),
      Bs = ss._transparentBindings,
      Gs = this.wanted && this.pipeline ? this.splitIndex(Bs) : -1,
      Ys = ss._colorAttachment,
      Xs = Ys.resolveTarget;
    Gs >= 0 && (Ys.resolveTarget = void 0, LX(ss, !0));
    let rs = fs.beginRenderPass(ss._renderPassDescriptor);
    rs.setBindGroup(0, ss._sceneBG);
    let Es = this.drawList(rs, ds, ss._opaqueBindings, 0, ss._opaqueBindings.length);
    if (Es += this.drawList(rs, ds, ss._directBindings, 0, ss._directBindings.length), Es += this.drawList(rs, ds, Bs, 0, Gs >= 0 ? Gs : Bs.length), rs.end(), Gs < 0) return Es;
    LX(ss);
    const qs = ss._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: Ns,
        stencilLoadOp: Ks
      } = qs,
      ws = Ys.loadOp;
    Ys.resolveTarget = Xs;
    try {
      this.copyDepth(fs, ss), Ys.loadOp = "load", qs.depthLoadOp = "load", Ks && (qs.stencilLoadOp = "load"), rs = fs.beginRenderPass(ss._renderPassDescriptor), rs.setBindGroup(0, ss._sceneBG), Es += this.drawList(rs, ds, Bs, Gs, Bs.length), rs.end()
    } finally {
      Ys.loadOp = ws, qs.depthLoadOp = Ns, qs.stencilLoadOp = Ks
    }
    return Es
  }
  splitIndex(ss) {
    for (let ds = 0; ds < ss.length; ds++)
      if (ss[ds].renderable === this.splitBefore) return ds;
    return -1
  }
  drawList(ss, ds, xs, fs, Bs) {
    let Gs = null,
      Ys = 0;
    for (let Xs = fs; Xs < Bs; Xs++) {
      const fs = xs[Xs],
        Bs = fs.renderable.mesh;
      Bs && !1 === Bs.visible || (fs.pipeline !== Gs && (ss.setPipeline(fs.pipeline), Gs = fs.pipeline), Ys += fs.draw(ss, ds))
    }
    return Ys
  }
  copyDepth(ss, ds) {
    var xs, fs;
    const Bs = (null !== (xs = ds._config.depth) && void 0 !== xs ? xs : ds._config.rt)._depthTexture,
      Gs = (null === (fs = this.copy) || void 0 === fs ? void 0 : fs.source) === Bs ? this.copy : this.remakeCopy(Bs),
      Ys = ss.beginRenderPass(Gs.pass);
    Ys.setPipeline(this.pipeline), Ys.setBindGroup(0, Gs.bindGroup), Ys.draw(3), Ys.end()
  }
  remakeCopy(ss) {
    var ds, xs;
    this.retired = null !== (ds = null === (xs = this.copy) || void 0 === xs ? void 0 : xs.texture) && void 0 !== ds ? ds : null;
    const fs = this.device.createTexture({
        label: "scene-depth",
        size: [ss.width, ss.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Bs = fs.createView(),
      Gs = this.device.createBindGroup({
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
      Ys = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: Bs,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: ss,
      texture: fs,
      view: Bs,
      bindGroup: Gs,
      pass: Ys
    }, this.copy
  }
}
const kX = "rgba8unorm";

function PX(ss) {
  return ss ? 15 : 1
}
class nX {
  constructor(ss, ds, xs, fs) {
    this.device = ss, this.terrain = fs, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = ds._targetSignature._sampleCount > 1, this.cameraBuffer = ss.createBuffer({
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
    const Bs = ss.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = ss.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: Bs,
      entries: []
    });
    const Gs = ss.createShaderModule({
      label: "sun-shadow-mask",
      code: (Ys = this.edge, `${(0,Zj.L)()}${Ix({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${Ys?Hx:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${PX(Ys)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${Ys?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var Ys;
    ss.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: ss.createPipelineLayout({
        bindGroupLayouts: [this.layout, Bs, Bs, UG(ss, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: Gs,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: Gs,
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
    const Xs = ds._executeWithTransmission;
    ds._executeWithTransmission = ss => this.execute(ds, xs, (() => Xs ? Xs(ss) : function(ss, ds) {
      const xs = ej(ds).beginRenderPass(ss._renderPassDescriptor);
      xs.setBindGroup(0, ss._sceneBG);
      let fs = MX(xs, ds, ss._opaqueBindings);
      return fs += MX(xs, ds, ss._directBindings), fs += MX(xs, ds, ss._transparentBindings), xs.end(), fs
    }(ds, xs)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var ss, ds;
    return null !== (ss = null === (ds = this.targets) || void 0 === ds ? void 0 : ds.maskView) && void 0 !== ss ? ss : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(ss) {
    ! function(ss, ds) {
      const xs = ss.worldMatrix,
        fs = ss.projectionMatrix,
        Bs = 1 / fs[0],
        Gs = 1 / fs[5],
        Ys = ss.far * ss.near / (ss.far - ss.near);
      ds[0] = ss.eye[0], ds[1] = ss.eye[1], ds[2] = ss.eye[2], ds[3] = 2 ** -23 / Ys, ds[4] = xs[0] * Bs, ds[5] = xs[1] * Bs, ds[6] = xs[2] * Bs, ds[7] = Ys, ds[8] = xs[4] * Gs, ds[9] = xs[5] * Gs, ds[10] = xs[6] * Gs, ds[11] = ss.near / (ss.far - ss.near), ds[12] = xs[8], ds[13] = xs[9], ds[14] = xs[10], ds[15] = 0
    }(ss, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(ss, ds, xs) {
    if (this.retire(), !this.terrain.readsMask) return xs();
    const fs = this.targetsFor(ss),
      Bs = ej(ds),
      Gs = ss._renderPassDescriptor.depthStencilAttachment;
    this.edge || (fs.prepass.depthStencilAttachment.view = Gs.view);
    const Ys = this.terrain.drawPrepass(Bs, fs.prepass, ss._sceneBG);
    if (0 === Ys) return xs();
    if (this.trace(Bs, fs), this.edge) return Ys + 1 + xs();
    const {
      depthLoadOp: Xs,
      stencilLoadOp: rs
    } = Gs;
    Gs.depthLoadOp = "load", rs && (Gs.stencilLoadOp = "load");
    try {
      return Ys + 1 + xs()
    } finally {
      Gs.depthLoadOp = Xs, Gs.stencilLoadOp = rs
    }
  }
  trace(ss, ds) {
    const xs = this.terrain.sunShadowGroup(),
      fs = ss.beginRenderPass(ds.trace);
    this.pipeline && xs && (fs.setPipeline(this.pipeline), fs.setBindGroup(0, ds.bindGroup), fs.setBindGroup(1, this.empty), fs.setBindGroup(2, this.empty), fs.setBindGroup(3, xs), fs.draw(3)), fs.end()
  }
  retire() {
    const ss = this.retired;
    var ds;
    ss && (ss.mask.destroy(), ss.normals.destroy(), null === (ds = ss.depth) || void 0 === ds || ds.destroy(), this.retired = null)
  }
  targetsFor(ss) {
    var ds, xs;
    const fs = (null !== (ds = ss._config.depth) && void 0 !== ds ? ds : ss._config.rt)._depthTexture;
    return (null === (xs = this.targets) || void 0 === xs ? void 0 : xs.source) === fs ? this.targets : this.remake(ss, fs)
  }
  remake(ss, ds) {
    var xs;
    this.retired = this.targets;
    const fs = [ds.width, ds.height],
      Bs = this.device.createTexture({
        label: "sun-shadow-mask",
        size: fs,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Gs = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: fs,
        format: kX,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Ys = null !== (xs = ss._targetSignature._depthStencilFormat) && void 0 !== xs ? xs : ds.format,
      Xs = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: fs,
        format: Ys,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      rs = ss._renderPassDescriptor.depthStencilAttachment,
      Es = Ys.includes("stencil"),
      qs = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: Gs.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: Xs ? Xs.createView() : rs.view,
          depthClearValue: rs.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...Es ? {
            stencilClearValue: rs.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      Ns = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== Xs && void 0 !== Xs ? Xs : ds).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: Gs.createView()
        }]
      }),
      Ks = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: Bs.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [PX(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: ds,
      mask: Bs,
      maskView: Bs.createView(),
      normals: Gs,
      depth: Xs,
      bindGroup: Ns,
      prepass: qs,
      trace: Ks
    }, this.targets
  }
}

function MX(ss, ds, xs) {
  let fs = null,
    Bs = 0;
  for (const Gs of xs) {
    const xs = Gs.renderable.mesh;
    xs && !1 === xs.visible || (Gs.pipeline !== fs && (ss.setPipeline(Gs.pipeline), fs = Gs.pipeline), Bs += Gs.draw(ss, ds))
  }
  return Bs
}
const tX = 6e4,
  hX = {
    status: "ok"
  },
  DX = {
    status: "skipped"
  };
async function sr(ss, ds) {
  const {
    isCancelled: xs
  } = ss;
  if (xs()) return {
    status: "Wj"
  };
  const {
    target: fs
  } = ds;
  if (!fs) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const Bs = [],
    Gs = Promise.all(Array.from(new Set(ss.materials), (async xs => {
      Bs.push(await async function(ss, ds, xs, fs) {
        const Bs = {
          lighting: ss.lighting,
          dirLightCount: Math.min(ss.dirLightCount, 4),
          eK: ss.runtime
        };
        try {
          const Gs = ds.material(fs);
          return Gs && Of(ds.programKey(Gs, !1, Bs)) ? (await Gs.ready, ss.isCancelled() ? hX : Gs.bindGroupLayout ? await async function(ss, ds, xs, fs) {
            const {
              device: Bs
            } = ss;
            let Gs, Ys;
            Bs.pushErrorScope("validation");
            try {
              Gs = ss.pipelineBuild(ds, xs, fs)
            } finally {
              Ys = Bs.popErrorScope().catch((() => null))
            }
            const [Xs, rs] = await Promise.all([Ys, Gs.built.then((() => null), (ss => null !== ss && void 0 !== ss ? ss : new Error("pipeline failed")))]);
            if (!Xs && !rs) return hX;
            const Es = await jr(Gs.module),
              qs = Es.length > 0 ? Es.map((ss => `${Gs.name} ${ss.lineNum}:${ss.linePos}: ${ss.message}`)).join("\n") : `${Gs.name}: ${dr(null!==rs&&void 0!==rs?rs:Xs)}`;
            return {
              status: "failed",
              material: ds.model.name,
              message: qs
            }
          }(ds, Gs, ds.programKey(Gs, "none" !== Gs.texture, Bs), xs): (console.warn(`Shader pack: skipped the compile check for "${fs.name}", whose textures failed to load`), DX)) : hX
        } catch (Gs) {
          return {
            status: "failed",
            material: fs.name,
            message: dr(Gs)
          }
        }
      }(ss, ds, fs, xs))
    }))),
    Ys = function(ss, ds) {
      let xs, fs, Bs = !1;
      const Gs = new Promise((Gs => {
        var Ys;
        xs = setTimeout((() => {
          Gs("timeout")
        }), null !== (Ys = ds.timeoutMs) && void 0 !== Ys ? Ys : tX), fs = setInterval((() => {
          ds.isCancelled() && Gs("Wj")
        }), 50), ss.lost.then((() => {
          Bs = !0, Gs("lost")
        }))
      }));
      return {
        signal: Gs,
        lost: () => Bs,
        dispose: () => {
          clearTimeout(xs), clearInterval(fs)
        }
      }
    }(ds.device, ss);
  let Xs;
  try {
    Xs = await Promise.race([Gs.then((() => "done")), Ys.signal])
  } finally {
    Ys.dispose()
  }
  if ("Wj" === Xs || xs()) return {
    status: "Wj"
  };
  const rs = Bs.find((ss => "failed" === ss.status));
  return rs && "lost" !== Xs && !Ys.lost() && await new Promise((ss => {
    setTimeout(ss, 0)
  })), "lost" === Xs || Ys.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : rs ? {
    status: "failed",
    failure: {
      material: rs.material,
      message: rs.message
    }
  } : "timeout" === Xs ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(Es=ss.timeoutMs)&&void 0!==Es?Es:tX)/1e3} s`), {
    status: "skipped"
  }) : Bs.some((ss => "skipped" === ss.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var Es
}
async function jr(ss) {
  if (!ss) return [];
  try {
    return (await ss.getCompilationInfo()).messages.filter((ss => "error" === ss.type))
  } catch {
    return []
  }
}

function dr(ss) {
  var ds;
  return null !== (ds = null === ss || void 0 === ss ? void 0 : ss.message) && void 0 !== ds ? ds : String(ss)
}

function xr(ss, ds, xs, fs, Bs) {
  Of(ds) ? jr(fs).then((ds => {
    const [fs] = ds;
    qj(ss, "terrain", xs, Bs, fs ? `${fs.lineNum}:${fs.linePos} error: ${fs.message}` : null)
  })) : qj(ss, "terrain", xs, Bs)
}
var fr = xs(40649),
  Jr = xs(40665),
  Br = xs(40679),
  Gr = xs(4594);

function Yr(ss, ds, xs, fs, Bs) {
  const Gs = Math.hypot(xs[0], xs[1], xs[2]);
  if (!(Gs > 0)) return;
  const Ys = [xs[0] / Gs, xs[1] / Gs, xs[2] / Gs],
    Xs = [Math.floor(ds[0]), Math.floor(ds[1]), Math.floor(ds[2])],
    rs = [0, 0, 0],
    Es = [1 / 0, 1 / 0, 1 / 0],
    qs = [1 / 0, 1 / 0, 1 / 0];
  for (let ws = 0; ws < 3; ws++) Ys[ws] > 0 ? (rs[ws] = 1, Es[ws] = (Xs[ws] + 1 - ds[ws]) / Ys[ws], qs[ws] = 1 / Ys[ws]) : Ys[ws] < 0 && (rs[ws] = -1, Es[ws] = (Xs[ws] - ds[ws]) / Ys[ws], qs[ws] = -1 / Ys[ws]);
  const {
    SE: Ns
  } = ss;
  let Ks = ss.Jjs(Xs[0], Xs[1], Xs[2]);
  for (;;) {
    const ds = Es[0] < Es[1] ? Es[0] < Es[2] ? 0 : 2 : Es[1] < Es[2] ? 1 : 2;
    if (Es[ds] > fs) return;
    const xs = rs[ds] > 0 ? Xs[ds] + 1 : Xs[ds];
    Xs[ds] += rs[ds], Es[ds] += qs[ds];
    const Gs = ss.Jjs(Xs[0], Xs[1], Xs[2]),
      Ys = Gs !== Ks && !(ss.opaque[Ks] && ss.opaque[Gs]);
    if (Ys) {
      const fs = [Xs[0], Xs[1], Xs[2]];
      fs[ds] = xs;
      const Gs = Math.floor(fs[0] / Ns),
        Ys = Math.floor(fs[1] / Ns),
        rs = Math.floor(fs[2] / Ns);
      !ss.isDrawn(Gs, Ys, rs) && ss.hasParts(Gs, Ys, rs) && Bs.add(`${Gs},${Ys},${rs}`)
    }
    if (Ys && ss.occluders[Gs]) return;
    Ks = Gs
  }
}

function Xr(ss, ds) {
  return ss.group - ds.group || ss.nearest - ds.nearest
}
class rr {
  constructor(ss, ds) {
    this.device = ss, this.Qp = ds, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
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
    const ds = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.next++;
    if (8 * ds >= this.data.length) {
      const ss = new Float32Array(2 * this.data.length);
      ss.set(this.data), this.data = ss, this.words = new Uint32Array(ss.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.Qp()
    }
    return ds
  }
  release(ss) {
    this.free.push(ss)
  }
  set(ss, ds, xs, fs, Bs) {
    const Gs = 8 * ss + vf;
    this.data[Gs] = ds, this.data[Gs + 1] = xs, this.data[Gs + 2] = fs, this.setVisibility(ss, Bs)
  }
  setVisibility(ss, ds) {
    this.data[8 * ss + Uf] = ds, this.markDirty(ss, ss)
  }
  setFaces(ss, ds, xs) {
    const fs = 8 * ss;
    this.words[fs + Tf] = ds, this.words[fs + yf] = xs, this.markDirty(ss, ss)
  }
  markDirty(ss, ds) {
    this.dirtyMin = Math.min(this.dirtyMin, ss), this.dirtyMax = Math.max(this.dirtyMax, ds)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const Er = Hf,
  qr = !0;
const Nr = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: Er.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  Kr = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class wr {
  constructor(ss) {
    this.device = ss, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(uf), this.dirLightUniforms = this.frameUniforms.subarray(pf.dirLights, pf.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, Tj.c)(), this.faceGroups = !0, this.visibilityGraph = qr, this.visCull = qr, this.visCheck = !1, this.visCullMinDistance = Br.e, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new ir, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.eK = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new IX(ss, ((ss, ds) => this.recordsGroup(ss, ds))), this.slots = new rr(ss, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = Rj(ss), this.frameLayout = ss.createBindGroupLayout({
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
      bind: (ss, ds) => this.createBinding(this.opaqueRenderable, ds, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (ss, ds) => this.createBinding(this.transparentRenderable, ds, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(ss, ds) {
    this.sceneDepth = new QX(this.device, this.transparentRenderable, ss, ds)
  }
  createFrameBindGroup() {
    let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
          buffer: null !== ds && void 0 !== ds ? ds : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(ss, ds) {
    const xs = null !== ds && void 0 !== ds ? ds : ss;
    let fs = this.recordsGroups.get(xs);
    return fs || (fs = this.createFrameBindGroup(ss, ds), this.recordsGroups.set(xs, fs)), fs
  }
  setChunkMesh(ss, ds, xs) {
    var fs;
    let Bs = this.chunks.get(ss);
    Bs ? (this.dropPending(Bs), this.remeshOwed.delete(Bs)) : (Bs = {
      mesh: ss,
      slot: this.slots.allocate(),
      origin: [xs[0], xs[1], xs[2]],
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
    }, this.chunks.set(ss, Bs), this.writeSlot(Bs));
    const Gs = (0, yX.g)(ds),
      Ys = {
        material: ss.material ? this.materialFor(ss.material) : null,
        packed: !!ds.packedVertices,
        vertexCount: Gs,
        faceCount: Gs / 4,
        faceGroups: null !== (fs = ds.faceGroups) && void 0 !== fs ? fs : null
      };
    if (0 === Ys.faceCount) return this.geometry.release(Bs), void this.setShape(Bs, Ys);
    const Xs = this.geometry.replace(Bs, ds, Ys.faceCount, Gs, this.lighting);
    if ("tooBig" === Xs) return this.setShape(Bs, Ys), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${Bs.vertexCount} vertices is more than a buffer may hold, and is left out.`);
    "placed" === Xs ? (Bs.pendingLosses = 0, this.setShape(Bs, Ys), this.setFaces(Bs)) : this.pending.set(Bs, {
      ...Ys,
      slot: Bs.slot,
      vertices: Xs,
      lit: !1
    }), ds.bK && this.setChunkMeshLight(ss, ds.bK)
  }
  setChunkMeshLight(ss, ds) {
    const xs = this.chunks.get(ss);
    var fs;
    xs && this.geometry.setLight(null !== (fs = this.pending.get(xs)) && void 0 !== fs ? fs : xs, ds)
  }
  setShape(ss, ds) {
    ss.material = ds.material, ss.packed = ds.packed, ss.vertexCount = ds.vertexCount, ss.faceCount = ds.faceCount;
    const {
      faceGroups: xs
    } = ds;
    if (ss.faceGroups = xs, xs) {
      const ds = fr.o;
      ss.planePX = xs[ds], ss.planeNX = xs[ds + 1], ss.planePY = xs[ds + 2], ss.planeNY = xs[ds + 3], ss.planePZ = xs[ds + 4], ss.planeNZ = xs[ds + 5]
    }
    this.drawWhole(ss)
  }
  setFaces(ss) {
    ss.packed && this.slots.setFaces(ss.slot, ss.vertices.start + ss.faceCount, ss.faceCount)
  }
  dropPending(ss) {
    const ds = this.pending.get(ss);
    ds && (this.geometry.release(ds), this.pending.delete(ss))
  }
  settlePending(ss, ds) {
    const xs = ds.vertices,
      {
        page: fs
      } = xs;
    fs.lost(xs) ? (this.dropPending(ss), this.remeshOwed.add(ss)) : fs.draws(xs, this.lighting) ? (ss.pendingLosses = 0, this.geometry.release(ss), this.pending.delete(ss), this.setShape(ss, ds), ss.vertices = xs, ss.lit = ds.lit, this.setFaces(ss)) : this.lighting && !ds.lit && this.geometry.lightFullSky([ds], ds.vertexCount)
  }
  drawStats() {
    let ss = this.transparent.length;
    for (const ds of this.opaqueBatches) ss += ds.meshes.length;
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
    const ds = this.chunks.get(ss);
    ds && (this.dropPending(ds), this.remeshOwed.delete(ds), this.geometry.release(ds), this.slots.release(ds.slot), this.chunks.delete(ss))
  }
  remeshLost(ss, ds) {
    this.geometry.release(ds), this.remesh(ss, ds, ds.lostRemeshes++)
  }
  remesh(ss, ds, xs) {
    ds.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** xs);
    const fs = ss.mE,
      [Bs, Gs, Ys] = fs.YGs(ds.origin[0], ds.origin[1], ds.origin[2]),
      Xs = fs.Ww.Hw(Bs, Gs, Ys);
    Xs && (Xs.Sw = !0, Xs.Tw = !0, fs.bw(Xs, !1))
  }
  chooseFaceRanges(ss, ds, xs) {
    const fs = this.faceRanges;
    ss.faceMask = xs, ss.rangeCount = (0, Jr.q)(ds, xs, fs), ss.first0 = fs[0], ss.count0 = fs[1], ss.first1 = fs[2], ss.count1 = fs[3]
  }
  drawWhole(ss) {
    ss.faceMask = -1, ss.faceEpoch = -1, ss.rangeCount = 1, ss.first0 = 0, ss.count0 = ss.faceCount
  }
  writeSlot(ss) {
    const [ds, xs, fs] = this.originOffset;
    this.slots.set(ss.slot, ss.origin[0] - ds, ss.origin[1] - xs, ss.origin[2] - fs, ss.visibility)
  }
  materialFor(ss) {
    const ds = this.materials.get(ss);
    if (ds) return ds;
    const xs = CX(ss);
    if (!xs) return this.warnOnce(`material:${ss.name}`, `Lite terrain cannot draw material "${ss.name}"; its chunks are skipped.`), null;
    const {
      model: fs,
      atlas: Bs,
      texture: Gs,
      animated: Ys,
      uniformData: Xs
    } = xs, rs = {
      id: this.materials.size,
      model: fs,
      texture: Gs,
      animated: Ys,
      uniformData: Xs,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${ss.name}`,
        size: Xs.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: xs.liquid,
      customRenderMat: xs.customRenderMat,
      atlasCount: 0,
      Qds: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(ss, rs), this.device.queue.writeBuffer(rs.uniformBuffer, 0, Xs), rs.ready = this.createMaterialBindGroup(rs, Bs).catch((ds => {
      console.error(`Lite terrain failed to load the textures of material "${ss.name}"`, ds)
    })), rs
  }
  materialLayout(ss) {
    const ds = function(ss) {
        const ds = ["uniforms"];
        if ("atlas" === ss.texture) {
          ss.animated && ds.push("animData"), ds.push("sampler");
          for (let xs = 0; xs < ss.atlasCount; xs++) ds.push("textureArray")
        } else "single" === ss.texture && ds.push("sampler", "texture");
        return ds
      }(ss),
      xs = ds.join(",");
    let fs = this.materialLayouts.get(xs);
    if (!fs) {
      const ss = GPUShaderStage.FRAGMENT;
      fs = this.device.createBindGroupLayout({
        label: `terrain-material-${xs}`,
        entries: ds.map(((ds, xs) => {
          switch (ds) {
            case "uniforms":
              return {
                binding: xs, visibility: GPUShaderStage.VERTEX | ss, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: xs, visibility: GPUShaderStage.VERTEX | ss, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: xs, visibility: ss, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: xs, visibility: ss, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: xs, visibility: ss, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(xs, fs)
    }
    return fs
  }
  async createMaterialBindGroup(ss, ds) {
    const xs = [{
      buffer: ss.uniformBuffer
    }];
    if (ds) {
      const fs = await xj(this.device, ds.sources);
      ss.atlasCount = fs.length, ss.Qds = fs[0].layerWidth, ss.atlasLayers = fs[0].layers, ds.animDataPerTex && xs.push({
        buffer: Ms(this.device, Float32Array.from(ds.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), xs.push(this.sampler);
      for (const ss of fs) xs.push(ss.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === ss.texture) {
      const {
        url: ds
      } = ss.model.diffuseTexture.source, {
        pixels: fs,
        width: Bs,
        height: Gs
      } = await dj(ds);
      xs.push(this.sampler), xs.push(hs(this.device, fs, Bs, Gs, 1, `terrain-${ds}`).createView({
        dimension: "2d"
      }))
    }
    const fs = this.materialLayout(this.programKey(ss, !1));
    ss.bindGroupLayout = fs, ss.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${ss.model.name}`,
      layout: fs,
      entries: xs.map(((ss, ds) => ({
        binding: ds,
        resource: ss
      })))
    })
  }
  programKey(ss, ds) {
    let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const fs = xs ? xs.lighting : this.lighting,
      Bs = xs ? xs.eK : this.eK,
      Gs = {
        texture: ss.texture,
        atlasCount: ss.atlasCount,
        Qds: ss.Qds,
        atlasLayers: ss.atlasLayers,
        animated: ss.animated,
        alphaTest: ss.model.transparencyMode === bs.s.alphaTest,
        lighting: fs,
        dirLightCount: xs ? xs.dirLightCount : this.dirLightCount,
        packed: ds
      };
    if (!Bs) return Gs;
    const Ys = this.shaderPackFields(ss, Bs),
      Xs = "atlas" === ss.texture && ss.model.transparencyMode === bs.s.opaque && Nf(Ys.packVariant);
    return {
      ...Gs,
      ...Ys,
      alphaTest: Gs.alphaTest || Xs
    }
  }
  shaderPackFields(ss, ds) {
    const xs = this.packVariant(ss, ds);
    return void 0 === xs ? Ef : {
      packVariant: xs,
      liquid: ss.liquid
    }
  }
  packVariant(ss, ds) {
    return ss.customRenderMat ? void 0 : function(ss, ds) {
      const xs = ss ? ss.defineFor(ds ? "liquid" : "terrain") : 0;
      return 0 === xs ? void 0 : xs
    }(ds, ss.liquid)
  }
  isBlended(ss) {
    return ss.model.transparencyMode === bs.s.alphaBlend
  }
  shaderModule(ss, ds) {
    let xs = this.modules.get(ss);
    return xs || (xs = this.device.createShaderModule({
      label: ds,
      code: ss
    }), this.modules.set(ss, xs)), xs
  }
  pipelineFor(ss, ds, xs) {
    let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!ss.bindGroupLayout) return null;
    if (!fs) return this.pipelineOf(ss, ds, xs);
    const Bs = this.pipelineIdNow(ss, ds, !0, xs),
      Gs = this.pipelines.get(Bs);
    if (Gs) return Gs;
    const Ys = this.pipelineOf(ss, ds, xs);
    return Ys && void 0 === Gs && this.startPipeline(Bs, ss, {
      ...this.programKey(ss, ds),
      resting: fs
    }, xs), Ys
  }
  pipelineOf(ss, ds, xs) {
    const fs = this.pipelineIdNow(ss, ds, !1, xs),
      Bs = this.pipelines.get(fs);
    return void 0 !== Bs ? Bs : (this.startPipeline(fs, ss, this.programKey(ss, ds), xs), null)
  }
  pipelineIdNow(ss, ds, xs, fs) {
    const {
      lighting: Bs,
      dirLightCount: Gs
    } = this, {
      transparencyMode: Ys,
      backFaceCulling: Xs
    } = ss.model, rs = this.packVariant(ss, this.eK), Es = (ds ? 2 : 0) + (xs ? 1 : 0), qs = ss.pipelineIds[Es];
    if (null !== qs && qs.lighting === Bs && qs.dirLightCount === Gs && qs.packVariant === rs && qs.transparencyMode === Ys && qs.cull === Xs && qs.atlasCount === ss.atlasCount && qs.Qds === ss.Qds && qs.atlasLayers === ss.atlasLayers && qs.colorFormat === fs._colorFormat && qs.depthStencilFormat === fs._depthStencilFormat && qs.sampleCount === fs._sampleCount) return qs.id;
    const Ns = this.programKey(ss, ds),
      Ks = this.pipelineId(ss, xs ? {
        ...Ns,
        resting: xs
      } : Ns, fs);
    return ss.pipelineIds[Es] = {
      id: Ks,
      lighting: Bs,
      dirLightCount: Gs,
      packVariant: rs,
      transparencyMode: Ys,
      cull: Xs,
      atlasCount: ss.atlasCount,
      Qds: ss.Qds,
      atlasLayers: ss.atlasLayers,
      colorFormat: fs._colorFormat,
      depthStencilFormat: fs._depthStencilFormat,
      sampleCount: fs._sampleCount
    }, Ks
  }
  pipelineId(ss, ds, xs) {
    return Lr(ds, this.isBlended(ss), ss.model.backFaceCulling, xs)
  }
  pipelineBuild(ss, ds, xs) {
    var fs;
    const Bs = this.pipelineId(ss, ds, xs);
    return null !== (fs = this.builds.get(Bs)) && void 0 !== fs ? fs : this.startPipeline(Bs, ss, ds, xs)
  }
  startPipeline(ss, ds, xs, fs) {
    var Bs;
    this.pipelines.set(ss, null);
    const Gs = lf(xs),
      Ys = this.isBlended(ds),
      Xs = this.shadowMask && fs._depthStencilFormat ? function(ss, ds, xs, fs) {
        if (void 0 === ss.packVariant || ss.liquid || ds) return "none";
        const Bs = (0, Cj.d)(ss.packVariant);
        return null === Bs || void 0 === Bs || !Bs.sunShadow || !ox(Bs, xs) || Bs.discards || ss.alphaTest && Nf(ss.packVariant) ? "none" : fs ? "edge" : "plain"
      }(xs, Ys, !!this.sunShadow, fs._sampleCount > 1) : "none";
    let rs;
    try {
      rs = of(xs, !!this.sunShadow, Xs)
    } catch (Fs) {
      if (!Of(xs)) throw Fs;
      return this.failedPackBuild(ss, xs, Gs, Fs)
    }
    const Es = this.shaderModule(rs, Gs),
      qs = [];
    xs.packed || (qs.push(function(ss, ds) {
      const xs = [{
        shaderLocation: Er.position,
        offset: cd.f.IJ,
        format: "float32x3"
      }, {
        shaderLocation: Er.normal,
        offset: cd.f.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: Er.color,
        offset: cd.f.colorOffset,
        format: "unorm8x4"
      }];
      return ss && xs.push({
        shaderLocation: Er.uv,
        offset: cd.f.uvOffset,
        format: "float32x2"
      }), ds && xs.push({
        shaderLocation: Er.blockFlagWords,
        offset: cd.f.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: cd.f.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: xs
      }
    }("none" !== xs.texture, Of(xs))), xs.lighting && qs.push(Nr));
    const Ns = ds.model.backFaceCulling,
      Ks = {
        label: Gs,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, ds.bindGroupLayout, ...zG(this.device, xs, !!this.sunShadow, "none" !== Xs)]
        }),
        vertex: {
          module: Es,
          entryPoint: "mainVertex",
          buffers: qs
        },
        fragment: Oj({
          module: Es,
          entryPoint: "mainFragment"
        }, fs, Ys ? Kr : null),
        depthStencil: fs._depthStencilFormat ? {
          format: fs._depthStencilFormat,
          depthCompare: null !== (Bs = fs._depthCompare) && void 0 !== Bs ? Bs : Sj,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: fs._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: Ns ? "back" : "none"
        }
      },
      ws = xs.resting ? 0 : 1;
    this.compiling += ws;
    const Ls = "none" === Xs ? this.device.createRenderPipelineAsync(Ks) : this.startMaskPipelines(Es, Ks, "edge" === Xs);
    Ls.then((ds => {
      this.compiling -= ws, this.pipelines.set(ss, ds)
    }), (ss => {
      this.compiling -= ws, console.error(`Lite terrain pipeline ${Gs} failed`, ss), xr(this.device, xs, Gs, Es, ss)
    }));
    const Vs = {
      name: Gs,
      module: Es,
      built: Ls
    };
    return this.builds.set(ss, Vs), Vs
  }
  startMaskPipelines(ss, ds, xs) {
    const fs = ds.depthStencil,
      Bs = this.device.createRenderPipelineAsync(xs ? ds : {
        ...ds,
        depthStencil: {
          ...fs,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      Gs = this.device.createRenderPipelineAsync({
        ...ds,
        label: `${ds.label}-prepass`,
        fragment: {
          module: ss,
          entryPoint: "prepassFragment",
          targets: [{
            format: kX
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([Bs, Gs]).then((ss => {
      let [ds, xs] = ss;
      return this.prepassOf.set(ds, xs), this.maskPipelines++, ds
    }))
  }
  failedPackBuild(ss, ds, xs, fs) {
    console.error(`Lite terrain pipeline ${xs} failed`, fs), xr(this.device, ds, xs, null, fs);
    const Bs = Promise.reject(fs);
    Bs.catch((() => {}));
    const Gs = {
      name: xs,
      module: null,
      built: Bs
    };
    return this.builds.set(ss, Gs), Gs
  }
  checkShaderPack(ss) {
    return sr(ss, {
      device: this.device,
      target: this.target,
      material: ss => this.materialFor(ss),
      programKey: (ss, ds, xs) => this.programKey(ss, ds, xs),
      pipelineBuild: (ss, ds, xs) => this.pipelineBuild(ss, ds, xs)
    })
  }
  createBinding(ss, ds, xs) {
    return this.target = ds, {
      renderable: ss,
      pipeline: Hj(this.device, ds),
      draw: ss => {
        this.geometry.setDrawing(!0);
        try {
          return xs ? this.drawTransparent(ss, ds) : this.drawOpaque(ss, ds)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(ss, ds) {
    var xs, fs, Bs, Gs;
    const {
      lq: Ys
    } = ss;
    this.lighting = ss.Pw;
    const Xs = (0, iX.z)(ds);
    this.dirLightCount = Math.min(Xs, 4), this.eK = null !== (xs = Ys.eK) && void 0 !== xs ? xs : null, Xs > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(ss, ds), this.animateMaterials(ds.animTick);
    const rs = Ys.fN,
      Es = rs[0] !== this.originOffset[0] || rs[1] !== this.originOffset[1] || rs[2] !== this.originOffset[2];
    Es && (this.originOffset[0] = rs[0], this.originOffset[1] = rs[1], this.originOffset[2] = rs[2]);
    const qs = ds.eye;
    this.eye[0] = qs[0], this.eye[1] = qs[1], this.eye[2] = qs[2], this.writeShaderPackInputs();
    const Ns = ds.projectionMatrix,
      Ks = 0 === Ns[15];
    let ws = 0;
    (Es || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: Ls
    } = this;
    vj(this.transparentRenderable._worldCenter, ds, Wj), this.resetBatches(Ks), this.transparent.length = 0, this.unlit.length = 0;
    const Vs = Ys.mE.bE,
      Fs = Vs / 2 * Math.sqrt(3);
    let is = 0;
    const Os = !!this.eK && qf(this.eK.defineFor("liquid"));
    let ps = !1;
    const us = null !== (fs = null === (Bs = Ys.DH) || void 0 === Bs ? void 0 : Bs.visibility) && void 0 !== fs ? fs : null,
      gs = this.visCull && Ks && 0 === this.compiling && null !== us && Ys.mE.Vrs[0] >= this.visCullMinDistance ? this.target : null,
      es = this.visPassable,
      Rs = this.visCandidates,
      Ss = this.visCandidateBatches;
    es.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let bs = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let Ws = 0;
    const cs = (ss, xs) => {
      if (!xs) return this.transparent.push(ss), void(Ws += 2 * ss.faceCount);
      if (null !== ss.faceGroups && xs.faceCull) {
        if (0 === ws && (ws = (0, Jr.e)(Ns, ds.renderWidth, ds.renderHeight), ws !== this.faceFocalPx && (this.faceFocalPx = ws, Ls = ++this.faceEpoch)), ss.faceEpoch !== Ls) {
          ss.faceEpoch = Ls;
          const ds = Math.sqrt(ss.distance) + Fs,
            xs = (0, Jr.k)(ss.planePX, ss.planeNX, ss.planePY, ss.planeNY, ss.planePZ, ss.planeNZ, this.eye[0] - (ss.origin[0] - this.originOffset[0]), this.eye[1] - (ss.origin[1] - this.originOffset[1]), this.eye[2] - (ss.origin[2] - this.originOffset[2]), (0, Jr.h)(ds, ws));
          xs !== ss.faceMask && this.chooseFaceRanges(ss, ss.faceGroups, xs)
        }
        if (0 === ss.rangeCount) return
      } else - 1 !== ss.faceMask && this.drawWhole(ss);
      xs.meshes.push(ss), Ws += 2 * ((ss.rangeCount > 0 ? ss.count0 : 0) + (ss.rangeCount > 1 ? ss.count1 : 0))
    };
    for (const [vs, Us] of this.pending) this.settlePending(vs, Us);
    for (const vs of this.remeshOwed) performance.now() >= vs.lostRetryAt && (this.remeshOwed.delete(vs), this.remesh(Ys, vs, vs.pendingLosses++));
    for (const vs of this.chunks.values()) {
      Es && this.writeSlot(vs);
      const ss = vs.mesh.visibility;
      ss !== vs.visibility && (vs.visibility = ss, this.slots.setVisibility(vs.slot, ss));
      const {
        material: xs
      } = vs;
      this.geometry.lost(vs) && performance.now() >= vs.lostRetryAt && this.remeshLost(Ys, vs);
      const fs = !(null === xs || void 0 === xs || !xs.bindGroup) && this.geometry.backed(vs),
        Bs = fs && this.lighting && !vs.vertices.page.twin;
      if (gs && (Number.isNaN(vs.key) && (vs.ci = Math.floor(vs.origin[0] / Vs), vs.cj = Math.floor(vs.origin[1] / Vs), vs.ck = Math.floor(vs.origin[2] / Vs), vs.key = (0, Gr.g)(vs.ci, vs.cj, vs.ck)), (!fs || ss < 1 || Bs || !this.batchDraws(xs, vs.packed, gs)) && this.visSeeThrough(vs, gs) && es.add(vs.key)), !fs) continue;
      Bs || (vs.lostRemeshes = 0);
      const Gs = vs.origin[0] - this.originOffset[0],
        Xs = vs.origin[1] - this.originOffset[1],
        rs = vs.origin[2] - this.originOffset[2];
      if (!(0, pX.d)(ds.frustum, Gs, Xs, rs, Vs)) continue;
      const qs = Gs + Vs / 2 - this.eye[0],
        Ns = Xs + Vs / 2 - this.eye[1],
        ws = rs + Vs / 2 - this.eye[2];
      if (vs.distance = qs * qs + Ns * Ns + ws * ws, this.lighting && !vs.lit && (is = Math.max(is, vs.vertexCount), this.unlit.push(vs)), Bs) continue;
      const Ls = this.isBlended(xs) ? null : this.batchFor(xs, vs.packed, vs.vertices.page, 1 === ss, Ks);
      gs ? (Rs[bs] = vs, Ss[bs++] = Ls) : cs(vs, Ls)
    }
    const Hs = gs ? this.sweepVisibility(ss, ds, us) : null;
    null === (Gs = (0, xY.A)(Ys)) || void 0 === Gs || Gs.update(ds.frustum, this.originOffset, Vs, Hs);
    for (let vs = 0; vs < bs; vs++) {
      const ss = Rs[vs];
      !Hs || Hs.isDrawn(ss.ci, ss.cj, ss.ck) ? cs(ss, Ss[vs]) : (this.visCulledParts++, this.visCulledTriangles += 2 * ss.faceCount)
    }
    for (const vs of this.transparent) ps ||= Os && vs.material.liquid && !vs.material.customRenderMat;
    this.submittedTriangles = Ws, Hs && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(ss, ds, Hs)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(ps) : ps && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && is > 0 && this.geometry.lightFullSky(this.unlit, is);
    for (const vs of this.opaqueBatches) this.chunkSorter.sort(vs.meshes, 1) || vs.meshes.sort(Vr);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(Fr)
  }
  sweepVisibility(ss, ds, xs) {
    const {
      mE: fs
    } = ss.lq, Bs = fs.bE, Gs = this.visPassable, Ys = this.eye[0] + this.originOffset[0], Xs = this.eye[1] + this.originOffset[1], rs = this.eye[2] + this.originOffset[2];
    if (!xs.eyeClear(Ys, Xs, rs, ds.near, ds.projectionMatrix, fs)) return null;
    const [Es, qs] = fs.Vrs, Ns = xs.update(Ys, Xs, rs, Bs, Es, qs, Gs);
    return this.visSweeps = xs.sweeps, Ns ? xs : null
  }
  visSeeThrough(ss, ds) {
    const {
      material: xs
    } = ss;
    return (!xs || !this.isBlended(xs)) && (ss.mesh.visibility < 1 || !(null !== xs && void 0 !== xs && xs.bindGroup) || ss.faceCount > 0 && (!this.geometry.backed(ss) || this.lighting && !ss.vertices.page.twin) || !this.batchDraws(xs, ss.packed, ds))
  }
  batchDraws(ss, ds, xs) {
    var fs;
    const Bs = ds ? 2 : 0;
    if (ss === this.visDrawsMaterial && function(ss, ds) {
        return 0 !== (ss & 1 << ds)
      }(this.visDrawsBits, Bs)) return 0 !== (this.visDrawsBits & 2 << Bs);
    let Gs = null !== (fs = this.visBatchDraws.get(ss)) && void 0 !== fs ? fs : 0;
    if (!(Gs & 1 << Bs)) {
      Gs |= 1 << Bs | (!!ss.bindGroupLayout && this.canDraw(ss, ds) && !!this.pipelines.get(this.pipelineIdNow(ss, ds, !1, xs)) ? 2 << Bs : 0), this.visBatchDraws.set(ss, Gs)
    }
    return this.visDrawsMaterial = ss, this.visDrawsBits = Gs, 0 !== (Gs & 2 << Bs)
  }
  runVisCheck(ss, ds, xs) {
    const {
      lq: fs
    } = ss, {
      mE: Bs
    } = fs, Gs = Bs.bE, Ys = new Set;
    for (const ws of this.chunks.values()) Ys.add(ws.key);
    const Xs = yB.Matrix.FromArray(ds.viewProjectionMatrix).invert(),
      [rs, Es, qs] = this.originOffset,
      Ns = new yB.kK,
      Ks = function(ss, ds, xs, fs) {
        const Bs = new Set;
        for (let Gs = 0; Gs < 27; Gs++)
          for (let Ys = 0; Ys < 48; Ys++) {
            const Xs = xs((Ys + .5) / 48 * 2 - 1, (Gs + .5) / 27 * 2 - 1);
            Yr(ss, ds, [Xs[0] - ds[0], Xs[1] - ds[1], Xs[2] - ds[2]], fs, Bs)
          }
        return Bs
      }({
        Jjs: (ss, ds, xs) => Bs.Jjs(ss, ds, xs),
        occluders: xs.occluders,
        opaque: xs.opaque,
        SE: Gs,
        isDrawn: (ss, ds, fs) => xs.isDrawn(ss, ds, fs),
        hasParts: (ss, ds, xs) => Ys.has((0, Gr.g)(ss, ds, xs))
      }, [this.eye[0] + rs, this.eye[1] + Es, this.eye[2] + qs], ((ss, ds) => (yB.kK.TransformCoordinatesFromFloatsToRef(ss, ds, .5, Xs, Ns), [Ns.x + rs, Ns.y + Es, Ns.z + qs])), (Bs.Vrs[0] + 1) * Gs);
    this.visViolations = Ks.size;
    for (const ws of Ks) this.warnOnce(`vis:${ws}`, `Lite terrain cave culling skipped chunk ${ws}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const ss = this.eK;
    !ss || 0 === ss.defineFor("terrain") && 0 === ss.defineFor("liquid") || (this.shaderPackInputs ??= new aG(this.device, ss.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(ss, this.eye, this.lighting))
  }
  bindShaderPackInputs(ss, ds, xs) {
    var fs, Bs, Gs, Ys;
    let Xs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const rs = this.packVariant(ds, xs);
    if (void 0 === rs) return;
    this.shaderPackInputs || (this.shaderPackInputs = new aG(this.device, xs.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(xs, this.eye, this.lighting));
    const Es = qf(rs) ? null !== (fs = null === (Bs = this.sceneDepth) || void 0 === Bs ? void 0 : Bs.view) && void 0 !== fs ? fs : this.standIn() : null,
      qs = Xs ? null !== (Gs = null === (Ys = this.shadowMask) || void 0 === Ys ? void 0 : Ys.view) && void 0 !== Gs ? Gs : this.standIn() : null;
    this.shaderPackInputs.bind(ss, Es, yG(rs, !!this.sunShadow), qs, ZG(rs), CG(rs), AG(rs))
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
    var ss, ds;
    return null !== (ss = null === (ds = this.shaderPackInputs) || void 0 === ds ? void 0 : ds.bindGroupFor(null, !0)) && void 0 !== ss ? ss : null
  }
  resetBatches(ss) {
    const ds = this.opaqueBatches;
    let xs = 0;
    for (const fs of ds) fs.meshes.length > 0 && (fs.meshes.length = 0, fs.faceCull = this.batchFaceCull(fs.material, ss), ds[xs++] = fs);
    ds.length = xs
  }
  orderBatches() {
    const ss = this.opaqueBatches;
    for (let ds = 0; ds < ss.length; ds++) {
      const xs = ss[ds];
      xs.group = ds;
      for (let fs = 0; fs < ds; fs++) {
        const ds = ss[fs];
        if (ds.material === xs.material && ds.packed === xs.packed) {
          xs.group = ds.group;
          break
        }
      }
      xs.nearest = xs.meshes.length > 0 ? xs.meshes[0].distance : 1 / 0
    }
    ss.sort(Xr)
  }
  batchFor(ss, ds, xs, fs, Bs) {
    for (const Ys of this.opaqueBatches)
      if (Ys.material === ss && Ys.packed === ds && Ys.page === xs && Ys.resting === fs) return Ys;
    const Gs = {
      material: ss,
      packed: ds,
      page: xs,
      resting: fs,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(ss, Bs)
    };
    return this.opaqueBatches.push(Gs), Gs
  }
  batchFaceCull(ss, ds) {
    return !(!ds || !(0, fr.s)(ss.model)) && (!this.eK || ! function(ss) {
      var ds;
      return !(null === (ds = (0, Cj.d)(ss)) || void 0 === ds || !ds.movesVertices)
    }(this.packVariant(ss, this.eK)))
  }
  writeFrameUniforms(ss, ds) {
    const xs = this.frameUniforms,
      fs = pf;
    if ((0, iX.A)(ss, xs), xs[fs.fogInfos] = ds.fogEnabled ? ds.fogMode : 0, xs[fs.fogInfos + 1] = ds.fogStart, xs[fs.fogInfos + 2] = ds.fogEnd, xs[fs.fogInfos + 3] = ds.fogDensity, xs.set(ds.fogColour, fs.fogColour), xs[fs.outputHeight] = ds.renderHeight, xs.set(ds.ambientColour, fs.sceneAmbient), (0, iX.v)(ds, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const ds = (0, yX.h)(ss.qw, ss.aK, ss.lK);
      for (let ss = 0; ss < 4; ss++) xs[fs.aoLevels + ss] = ds[ss] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, xs)
  }
  animateMaterials(ss) {
    const ds = gf.anim;
    for (const xs of this.materials.values()) xs.animated && (xs.uniformData[ds] = ss, this.device.queue.writeBuffer(xs.uniformBuffer, 4 * ds, xs.uniformData, ds, 1))
  }
  canDraw(ss, ds) {
    return !("atlas" === ss.texture && !ds) || (this.warnOnce(`stride:${ss.id}`, `Lite terrain: material "${ss.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(ss, ds) {
    let xs = 0;
    ss.setBindGroup(1, this.frameBindGroup);
    for (const fs of this.opaqueBatches) {
      if (!fs.meshes.length || !this.canDraw(fs.material, fs.packed)) continue;
      const Bs = this.pipelineFor(fs.material, fs.packed, ds, fs.resting);
      Bs && (ss.setPipeline(Bs), ss.setBindGroup(2, fs.material.bindGroup), this.eK && this.bindShaderPackInputs(ss, fs.material, this.eK, this.prepassOf.has(Bs)), xs += this.drawBatch(ss, fs))
    }
    return xs
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(ss, ds, xs) {
    const fs = this.target,
      Bs = this.eK;
    if (!fs || !Bs || 0 === this.maskPipelines) return 0;
    let Gs = 0,
      Ys = null;
    this.geometry.setDrawing(!0);
    try {
      for (const Xs of this.opaqueBatches) {
        if (!Xs.meshes.length || !this.canDraw(Xs.material, Xs.packed)) continue;
        const rs = this.pipelineFor(Xs.material, Xs.packed, fs, Xs.resting),
          Es = rs && this.prepassOf.get(rs);
        Es && (Ys || (Ys = ss.beginRenderPass(ds), Ys.setBindGroup(0, xs), Ys.setBindGroup(1, this.frameBindGroup)), Ys.setPipeline(Es), Ys.setBindGroup(2, Xs.material.bindGroup), this.bindShaderPackInputs(Ys, Xs.material, Bs, !0), Gs += this.drawBatch(Ys, Xs))
      }
    } finally {
      var Xs;
      null === (Xs = Ys) || void 0 === Xs || Xs.end(), this.geometry.setDrawing(!1)
    }
    return Gs
  }
  drawBatch(ss, ds) {
    let xs = 0;
    for (const fs of ds.meshes) {
      const {
        rangeCount: ds
      } = fs;
      ds > 0 && (xs += this.geometry.draw(ss, fs, this.lighting, fs.first0, fs.count0), ds > 1 && (xs += this.geometry.draw(ss, fs, this.lighting, fs.first1, fs.count1)))
    }
    return xs
  }
  drawTransparent(ss, ds) {
    let xs = 0,
      fs = null,
      Bs = null;
    ss.setBindGroup(1, this.frameBindGroup);
    for (const Gs of this.transparent) {
      const Ys = Gs.material;
      if (!this.canDraw(Ys, Gs.packed)) continue;
      const Xs = this.pipelineFor(Ys, Gs.packed, ds);
      Xs && (Xs !== fs && (ss.setPipeline(Xs), fs = Xs, this.eK && this.bindShaderPackInputs(ss, Ys, this.eK)), Ys !== Bs && (ss.setBindGroup(2, Ys.bindGroup), Bs = Ys), xs += this.geometry.draw(ss, Gs, this.lighting))
    }
    return xs
  }
}

function Lr(ss, ds, xs, fs) {
  return `${lf(ss)}|${ss.atlasLayers}|${ss.Qds}|${ds}|${xs}|${fs._colorFormat}|${fs._depthStencilFormat}|${fs._sampleCount}`
}

function Vr(ss, ds) {
  return ss.distance - ds.distance
}

function Fr(ss, ds) {
  return ds.distance - ss.distance
}
class ir {
  constructor() {
    this.left = []
  }
  sort(ss, ds) {
    for (let xs = 0; xs < ss.length; xs++) {
      const ds = ss[xs].distance;
      if (ds - ds !== 0) return !1
    }
    return this.sortRange(ss, 0, ss.length, ds), !0
  }
  sortRange(ss, ds, xs, fs) {
    if (xs - ds <= 16) {
      for (let Bs = ds + 1; Bs < xs; Bs++) {
        const xs = ss[Bs],
          Gs = fs * xs.distance;
        let Ys = Bs - 1;
        for (; Ys >= ds && fs * ss[Ys].distance > Gs; Ys--) ss[Ys + 1] = ss[Ys];
        ss[Ys + 1] = xs
      }
      return
    }
    const Bs = ds + xs >>> 1;
    if (this.sortRange(ss, ds, Bs, fs), this.sortRange(ss, Bs, xs, fs), fs * ss[Bs - 1].distance <= fs * ss[Bs].distance) return;
    const {
      left: Gs
    } = this, Ys = Bs - ds;
    for (let qs = 0; qs < Ys; qs++) Gs[qs] = ss[ds + qs];
    let Xs = 0,
      rs = Bs,
      Es = ds;
    for (; Xs < Ys && rs < xs;) ss[Es++] = fs * ss[rs].distance < fs * Gs[Xs].distance ? ss[rs++] : Gs[Xs++];
    for (; Xs < Ys;) ss[Es++] = Gs[Xs++]
  }
}
const Or = Math.ceil(102);

function pr(ss, ds, xs, fs) {
  let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ds;
  const Gs = Math.min(ds, xs),
    Ys = new Uint32Array(fx(fs));
  for (let Xs = 0; Xs < fs; Xs++) {
    const ds = Math.floor(Xs * Gs / fs),
      xs = Math.max(ds + 1, Math.floor((Xs + 1) * Gs / fs));
    for (let rs = 0; rs < fs; rs++) {
      const Es = Math.floor(rs * Gs / fs),
        qs = Math.max(Es + 1, Math.floor((rs + 1) * Gs / fs));
      let Ns = 0;
      for (let fs = ds; fs < xs; fs++)
        for (let ds = Es; ds < qs; ds++) ss[fs * Bs + ds] >= Or && Ns++;
      if (2 * Ns >= (xs - ds) * (qs - Es)) {
        const ss = rs + fs * Xs;
        Ys[ss >>> 5] |= 1 << (31 & ss)
      }
    }
  }
  return Ys
}

function ur(ss) {
  return Math.max(1, Math.min(16, ss))
}
class gr {
  constructor(ss, ds) {
    let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = ss, this.loadTexture = ds, this.warn = xs, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(ss, ds) {
    return (ss.Rss !== this.builtVersion || this.blockCaster.length !== ds) && (this.build(ss, ds), !0)
  }
  build(ss, ds) {
    this.builtVersion = ss.Rss;
    const xs = new Uint16Array(ds),
      fs = new Map;
    for (let Bs = 1; Bs < ds; Bs++) {
      const ds = this.classify(ss, Bs, fs);
      if (null === ds || ds === Dd) {
        xs[Bs] = null === ds ? 0 : Dd;
        continue
      }
      let Gs = this.byKey.get(ds.key);
      void 0 === Gs && (Gs = this.allocate(ds), this.byKey.set(ds.key, Gs)), xs[Bs] = Gs
    }
    this.blockCaster = xs, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(ss, ds) {
    const xs = ss.Gxs[ds];
    if ("function" !== typeof xs) return xs;
    try {
      return xs()
    } catch (fs) {
      return this.warnOnce(`Sun shadows: no caster option for block ${ds}: ${fs instanceof Error?fs.message:String(fs)}`), null
    }
  }
  classify(ss, ds, xs) {
    const fs = this.option(ss, ds);
    if ("none" === fs) return null;
    if (fs && fs.planes.length > 0) {
      const ss = fs.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(ss)}`,
        planes: ss
      }
    }
    if (ss.AN[ds]) return null;
    const Bs = ss.zN[ds] ? ss.bss(ds) : null;
    if (Bs && Bs.length >= 6) {
      const ss = function(ss) {
        const ds = new Uint32Array(16);
        for (let xs = 0; xs + 6 <= ss.length; xs += 6) {
          const fs = [0, 1, 2].map((ds => Math.max(0, Math.ceil(8 * ss[xs + ds] - .5)))),
            Bs = [0, 1, 2].map((ds => Math.min(7, Math.floor(8 * ss[xs + ds + 3] - .5))));
          for (let ss = fs[2]; ss <= Bs[2]; ss++)
            for (let xs = fs[1]; xs <= Bs[1]; xs++)
              for (let Gs = fs[0]; Gs <= Bs[0]; Gs++) {
                const fs = Gs + 8 * (xs + 8 * ss);
                ds[fs >>> 5] |= 1 << (31 & fs)
              }
        }
        return ds
      }(Bs);
      return function(ss) {
        return ss.every((ss => 4294967295 === ss))
      }(ss) ? Dd : ss.every((ss => 0 === ss)) ? null : {
        kind: "shape",
        key: `shape:${ss.join(",")}`,
        mask: ss
      }
    }
    if (ss.fC[ds] || !ss.Nw[ds]) return null;
    const Gs = [0, 1, 2, 3, 4, 5].map((fs => {
      const Bs = ss.Kw[6 * ds + fs];
      let Gs = xs.get(Bs);
      return void 0 === Gs && (Gs = function(ss) {
        if (!ss || ss.ew) return null;
        const {
          mds: ds,
          Qds: xs,
          lds: fs
        } = ss;
        if (!ds || !xs || !(xs > 0) || void 0 === fs || !(fs >= 0)) return null;
        const Bs = ds[0],
          Gs = xs * xs * 4;
        if (!Bs || Bs.byteLength < Gs) return null;
        const Ys = Math.floor(Bs.byteLength / Gs),
          Xs = ds[Math.floor(fs / Ys)];
        if (!Xs) return null;
        const rs = new Uint8Array(Xs.buffer, Xs.byteOffset, Xs.byteLength),
          Es = fs % Ys * Gs;
        if (Es + Gs > rs.length) return null;
        const qs = new Uint8Array(xs * xs);
        let Ns = !1;
        for (let Ks = 0; Ks < qs.length; Ks++) qs[Ks] = rs[Es + 4 * Ks + 3], Ns ||= qs[Ks] < Or;
        return Ns ? {
          alpha: qs,
          width: xs
        } : null
      }(ss.gw(Bs)), xs.set(Bs, Gs)), Gs
    }));
    if (Gs.every((ss => null === ss))) return Dd;
    const Ys = ur(Math.max(...Gs.map((ss => {
        var ds;
        return null !== (ds = null === ss || void 0 === ss ? void 0 : ss.width) && void 0 !== ds ? ds : 1
      })))),
      Xs = new Uint32Array(fx(Ys)).fill(4294967295),
      rs = Gs.map((ss => null === ss ? Xs : pr(ss.alpha, ss.width, ss.width, Ys)));
    return {
      kind: "cutout",
      key: `cutout:${Ys}:${rs.map((ss=>ss.join(","))).join("|")}`,
      size: Ys,
      faces: rs
    }
  }
  allocate(ss) {
    if (this.nextCaster >= Jx) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const ds = this.nextCaster++;
    if (this.writeCaster(ds, sx, 0, 0, 0), "shape" === ss.kind) {
      const xs = this.allocateMask(ss.mask.length);
      xs >= 0 && (this.sink(xs, ss.mask), this.writeCaster(ds, jx, xs, 0, 8))
    } else if ("cutout" === ss.kind) {
      const xs = fx(ss.size),
        fs = this.allocateMask(6 * xs);
      if (fs >= 0) {
        const Bs = new Uint32Array(6 * xs);
        ss.faces.forEach(((ss, ds) => {
          Bs.set(ss, ds * xs)
        })), this.sink(fs, Bs), this.writeCaster(ds, xx, fs, 0, ss.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(ds, ss.planes).finally((() => {
      this.planesLoading--
    })));
    return ds
  }
  async loadPlanes(ss, ds) {
    const xs = await Promise.all(ds.map((ss => this.texture(ss.texture))));
    if (xs.some((ss => null === ss))) return;
    const fs = xs,
      Bs = ur(Math.max(...fs.map((ss => Math.min(ss.width, ss.height))))),
      Gs = fx(Bs),
      Ys = this.allocateMask(ds.length * (4 + Gs));
    if (Ys < 0) return;
    const Xs = new Uint32Array(ds.length * (4 + Gs)),
      rs = 4 * ds.length;
    ds.forEach(((ss, ds) => {
      const xs = Ys + rs + ds * Gs;
      Xs.set(function(ss, ds) {
        const [xs, fs] = ss.tangent, Bs = Math.hypot(xs, fs) || 1, Gs = xs / Bs, Ys = fs / Bs, Xs = ss.centre[0] * Ys - ss.centre[1] * Gs, rs = new Uint32Array(4);
        return new Float32Array(rs.buffer, 0, 3).set([Gs, Ys, Xs]), rs[3] = ds, rs
      }(ss, xs), 4 * ds), Xs.set(pr(fs[ds].alpha, fs[ds].width, fs[ds].height, Bs), rs + ds * Gs)
    })), this.sink(Ys, Xs), this.writeCaster(ss, dx, Ys, ds.length, Bs)
  }
  texture(ss) {
    let ds = this.textures.get(ss);
    return ds || (ds = this.loadTexture(ss).catch((ds => (this.warn(`Sun shadows: no mask for ${ss}: ${ds instanceof Error?ds.message:String(ds)}`), null))), this.textures.set(ss, ds)), ds
  }
  allocateMask(ss) {
    if (this.nextMaskWord + ss > Bx) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const ds = 32768 + this.nextMaskWord;
    return this.nextMaskWord += ss, ds
  }
  writeCaster(ss, ds, xs, fs, Bs) {
    this.sink(0 + 4 * ss, Uint32Array.of(ds, xs, fs, Bs))
  }
  warnOnce(ss) {
    this.warned.has(ss) || (this.warned.add(ss), this.warn(ss))
  }
}
var er = xs(4577);

function Rr(ss) {
  return !ss.Sw && !ss.Uy && !ss.fw
}

function Sr() {
  return {
    bricks: new Uint32Array(Id),
    cells: new Uint16Array(32768),
    special: new Uint8Array(od)
  }
}
class br {
  constructor(ss, ds, xs) {
    let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = ss, this.writeVoxels = ds, this.writePool = xs, this.warn = fs, this.eyeChunk = null, this.slotChunk = new Array(yd).fill(null), this.slotVersion = new Float64Array(yd).fill(-1), this.slotPool = new Array(yd).fill(null), this.starved = new Uint8Array(yd), this.queue = [], this.queued = new Uint8Array(yd), this.queueSorted = !0, this.freePool = new Uint32Array(Gx), this.freeCount = Gx, this.casterTable = null, this.warnedPool = !1, this.scratch = Sr(), this.victimScratch = Sr(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * yd), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let Bs = 0; Bs < Gx; Bs++) this.freePool[Bs] = 65535 - Bs
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return Gx - this.freeCount
  }
  chunkAdded(ss) {
    if (null === this.eyeChunk || !this.inRadius(ss.i, ss.j, ss.k)) return;
    const ds = Md(ss.i, ss.j, ss.k);
    this.slotChunk[ds] = ss, this.slotVersion[ds] = -1, this.enqueue(ds)
  }
  update(ss, ds, xs) {
    const fs = this.casters.blockCaster;
    if (fs !== this.casterTable) {
      this.casterTable = fs;
      for (let ss = 0; ss < yd; ss++) this.slotVersion[ss] = -1, this.slotChunk[ss] && this.enqueue(ss)
    }
    const Bs = Math.floor(ss[0] / 32),
      Gs = Math.floor(ss[1] / 32),
      Ys = Math.floor(ss[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== Bs || this.eyeChunk[1] !== Gs || this.eyeChunk[2] !== Ys) && (this.eyeChunk = [Bs, Gs, Ys], this.follow(ds), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let Xs = 0; Xs < yd; Xs++) {
      const ss = this.slotChunk[Xs];
      ss && (ss.vy || ss.Gw !== this.slotVersion[Xs]) && this.enqueue(Xs)
    }
    this.drain(xs), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(ss, ds) {
    this.records.set(ds, 4 * ss), this.windowTopStale = !0, this.writeVoxels(4 * ss, ds)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const ss = this.records;
    let ds = -1 / 0;
    for (let fs = 0; fs < ss.length; fs += 4) {
      const xs = 255 & ss[fs + 3];
      xs !== Ad && xs !== zd || !this.inRadius(ss[fs], ss[fs + 1], ss[fs + 2]) || (ds = Math.max(ds, ss[fs + 1] * vd + (ss[fs + 3] >>> 8)))
    }
    const xs = ds === -1 / 0 ? 1 : ds + kd;
    xs !== this.windowTop[0] && (this.windowTop[0] = xs, this.writeVoxels(Qd, this.windowTop))
  }
  follow(ss) {
    const ds = this.eyeChunk,
      [xs, fs, Bs] = Ud;
    for (let Ys = -Bs; Ys <= Bs; Ys++)
      for (let Bs = -fs; Bs <= fs; Bs++)
        for (let fs = -xs; fs <= xs; fs++) {
          var Gs;
          const xs = ds[0] + fs,
            Xs = ds[1] + Bs,
            rs = ds[2] + Ys,
            Es = Md(xs, Xs, rs),
            qs = this.slotChunk[Es];
          if (qs && !qs.vy && qs.i === xs && qs.j === Xs && qs.k === rs) continue;
          const Ns = null !== (Gs = ss(xs, Xs, rs)) && void 0 !== Gs ? Gs : null;
          qs && (qs.i !== xs || qs.j !== Xs || qs.k !== rs) && this.slotPool[Es] && (this.release(Es), this.record.fill(0), this.writeRecord(Es, this.record)), this.slotChunk[Es] = Ns, this.slotVersion[Es] = -1, (Ns || qs) && this.enqueue(Es)
        }
  }
  requeueStarved() {
    for (let ss = 0; ss < yd; ss++) this.starved[ss] && this.slotChunk[ss] && this.enqueue(ss)
  }
  enqueue(ss) {
    this.queued[ss] || (this.queued[ss] = 1, this.queue.push(ss), this.queueSorted = !1)
  }
  drain(ss) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const ss = new Map;
      for (const ds of this.queue) ss.set(ds, this.slotDistance(ds));
      this.queue.sort(((ds, xs) => ss.get(xs) - ss.get(ds))), this.queueSorted = !0
    }
    const ds = performance.now();
    let xs = 0;
    const fs = [];
    for (; this.queue.length > 0 && (0 === xs || performance.now() - ds < ss);) {
      const ss = this.queue.pop(),
        ds = this.slotChunk[ss];
      !ds || ds.vy || Rr(ds) ? (this.queued[ss] = 0, this.encodeSlot(ss), xs++) : fs.push(ss)
    }
    for (let Bs = fs.length - 1; Bs >= 0; Bs--) this.queue.push(fs[Bs])
  }
  slotDistance(ss) {
    const ds = this.slotChunk[ss],
      xs = this.eyeChunk;
    return ds ? Math.max(Math.abs(ds.i - xs[0]), Math.abs(ds.j - xs[1]), Math.abs(ds.k - xs[2])) : 0
  }
  inRadius(ss, ds, xs) {
    const fs = this.eyeChunk,
      [Bs, Gs, Ys] = Ud;
    return Math.abs(ss - fs[0]) <= Bs && Math.abs(ds - fs[1]) <= Gs && Math.abs(xs - fs[2]) <= Ys
  }
  release(ss) {
    const ds = this.slotPool[ss];
    if (ds) {
      for (let ss = ds.length - 1; ss >= 0; ss--) this.freePool[this.freeCount++] = ds[ss];
      this.slotPool[ss] = null
    }
  }
  encodeSlot(ss) {
    var ds, xs, fs, Bs, Gs;
    let Ys = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      Xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const rs = null !== (ds = null === (xs = this.slotPool[ss]) || void 0 === xs ? void 0 : xs.length) && void 0 !== ds ? ds : 0;
    this.release(ss), this.starved[ss] = 0;
    const Es = this.slotChunk[ss],
      qs = this.record;
    if (!Es || Es.vy || !Es.YN) return this.slotChunk[ss] = null, this.slotVersion[ss] = -1, qs.fill(0), this.writeRecord(ss, qs), void(rs > 0 && this.requeueStarved());
    this.slotVersion[ss] = Es.Gw;
    const Ns = this.encodeBricks(Es, ss, Ys, Xs);
    qs[0] = Es.i, qs[1] = Es.j, qs[2] = Es.k, qs[3] = Ns, this.writeRecord(ss, qs), null === (fs = this.encoded) || void 0 === fs || fs.call(this, Es), Xs && (null !== (Bs = null === (Gs = this.slotPool[ss]) || void 0 === Gs ? void 0 : Gs.length) && void 0 !== Bs ? Bs : 0) < rs && this.requeueStarved()
  }
  encodeBricks(ss, ds, xs, fs) {
    if (ss.cK) return Cd;
    const Bs = this.casters.blockCaster,
      {
        data: Gs,
        stride: Ys,
        offset: Xs
      } = ss.YN,
      [rs, Es, qs] = Ys,
      Ns = vd,
      {
        bricks: Ks,
        cells: ws,
        special: Ls
      } = xs;
    Ks.fill(0), Ls.fill(0);
    let Vs = 0,
      Fs = 0,
      is = 0;
    for (let Os = 0; Os < Ns; Os++) {
      const ds = Os >> 2,
        xs = 3 & Os,
        fs = ss.dK[Os],
        Ys = fs === er.h ? -1 : fs < Bs.length ? Bs[fs] : 0;
      if (0 !== Ys)
        for (let ss = 0; ss < Ns; ss++) {
          const fs = ss >> 2,
            ps = 3 & ss;
          let us = Xs + ss * rs + Os * Es;
          for (let ss = 0; ss < Ns; ss++, us += qs) {
            let Xs = Ys;
            if (Xs < 0) {
              const ss = Gs[us];
              if (Xs = ss < Bs.length ? Bs[ss] : 0, 0 === Xs) continue
            }
            const rs = td(fs, ds, ss >> 2),
              Es = hd(ps, xs, 3 & ss);
            Ks[3 * rs + (Es >>> 5)] |= 1 << (31 & Es), ws[rs * ld + Es] = Xs, Vs++, is = Os, Xs === Dd ? Fs++ : Ls[rs] = 1
          }
        }
    }
    return 0 === Vs ? Cd : 32768 === Fs ? Ad | is << 8 : (this.writePoolEntries(ds, xs, fs), this.writeVoxels(md + ds * Id, Ks), zd | is << 8)
  }
  writePoolEntries(ss, ds, xs) {
    const {
      bricks: fs,
      cells: Bs,
      special: Gs
    } = ds, Ys = this.entry;
    let Xs = 0;
    for (let qs = 0; qs < od; qs++) Xs += Gs[qs];
    if (0 === Xs) return;
    xs && this.freeCount < Xs && this.evictBeyond(ss, Xs);
    const rs = new Uint32Array(xs ? Math.min(Xs, this.freeCount) : 0);
    let Es = 0;
    for (let qs = 0; qs < od; qs++) {
      if (!Gs[qs]) continue;
      const xs = 3 * qs;
      if (Es === rs.length) {
        this.dropSpecials(ds, qs), this.starved[ss] = 1;
        continue
      }
      const Xs = this.freePool[--this.freeCount];
      rs[Es++] = Xs;
      for (let ss = 0; ss < ld; ss++) {
        const ds = fs[xs + (ss >>> 5)] >>> (31 & ss) & 1 ? Bs[qs * ld + ss] : 0;
        1 & ss ? Ys[ss >> 1] |= ds << 16 : Ys[ss >> 1] = ds
      }
      fs[xs + 2] = Xs + 1, this.writePool(Yx + 32 * Xs, Ys)
    }
    rs.length > 0 && (this.slotPool[ss] = rs)
  }
  evictBeyond(ss, ds) {
    const xs = this.slotDistance(ss),
      fs = [];
    for (let Bs = 0; Bs < yd; Bs++) Bs !== ss && this.slotPool[Bs] && this.slotDistance(Bs) > xs && fs.push(Bs);
    fs.sort(((ss, ds) => this.slotDistance(ds) - this.slotDistance(ss)));
    for (const Bs of fs) {
      if (this.freeCount >= ds) return;
      const ss = this.slotChunk[Bs];
      ss && !ss.vy && ss.YN && (ss.Gw === this.slotVersion[Bs] || Rr(ss)) && this.encodeSlot(Bs, this.victimScratch, !1)
    }
  }
  dropSpecials(ss, ds) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const xs = 3 * ds;
    for (let fs = 0; fs < ld; fs++) ss.cells[ds * ld + fs] !== Dd && (ss.bricks[xs + (fs >>> 5)] &= ~(1 << (31 & fs)))
  }
}
class Wr {
  constructor(ss) {
    this.device = ss, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new ix, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.mE = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = ss.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = ss.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(ss, ds, xs) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: fs
    } = this;
    fs.WE(ss, ds), xs.forEachSunShadowCaster((ss => {
      this.add(ss)
    })), fs.finish();
    const Bs = 0 === fs.parts;
    if (Bs && this.uploadedEmpty) return;
    this.uploadedEmpty = Bs;
    const {
      queue: Gs
    } = this.device, {
      words: Ys
    } = fs;
    Gs.writeBuffer(this.frameBuffer, 0, Ys, 0, 16385), fs.refs > 0 && Gs.writeBuffer(this.frameBuffer, 65540, Ys, qx, fs.refs), Bs || Gs.writeBuffer(this.frameBuffer, 327684, Ys, Nx, fs.parts * Ex)
  }
  add(ss) {
    const ds = this.gridFor(ss);
    if (!ds) return;
    const {
      frame: xs
    } = this, {
      mE: fs,
      worldAt: Bs,
      instances: Gs,
      instanceCount: Ys,
      thin: Xs
    } = ss;
    if (Gs)
      for (let rs = 0; rs < Ys; rs++) Xs ? (px(Gs, 16 * rs, fs, Bs, this.mE), xs.add(ds, this.mE)) : xs.add(ds, Gs, 16 * rs);
    else xs.add(ds, fs, Bs)
  }
  gridFor(ss) {
    let {
      geometry: ds,
      indexed: xs,
      first: fs,
      count: Bs,
      skip: Gs
    } = ss, Ys = this.grids.get(ds);
    Ys || (Ys = new Map, this.grids.set(ds, Ys));
    const Xs = `${xs?fs:-1-fs}:${Bs}:${null!==Gs&&void 0!==Gs?Gs:""}`;
    let rs = Ys.get(Xs);
    if (void 0 !== rs || this.gridsFull) return rs;
    const Es = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = Es + 2;
    else if (Es > this.bakeDeadline) return;
    return rs = this.bake(ds, xs, fs, Bs, Gs), void 0 !== rs && Ys.set(Xs, rs), rs
  }
  bake(ss, ds, xs, fs, Bs) {
    const Gs = ss.vertexAttributes.find((ss => "position" === ss.kind)),
      Ys = Gs ? function(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Gs = ss => ds ? ds[xs + ss] : xs + ss,
          Ys = ss => null !== Bs && [0, 1, 2].some((ds => {
            const xs = Gs(ss + ds);
            return xs >= Bs[0] && xs < Bs[1]
          })),
          Xs = [1 / 0, 1 / 0, 1 / 0],
          rs = [-1 / 0, -1 / 0, -1 / 0];
        for (let Os = 0; Os + 2 < fs; Os += 3)
          if (!Ys(Os))
            for (let ds = 0; ds < 3; ds++) {
              const xs = Gs(Os + ds);
              for (let ds = 0; ds < 3; ds++) Xs[ds] = Math.min(Xs[ds], ss[3 * xs + ds]), rs[ds] = Math.max(rs[ds], ss[3 * xs + ds])
            }
        const Es = Math.max(rs[0] - Xs[0], rs[1] - Xs[1], rs[2] - Xs[2]);
        if (!(Es > 0)) return null;
        const qs = Es / 64,
          Ns = [0, 0, 0],
          Ks = [0, 0, 0],
          ws = [0, 0, 0];
        for (let Os = 0; Os < 3; Os++) Ns[Os] = Math.min(65, Math.ceil((rs[Os] - Xs[Os]) / qs) + 1), Ks[Os] = Xs[Os] - qs / 2, ws[Os] = Ks[Os] + Ns[Os] * qs;
        const Ls = new Uint32Array(Math.ceil(Ns[0] * Ns[1] * Ns[2] / 32)),
          Vs = new Float64Array(9),
          Fs = [0, 0, 0],
          is = [0, 0, 0];
        for (let Os = 0; Os + 2 < fs; Os += 3)
          if (!Ys(Os)) {
            for (let ds = 0; ds < 3; ds++) {
              const xs = Gs(Os + ds);
              for (let fs = 0; fs < 3; fs++) Vs[3 * ds + fs] = ss[3 * xs + fs]
            }
            for (let ss = 0; ss < 3; ss++) {
              const ds = Math.min(Vs[ss], Vs[3 + ss], Vs[6 + ss]),
                xs = Math.max(Vs[ss], Vs[3 + ss], Vs[6 + ss]);
              Fs[ss] = Math.max(0, Math.floor((ds - Ks[ss]) / qs - 1e-6)), is[ss] = Math.min(Ns[ss] - 1, Math.floor((xs - Ks[ss]) / qs + 1e-6))
            }
            for (let ss = Fs[2]; ss <= is[2]; ss++)
              for (let ds = Fs[1]; ds <= is[1]; ds++)
                for (let xs = Fs[0]; xs <= is[0]; xs++)
                  if (ux(Vs, Ks[0] + (xs + .5) * qs, Ks[1] + (ds + .5) * qs, Ks[2] + (ss + .5) * qs, qs / 2)) {
                    const fs = xs + Ns[0] * (ds + Ns[1] * ss);
                    Ls[fs >>> 5] |= 1 << (31 & fs)
                  }
          } return {
          words: Ls,
          lo: Ks,
          hi: ws,
          cell: qs,
          dims: Ns
        }
      }((0, dG.i)(Gs, ss.vertexCount), ds ? ss.indexData : null, xs, fs, Bs) : null;
    if (!Ys) return null;
    const {
      words: Xs,
      ...rs
    } = Ys;
    if (this.gridTop + Xs.length > wx) return void(this.gridsFull = !0);
    const Es = this.gridTop;
    return this.gridTop += Xs.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * Es, Xs), {
      ...rs,
      at: Es
    }
  }
}
const cr = Math.cos(1 * Math.PI / 180);

function Hr(ss, ds) {
  return ss[0] * ds[0] + ss[1] * ds[1] + ss[2] * ds[2] < cr
}
async function vr(ss) {
  const {
    pixels: ds,
    width: xs,
    height: fs
  } = await dj(ss), Bs = new Uint8Array(xs * fs);
  for (let Gs = 0; Gs < Bs.length; Gs++) Bs[Gs] = ds[4 * Gs + 3];
  return {
    width: xs,
    height: fs,
    alpha: Bs
  }
}
class Ur {
  constructor(ss, ds) {
    this.device = ss, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(ex.l), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = ss.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = ss.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * Pd,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = ss.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [xs, fs, Bs] = ex.m;
    this.volume = ss.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: xs,
        height: fs,
        depthOrArrayLayers: Bs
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
      size: ex.l,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = ds ? new Wr(ss) : null, this.entityStandIn = ds ? null : ss.createBuffer({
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
    var ss, ds;
    const xs = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || xs.push("Lite sun shadow volume pipeline compiling");
    const fs = null !== (ss = null === (ds = this.casters) || void 0 === ds ? void 0 : ds.planesLoading) && void 0 !== ss ? ss : 0;
    return fs > 0 && xs.push(`${fs} Lite sun shadow plane casters loading their textures`), xs
  }
  entries() {
    var ss, ds, xs, fs;
    const Bs = Zj.z;
    return [{
      binding: Bs.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: Bs.YN,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: Bs.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: Bs.volume,
      resource: this.volumeView
    }, {
      binding: Bs.sampler,
      resource: this.volumeSampler
    }, {
      binding: Bs.entities,
      resource: {
        buffer: null !== (ss = null === (ds = this.entities) || void 0 === ds ? void 0 : ds.frameBuffer) && void 0 !== ss ? ss : this.entityStandIn
      }
    }, {
      binding: Bs.entityGrids,
      resource: {
        buffer: null !== (xs = null === (fs = this.entities) || void 0 === fs ? void 0 : fs.gridBuffer) && void 0 !== xs ? xs : this.entityStandIn
      }
    }]
  }
  prepare(ss, ds, xs) {
    var fs;
    this.entitiesThisFrame = !1;
    const Bs = null !== (fs = null === xs || void 0 === xs ? void 0 : xs.sunShadowReach()) && void 0 !== fs ? fs : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!xs || !Bs.sunShadow && !Bs.airShadow) return void(this.volumeHolds = null);
    if (ss.mE.bE !== vd) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${ss.mE.bE}; everything is lit.`)));
    const Gs = this.start(ss);
    this.casters.update(ss.pE, ss.pE.zN.length);
    const Ys = ss.fN;
    for (let Ks = 0; Ks < 3; Ks++) this.eye[Ks] = ds[Ks] + Ys[Ks];
    const Xs = (0, ex.u)(this.eye);
    this.staleNear = Xs;
    const rs = ss.mE.Ww;
    Gs.update(this.eye, ((ss, ds, xs) => rs.Hw(ss, ds, xs)), 1);
    const Es = (0, ex.p)(xs.sunDirection()),
      qs = Gs.eyeChunk,
      Ns = this.uniformInts;
    for (let Ks = 0; Ks < 3; Ks++) Ns[Ks] = qs[Ks], Ns[4 + Ks] = Xs[Ks];
    this.entitiesThisFrame = null !== this.entities && Bs.sunShadow, this.entitiesThisFrame && Fx(this.uniformFloats, 8, ds, Es), null !== this.volumeHolds && (this.castersWritten || Hr(Es, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(Xs, Es, qs)
  }
  markStale(ss) {
    const ds = this.staleNear,
      xs = vd,
      fs = [ss.i * xs, ss.j * xs, ss.k * xs];
    for (let Gs = 0; Gs < 3; Gs++)
      if (fs[Gs] + xs <= ds[Gs] - xs || fs[Gs] >= ds[Gs] + ex.m[Gs] + xs) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const Bs = this.stale;
    for (let Gs = 0; Gs < Bs.length; Gs += 4)
      if (Bs[Gs] === ss.i && Bs[Gs + 1] === ss.j && Bs[Gs + 2] === ss.k) return void(Bs[Gs + 3] = this.swept);
    if (16 === Bs.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    Bs.push(ss.i, ss.j, ss.k, this.swept)
  }
  writeStale() {
    const ss = this.swept,
      ds = this.stale;
    this.staleAll && ss - this.staleAllSwept >= ex.g && (this.staleAll = !1, ds.length = 0);
    let xs = 0;
    for (let Bs = 0; Bs < ds.length; Bs += 4)
      if (ss - ds[Bs + 3] < ex.g) {
        for (let ss = 0; ss < 4; ss++) ds[xs + ss] = ds[Bs + ss];
        xs += 4
      } ds.length = xs;
    const fs = this.uniformInts;
    fs[3] = this.staleAll ? 5 : xs / 4;
    for (let Bs = 0; Bs < 4; Bs++)
      for (let ss = 0; ss < 3; ss++) fs[16 + 4 * Bs + ss] = 4 * Bs < xs ? ds[4 * Bs + ss] * vd : 0
  }
  writeUniform() {
    const ss = this.uniformInts;
    let ds = this.uniformWritten;
    if (ds) {
      let xs = !0;
      for (let fs = 0; fs < ss.length && xs; fs++) xs = ss[fs] === ds[fs];
      if (xs) return
    }
    ds ??= this.uniformWritten = new Int32Array(ss.length), ds.set(ss), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(ss) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, ss)
  }
  computeVolume(ss, ds, xs) {
    const fs = this.buildVolumePass();
    if (!fs) return void(this.volumeHolds = null);
    const Bs = (0, ex.r)(this.volumeHolds, ss);
    this.volumeHolds = ss;
    const Gs = 1 === Bs.length && Bs[0].size.every(((ss, ds) => ss === ex.m[ds])),
      Ys = this.sweptChunk,
      Xs = this.sweptLight,
      rs = ds[0] !== Xs[0] || ds[1] !== Xs[1] || ds[2] !== Xs[2],
      Es = xs[0] !== Ys[0] || xs[1] !== Ys[1] || xs[2] !== Ys[2],
      qs = rs && Hr(ds, Xs);
    if ((Gs || this.written || Es || qs) && (this.fastLeft = ex.g), Gs || this.written || rs || Es) {
      this.written = !1;
      for (let ss = 0; ss < 3; ss++) Ys[ss] = xs[ss], Xs[ss] = ds[ss];
      this.sweepLeft = Gs ? 0 : ex.g
    }
    if (Gs ? this.swept += ex.g : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, Bs.push(...(0, ex.w)(ss, this.slice)), this.slice = (this.slice + 1) % ex.g, this.swept++), 0 === Bs.length) return;
    const Ns = (0, ex.z)(this.workData, ds, Bs);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const Ks = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      ws = Ks.beginComputePass({
        label: "sun-shadow-volume"
      });
    ws.setPipeline(fs.pipeline), ws.setBindGroup(bx.group, fs.bindGroup), ws.dispatchWorkgroups(Math.ceil(Ns / ex.i)), ws.end(), this.device.queue.submit([Ks.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const ss = bx,
      ds = GPUShaderStage.COMPUTE,
      xs = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: ss.uniform,
          visibility: ds,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: ss.YN,
          visibility: ds,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ss.special,
          visibility: ds,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ss.work,
          visibility: ds,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: ss.volume,
          visibility: ds,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      fs = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: xs,
        entries: [{
          binding: ss.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: ss.YN,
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
        bindGroupLayouts: [xs]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: Wx()
        }),
        entryPoint: "main"
      }
    }).then((ss => {
      this.volumePass = {
        pipeline: ss,
        bindGroup: fs
      }
    }), (ss => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(ss)}`)
    })), null
  }
  start(ss) {
    if (this.window) return this.window;
    const ds = (ss, ds) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * ss, ds)
    };
    this.casters = new gr(((ss, xs) => {
      this.castersWritten = !0, ds(ss, xs)
    }), vr);
    const xs = new br(this.casters, ((ss, ds) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * ss, ds)
    }), ds);
    xs.encoded = ss => {
      this.markStale(ss)
    };
    const fs = ss => {
      xs.chunkAdded(ss)
    };
    return ss.mE.on("chunkAdded", fs), this.stopWindow = () => {
      ss.mE.removeListener("chunkAdded", fs)
    }, this.window = xs, xs
  }
}
var Tr = xs(42027),
  yr = xs(42029);
const Zr = 0,
  Cr = 3,
  Ar = 4,
  zr = 5;

function ar(ss, ds, xs, fs) {
  ss.drawOffset(ds, fs + Zr), ds[fs + Cr] = ss.drawTime(), xs[fs + Ar] = ss.ring.drawStart(), xs[fs + zr] = ss.ring.drawCount()
}
const lr = `\n${Sf}\n\nconst MAX_STOPS = ${yr.b}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${yr.b/4}>,\n\tcolor1: array<vec4f, ${yr.b}>,\n\tcolor2: array<vec4f, ${yr.b}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${yr.b}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${yr.b}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var or = xs(56509);
class mr {
  constructor(ss, ds, xs, fs) {
    this.device = ss, this.system = ds, this.frameIndex = xs, this.bindings = fs, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, or.g)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (ss, ds) => {
      this.device.queue.writeBuffer(this.ring, ss * yr.d * 4, this.system.ring.records, ss * yr.d, (ds - ss) * yr.d)
    };
    const {
      name: Bs
    } = ds;
    this.ring = ss.createBuffer({
      label: `particles-${Bs}`,
      size: ds.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = ss.createBuffer({
      label: `particles-uniforms-${Bs}`,
      size: 4 * yr.l,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(ss) {
    const ds = (0, or.c)(this.system, this.uniformBits, ss);
    ds && (this.uniformBits = ds, this.device.queue.writeBuffer(this.uniforms, 0, ds))
  }
  bind() {
    const {
      system: ss
    } = this, ds = this.texture;
    (0, or.l)(ss, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${ss.name}`,
      size: [yr.i, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * yr.i
    }, [yr.i, 1]));
    const xs = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === ds.view && this.boundSampler === ds.sampler && this.boundRamp === xs || (this.boundView = ds.view, this.boundSampler = ds.sampler, this.boundRamp = xs, this.bindGroup = this.device.createBindGroup({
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
        resource: ds.sampler
      }, {
        binding: 3,
        resource: ds.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: xs
      }]
    }))
  }
  destroy() {
    var ss;
    this.ring.destroy(), this.uniforms.destroy(), null === (ss = this.ramp) || void 0 === ss || ss.destroy()
  }
}
class Ir {
  constructor(ss, ds) {
    this.device = ss, this.resources = ds, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, Tj.c)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (ss, ds) => (this.bindTarget(ds), {
        renderable: this.renderable,
        pipeline: Hj(this.device, ds),
        draw: ss => ds === this.preparedTarget ? this.draw(ss) : 0
      })
    }
  }
  rebind(ss) {
    this.device = ss, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [ds, xs] of this.systems) {
      const fs = new mr(ss, ds, xs.frameIndex, this.bindings),
        Bs = ds.ring.drawCount();
      Bs > 0 && fs.upload(0, Bs), this.systems.set(ds, fs)
    }
  }
  build() {
    const {
      device: ss
    } = this, ds = ss.createBindGroupLayout({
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
      bindGroupLayouts: [Rj(ss), ds, this.frameLayout]
    }), this.module = ss.createShaderModule({
      label: "particles",
      code: lr
    });
    const xs = ss.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    ss.queue.writeTexture({
      texture: xs
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: ds,
      rampSampler: ss.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: xs.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get iEs() {
    return this.systems.size
  }
  reset() {
    for (const ss of this.systems.keys()) ss.reset()
  }
  describePendingWork() {
    return (0, Tr.h)(this.systems.keys(), "Lite")
  }
  v_(ss, ds) {
    const xs = new Tr.e(ss, ds, this);
    return this.systems.set(xs, new mr(this.device, xs, this.allocateFrameIndex(), this.bindings)), xs
  }
  Jfs(ss, ds) {
    for (const xs of this.systems.keys()) xs.Jfs(ss, ds)
  }
  canDraw(ss) {
    const ds = this.systems.get(ss),
      xs = ss.texture ? this.resources.boundTexture(ss.texture) : null;
    if (!ds || !xs || !this.targetPipelines) return !1;
    if (ds.texture = xs, ds.pipelines.length = 0, !Bj(ss.blendMode)) return this.warnOnce(`blend:${ss.blendMode}`, `particle blend mode ${ss.blendMode} is not drawn (${ss.name})`), !0;
    const fs = (0, Ps.h)(ss.blendMode);
    for (const Bs of fs) {
      const ss = this.pipelineFor(Bs);
      if (!1 === ss) return ds.pipelines.length = 0, !0;
      ss && ds.pipelines.push(ss)
    }
    return ds.pipelines.length === fs.length
  }
  disposeStopped(ss) {
    ss.dispose()
  }
  remove(ss) {
    const ds = this.systems.get(ss);
    ds && (this.systems.delete(ss), ds.destroy(), this.freeFrameIndices.push(ds.frameIndex))
  }
  prepare(ss) {
    const ds = ss.animationRatio || 1;
    vj(this.renderable._worldCenter, ss, bj), this.preparedTarget = this.target, this.draws.length = 0;
    let xs = 0;
    for (const fs of this.systems.values()) {
      const ss = fs.system;
      if (!ss.animateIfActive(ds)) continue;
      if (ss.ring.takeUploads(fs.upload), !ss.hasLiveParticles() || 0 === fs.pipelines.length) continue;
      fs.writeUniforms(this.warnOnce), fs.bind();
      const Bs = 64 * fs.frameIndex;
      fs.count = ss.ring.drawCount(), ar(ss, this.frameData, this.frameBits, Bs), xs = Math.max(xs, Bs + 64), this.draws.push(fs)
    }
    xs > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, xs)
  }
  draw(ss) {
    let ds = 0,
      xs = null;
    for (const fs of this.draws) {
      ss.setBindGroup(1, fs.bindGroup), ss.setBindGroup(2, this.frameBindGroup, [256 * fs.frameIndex]);
      for (const Bs of fs.pipelines) Bs !== xs && (ss.setPipeline(Bs), xs = Bs), ss.draw(4, fs.count), ds++
    }
    return ds
  }
  bindTarget(ss) {
    this.target = ss;
    const ds = `${ss._colorFormat}|${ss._depthStencilFormat}|${ss._depthCompare}|${ss._sampleCount}`;
    let xs = this.pipelines.get(ds);
    xs || (xs = new Map, this.pipelines.set(ds, xs)), this.targetPipelines = xs
  }
  pipelineFor(ss) {
    var ds;
    const xs = this.targetPipelines,
      fs = xs.get(ss);
    if (void 0 !== fs) return fs;
    xs.set(ss, null);
    const Bs = this.target,
      Gs = ss === Ps.b,
      Ys = null !== (ds = Bs._depthCompare) && void 0 !== ds ? ds : Sj,
      {
        device: Xs
      } = this;
    return Xs.createRenderPipelineAsync({
      label: `particles-${ss}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: Oj({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: Gs ? 1 : 0
        }
      }, Bs, Gj((0, Ps.g)(ss))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: Bs._depthStencilFormat ? {
        format: Bs._depthStencilFormat,
        depthCompare: Ys,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: Bs._sampleCount
      }
    }).then((ds => {
      xs.set(ss, ds)
    }), (ds => {
      xs.set(ss, !1), console.error("Lite particle pipeline failed", ds), qj(Xs, "particles", `blend-${ss}`, ds)
    })), null
  }
  allocateFrameIndex() {
    const ss = this.freeFrameIndices.pop();
    if (void 0 !== ss) return ss;
    const ds = this.nextFrameIndex++;
    if (64 * (ds + 1) > this.frameData.length) {
      const ss = new Float32Array(2 * this.frameData.length);
      ss.set(this.frameData), this.frameData = ss, this.frameBits = new Uint32Array(ss.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return ds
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
class Qr {
  constructor(ss, ds, xs, fs, Bs) {
    this.lite = ss, this.canvas = ds, this.info = xs, this.resources = Bs, this.bGs = !1, this.needPOTTextures = !1, this.Exs = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = ds.width, this.renderHeight = ds.height, this.caps = {
      maxTextureSize: fs.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: fs.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(ss) {
    this.lite = ss, (0, os.p)(ss, this.renderWidth, this.renderHeight)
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
  setSize(ss, ds) {
    if (this.renderWidth === ss && this.renderHeight === ds) return !1;
    const xs = this.renderWidth,
      fs = this.renderHeight;
    this.renderWidth = ss, this.renderHeight = ds;
    const Bs = this.lite;
    if (null === Bs) return !0;
    try {
      (0, os.p)(Bs, ss, ds)
    } catch (Gs) {
      if (Gs instanceof DOMException && "InvalidStateError" === Gs.name) {
        this.renderWidth = xs, this.renderHeight = fs;
        try {
          (0, os.p)(Bs, xs, fs)
        } catch {
          this.canvas.width = xs, this.canvas.height = fs
        }
        return console.warn("WebGPU could not allocate render targets for resize", ss, ds, Gs.message), !1
      }
      throw Gs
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
  lH() {
    const ss = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : ss - this.lastFrameTime, this.lastFrameTime = ss
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(ss, ds) {
    const xs = document.createElement("canvas");
    return xs.width = ss, xs.height = ds, xs
  }
  Kxs(ss, ds) {
    var xs;
    return null !== (xs = this.resources.Kxs.get(ss)) && void 0 !== xs ? xs : new Kj(this.resources, ss, ds)
  }
  atlasArrays(ss) {
    return this.resources.atlasArrays(ss)
  }
}
class kr {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(ss) {
    this.fov = ss.fov, this.nearPlane = ss.near, this.farPlane = ss.far;
    const ds = ss.worldMatrix;
    for (let xs = 0; xs < 16; xs++)
      if (this.worldMatrix[xs] !== ds[xs]) return this.worldMatrix.set(ds), void this.worldMatrixVersion++
  }
}
class Pr {
  constructor(ss, ds, xs, fs) {
    this.canvas = ds, this.options = xs, this.hJs = void 0, this.backendName = "WebGPU (Lite)", this.Uxs = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new kr, this.lastFrameTime = 0, this.engine = void 0, this.Dw = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.CE = null, this.firstTerrain = null, this.trialFrames = 0, this.install(ss);
    const {
      resources: Bs,
      meshes: Gs
    } = ss;
    this.resources = Bs, this.particles = ss.particles, this.hJs = new Qr(ss.engine, ds, fs, ss.device.limits, Bs), (0, cs.B)({
      er: ss => {
        Ts(ss) && Bs.textureSlot(ss)
      },
      loaded: ss => Ts(ss) ? Bs.textureLoaded(ss) : null,
      canvasUpdated: (ss, ds, xs) => {
        Ts(ss) && Bs.canvasUpdated(ss, ds, xs)
      }
    }), this.Uxs = Gs.Uxs, this.modelMeshes = Gs.modelMeshes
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
    this.engine = ss.engine, this.Dw = ss.Dw, this.sceneTask = ss.sceneTask, this.device = ss.device, this.liteTerrain = ss.terrain, this.meshes = ss.meshes, this.sunShadow = ss.sunShadow, this.shaderPackSky = ss.shaderPackSky;
    const ds = new Qs(ss.device.lost);
    this.refusals = ds, ds.deviceLost.then((() => {
      var ds;
      ds = ss.device, rj.add(ds)
    })), ss.Dw.camera = this.camera
  }
  async rebuild() {
    var ss, ds, xs, fs, Bs;
    const Gs = await hr();
    this.halted = !0, this.liteTerrain.retire(), null === (ss = this.sunShadow) || void 0 === ss || ss.dispose(), this.hJs.detach();
    try {
      (0, ms.d)(this.engine)
    } catch (qs) {
      console.warn("Lite: disposing the lost device's engine threw", qs)
    }
    const Ys = {
        width: this.hJs.renderWidth,
        height: this.hJs.renderHeight
      },
      Xs = await Dr(this.canvas, this.options, Ys, Gs),
      rs = uj(Xs),
      Es = sE(rs);
    try {
      this.resources.rebind(Xs, rs), this.particles.rebind(rs), this.Uxs.dropSteady();
      const ss = {
          resources: this.resources,
          particles: this.particles,
          Uxs: this.Uxs,
          modelMeshes: this.modelMeshes
        },
        ds = await jE(Xs, rs, this.options, ss),
        xs = Es();
      if (null !== xs) throw new Error(`WebGPU device lost while Lite was rebuilding (${xs.reason}): ${xs.message}`);
      const {
        r: fs,
        g: Bs,
        b: Gs
      } = this.Dw.clearColor;
      this.install(ds), this.setClearColour(fs, Bs, Gs), this.hJs.rebind(Xs)
    } catch (qs) {
      throw rs.destroy(), qs
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (ds = this.CE) || void 0 === ds || ds.resize(), null === (xs = this.CE) || void 0 === xs || null === (fs = xs.lq) || void 0 === fs || null === (Bs = fs.DH) || void 0 === Bs || Bs.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((ss, ds) => {
      this.firstTerrain = {
        drawn: ss,
        failed: ds
      }
    }))
  }
  get castsEntitySunShadows() {
    var ss, ds;
    return null !== (ss = null === (ds = this.sunShadow) || void 0 === ds ? void 0 : ds.tracesEntities) && void 0 !== ss && ss
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(ss) {
    this.CE = ss, this.modelMeshes.attach(ss.model, ss.sceneMirror);
    const ds = ss.Dw;
    this.setClearColour(ds.clearColor.r, ds.clearColor.g, ds.clearColor.b), ds.draw = () => {
      this.drawFrame(ss, ds)
    }
  }
  get UE() {
    return !this.refusals.lost && !this.halted
  }
  render(ss) {
    if (this.UE) {
      try {
        this.hJs.lH(), ss.Dw.render()
      } catch (ds) {
        throw this.refusals.frameFailed(ds), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(ds), this.firstTerrain = null), ds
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
    var ss, ds, xs, fs;
    const Bs = [...this.particles.describePendingWork(), ...null !== (ss = null === (ds = this.sunShadow) || void 0 === ds ? void 0 : ds.describePendingWork()) && void 0 !== ss ? ss : []],
      Gs = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (xs = this.terrain.sceneDepth) && void 0 !== xs && xs.compiling ? 1 : 0) + (null !== (fs = this.terrain.shadowMask) && void 0 !== fs && fs.compiling ? 1 : 0);
    Gs > 0 && Bs.push(`${Gs} Lite pipelines compiling`);
    const Ys = this.terrain.buffersAwaitingVerdict;
    Ys > 0 && Bs.push(`${Ys} Lite terrain buffers awaiting their out-of-memory verdict`);
    const Xs = this.resources.texturesLoading;
    return Xs > 0 && Bs.push(`${Xs} Lite textures loading`), Bs
  }
  prepareTexture(ss) {
    return null !== this.resources.boundTexture(ss) || this.resources.textureFailed(ss)
  }
  drawFrame(ss, ds) {
    var xs, fs, Bs, Gs, Ys, Xs, rs;
    const Es = TX(ss);
    this.camera.copyFromView(Es), this.setClearColour(Es.clearColour[0], Es.clearColour[1], Es.clearColour[2]), null === (xs = this.sunShadow) || void 0 === xs || xs.prepare(ss.lq, Es.eye, null !== (fs = ss.lq.eK) && void 0 !== fs ? fs : null), this.shaderPackSky.prepare(Es, ss.model.earthSky, ss.model.skyCube, null !== (Bs = ss.lq.eK) && void 0 !== Bs ? Bs : null), this.terrain.prepare(ss, Es), null === (Gs = this.terrain.sceneDepth) || void 0 === Gs || Gs.setPlanes(Es.near, Es.far), null === (Ys = this.terrain.shadowMask) || void 0 === Ys || Ys.prepare(Es), LX(this.sceneTask), this.meshes.prepare(ds, Es, ss.model.earthSky, null !== (Xs = ss.lq.eK) && void 0 !== Xs ? Xs : null), this.particles.prepare(Es);
    const qs = performance.now();
    this.resources.flushUploads(), null === (rs = this.sunShadow) || void 0 === rs || rs.traceEntities(this.meshes);
    try {
      (0, os.m)(this.engine, this.lastFrameTime > 0 ? qs - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = qs, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(qs), this.firstTerrain = null)
  }
  setClearColour(ss, ds, xs) {
    const fs = this.Dw.clearColor;
    fs.r = ss, fs.g = ds, fs.b = xs, fs.a = 1
  }
}

function nr(ss) {
  const ds = {};
  for (const xs in ss.limits) {
    const fs = ss.limits[xs];
    "number" === typeof fs && (ds[xs] = fs)
  }
  return ds
}
const Mr = "WebGPU device lost while Lite was starting";
async function tr(ss, ds) {
  const xs = await hr(),
    fs = xs.info,
    Bs = {
      vendor: (null === fs || void 0 === fs ? void 0 : fs.vendor) || "unknown vendor",
      renderer: (null === fs || void 0 === fs ? void 0 : fs.architecture) || "unknown renderer",
      version: (null === fs || void 0 === fs ? void 0 : fs.description) || "unknown version"
    };
  ss.style.background = "black";
  const Gs = await Dr(ss, ds, ds.bufferSize, xs),
    Ys = uj(Gs),
    Xs = sE(Ys);
  try {
    const xs = new Pr(await jE(Gs, Ys, ds, null), ss, ds, Bs),
      fs = Xs();
    if (null !== fs) {
      const {
        reason: ss,
        message: ds
      } = fs;
      throw Object.assign(new Error(`${Mr} (${ss}): ${ds}`), {
        fallbackReason: Mr
      })
    }
    return xs
  } catch (rs) {
    throw Ys.destroy(), null === Xs() ? rs : (0, wX.c)(rs, "device")
  }
}
async function hr() {
  const ss = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!ss) throw (0, wX.c)(new Error("No WebGPU adapter"), "no_adapter");
  return ss
}
async function Dr(ss, ds, xs, fs) {
  let Bs;
  try {
    Bs = await (0, os.f)(ss, {
      msaaSamples: ds.i4 ? 4 : 1,
      requiredLimits: nr(fs),
      alphaMode: "premultiplied"
    })
  } catch (Ys) {
    throw (0, wX.c)(Ys, "#47" === (null === (Gs = Ys) || void 0 === Gs ? void 0 : Gs.message) ? "no_adapter" : "device")
  }
  var Gs;
  return null !== xs && (0, os.p)(Bs, xs.width, xs.height), Bs
}

function sE(ss) {
  let ds = null;
  return ss.lost.then((ss => {
    ds = ss, console.error(`WebGPU device lost (${ss.reason}): ${ss.message}`)
  })), () => ds
}
async function jE(ss, ds, xs, fs) {
  var Bs, Gs;
  let {
    sceneDepth: Ys,
    sunShadow: Xs
  } = xs;
  const rs = (0, Is.b)(ss),
    Es = null !== (Bs = null === fs || void 0 === fs ? void 0 : fs.resources) && void 0 !== Bs ? Bs : new qX(ss, ds),
    qs = new wr(ds),
    Ns = new nY(ds, Es, (ss => function(ss, ds) {
      for (const fs of gj(ss)) {
        var xs;
        if (fs._targetSignature === ds) return null !== (xs = fs._sceneBG) && void 0 !== xs ? xs : null
      }
      return null
    }(rs, ss)), null === fs || void 0 === fs ? void 0 : fs.Uxs, null === fs || void 0 === fs ? void 0 : fs.modelMeshes),
    Ks = null !== (Gs = null === fs || void 0 === fs ? void 0 : fs.particles) && void 0 !== Gs ? Gs : new Ir(ds, Es);
  for (const Fs of function(ss, ds, xs) {
      return [ds.opaqueRenderable, ss.opaqueRenderable, ss.skyLastRenderable, xs.renderable, ds.transparentRenderable, ss.transparentRenderable, ss.frontRenderable]
    }(Ns, qs, Ks)) pj(rs, Fs);
  ! function(ss, ds) {
    ss._prePasses.push({
      execute: ss => (ds(ss), 0)
    })
  }(rs, (ss => {
    Ns.encodeEarthSkyLut(ss)
  }));
  const ws = function(ss) {
    for (const ds of gj(ss))
      if ("Dw" === ds.name) return ds;
    throw new Error("Lite: the scene has no render task named scene")
  }(rs);
  Ys && qs.installSceneDepth(ws, ss);
  const Ls = Xs ? new Ur(ds, Xs.entities) : null;
  qs.sunShadow = Ls, Ls && null !== Xs && void 0 !== Xs && Xs.entities && (qs.shadowMask = new nX(ds, ws, ss, qs)), Ns.sunShadow = Ls;
  const Vs = new OG(ds, Es);
  return qs.shaderPackSky = Vs, Ns.shaderPackSky = Vs, await (0, Is.e)(rs), {
    engine: ss,
    Dw: rs,
    sceneTask: ws,
    device: ds,
    terrain: qs,
    meshes: Ns,
    sunShadow: Ls,
    shaderPackSky: Vs,
    resources: Es,
    particles: Ks
  }
}
}, 39265: (ss, ds, xs) => {
  xs.d(ds, {
    D: () => rs,
    G: () => Ys,
    H: () => ps,
    L: () => Fs,
    N: () => is,
    R: () => Os,
    b: () => Bs,
    d: () => fs,
    e: () => Vs,
    i: () => ws,
    m: () => us,
    o: () => qs,
    r: () => Ns,
    s: () => Gs,
    w: () => Es,
    z: () => Xs
  });
  const fs = 3,
    Bs = 0,
    Gs = 1,
    Ys = 2,
    Xs = {
      uniform: 3,
      YN: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    rs = 10,
    Es = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    qs = {
      texture: 14,
      sampler: 15
    },
    Ns = 256,
    Ks = "BloxdPackInputs",
    ws = "bloxdPackInputs",
    Ls = [{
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
    Vs = 80;

  function Fs() {
    const ss = Ls.map((ss => {
        let {
          name: ds,
          type: xs
        } = ss;
        return `    ${ds}: ${xs},\n`
      })).join(""),
      ds = `@group(${fs})`,
      xs = qs;
    return `struct ${Ks} {\n${ss}}\n${ds} @binding(${Bs}) var<uniform> ${ws}: ${Ks};\n${ds} @binding(${xs.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${ds} @binding(${xs.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function is() {
    const ss = new Uint8Array(Ns * Ns * 4);
    for (let ds = 0; ds < ss.length; ds++) {
      let xs = ds ^ ds >>> 16;
      xs = Math.imul(xs, 2146121005), xs ^= xs >>> 15, xs = Math.imul(xs, 2221713035), ss[ds] = (xs ^ xs >>> 16) >>> 24
    }
    return ss
  }

  function Os(ss, ds) {
    const xs = new DataView(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Vs),
      [fs, Bs, Gs, Ys, Xs, rs] = Ls;
    xs.setFloat32(fs.offset, ds.seconds, !0), xs.setUint32(Bs.offset, ds.lit ? 1 : 0, !0);
    for (let Es = 0; Es < 3; Es++) xs.setInt32(Gs.offset + 4 * Es, ds.renderOffset[Es], !0), xs.setFloat32(Ys.offset + 4 * Es, ds.sunDirection[Es], !0), xs.setFloat32(Xs.offset + 4 * Es, ds.eyePosition[Es], !0), xs.setFloat32(rs.offset + 4 * Es, ds.shadowDirection[Es], !0)
  }

  function ps(ss) {
    const ds = new Uint32Array(Math.max(1, ss.length));
    return ss.forEach(((ss, xs) => {
      let {
        id: fs,
        rotation: Bs
      } = ss;
      ds[xs] = 65535 & fs | (3 & Bs) << 16
    })), ds
  }
  const us = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);