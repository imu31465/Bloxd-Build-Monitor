export const id = 270;
export const ids = [270];
export const modules = {
  56502: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ts,
      f: () => Os,
      g: () => Ps,
      k: () => hs
    });
    var ks = ts(40275),
      os = ts(41907),
      Es = ts(41899);

    function Ps(ss, Cs, ts, ks) {
      const os = Es.x;
      Cs.fill(0), ss.gravity.toArray(Cs, os.gravity), ss.colorDead.toArray(Cs, os.colorDead), ts[os.ramp] = ss.useRampGradients ? 1 : 0;
      const Ps = ss.getColorGradients(),
        Os = Ds(ss, Ps, "colour", ks);
      ts[os.colorCount] = Os;
      for (let Es = 0; Es < Os; Es++) {
        var zs;
        const ss = Ps[qs(Ps, Es)];
        Cs[os.colorPositions + Es] = ss.gradient, ss.color1.toArray(Cs, os.color1 + 4 * Es), (null !== (zs = ss.color2) && void 0 !== zs ? zs : ss.color1).toArray(Cs, os.color2 + 4 * Es)
      }
      const hs = ss.getVelocityGradients(),
        ps = Ds(ss, hs, "WT", ks);
      ts[os.velocityCount] = ps;
      for (let Es = 0; Es < ps; Es++) ws(Cs, os.WT + 4 * Es, hs[qs(hs, Es)]);
      const xs = ss.useRampGradients ? ss.getColorRemapGradients() : null,
        fs = Ds(ss, xs, "colour remap", ks);
      ts[os.remapCount] = fs;
      for (let Es = 0; Es < fs; Es++) ws(Cs, os.remap + 4 * Es, xs[qs(xs, Es)])
    }

    function Os() {
      return {
        key: [],
        texels: new Uint8Array(4 * Es.k)
      }
    }
    const zs = [];

    function hs(ss, Cs) {
      return ps(ss, zs), !Ms(zs, Cs.key) && (Cs.key.length = 0, Cs.key.push(...zs), Cs.key.length > 0 && function(ss, Cs) {
        for (let ts = 0; ts < Es.k; ts++) os.m.GetCurrentGradient(ts / Es.k, ss, ((ss, Cs, ts) => {
          ks.Color3.LerpToRef(ss.color, Cs.color, ts, xs)
        })), Cs[4 * ts] = 255 * xs.r, Cs[4 * ts + 1] = 255 * xs.g, Cs[4 * ts + 2] = 255 * xs.b, Cs[4 * ts + 3] = 255
      }(ss.getRampGradients(), Cs.texels), !0)
    }

    function ps(ss, Cs) {
      Cs.length = 0;
      const ts = ss.useRampGradients ? ss.getRampGradients() : null;
      if (null !== ts && void 0 !== ts && ts.length) {
        Cs.push(ts.length);
        for (const ss of ts) Cs.push(ss.gradient, ss.color.r, ss.color.g, ss.color.b)
      }
    }
    const xs = new ks.Color3;

    function Ds(ss, Cs, ts, ks) {
      return Cs ? Cs.length > Es.c ? (ks(`particleStops:${ts}`, `GPU particles use the first 2 and last ${Es.c-2} of more than ${Es.c} ${ts} gradient stops (${ss.name})`), Es.c) : Cs.length : 0
    }

    function qs(ss, Cs) {
      return Cs < 2 || ss.length <= Es.c ? Cs : ss.length - Es.c + Cs
    }
    const fs = new Float32Array(Es.q),
      Hs = new Uint32Array(fs.buffer);

    function Ts(ss, Cs, ts) {
      return Ps(ss, fs, Hs, ts), Cs && Ms(Hs, Cs) ? null : Hs.slice()
    }

    function Ms(ss, Cs) {
      if (ss.length !== Cs.length) return !1;
      for (let ts = 0; ts < ss.length; ts++)
        if (ss[ts] !== Cs[ts]) return !1;
      return !0
    }

    function ws(ss, Cs, ts) {
      var ks;
      ss[Cs] = ts.gradient, ss[Cs + 1] = ts.factor1, ss[Cs + 2] = null !== (ks = ts.factor2) && void 0 !== ks ? ks : ts.factor1
    }
  },
  44683: (ss, Cs, ts) => {
    function ks(ss, Cs, ts) {
      const ks = Cs * Cs * 4,
        os = ss[0].layers,
        Es = os * (ss.length - 1) + ss[ss.length - 1].layers,
        Ps = new Uint8Array(Es * ks);
      ss.forEach(((Cs, ts) => {
        const Es = ts + 1 < ss.length ? Math.min(Cs.layers, os) : Cs.layers;
        Ps.set(new Uint8Array(Cs.pixels.buffer, Cs.pixels.byteOffset, Es * ks), ts * os * ks)
      }));
      const Os = Math.max(1, Math.min(Es, ts || Es));
      if (Os === Es) return [{
        pixels: Ps,
        layers: Es
      }];
      const zs = [];
      for (let hs = 0; hs < Es; hs += Os) {
        const ss = Math.min(Es, hs + Os);
        zs.push({
          pixels: Ps.slice(hs * ks, ss * ks),
          layers: ss - hs
        })
      }
      return zs
    }
    ts.d(Cs, {
      e: () => ks,
      h: () => Es
    });
    const os = new WeakMap;

    function Es(ss, Cs, ts) {
      var ks, Es;
      const Ps = null !== (ks = os.get(ss)) && void 0 !== ks ? ks : new Map;
      os.set(ss, Ps);
      const Os = null !== (Es = Ps.get(Cs[0])) && void 0 !== Es ? Es : [];
      Ps.set(Cs[0], Os);
      const zs = Os.find((ss => ss.urls.length === Cs.length && ss.urls.every(((ss, ts) => ss === Cs[ts]))));
      if (zs) return zs.built;
      const hs = {
        urls: [...Cs],
        built: ts()
      };
      return Os.push(hs), hs.built.catch((() => {
        Os.splice(Os.indexOf(hs), 1)
      })), hs.built
    }
  },
  56500: (ss, Cs, ts) => {
    function ks() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Cs = new Set;
      return (ts, ks) => {
        Cs.has(ts) || (Cs.add(ts), console.warn(ss + ks))
      }
    }
    ts.d(Cs, {
      e: () => ks
    })
  },
  56549: (ss, Cs, ts) => {
    ts.d(Cs, {
      createLiteRendererAsync: () => mp,
      liteBabylonBackend: () => ys,
      setPipelineFailureHook: () => hC
    });
    var ks = ts(40275),
      os = ts(40574),
      Es = ts(40977),
      Ps = ts(40323),
      Os = ts(40986);
    class zs extends Os.b {
      constructor() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        super(...Cs), this.color = new ks.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: Cs[0].JY().getUniqueId(),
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
    const hs = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      ps = ss => 1 << hs.indexOf(ss),
      xs = ps("VERTEXCOLOR"),
      Ds = ps("INSTANCES"),
      qs = ps("THIN_INSTANCES"),
      fs = ps("INSTANCESCOLOR"),
      Hs = ps("FOG"),
      Ts = ps("LITE_FRONT_LAYER");

    function Ms(ss, Cs, ts, ks) {
      let os = 0;
      return ss.isVerticesDataPresent("color") && (os |= xs), "none" !== Cs && (os |= Ds), "thin" === Cs && (os |= qs, ss.isVerticesDataPresent("instanceColor") && (os |= fs)), ks.fogEnabled && ss.applyFog && 0 !== ks.fogMode && (os |= Hs), ts >= 1 && (os |= Ts), os
    }

    function ws(ss, Cs) {
      ss.updateColor4("color", Cs.color, Cs.alpha)
    }
    var Xs = ts(40909),
      As = ts(40400);
    var Ss = ts(40335),
      us = ts(40294),
      ns = ts(40896),
      vs = ts(40902),
      ls = ts(40317),
      Vs = ts(40320),
      Gs = ts(40328);
    const as = us.d.GLSL;
    class Fs {
      constructor(ss, Cs) {
        this.name = ss, this.fT = Cs, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.mY = {
          addOnce: ss => {
            this.disposers.push(ss)
          }
        }, this.uniqueId = Cs.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      JY() {
        return this.fT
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
        return (0, ls.$)(this.model, ss.visibility, ss.hasVertexAlpha)
      }
      needAlphaTestingForMesh(ss) {
        return (0, ls.db)(this.model, ss.visibility, ss.hasVertexAlpha)
      }
      dispose() {
        (0, As.k)(this);
        for (const ss of this.disposers.splice(0)) ss()
      }
      get model() {
        return (0, ls.kb)(this)
      }
    }
    const Bs = new WeakSet;

    function bs(ss) {
      return Bs.has(ss)
    }

    function cs(ss) {
      Bs.add(ss)
    }
    const Ks = {
      create: (ss, Cs) => ((0, Ss.o)(ss, new Fs(ss.name, Cs)), Vs.d.defines()),
      write: () => {},
      addFeature: (ss, Cs) => {
        const ts = ss.mirror;
        Cs.feature === vs.g && Cs.state.dirLightCount > 0 && (ss.disableLighting = !0, (0, ls.ib)(ss)), "BLOXD_LIGHTING" in Cs.defines && (0, As.g)(ts), Cs.feature === ns.g && ((0, Xs.n)(Cs.state, as), function(ss, Cs) {
          const ts = ss.JY().zH();
          setTimeout((() => {
            ts.atlasArrays(Cs.sources).then((ts => {
              (0, Xs.e)(ss, Cs, ts.map((ss => ({
                atlas: ss,
                layers: ss.layers
              }))), ts[0].layerWidth, as)
            })).catch((ss => {
              console.error("Failed to build the atlas's texture arrays", ss)
            }))
          }))
        }(ts, Cs.state))
      },
      texture: (ss, Cs, ts) => {
        let {
          data: ks,
          sets: os
        } = ts;
        var Es;
        (cs(ss), ks) && (ss.uvSet = null !== (Es = null === os || void 0 === os ? void 0 : os.coordinatesIndex) && void 0 !== Es ? Es : 0, (0, Ss.bb)(ss.matrix, null !== os && void 0 !== os ? os : {}))
      },
      cube: cs,
      canvas: (ss, Cs, ts) => {
        let {
          width: ks,
          height: os,
          mipmaps: Es,
          samplingMode: Ps = Gs.h.trilinear,
          hasAlpha: Os = !1,
          wrap: zs = Gs.c.clamp
        } = ts;
        const hs = function(ss) {
            return ss.getContext("2d", {
              willReadFrequently: !0
            }), ss
          }(ss.zH().createCanvas(ks, os)),
          ps = new Gs.k("2d", {
            kind: "canvas",
            width: ks,
            height: os,
            canvas: hs
          }, {
            samplingMode: Ps,
            wrapU: zs,
            wrapV: zs,
            noMipmap: !Es,
            invertY: !0
          });
        return ps.hasAlpha = Os, cs(ps), ps
      }
    };
    var Rs = ts(40413),
      Ls = ts(40199);
    class gs {
      constructor(ss, Cs, ts) {
        this.engine = ss, this.clearColor = Cs, this.ambientColor = ts, this.onBeforeRenderObservable = new Ls.e, this.onBeforeCameraRenderObservable = new Ls.e, this.onAfterRenderObservable = new Ls.e, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.zK = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      zH() {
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
        const Cs = this.pending.indexOf(ss); - 1 !== Cs && this.pending.splice(Cs, 1)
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

    function Us() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const ys = {
      qPs: Us,
      Wps: (ss, Cs) => {
        const ts = new gs(ss.engine, ks.d.FromArray(Cs.clearColor), ks.Color3.FromArray(Cs.ambientColor));
        (0, Ps.c)(Ks, ts), ss.fT = ts,
          function(ss, Cs) {
            const ts = Object.assign((0, Rs.g)(ss, "camera"), {
              layerMask: 268435455
            });
            ss.model.nodes.setWorldSource(ts.row, ss.model.view.worldMatrix), ss.camera = Cs.activeCamera = ts
          }(ss, ts), (0, os.l)(ss, ((ss, Cs, ts) => (0, Es.j)(ss, Cs, ts, Os.b)))
      },
      Lps: () => {},
      setBabylonFog: () => {},
      rps: Us,
      Ips: () => {},
      linesFromArrays: (ss, Cs, ts) => (0, Es.j)(ss, Cs, ts, zs),
      HT: () => {},
      Jps: Us
    };
    var Ws = ts(56612),
      is = ts(56624),
      rs = ts(56632);
    class Zs {
      constructor(ss) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const Cs = new Promise((ss => {
          this.refused = ss
        }));
        this.deviceLost = Promise.race([ss, Cs]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(ss) {
        (function(ss) {
          const {
            name: Cs,
            message: ts
          } = null !== ss && void 0 !== ss ? ss : {};
          return "InvalidStateError" === Cs && "string" === typeof ts && ts.startsWith("GPUDevice.")
        })(ss) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: ss.message,
          framesRefused: !0
        }))
      }
    }
    var Qs = ts(44683),
      Is = ts(41915);

    function Ys(ss) {
      return Math.max(4, 4 * Math.ceil(ss / 4))
    }

    function ds(ss, Cs, ts, ks) {
      const os = ss.createBuffer({
        label: ks,
        size: Ys(Cs.byteLength),
        usage: ts,
        mappedAtCreation: !0
      });
      return new Uint8Array(os.getMappedRange(), 0, Cs.byteLength).set(new Uint8Array(Cs.buffer, Cs.byteOffset, Cs.byteLength)), os.unmap(), os
    }

    function es(ss, Cs) {
      return Math.floor(Math.log2(Math.max(ss, Cs))) + 1
    }

    function Ns(ss, Cs, ts, ks, os, Es) {
      const Ps = ss.createTexture({
          label: Es,
          size: {
            width: ts,
            height: ks,
            depthOrArrayLayers: os
          },
          format: "rgba8unorm",
          mipLevelCount: es(ts, ks),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        Os = (Cs, ts, ks, Es) => {
          ss.queue.writeTexture({
            texture: Ps,
            mipLevel: ts
          }, Cs, {
            bytesPerRow: 4 * ks,
            rowsPerImage: Es
          }, {
            width: ks,
            height: Es,
            depthOrArrayLayers: os
          })
        };
      Os(Cs, 0, ts, ks);
      let zs = 1;
      for (const hs of function*(ss, Cs, ts, ks) {
          let os = ss,
            Es = Cs,
            Ps = ts;
          for (; Es > 1 || Ps > 1;) {
            const ss = Math.max(1, Es >> 1),
              Cs = Math.max(1, Ps >> 1),
              ts = new Uint8Array(ss * Cs * ks * 4),
              Os = 4 * Es;
            let zs = 0;
            for (let hs = 0; hs < ks; hs++) {
              const ks = hs * Os * Ps;
              for (let hs = 0; hs < Cs; hs++) {
                const Cs = ks + Math.min(2 * hs, Ps - 1) * Os,
                  ps = ks + Math.min(2 * hs + 1, Ps - 1) * Os;
                for (let ks = 0; ks < ss; ks++) {
                  const ss = 4 * Math.min(2 * ks, Es - 1),
                    Ps = 4 * Math.min(2 * ks + 1, Es - 1);
                  for (let ks = 0; ks < 4; ks++) ts[zs++] = os[Cs + ss + ks] + os[Cs + Ps + ks] + os[ps + ss + ks] + os[ps + Ps + ks] + 2 >> 2
                }
              }
            }
            yield {
              data: ts,
              width: ss,
              height: Cs
            }, os = ts, Es = ss, Ps = Cs
          }
        }(Cs, ts, ks, os)) Os(hs.data, zs++, hs.width, hs.height);
      return Ps
    }
    const ms = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function sC(ss) {
      if (ss.startsWith("data:")) {
        const Cs = ss.search(/[;,]/);
        return `data:${Cs>5?ss.slice(5,Cs):""} URL of ${ss.length} characters`
      }
      return ss.length > 80 ? `${ss.slice(0,80)}...` : ss
    }
    async function CC(ss) {
      const Cs = await fetch(ss);
      if (!Cs.ok) throw new Error(`${sC(ss)}: ${Cs.status} ${Cs.statusText}`);
      return createImageBitmap(await Cs.blob(), ms)
    }
    async function tC(ss) {
      const Cs = await CC(ss),
        ts = new OffscreenCanvas(Cs.width, Cs.height),
        ks = ts.getContext("2d", {
          willReadFrequently: !0
        });
      if (!ks) throw new Error("No 2D context to decode an image");
      ks.drawImage(Cs, 0, 0);
      const {
        data: os
      } = ks.getImageData(0, 0, Cs.width, Cs.height);
      return Cs.close(), {
        pixels: new Uint8Array(os.buffer, os.byteOffset, os.byteLength),
        width: ts.width,
        height: ts.height
      }
    }

    function kC(ss, Cs) {
      return (0, Qs.h)(ss, Cs.urls, (async () => {
        const ts = await Promise.all(Cs.urls.map((async (ss, ts) => {
            var ks, os, Es, Ps, Os;
            return null !== (Ps = null !== (os = null === (Es = Cs.pixels) || void 0 === Es ? void 0 : Es[ts]) && void 0 !== os ? os : null, Os = Cs.layerWidth, ks = null !== Ps && void 0 !== Ps && Ps.byteLength && Os && Ps.byteLength % (Os * Os * 4) === 0 ? {
              pixels: Ps,
              layerWidth: Os,
              layers: Ps.byteLength / (Os * Os * 4)
            } : null) && void 0 !== ks ? ks : await async function(ss) {
              const {
                pixels: Cs,
                width: ts
              } = await tC(ss);
              return {
                pixels: Cs,
                layerWidth: ts,
                layers: Cs.byteLength / (ts * ts * 4)
              }
            }(ss)
          }))),
          ks = ts[0].layerWidth;
        return (0, Qs.e)(ts, ks, ss.limits.maxTextureArrayLayers).map(((ts, os) => {
          let {
            pixels: Es,
            layers: Ps
          } = ts;
          return {
            texture: Ns(ss, Es, ks, ks, Ps, `atlas-${os}-${sC(Cs.urls[0])}`),
            layerWidth: ks,
            layers: Ps
          }
        }))
      }))
    }
    const oC = new Map([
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
      EC = new Map([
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

    function PC(ss) {
      for (const Cs of (0, Is.l)(ss))
        if (!EC.has((0, Is.j)(Cs))) return !1;
      return !0
    }

    function OC(ss) {
      const Cs = EC.get(ss);
      if (!Cs) return null;
      const [ts, ks, os] = Cs;
      return {
        srcFactor: oC.get(ts),
        dstFactor: oC.get(ks),
        operation: os
      }
    }
    let zC = null;

    function hC(ss) {
      zC = ss
    }
    const pC = new WeakSet;

    function xC(ss) {
      return pC.has(ss)
    }

    function DC(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var Es;
      xC(ss) || (null === (Es = zC) || void 0 === Es || Es(Cs, ts, ks, os))
    }
    class qC {
      constructor(ss) {
        this.resources = ss, this.matrixKey = {
          capacity: 0
        }, this.attributesKey = {
          capacity: 0
        }, this.inputs = Object.create(null);
        for (let Cs = 0; Cs < 4; Cs++) this.inputs[`world${Cs}`] = new TC(this.matrixKey, 16 * Cs, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(ss, Cs) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, ss, !0), Cs && this.resources.vertexBufferCreated(this.attributesKey, Cs, !0)
      }
    }
    class fC extends qC {
      constructor(ss, Cs, ts) {
        super(ss), this.mesh = Cs, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const ks = this.inputs;
        let os = 0;
        for (const {
            size: Ps
          }
          of ts) os += Ps;
        for (const {
            name: Ps,
            offset: Os,
            size: zs,
            type: hs
          }
          of ts) ks[Ps] = new TC(this.attributesKey, 4 * Os, 4 * os, zs, !0, hs);
        this.rowStride = os, ss.Rts.set(Cs, this);
        const Es = Cs.isVerticesDataPresent;
        Cs.isVerticesDataPresent = (ss, ts) => ss in ks || Es.call(Cs, ss, ts)
      }
      attach(ss, Cs) {
        this.matrices = ss, this.attributes = Cs, this.bind(ss, Cs), this.mirror(ss, ss.length, ss.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      Tks(ss) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, ss ? 64 * ss : void 0)
      }
      Mks() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(ss, Cs) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * ss, 16 * Cs)
      }
      attributeRows(ss, Cs) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, ss * this.rowStride, Cs * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(ss, Cs, ts) {
        const ks = this.mesh._thinInstanceDataStorage;
        ks.matrixData = ss, ks.matrixBufferSize = Cs, ks.worldMatrices = null, ks.instancesCount = ts
      }
    }
    class HC extends qC {
      constructor(ss, Cs, ts) {
        var ks, os, Es, Ps;
        super(ss), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (ks = null === ts || void 0 === ts ? void 0 : ts.interleavedKinds) && void 0 !== ks ? ks : null, this.offsets = null !== (os = null === ts || void 0 === ts ? void 0 : ts.interleavedOffsets) && void 0 !== os ? os : [], this.rowStride = null !== (Es = null === ts || void 0 === ts ? void 0 : ts.interleavedRowStride) && void 0 !== Es ? Es : 0, null === (Ps = this.layout) || void 0 === Ps || Ps.forEach(((ss, Cs) => {
          this.inputs[ss] = new TC(this.attributesKey, 4 * this.offsets[Cs], 4 * this.rowStride, ts.strides[ss])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), ss.batchUploads.set(Cs, this), Cs.mY.addOnce((() => {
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
        const Cs = this.packedBatch;
        return Cs.renderSelf ? 0 === ss ? this.packedSource : Cs.instances[ss - 1] : Cs.instances[ss]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(ss, Cs, ts, ks) {
        const os = (Cs.renderSelf ? 1 : 0) + Cs.rows.length;
        if (this.frame = ks, this.count = os, this.packedSource = ss, this.packedBatch = Cs, 0 === os) return;
        if (ss.getWorldMatrix(), 16 * os > this.matrices.length) {
          let ss = this.matrices.length / 16;
          for (; ss < os;) ss *= 2;
          this.matrices = new Float32Array(16 * ss), this.attributes &&= new Float32Array(ss * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let Es = 0;
        Cs.renderSelf && this.packRow(Es++, ss, Cs.row, ts);
        for (let Ps = 0; Ps < Cs.rows.length; Ps++) this.packRow(Es++, Cs.instances[Ps], Cs.rows[Ps], ts);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * os), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, os * this.rowStride)
      }
      packRow(ss, Cs, ts, ks) {
        const os = this.matrices;
        if (ts < 0) os.set(Cs.getWorldMatrix().m, 16 * ss);
        else
          for (let hs = 0; hs < 16; hs++) os[16 * ss + hs] = ks[16 * ts + hs];
        const Es = this.attributes;
        if (!Es) return;
        const Ps = Cs.E_,
          Os = this.layout;
        for (let hs = 0; hs < Os.length; hs++) {
          var zs;
          const Cs = null !== (zs = Ps[Os[hs]]) && void 0 !== zs ? zs : 0,
            ts = ss * this.rowStride + this.offsets[hs];
          Cs.toArray ? Cs.toArray(Es, ts) : Cs.copyToArray ? Cs.copyToArray(Es, ts) : Es[ts] = Cs
        }
      }
    }
    class TC {
      constructor(ss, Cs, ts, ks) {
        let os = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = ss, this.byteOffset = Cs, this.byteStride = ts, this.size = ks, this.instanced = os, this.type = Es, this.normalized = Ps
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
    const MC = "CANVAS_ALPHA_ONE",
      wC = `override ${MC}: bool = false;`,
      XC = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function AC(ss, Cs, ts) {
      var ks;
      let os = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : XC;
      const Ps = null !== (ks = Cs._colorFormat) && void 0 !== ks ? ks : "bgra8unorm",
        Os = os ? 15 : 0;
      return ts ? {
        ...ss,
        targets: [{
          format: Ps,
          blend: {
            color: ts,
            alpha: Es
          },
          writeMask: Os
        }]
      } : {
        ...ss,
        constants: {
          ...ss.constants,
          [MC]: 1
        },
        targets: [{
          format: Ps,
          writeMask: Os
        }]
      }
    }

    function SC(ss, Cs) {
      ss._renderables.push(Cs)
    }

    function uC(ss) {
      return ss._device
    }

    function nC(ss) {
      var Cs, ts;
      return null !== (Cs = null === (ts = ss._frameGraph) || void 0 === ts ? void 0 : ts._tasks) && void 0 !== Cs ? Cs : []
    }

    function vC(ss) {
      return ss._currentEncoder
    }

    function lC(ss) {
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
    const VC = "greater-equal",
      GC = 2e5,
      aC = 1e5,
      FC = new WeakMap;

    function BC(ss, Cs) {
      let ts = FC.get(ss);
      if (!ts) {
        ts = {
          module: ss.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, FC.set(ss, ts)
      }
      const ks = `${Cs._colorFormat}|${Cs._depthStencilFormat}|${Cs._sampleCount}`;
      let os = ts.pipelines.get(ks);
      if (!os) {
        var Es;
        const {
          module: Ps
        } = ts;
        os = ss.createRenderPipeline({
          label: `placeholder ${ks}`,
          layout: ss.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: Ps,
            entryPoint: "v"
          },
          fragment: {
            module: Ps,
            entryPoint: "f",
            targets: [{
              format: null !== (Es = Cs._colorFormat) && void 0 !== Es ? Es : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: Cs._depthStencilFormat ? {
            format: Cs._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: Cs._sampleCount
          }
        }), ts.pipelines.set(ks, os)
      }
      return os
    }

    function bC(ss, Cs, ts) {
      const ks = Cs.eye,
        os = Cs.viewMatrix;
      ss[0] = ks[0] + os[2] * ts, ss[1] = ks[1] + os[6] * ts, ss[2] = ks[2] + os[10] * ts
    }
    var cC = ts(41037),
      KC = ts(56500),
      RC = ts(40304),
      LC = ts(39193),
      gC = ts(41951);
    const UC = Math.PI,
      yC = UC / 1.95,
      WC = [5e-4 / 94, 125e-7, 5e-4 / 18],
      iC = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((ss => {
        let [Cs, ts] = ss;
        return .434 * UC * Math.pow(2 * UC / Cs, 2) * ts
      }));

    function rC(ss, Cs, ts) {
      const {
        up: ks,
        mieDirectionalG: os
      } = ss, Es = 1 - JC(1 - Math.exp(Cs[1] / 45e4), 0, 1), Ps = ss.rayleigh - (1 - Es), Os = Math.hypot(Cs[0], Cs[1], Cs[2]), zs = Os > 0 ? 1 / Os : 0, hs = ts.sunDir;
      for (let qs = 0; qs < 3; qs++) hs[qs] = Cs[qs] * zs;
      const ps = hs[0] * ks[0] + hs[1] * ks[1] + hs[2] * ks[2],
        xs = 1e3 * Math.max(0, 1 - Math.exp(-(yC - Math.acos(JC(ps, -1, 1))) / 1.5));
      ts.sunE = xs;
      const Ds = .2 * ss.turbidity * 1e-17 * ss.mieCoefficient;
      for (let qs = 0; qs < 3; qs++) {
        const ss = WC[qs] * Ps,
          Cs = iC[qs] * Ds,
          ks = xs / (ss + Cs);
        ts.inScatterR[qs] = ss * ks, ts.inScatterM[qs] = Cs * ks, ts.extinctionBeta[qs] = 8400 * ss + 1250 * Cs
      }
      return ts.sunsetMix = JC(Math.pow(1 - ps, 5), 0, 1), ts.sunDiscE = 19e3 * xs, ts.mieScale = (1 - os * os) / (4 * UC), ts.mieBase = 1 + os * os, ts.mieSlope = 2 * os, ts
    }
    const ZC = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const QC = 1 / function(ss) {
      const {
        A: Cs,
        B: ts,
        C: ks,
        D: os,
        E: Es,
        F: Ps
      } = ZC;
      return (ss * (Cs * ss + ks * ts) + os * Es) / (ss * (Cs * ss + ts) + os * Ps) - Es / Ps
    }(1e3);

    function JC(ss, Cs, ts) {
      return Math.min(Math.max(ss, Cs), ts)
    }
    const IC = "1.0 / (cosZenith + 0.0274017 / (1.0 + cosZenith * (18.6951 + 24.2985 * cosZenith)))",
      YC = `\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_A: f32 = 0.15; const TONE_B: f32 = 0.50; const TONE_C: f32 = 0.10; const TONE_D: f32 = 0.20; const TONE_E: f32 = 0.02;\nconst TONE_F: f32 = 0.30; const TONE_WHITE: f32 = 1000.0;\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tvar sunFade: f32 = 1.0 - clamp(1.0 - exp((input.sun.y / 450000.0)), 0.0, 1.0);\n\tvar rayleigh: f32 = input.rayleigh - (1.0 * (1.0 - sunFade));\n\tvar sunDirection: vec3f = normalize(input.sun);\n\tvar sunE: f32 = sunIntensity(dot(sunDirection, input.up));\n\tvar betaR: vec3f = rayleighBeta() * rayleigh;\n\tvar betaM: vec3f = mieBeta(WAVELENGTHS, MIE_K, input.turbidity) * input.mieStrength;\n\tvar cosZenith: f32 = max(0.0, dot(input.up, input.zenithView));\n\t// Preetham's optical length as a rational fit, within 0.05%\n\tvar opticalLength: f32 = ${IC};\n\tvar sR: f32 = RAYLEIGH_ZENITH_LENGTH * opticalLength;\n\tvar sM: f32 = MIE_ZENITH_LENGTH * opticalLength;\n\tvar extinction: vec3f = exp(-(betaR * sR + betaM * sM));\n\tvar cosTheta: f32 = dot(input.view, sunDirection);\n\tvar rPhase: f32 = rayleighPhase(cosTheta * 0.5 + 0.5);\n\tvar betaRTheta: vec3f = betaR * rPhase;\n\tvar mPhase: f32 = henyeyGreenstein(cosTheta, input.mieFocus);\n\tvar betaMTheta: vec3f = betaM * mPhase;\n\tvar inScattered: vec3f = pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * (1.0 - extinction), vec3f(1.5));\n\tinScattered = inScattered * mix(vec3f(1.0), pow(sunE * ((betaRTheta + betaMTheta) / (betaR + betaM)) * extinction, vec3f(1.0 / 2.0)), vec3f(clamp(pow(1.0 - dot(input.up, sunDirection), 5.0), 0.0, 1.0)));\n\tvar night: vec3f = vec3f(0.1) * extinction;\n\tvar sunDisc: f32 = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tnight = night + (sunE * 19000.0 * extinction) * sunDisc;\n\tvar radiance: vec3f = (inScattered + night);\n\tradiance = radiance * 0.04;\n\treturn radiance + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\tvar whiteScale: vec3f = 1.0 / filmic(vec3f(TONE_WHITE));\n\tvar curr: vec3f = filmic((log2(2.0 / pow(exposure, 4.0))) * radiance);\n\treturn curr * whiteScale;\n}\n`,
      dC = YC.match(/(?<=^(?:const|fn|struct)\s+|;\s*const\s+)\w+/gm);

    function eC(ss, Cs) {
      return Cs ? `${Cs}${ss[0].toUpperCase()}${ss.slice(1)}` : ss
    }

    function NC(ss) {
      return YC.replace(new RegExp(`\\b(${dC.join("|")})\\b`, "g"), (Cs => eC(Cs, ss)))
    }

    function mC(ss, Cs, ts) {
      return {
        position: Cs,
        exposure: `${ss}.exposure`,
        turbidity: `${ss}.turbidity`,
        rayleigh: `${ss}.rayleigh`,
        zenithOffset: `${ss}.zenithOffset`,
        tint: ts
      }
    }
    const jC = [128, 64],
      st = {
        texture: "earthSkyLut",
        sampler: "earthSkyLutSampler"
      };

    function Ct(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : !ks;
      const Es = ss => eC(ss, ks),
        {
          position: Ps,
          exposure: Os,
          turbidity: zs,
          rayleigh: hs,
          zenithOffset: ps,
          tint: xs
        } = Cs,
        Ds = `let radiance = ${Es("earthSkyRadiance")}(${Es("EarthSkyInput")}(normalize(toSky), normalize(toSky + ${ps}), ${ss}.sun, ${ss}.up, ${zs}, ${hs}, ${ss}.mieStrength, ${ss}.mieFocus));`;
      if (!os) return `\tlet toSky = ${Ps} - ${ss}.viewFrom;\n\t${Ds}\n\t${ts} = ${Es("earthSkyColour")}(radiance, ${Os}) * ${xs};\n`;
      const [qs, fs] = jC, {
        texture: Hs,
        sampler: Ts
      } = !0 === os ? st : os;
      return `\tlet toSky = ${Ps} - ${ss}.viewFrom;\n\tlet cosTheta = dot(toSky, ${ss}.sunDir) * inverseSqrt(dot(toSky, toSky));\n\tlet toSkyZenith = toSky + ${ps};\n\tlet uv = vec2f(sqrt(0.5 - 0.5 * cosTheta), sqrt(max(0.0, dot(${ss}.up, toSkyZenith) * inverseSqrt(dot(toSkyZenith, toSkyZenith)))));\n\tlet lookup = textureSampleLevel(${Hs}, ${Ts}, (uv * vec2f(${qs-1}.0, ${fs-1}.0) + 0.5) / vec2f(${qs}.0, ${fs}.0), 0.0);\n\tvar lutColour = lookup.rgb;\n\tif (cosTheta > ${Es("SUN_DISC_COS")} || lookup.a < 0.5) {\n\t\t${Ds}\n\t\tlutColour = ${Es("earthSkyColour")}(radiance, ${Os});\n\t}\n\t${ts} = lutColour * ${xs};\n`
    }

    function tt(ss, Cs) {
      return `fn ${ss}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${Cs}.y;\n\tlet fogEnd = ${Cs}.z;\n\tlet fogDensity = ${Cs}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${Cs}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == ${Cs}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == ${Cs}.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n`
    }
    var kt = ts(8576);
    const ot = new Map([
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

    function Et(ss, Cs) {
      const ts = new Map;
      let ks = 0;
      const os = [],
        Es = [],
        Ps = [];
      for (const hs of Cs) {
        var Os, zs;
        const Cs = null !== (Os = hs.type.trim().split(/\s+/).pop()) && void 0 !== Os ? Os : hs.type,
          ps = ot.get(Cs);
        if (!ps) throw new Error(`Lite: no uniform layout for ${hs.name}: ${hs.type}`);
        const xs = null !== (zs = hs.arraySize) && void 0 !== zs ? zs : 0,
          Ds = xs ? 4 : ps.align;
        ks = Math.ceil(ks / Ds) * Ds;
        const qs = xs ? 4 * Math.ceil(ps.floats / 4) : ps.floats;
        if (ts.set(hs.name, {
            offset: ks,
            floats: ps.floats,
            arraySize: xs,
            stride: qs
          }), xs && ps.floats <= 2) {
          const Cs = `${ss}_${Ps.length}_strided`;
          Es.push(`struct ${Cs} {\n\t@size(16) el: ${ps.wgsl},\n}`), Ps.push(hs.name), os.push(`\t@align(16) ${hs.name}: array<${Cs}, ${xs}>,`)
        } else xs ? os.push(`\t@align(16) ${hs.name}: array<${ps.wgsl}, ${xs}>,`) : os.push(`\t${hs.name}: ${ps.wgsl},`);
        ks += xs ? qs * xs : ps.floats
      }
      return {
        slots: ts,
        floats: Math.max(4, 4 * Math.ceil(ks / 4)),
        wgsl: `${Es.join("\n")}\nstruct ${ss} {\n${os.join("\n")}\n}\n`,
        stridedArrays: Ps
      }
    }
    const Pt = [{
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
      Ot = "BloxdSpSkyUniforms",
      zt = [{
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
      }, ...Pt],
      ht = Et(Ot, [...zt, {
        name: "sunDir",
        type: "vec3"
      }]),
      pt = {
        texture: "bloxdSpSkyLookup",
        sampler: "bloxdSpSkyLookupSampler"
      },
      xt = 0,
      Dt = 1,
      qt = 2,
      ft = "bloxdSpSky",
      Ht = "bloxdSpScatter",
      Tt = ["position", "direction", "screenPosition", "luminance", "turbidity", "rayleigh", "yCameraOffset", "tint", "fogColour", "fogAlpha", "sunOpacity", "moonOpacity", "starOpacity", "skyLightColour", "ambientLightColour"];

    function Mt(ss, Cs) {
      const ts = `${LC.g}.lit != 0u`,
        ks = {
          ...Cs,
          luminance: `${ss}.exposure`,
          turbidity: `${ss}.turbidity`,
          rayleigh: `${ss}.rayleigh`,
          yCameraOffset: `${ss}.zenithOffset.y`,
          fogColour: `${ss}.fogColour`,
          sunOpacity: `${ss}.sunOpacity`,
          moonOpacity: `${ss}.moonOpacity`,
          starOpacity: `${ss}.starOpacity`,
          skyLightColour: `select(vec3f(1.0), ${ss}.skyLightColour, ${ts})`,
          ambientLightColour: `select(vec3f(1.0), ${ss}.ambientLightColour, ${ts})`
        };
      return `BloxdSkyIn(${Tt.map((ss=>ks[ss])).join(", ")})`
    }

    function wt(ss, Cs, ts) {
      const ks = function(ss, Cs) {
          return {
            position: `${ss}.position`,
            exposure: `${ss}.luminance`,
            turbidity: `${ss}.turbidity`,
            rayleigh: `${ss}.rayleigh`,
            zenithOffset: `vec3f(${Cs}.zenithOffset.x, ${ss}.yCameraOffset, ${Cs}.zenithOffset.z)`,
            tint: `${ss}.tint`
          }
        }("bloxdSpIn", ss),
        os = mC(ss, ks.position, ks.tint),
        Es = Object.keys(ks).filter((ss => ks[ss] !== os[ss])).map((ss => `all(vec3f(${ks[ss]}) == vec3f(${os[ss]}))`)),
        Ps = Ct(ss, os, "let bloxdSpPlain", !0 === ts ? "" : Cs, ts);
      return `fn ${kt.l}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${Es.join(" && ")}) {\n${Ps.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${Ct(ss,ks,"let bloxdSpColour",Cs)}\treturn BloxdSky(bloxdSpColour);\n}\n`
    }
    const Xt = "bloxdSpSkyPixel";

    function At(ss, Cs) {
      return ss ? `\n\t${Xt} = ${Cs};\n` : ""
    }
    const St = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${ft}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${ft}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar bloxdSpTexel = textureSampleLevel(bloxdSpSkyCube, bloxdSpSkySampler, bloxdSpUvw, 0.0).rgb;\n\t\tif (${ft}.cubeLuminance != 0.0) {\n\t\t\tbloxdSpTexel = vec3f(bloxdSpTexel.r);\n\t\t}\n\t\treturn bloxdSpTexel * ${ft}.cubeLevel;\n`;

    function ut(ss, Cs) {
      if (!ss) return "";
      const ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
      if (!Cs) return `fn ${kt.l}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${kt.h}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${ts}`;
      const ks = LC.e,
        os = LC.p,
        Es = ft;
      return `${ht.wgsl}@group(${ks}) @binding(${os.lookup}) var ${pt.texture}: texture_2d<f32>;\n@group(${ks}) @binding(${os.lookupSampler}) var ${pt.sampler}: sampler;\n@group(${ks}) @binding(${os.uniform}) var<uniform> ${Es}: ${Ot};\n@group(${ks}) @binding(${os.cube}) var bloxdSpSkyCube: texture_cube<f32>;\n@group(${ks}) @binding(${os.sampler}) var bloxdSpSkySampler: sampler;\nvar<private> ${Xt}: vec2f;\n${NC(Ht)}${tt("bloxdSpSkyFog",`${Es}.fogInfos`)}\n${wt(ft,Ht,pt)}${ts}fn ${kt.h}(bloxdSpDirection: vec3f) -> vec3f {\n\tlet bloxdSpD = normalize(bloxdSpDirection);\n\tif (${Es}.kind == ${Dt}.0) {\n${function(ss){return`\t\tlet bloxdSpFrom = ${ft}.viewFrom - ${ft}.boxCentre;\n\t\tlet bloxdSpExit = (vec3f(${ft}.boxHalf) - bloxdSpFrom * sign(bloxdSpD)) / max(abs(bloxdSpD), vec3f(1e-20));\n\t\tlet bloxdSpT = min(min(bloxdSpExit.x, bloxdSpExit.y), bloxdSpExit.z);\n\t\tlet bloxdSpFog = select(0.0, 1.0 - bloxdSpSkyFog(bloxdSpD * bloxdSpT), ${ft}.fogOn != 0.0);\n\t\tlet bloxdSpIn = ${Mt(ft,{position:`${ft}.viewFrom + bloxdSpD * bloxdSpT`,direction:"bloxdSpD",screenPosition:Xt,tint:`${ft}.tint`,fogAlpha:"bloxdSpFog"})};\n\t\treturn ${ss}(bloxdSpIn).colour;\n`}(ss)}\t}\n\tif (${Es}.kind == ${qt}.0) {\n${St}\t}\n\treturn ${Es}.clear;\n}\n`
    }
    const nt = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function vt(ss, Cs) {
      const ts = new Map(Cs),
        ks = [],
        os = [],
        Es = () => 0 === os.length || os[os.length - 1].active;
      let Ps = null;
      const Os = () => {
        const ss = [...ts].filter((ss => {
            let [, Cs] = ss;
            return !0 !== Cs
          })),
          Cs = ss.map((ss => {
            let [Cs] = ss;
            return Cs
          })).join("|");
        Ps = ss.length ? new RegExp(`\\b(${Cs})\\b`, "g") : null
      };
      Os();
      for (const zs of ss.split("\n")) {
        const ss = nt.exec(zs);
        if (!ss) {
          Es() && ks.push(Ps ? lt(zs, Ps, ts) : zs);
          continue
        }
        const Cs = ss[1],
          hs = ss[2].trim();
        if ("ifdef" === Cs || "ifndef" === Cs || "if" === Cs) {
          const ss = Es(),
            ks = "if" === Cs ? Vt(hs, ts) : ts.has(hs) === ("ifdef" === Cs);
          os.push({
            active: ss && ks,
            parentActive: ss,
            taken: ks
          })
        } else if ("elif" === Cs || "else" === Cs) {
          const ss = os[os.length - 1];
          if (!ss) throw new Error(`#${Cs} without #if`);
          const ks = !ss.taken && ("else" === Cs || Vt(hs, ts));
          ss.active = ss.parentActive && ks, ss.taken = ss.taken || ks
        } else if ("endif" === Cs) {
          if (!os.pop()) throw new Error("#endif without #if")
        } else if (Es()) {
          const [ss, ...ks] = hs.split(/\s+/);
          "undef" === Cs ? ts.delete(ss) : ts.set(ss, !ks.length || ks.join(" ")), Os()
        }
      }
      if (os.length) throw new Error("Unterminated #if");
      return ks.join("\n")
    }

    function lt(ss, Cs, ts) {
      return ss.replace(Cs, (ss => {
        const Cs = ts.get(ss);
        return "string" === typeof Cs ? Cs : ss
      }))
    }

    function Vt(ss, Cs) {
      var ts;
      const ks = null !== (ts = ss.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== ts ? ts : [];
      let os = 0;
      const Es = () => ks[os],
        Ps = () => ks[os++],
        Os = ss => {
          const ts = /^\d/.test(ss) ? ss : Cs.get(ss);
          return "string" === typeof ts ? parseInt(ts) : Number.NaN
        },
        zs = () => {
          const ss = Ps();
          if ("!" === ss) return !zs();
          if ("(" === ss) {
            const ss = ps();
            return Ps(), ss
          }
          if ("defined" === ss) {
            const ss = "(" === Es();
            ss && Ps();
            const ts = Ps();
            return ss && Ps(), Cs.has(ts)
          }
          const ts = Es();
          if ("==" === ts || "!=" === ts || ">" === ts || "<" === ts || ">=" === ts || "<=" === ts) {
            Ps();
            const Cs = Os(ss),
              ks = Os(Ps());
            if (Number.isNaN(Cs) || Number.isNaN(ks)) return !1;
            switch (ts) {
              case "==":
                return Cs === ks;
              case "!=":
                return Cs !== ks;
              case ">":
                return Cs > ks;
              case "<":
                return Cs < ks;
              case ">=":
                return Cs >= ks;
              default:
                return Cs <= ks
            }
          }
          return Cs.has(ss)
        },
        hs = () => {
          let ss = zs();
          for (;
            "&&" === Es();) {
            Ps();
            const Cs = zs();
            ss = ss && Cs
          }
          return ss
        },
        ps = () => {
          let ss = hs();
          for (;
            "||" === Es();) {
            Ps();
            const Cs = hs();
            ss = ss || Cs
          }
          return ss
        },
        xs = ps();
      if (os !== ks.length) throw new Error(`Cannot evaluate #if ${ss}`);
      return xs
    }
    var Gt = ts(40382),
      Ft = ts(40486),
      Bt = ts(40488);
    const bt = 32,
      ct = [10, 3, 10],
      Kt = [21, 7, 21],
      Rt = Kt[0] * Kt[1] * Kt[2],
      Lt = 0,
      gt = 1,
      Ut = 2,
      yt = 3,
      Wt = 64,
      it = 512,
      rt = 4 * Rt,
      Zt = 1536,
      Qt = rt + Rt * Zt,
      Jt = 1073741824,
      It = Qt + 1;

    function Yt(ss, Cs) {
      const ts = ss % Cs;
      return ts < 0 ? ts + Cs : ts
    }

    function dt(ss, Cs, ts) {
      return ks = Yt(ss, Kt[0]), os = Yt(Cs, Kt[1]), Es = Yt(ts, Kt[2]), ks + Kt[0] * (os + Kt[1] * Es);
      var ks, os, Es
    }

    function et(ss, Cs, ts) {
      return ss + 8 * (Cs + 8 * ts)
    }

    function Nt(ss, Cs, ts) {
      return ss + 4 * (Cs + 4 * ts)
    }
    const mt = 65535,
      jt = 0,
      sk = 1,
      Ck = 2,
      tk = 3;

    function kk(ss) {
      return Math.ceil(ss * ss / 32)
    }
    const Ek = 8192,
      Pk = 1 << 18,
      Ok = 65536,
      zk = 294912,
      hk = 128,
      pk = 4096,
      xk = 16,
      Dk = 16385,
      qk = 81921,
      fk = 147457,
      Hk = 4194304;
    const Tk = [0, 0, 0],
      Mk = [0, 0, 0];

    function wk(ss, Cs, ts, ks) {
      ! function(ss, Cs, ts) {
        const [ks, os, Es] = [ss[0], ss[1], ss[2]];
        let Ps, Os, zs;
        Math.abs(os) < .99 ? (Ps = Es, Os = 0, zs = -ks) : (Ps = -os, Os = ks, zs = 0);
        const hs = Math.hypot(Ps, Os, zs);
        Cs[0] = Ps / hs, Cs[1] = Os / hs, Cs[2] = zs / hs, ts[0] = os * Cs[2] - Es * Cs[1], ts[1] = Es * Cs[0] - ks * Cs[2], ts[2] = ks * Cs[1] - os * Cs[0]
      }(ks, Tk, Mk);
      const os = 1 / 32;
      for (const [Es, Ps] of [
          [0, Tk],
          [4, Mk]
        ]) {
        for (let ts = 0; ts < 3; ts++) ss[Cs + Es + ts] = Ps[ts] * os;
        ss[Cs + Es + 3] = -(Ps[0] * ts[0] + Ps[1] * ts[1] + Ps[2] * ts[2]) * os
      }
    }
    class Xk {
      constructor() {
        this.words = new Uint32Array(fk), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      Jx(ss, Cs) {
        this.parts = 0, this.refs = 0, this.view = ss, this.viewAt = Cs;
        const ts = ss[Cs + 1] * ss[Cs + 6] - ss[Cs + 2] * ss[Cs + 5],
          ks = ss[Cs + 2] * ss[Cs + 4] - ss[Cs] * ss[Cs + 6],
          os = ss[Cs] * ss[Cs + 5] - ss[Cs + 1] * ss[Cs + 4],
          Es = Math.hypot(ts, ks, os) || 1;
        this.light[0] = ts / Es, this.light[1] = ks / Es, this.light[2] = os / Es
      }
      add(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= pk || ! function(ss, Cs, ts) {
            const ks = ss[Cs],
              os = ss[Cs + 1],
              Es = ss[Cs + 2],
              Ps = ss[Cs + 3],
              Os = ss[Cs + 4],
              zs = ss[Cs + 5],
              hs = ss[Cs + 6],
              ps = ss[Cs + 7],
              xs = ss[Cs + 8],
              Ds = ss[Cs + 9],
              qs = ss[Cs + 10],
              fs = ss[Cs + 11],
              Hs = ss[Cs + 12],
              Ts = ss[Cs + 13],
              Ms = ss[Cs + 14],
              ws = ss[Cs + 15],
              Xs = ks * zs - os * Os,
              As = ks * hs - Es * Os,
              Ss = ks * ps - Ps * Os,
              us = os * hs - Es * zs,
              ns = os * ps - Ps * zs,
              vs = Es * ps - Ps * hs,
              ls = xs * Ts - Ds * Hs,
              Vs = xs * Ms - qs * Hs,
              Gs = xs * ws - fs * Hs,
              as = Ds * Ms - qs * Ts,
              Fs = Ds * ws - fs * Ts,
              Bs = qs * ws - fs * Ms,
              bs = Xs * Bs - As * Fs + Ss * as + us * Gs - ns * Vs + vs * ls;
            if (!(Math.abs(bs) > 1e-12)) return !1;
            const cs = 1 / bs;
            return ts[0] = (zs * Bs - hs * Fs + ps * as) * cs, ts[1] = (Es * Fs - os * Bs - Ps * as) * cs, ts[2] = (Ts * vs - Ms * ns + ws * us) * cs, ts[3] = (qs * ns - Ds * vs - fs * us) * cs, ts[4] = (hs * Gs - Os * Bs - ps * Vs) * cs, ts[5] = (ks * Bs - Es * Gs + Ps * Vs) * cs, ts[6] = (Ms * Ss - Hs * vs - ws * As) * cs, ts[7] = (xs * vs - qs * Ss + fs * As) * cs, ts[8] = (Os * Fs - zs * Gs + ps * ls) * cs, ts[9] = (os * Gs - ks * Fs - Ps * ls) * cs, ts[10] = (Hs * ns - Ts * Ss + ws * Xs) * cs, ts[11] = (Ds * Ss - xs * ns - fs * Xs) * cs, ts[12] = (zs * Vs - Os * as - hs * ls) * cs, ts[13] = (ks * as - os * Vs + Es * ls) * cs, ts[14] = (Ts * As - Hs * us - Ms * Xs) * cs, ts[15] = (xs * us - Ds * As + qs * Xs) * cs, !0
          }(Cs, ts, this.inverse)) return;
        const {
          view: ks,
          viewAt: os
        } = this, Es = ts;
        let Ps = 1 / 0,
          Os = 1 / 0,
          zs = -1 / 0,
          hs = -1 / 0,
          ps = -1 / 0;
        const [xs, Ds, qs] = this.light;
        for (let Ss = 0; Ss < 8; Ss++) {
          const ts = 1 & Ss ? ss.hi[0] : ss.lo[0],
            fs = 2 & Ss ? ss.hi[1] : ss.lo[1],
            Hs = 4 & Ss ? ss.hi[2] : ss.lo[2],
            Ts = ts * Cs[Es] + fs * Cs[Es + 4] + Hs * Cs[Es + 8] + Cs[Es + 12],
            Ms = ts * Cs[Es + 1] + fs * Cs[Es + 5] + Hs * Cs[Es + 9] + Cs[Es + 13],
            ws = ts * Cs[Es + 2] + fs * Cs[Es + 6] + Hs * Cs[Es + 10] + Cs[Es + 14],
            Xs = ks[os] * Ts + ks[os + 1] * Ms + ks[os + 2] * ws + ks[os + 3],
            As = ks[os + 4] * Ts + ks[os + 5] * Ms + ks[os + 6] * ws + ks[os + 7];
          Ps = Math.min(Ps, Xs), Os = Math.min(Os, As), zs = Math.max(zs, Xs), hs = Math.max(hs, As), ps = Math.max(ps, xs * Ts + Ds * Ms + qs * ws)
        }
        if (zs < -1 || hs < -1 || Ps >= 1 || Os >= 1) return;
        const fs = this.parts++,
          Hs = this.rects;
        Hs[4 * fs] = Ak(Ps), Hs[4 * fs + 1] = Ak(Os), Hs[4 * fs + 2] = Ak(zs), Hs[4 * fs + 3] = Ak(hs);
        const Ts = this.inverse,
          {
            cell: Ms,
            dims: ws,
            lo: Xs
          } = ss,
          As = qk + fs * xk;
        for (let Ss = 0; Ss < 3; Ss++) this.floats[As + 4 * Ss] = Ts[Ss] / Ms, this.floats[As + 4 * Ss + 1] = Ts[4 + Ss] / Ms, this.floats[As + 4 * Ss + 2] = Ts[8 + Ss] / Ms, this.floats[As + 4 * Ss + 3] = (Ts[12 + Ss] - Xs[Ss]) / Ms;
        this.words[As + 12] = ss.at, this.floats[As + 13] = ps + .001 * (1 + Math.abs(ps)), this.words[As + 14] = ws[0] | ws[1] << 8 | ws[2] << 16
      }
      finish() {
        const ss = hk,
          {
            counts: Cs,
            rects: ts,
            words: ks
          } = this;
        Cs.fill(0);
        let os = 0,
          Es = 0;
        for (; Es < this.parts; Es++) {
          const ks = 4 * Es,
            Ps = (ts[ks + 2] - ts[ks] + 1) * (ts[ks + 3] - ts[ks + 1] + 1);
          if (os + Ps > 65536) break;
          os += Ps;
          for (let os = ts[ks + 1]; os <= ts[ks + 3]; os++)
            for (let Es = ts[ks]; Es <= ts[ks + 2]; Es++) Cs[os * ss + Es]++
        }
        let Ps = 0;
        for (let zs = 0; zs < 16384; zs++) ks[zs] = Ps, Ps += Cs[zs], Cs[zs] = ks[zs];
        ks[16384] = Ps;
        for (let zs = 0; zs < Es; zs++) {
          const os = 4 * zs;
          for (let Es = ts[os + 1]; Es <= ts[os + 3]; Es++)
            for (let Ps = ts[os]; Ps <= ts[os + 2]; Ps++) ks[Dk + Cs[Es * ss + Ps]++] = zs
        }
        const Os = this.floats;
        for (let zs = 0; zs < 16384; zs++) {
          const ss = Dk + ks[zs],
            Cs = ss + Math.min(ks[zs + 1] - ks[zs], 64);
          for (let ts = ss + 1; ts < Cs; ts++) {
            const Cs = ks[ts],
              os = Os[81934 + Cs * xk];
            let Es = ts - 1;
            for (; Es >= ss && Os[81934 + ks[Es] * xk] < os; Es--) ks[Es + 1] = ks[Es];
            ks[Es + 1] = Cs
          }
        }
        this.refs = os
      }
    }

    function Ak(ss) {
      return Math.min(127, Math.max(0, Math.floor((.5 * ss + .5) * hk)))
    }

    function Sk(ss, Cs, ts, ks, os) {
      for (let Es = 0; Es < 4; Es++)
        for (let Ps = 0; Ps < 4; Ps++) os[4 * Es + Ps] = ss[Cs + 4 * Es] * ts[ks + Ps] + ss[Cs + 4 * Es + 1] * ts[ks + 4 + Ps] + ss[Cs + 4 * Es + 2] * ts[ks + 8 + Ps] + ss[Cs + 4 * Es + 3] * ts[ks + 12 + Ps]
    }

    function uk(ss, Cs, ts, ks, os) {
      const Es = ss[0] - Cs,
        Ps = ss[1] - ts,
        Os = ss[2] - ks,
        zs = ss[3] - Cs,
        hs = ss[4] - ts,
        ps = ss[5] - ks,
        xs = ss[6] - Cs,
        Ds = ss[7] - ts,
        qs = ss[8] - ks;
      if (Math.min(Es, zs, xs) > os || Math.max(Es, zs, xs) < -os) return !1;
      if (Math.min(Ps, hs, Ds) > os || Math.max(Ps, hs, Ds) < -os) return !1;
      if (Math.min(Os, ps, qs) > os || Math.max(Os, ps, qs) < -os) return !1;
      const fs = zs - Es,
        Hs = hs - Ps,
        Ts = ps - Os,
        Ms = xs - zs,
        ws = Ds - hs,
        Xs = qs - ps,
        As = Hs * Xs - Ts * ws,
        Ss = Ts * Ms - fs * Xs,
        us = fs * ws - Hs * Ms;
      if (Math.abs(As * Es + Ss * Ps + us * Os) > os * (Math.abs(As) + Math.abs(Ss) + Math.abs(us))) return !1;
      const ns = [fs, Hs, Ts, Ms, ws, Xs, Es - xs, Ps - Ds, Os - qs];
      for (let vs = 0; vs < 3; vs++) {
        const ss = ns[3 * vs],
          Cs = ns[3 * vs + 1],
          ts = ns[3 * vs + 2];
        for (let ks = 0; ks < 3; ks++) {
          const fs = 0 === ks ? 0 : 1 === ks ? ts : -Cs,
            Hs = 0 === ks ? -ts : 1 === ks ? 0 : ss,
            Ts = 0 === ks ? Cs : 1 === ks ? -ss : 0,
            Ms = fs * Es + Hs * Ps + Ts * Os,
            ws = fs * zs + Hs * hs + Ts * ps,
            Xs = fs * xs + Hs * Ds + Ts * qs,
            As = os * (Math.abs(fs) + Math.abs(Hs) + Math.abs(Ts));
          if (Math.min(Ms, ws, Xs) > As || Math.max(Ms, ws, Xs) < -As) return !1
        }
      }
      return !0
    }
    const nk = new Float32Array(1);
    new Uint32Array(nk.buffer);
    var vk = ts(41959);

    function lk(ss) {
      const [Cs, ts, ks] = vk.p;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${ss.group}) @binding(${ss.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${Cs-1}, ${ts-1}, ${ks-1});\n}\n`
    }

    function Vk(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [os, Es, Ps] = Kt, [Os, zs, hs] = ct, ps = Math.log2(bt), xs = ks ? "var<private> bloxdSpCrossed: bool;\n" : "", Ds = ks ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${ss.group}) @binding(${ss.Xq}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${ss.group}) @binding(${ss.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${ts?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${xs}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${sk}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${Ck}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${ts?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${tk}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${os}, ${Es}, ${Ps});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${os} * (s.y + ${Es} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${Os}, ${zs}, ${hs}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${ps}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${yt}u) {\n\t\treturn named && state == ${Ut}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${rt}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${Qt}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${Cs?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${Cs?`\t\tif (exits && step > 0 && step % ${Fk} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${ps}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${Lt}u || kind == ${gt}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${Ut}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${rt}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${Ds}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const Gk = {
      group: 0,
      uniform: 0,
      Xq: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function ak() {
      const ss = Gk;
      return `${lk(ss)}${Vk(ss,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${vk.e}>,\n}\n@group(${ss.group}) @binding(${ss.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${ss.group}) @binding(${ss.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${vk.m})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${vk.e}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${vk.f}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const Fk = 2;
    const Bk = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function bk(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const ks = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${Cs.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        os = "trace" === ts || "lit" === ts,
        Es = "maskEdge" === ts ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        Ps = os ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${Cs.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${Cs.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===ts?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${Es};\n`,
        Os = ss.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${os?function(){const[ss,Cs,ts]=vk.p;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${ss}.0, ${Cs}.0, ${ts}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${Ps}}\n` : "",
        zs = ss.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${Cs.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${Cs.renderOffset});\n}\n${function(ss){const[Cs,ts,ks]=vk.p;return`fn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// At most 2^24 taps: an f32 counter steps exactly that far, so the loop ends\n\tlet bloxdSpN = f32(clamp(bloxdSpCount, 1u, 16777216u));\n\tlet bloxdSpO = clamp(bloxdSpOffset, 0.0, 1.0);\n\tlet bloxdSpLo = bloxdSpSunShadow.volumeLo;\n\tlet bloxdSpSize = vec3f(${Cs}.0, ${ts}.0, ${ks}.0);\n\t// From the volume's low corner, as bloxdSpVolumeAt measures; tap i at t = (i + offset) / n\n\tlet bloxdSpFrom = ${ss.eyePosition} - vec3f(bloxdSpLo - ${ss.renderOffset});\n\tlet bloxdSpAlong = bloxdSpShadowPosition - ${ss.eyePosition};\n\t// The taps from first to last are in the volume, and the rest lit\n\tlet bloxdSpInv = 1.0 / select(bloxdSpAlong, vec3f(1e-20), abs(bloxdSpAlong) < vec3f(1e-20));\n\tlet bloxdSpA = -bloxdSpFrom * bloxdSpInv;\n\tlet bloxdSpB = (bloxdSpSize - bloxdSpFrom) * bloxdSpInv;\n\tlet bloxdSpIn = max(max(min(bloxdSpA.x, bloxdSpB.x), min(bloxdSpA.y, bloxdSpB.y)), min(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpOut = min(min(max(bloxdSpA.x, bloxdSpB.x), max(bloxdSpA.y, bloxdSpB.y)), max(bloxdSpA.z, bloxdSpB.z));\n\tlet bloxdSpFirst = max(ceil(bloxdSpIn * bloxdSpN - bloxdSpO), 0.0);\n\tlet bloxdSpLast = min(floor(bloxdSpOut * bloxdSpN - bloxdSpO), bloxdSpN - 1.0);\n\tvar bloxdSpLit = bloxdSpN - max(bloxdSpLast - bloxdSpFirst + 1.0, 0.0);\n\t// In the volume texture's coordinates, clear of its edges as bloxdSpVolumeAt reads it\n\tlet bloxdSpTexel = vec3f(bloxdSpVolumeTexel(bloxdSpLo));\n\tlet bloxdSpStep = bloxdSpAlong / bloxdSpN / bloxdSpSize;\n\tlet bloxdSpStart = (bloxdSpFrom + bloxdSpTexel) / bloxdSpSize + bloxdSpStep * bloxdSpO;\n\tlet bloxdSpEdgeLo = (bloxdSpTexel + vec3f(0.5)) / bloxdSpSize;\n\tlet bloxdSpEdgeHi = (bloxdSpTexel + bloxdSpSize - vec3f(0.5)) / bloxdSpSize;\n\tfor (var bloxdSpI = bloxdSpFirst; bloxdSpI <= bloxdSpLast; bloxdSpI += 1.0) {\n\t\tlet bloxdSpUvw = clamp(bloxdSpStart + bloxdSpStep * bloxdSpI, bloxdSpEdgeLo, bloxdSpEdgeHi);\n\t\tlet bloxdSpSample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, bloxdSpUvw, 0.0);\n\t\tbloxdSpLit += select(min(bloxdSpSample.r / bloxdSpSample.g, 1.0), 1.0, bloxdSpSample.g < 0.03125);\n\t}\n\treturn bloxdSpLight.w * bloxdSpLit / bloxdSpN;\n}\n`}(Cs)}` : "";
      return `${ks}${Os}${zs}`
    }
    const ck = "bloxdSpOwnTexture";

    function Kk(ss) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${ss.texture}) - 1u)))`
    }
    const Rk = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((ss => {
        const Cs = (ss, Cs) => 0 === ss ? `-bloxdSpStep.${Cs}` : 1 === ss ? "0.0" : `bloxdSpStep.${Cs}`;
        return `vec2f(${Cs(ss%3,"x")}, ${Cs(Math.floor(ss/3),"y")})`
      })),
      Lk = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
    const gk = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${cC.f.map((ss=>{let[Cs,ts]=ss;return`\tbloxdSpOut.${Cs} = (bloxdSpWord & ${ts}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function Uk(ss) {
      return `bloxdSpFlags(${ss})`
    }
    const yk = `${LC.g}.eyePosition`;

    function Wk(ss, Cs, ts, ks, os) {
      const Es = ss.indexOf(Cs);
      if (Es < 0 || ss.indexOf(Cs, Es + 1) >= 0) throw new Error(`Lite's ${os} program changed at the shader pack ${ks} hook: ${Es<0?"no":"more than one"} anchor (lite/${os}ShaderPack.ts)`);
      return ss.slice(0, Es) + ts + ss.slice(Es + Cs.length)
    }

    function ik(ss) {
      return ss.sunShadow || ss.airShadow
    }

    function rk(ss, Cs) {
      return Cs && ik(ss)
    }
    const Zk = {
      group: LC.e,
      ...LC.q
    };

    function Qk(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!ik(ss)) return "";
      if (Cs) {
        const Cs = Zk,
          os = "trace" === ts || "lit" === ts;
        let Es = "";
        ss.sunShadow && (Es = os ? `${Vk(Cs,!0,"lit"===ts)}${ks=Cs,`@group(${ks.group}) @binding(${ks.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${ks.group}) @binding(${ks.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(ss, Cs, ts) {
          const ks = `@group(${ss}) @binding(${Cs}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return ts ? `${ks}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${Bk}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((ss=>`\t{\n\t\tlet o = vec2i(${ss});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : ks
        }(Cs.group, LC.s, "maskEdge" === ts));
        const Ps = {
          shadowDirection: `${LC.g}.shadowDirection`,
          renderOffset: `${LC.g}.renderOffset`,
          eyePosition: `${LC.g}.eyePosition`
        };
        return `${lk(Cs)}${Es}${function(ss){const[Cs,ts,ks]=vk.p;return`@group(${ss.group}) @binding(${ss.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${ss.group}) @binding(${ss.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${Cs}.0, ${ts}.0, ${ks}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(Cs)}${bk(ss,Ps,ts)}`
      }
      var ks;
      return `${ss.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${ss.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\nfn bloxdAirShadowSteps(bloxdSpOffset: f32, bloxdSpCount: u32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function Jk(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!Cs) return "";
      const Es = (Ps = "fragmentInputs.vPositionW", Os = ss.sunShadow ? {
        normal: ts,
        flags: ks
      } : null, `\n\tbloxdSpShadowPosition = ${Ps};\n${Os?`\tbloxdSpShadowNormal = normalize(${Os.normal});\n\tbloxdSpShadowEmissive = (${Os.flags} & ${cC.b.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${Os.flags} & ${cC.i}u) != 0u;\n`:""}`);
      var Ps, Os;
      return ss.sunShadow && ("mask" === os || "maskEdge" === os) ? `${Es}${zs="fragmentInputs.position",hs="maskEdge"===os,`\n\tbloxdSpShadowPixel = vec2i(${zs}.xy);\n${hs?`\tbloxdSpShadowZ = ${zs}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${zs}.z), dpdy(${zs}.z));\n`:""}`}` : Es;
      var zs, hs
    }
    const Ik = "bloxdSpTextureRotation",
      Yk = "bloxdSpTextureLayers",
      dk = "bloxdSpOwnLayer",
      ek = `@group(${LC.e}) @binding(${LC.t}) var<storage, read> ${Yk}: array<u32>;\n`;

    function Nk(ss) {
      const Cs = "vertexOutputs.vPackTexture";
      return `\t${Cs} = ${Yk}[min(u32(${ss}), arrayLength(&${Yk}) - 1u)];\n${arguments.length>1&&void 0!==arguments[1]&&arguments[1]?`\t${Cs} |= select(0u, 0x80000000u, (${Cs} & 0xffffu) == u32(${ss}) + 1u);\n`:""}`
    }

    function mk(ss) {
      return void 0 !== ss.uv
    }

    function jk(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
      const ts = function(ss) {
        if (!ss) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
        if (mk(ss)) return function(ss) {
          const {
            texture: Cs,
            cells: ts,
            layers: ks
          } = ss, os = `textureDimensions(${Cs}, bloxdSpLevel)`, Es = ts ? `max(vec2u(vec2f(${os}) / ${ts}), vec2u(1u))` : os, Ps = ts ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Es};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${ts}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${ts}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${Cs}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${os} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Es};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${Cs}, bloxdSpAt, bloxdSpLevel);\n}\n`;
          let Os;
          if (ts)
            if (1 === ks.length) Os = `\treturn bloxdSpOwnTexel(${ks[0]}, bloxdSpUv, bloxdSpLevel);\n`;
            else {
              const ss = ks.length - 1;
              Os = `\tvar bloxdSpColour = bloxdSpOwnTexel(${ks[ss]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
              for (let Cs = ss - 1; Cs >= 0; Cs--) Os += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${ks[Cs]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
              Os += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
            }
          else Os = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
          return `${ss.id?`var<private> ${ck}: u32;\n`:""}${Ps}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${Kk(ss)};\n\treturn ${Es};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${ss.id?ck:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${Kk(ss)};\n${Os}}\n`
        }(ss);
        const Cs = ss,
          ts = ss => {
            const ts = ss > 0 ? `bloxdSpLayer - ${Cs.layers*ss}u` : "bloxdSpLayer";
            return `return textureSampleLevel(textureAtlas${ss}, ${Cs.sampler}, bloxdSpTurned, ${ts}, round(bloxdSpMipLevel));`
          };
        let ks = "";
        for (let Es = 0; Es < Cs.count - 1; Es++) ks += `\tif (bloxdSpLayer < ${Cs.layers*(Es+1)}u) {\n\t\t${ts(Es)}\n\t}\n`;
        const os = Cs.ownLayer ? `var<private> ${ck}: u32;\nvar<private> ${dk}: f32;\n` : "";
        return `var<private> ${Ik}: u32;\n${os}${ek}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${Ik} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${Ik} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${Ik} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${so(Cs)}${ks}\t${ts(Cs.count-1)}\n}\n`
      }(ss);
      return Cs.includes("bloxdTexelNeighbourhood") ? `${ts}${ss&&!mk(ss)?function(ss,Cs,ts){const ks=Rk.map(((ss,Cs)=>`\tlet bloxdSpTurned${Cs} = bloxdSpTurn(bloxdSpUv + ${ss});\n`)),os=(Cs,ts)=>{const ks=Cs>0?`bloxdSpLayer - ${ss.layers*Cs}u`:"bloxdSpLayer",os=Rk.map(((os,Es)=>`${ts}\ttextureSampleLevel(textureAtlas${Cs}, ${ss.sampler}, bloxdSpTurned${Es}, ${ks}, bloxdSpLevel),\n`));return`${ts}return array<vec4f, 9>(\n${os.join("")}${ts});\n`};let Es="";for(let Ps=0;Ps<ss.count-1;Ps++)Es+=`\
      tif(bloxdSpLayer < $ {
          ss.layers * (Ps + 1)
        }
        u) {
        \
        n$ {
          os(Ps, "\t\t")
        }\
        t
      }\
      n`;return`
      fn bloxdSpTurn(bloxdSpUv: vec2f) - > vec2f {
        \
        n\ tlet bloxdSpR = $ {
          ts
        };\
        n\ tlet bloxdSpSwap = bloxdSpR == 1 u || bloxdSpR == 3 u;\
        n\ tlet bloxdSpA = select(bloxdSpUv.x, bloxdSpUv.y, bloxdSpSwap);\
        n\ tlet bloxdSpB = select(bloxdSpUv.y, bloxdSpUv.x, bloxdSpSwap);\
        n\ treturn vec2f(\n\ t\ tselect(bloxdSpA, 1.0 - bloxdSpA, bloxdSpR == 2 u || bloxdSpR == 3 u), \n\ t\ tselect(bloxdSpB, 1.0 - bloxdSpB, bloxdSpR == 1 u || bloxdSpR == 2 u), \n\ t);\
        n
      }\
      n$ {
        Lk
      }\
      tif(bloxdSpTextureId == 0 u) {
        \
        n\ t\ treturn array < vec4f, 9 > (vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0), vec4f(1.0));\
        n\ t
      }\
      n\ tlet bloxdSpLevel = round(bloxdSpMipLevel);\
      n$ {
        ks.join("")
      }
      $ {
        Cs
      }
      $ {
        Es
      }
      $ {
        os(ss.count - 1, "\t")
      }
    }\
    n`}(ss,so(ss),Ik):function(){const ss=Rk.map((ss=>`\
    t\ tbloxdTexel(bloxdSpTextureId, bloxdSpUv + $ {
      ss
    }, bloxdSpMipLevel), \n`));return`
    $ {
      Lk
    }\
    treturn array < vec4f, 9 > (\n$ {
        ss.join("")
      }\
      t);\
    n
  }\
  n`}()}`: ts
}

function so(ss) {
  if (!ss.frame) return "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
  const Cs = ss.frame("f32(bloxdSpTextureId - 1u)", "let bloxdSpFrame = ");
  return ss.ownLayer ? `\t// The face's own texture shows the frame its vertex stage worked out\n\tvar bloxdSpLayer = u32(round(${dk}));\n\tif (bloxdSpTextureId != ${ck}) {${Cs.split("\n\t").join("\n\t\t")}\t\tbloxdSpLayer = u32(round(bloxdSpFrame));\n\t}\n` : `${Cs}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n`
}

function Co(ss, Cs, ts) {
  return !!ss.surface && "bloxdDefaultSurface" !== ss.surface && function(ss, Cs) {
    return "liquid" === Cs || !ss
  }(Cs, ts)
}

function to(ss, Cs) {
  return ss.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${Cs.vertexLocalPosition}, ${Uk(Cs.vertexFlags)});\n\t\tlet bloxdSpVertex = ${ss.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
}

function ko(ss, Cs, ts, ks, os) {
  if (!ss.surface) return "";
  const Es = (ss, Cs) => `\n\tlet bloxdSpTexelUV = ${ss};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${Cs}) - 1u));`;
  let Ps = "",
    Os = "0u, 0u, vec2f(0.0), 0.0";
  const zs = ks && mk(ks) ? ks : null,
    hs = ks && !mk(ks) ? ks : null;
  if (zs) {
    Ps = `${zs.id?`\n\tlet bloxdSpTexture = ${zs.id};\n\t${ck} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${zs.uv};${Es(function(ss,Cs){var ts;return`${null!==(ts=ss.levelUv)&&void 0!==ts?ts:ss.cells?`${Cs} / ${ss.cells}`:Cs} * vec2f(textureDimensions(${ss.texture}))`}(zs,"bloxdSpUv"),zs.texture)}`, Os = (zs.id ? `${ck}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
  } else if (hs) {
    Ps = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;${hs.ownLayer?`\n\t${Ik} = (bloxdSpTexture >> 16u) & 3u;\n\t${ck} = select(0u, bloxdSpTexture & 0xffffu, bloxdSpTexture >= 0x80000000u);\n\t${dk} = ${hs.ownLayer};`:`\n\t${Ik} = bloxdSpTexture >> 16u;`}${Es(`fragmentInputs.vMainUV1 * ${(0,Gt.wb)(hs.width)}`,"textureAtlas0")}`, Os = `bloxdSpTexture & 0xffffu, ${Ik}, fragmentInputs.vMainUV1, bloxdSpMipLevel`
  }
  const ps = os.overlayColour,
    xs = ps ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
    Ds = "bloxdDefaultSurface" !== ss.surface || ps ? `\n\tbaseColor = vec4f(${xs}, baseColor.a);` : "",
    qs = Co(ss, Cs, ts) ? `\n\t${os.alphaOut} = bloxdSpSurface.alpha;` : "";
  return `${Ps}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${os.alpha}, ${os.enchantTier}, ${os.enchantColour}, ${os.enchantSpeed}, ${null!==ps&&void 0!==ps?ps:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${os.normal}, ${os.localPosition}, ${Uk(os.flags)}, ${Os});\n\tlet bloxdSpSurface = ${ss.surface}(bloxdSpSurfaceIn);${Ds}${qs}\n`
}
const oo = "bloxdSpLightIn";

function Eo(ss, Cs, ts, ks) {
  if (!ss.light) return "";
  const {
    lambert: os,
    diffuse: Es,
    emissive: Ps,
    ambient: Os,
    fogColour: zs,
    fogAlpha: hs,
    normal: ps,
    glow: xs
  } = ks, Ds = [`${Gt.m}.rgb`, `${Gt.m}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", Gt.i], qs = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

  function fs(ss, Cs) {
    return null === xs ? ss : `mix(${ss}, ${Cs}, ${xs})`
  }
  const Hs = (Cs ? Ds.map(((ss, Cs) => fs(ss, qs[Cs]))) : qs).join(", "),
    Ts = ts ? fs(os, "0.0") : "0.0";
  return `\tvar ${oo} = BloxdLightIn(vec3f(0.0), ${Ts}, ${Es}, ${fs(Ps,"vec3f(1.0)")}, ${Os}, ${Hs}, ${zs}, ${hs}, fragmentInputs.vPositionW, ${ps}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${oo}.litColour = bloxdLitColour(bloxdSpSurface, ${oo});\n`
}

function Po(ss) {
  return ss.light ? `\n\t{\n\t\tlet bloxdSpLight = ${ss.light}(bloxdSpSurface, ${oo});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
}
const Oo = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
  zo = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
  ho = "\treturn color;\n}",
  po = {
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
const xo = Object.freeze({});

function Do(ss) {
  var Cs;
  return !(null === (Cs = (0, gC.e)(ss)) || void 0 === Cs || !Cs.sceneDepth)
}

function qo(ss) {
  const Cs = (0, gC.e)(ss);
  return !!Cs && Co(Cs.hooks, Cs.strict, Cs.program)
}

function fo(ss) {
  return ss.animated && Ho(ss).texel
}

function Ho(ss) {
  return (0, gC.b)(ss.packVariant, ss.liquid ? "liquid" : "terrain")
}

function To(ss, Cs, ts, ks) {
  return Wk(ss, Cs, ts, ks, "terrain")
}

function Mo(ss, Cs, ts) {
  let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
    os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
  const Es = Ho(ss),
    {
      hooks: Ps
    } = Es,
    Os = rk(Es, ks),
    zs = "edge" === os ? "maskEdge" : "plain" === os ? "mask" : "trace",
    hs = to(Ps, po);
  hs && (Cs = To(Cs, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${hs}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
  const ps = "atlas" === ss.texture ? {
      count: ss.atlasCount,
      layers: ss.atlasLayers,
      width: ss.ots,
      sampler: "atlasSampler",
      frame: ss.animated ? ts : null,
      ownLayer: fo(ss) ? "fragmentInputs.texAtlasIndex" : void 0
    } : null,
    xs = `${At(Es.sky,"fragmentInputs.position.xy")}${Es.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${Jk(Es,Os,po.normal,po.flags,zs)}${ko(Ps,Es.strict,Es.program,ps,po)}`;
  xs && (Cs = To(Cs, Oo, `${Oo.slice(0,-1)}${xs}`, "surface"));
  const Ds = Po(Ps);
  Ds && (Cs = To(Cs, zo, `${Eo(Ps,ss.lighting,ss.dirLightCount>0,po)}${zo}`, "light input"), Cs = To(Cs, ho, `${Ds.slice(1)}${ho}`, "light"));
  const qs = `${Es.sceneDepth?`@group(${LC.e}) @binding(${LC.n}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${yk};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${Qk(Es,Os,zs)}${ut(Es.sky,!0,Es.stars)}${jk(ps,Es.code)}`;
  return `${(0,LC.A)()}${qs}${gk}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${Es.code}${Cs}`
}
const wo = us.d.WGSL;

function Xo(ss) {
  return void 0 !== ss.packVariant
}
const Ao = {
    Yps: 0,
    Nps: 4,
    skyLightColour: 8,
    ambientLightColour: 12,
    fogInfos: 16,
    fogColour: 20,
    outputHeight: 23,
    sceneAmbient: 24,
    dirLights: 28,
    aoLevels: 44
  },
  So = Ao.aoLevels + 4,
  uo = {
    diffuse: 0,
    ambientAndCutoff: 4,
    emissiveAndLevel: 8,
    anim: 12
  },
  no = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
  vo = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
  Vo = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
  Go = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
  ao = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
  Fo = {
    position: 0,
    normal: 1,
    color: 2,
    uv: 3,
    packedLight: 5,
    blockFlagWords: 7
  },
  Bo = 0,
  bo = 3,
  co = 4,
  Ko = 5,
  Ro = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${Ft.d}, ${Ft.d}, corner == 0u || corner == 3u);\n\tlet dv = select(-${Ft.d}, ${Ft.d}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
  Lo = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((ss=>Bt.e>>ss&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
const go = {
  kD: "material.anim.x",
  stride: "material.anim.y",
  count: "material.anim.z",
  perTexture: ss => `animDataPerTex[${ss}]`
};

function Uo(ss, Cs) {
  let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : go;
  return `\n\tlet atlasIdxIn = ${ss};\n\tlet animTick = ${ts.kD};\n\tlet animTickStride = ${ts.stride};\n\tlet numAnimTextures = ${ts.count};\n\t${(0,ns.f)(us.d.WGSL,ts.perTexture)}\n\t${Cs}animLayer;\n`
}

function yo(ss) {
  const Cs = (Cs, ts) => {
    const ks = Cs > 0 ? `fragmentInputs.texAtlasIndex - ${ss.atlasLayers.toFixed(1)} * ${Cs.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
    return `${ts?"textureSampleLevel":"textureSample"}(textureAtlas${Cs}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${ks}))${ts?", atlasLod":""})`
  };
  if (1 === ss.atlasCount) return `baseColor = ${Cs(0,!1)};`;
  let ts = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,Gt.wb)(ss.ots)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
  for (let ks = 0; ks < ss.atlasCount; ks++) {
    const os = ss.atlasLayers * (ks + 1) - .5;
    ts += `${ks>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,Gt.wb)(os)}) {\n\t\tbaseColor = ${Cs(ks,!0)};\n\t}`
  }
  return ts
}

function Wo(ss) {
  return `terrain-${ss.texture}${"atlas"===ss.texture?ss.atlasCount:""}${ss.animated?"-anim":""}${ss.alphaTest?"-test":""}${ss.lighting?"-lit":""}-dir${ss.dirLightCount}${ss.packed?"-packed":""}${Xo(ss)?`-sp${ss.packVariant}`:""}${ss.liquid?"-liquid":""}${ss.resting?"-rest":""}`
}

function io(ss) {
  let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
    ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
  const ks = function(ss) {
    let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
    const ts = "none" !== ss.texture,
      ks = "atlas" === ss.texture,
      os = ss.dirLightCount > 0,
      Es = Xo(ss);
    if (ss.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${ss.dirLightCount}`);
    let Ps = 1,
      Os = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
    if (ks) {
      ss.animated && (Os += `@group(2) @binding(${Ps++}) var<storage, read> animDataPerTex: array<f32>;\n`), Os += `@group(2) @binding(${Ps++}) var atlasSampler: sampler;\n`;
      for (let Cs = 0; Cs < ss.atlasCount; Cs++) Os += `@group(2) @binding(${Ps++}) var textureAtlas${Cs}: texture_2d_array<f32>;\n`
    } else "single" === ss.texture && (Os += `@group(2) @binding(${Ps++}) var diffuseSamplerSampler: sampler;\n`, Os += `@group(2) @binding(${Ps++}) var diffuseSampler: texture_2d<f32>;\n`);
    const zs = function(ss) {
        const Cs = Fo,
          ts = "none" !== ss.texture,
          ks = "atlas" === ss.texture,
          os = Xo(ss),
          Es = ss.dirLightCount > 0;
        return ss.packed ? {
          declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${ts?"uv: vec2f,":""}\n\t${ks?"texAtlasIndices: f32,":""}\n\t${ss.lighting?"aPackedLightLevels: f32,":""}\n\t${os?"blockFlagWords: vec2u,":""}\n}\n${Ro}\n${Lo}\n${"single"===ss.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
          parameter: "packedInputs: PackedVertexInputs",
          decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${ts?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===ss.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${ks?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${ss.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${os?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${Es?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
        } : {
          declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${Cs.position}) position: vec3f,\n\t@location(${Cs.normal}) normal: vec4f,\n\t@location(${Cs.color}) color: vec4f,\n\t${ts?`@location(${Cs.uv}) uv: vec2f,`:""}\n\t${ss.lighting?`@location(${Cs.packedLight}) aPackedLightLevels: f32,`:""}\n\t${os?`@location(${Cs.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
          parameter: "vertexInputs: VertexInputs",
          decode: Es ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
        }
      }(ss),
      hs = `\n${Vo}\n${no}\n${vo}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${Os}\n${wC}\n${zs.declarations}\nstruct Varyings {\n\t${"none"===Cs?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${ss.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${os?"@location(5) vTerrainLambert: f32,":""}\n\t${ts?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${ks?"@location(7) texAtlasIndex: f32,":""}\n\t${ss.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${Es?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${Es&&ks?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${ss.resting?"":(0,Gt.v)(wo)}\n${ao}\n\n@vertex\nfn mainVertex(${zs.parameter}) -> Varyings {\n\t${zs.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${Es?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${cC.b.placed}u;`:""}\n\t${Es&&ks?function(ss){return Nk("vertexInputs.texAtlasIndices",fo(ss)).trim()}(ss):""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${ss.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${ts?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${ks?function(ss){return ss?Uo("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(ss.animated):""}\n\t${"single"===ss.texture&&ss.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,Gt.db)(wo)}\n\t${(0,Gt.F)(wo,ss.dirLightCount)}\n\t${os?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${ss.resting?"":Go}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${ks?yo(ss):""}\n\t${"single"===ss.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${ts?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${ss.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${os?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${MC}));\n\t${Xo(ss)?(0,Gt.pb)(us.d.WGSL):(0,Gt.T)(wo)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
      ps = new Set;
    ss.lighting && ps.add("BLOXD_LIGHTING");
    os && ps.add("BLOXD_TERRAIN_DIRECTIONAL");
    return vt(hs, new Map([...ps].map((ss => [ss, !0]))))
  }(ss, ts);
  if (!Xo(ss)) return ks;
  const os = Mo(ss, ks, Uo, Cs, ts);
  return "none" === ts ? os : `${os}${function(ss){const Cs="none"!==ss.texture&&ss.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${ss.resting?"":Go}\n\t${ss.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${Cs&&"atlas"===ss.texture?yo(ss):""}\n\t${Cs&&"single"===ss.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${Cs?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${cC.b.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(ss)}`
}
const ro = [{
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
  Zo = [{
    name: "vOpacityInfos",
    type: "vec2"
  }, {
    name: "opacityMatrix",
    type: "mat4"
  }],
  Qo = [{
    name: "vEmissiveInfos",
    type: "vec2"
  }, {
    name: "emissiveMatrix",
    type: "mat4"
  }];

function Jo(ss, Cs) {
  return `#if defined(${ss}) && ${ss}DIRECTUV == 0\nvarying v${Cs}UV: vec2f;\n#endif`
}

function Io(ss, Cs, ts) {
  return `#if defined(${ss}) && ${ss}DIRECTUV == 0\nif (uniforms.v${Cs}Infos.x==0.)\n{vertexOutputs.v${Cs}UV= (uniforms.${ts}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${Cs}UV= (uniforms.${ts}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
}

function Yo(ss, Cs, ts) {
  return `#ifdef ${ss}\n#if ${ss}DIRECTUV == 1\n#define v${Cs}UV vMainUV1\n#elif ${ss}DIRECTUV == 2\n#define v${Cs}UV vMainUV2\n#else\nvarying v${Cs}UV: vec2f;\n#endif\nvar ${ts}SamplerSampler: sampler;\nvar ${ts}Sampler: texture_2d<f32>;\n#endif`
}
const eo = {
    lights: 0,
    lightStride: 12,
    fogInfos: 96,
    fogColour: 100,
    outputHeight: 103,
    animTick: 104,
    timeMs: 105
  },
  No = 256,
  mo = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
  jo = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
  sE = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
  CE = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
  tE = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
  kE = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
  oE = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
  EE = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${jo}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${Jo("OPACITY","Opacity")}\n${Jo("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${oE}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${sE}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${Io("OPACITY","Opacity","opacity")}\n${Io("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${CE}\n#define CUSTOM_VERTEX_MAIN_END\n${tE}\n}\n`;
const PE = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${Yo("OPACITY","Opacity","opacity")}\n${Yo("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${oE}\n${kE}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((ss,Cs)=>function(ss){const Cs=`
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
  Cs
}.vLightDiffuse;\
n #define CUSTOM_LIGHT$ {
  ss
}
_COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
  Cs
}.vLightData, diffuse$ {
  ss
}.rgb, $ {
  Cs
}.vLightSpecular.rgb, diffuse$ {
  ss
}.a, glossiness);\
nshadow = 1.;\
naggShadow += shadow;\
nnumLights += 1.0;\
ndiffuseBase += info.diffuse * shadow;\
n #endif`}(Cs))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, OE = /^([gimus]+)!/, zE = new Set;

function hE(ss) {
  zE.has(ss) || (zE.add(ss), console.warn(`Lite: no place for plugin code at ${ss} in the standard shader: it is left out`))
}

function pE(ss, Cs) {
  let ts = ss;
  const ks = new Map;
  for (const [Es, Ps] of Cs) {
    var os;
    ks.set(Es, `${null!==(os=ks.get(Es))&&void 0!==os?os:""}${Ps}\n`)
  }
  for (const [Es, Ps] of ks) {
    if (!Es.startsWith("!")) {
      const ss = `#define ${Es}`;
      if (!ts.includes(ss)) {
        hE(Es);
        continue
      }
      ts = ts.replace(ss, (() => `\n${Ps}\n${ss}`));
      continue
    }
    let ss = Es.substring(1),
      Cs = "g";
    if (ss.startsWith("!")) Cs = "", ss = ss.substring(1);
    else {
      const ts = OE.exec(ss);
      ts && (Cs = ts[1], ss = ss.substring(Cs.length + 1))
    }
    const ks = new RegExp(ss, Cs.includes("g") ? Cs : `${Cs}g`);
    let os = ks.exec(ts);
    for (os || hE(Es); os;) {
      const ss = os,
        Cs = Ps.replace(/\$(\d+)/g, ((Cs, ts) => Number(ts) < ss.length ? ss[Number(ts)] : ""));
      ts = ts.substring(0, ss.index) + Cs + ts.substring(ss.index + ss[0].length), ks.lastIndex = ss.index + Cs.length, os = ks.exec(ts)
    }
  }
  return ts
}
const xE = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
  DE = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
  qE = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

function fE(ss) {
  const Cs = {
    attributes: [],
    varyings: [],
    uniforms: [],
    textures: [],
    samplers: new Set,
    body: ""
  };
  let ts = ss.replace(xE, ((ss, ts, ks, os, Es, Ps) => ("attribute" === ts ? Cs.attributes.push({
    name: Es,
    type: Ps
  }) : void 0 === ts ? Cs.varyings.push({
    name: Es,
    type: Ps,
    interpolation: TE(Ps, ks, os)
  }) : Cs.uniforms.push({
    name: Es,
    type: HE(Ps)
  }), "")));
  return ts = ts.replace(DE, ((ss, ts) => (Cs.samplers.add(ts), ""))), ts = ts.replace(qE, ((ss, ts, ks) => (Cs.textures.push({
    name: ts,
    type: ks
  }), ""))), Cs.body = ts, Cs
}

function HE(ss) {
  const Cs = ss.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
    ts = new Map([
      ["f32", "float"],
      ["vec2f", "vec2"],
      ["vec3f", "vec3"],
      ["vec4f", "vec4"],
      ["mat4x4f", "mat4"]
    ]).get(Cs);
  if (!ts) throw new Error(`Lite: unsupported uniform type ${ss}`);
  return ts
}

function TE(ss, Cs, ts) {
  return void 0 === Cs && void 0 === ts ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(ss.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === Cs ? "@interpolate(flat) " : `@interpolate(${null!==Cs&&void 0!==Cs?Cs:"perspective"}, ${null!==ts&&void 0!==ts?ts:"center"}) `
}

function ME(ss) {
  return SE({
    defines: ss.defines,
    vertex: pE(EE, ss.vertexCode),
    fragment: pE(PE, ss.fragmentCode),
    members: [...ro, ...ss.defines.has("OPACITY") ? Zo : [], ...ss.defines.has("EMISSIVE") ? Qo : [], ...ss.pluginUniforms],
    structName: "StandardUniforms"
  })
}

function wE(ss) {
  const Cs = ss.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
  if (Cs === ss) throw new Error("Lite: fragment main has no return");
  return Cs
}
const XE = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${jo}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${sE}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${CE}\n${tE}\n}\n`,
  AE = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${kE}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

function SE(ss) {
  const Cs = ss.defines,
    ts = fE(vt(ss.vertex, Cs)),
    ks = fE(vt(ss.fragment, Cs)),
    os = new Map;
  for (const Xs of [...ts.varyings, ...ks.varyings]) os.has(Xs.name) || os.set(Xs.name, Xs);
  const Es = [...os.values()].map(((ss, Cs) => `\t@location(${Cs}) ${ss.interpolation}${ss.name}: ${ss.type},`)),
    Ps = [...ss.members];
  for (const Xs of [...ts.uniforms, ...ks.uniforms]) Ps.some((ss => ss.name === Xs.name)) || Ps.push(Xs);
  const Os = Et(ss.structName, Ps),
    zs = [],
    hs = [];
  let ps = 1;
  const xs = new Set;
  for (const Xs of [...ts.textures, ...ks.textures]) {
    if (xs.has(Xs.name)) continue;
    xs.add(Xs.name);
    const ss = `${Xs.name}Sampler`,
      Cs = ps++,
      ts = ps++,
      ks = Xs.type.startsWith("texture_2d_array") ? "2d-array" : Xs.type.startsWith("texture_cube") ? "cube" : "2d";
    zs.push({
      name: Xs.name,
      binding: Cs,
      samplerBinding: ts,
      dimension: ks
    }), hs.push(`@group(2) @binding(${Cs}) var ${Xs.name}: ${Xs.type};`), hs.push(`@group(2) @binding(${ts}) var ${ss}: sampler;`)
  }
  for (const Xs of [...ts.samplers, ...ks.samplers])
    if (!xs.has(Xs.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${Xs} has no texture`);
  const Ds = [Vo, mo, Os.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${ss.structName};`, ...hs].join("\n"),
    qs = ts.attributes,
    fs = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...ts.attributes.map(((ss, Cs) => `\t@location(${Cs}) ${ss.name}: ${ss.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
    Hs = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...Es, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
    Ts = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...ks.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...Es, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", wC, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${MC}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
    Ms = ss => {
      for (const Cs of Os.stridedArrays) ss = ss.replace(new RegExp(`\\b${Cs}\\s*\\[(.*?)\\]`, "g"), `${Cs}[$1].el`);
      return ss
    };
  return {
    vertex: `${Ds}\n${fs}\n${Hs}\n${Ms(ts.body)}`,
    fragment: `diagnostic(off, derivative_uniformity);\n${Ds}\n${Ts}\n${wE((ws=Ms(ks.body),ws.includes("fragmentInputs.position")?ws.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):ws))}`,
    attributes: qs,
    material: Os,
    textures: zs
  };
  var ws
}
const uE = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
  nE = ss => ({
    name: ss,
    type: "vec3"
  }),
  vE = ss => ({
    name: ss,
    type: "float"
  }),
  lE = [nE("viewFrom"), vE("exposureScale"), nE("zenithOffset"), vE("fogOn"), nE("up"), vE("ditherOn"), nE("sun"), vE("turbidity"), nE("tint"), vE("rayleigh"), nE("sunDir"), vE("mieStrength"), nE("inScatterR"), vE("mieFocus"), nE("inScatterM"), vE("sunE"), nE("extinctionBeta"), vE("sunsetMix"), vE("mieScale"), vE("mieBase"), vE("mieSlope"), vE("sunDiscE"), vE("exposure")],
  VE = {
    name: "earthSkyStars",
    binding: 3,
    samplerBinding: 4,
    dimension: "cube"
  },
  GE = Et("EarthSkyUniforms", [...lE, vE("stars")]),
  aE = Et("EarthSkyUniforms", [...lE, ...Pt]),
  FE = "starsCovered",
  BE = "EARTH_SKY_GATE_OPEN",
  bE = Et("EarthSkyUniforms", [...lE, vE(FE), ...Pt]),
  cE = "cone",
  KE = {
    name: cE,
    type: "vec4",
    arraySize: 2
  },
  RE = Et("EarthSkyUniforms", [...lE, vE(FE), ...Pt, KE]),
  LE = Et("EarthSkyUniforms", [...lE, vE("stars"), KE]),
  [gE, UE, yE, WE] = ["input.position.x", "input.position.y", `sky.${cE}[0]`, `sky.${cE}[1]`],
  iE = `dot(${WE}.yzw, vec3f(${gE}, ${UE}, 1.0))`,
  rE = `${iE} * abs(${iE}) > ${gE} * (${yE}.x * ${gE} + ${yE}.y * ${UE} + ${yE}.w) + ${UE} * (${yE}.z * ${UE} + ${WE}.x) + 1.0`;

function ZE(ss) {
  return `${Vo}\n${mo}\n${ss.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`
}
const QE = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${uE.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
  JE = "const PI: f32 = 3.141592653589793238462643383279502884197169;",
  IE = Object.entries(ZC).map((ss => {
    let [Cs, ts] = ss;
    return `const TONE_${Cs}: f32 = ${ts};`
  })).join(" "),
  YE = "fn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}",
  dE = {
    name: "earthSkyLut",
    binding: 1,
    samplerBinding: 2,
    dimension: "2d"
  },
  eE = `@group(2) @binding(${dE.binding}) var earthSkyLut: texture_2d<f32>;\n@group(2) @binding(${dE.samplerBinding}) var earthSkyLutSampler: sampler;\n`;

function NE(ss, Cs) {
  return `\t// Preetham's optical length as a rational fit, within 0.05%\n\tlet opticalLength = ${IC};\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = ${ss};\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = ${Cs};\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n`
}

function mE() {
  const [ss, Cs] = jC;
  return `${GE.wgsl}\n@group(0) @binding(0) var<uniform> sky: EarthSkyUniforms;\n${JE}\n${IE}\n${YE}\n\nfn radiance(uv: vec2f) -> vec3f {\n\tlet cosZenith = uv.y * uv.y;\n${NE("clamp(1.0 - 2.0 * uv.x * uv.x, -0.999999, 0.999999)","0.0")}}\n\n@vertex\nfn vs(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {\n\treturn vec4f(f32(index & 1u) * 4.0 - 1.0, f32(index >> 1u) * 4.0 - 1.0, 0.0, 1.0);\n}\n\n@fragment\nfn fs(@builtin(position) texel: vec4f) -> @location(0) vec4f {\n\treturn vec4f(filmic(sky.exposureScale * radiance((texel.xy - 0.5) / vec2f(${ss-1}.0, ${Cs-1}.0))) * ${QC}, 1.0);\n}\n`
}
const jE = `@group(2) @binding(${VE.binding}) var earthSkyStarsCube: texture_cube<f32>;\n@group(2) @binding(${VE.samplerBinding}) var earthSkyStarsSampler: sampler;\n\n// The star field's brightness in a direction from the eye, as the stars' box drew it: 0 without stars\nfn earthSkyStars(direction: vec3f) -> f32 {\n\tif (sky.stars <= 0.0) { return 0.0; }\n\treturn textureSampleLevel(earthSkyStarsCube, earthSkyStarsSampler, direction, 0.0).r * sky.stars;\n}\n\n`,
  sP = `override ${BE}: bool = false;\nvar<private> bloxdSpStarsShown: f32 = 1.0;\nfn bloxdSetCloudCover(bloxdSpCover: f32) {\n\tbloxdSpStarsShown = 1.0 - bloxdSpCover;\n}\n`;

function CP(ss, Cs) {
  let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "1.0";
  return `\n${wC}\n${Cs?jE:""}${JE}\n${eE}const SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${IE}\n\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\n${YE}\n\n// It reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n${NE("dot(input.view, sky.sunDir)","smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta)")}}\n\n// Tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with sky.exposure.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${QC};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\n${tt("fogFactor","frame.vFogInfos")}\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n${ss}\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(skyColour + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n${"add"===Cs?"\t// The stars, unfogged, added as their box's blend added them\n\tcolour = vec4f(min(colour.rgb + earthSkyStars(input.worldPosition - sky.viewFrom), vec3f(1.0)), colour.a);\n":""}\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${MC}) { colour.a = ${ts}; }\n\treturn colour;\n}\n`
}

function tP(ss) {
  return `earthSky-sp${ss}`
}

function kP(ss) {
  let {
    stars: Cs = !0,
    cover: ts = !1
  } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  if (void 0 === ss) {
    const ss = ZE(GE),
      ts = Ct("sky", mC("sky", "input.worldPosition", "input.tint"), "let skyColour"),
      ks = [dE, VE];
    return {
      vertex: ss + QE,
      fragment: ss + CP(ts, Cs ? "add" : "read"),
      attributes: [],
      material: GE,
      textures: ks
    }
  }
  const ks = (0, gC.b)(ss, "sky"),
    os = ts ? RE : ks.stars ? bE : aE,
    Es = ZE(os),
    Ps = Mt("sky", {
      position: "input.worldPosition",
      direction: "normalize(input.worldPosition - sky.viewFrom)",
      screenPosition: "input.position.xy",
      tint: "input.tint",
      fogAlpha: "select(0.0, 1.0 - fogFactor(input.fogDistance), sky.fogOn != 0.0)"
    }),
    Os = `\tlet skyColour = ${ks.hooks.light}(${Ps}).colour;\n`,
    {
      scattering: zs,
      defaultLight: hs
    } = {
      scattering: NC(Ht),
      defaultLight: wt("sky", Ht, !0)
    },
    ps = ks.stars ? sP : "",
    xs = `${BE} && sky.${FE} != 0.0`,
    Ds = ts ? `(${xs}) || ${rE}` : xs,
    qs = ks.stars ? `select(1.0, clamp(bloxdSpStarsShown, 0.0, 1.0), ${Ds})` : "1.0";
  return {
    vertex: Es + QE,
    fragment: `${(0,LC.A)()}${zs}${hs}${ps}${ks.code}${Es}${CP(Os,null,qs)}`,
    attributes: [],
    material: os,
    textures: [dE]
  }
}

function oP() {
  let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
  const Cs = ss ? LE : GE,
    ts = ZE(Cs);
  return {
    vertex: ts + QE,
    fragment: ts + `${jE}@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\treturn vec4f(vec3f(earthSkyStars(input.worldPosition - sky.viewFrom)), ${ss?`select(1.0, 0.0, ${rE})`:"1.0"});\n}\n`,
    attributes: [],
    material: Cs,
    textures: [VE]
  }
}
const EP = {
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
class PP {
  constructor() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
  }
  reset() {
    this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
  }
  bind(ss, Cs, ts, ks, os) {
    ts !== this.pipeline && (ss.setPipeline(ts), this.pipeline = ts), ss.setBindGroup(1, ks, [os]);
    const Es = Cs.material.bindGroup;
    Es !== this.materialGroup && (ss.setBindGroup(2, Es), this.materialGroup = Es);
    const Ps = Cs.program.packGroup;
    Ps && Ps !== this.packGroup && (ss.setBindGroup(LC.e, Ps), this.packGroup = Ps);
    const {
      vertexBuffers: Os,
      vertexOffsets: zs
    } = this;
    for (let hs = 0; hs < Cs.vertexBuffers.length; hs++) Os[hs] === Cs.vertexBuffers[hs] && zs[hs] === Cs.vertexOffsets[hs] || (ss.setVertexBuffer(hs, Cs.vertexBuffers[hs], Cs.vertexOffsets[hs]), Os[hs] = Cs.vertexBuffers[hs], zs[hs] = Cs.vertexOffsets[hs]);
    Cs.indexBuffer && Cs.indexBuffer !== this.indexBuffer && (ss.setIndexBuffer(Cs.indexBuffer, Cs.indexFormat), this.indexBuffer = Cs.indexBuffer)
  }
}
class OP {
  constructor(ss, Cs, ts, ks) {
    this.modelMeshes = ss, this.kks = Cs, this.maker = ts, this.warnOnce = ks, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (ss, Cs) => {
      (Cs < -1 || Cs > 1) && this.warnOnce(`group:${Cs}`, `rendering group ${Cs} is not drawn`)
    }
  }
  clear() {
    this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
  }
  collect(ss) {
    this.collectGroup(ss, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(ss, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(ss, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.kks.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(zP), this.transparentDraws.sort(hP)
  }
  collectGroup(ss, Cs, ts, ks, os) {
    const Es = this.modelMeshes.group(Cs),
      Ps = this.kks.group(Cs),
      Os = 0 === Cs ? null === Ps || void 0 === Ps ? void 0 : Ps.opaque : void 0;
    this.collectList(ss, null === Es || void 0 === Es ? void 0 : Es.opaque, Os || null === Ps || void 0 === Ps ? void 0 : Ps.opaque, Cs, !1, ts, os), Os && (this.kks.drawn += this.maker.bundleDraws(ss, Os, Cs)), this.collectList(ss, null === Es || void 0 === Es ? void 0 : Es.alphaTest, void 0, Cs, !1, ts, os), this.collectList(ss, null === Es || void 0 === Es ? void 0 : Es.transparent, null === Ps || void 0 === Ps ? void 0 : Ps.transparent, Cs, !0, ks, os)
  }
  collectList(ss, Cs, ts, ks, os, Es, Ps) {
    var Os;
    const zs = Es.length;
    Cs && this.maker.pushDraws(ss, Cs.units, Cs.units.length, ks, os, Es, Cs.rows), ts && (this.kks.drawn += this.maker.pushDraws(ss, ts, ts.length, ks, os, Es));
    const hs = os ? null === (Os = this.modelMeshes.group(ks)) || void 0 === Os ? void 0 : Os.text : void 0;
    hs && this.maker.pushDraws(ss, hs.units, hs.units.length, ks, !0, Es, hs.rows), Ps && pP(Es, zs)
  }
}

function zP(ss, Cs) {
  return ss.program.id - Cs.program.id || ss.material.owner.uniqueId - Cs.material.owner.uniqueId
}

function hP(ss, Cs) {
  return ss.material.owner.uniqueId - Cs.material.owner.uniqueId
}

function pP(ss, Cs) {
  for (let ts = Cs + 1; ts < ss.length; ts++) {
    const ks = ss[ts];
    let os = ts - 1;
    for (; os >= Cs && hP(ss[os], ks) > 0; os--) ss[os + 1] = ss[os];
    ss[os + 1] = ks
  }
}
const xP = {};

function DP(ss) {
  return ss.hasThinInstances ? "thin" : ss.mps || ss._userInstancedBuffersStorage ? "instanced" : "none"
}

function qP(ss, Cs, ts) {
  return ss ? (ts._needUVs = !0, ss.optimizeUVAllocation && (0, Gs.J)(ss.matrix) ? (ts[`${Cs}DIRECTUV`] = ss.uvSet + 1, ts[`MAINUV${ss.uvSet+1}`] = !0) : ts[`${Cs}DIRECTUV`] = 0, !0) : (ts[`${Cs}DIRECTUV`] = 0, !1)
}

function fP(ss) {
  const Cs = new Map;
  for (const ts in ss) {
    if (95 === ts.charCodeAt(0)) continue;
    const ks = ss[ts],
      os = typeof ks;
    "number" === os || "string" === os ? Cs.set(ts, String(ks)) : ks && "function" !== os && Cs.set(ts, !0)
  }
  return Cs
}

function HP(ss) {
  let Cs = "";
  for (const [ts, ks] of ss) Cs += !0 === ks ? `${ts};` : `${ts}=${ks};`;
  return Cs
}

function TP(ss) {
  const Cs = {
    markAllAsDirty: () => {}
  };
  for (const {
      defines: ts
    }
    of ss.features)
    for (const ss in ts) Cs[ss] = ts[ss];
  return Cs
}

function MP(ss) {
  const Cs = ss.parts.geometry;
  return null !== Cs && void 0 !== Cs && Cs.live ? Cs : null
}

function wP(ss) {
  var Cs;
  return null !== (Cs = MP(ss)) && void 0 !== Cs ? Cs : xP
}
class XP {
  constructor(ss, Cs, ts) {
    let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
    this.resources = ss, this.warnOnce = Cs, this.programWithModel = ts, this.packFailed = ks, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
  }
  programFor(ss, Cs, ts, ks, os) {
    const Es = Cs.owner;
    let Ps = this.drawStates.get(Cs);
    if (!Ps) {
      const ss = Cs.parts.materials[Cs.range];
      if (!ss) return this.warnOnce("model", `${ts.name} on ${Es.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
      Ps = {
        defines: TP(ss),
        model: ss,
        modelVersion: -1,
        definesKey: "",
        program: null,
        instancing: os,
        groupId: ks,
        geometry: null,
        instanceLayout: null,
        definesBits: 0,
        packVariant: 0
      }, this.drawStates.set(Cs, Ps)
    }
    if (this.programCurrent(Ps, Cs, os, ks)) return Ps.program;
    const {
      model: Os
    } = Ps, zs = wP(Cs), hs = this.instanceLayout(Es, os), ps = this.definesBits(Es);
    if (!this.prepareModelDefines(ss, Es, Os, Ps.defines, ks, os)) return null;
    Ps.instancing = os, Ps.groupId = ks, Ps.modelVersion = Os.version, Ps.geometry = zs, Ps.instanceLayout = hs, Ps.definesBits = ps;
    const xs = HP(fP(Ps.defines));
    return xs === Ps.definesKey && Ps.packVariant === this.modelPackVariant && Ps.program && !this.packFailed(Ps.program) || (Ps.definesKey = xs, Ps.packVariant = this.modelPackVariant, Ps.program = this.programWithModel(Os, Ps.defines, xs)), Ps.program
  }
  programCurrent(ss, Cs, ts, ks) {
    return null !== ss.program && !this.packFailed(ss.program) && ss.instancing === ts && ss.groupId === ks && this.definesHold(ss, Cs, ts)
  }
  definesHold(ss, Cs, ts) {
    return ss.modelVersion === ss.model.version && ss.geometry === wP(Cs) && ss.instanceLayout === this.instanceLayout(Cs.owner, ts) && ss.definesBits === this.definesBits(Cs.owner) && ss.packVariant === this.modelPackVariant
  }
  modelPackKind(ss) {
    var Cs;
    return 0 === this.modelPackVariant ? null : null !== (Cs = (0, ls.z)(ss, vs.g.name)) && void 0 !== Cs && Cs.active ? "placed" : ss.item ? "item" : ss.lifeform ? "lifeform" : ss.box ? "box" : null
  }
  instanceLayout(ss, Cs) {
    var ts, ks, os;
    return "thin" === Cs ? null !== (os = this.resources.Rts.get(ss)) && void 0 !== os ? os : null : "instanced" === Cs && null !== (ts = null === (ks = ss._userInstancedBuffersStorage) || void 0 === ks ? void 0 : ks.interleavedKinds) && void 0 !== ts ? ts : null
  }
  definesBits(ss) {
    const Cs = this.view;
    return (ss.visibility < 1 ? 1 : 0) | (ss.hasVertexAlpha ? 2 : 0) | (ss.applyFog ? 4 : 0) | (ss.useVertexColors ? 8 : 0) | (ss.nonUniformScaling ? 16 : 0) | (Cs.fogEnabled && 0 !== Cs.fogMode ? 32 : 0) | (Cs.lightsEnabled ? 64 : 0) | Cs.lightCount << 7
  }
  prepareLightDefines(ss, Cs, ts) {
    let ks = 0;
    if (this.view.lightsEnabled && !Cs) {
      const Cs = Math.min(ts, 4);
      for (; ks < this.view.lightCount && (ss[`LIGHT${ks}`] = !0, ss[`LITE_LIGHT${ks}_SLOT`] = ks, ks++, ss._needNormals = !0, ks !== Cs););
    }
    for (let os = ks; os < 4; os++) ss[`LIGHT${os}`] = !1, ss[`LITE_LIGHT${os}_SLOT`] = void 0
  }
  prepareModelDefines(ss, Cs, ts, ks, os, Es) {
    const {
      features: Ps
    } = ts;
    ks._needNormals = !1, ks._needUVs = !1;
    const Os = this.view;
    this.prepareLightDefines(ks, ts.disableLighting, ts.maxSimultaneousLights), ks.MAINUV1 = !1, ks.MAINUV2 = !1;
    const zs = ts.diffuseTexture;
    zs ? (ks._needUVs = !0, ks.DIFFUSE = !0, zs.optimizeUVAllocation && (0, Gs.J)(zs.matrix) ? (ks.DIFFUSEDIRECTUV = zs.uvSet + 1, ks[`MAINUV${zs.uvSet+1}`] = !0) : ks.DIFFUSEDIRECTUV = 0, zs.uvSet > 1 && this.warnOnce(`uvset:${ts.name}`, `${ts.name} samples UV set ${zs.uvSet+1}, which is not supported`)) : (ks.DIFFUSE = !1, ks.DIFFUSEDIRECTUV = 0);
    const hs = ts.opacityTexture,
      ps = ts.emissiveTexture;
    ks.OPACITY = qP(hs, "OPACITY", ks), ks.OPACITYRGB = null !== hs && hs.getAlphaFromRGB, ks.EMISSIVE = qP(ps, "EMISSIVE", ks), (hs && hs.uvSet > 1 || ps && ps.uvSet > 1) && this.warnOnce(`uvset:${ts.name}`, `${ts.name} samples a UV set past 2, which is not supported`);
    const xs = ts.reflectionTexture,
      Ds = null !== xs;
    if (Ds) {
      if (!this.resources.boundTexture(xs)) return !1;
      ks._needNormals = !0
    }
    ks.REFLECTION = Ds, ks.REFLECTIONMAP_3D = Ds, ks.REFLECTIONMAP_SKYBOX = Ds, ks.REFLECTIONMAP_OPPOSITEZ = Ds && (ss.useRightHandedSystem ? !xs.invertZ : xs.invertZ), ks.ROUGHNESS = Ds && ts.roughness > 0, ks.REFLECTIONOVERALPHA = Ds && ts.useReflectionOverAlpha, ks.LITE_REFLECTION_LUMINANCE = Ds && "cube" === xs.source.kind && xs.source.luminance, (Cs.skeleton || Cs.morphTargetManager) && this.warnOnce(`skin:${Cs.name}`, `${Cs.name} has bones or morph targets, which are not supported`), ks.FOG = ts.fogEnabled && Cs.applyFog && Os.fogEnabled && 0 !== Os.fogMode, ks.NONUNIFORMSCALING = Cs.nonUniformScaling;
    const {
      visibility: qs,
      hasVertexAlpha: fs
    } = Cs;
    ks.ALPHATEST = (0, ls.db)(ts, qs, fs), ks.ALPHAFROMDIFFUSE = (0, ls.sb)(ts), ks.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== ts.transparencyMode, ks.ALPHABLEND = null === ts.transparencyMode || (0, ls.$)(ts, qs, fs), ks.PREMULTIPLYALPHA = 7 === ts.alphaMode || 8 === ts.alphaMode, ks.EMISSIVEASILLUMINATION = ts.useEmissiveAsIllumination, ks.LINKEMISSIVEWITHDIFFUSE = ts.linkEmissiveWithDiffuse, ks.TWOSIDEDLIGHTING = !ts.backFaceCulling && ts.twoSidedLighting, ks.INSTANCES = "none" !== Es, ks.THIN_INSTANCES = "thin" === Es, ks.LITE_FRONT_LAYER = os >= 1;
    for (const {
        feature: ns,
        state: vs,
        active: ls
      }
      of Ps) {
      var Hs, Ts;
      if (ls) null === (Hs = (Ts = (0, RC.i)(ns)).prepareDefinesBeforeAttributes) || void 0 === Hs || Hs.call(Ts, vs, ks, ss, Cs)
    }
    this.modelPackKind(ts) && (ks._needNormals = !0), ks.NORMAL = ks._needNormals && Cs.isVerticesDataPresent("normal"), ks.UV1 = ks._needUVs && Cs.isVerticesDataPresent("uv"), ks.UV2 = ks._needUVs && Cs.isVerticesDataPresent("uv2");
    const Ms = Cs.useVertexColors && Cs.isVerticesDataPresent("color");
    ks.VERTEXCOLOR = Ms, ks.VERTEXALPHA = Cs.hasVertexAlpha && Ms, ks.INSTANCESCOLOR = "none" !== Es && Cs.isVerticesDataPresent("instanceColor");
    for (const {
        feature: ns,
        state: vs,
        active: ls
      }
      of Ps) {
      var ws, Xs;
      if (ls) null === (ws = (Xs = (0, RC.i)(ns)).prepareDefines) || void 0 === ws || ws.call(Xs, vs, ks, ss, Cs, ts)
    }
    const As = ss.zH();
    for (const {
        feature: ns,
        state: vs,
        active: ls
      }
      of Ps) {
      var Ss, us;
      if (ls && !1 === (null === (Ss = (us = (0, RC.i)(ns)).isReadyForSubMesh) || void 0 === Ss ? void 0 : Ss.call(us, vs, ks, ss, As))) return !1
    }
    return !0
  }
}

function AP(ss, Cs, ts) {
  return ss.codeVersion !== Cs.version && function(ss, Cs) {
    const ts = [],
      ks = [];
    for (const {
        feature: Ds,
        state: qs,
        active: fs
      }
      of Cs.features) {
      var os, Es, Ps, Os;
      if (fs) SP(null === (os = (Es = (0, RC.i)(Ds)).getCustomCode) || void 0 === os ? void 0 : os.call(Es, qs, "vertex", us.d.WGSL), ts), SP(null === (Ps = (Os = (0, RC.i)(Ds)).getCustomCode) || void 0 === Ps ? void 0 : Ps.call(Os, qs, "fragment", us.d.WGSL), ks)
    }
    const zs = [];
    for (const {
        feature: Ds,
        state: qs
      }
      of Cs.features) {
      var hs, ps;
      const ss = null === (hs = (ps = (0, RC.i)(Ds)).getUniforms) || void 0 === hs ? void 0 : hs.call(ps, qs, us.d.WGSL);
      for (const Cs of null !== (xs = null === ss || void 0 === ss ? void 0 : ss.ubo) && void 0 !== xs ? xs : []) {
        var xs;
        Cs.size && Cs.type && zs.push({
          name: Cs.name,
          type: Cs.type,
          arraySize: Cs.arraySize
        })
      }
    }
    ss.vertexCode = ts, ss.fragmentCode = ks, ss.pluginUniforms = zs, ss.codeKey = JSON.stringify([ts, ks, zs]), ss.codeVersion = Cs.version
  }(ss, Cs), `${ts}#${ss.codeKey}`
}

function SP(ss, Cs) {
  if (ss)
    for (const ts in ss) ss[ts] && Cs.push([ts, ss[ts]])
}
const uP = new Map([
  [512, "never"],
  [513, "greater"],
  [514, "equal"],
  [515, "greater-equal"],
  [516, "less"],
  [517, "not-equal"],
  [518, "less-equal"],
  [519, "always"]
]);
class nP {
  constructor(ss) {
    this.warnOnce = ss, this.states = new Map
  }
  renderState(ss, Cs, ts, ks) {
    var os;
    let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
      Ps = null !== (os = ss.sideOrientation) && void 0 !== os ? os : Cs.sideOrientation;
    Cs._getWorldMatrixDeterminant() < 0 && (Ps = 0 === Ps ? 1 : 0);
    const Os = "triangle-list" === Es,
      zs = ts ? ss.alphaMode : 0,
      hs = (!ts || (0 === zs || ss.forceDepthWrite)) && !ss.disableDepthWrite,
      ps = Os && ss.backFaceCulling ? ss.cullBackFaces ? "back" : "front" : "none",
      xs = Os && 0 !== Ps ? "ccw" : "cw",
      Ds = ss.depthFunction,
      qs = Os ? ss.zOffset : 0,
      fs = Os ? ss.zOffsetUnits : 0,
      Hs = !ss.disableColorWrite;
    return ks && ks.alphaMode === zs && ks.depthWrite === hs && ks.depthFunction === Ds && ks.cullMode === ps && ks.frontFace === xs && ks.zOffset === qs && ks.zOffsetUnits === fs && ks.colourWrite === Hs && ks.topology === Es ? ks : this.stateFor(zs, hs, Ds, ps, xs, qs, fs, Hs, Es)
  }
  stateFor(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
    const hs = `${ss}|${Cs}|${ts}|${ks}|${os}|${Es}|${Ps}|${Os}|${zs}`;
    let ps = this.states.get(hs);
    if (!ps) {
      var xs;
      const Ds = ss ? OC(ss) : null;
      ss && !Ds && this.warnOnce(`alpha:${ss}`, `alpha mode ${ss} is not supported`), ps = {
        key: hs,
        alphaMode: ss,
        depthFunction: ts,
        zOffset: Es,
        zOffsetUnits: Ps,
        topology: zs,
        blend: Ds,
        depthWrite: Cs,
        depthCompare: ts && null !== (xs = uP.get(ts)) && void 0 !== xs ? xs : null,
        cullMode: ks,
        frontFace: os,
        depthBias: -Ps,
        depthBiasSlopeScale: -Es,
        colourWrite: Os
      }, this.states.set(hs, ps)
    }
    return ps
  }
}
var vP = ts(40409);

function lP(ss) {
  if (!ss.frozen) return -1;
  let Cs = ss.version;
  for (const {
      feature: ts,
      state: ks,
      active: os
    }
    of ss.features) {
    if (!os || !ts.bind) continue;
    const ss = (0, RC.i)(ts).uniformsVersion;
    if (!ss) return -1;
    Cs += ss(ks)
  }
  return Cs
}
class VP {
  constructor(ss, Cs, ts) {
    this.slots = ss, this.data = Cs, this.textures = ts, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
  }
  updateFloat(ss, Cs) {
    this.write4(ss, Cs, 0, 0, 0, 1)
  }
  updateFloat2(ss, Cs, ts) {
    this.write4(ss, Cs, ts, 0, 0, 2)
  }
  updateFloat3(ss, Cs, ts, ks) {
    this.write4(ss, Cs, ts, ks, 0, 3)
  }
  updateFloat4(ss, Cs, ts, ks, os) {
    this.write4(ss, Cs, ts, ks, os, 4)
  }
  updateVector3(ss, Cs) {
    this.write4(ss, Cs.x, Cs.y, Cs.z, 0, 3)
  }
  updateVector4(ss, Cs) {
    this.write4(ss, Cs.x, Cs.y, Cs.z, Cs.w, 4)
  }
  updateColor3(ss, Cs) {
    this.write4(ss, Cs.r, Cs.g, Cs.b, 0, 3)
  }
  updateColor4(ss, Cs, ts) {
    this.write4(ss, Cs.r, Cs.g, Cs.b, ts, 4)
  }
  updateFloatsFrom(ss, Cs, ts, ks) {
    const os = this.slots.get(ss);
    if (!os) return;
    const Es = this.data,
      Ps = os.offset;
    for (let Os = 0; Os < ks; Os++) Es[Ps + Os] = Cs[ts + Os]
  }
  updateFloat3TimesFloats(ss, Cs, ts, ks) {
    const os = this.slots.get(ss);
    if (!os) return;
    const Es = this.data,
      Ps = os.offset;
    Es[Ps] = Cs[ts] * ks[0], Es[Ps + 1] = Cs[ts + 1] * ks[1], Es[Ps + 2] = Cs[ts + 2] * ks[2]
  }
  Hks(ss, Cs) {
    const ts = this.slots.get(ss);
    ts && this.data.set(Cs.m, ts.offset)
  }
  updateMatrixFloats(ss, Cs) {
    const ts = this.slots.get(ss);
    ts && this.data.set(Cs, ts.offset)
  }
  updateFloatArray(ss, Cs) {
    const ts = this.slots.get(ss);
    if (!ts) return;
    if (!ts.arraySize || ts.stride === ts.floats) return void this.data.set(Cs, ts.offset);
    const ks = Math.min(Cs.length, ts.floats * ts.arraySize);
    for (let os = 0; os < ks; os++) this.data[ts.offset + Math.floor(os / ts.floats) * ts.stride + os % ts.floats] = Cs[os]
  }
  updateArray(ss, Cs) {
    this.updateFloatArray(ss, Cs)
  }
  setTexture(ss, Cs) {
    this.textures.set(ss, Cs), this.expected.delete(ss)
  }
  expectTexture(ss) {
    this.textures.set(ss, null), this.expected.add(ss)
  }
  write4(ss, Cs, ts, ks, os, Es) {
    const Ps = this.slots.get(ss);
    if (!Ps) return;
    const Os = this.data,
      zs = Ps.offset;
    Os[zs] = Cs, Es > 1 && (Os[zs + 1] = ts), Es > 2 && (Os[zs + 2] = ks), Es > 3 && (Os[zs + 3] = os)
  }
}

function GP(ss, Cs) {
  const ts = eo,
    ks = vP.l,
    os = ss.lights,
    Es = Math.min(ss.lightCount, 8);
  for (let Ps = 0; Ps < Es; Ps++) {
    const ss = ts.lights + Ps * ts.lightStride,
      Es = Ps * vP.d;
    Cs[ss] = os[Es + ks.vector], Cs[ss + 1] = os[Es + ks.vector + 1], Cs[ss + 2] = os[Es + ks.vector + 2], Cs[ss + 3] = os[Es + ks.kind] === vP.h.directional ? 1 : 0, Cs[ss + 4] = os[Es + ks.diffuse], Cs[ss + 5] = os[Es + ks.diffuse + 1], Cs[ss + 6] = os[Es + ks.diffuse + 2], Cs[ss + 7] = os[Es + ks.range], Cs[ss + 8] = os[Es + ks.specular], Cs[ss + 9] = os[Es + ks.specular + 1], Cs[ss + 10] = os[Es + ks.specular + 2], Cs[ss + 11] = os[Es + ks.range]
  }
  Cs[ts.fogInfos] = ss.fogMode, Cs[ts.fogInfos + 1] = ss.fogStart, Cs[ts.fogInfos + 2] = ss.fogEnd, Cs[ts.fogInfos + 3] = ss.fogDensity, Cs[ts.fogColour] = ss.fogColour[0], Cs[ts.fogColour + 1] = ss.fogColour[1], Cs[ts.fogColour + 2] = ss.fogColour[2], Cs[ts.outputHeight] = ss.renderHeight, Cs[ts.animTick] = ss.animTick, Cs[ts.timeMs] = ss.timeMs
}
class aP {
  constructor(ss) {
    this.instancesOf = ss
  }
  refreshModelUniforms(ss, Cs, ts, ks) {
    const os = lP(ts);
    if (os >= 0 && os === Cs.heldVersion && Cs.textures.get("diffuseSampler") === ts.diffuseTexture && Cs.textures.get("reflectionCubeSampler") === ts.reflectionTexture && Cs.textures.get("opacitySampler") === ts.opacityTexture && Cs.textures.get("emissiveSampler") === ts.emissiveTexture) return !0;
    if (os < 0)
      for (const Es of this.instancesOf(ts)) Es.heldVersion = -1;
    return this.writeModelUniforms(ss, Cs, ts, ks), Cs.heldVersion = os, !1
  }
  writeModelUniforms(ss, Cs, ts, ks) {
    const {
      ubo: os
    } = Cs, Es = ts.diffuseTexture, Ps = ts.diffuseColor;
    os.updateFloat4("vDiffuseColor", Ps[0], Ps[1], Ps[2], ts.alpha), Es && (os.updateFloat2("vDiffuseInfos", Es.uvSet, Es.level), os.updateMatrixFloats("diffuseMatrix", Es.matrix)), os.updateFloat("alphaCutOff", ts.alphaCutOff), os.updateFloatsFrom("vEmissiveColor", ts.emissiveColor, 0, 3), os.updateFloat3TimesFloats("vAmbientColor", ks.ambientColour, 0, ts.ambientColor);
    const Os = ts.specularColor;
    os.updateFloat4("vSpecularColor", Os[0], Os[1], Os[2], ts.specularPower), os.setTexture("diffuseSampler", Es);
    const zs = ts.opacityTexture;
    zs && (os.updateFloat2("vOpacityInfos", zs.uvSet, zs.level), os.updateMatrixFloats("opacityMatrix", zs.matrix)), os.setTexture("opacitySampler", zs);
    const hs = ts.emissiveTexture;
    hs && (os.updateFloat2("vEmissiveInfos", hs.uvSet, hs.level), os.updateMatrixFloats("emissiveMatrix", hs.matrix)), os.setTexture("emissiveSampler", hs);
    const ps = ts.reflectionTexture;
    ps && os.updateMatrixFloats("reflectionMatrix", ps.matrix), os.updateFloat2("vReflectionInfos", ps ? ps.level * ss.iblIntensity : 0, ts.roughness), os.setTexture("reflectionCubeSampler", ps);
    const xs = ss.zH();
    for (const {
        feature: fs,
        state: Hs,
        active: Ts
      }
      of ts.features) {
      var Ds, qs;
      if (Ts) null === (Ds = (qs = (0, RC.i)(fs)).bind) || void 0 === Ds || Ds.call(qs, Hs, os, ss, xs)
    }
  }
}

function FP(ss) {
  const Cs = ss.replace(/\s+/g, "");
  return /u32|^vec\du$/.test(Cs) ? "u32" : /i32|^vec\di$/.test(Cs) ? "i32" : "f32"
}

function BP(ss, Cs) {
  const ts = ss.getSize(),
    ks = FP(Cs),
    os = ss => 4 === ts ? `${ss}x4` : 2 === ts ? `${ss}x2` : null;
  if ("f32" === ks) {
    if (5126 === ss.type) return 1 === ts ? "float32" : ts >= 2 && ts <= 4 ? `float32x${ts}` : null;
    if (!ss.normalized) return null;
    switch (ss.type) {
      case 5121:
        return os("unorm8");
      case 5120:
        return os("snorm8");
      case 5123:
        return os("unorm16");
      case 5122:
        return os("snorm16")
    }
    return null
  }
  const Es = "u32" === ks ? "uint" : "sint";
  switch (ss.type) {
    case 5125:
    case 5124:
      return 1 === ts ? `${Es}32` : ts <= 4 ? `${Es}32x${ts}` : null;
    case 5121:
    case 5120:
      return os(`${Es}8`);
    case 5123:
    case 5122:
      return os(`${Es}16`)
  }
  return null
}

function bP(ss) {
  var Cs;
  const ts = /(8|16|32)(?:x(\d))?$/.exec(ss);
  return ts ? Number(ts[1]) / 8 * Number(null !== (Cs = ts[2]) && void 0 !== Cs ? Cs : 1) : 4
}
class cP {
  constructor(ss, Cs, ts) {
    this.resources = ss, this.limits = Cs, this.warnOnce = ts, this.layouts = new Map
  }
  resolveInputs(ss, Cs, ts, ks) {
    const os = [],
      Es = ts.program.attributes,
      Ps = [];
    for (let ps = 0; ps < Es.length; ps++) {
      const ts = Es[ps],
        Os = ts.optional ? null : this.resources.vertexInput(ss, ts.name, ks);
      if (!Os) {
        const ss = FP(ts.type),
          Cs = "u32" === ss ? "uint32x4" : "i32" === ss ? "sint32x4" : "float32x4";
        Ps.push(null);
        const ks = os.find((ss => null === ss.data));
        ks ? ks.attributes.push({
          shaderLocation: ps,
          offset: 0,
          format: Cs
        }) : os.push({
          data: null,
          base: 0,
          stride: 0,
          step: "vertex",
          attributes: [{
            shaderLocation: ps,
            offset: 0,
            format: Cs
          }]
        });
        continue
      }
      const zs = Os.getBuffer();
      Ps.push(Os);
      const hs = BP(Os, ts.type);
      if (!hs) return this.warnOnce(`format:${Cs}:${ts.name}`, `${Cs}'s ${ts.name} (type ${Os.type}, size ${Os.getSize()}) has no WebGPU vertex format`), null;
      const xs = Os.getIsInstanced() ? "instance" : "vertex",
        Ds = Os.byteStride,
        qs = bP(hs),
        fs = os.find((ss => ss.data === zs && ss.stride === Ds && ss.step === xs && Os.byteOffset >= ss.base && Os.byteOffset - ss.base + qs <= Ds));
      fs ? fs.attributes.push({
        shaderLocation: ps,
        offset: Os.byteOffset - fs.base,
        format: hs
      }) : os.push({
        data: zs,
        base: Os.byteOffset,
        stride: Ds,
        step: xs,
        attributes: [{
          shaderLocation: ps,
          offset: 0,
          format: hs
        }]
      })
    }
    if (os.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${Cs}`, `${Cs} needs ${os.length} vertex buffers`), null;
    let Os = "";
    for (const ps of os) {
      Os += `${ps.stride}${"instance"===ps.step?"i":"v"}`;
      for (const ss of ps.attributes) Os += `,${ss.shaderLocation}:${ss.offset}:${ss.format}`;
      Os += ";"
    }
    let zs = this.layouts.get(Os);
    zs || (zs = {
      key: Os,
      buffers: os.map((ss => ({
        arrayStride: ss.stride,
        stepMode: ss.step,
        attributes: ss.attributes
      }))),
      instanceEnds: os.map((ss => {
        let Cs = -1;
        if ("instance" === ss.step)
          for (const ts of ss.attributes) Cs = Math.max(Cs, ts.offset + bP(ts.format));
        return Cs
      }))
    }, this.layouts.set(Os, zs));
    const hs = os.map((ss => ss.base));
    return {
      program: ts,
      sources: Ps,
      layout: zs,
      slotData: os.map((ss => ss.data)),
      HJ: hs,
      buffers: [],
      offsets: hs,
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

function KP(ss, Cs, ts, ks) {
  const os = Cs.program.program.attributes;
  for (let Es = 0; Es < os.length; Es++) {
    if ((os[Es].optional ? null : ts.vertexInput(ss, os[Es].name, ks)) !== Cs.sources[Es]) return !1
  }
  return !0
}
var RP = ts(40163);
const LP = new RP.pH,
  gP = new RP.pH,
  UP = new RP.Quaternion,
  yP = new Float64Array(3),
  WP = new class {
    constructor() {
      this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
    }
  },
  iP = new WeakMap,
  rP = new Float64Array(16);

function ZP(ss, Cs, ts) {
  var ks;
  const os = ts.worldMatrix;
  ss.updateFloat3("viewFrom", os[12], os[13], os[14]), ss.updateFloatsFrom("zenithOffset", Cs.cameraOffset, 0, 3), ss.updateFloatsFrom("up", Cs.up, 0, 3), Cs.luminance > 0 && iP.set(Cs, Cs.luminance);
  const Es = null !== (ks = iP.get(Cs)) && void 0 !== ks ? ks : 0;
  var Ps;
  ss.updateFloat("exposure", Es), ss.updateFloat("exposureScale", Es > 0 ? (Ps = Es, Math.log2(2 / Math.pow(Ps, 4))) : 0), ss.updateFloat("turbidity", Cs.turbidity), ss.updateFloat("rayleigh", Cs.rayleigh), ss.updateFloat("mieStrength", Cs.mieCoefficient), ss.updateFloat("mieFocus", Cs.mieDirectionalG), ss.updateFloatsFrom("tint", Cs.tint, 0, 3), ss.updateFloat("fogOn", Cs.fog && ts.fogEnabled && 0 !== ts.fogMode ? 1 : 0), ss.updateFloat("ditherOn", Cs.dithering ? 1 : 0);
  const Os = Cs.sunPosition;
  if (LP.set(Os[0], Os[1], Os[2]), !Cs.useSunPosition) {
    const ss = Math.PI * (Cs.inclination - .5),
      ts = 2 * Math.PI * (Cs.azimuth - .5);
    LP.set(Cs.distance * Math.cos(ts) * Math.cos(ss), Cs.distance * Math.sin(-ss), Cs.distance * Math.sin(ts) * Math.cos(ss)), RP.Quaternion.FromUnitVectorsToRef(RP.pH.UpReadOnly, gP.set(Cs.up[0], Cs.up[1], Cs.up[2]), UP), LP.rotateByQuaternionToRef(UP, LP)
  }
  ss.updateVector3("sun", LP), yP[0] = LP.x, yP[1] = LP.y, yP[2] = LP.z;
  const zs = rC(Cs, yP, WP);
  ss.updateFloatsFrom("sunDir", zs.sunDir, 0, 3), ss.updateFloat("sunE", zs.sunE), ss.updateFloatsFrom("inScatterR", zs.inScatterR, 0, 3), ss.updateFloatsFrom("inScatterM", zs.inScatterM, 0, 3), ss.updateFloatsFrom("extinctionBeta", zs.extinctionBeta, 0, 3), ss.updateFloat("sunsetMix", zs.sunsetMix), ss.updateFloat("sunDiscE", zs.sunDiscE), ss.updateFloat("mieScale", zs.mieScale), ss.updateFloat("mieBase", zs.mieBase), ss.updateFloat("mieSlope", zs.mieSlope)
}

function QP(ss, Cs) {
  const ts = Cs.fogEnabled && 0 !== Cs.fogMode ? 1 : 0,
    ks = Cs.fogColour;
  ss.updateFloat3("fogColour", ks[0] * ts, ks[1] * ts, ks[2] * ts), ss.updateFloatsFrom("skyLightColour", Cs.skyLightColour, 0, 3), ss.updateFloatsFrom("ambientLightColour", Cs.ambientLightColour, 0, 3);
  const os = Cs.IEs;
  ss.updateFloat("sunOpacity", os[0]), ss.updateFloat("moonOpacity", os[1]), ss.updateFloat("starOpacity", os[2])
}

function JP(ss, Cs) {
  const ts = rP;
  ts[0] = Cs.far, ts[5] = Cs.far, ts[10] = Cs.far, ts[15] = 1;
  const ks = ss.infiniteDistance;
  for (let os = 0; os < 3; os++) ts[12 + os] = ss.position[os] + (ks ? Cs.worldMatrix[12 + os] : 0);
  return rP
}
var IP;
const YP = "earth-sky-lut",
  dP = new WeakMap;

function eP(ss) {
  let Cs = dP.get(ss);
  if (!Cs) {
    const ts = GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING;
    Cs = {
      view: ss.createTexture({
        label: YP,
        size: [...jC],
        format: "rgba16float",
        usage: ts
      }).createView(),
      sampler: ss.createSampler({
        label: YP,
        magFilter: "linear",
        minFilter: "linear"
      })
    }, dP.set(ss, Cs)
  }
  return Cs
}

function NP() {
  const {
    lookup: ss,
    lookupSampler: Cs
  } = LC.p, ts = GPUShaderStage.FRAGMENT;
  return [{
    binding: ss,
    visibility: ts,
    texture: {
      sampleType: "float"
    }
  }, {
    binding: Cs,
    visibility: ts,
    sampler: {
      type: "filtering"
    }
  }]
}

function mP(ss) {
  const {
    view: Cs,
    sampler: ts
  } = eP(ss), {
    lookup: ks,
    lookupSampler: os
  } = LC.p;
  return [{
    binding: ks,
    resource: Cs
  }, {
    binding: os,
    resource: ts
  }]
}
const jP = [...new Set((null !== (IP = mE().match(/\bsky\.\w+/g)) && void 0 !== IP ? IP : []).map((ss => ss.slice(4))))].map((ss => GE.slots.get(ss)));
class sO {
  constructor(ss, Cs) {
    this.device = ss, this.handle = {}, this.drawn = new Float32Array(GE.floats).fill(Number.NaN), this.target = void 0, this.layout = void 0, this.groups = new WeakMap, this.pipeline = null, this.building = !1, this.pending = null;
    const ts = eP(ss);
    this.target = ts.view, Cs.bindEngineTexture(this.handle, ts), this.layout = ss.createBindGroupLayout({
      label: YP,
      entries: [{
        binding: 0,
        visibility: GPUShaderStage.FRAGMENT,
        buffer: {
          type: "uniform"
        }
      }]
    })
  }
  update(ss, Cs) {
    if (!this.pipeline) return void this.build();
    const {
      drawn: ts
    } = this;
    if (jP.every((Cs => {
        let {
          offset: ks,
          floats: os
        } = Cs;
        for (let Es = ks; Es < ks + os; Es++)
          if (ss[Es] !== ts[Es]) return !1;
        return !0
      }))) return;
    let ks = this.groups.get(Cs);
    ks || (ks = this.device.createBindGroup({
      label: YP,
      layout: this.layout,
      entries: [{
        binding: 0,
        resource: {
          buffer: Cs
        }
      }]
    }), this.groups.set(Cs, ks)), this.pending = {
      data: ss,
      group: ks
    }
  }
  encode(ss) {
    const {
      pending: Cs,
      pipeline: ts
    } = this;
    if (!Cs || !ts) return;
    this.pending = null, this.drawn.set(Cs.data.subarray(0, this.drawn.length));
    const ks = ss.beginRenderPass({
      label: YP,
      colorAttachments: [{
        view: this.target,
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    ks.setPipeline(ts), ks.setBindGroup(0, Cs.group), ks.draw(3), ks.end()
  }
  build() {
    if (this.building) return;
    this.building = !0;
    const ss = this.device.createShaderModule({
      label: YP,
      code: mE()
    });
    this.device.createRenderPipelineAsync({
      label: YP,
      layout: this.device.createPipelineLayout({
        label: YP,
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
      console.error("Lite: the Earth sky's scattering lookup failed to build, so the sky scatters per pixel", ss), DC(this.device, "mesh", YP, ss)
    }))
  }
}
var CO = ts(40581),
  tO = ts(40451);
const kO = new Float64Array(9),
  oO = new Float64Array(3),
  EO = new Float64Array(4);

function PO(ss, Cs) {
  return kO[3 * ss] * kO[3 * Cs] + kO[3 * ss + 1] * kO[3 * Cs + 1] + kO[3 * ss + 2] * kO[3 * Cs + 2]
}

function OO(ss, Cs, ts) {
  return oO[ss] * oO[Cs] - PO(ss, Cs) / ts
}

function zO(ss, Cs, ts, ks, os) {
  const Es = Math.sqrt(Cs * Cs - ss * ts),
    Ps = Math.floor((Cs - Es) / ts) - 2,
    Os = Math.ceil((Cs + Es) / ts) + 2,
    zs = ts > 0 && Ps <= Os;
  EO[os] = zs ? Math.min(Math.max(Ps, 0), ks) : 0, EO[os + 1] = zs ? Math.min(Math.max(Os, 0), ks) : ks
}

function hO(ss, Cs, ts, ks, os, Es) {
  ss[4 * Cs] = ts, ss[4 * Cs + 1] = ks, ss[4 * Cs + 2] = os, ss[4 * Cs + 3] = Es
}

function pO(ss, Cs, ts, ks, os) {
  const Es = Cs;
  if (Es[1] || Es[3] || Es[4] || Es[7] || Es[12] || Es[13] || Es[15] || !(Es[0] && Es[5] && Es[11] && ks > 0 && os > 0)) return !1;
  const Ps = 1 / Es[11],
    Os = 2 / (Es[0] * ks),
    zs = -2 / (Es[5] * os),
    hs = -(1 + Es[8] * Ps) / Es[0],
    ps = (1 - Es[9] * Ps) / Es[5];
  for (let Hs = 0; Hs < 3; Hs++) kO[Hs] = ts[Hs] * Os, kO[3 + Hs] = ts[4 + Hs] * zs, kO[6 + Hs] = ts[Hs] * hs + ts[4 + Hs] * ps + ts[8 + Hs] * Ps;
  const xs = PO(2, 2),
    Ds = Math.cos(ss.angle) * Math.sqrt(xs);
  if (!(Ds > 0)) return !1;
  const qs = ss.uniform,
    fs = ss.screen;
  fs[0] = PO(0, 0) / xs, fs[1] = 2 * PO(0, 1) / xs, fs[2] = PO(1, 1) / xs, fs[3] = 2 * PO(0, 2) / xs, fs[4] = 2 * PO(1, 2) / xs;
  for (let Hs = 0; Hs < 3; Hs++) oO[Hs] = (kO[3 * Hs] * qs[0] + kO[3 * Hs + 1] * qs[1] + kO[3 * Hs + 2] * qs[2]) / Ds, fs[5 + Hs] = oO[Hs];
  return function(ss, Cs, ts, ks) {
    const os = OO(0, 0, ss),
      Es = OO(0, 1, ss),
      Ps = OO(1, 1, ss),
      Os = OO(0, 2, ss),
      zs = OO(1, 2, ss),
      hs = OO(2, 2, ss),
      ps = os * Ps - Es ** 2;
    zO(Ps * hs - zs ** 2, Es * zs - Os * Ps, ps, Cs, 0), zO(os * hs - Os ** 2, Es * Os - os * zs, ps, ts, 2);
    const xs = EO[0],
      Ds = EO[1],
      qs = EO[2],
      fs = EO[3];
    hO(ks, 0, 0, 0, Cs, qs), hO(ks, 1, 0, fs, Cs, ts - fs), hO(ks, 2, 0, qs, xs, fs - qs), hO(ks, 3, Ds, qs, Cs - Ds, fs - qs), hO(ks, 4, xs, qs, Ds - xs, fs - qs)
  }(xs, ks, os, ss.cut), ss.width = ks, ss.height = os, !0
}
class xO {
  constructor() {
    this.uniform = new Float32Array(4), this.screen = new Float32Array(8), this.cut = new Uint32Array(20), this.width = 0, this.height = 0, this.angle = 0, this.pad = 0, this.ringTan = 0
  }
}

function DO(ss, Cs, ts, ks, os) {
  const Es = ss[Cs + 12] - ts[0],
    Ps = ss[Cs + 13] - ts[1],
    Os = ss[Cs + 14] - ts[2],
    zs = Math.hypot(Es, Ps, Os),
    hs = Math.hypot(ss[Cs], ss[Cs + 1], ss[Cs + 2]),
    ps = Math.hypot(ss[Cs + 4], ss[Cs + 5], ss[Cs + 6]);
  return zs > 0 && hs > 0 && ps > 0 && (os.angle = Math.atan(Math.hypot(hs, ps) / (2 * zs)) + ks, os.pad = ks, os.ringTan = 1.6 * Math.min(hs, ps) / (2 * zs), os.uniform[0] = Es / zs, os.uniform[1] = Ps / zs, os.uniform[2] = Os / zs, os.uniform[3] = Math.cos(os.angle), !0)
}

function qO(ss, Cs, ts) {
  const ks = Math.min(Math.abs(ss[0]) * Cs, Math.abs(ss[5]) * ts) / 2;
  return ks > 0 ? Math.atan(1 / ks) : Math.PI / 2
}

function fO(ss, Cs) {
  const ts = ss.angle + Cs;
  return Cs <= ss.pad && ts < Math.PI / 2 && Math.tan(ts) <= ss.ringTan
}

function HO(ss, Cs) {
  const ts = ss.uniform,
    ks = -Math.sin(ss.angle);
  for (let os = 8; os < 24; os += 4)
    if (Cs[os] * ts[0] + Cs[os + 1] * ts[1] + Cs[os + 2] * ts[2] < ks) return !1;
  return !0
}
const TO = (ss, Cs) => ({
    srcFactor: ss,
    dstFactor: Cs,
    operation: "add"
  }),
  MO = new WeakMap,
  wO = {
    color: EP.color,
    alpha: TO("one", "one-minus-src-alpha")
  };
class XO {
  constructor() {
    this.geometry = (0, tO.j)(function() {
      const ss = (0, CO.i)({
          width: 1,
          height: 1
        }),
        {
          positions: Cs,
          normals: ts,
          uvs: ks,
          indices: os
        } = ss,
        Es = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      for (const Ps of [1, 1.6])
        for (let os = 0; os < 4; os++) Cs.push(ss.positions[3 * os] * Ps, ss.positions[3 * os + 1] * Ps, 0), ts.push(0, 0, -1), ks.push((ss.uvs[2 * os] - .5) * Ps + .5, (ss.uvs[2 * os + 1] - .5) * Ps + .5), Es.push(1, 1, 1, 0);
      for (let Ps = 0; Ps < 4; Ps++) {
        const ss = (Ps + 1) % 4;
        os.push(4 + Ps, 8 + Ps, 8 + ss, 4 + Ps, 8 + ss, 4 + ss)
      }
      return {
        positions: Cs,
        normals: ts,
        uvs: ks,
        indices: os,
        named: {
          color: Es
        }
      }
    }()), this.cone = new xO, this.opaque = !1, this.list = [], this.needs = [], this.twins = new Map, this.warms = [], this.dusk = [], this.sighted = null, this.ahead = !1, this.spare = new xO, this.one = [], this.projection = new Float64Array(16), this.eye = new Float64Array(3), this.width = 0, this.height = 0, this.secondKeys = new WeakMap, this.madeOf = [], this.warmOn = new Set, this.building = !1, this.complete = !1, this.cold = !1
  }
  Uq(ss, Cs, ts) {
    this.projection.set(ts.projectionMatrix);
    const ks = qO(ts.projectionMatrix, ts.renderWidth, ts.renderHeight),
      os = this.eye;
    for (let Ps = 0; Ps < 3; Ps++) os[Ps] = ts.worldMatrix[12 + Ps];
    this.width = ts.renderWidth, this.height = ts.renderHeight, this.sighted = null;
    let Es = null;
    for (const Ps of ss) {
      const ss = Ps.material.model,
        Os = Ps.slotOffset / 4,
        zs = this.spare;
      if (null !== ss && void 0 !== ss && ss.skyBody && ss.alpha * Cs[Os + 16] > 0 && (this.sighted ??= Ps, DO(Cs, Os, os, ks, zs) && HO(zs, ts.frustum) && fO(zs, ks))) {
        if (Es) return null;
        Es = Ps, this.spare = this.cone, this.cone = zs, this.opaque = ss.alpha * Cs[Os + 16] >= 1
      }
    }
    return Es && pO(this.cone, ts.projectionMatrix, ts.worldMatrix, ts.renderWidth, ts.renderHeight) ? Es : null
  }
  clear() {
    this.list.length = 0, this.needs.length = 0, this.twins.clear(), this.warms.length = 0, this.dusk.length = 0, this.ahead = !1
  }
  warming(ss, Cs, ts) {
    const ks = this.madeOf;
    return ks[0] === ss && ks[1] === Cs && ks[2] === ts.program && ks[3] === ts.state || (ks.splice(0, 4, ss, Cs, ts.program, ts.state), this.warmOn.clear()), this.building = this.complete = this.cold || 0 === this.warmOn.size, this.cold = !1, this.building
  }
  warmedOn(ss, Cs) {
    (this.building ? Cs && this.complete : this.warmOn.has(ss)) ? this.warmOn.add(ss): (this.warmOn.delete(ss), this.cold = !0)
  }
  secondKey(ss) {
    let Cs = this.secondKeys.get(ss);
    return Cs || (Cs = {}, this.secondKeys.set(ss, Cs)), Cs
  }
  warm(ss) {
    for (const Cs of ss) this.warmDraw(Cs)
  }
  warmDraw(ss) {
    let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.warms;
    ss ? Cs.push(ss) : this.complete = !1
  }
  set(ss, Cs, ts, ks, os, Es, Ps) {
    for (const Os of ss) Os === os ? this.list.push(Es, Ps) : this.list.push(Os === ss[0] ? Cs : Os === ts ? ks : Os);
    this.twins.set(Cs, ss[0]), this.needs.push(Cs, ss[0]), ks && (this.twins.set(ks, ts), this.needs.push(ks, ts)), this.needs.push(Es, Ps)
  }
  setNight(ss, Cs, ts, ks) {
    this.list.push(ss[0], ks, Cs);
    for (const os of ss) os !== ss[0] && os !== Cs && os !== ts && this.list.push(os);
    this.needs.push(ss[0], Cs, ks)
  }
  draw(ss, Cs) {
    if (0 === this.twins.size) return Cs(this.list);
    const {
      cut: ts,
      width: ks,
      height: os
    } = this.cone, Es = this.one;
    let Ps = 0;
    for (const Os of this.list) {
      const zs = this.twins.get(Os);
      if (Es[0] = Os, zs) {
        for (let ks = 0; ks < ts.length; ks += 4) ts[ks + 2] > 0 && ts[ks + 3] > 0 && (ss.setScissorRect(ts[ks], ts[ks + 1], ts[ks + 2], ts[ks + 3]), Es[0] = ks < 16 ? zs : Os, Ps += Cs(Es));
        ss.setScissorRect(0, 0, ks, os)
      } else Ps += Cs(Es)
    }
    return Ps
  }
  fits(ss) {
    const {
      targetWidth: Cs,
      targetHeight: ts
    } = ss;
    return Cs === this.cone.width && ts === this.cone.height && fO(this.cone, qO(this.projection, Cs, ts))
  }
  aheadOn(ss) {
    return this.ahead && ss.targetWidth === this.width && ss.targetHeight === this.height
  }
}
class AO {
  constructor(ss, Cs) {
    this.device = ss, this.resources = Cs, this.version = 0, this.data = new Float32Array(ht.floats), this.ubo = new VP(ht.slots, this.data, new Map), this.buffer = null, this.cube = null, this.standIn = null
  }
  prepare(ss, Cs, ts, ks) {
    var os;
    if (! function(ss) {
        return !!ss && kt.e.some((Cs => {
          var ts;
          return !(null === (ts = (0, gC.e)(ss.defineFor(Cs))) || void 0 === ts || !ts.sky)
        }))
      }(ks)) return;
    const Es = this.ubo;
    let Ps = xt;
    Cs && (ZP(Es, Cs, ss), QP(Es, ss), Es.updateFloat4("fogInfos", ss.fogMode, ss.fogStart, ss.fogEnd, ss.fogDensity), Es.updateFloatsFrom("boxCentre", JP(Cs, ss), 12, 3), Es.updateFloat("boxHalf", ss.far / 2), Ps = Dt);
    let Os = null;
    !Cs && ts && (Os = this.resources.boundTexture(ts), Os && (Es.updateMatrixFloats("cubeMatrix", ts.matrix), Es.updateFloat("cubeLevel", ts.level), Es.updateFloat("cubeOppositeZ", ts.invertZ ? 1 : 0), Es.updateFloat("cubeLuminance", "cube" === ts.source.kind && ts.source.luminance ? 1 : 0), Ps = qt)), Es.updateFloatsFrom("clear", ss.clearColour, 0, 3), Es.updateFloat("kind", Ps), this.device.queue.writeBuffer(this.uniformBuffer(), 0, this.data), this.bindCube(null !== (os = Os) && void 0 !== os ? os : this.standInCube())
  }
  entries() {
    var ss;
    const Cs = LC.p,
      ts = null !== (ss = this.cube) && void 0 !== ss ? ss : this.standInCube();
    return [{
      binding: Cs.uniform,
      resource: {
        buffer: this.uniformBuffer()
      }
    }, {
      binding: Cs.cube,
      resource: ts.view
    }, {
      binding: Cs.sampler,
      resource: ts.sampler
    }, ...mP(this.device)]
  }
  bindCube(ss) {
    var Cs;
    (null === (Cs = this.cube) || void 0 === Cs ? void 0 : Cs.view) === ss.view && this.cube.sampler === ss.sampler || (this.cube = ss, this.version++)
  }
  uniformBuffer() {
    return this.buffer ??= this.device.createBuffer({
      label: "shader-pack-sky",
      size: 4 * ht.floats,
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
var SO = ts(41953);
const uO = new WeakMap,
  nO = {
    depth: !1,
    sunShadow: !1,
    sky: !1,
    noise: !1
  },
  vO = new WeakMap;

function lO(ss) {
  let Cs = vO.get(ss);
  if (!Cs) {
    const ts = LC.k,
      ks = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
      os = ss.createTexture({
        label: "shader-pack-noise",
        size: [ts, ts],
        format: "rgba8unorm",
        usage: ks
      });
    ss.queue.writeTexture({
      texture: os
    }, (0, LC.E)(), {
      bytesPerRow: 4 * ts
    }, [ts, ts]);
    const Es = ss.createSampler({
      label: "shader-pack-noise",
      addressModeU: "repeat",
      addressModeV: "repeat",
      magFilter: "linear",
      minFilter: "linear"
    });
    Cs = {
      view: os.createView(),
      sampler: Es
    }, vO.set(ss, Cs)
  }
  return Cs
}
const VO = {
  tile: new WeakMap,
  reach: new WeakMap
};

function GO(ss, Cs) {
  let ts = VO[Cs].get(ss);
  if (!ts) {
    const ks = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING,
      [os, Es] = "tile" === Cs ? ["sky-cells", "r32float"] : ["sky-cell-reach", SO.j.reach.format];
    ts = ss.createTexture({
      label: os,
      size: [SO.j.size, SO.j.size],
      format: Es,
      usage: ks
    }).createView(), VO[Cs].set(ss, ts)
  }
  return ts
}

function aO(ss) {
  return GO(ss, "tile")
}

function FO(ss) {
  return GO(ss, "reach")
}

function BO(ss) {
  return `${ss.depth?"-depth":""}${ss.sunShadow?"-shadow":""}${ss.shadowMask?"-mask":""}${ss.sky?"-sky":""}${ss.noise?"-noise":""}${ss.cells?"-cells":""}${"reach"===ss.cells?"-reach":""}`
}

function bO(ss) {
  let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
  return `${ss.depth||Cs&&ss.shadowMask?"terrain-":""}shader-pack-inputs${BO(ss)}`
}

function cO(ss, Cs) {
  let ts = uO.get(ss);
  ts || (ts = new Map, uO.set(ss, ts));
  const ks = BO(Cs);
  let os = ts.get(ks);
  if (!os) {
    const Es = [{
      binding: LC.b,
      visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      buffer: {
        type: "uniform",
        minBindingSize: LC.f
      }
    }, {
      binding: LC.t,
      visibility: GPUShaderStage.VERTEX,
      buffer: {
        type: "read-only-storage"
      }
    }];
    if (Cs.depth && Es.push({
        binding: LC.n,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), Cs.sunShadow && Es.push(... function() {
        const ss = GPUShaderStage.FRAGMENT,
          Cs = LC.q;
        return [{
          binding: Cs.uniform,
          visibility: ss,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: Cs.Xq,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Cs.special,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Cs.volume,
          visibility: ss,
          texture: {
            sampleType: "float",
            viewDimension: "3d"
          }
        }, {
          binding: Cs.sampler,
          visibility: ss,
          sampler: {
            type: "filtering"
          }
        }, {
          binding: Cs.entities,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: Cs.entityGrids,
          visibility: ss,
          buffer: {
            type: "read-only-storage"
          }
        }]
      }()), Cs.shadowMask && Es.push({
        binding: LC.s,
        visibility: GPUShaderStage.FRAGMENT,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), Cs.sky && Es.push(... function() {
        const ss = GPUShaderStage.FRAGMENT,
          Cs = LC.p;
        return [{
          binding: Cs.uniform,
          visibility: ss,
          buffer: {
            type: "uniform",
            minBindingSize: 4 * ht.floats
          }
        }, {
          binding: Cs.cube,
          visibility: ss,
          texture: {
            sampleType: "float",
            viewDimension: "cube"
          }
        }, {
          binding: Cs.sampler,
          visibility: ss,
          sampler: {
            type: "filtering"
          }
        }, ...NP()]
      }()), Cs.noise && Es.push(... function() {
        const ss = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        return [{
          binding: LC.i.texture,
          visibility: ss,
          texture: {
            sampleType: "float"
          }
        }, {
          binding: LC.i.sampler,
          visibility: ss,
          sampler: {
            type: "filtering"
          }
        }]
      }()), Cs.cells) {
      const ss = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
      Es.push({
        binding: SO.j.texture,
        visibility: ss,
        texture: {
          sampleType: "unfilterable-float"
        }
      }), "reach" === Cs.cells && Es.push({
        binding: SO.j.reach.texture,
        visibility: ss,
        texture: {
          sampleType: "unfilterable-float"
        }
      })
    }
    os = ss.createBindGroupLayout({
      label: bO(Cs),
      entries: Es
    }), ts.set(ks, os)
  }
  return os
}

function KO(ss) {
  return cO(ss, nO)
}

function RO(ss, Cs) {
  if (!Cs) return !1;
  const ts = (0, gC.e)(ss);
  return !!ts && rk(ts, Cs)
}

function LO(ss) {
  var Cs;
  return !(null === (Cs = (0, gC.e)(ss)) || void 0 === Cs || !Cs.sky)
}

function gO(ss) {
  var Cs;
  return !(null === (Cs = (0, gC.e)(ss)) || void 0 === Cs || !Cs.noise)
}

function UO(ss) {
  const Cs = (0, gC.e)(ss);
  return null !== Cs && void 0 !== Cs && Cs.skyCellReach ? "reach" : !(null === Cs || void 0 === Cs || !Cs.skyCells) && "tile"
}

function yO(ss, Cs) {
  let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
    ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  if (!Xo(Cs)) return [];
  return [cO(ss, {
    depth: Do(Cs.packVariant),
    sunShadow: RO(Cs.packVariant, ts),
    shadowMask: ks,
    sky: LO(Cs.packVariant),
    noise: gO(Cs.packVariant),
    cells: UO(Cs.packVariant)
  })]
}
class WO {
  constructor(ss, Cs) {
    let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.device = ss, this.sunShadow = ts, this.sky = ks, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(LC.f), this.partsBindGroups = [], this.depthView = null, this.maskView = null, this.skyVersion = -1, this.buffer = ss.createBuffer({
      label: "shader-pack-inputs",
      size: LC.f,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const os = (0, LC.w)(Cs);
    this.textures = ss.createBuffer({
      label: "shader-pack-textures",
      size: os.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), ss.queue.writeBuffer(this.textures, 0, os), this.bindGroup = ss.createBindGroup({
      label: "shader-pack-inputs",
      layout: KO(ss),
      entries: this.entries()
    })
  }
  entries() {
    return [{
      binding: LC.b,
      resource: {
        buffer: this.buffer
      }
    }, {
      binding: LC.t,
      resource: {
        buffer: this.textures
      }
    }]
  }
  write(ss, Cs, ts) {
    (0, LC.I)(this.data, {
      seconds: ss.seconds(),
      lit: ts,
      renderOffset: ss.renderOffset(),
      sunDirection: ss.sunDirection(),
      eyePosition: Cs,
      shadowDirection: ss.shadowDirection()
    }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
  }
  bindGroupFor(ss, Cs) {
    var ts;
    let ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
      os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      Ps = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
    const Os = Cs ? this.sunShadow : null;
    if ((Cs || ks) && !Os) throw new Error("A shader pack program binds sun shadows on a page without them");
    const zs = os ? this.sky : null;
    if (os && !zs) throw new Error("A shader pack program binds the sky without the renderer's");
    if (!ss && !Os && !zs && !Es && !Ps) return this.bindGroup;
    ss && this.depthView !== ss && (this.depthView = ss, this.forgetGroups((ss => ss.depth))), ks && this.maskView !== ks && (this.maskView = ks, this.forgetGroups((ss => !!ss.shadowMask))), zs && this.skyVersion !== zs.version && (this.skyVersion = zs.version, this.forgetGroups((ss => !!ss.sky)));
    const hs = (ss ? 1 : 0) | (Os ? 2 : 0) | (ks ? 4 : 0) | (zs ? 8 : 0) | (Es ? 16 : 0) | (Ps ? 32 : 0) | ("reach" === Ps ? 64 : 0);
    let ps = null === (ts = this.partsBindGroups[hs]) || void 0 === ts ? void 0 : ts.group;
    if (!ps) {
      const Cs = {
          depth: !!ss,
          sunShadow: !!Os,
          shadowMask: !!ks,
          sky: os,
          noise: Es,
          cells: Ps
        },
        ts = this.entries();
      if (ss && ts.push({
          binding: LC.n,
          resource: ss
        }), Os && ts.push(...Os.entries()), ks && ts.push({
          binding: LC.s,
          resource: ks
        }), zs && ts.push(...zs.entries()), Es) {
        const {
          view: ss,
          sampler: Cs
        } = lO(this.device);
        ts.push({
          binding: LC.i.texture,
          resource: ss
        }, {
          binding: LC.i.sampler,
          resource: Cs
        })
      }
      Ps && ts.push({
        binding: SO.j.texture,
        resource: aO(this.device)
      }), "reach" === Ps && ts.push({
        binding: SO.j.reach.texture,
        resource: FO(this.device)
      }), ps = this.device.createBindGroup({
        label: bO(Cs, !0),
        layout: cO(this.device, Cs),
        entries: ts
      }), this.partsBindGroups[hs] = {
        parts: Cs,
        group: ps
      }
    }
    return ps
  }
  forgetGroups(ss) {
    for (const [Cs, ts] of this.partsBindGroups.entries()) ts && ss(ts.parts) && (this.partsBindGroups[Cs] = void 0)
  }
  bind(ss, Cs) {
    let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
      os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
      Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
      Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    ss.setBindGroup(LC.e, this.bindGroupFor(Cs, ts, ks, os, Es, Ps))
  }
}
const iO = {
  name: "earthSky",
  uniqueId: -1
};
class rO {
  constructor(ss, Cs, ts) {
    this.meshes = ss, this.device = Cs, this.resources = ts, this.earthSkyProgram = null, this.earthSkyStarless = null, this.earthSkyStarsOnly = null, this.earthSkyStarsCover = null, this.skyBodyCover = new XO, this.covered = null, this.ringedPrograms = new WeakMap, this.coverMade = [null, null, null, null], this.earthSkyUniforms = new Map, this.earthSkyGateOpen = new Map, this.earthSkyLut = null, this.noStars = null, this.starsAt = null, this.skyPackVariant = 0
  }
  packSkyProgram() {
    const ss = this.skyPackVariant,
      Cs = tP(ss),
      ts = this.meshes.programOnce(Cs, Cs, {
        ...nO,
        noise: gO(ss),
        cells: UO(ss)
      }, "the shader pack's sky program, so the sky draws without the pack", (() => kP(ss)));
    return ts && !ts.failed ? ts : this.plainEarthSky(!1)
  }
  plainEarthSky(ss) {
    return ss ? this.earthSkyProgram ??= this.meshes.createProgram("earthSky", kP(), "earthSky") : this.earthSkyStarless ??= this.meshes.createProgram("earthSky-starless", kP(void 0, {
      stars: !1
    }), "earthSky")
  }
  skyProgramName() {
    const ss = 0 === this.skyPackVariant ? void 0 : this.meshes.programs.get(tP(this.skyPackVariant));
    return ss && !ss.failed ? ss.key : "earthSky"
  }
  pushEarthSky(ss, Cs) {
    this.earthSkyLut ??= new sO(this.device, this.resources);
    const ts = this.meshes.lists.skyDraws[0],
      ks = ts && function(ss) {
        var Cs;
        const ts = ss.material.model,
          ks = null === ts || void 0 === ts ? void 0 : ts.reflectionTexture,
          os = null === (Cs = ss.unit) || void 0 === Cs ? void 0 : Cs.owner;
        if (null === ts || void 0 === ts || !ts.stars || !ks || "cube" !== ks.source.kind || !ks.source.luminance || ks.invertZ || !os) return !1;
        return function(ss) {
          for (let Cs = 0; Cs < 16; Cs++)
            if (ss[Cs] !== (Cs % 5 === 0 ? 1 : 0)) return !1;
          return !0
        }(ks.matrix) && os.infiniteDistance && function(ss) {
          const Cs = ss[0];
          return Cs > 0 && ss[5] === Cs && ss[10] === Cs && 0 === ss[1] && 0 === ss[2] && 0 === ss[4] && 0 === ss[6] && 0 === ss[8] && 0 === ss[9]
        }(os.getWorldMatrix().m) && !(ts.fogEnabled && os.applyFog)
      }(ts) ? ts : null;
    let os = null;
    if (ks) {
      const ss = ks.material.model.reflectionTexture;
      os = this.starsAt ??= {
        cube: ss,
        brightness: 0
      }, os.cube = ss, os.brightness = function(ss, Cs) {
        var ts, ks;
        const os = ss.material.model;
        return os.reflectionTexture.level * Cs * os.alpha * (null !== (ts = null === (ks = ss.unit) || void 0 === ks ? void 0 : ks.owner.visibility) && void 0 !== ts ? ts : 1)
      }(ks, Cs)
    }
    if (0 !== this.skyPackVariant) return void this.pushPackSky(ss, ks, os);
    const Es = !!os && os.brightness > 0,
      Ps = this.earthSkyDraw(this.plainEarthSky(Es), ss, os);
    if (!Ps) return;
    this.placeEarthSky(Ps, ss);
    const Os = this.meshes.compiling > 0 || !Ps.inputs.pipeline;
    !Es && Os ? this.standIn(Ps, this.plainEarthSky(!0), ss, os) : Os && this.earthSkyStarless && this.standIn(Ps, this.earthSkyStarless, ss, null), ks && this.meshes.lists.skyDraws.shift(), Ps.warms = ks, this.meshes.lists.skyDraws.unshift(Ps)
  }
  pushPackSky(ss, Cs, ts) {
    const ks = this.packSkyProgram(),
      os = ks.program.material.slots.has(FE),
      Es = Cs && ts.brightness > 0 && os ? this.starsProgram(!1) : null,
      Ps = Es && this.earthSkyDraw(Es, ss, ts),
      Os = this.earthSkyDraw(ks, ss, null);
    if (!Os) return;
    this.placeEarthSky(Os, ss);
    const zs = Ps && this.earthSkyDraw(ks, ss, null, !0);
    zs && (zs.slotOffset = Ps.slotOffset = Os.slotOffset, zs.whileCompiling = Os, zs.needs = Ps, Ps.whileCompiling = Cs, Ps.needs = zs, this.meshes.lists.skyDraws[0] = Ps), this.meshes.lists.skyDraws.unshift(zs || Os), os && this.pushSkyBodyCover(ss, ks, zs ? Ps : null, ts)
  }
  pushSkyBodyCover(ss, Cs, ts, ks) {
    const os = this.skyBodyCover,
      Es = this.meshes.lists.skyDraws,
      Ps = os.Uq(Es, this.meshes.meshSlots.data, this.meshes.view),
      Os = os.sighted;
    if (!Os && !ks) return;
    if (this.coverProgram(Cs), !Ps) {
      if (Os && (os.ahead = !0, os.warming("ahead", Cs, Os))) {
        if (os.warmDraw(this.bodyCoverDraw(Os, Os.program, 2)), this.ringedProgram(Os)) {
          const Es = this.coverDraws(ss, Cs, ts, ks, Os);
          os.warm(ts ? Es : [Es[0], Es[2], Es[3]]), this.warmCoverGate(ss, Cs, ts)
        }
        ts || this.warmDusk(ss, Cs)
      }
      return
    }
    const zs = null !== ts && os.opaque,
      hs = os.warming(zs ? "once" : ts ? "pass" : "day", Cs, Ps);
    if (zs) {
      const Os = this.bodyCoverDraw(Ps, Ps.program, 2);
      return void(Os && (Os.count = 6, os.setNight(Es, ts, Ps, Os), hs && this.ringedProgram(Ps) && (os.warm(this.coverDraws(ss, Cs, ts, ks, Ps)), this.warmCoverGate(ss, Cs, ts))))
    }
    const ps = this.coverDraws(ss, Cs, ts, ks, Ps),
      xs = ps[0],
      Ds = ps[1],
      qs = ps[2],
      fs = ps[3];
    xs && qs && fs && (Ds || !ts) && (xs.slotOffset = Es[0].slotOffset, Ds && (Ds.slotOffset = xs.slotOffset), os.set(Es, xs, ts, Ds, Ps, qs, fs), hs && (os.warmDraw(this.bodyCoverDraw(Ps, Ps.program, 2)), this.warmCoverGate(ss, Cs, ts))), hs && !ts && (os.ahead ||= !this.ringedProgram(Ps), this.warmDusk(ss, Cs))
  }
  warmCoverGate(ss, Cs, ts) {
    const ks = this.coverProgram(Cs);
    this.skyBodyCover.warmDraw(ks && this.earthSkyDraw(ks, ss, null, null === ts, this.skyBodyCover.cone.screen))
  }
  warmDusk(ss, Cs) {
    const ts = this.skyBodyCover;
    ts.warmDraw(this.earthSkyDraw(this.starsProgram(!1), ss, null), ts.dusk), ts.warmDraw(this.earthSkyDraw(this.starsProgram(!0), ss, null, !1, ts.cone.screen), ts.dusk), ts.warmDraw(this.earthSkyDraw(Cs, ss, null, !0), ts.dusk)
  }
  coverDraws(ss, Cs, ts, ks, os) {
    const Es = this.coverProgram(Cs),
      Ps = this.skyBodyCover.cone.screen,
      Os = this.coverMade;
    Os[0] = Es && this.earthSkyDraw(Es, ss, null, null !== ts, Ps), Os[1] = ts && this.earthSkyDraw(this.starsProgram(!0), ss, ks, !1, Ps);
    const zs = this.ringedProgram(os);
    return Os[2] = zs && this.bodyCoverDraw(os, zs, 0), Os[3] = zs && Os[2] && this.bodyCoverDraw(os, zs, 1), Os
  }
  coverProgram(ss) {
    var Cs;
    if ((null === (Cs = this.covered) || void 0 === Cs ? void 0 : Cs[0]) !== ss) {
      const Cs = this.meshes.programOnce(`${ss.key}-cover`, `${ss.key}-cover`, ss.packParts, "the sky's cover of the sun and moon", (() => kP(this.skyPackVariant, {
        cover: !0
      })));
      this.covered = [ss, Cs], this.starsProgram(!1), this.starsProgram(!0)
    }
    return this.covered[1]
  }
  starsProgram(ss) {
    return ss ? this.earthSkyStarsCover ??= this.meshes.createProgram("earthSky-stars-cover", oP(!0), "earthSky") : this.earthSkyStarsOnly ??= this.meshes.createProgram("earthSky-stars", oP(), "earthSky")
  }
  ringedProgram(ss) {
    const Cs = this.ringedPrograms.get(ss.program);
    if (void 0 !== Cs) return Cs;
    const ts = this.meshes.drawDefines.drawStates.get(ss.unit);
    if (!ts) return null;
    const ks = ts.defines,
      os = {
        ...ks,
        VERTEXCOLOR: !0,
        VERTEXALPHA: !0
      },
      Es = ks.ALPHABLEND && !(ks.ALPHATEST || ks.VERTEXCOLOR || ks.INSTANCES || ks.PREMULTIPLYALPHA) ? this.meshes.programWithModel(ts.model, os, HP(fP(os))) : null;
    return this.ringedPrograms.set(ss.program, Es), Es
  }
  bodyCoverDraw(ss, Cs, ts) {
    const ks = this.skyBodyCover.geometry,
      os = ss.material.model,
      Es = this.meshes.modelInstance(os, Cs),
      Ps = Es.frame !== this.meshes.frame && this.meshes.modelUniforms.refreshModelUniforms(ss.unit.owner.JY(), Es, os, this.meshes.view),
      Os = 1 === ts ? this.skyBodyCover.secondKey(Es) : Es,
      zs = this.meshes.bindMaterial(Es, Ps) && this.meshes.vertexInputs(Os, ks, "skyBodyCover", Cs, ks),
      hs = this.resources.modelIndex(ks),
      ps = this.resources.gpuBuffer(hs);
    if (!zs || !ps) return null;
    const xs = this.meshes.makeDraw(Cs, zs, function(ss) {
      let Cs = MO.get(ss);
      if (!Cs) {
        const ts = TO("dst-alpha", "one-minus-dst-alpha");
        Cs = [{
          ...ss,
          key: `${ss.key}|cover-body1`,
          blend: TO("zero", "one"),
          blendAlpha: TO("zero", "src-alpha")
        }, {
          ...ss,
          key: `${ss.key}|cover-body2`,
          blend: ts,
          blendAlpha: TO("one", "zero"),
          canvasAlphaOne: !0
        }, {
          ...ss,
          key: `${ss.key}|cover-night`,
          blend: ts,
          blendAlpha: TO("zero", "zero"),
          canvasAlphaOne: !0
        }], MO.set(ss, Cs)
      }
      return Cs
    }(ss.state)[ts], Es, 1);
    return xs.indexBuffer = ps, xs.indexFormat = this.resources.indexFormat(hs), xs.count = 30, xs.slotOffset = ss.slotOffset, xs
  }
  placeEarthSky(ss, Cs) {
    this.earthSkyLut.update(ss.material.data, ss.material.buffer);
    const ts = JP(Cs, this.meshes.view);
    ss.slotOffset = this.meshes.writeMeshSlot(ts, 1), ss.whileCompiling = null, ss.warms = null
  }
  standIn(ss, Cs, ts, ks) {
    const os = Cs === ss.program ? null : this.earthSkyDraw(Cs, ts, ks);
    os && (os.slotOffset = ss.slotOffset, os.whileCompiling = os.needs = os.warms = null, ss.whileCompiling = os)
  }
  earthSkyDraw(ss, Cs, ts) {
    let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
      os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
    const Es = ks ? this.earthSkyGateOpen : this.earthSkyUniforms;
    let Ps = Es.get(ss);
    Ps || (Ps = this.meshes.newMaterialInstance(iO, null, ss), Ps.ubo.setTexture(dE.name, this.earthSkyLut.handle), Es.set(ss, Ps)), ZP(Ps.ubo, Cs, this.meshes.view), os && Ps.ubo.updateFloatsFrom(cE, os, 0, 8), "earthSky" === ss.kind ? (Ps.ubo.updateFloat("stars", ts ? ts.brightness : 0), Ps.ubo.setTexture(VE.name, ts ? ts.cube : this.noStarsCube())) : (QP(Ps.ubo, this.meshes.view), Ps.ubo.updateFloat(FE, ks ? 1 : 0));
    const Os = this.meshes.vertexInputs(Ps, iO, "earthSky", ss, null);
    if (ss.failed || !Os || !this.meshes.bindMaterial(Ps, !1)) return null;
    let zs = Os.state;
    if (!zs)
      if (zs = this.meshes.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"), ss === this.earthSkyStarsOnly || ss === this.earthSkyStarsCover) {
        const {
          color: Cs,
          alpha: ts
        } = ss === this.earthSkyStarsOnly ? EP : wO;
        zs = {
          ...zs,
          key: `${zs.key}|stars`,
          blend: Cs,
          blendAlpha: ts
        }
      } else ks && (zs = {
        ...zs,
        key: `${zs.key}|open`,
        gateOpen: !0
      });
    const hs = this.meshes.makeDraw(ss, Os, zs, Ps, 1);
    return hs.count = uE.length, hs
  }
  noStarsCube() {
    if (!this.noStars) {
      const ss = "earth-sky-no-stars",
        Cs = this.device.createTexture({
          label: ss,
          size: [1, 1, 6],
          format: "r8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING,
          textureBindingViewDimension: "cube"
        });
      this.noStars = {}, this.resources.bindEngineTexture(this.noStars, {
        view: Cs.createView({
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
const ZO = "sky-cells",
  QO = new WeakMap;

function JO(ss, Cs) {
  return ss.createBindGroupLayout({
    label: ZO,
    entries: Cs
  })
}
class IO {
  constructor(ss) {
    this.device = ss, this.layout = void 0, this.groups = void 0, this.codeId = 0, this.pipeline = null, this.failed = !1, this.tile = 0, this.reach = null, this.readsReach = !1, this.reached = 0;
    const Cs = GPUShaderStage.COMPUTE,
      {
        out: ts
      } = SO.j.bindings,
      ks = JO(ss, [{
        binding: ts,
        visibility: Cs,
        storageTexture: {
          access: "write-only",
          format: "r32float"
        }
      }]),
      os = JO(ss, [{
        binding: LC.b,
        visibility: Cs,
        buffer: {
          type: "uniform"
        }
      }, {
        binding: LC.i.texture,
        visibility: Cs,
        texture: {
          sampleType: "float"
        }
      }, {
        binding: LC.i.sampler,
        visibility: Cs,
        sampler: {
          type: "filtering"
        }
      }]),
      Es = JO(ss, []);
    this.layout = ss.createPipelineLayout({
      label: ZO,
      bindGroupLayouts: [ks, Es, Es, os]
    });
    const Ps = ss.createBuffer({
        label: ZO,
        size: LC.f,
        usage: GPUBufferUsage.UNIFORM
      }),
      Os = lO(ss);
    this.groups = {
      own: ss.createBindGroup({
        label: ZO,
        layout: ks,
        entries: [{
          binding: ts,
          resource: aO(ss)
        }]
      }),
      empty: ss.createBindGroup({
        label: ZO,
        layout: Es,
        entries: []
      }),
      pack: ss.createBindGroup({
        label: ZO,
        layout: os,
        entries: [{
          binding: LC.b,
          resource: {
            buffer: Ps
          }
        }, {
          binding: LC.i.texture,
          resource: Os.view
        }, {
          binding: LC.i.sampler,
          resource: Os.sampler
        }]
      })
    }
  }
  update(ss) {
    var Cs, ts;
    const ks = null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.skyCellsCodeId()) && void 0 !== Cs ? Cs : 0;
    this.readsReach = 0 !== ks && !0 === (null === ss || void 0 === ss ? void 0 : ss.readsSkyCellReach()), this.readsReach && (this.reach ??= this.buildReach()), ks !== this.codeId && (this.codeId = ks, this.pipeline = null, this.failed = !1, 0 === ks || this.baked || this.build(ks));
    const os = this.baked ? null : this.pipeline;
    (os || (this.baked || this.failed) && this.reachDue && null !== (ts = this.reach) && void 0 !== ts && ts.pipeline) && this.submit(os), QO.set(this.device, 0 === this.codeId || (this.baked || this.failed) && !this.reachDue)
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
    var Cs;
    const {
      own: ts,
      empty: ks,
      pack: os
    } = this.groups, Es = this.device.createCommandEncoder({
      label: ZO
    }), Ps = Es.beginComputePass({
      label: ZO
    });
    ss && (Ps.setPipeline(ss), Ps.setBindGroup(0, ts), Ps.setBindGroup(1, ks), Ps.setBindGroup(2, ks), Ps.setBindGroup(LC.e, os), Ps.dispatchWorkgroups(SO.j.workgroups, SO.j.workgroups), this.tile = this.codeId);
    const Os = this.reachDue ? null === (Cs = this.reach) || void 0 === Cs ? void 0 : Cs.pipeline : null;
    Os && (Ps.setPipeline(Os), Ps.setBindGroup(0, this.reach.group), Ps.dispatchWorkgroups(SO.j.reach.workgroups, SO.j.reach.workgroups), this.reached = this.tile), Ps.end(), this.device.queue.submit([Es.finish()])
  }
  build(ss) {
    const Cs = (0, gC.e)(ss).code,
      ts = this.device.createShaderModule({
        label: ZO,
        code: (0, LC.A)() + Cs + SO.e
      }),
      ks = SO.j.entries.bake;
    this.device.createComputePipelineAsync({
      label: `${ZO}-${ks}`,
      layout: this.layout,
      compute: {
        module: ts,
        entryPoint: ks
      }
    }).then((Cs => {
      this.codeId === ss && (this.pipeline = Cs)
    }), (Cs => {
      this.codeId === ss && (this.failed = !0, console.error("Lite: the shader pack's sky cell bake failed to build, so its tile holds 0s or an earlier bake", Cs), DC(this.device, "mesh", ZO, Cs))
    }))
  }
  buildReach() {
    const {
      bindings: ss,
      entry: Cs
    } = SO.j.reach, ts = GPUShaderStage.COMPUTE, ks = JO(this.device, [{
      binding: ss.values,
      visibility: ts,
      texture: {
        sampleType: "unfilterable-float"
      }
    }, {
      binding: ss.out,
      visibility: ts,
      storageTexture: {
        access: "write-only",
        format: SO.j.reach.format
      }
    }]), os = [{
      binding: ss.values,
      resource: aO(this.device)
    }, {
      binding: ss.out,
      resource: FO(this.device)
    }], Es = {
      group: this.device.createBindGroup({
        label: ZO,
        layout: ks,
        entries: os
      }),
      pipeline: null,
      failed: !1
    }, Ps = this.device.createShaderModule({
      label: `${ZO}-reach`,
      code: SO.h
    }), Os = this.device.createPipelineLayout({
      label: `${ZO}-reach`,
      bindGroupLayouts: [ks]
    });
    return this.device.createComputePipelineAsync({
      label: `${ZO}-${Cs}`,
      layout: Os,
      compute: {
        module: Ps,
        entryPoint: Cs
      }
    }).then((ss => {
      Es.pipeline = ss
    }), (ss => {
      Es.failed = !0, console.error("Lite: the sky cell reach pass failed to build, so the reach holds 0s, which skips nothing", ss), DC(this.device, "mesh", `${ZO}-reach`, ss)
    })), Es
  }
}
const YO = 64;
class dO {
  constructor(ss, Cs, ts, ks) {
    this.device = ss, this.layout = Cs, this.frameBuffer = ts, this.label = ks, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
  }
  ensure(ss) {
    if (ss * YO <= this.data.length) return !1;
    let Cs = 2 * this.data.length;
    for (; ss * YO > Cs;) Cs *= 2;
    const ts = new Float32Array(Cs);
    return ts.set(this.data), this.data = ts, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
  }
  write(ss, Cs, ts) {
    let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
    const os = this.data,
      Es = ss * YO;
    let Ps = os[Es + 16] !== ts;
    for (let Os = 0; Os < 16 && !Ps; Os++) Ps = os[Es + Os] !== Cs[ks + Os];
    if (Ps) {
      for (let ss = 0; ss < 16; ss++) os[Es + ss] = Cs[ks + ss];
      os[Es + 16] = ts
    }
    return Ps
  }
  upload(ss, Cs) {
    this.device.queue.writeBuffer(this.buffer, ss * No, this.data, ss * YO, (Cs - ss) * YO)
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

function eO(ss) {
  return ss.gpu[Gs.f.lite] ??= ss.materials.map(((Cs, ts) => ({
    parts: ss,
    range: ts,
    owner: ss.owner
  })))
}

function NO(ss) {
  var Cs, ts, ks;
  return null !== (Cs = null !== (ts = null === (ks = ss.parts.materials[ss.range]) || void 0 === ks ? void 0 : ks.mirror) && void 0 !== ts ? ts : ss.owner.material) && void 0 !== Cs ? Cs : null
}
const mO = ["opaque", "alphaTest", "transparent", "text"];

function jO(ss) {
  for (const Cs of mO) ss[Cs].units.length = 0, ss[Cs].rows.length = 0
}
class sz {
  constructor() {
    this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, KC.e)("Lite: ")
  }
  attach(ss, Cs) {
    this.model = ss, this.mirror = Cs
  }
  get worlds() {
    return this.model.nodes.OD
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
    for (const [Cs, ts] of this.groups)
      for (const ks of mO)
        for (const os of ts[ks].units) ss(os.owner, "text" === ks ? "transparent" : ks, Cs)
  }
  select(ss, Cs) {
    this.frame++, this.selectedCount = 0, this.groups.forEach(jO);
    const {
      model: ts,
      mirror: ks
    } = this;
    if (!ts || !ks || !ss) return;
    this.rows.length < ts.nodes.capacity && (this.rows = new Int32Array(ts.nodes.capacity));
    const os = this.rows,
      Es = ts.meshes;
    for (let Os = 0; Os < Es.looseCount; Os++) {
      const ss = Es.loose[Os],
        ts = ks.nodes[ss];
      ts && !ts.isBlocked && ts.isEnabled() && !ts.jx.hasAZeroComponent && Es.selects(ss, Cs.frustum) && (this.activate(ts, ss), this.selectedCount++)
    }
    const Ps = Es.selectTextPlanes(Cs.frustum, os);
    for (let Os = 0; Os < Ps; Os++) {
      const Cs = os[Os],
        Es = ks.nodes[Cs],
        Ps = ts.meshes.parts[Cs];
      if (!Es.isVisible || !(Es.visibility > 0) || 0 === (Es.layerMask & ss.layerMask) || !Ps) continue;
      const zs = this.groupOf(ts.meshes.layer[Cs]).text;
      for (const ss of eO(Ps)) zs.units.push(ss), zs.rows.push(Cs);
      this.selectedCount++
    }
  }
  instanceBatch(ss) {
    const Cs = this.batchOf(ss);
    return Cs.dispatched || (Cs.dispatched = Cs.renderSelf = !0, Cs.row = this.rowOf(ss)), Cs
  }
  rowOf(ss) {
    return ss.row
  }
  activate(ss, Cs) {
    if (!ss.kN) {
      const ts = ss;
      if (ts.mps) {
        const ss = this.batchOf(ts);
        ss.dispatched = !0, ss.renderSelf = !0, ss.row = Cs
      }
      return void this.dispatch(ts, Cs, Cs)
    }
    const ts = ss,
      ks = ts.jps;
    if (ks._getWorldMatrixDeterminant() >= 0 !== ts._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${ks.name}`, `A mirrored InstancedMesh of ${ks.name} is not drawn yet`);
    const os = this.batchOf(ks);
    os.instances.push(ts), os.rows.push(Cs), os.dispatched || (os.dispatched = !0, this.dispatch(ks, Cs, this.rowOf(ks)))
  }
  batchOf(ss) {
    let Cs = this.batches.get(ss);
    return Cs || (Cs = {
      frame: 0,
      dispatched: !1,
      renderSelf: !1,
      row: -1,
      instances: [],
      rows: []
    }, this.batches.set(ss, Cs)), Cs.frame !== this.frame && (Cs.frame = this.frame, Cs.dispatched = !1, Cs.renderSelf = !1, Cs.instances.length = 0, Cs.rows.length = 0), Cs
  }
  dispatch(ss, Cs, ts) {
    const {
      layer: ks,
      parts: os
    } = this.model.meshes;
    if (!os[Cs]) return;
    const Es = this.groupOf(ks[Cs]),
      Ps = ss;
    for (const Os of eO(os[Cs])) {
      const ss = NO(Os);
      if (!ss) continue;
      const Cs = ss.needAlphaBlendingForMesh(Ps) ? Es.transparent : ss.needAlphaTestingForMesh(Ps) ? Es.alphaTest : Es.opaque;
      Cs.units.push(Os), Cs.rows.push(ts)
    }
  }
  groupOf(ss) {
    let Cs = this.groups.get(ss);
    return Cs || (Cs = {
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
    }, this.groups.set(ss, Cs)), Cs
  }
}

function Cz(ss) {
  ss.opaque.length = 0, ss.transparent.length = 0
}
class tz {
  constructor() {
    this.hO = new Map, this.enabled = [], this.groups = new Map, this.Gx = [], this.warned = new Set, this.selected = 0, this.drawn = 0
  }
  add(ss) {
    if (this.hO.has(ss)) return;
    const Cs = {
      mesh: ss,
      observer: ss.onEffectiveEnabledStateChangedObservable.add((ss => {
        this.wG(Cs, ss)
      })),
      index: -1,
      steady: null
    };
    this.hO.set(ss, Cs), this.wG(Cs, ss.isEnabled())
  }
  remove(ss) {
    const Cs = this.hO.get(ss);
    Cs && (Cs.observer.remove(!0), this.wG(Cs, !1), this.hO.delete(ss))
  }
  dropSteady() {
    for (const ss of this.hO.values()) ss.steady = null
  }
  base(ss) {
    return this.hO.get(ss)
  }
  drawStats() {
    return {
      drawn: this.drawn,
      selected: this.selected,
      hO: this.hO.size
    }
  }
  forEachSelected(ss) {
    for (const [Cs, ts] of this.groups) {
      for (const ks of ts.opaque) ss(ks.owner, "opaque", Cs);
      for (const ks of ts.transparent) ss(ks.owner, "transparent", Cs)
    }
    for (const Cs of this.Gx) ss(Cs.mesh, "opaque", 0)
  }
  group(ss) {
    return this.groups.get(ss)
  }
  forEachGroup(ss) {
    this.groups.forEach(ss)
  }
  select(ss, Cs) {
    if (this.drawn = 0, this.selected = 0, this.Gx.length = 0, this.groups.forEach(Cz), !ss) return;
    const ts = this.enabled;
    for (let ks = 0; ks < ts.length; ks++) {
      const os = ts[ks];
      if (os.steady && Cs(os, ss)) {
        this.selected++, this.Gx.push(os);
        continue
      }
      const Es = os.mesh;
      if (Es.isBlocked || Es.jx.hasAZeroComponent) continue;
      if (!Es.isVisible || Es.visibility <= 0 || 0 === (Es.layerMask & ss.layerMask)) continue;
      if (Es.mps) {
        this.warned.has(Es.name) || (this.warned.add(Es.name), console.warn(`Lite: thin instance base ${Es.name} has InstancedMeshes and is not drawn`));
        continue
      }
      const {
        parts: Ps
      } = Es;
      if (!Ps) continue;
      Es.computeWorldMatrix(), this.selected++;
      const Os = this.listsFor(Es.renderingGroupId);
      for (const ss of eO(Ps)) {
        const Cs = NO(ss);
        Cs && (Cs.needAlphaBlendingForMesh(Es) ? Os.transparent.push(ss) : Os.opaque.push(ss))
      }
    }
  }
  wG(ss, Cs) {
    if (Cs === ss.index >= 0) return;
    ss.steady = null;
    const ts = this.enabled;
    if (Cs) ss.index = ts.length, ts.push(ss);
    else {
      const Cs = ts.pop();
      Cs !== ss && (ts[ss.index] = Cs, Cs.index = ss.index), ss.index = -1
    }
  }
  listsFor(ss) {
    let Cs = this.groups.get(ss);
    return Cs || (Cs = {
      opaque: [],
      transparent: []
    }, this.groups.set(ss, Cs)), Cs
  }
}
var kz = ts(42958);
class oz {
  constructor() {
    this.bundle = null, this.stale = !0, this.hO = new Set
  }
}
class Ez {
  constructor(ss, Cs, ts) {
    this.device = ss, this.slots = Cs, this.host = ts, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new oz, this.KJ = new oz, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new PP, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = ss => {
      ss.seen !== this.frame && (ss.draw && (ss.draw = null, this.args[5 * ss.slot + 1] = 0, this.argsDirty = !0, this.KJ.stale ||= ss.KJ), this.frame - ss.seen > 120 && (this.records.delete(ss.unit), this.freeSlots.push(ss.slot), ss.recorded && (this.bundleOf(ss).stale = !0)))
    }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(ss) {
      var Cs, ts;
      let ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Cs = null === (ts = globalThis.navigator) || void 0 === ts ? void 0 : ts.userAgent) && void 0 !== Cs ? Cs : "";
      const os = ss.adapterInfo;
      return "intel" === (null === os || void 0 === os ? void 0 : os.vendor) && "gen-12lp" === os.architecture && ks.includes("Windows")
    }(ss), (0, kz.I)(this.direct)
  }
  qB() {
    this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, kz.I)(this.directThisFrame)
  }
  add(ss, Cs, ts, ks) {
    let os = this.records.get(ss);
    return os || (os = this.createRecord(ss), this.records.set(ss, os)), os.recorded && Oz(os, Cs) || (this.bundleOf(os).stale = !0), this.place(os, Cs, ts, ks), os
  }
  bundleOf(ss) {
    return ss.KJ ? this.KJ : this.main
  }
  addAgain(ss, Cs, ts, ks) {
    ss.recorded || (this.bundleOf(ss).stale = !0), this.place(ss, Cs, ts, ks)
  }
  place(ss, Cs, ts, ks) {
    ss.seen = this.frame, ss.KJ && null === ss.draw && (this.KJ.stale = !0), ss.draw = Cs, this.drawn++, ts && this.slots.write(ss.slot, ts, ks) && (this.slotsFrom = Math.min(this.slotsFrom, ss.slot), this.slotsTo = Math.max(this.slotsTo, ss.slot));
    const os = this.args,
      Es = 5 * ss.slot;
    os[Es] === Cs.count && os[Es + 1] === Cs.instances && os[Es + 2] === Cs.first || (os[Es] = Cs.count, os[Es + 1] = Cs.instances, os[Es + 2] = Cs.first, this.argsDirty = !0, this.KJ.stale ||= ss.KJ)
  }
  mx() {
    this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
  }
  forEachDrawn(ss) {
    for (const Cs of this.records.values()) Cs.draw && Cs.seen === this.frame && !Cs.KJ && ss(Cs.draw, this.slots.data, Cs.slot * No / 4)
  }
  resourceDestroyed(ss) {
    this.main.stale ||= this.main.hO.has(ss), this.KJ.stale ||= this.KJ.hO.has(ss)
  }
  packGroupsChanged() {
    this.main.stale = !0, this.KJ.stale = !0
  }
  execute(ss, Cs, ts) {
    if (0 === this.drawn) return 0;
    if (this.directThisFrame) return this.encode(ss, Cs, ts, "direct"), this.drawn;
    const ks = this.host.sceneGroup(Cs);
    if (!ks) return this.main.bundle = null, this.KJ.bundle = null, this.recordedSceneGroup = null, this.encode(ss, Cs, ts, "direct"), this.drawn;
    this.recordedTarget === ts && this.recordedSceneGroup === ks || (this.recordedTarget = ts, this.recordedSceneGroup = ks, this.main.stale = !0, this.KJ.stale = !0);
    const os = this.main,
      Es = this.KJ;
    let Ps = !1;
    !os.stale && os.bundle || (os.bundle = this.record(Cs, ts, ks, "indirect"), Ps = !0);
    const Os = (0, kz.j)();
    return (Es.stale || this.rangedEpoch !== Os) && (this.rangedEpoch = Os, Es.bundle = this.drawsRanged() ? this.record(Cs, ts, ks, "KJ") : this.noRangedBundle(), Ps = !0), Ps && (this.bundles = Es.bundle ? [os.bundle, Es.bundle] : [os.bundle]), ss.executeBundles(this.bundles), ss.setBindGroup(0, ks), this.drawn
  }
  record(ss, Cs, ts, ks) {
    const os = this.device.createRenderBundleEncoder({
      label: "KJ" === ks ? "thin-bases-ranged" : "thin-bases",
      colorFormats: ss._colorFormat ? [ss._colorFormat] : [],
      depthStencilFormat: ss._depthStencilFormat,
      sampleCount: ss._sampleCount
    });
    return os.setBindGroup(0, ts), this.encode(os, ss, Cs, ks), os.finish()
  }
  noRangedBundle() {
    for (const ss of this.records.values()) ss.KJ && (ss.recorded = !1);
    return this.KJ.hO.clear(), this.KJ.stale = !1, null
  }
  drawsRanged() {
    for (const ss of this.records.values())
      if (ss.KJ && ss.draw) return !0;
    return !1
  }
  encode(ss, Cs, ts, ks) {
    const os = [];
    for (const zs of this.records.values()) "direct" !== ks && zs.KJ !== ("KJ" === ks) || (zs.recorded = !1, zs.draw && os.push(zs));
    os.sort(zz);
    const Es = "direct" === ks ? null : "KJ" === ks ? this.KJ : this.main;
    null === Es || void 0 === Es || Es.hO.clear(), this.binder.reset();
    let Ps = !1;
    for (const zs of os) {
      var Os;
      const os = zs.draw,
        hs = this.host.pipelineFor(os, Cs, ts);
      if (!hs) {
        this.host.pipelineCompiling(os, ts) ? Ps = !0 : Es && this.keep(zs, os, Es.hO);
        continue
      }
      let ps;
      if (zs.KJ && "indirect" !== ks) {
        const ss = zs.unit.owner;
        ps = "direct" === ks && (0, kz.u)(ss) || (0, kz.n)(ss) || void 0
      }
      if (Es && this.keep(zs, os, Es.hO), 0 === (null === (Os = ps) || void 0 === Os ? void 0 : Os.count)) continue;
      this.binder.bind(ss, os, hs, this.slots.bindGroup, zs.slot * No);
      const xs = 5 * zs.slot;
      if ("indirect" === ks) {
        os.indexBuffer ? ss.drawIndexedIndirect(this.argsBuffer, 4 * xs) : ss.drawIndirect(this.argsBuffer, 4 * xs);
        continue
      }
      const Ds = this.args;
      ps ? Pz(ss, null !== os.indexBuffer, Ds, xs, ps) : os.indexBuffer ? ss.drawIndexed(Ds[xs], Ds[xs + 1], Ds[xs + 2], 0, 0) : ss.draw(Ds[xs], Ds[xs + 1], Ds[xs + 2], 0)
    }
    Es && (Es.stale = Ps)
  }
  keep(ss, Cs, ts) {
    ss.recorded = !0, ss.pipelineKey = Cs.pipelineKey, ss.materialGroup = Cs.material.bindGroup, ss.vertexBuffers.length = 0, ss.vertexBuffers.push(...Cs.vertexBuffers), ss.vertexOffsets = Cs.vertexOffsets, ss.indexBuffer = Cs.indexBuffer, ss.indexFormat = Cs.indexFormat;
    for (const ks of Cs.vertexBuffers) ts.add(ks);
    Cs.indexBuffer && ts.add(Cs.indexBuffer), ts.add(Cs.material.buffer);
    for (const ks of Cs.material.bound) ks && ts.add(ks)
  }
  createRecord(ss) {
    let Cs = this.freeSlots.pop();
    return void 0 === Cs && (Cs = this.slotCount++, this.grow()), {
      unit: ss,
      slot: Cs,
      KJ: void 0 !== (0, kz.n)(ss.owner),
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
    if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.KJ.stale = !0), 5 * this.slotCount > this.args.length) {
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

function Pz(ss, Cs, ts, ks, os) {
  const Es = ts[ks + 1],
    Ps = os.data;
  for (let Os = 0; Os < os.count; Os++) {
    const os = Math.min(Ps[2 * Os], Es),
      zs = Math.min(Ps[2 * Os + 1], Es - os);
    0 !== zs && (Cs ? ss.drawIndexed(ts[ks], zs, ts[ks + 2], 0, os) : ss.draw(ts[ks], zs, ts[ks + 2], os))
  }
}

function Oz(ss, Cs) {
  if (ss.pipelineKey !== Cs.pipelineKey || ss.materialGroup !== Cs.material.bindGroup || ss.indexBuffer !== Cs.indexBuffer || ss.indexFormat !== Cs.indexFormat || ss.vertexOffsets !== Cs.vertexOffsets || ss.vertexBuffers.length !== Cs.vertexBuffers.length) return !1;
  for (let ts = 0; ts < ss.vertexBuffers.length; ts++)
    if (ss.vertexBuffers[ts] !== Cs.vertexBuffers[ts]) return !1;
  return !0
}

function zz(ss, Cs) {
  return zP(ss.draw, Cs.draw)
}

function hz(ss, Cs, ts) {
  if (ss.gpuVersion === Cs.gpuBuffersVersion) return !0;
  let ks;
  do {
    if (ks = Cs.gpuBuffersVersion, !pz(ss, Cs, ts)) return !1
  } while (Cs.gpuBuffersVersion !== ks);
  return ss.gpuVersion = ks, ss.fitInstances = 0, !0
}

function pz(ss, Cs, ts) {
  let ks = null;
  for (let Es = 0; Es < ss.slotData.length; Es++) {
    var os;
    const Ps = ss.slotData[Es],
      Os = Ps ? Cs.gpuBuffer(Ps) : ts;
    if (!Os) return !1;
    Ps && ss.layout.instanceEnds[Es] < 0 && Cs.cover(Ps, Number.POSITIVE_INFINITY), ss.buffers[Es] = Os;
    const zs = ss.HJ[Es] + (Ps ? Cs.gpuOffset(Ps) : 0);
    zs !== (null !== (os = ks) && void 0 !== os ? os : ss.offsets)[Es] && (ks ??= ss.offsets.slice(), ks[Es] = zs), ss.ends[Es] = Ps ? Cs.gpuEnd(Ps) : Os.size
  }
  return ks && (ss.offsets = ks), !0
}

function xz(ss, Cs, ts, ks) {
  if (Cs <= ss.fitInstances) return null;
  const {
    layout: os,
    ends: Es,
    offsets: Ps,
    slotData: Os,
    HJ: zs
  } = ss;
  let hs = !1;
  for (let ps = 0; ps < os.buffers.length; ps++) {
    const ss = os.instanceEnds[ps];
    if (ss < 0) continue;
    const ks = (Cs - 1) * os.buffers[ps].arrayStride + ss;
    if (Es[ps] - Ps[ps] < ks) return {
      index: ps,
      needed: ks
    };
    const xs = Os[ps];
    xs && ts.cover(xs, zs[ps] + ks) && (hs = !0)
  }
  return hs && hz(ss, ts, ks), ss.fitInstances = Cs, null
}
var Dz = ts(40893),
  qz = ts(40915);
const fz = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
  Hz = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
  Tz = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
  Mz = "atlasIdxIn",
  wz = `((vertexInputs.aPackedLightLevels >> 16u) | ${cC.b.placed}u)`,
  Xz = "u32(vertexInputs.aShaderPackItem.x)",
  Az = `${cC.b.lifeform}u`;

function Sz(ss) {
  return "item" === ss.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
}
const uz = "bloxdSpEnchant",
  nz = "floor(finalWorld[3].xyz)";

function vz(ss, Cs, ts) {
  return "placed" === Cs.kind && ss.reads[ts].includes("bloxdFragmentBlockPosition")
}

function lz(ss, Cs) {
  let [ts, ks] = ss;
  return ts === Cs.point && ks === Cs.code
}

function Vz(ss, Cs) {
  var ts;
  return null === (ts = ss.find((ss => ss[Cs]))) || void 0 === ts ? void 0 : ts[Cs]
}

function Gz(ss, Cs) {
  const ts = Vz(ss, "texture"),
    ks = Vz(ss, "enchantTier"),
    os = Vz(ss, "glow"),
    Es = Vz(ss, "overlay"),
    Ps = Es ? Cs.filter((ss => lz(ss, Es))).length : 0;
  return Es && 1 === Ps ? {
    texture: ts,
    overlay: Es,
    enchantTier: ks,
    glow: os
  } : {
    texture: ts,
    enchantTier: ks,
    glow: os
  }
}

function az(ss) {
  if ("item" === ss.kind) {
    return {
      vertexFlags: `(${Xz} & 0xffffu)`,
      varying: "vPackItem",
      value: Xz,
      flags: "(fragmentInputs.vPackItem & 0xffffu)",
      enchantTier: "(fragmentInputs.vPackItem >> 16u)"
    }
  }
  return ss.defines.BLOXD_LIGHT_WORD ? {
    vertexFlags: wz,
    varying: "vPackFlags",
    value: wz,
    flags: "fragmentInputs.vPackFlags",
    enchantTier: "0u"
  } : null
}

function Fz(ss) {
  return "lifeform" === ss.kind ? Az : "0u"
}

function Bz(ss) {
  return !!ss.BLOXD_PLUGIN_ENCHANTMENT
}

function bz(ss, Cs) {
  const {
    enchantTier: ts
  } = Cs;
  return ts && Bz(Cs.defines) && "lifeform" === Cs.kind && Uz(ss, "enchantTier") ? ts : null
}

function cz(ss, Cs) {
  return Bz(Cs.defines) && Uz(ss, "enchantSpeed")
}

function Kz(ss) {
  const {
    overlay: Cs,
    defines: ts
  } = ss;
  if (!Cs || !ts.DIFFUSE) return null;
  const ks = ts.VERTEXCOLOR || ts.INSTANCESCOLOR && ts.INSTANCES;
  return `vec4f(${Cs.colour}.rgb * uniforms.vDiffuseInfos.y${ks?" * fragmentInputs.vColor.rgb":""}, ${Cs.colour}.a)`
}
const Rz = "fragmentInputs.vPackTexture";

function Lz(ss) {
  const {
    atlas: Cs,
    defines: ts,
    texture: ks
  } = ss;
  if (Cs || !ts.DIFFUSE) return null;
  if (ks) return {
    texture: "diffuseSampler",
    ...ks
  };
  const os = {
    texture: "diffuseSampler",
    cells: null,
    layers: [],
    uv: `fragmentInputs.${1===ts.DIFFUSEDIRECTUV?"vMainUV1":2===ts.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
  };
  if ("box" !== ss.kind) return os;
  if (!ts.BLOXD_PLUGIN_ANIMATED) return {
    ...os,
    id: Rz
  };
  const Es = us.d.WGSL,
    Ps = (0, us.Db)(Es, "uAnimStatesNum"),
    Os = (0, us.cb)(Es, (0, Dz.g)(Es), Ps),
    zs = "fragmentInputs.vMainUV1";
  return {
    texture: "diffuseSampler",
    cells: `vec2f(1.0, ${Ps})`,
    layers: [Os],
    uv: `vec2f(${zs}.x, ${zs}.y * ${Ps} - ${Os})`,
    levelUv: zs,
    id: Rz
  }
}

function gz(ss, Cs) {
  return "box" === Cs.kind && !!ss.hooks.surface && null !== Lz(Cs)
}

function Uz(ss, Cs) {
  return ss.reads.fragment.includes(Cs)
}

function yz(ss) {
  return !!ss.BLOXD_LIGHTING && !ss.BLOXD_UNLIT
}

function Wz(ss, Cs, ts, ks) {
  const os = ss.filter((ss => {
    let [ts, ks] = ss;
    return "CUSTOM_FRAGMENT_BEFORE_FOG" === ts && ks === Cs
  }));
  if (1 !== os.length) throw new Error(`A model program for shader packs has ${0===os.length?"no":"more than one"} ${ks} code before fog (lite/modelShaderPack.ts)`);
  return ss.map((ss => ss === os[0] ? [ss[0], ts] : ss))
}

function iz(ss, Cs, ts, ks) {
  const {
    hooks: os
  } = ss, {
    kind: Es,
    defines: Ps
  } = Cs, Os = [...ts];
  var zs;
  Cs.atlas && os.surface && Os.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", Nk(Mz)]), "item" === Es && Os.push(["CUSTOM_VERTEX_DEFINITIONS", (0, us.h)(us.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), gz(ss, Cs) && Os.push(["CUSTOM_VERTEX_DEFINITIONS", (0, us.h)(us.d.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (zs = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${Yk}[min(u32(${zs}) - 1u, arrayLength(&${Yk}) - 1u)], ${zs} > 0.5);\n`)]);
  const hs = az(Cs);
  hs && (os.surface || os.light) && Os.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${hs.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${hs.varying} = ${hs.value};`]);
  let ps = ks;
  if (vz(ss, Cs, "fragment") && (Os.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${nz});`]), ps = [...ps, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), Uz(ss, "localPosition") && Os.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${Sz(Cs)};`]), Bz(Ps) && os.surface) {
    cz(ss, Cs) && Os.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
    const ts = bz(ss, Cs);
    ts && Os.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${ts});`]);
    const ks = (0, us.ob)(us.d.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
    ps = [...Wz(ps, (0, qz.g)(us.d.WGSL), ks, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, qz.b)(uz)]]
  }
  const {
    overlay: xs
  } = Cs;
  xs && Kz(Cs) && os.surface && (ps = ps.filter((ss => !lz(ss, xs))));
  const Ds = os.light ? function(ss) {
    return "placed" === ss.kind ? {
      name: "terrain",
      engine: (0, Gt.T)(us.d.WGSL),
      pack: (0, Gt.pb)(us.d.WGSL)
    } : ss.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
      name: "entity",
      engine: (0, Gt.I)(us.d.WGSL),
      pack: (0, Gt.kb)(us.d.WGSL)
    } : null
  }(Cs) : null;
  if (Ds && (ps = Wz(ps, Ds.engine, Ds.pack, `${Ds.name} light`), "placed" !== Es && yz(Ps))) {
    const ss = Ps.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, us.Db)(us.d.WGSL, "uEntityLightLevels") : (0, us.Nb)(us.d.WGSL, "aLightLevels");
    Os.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${Gt.e}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, Gt.nb)(us.d.WGSL, ss)])
  }
  return {
    vertexCode: Os,
    fragmentCode: ps
  }
}

function rz(ss, Cs, ts, ks) {
  return Wk(ss, Cs, ts, ks, "model")
}
const Zz = "\t@builtin(position) position: vec4f,\n";

function Qz(ss, Cs) {
  const ts = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(ss)[0];
  return `${ts}${Cs}${ss.slice(ts.length)}`
}

function Jz(ss, Cs, ts) {
  let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
  const {
    hooks: os
  } = Cs, Es = rk(Cs, ks), {
    kind: Ps,
    defines: Os
  } = ts, zs = function(ss, Cs) {
    var ts, ks, os, Es;
    const {
      defines: Ps
    } = Cs, Os = az(Cs), zs = !!Ps.FOG, hs = Bz(Ps), ps = null !== (ts = null === Os || void 0 === Os ? void 0 : Os.enchantTier) && void 0 !== ts ? ts : bz(ss, Cs) ? "fragmentInputs.vPackEnchantTier" : "0u", xs = "lifeform" === Cs.kind && !Ps.ALPHAFROMDIFFUSE;
    return {
      vertexFlags: null !== (ks = null === Os || void 0 === Os ? void 0 : Os.vertexFlags) && void 0 !== ks ? ks : Fz(Cs),
      vertexLocalPosition: Sz(Cs),
      flags: null !== (os = null === Os || void 0 === Os ? void 0 : Os.flags) && void 0 !== os ? os : Fz(Cs),
      normal: "normalW",
      alpha: xs ? "alpha * baseColor.a" : "alpha",
      alphaOut: xs ? "baseColor.a" : "alpha",
      lambert: "diffuseBase.r",
      diffuse: "diffuseColor",
      emissive: "emissiveColor",
      ambient: "uniforms.vAmbientColor",
      fogColour: zs ? "frame.vFogColor" : "vec3f(0.0)",
      fogAlpha: zs ? "1.0 - fog" : "0.0",
      enchantTier: ps,
      enchantColour: hs ? `${uz}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
      enchantSpeed: cz(ss, Cs) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
      localPosition: Uz(ss, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
      overlayColour: Kz(Cs),
      glow: null !== (Es = Cs.glow) && void 0 !== Es ? Es : null
    }
  }(Cs, ts), hs = ss.material.slots.has("uAnimDataPerTex"), ps = ss.textures.filter((ss => /^textureAtlas\d+$/.test(ss.name))).length, xs = ts.atlas && ps > 0 ? {
    count: ps,
    layers: ts.atlas.layers,
    width: ts.atlas.width,
    sampler: "textureAtlas0Sampler",
    frame: hs ? (Cs, ts) => Uo(Cs, ts, function(ss) {
      const Cs = ss.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
      return {
        kD: "frame.animTick",
        stride: "uniforms.uAnimData.y",
        count: "uniforms.uAnimData.z",
        perTexture: ss => `uniforms.uAnimDataPerTex[${ss}]${Cs}`
      }
    }(ss)) : null,
    ownLayer: hs && Cs.texel ? "fragmentInputs.texAtlasIndex" : void 0
  } : null, Ds = "placed" === Ps ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", qs = null !== xs && void 0 !== xs ? xs : Lz(ts), fs = function(ss, ts, ks) {
    let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
    const Es = `${Qk(Cs,ts)}${ut(Cs.sky,ks,Cs.stars)}${os}${jk(ss,Cs.code)}`;
    return `${(0,LC.A)()}${Es}${gk}${Ds}${Cs.code}`
  };
  let {
    vertex: Hs,
    fragment: Ts
  } = ss;
  null !== xs && void 0 !== xs && xs.ownLayer && (Hs = rz(Hs, Nk(Mz).trim(), Nk(Mz, !0).trim(), "texture word"));
  const Ms = to(os, zs);
  if (Ms) {
    const ss = vz(Cs, ts, "vertex") ? `\tbloxdSpCell = ${nz};\n` : "";
    Hs = rz(Hs, fz, `${ss}${Ms.slice(1)}${fz}`, "vertex")
  }
  const ws = `${At(Cs.sky,"input.position.xy")}${Jk(Cs,Es,function(ss,Cs){return Cs.TWOSIDEDLIGHTING?ss:`select(-(${ss}), ${ss}, fragmentInputs.frontFacing)`}(zs.normal,Os),zs.flags)}${ko(os,Cs.strict,Cs.program,qs,zs)}`;
  ws && (Ts = rz(Ts, Hz, `${ws.slice(1)}${Hz}`, "surface")), Es && Cs.sunShadow && !Os.TWOSIDEDLIGHTING && (Ts = rz(Ts, Zz, `${Zz}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
  const Xs = Po(os);
  if (Xs) {
    const ss = Eo(os, yz(Os), !0, zs);
    Ts = rz(Ts, Tz, `${ss}${Xs.slice(1)}${Tz}`, "light")
  }
  const As = gz(Cs, ts) ? ek : "";
  return {
    ...ss,
    vertex: Qz(Hs, fs(xs, !1, !1, As)),
    fragment: Qz(Ts, fs(qs, Es, !0))
  }
}
class Iz {
  constructor(ss, Cs) {
    this.resources = ss, this.epoch = Cs, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
  }
  release() {
    for (const ss of this.instances.values()) ss.released = !0, this.resources.destroyBuffer(ss.buffer);
    this.instances.clear()
  }
}

function Yz(ss) {
  return ss.failed && null !== ss.packGroup
}
class dz {
  constructor(ss, Cs, ts) {
    let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tz,
      os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new sz;
    this.device = ss, this.resources = Cs, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.kks = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new PP, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyDraws = void 0, this.skyCells = null, this.drawDefines = void 0, this.modelUniforms = new aP((ss => this.modelSlot(ss).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, KC.e)("Lite: "), this.renderStates = new nP(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.shaderPackSky = null, this.packSkyVersion = -1, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (ss, Cs) => this.keepSteady(ss, Cs), this.lists = void 0, this.slotCount = 0, this.kks = ks, this.modelMeshes = os, this.lists = new OP(os, ks, this, this.warnOnce), this.earthSkyDraws = new rO(this, ss, Cs), this.drawDefines = new XP(Cs, this.warnOnce, ((ss, Cs, ts) => this.programWithModel(ss, Cs, ts)), Yz), this.vertexLayouts = new cP(Cs, ss.limits, this.warnOnce), this.sceneLayout = lC(ss), this.frameLayout = ss.createBindGroupLayout({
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
    }), this.meshSlots = new dO(ss, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = ss.createBuffer({
      label: "meshes-zero-attribute",
      size: 16,
      usage: GPUBufferUsage.VERTEX
    }), this.thinBundle = new Ez(ss, new dO(ss, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
      pipelineFor: (ss, Cs, ts) => this.pipelineFor(ss, Cs, ts),
      pipelineCompiling: (ss, Cs) => !ss.program.failed && !1 !== this.pipelines.get(`${ss.pipelineKey}|${Cs}`),
      sceneGroup: ss => {
        const Cs = ts(ss);
        return Cs || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), Cs
      }
    }), Cs.onDestroy = ss => {
      this.thinBundle.resourceDestroyed(ss)
    }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
  }
  renderable(ss, Cs, ts) {
    let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const os = {
      order: ss,
      isTransparent: Cs,
      _direct: !Cs,
      bind: (ss, Cs) => this.createBinding(os, Cs, ts, ks)
    };
    return os
  }
  get pipelinesCompiling() {
    var ss;
    return this.compiling + (null !== (ss = this.skyCells) && void 0 !== ss && ss.compiling ? 1 : 0)
  }
  encodeEarthSkyLut(ss) {
    var Cs;
    null === (Cs = this.earthSkyDraws.earthSkyLut) || void 0 === Cs || Cs.encode(ss)
  }
  prepare(ss, Cs, ts) {
    var ks, os, Es;
    let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    this.frame++, this.view = Cs, this.drawDefines.view = Cs, this.thinBundle.qB(), this.writeFrameUniforms();
    const Os = null !== (ks = null === Ps || void 0 === Ps ? void 0 : Ps.defineFor("model")) && void 0 !== ks ? ks : 0;
    this.drawDefines.modelPackVariant = Os, this.earthSkyDraws.skyPackVariant = null !== (os = null === Ps || void 0 === Ps ? void 0 : Ps.defineFor("sky")) && void 0 !== os ? os : 0, !Ps || 0 === Os && 0 === this.earthSkyDraws.skyPackVariant || (this.packInputs ??= new WO(this.device, Ps.textureLayers(), this.sunShadow, this.shaderPackSky), this.packInputs.write(Ps, Cs.eye, Ps.hT()), this.refreshSkyPackGroups()), (0 !== (null !== (Es = null === Ps || void 0 === Ps ? void 0 : Ps.skyCellsCodeId()) && void 0 !== Es ? Es : 0) || this.skyCells) && (this.skyCells ??= new IO(this.device), this.skyCells.update(Ps)), this.lists.clear(), this.earthSkyDraws.skyBodyCover.clear(), this.slotCount = 0;
    const zs = ss.activeCamera;
    this.kks.select(zs, this.keepSteadyBase), this.modelMeshes.select(zs, Cs), this.lists.collect(ss), ts && this.earthSkyDraws.pushEarthSky(ts, ss.iblIntensity), this.thinBundle.mx(), this.uploadMeshSlots()
  }
  pushDraws(ss, Cs, ts, ks, os, Es) {
    let Ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
    const Os = Es.length;
    for (let zs = 0; zs < ts; zs++) {
      const ts = Cs[zs];
      let Os = this.retainedDraw(ss, ts, ks, os);
      if (void 0 === Os && (Os = this.drawFor(ss, ts, ks, os), this.retain(ts, Os)), Os) {
        const ss = ts.owner,
          Cs = Ps ? Ps[zs] : -1;
        Os.slotOffset = Cs < 0 ? this.writeMeshSlot(ss.getWorldMatrix().m, ss.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[Cs], 16 * Cs), Es.push(Os)
      }
    }
    return Es.length - Os
  }
  bundleDraws(ss, Cs, ts) {
    let ks = 0;
    for (const os of Cs) {
      let Cs = this.retainedDraw(ss, os, ts, !1);
      const Es = void 0 !== Cs;
      if (void 0 === Cs && (Cs = this.drawFor(ss, os, ts, !1), this.retain(os, Cs)), Cs) {
        const ss = os.owner,
          ts = this.thinBundle.add(os, Cs, ss.getWorldMatrix().m, ss.visibility);
        Es && this.steadyFrom(os, Cs, ts), ks++
      }
    }
    return ks
  }
  steadyFrom(ss, Cs, ts) {
    const ks = ss.owner,
      os = this.kks.base(ks),
      Es = ks.material,
      {
        drawState: Ps,
        instance: Os
      } = Cs.inputs.retained;
    if (!os || !Es || 1 !== ss.parts.materials.length || NO(ss) !== Es) return;
    const zs = os.steady ??= {
      unit: ss,
      material: Es,
      visibility: 1,
      draw: Cs,
      record: ts,
      drawState: Ps,
      instance: Os,
      bindGroup: null,
      gpuVersion: -1,
      fitInstances: 0,
      worldFlag: -1,
      handedFrame: -1,
      phase: this.steadyPhase++ % 8
    };
    zs.unit = ss, zs.material = Es, zs.visibility = ks.visibility, zs.draw = Cs, zs.record = ts, zs.drawState = Ps, zs.instance = Os, zs.bindGroup = Os.bindGroup, zs.gpuVersion = this.resources.gpuBuffersVersion, zs.fitInstances = Cs.inputs.fitInstances, zs.worldFlag = ks.getWorldMatrix().updateFlag, zs.handedFrame = this.frame
  }
  keepSteady(ss, Cs) {
    const ts = ss.steady;
    if (ts.handedFrame !== this.frame - 1 || (this.frame + ts.phase) % 8 === 0) return !1;
    const ks = ss.mesh,
      {
        unit: os,
        draw: Es,
        instance: Ps,
        drawState: Os
      } = ts,
      zs = ks.forcedInstanceCount || ks.zks;
    if (!ks.isVisible || ks.mps || ks.visibility !== ts.visibility || 0 === (ks.layerMask & Cs.layerMask) || ks.material !== ts.material || 0 !== ks.renderingGroupId || ks.hasVertexAlpha || !this.drawDefines.definesHold(Os, os, Os.instancing) || ts.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(Es.inputs, os, Os.instancing, Es.program) || Es.program.failed || Ps.released || zs <= 0 || zs > ts.fitInstances) return !1;
    if (Ps.frame !== this.frame && this.bindMaterial(Ps, this.modelUniforms.refreshModelUniforms(ks.JY(), Ps, Ps.model, this.view)), !Ps.bindable || Ps.bindGroup !== ts.bindGroup) return !1;
    const hs = ks.computeWorldMatrix(),
      ps = hs.updateFlag !== ts.worldFlag;
    return ts.worldFlag = hs.updateFlag, Es.instances = zs, this.thinBundle.addAgain(ts.record, Es, ps ? hs.m : null, ts.visibility), ts.handedFrame = this.frame, this.kks.drawn++, !0
  }
  retainedDraw(ss, Cs, ts, ks) {
    const os = this.inputs.get(Cs),
      Es = null === os || void 0 === os ? void 0 : os.retained;
    if (!os || !Es) return;
    const {
      drawState: Ps,
      program: Os,
      instance: zs,
      instancing: hs
    } = Es, ps = Cs.owner;
    if (DP(ps) !== hs) return;
    const xs = this.instanceCount(ps, hs);
    if (xs <= 0) return null;
    if (zs.released || Os.failed || Ps.program !== Os || !this.drawDefines.programCurrent(Ps, Cs, hs, ts) || !this.inputsStamped(os, Cs, hs, Os) || ps.isUnIndexed !== Es.unIndexed || this.indexKey(Cs) !== Es.indexData) return;
    if (Es.indexBuffer && Es.gpuVersion !== this.resources.gpuBuffersVersion) {
      const ss = this.resources.gpuBuffer(Es.indexData);
      if (!ss) return;
      Es.indexBuffer = ss, Es.gpuVersion = this.resources.gpuBuffersVersion
    }
    let Ds = !1;
    if (zs.frame !== this.frame && (Ds = this.modelUniforms.refreshModelUniforms(ss, zs, zs.model, this.view)), !this.bindMaterial(zs, Ds) || !this.withGpuBuffers(os) || !this.instanceBuffersFit(ps.name, os, xs)) return null;
    const qs = this.makeDraw(Os, os, this.renderStates.renderState(Ps.model, ps, ks, os.state), zs, xs);
    return this.setRange(qs, Cs, Es.indexBuffer, Es.indexData), qs
  }
  retain(ss, Cs) {
    const ts = this.drawDefines.drawStates.get(ss);
    if (!Cs || !ts || ts.program !== Cs.program) {
      const Cs = this.inputs.get(ss);
      return void(Cs && (Cs.retained = null))
    }
    const ks = ss.owner,
      os = ts.instancing,
      Es = this.indexKey(ss),
      Ps = Cs.inputs.retained;
    Ps ? (Ps.drawState = ts, Ps.instancing = os, Ps.program = Cs.program, Ps.instance = Cs.material, Ps.indexData = Es, Ps.unIndexed = ks.isUnIndexed, Ps.indexBuffer = Cs.indexBuffer, Ps.gpuVersion = this.resources.gpuBuffersVersion) : Cs.inputs.retained = {
      drawState: ts,
      instancing: os,
      program: Cs.program,
      instance: Cs.material,
      indexData: Es,
      unIndexed: ks.isUnIndexed,
      indexBuffer: Cs.indexBuffer,
      gpuVersion: this.resources.gpuBuffersVersion
    }
  }
  drawFor(ss, Cs, ts, ks) {
    const os = Cs.owner,
      Es = NO(Cs);
    if (!Es) return null;
    const Ps = Es.getClassName();
    let Os = null;
    if (function(ss) {
        return "LinesMesh" === ss.getClassName()
      }(os)) {
      if (! function(ss) {
          return "ShaderMaterial" === ss.getClassName() && "color" === ss.shaderPath
        }(Es)) return this.warnOnce(`lines:${Ps}`, `A LinesMesh with a ${Ps} is not drawn yet (${Es.name})`), null;
      Os = os
    } else if ("StandardMaterial" !== Ps && "LiteMaterial" !== Ps) return this.warnOnce(`class:${Ps}`, `${Ps} is not drawn yet (${Es.name})`), null;
    const zs = DP(os),
      hs = this.instanceCount(os, zs);
    if (hs <= 0) return null;
    const ps = Os ? this.lineProgramFor(os, ts, zs) : this.drawDefines.programFor(ss, Cs, Es, ts, zs);
    if (!ps || ps.failed) return null;
    const xs = Os ? null : this.drawDefines.drawStates.get(Cs).model,
      Ds = xs ? this.modelInstance(xs, ps) : this.materialInstance(os, ps);
    let qs = !1;
    if (Ds.frame !== this.frame && (Os ? ws(Ds.ubo, Os) : qs = this.modelUniforms.refreshModelUniforms(ss, Ds, Ds.model, this.view)), !this.bindMaterial(Ds, qs)) return null;
    const fs = this.meshInputs(Cs, ps, zs);
    if (!fs || !this.instanceBuffersFit(os.name, fs, hs)) return null;
    const Hs = this.indexKey(Cs);
    let Ts = null;
    if (Hs && !os.isUnIndexed && (Ts = this.resources.gpuBuffer(Hs), !Ts)) return null;
    const Ms = this.renderStates.renderState(null !== xs && void 0 !== xs ? xs : Es, os, ks, fs.state, Os ? "line-list" : "triangle-list"),
      Xs = this.makeDraw(ps, fs, Ms, Ds, hs);
    return this.setRange(Xs, Cs, Ts, Hs), Xs
  }
  indexKey(ss) {
    const Cs = MP(ss);
    return Cs ? this.resources.modelIndex(Cs) : null
  }
  setRange(ss, Cs, ts, ks) {
    ts && (ss.indexBuffer = ts, ss.indexFormat = this.resources.indexFormat(ks));
    const os = 4 * Cs.range + (ts ? 0 : 2);
    ss.unit = Cs, ss.first = Cs.parts.LT[os], ss.count = Cs.parts.LT[os + 1]
  }
  makeDraw(ss, Cs, ts, ks, os) {
    Cs.state !== ts && (Cs.state = ts, Cs.pipelineKey = `${ss.id}|${Cs.layout.key}|${ts.key}`, Cs.pipeline = null);
    const Es = Cs.draw ??= {
      program: ss,
      inputs: Cs,
      pipelineKey: "",
      layout: Cs.layout,
      state: ts,
      material: ks,
      slotOffset: 0,
      vertexBuffers: Cs.buffers,
      vertexOffsets: Cs.offsets,
      indexBuffer: null,
      indexFormat: "uint16",
      first: 0,
      count: 0,
      instances: os,
      unit: null,
      whileCompiling: null,
      needs: null,
      warms: null
    };
    return Es.program = ss, Es.pipelineKey = Cs.pipelineKey, Es.state = ts, Es.material = ks, Es.vertexOffsets = Cs.offsets, Es.indexBuffer = null, Es.instances = os, Es
  }
  instanceCount(ss, Cs) {
    switch (Cs) {
      case "thin":
        return ss.forcedInstanceCount || ss.zks;
      case "instanced":
        return this.prepareInstances(ss);
      case "none":
        return 1
    }
  }
  prepareInstances(ss) {
    const Cs = function(ss, Cs) {
      const ts = Cs._userInstancedBuffersStorage,
        ks = ss.batchUploads.get(Cs);
      if (ks) {
        var os;
        if (ks.layout === (null !== (os = null === ts || void 0 === ts ? void 0 : ts.interleavedKinds) && void 0 !== os ? os : null)) return ks;
        ks.release()
      }
      return new HC(ss, Cs, ts)
    }(this.resources, ss);
    return Cs.frame !== this.frame && Cs.pack(ss, this.modelMeshes.instanceBatch(ss), this.modelMeshes.worlds, this.frame), Cs.count
  }
  programWithModel(ss, Cs, ts) {
    const ks = this.modelSlot(ss),
      os = AP(ks, ss, ts),
      Es = this.drawDefines.modelPackKind(ss),
      Ps = Es ? function(ss, Cs, ts, ks) {
        const os = (0, ls.z)(ss, ns.g.name),
          Es = [];
        for (const {
            feature: zs,
            state: hs,
            active: ps
          }
          of ss.features) {
          var Ps, Os;
          const ss = ps ? null === (Ps = (Os = (0, RC.i)(zs)).Wf) || void 0 === Ps ? void 0 : Ps.call(Os, hs) : void 0;
          ss && Es.push(ss)
        }
        return {
          kind: Cs,
          atlas: null !== os && void 0 !== os && os.active ? (0, ns.d)(os.state) : null,
          defines: ts,
          ...Gz(Es, ks)
        }
      }(ss, Es, Cs, ks.fragmentCode) : null;
    if (Ps && function(ss) {
        const Cs = ss.defines;
        return (null === ss.atlas || !!Cs.DIFFUSE && 1 === Cs.DIFFUSEDIRECTUV) && !!Cs.NORMAL && !Cs.REFLECTION && !Cs.EMISSIVEASILLUMINATION && !Cs.LINKEMISSIVEWITHDIFFUSE
      }(Ps)) {
      const ts = this.modelPackProgram(ss, Cs, `${os}#${Es}#sp${this.drawDefines.modelPackVariant}`, ks, Ps);
      if (ts && !ts.failed) return ts
    }
    return this.programOnce(os, "standard", null, `a program for ${ss.name}`, (() => ME({
      defines: fP(Cs),
      vertexCode: ks.vertexCode,
      fragmentCode: ks.fragmentCode,
      pluginUniforms: ks.pluginUniforms
    })))
  }
  programOnce(ss, Cs, ts, ks, os) {
    const Es = this.programs.get(ss);
    if (Es || this.unbuildable.has(ss)) return null !== Es && void 0 !== Es ? Es : null;
    let Ps;
    try {
      Ps = os()
    } catch (Os) {
      return this.unbuildable.add(ss), this.warnOnce(`build:${ss}`, `could not build ${ks}: ${String(Os)}`), null
    }
    return this.createProgram(ss, Ps, Cs, ts)
  }
  refreshSkyPackGroups() {
    const ss = this.shaderPackSky;
    if (!ss || ss.version === this.packSkyVersion) return;
    this.packSkyVersion = ss.version;
    let Cs = !1;
    for (const ts of this.programs.values()) {
      const ss = ts.packParts;
      null !== ss && void 0 !== ss && ss.sky && (ts.packGroup = this.packInputs.bindGroupFor(null, ss.sunShadow, null, ss.sky, ss.noise, ss.cells), Cs = !0)
    }
    Cs && this.thinBundle.packGroupsChanged()
  }
  modelPackProgram(ss, Cs, ts, ks, os) {
    const Es = this.drawDefines.modelPackVariant,
      Ps = {
        depth: !1,
        sunShadow: RO(Es, !!this.sunShadow),
        sky: LO(Es),
        noise: gO(Es),
        cells: UO(Es)
      };
    return this.programOnce(ts, `standard-sp${Es}`, Ps, `a shader pack program for ${ss.name}, which draws without the pack`, (() => {
      const ss = function(ss) {
          return (0, gC.b)(ss, "model")
        }(Es),
        ts = iz(ss, os, ks.vertexCode, ks.fragmentCode);
      return Jz(ME({
        defines: fP(Cs),
        ...ts,
        pluginUniforms: ks.pluginUniforms
      }), ss, os, !!this.sunShadow)
    }))
  }
  lineProgramFor(ss, Cs, ts) {
    const ks = Ms(ss, ts, Cs, this.view);
    let os = this.linePrograms.get(ks);
    var Es;
    return os || (os = this.createProgram(`lines#${ks}`, (Es = function(ss) {
      const Cs = new Map;
      for (let ts = 0; ts < hs.length; ts++) ss & 1 << ts && Cs.set(hs[ts], !0);
      return Cs
    }(ks), SE({
      defines: Es,
      vertex: XE,
      fragment: AE,
      members: [],
      structName: "MaterialUniforms"
    })), "color"), this.linePrograms.set(ks, os)), os
  }
  createProgram(ss, Cs, ts) {
    let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
    const os = this.nextProgramId++,
      Es = `${ts}-${os}`,
      Ps = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
      Os = [{
        binding: 0,
        visibility: Ps,
        buffer: {
          type: "uniform"
        }
      }];
    for (const ps of Cs.textures) Os.push({
      binding: ps.binding,
      visibility: Ps,
      texture: {
        viewDimension: ps.dimension
      }
    }), Os.push({
      binding: ps.samplerBinding,
      visibility: Ps,
      sampler: {}
    });
    const zs = this.device.createBindGroupLayout({
        label: Es,
        entries: Os
      }),
      hs = {
        key: ss,
        id: os,
        kind: ts,
        program: Cs,
        vertex: this.device.createShaderModule({
          label: `${Es}-vertex`,
          code: Cs.vertex
        }),
        fragment: this.device.createShaderModule({
          label: `${Es}-fragment`,
          code: Cs.fragment
        }),
        materialLayout: zs,
        pipelineLayout: this.device.createPipelineLayout({
          label: Es,
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, zs, ...ks ? [cO(this.device, ks)] : []]
        }),
        packGroup: ks ? this.packInputs.bindGroupFor(null, ks.sunShadow, null, ks.sky, ks.noise, ks.cells) : null,
        packParts: ks,
        failed: !1
      };
    return this.programs.set(ss, hs), hs
  }
  writeFrameUniforms() {
    const ss = this.frameUniforms;
    GP(this.view, ss), this.device.queue.writeBuffer(this.frameBuffer, 0, ss)
  }
  materialInstance(ss, Cs) {
    let ts = this.materials.get(ss);
    if (!ts) {
      const Cs = new Map;
      this.materials.set(ss, Cs);
      const {
        resources: ks,
        materials: os
      } = this;
      ss.mY.addOnce((() => {
        for (const ss of Cs.values()) ss.released = !0, ks.destroyBuffer(ss.buffer);
        os.delete(ss)
      })), ts = Cs
    }
    let ks = ts.get(Cs.key);
    return ks || (ks = this.newMaterialInstance(ss, null, Cs), ts.set(Cs.key, ks)), ks
  }
  modelInstance(ss, Cs) {
    const ts = this.modelSlot(ss);
    let ks = ts.instances.get(Cs.key);
    return ks || (ks = this.newMaterialInstance(ss, ss, Cs), ts.instances.set(Cs.key, ks)), ks
  }
  modelSlot(ss) {
    var Cs;
    let ts = ss.gpu[Gs.f.lite];
    return (null === (Cs = ts) || void 0 === Cs ? void 0 : Cs.epoch) !== this.resources.epoch && (ts = new Iz(this.resources, this.resources.epoch), ss.gpu[Gs.f.lite] = ts), ts
  }
  newMaterialInstance(ss, Cs, ts) {
    const ks = ts.program.material.floats,
      os = new Float32Array(ks),
      Es = new Map;
    return {
      owner: ss,
      model: Cs,
      program: ts,
      data: os,
      uploaded: new Float32Array(ks).fill(Number.NaN),
      buffer: this.device.createBuffer({
        label: `${ss.name}-uniforms`,
        size: Math.max(16, 4 * ks),
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      textures: Es,
      ubo: new VP(ts.program.material.slots, os, Es),
      bindGroup: null,
      bound: new Array(2 * ts.program.textures.length).fill(null),
      frame: -1,
      bindable: !1,
      released: !1,
      heldVersion: -1
    }
  }
  uploadIfChanged(ss) {
    const {
      data: Cs,
      uploaded: ts
    } = ss;
    for (let ks = 0; ks < Cs.length; ks++)
      if (Cs[ks] !== ts[ks]) return ts.set(Cs), void this.device.queue.writeBuffer(ss.buffer, 0, Cs)
  }
  bindMaterial(ss, Cs) {
    return ss.frame !== this.frame && (ss.frame = this.frame, Cs || this.uploadIfChanged(ss), ss.bindable = this.bindTextures(ss)), ss.bindable
  }
  bindTextures(ss) {
    const {
      program: Cs,
      bound: ts
    } = ss, ks = Cs.program.textures;
    let os = !ss.bindGroup,
      Es = !0;
    for (let Ps = 0; Ps < ks.length; Ps++) {
      const Cs = ss.textures.get(ks[Ps].name),
        Os = Cs ? this.resources.boundTexture(Cs) : null;
      Os ? ts[2 * Ps] === Os.view && ts[2 * Ps + 1] === Os.sampler || (ts[2 * Ps] = Os.view, ts[2 * Ps + 1] = Os.sampler, os = !0) : (Cs || ss.ubo.expected.has(ks[Ps].name) || this.warnOnce(`texture:${ss.owner.name}:${ks[Ps].name}`, `${ss.owner.name} has no ${ks[Ps].name}`), Es = !1)
    }
    if (!Es) return os && (ss.bindGroup = null), !1;
    if (os) {
      const os = [{
        binding: 0,
        resource: {
          buffer: ss.buffer
        }
      }];
      for (let ss = 0; ss < ks.length; ss++) os.push({
        binding: ks[ss].binding,
        resource: ts[2 * ss]
      }), os.push({
        binding: ks[ss].samplerBinding,
        resource: ts[2 * ss + 1]
      });
      ss.bindGroup = this.device.createBindGroup({
        label: `${ss.owner.name}-material`,
        layout: Cs.materialLayout,
        entries: os
      })
    }
    return !0
  }
  writeMeshSlot(ss, Cs) {
    let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
    return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, ss, Cs, ts), this.slotCount++ * No
  }
  uploadMeshSlots() {
    this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
  }
  vertexInputs(ss, Cs, ts, ks, os) {
    let Es = this.inputs.get(ss);
    if (!Es || Es.program !== ks || !KP(Cs, Es, this.resources, os)) {
      var Ps;
      if (Es = null !== (Ps = this.vertexLayouts.resolveInputs(Cs, ts, ks, os)) && void 0 !== Ps ? Ps : void 0, !Es) return null;
      this.inputs.set(ss, Es)
    }
    return this.withGpuBuffers(Es)
  }
  meshInputs(ss, Cs, ts) {
    const ks = this.inputs.get(ss);
    if (ks && this.inputsStamped(ks, ss, ts, Cs)) return this.withGpuBuffers(ks);
    const os = ss.owner,
      Es = MP(ss),
      Ps = this.vertexInputs(ss, os, os.name, Cs, Es);
    return Ps && (Ps.geometry = wP(ss), Ps.instanceLayout = this.drawDefines.instanceLayout(os, ts)), Ps
  }
  inputsStamped(ss, Cs, ts, ks) {
    return function(ss, Cs, ts, ks) {
      return ss.program === ts && ss.geometry === wP(Cs) && ss.instanceLayout === ks
    }(ss, Cs, ks, this.drawDefines.instanceLayout(Cs.owner, ts))
  }
  withGpuBuffers(ss) {
    return hz(ss, this.resources, this.zeroBuffer) ? ss : null
  }
  instanceBuffersFit(ss, Cs, ts) {
    const ks = xz(Cs, ts, this.resources, this.zeroBuffer);
    if (ks) {
      const os = Cs.ends[ks.index] - Cs.offsets[ks.index] + Cs.HJ[ks.index];
      return this.warnOnce(`overrun:${ss}`, `${ss} draws ${ts} instances from a ${os}-byte buffer (${ks.needed} needed)`), !1
    }
    return !0
  }
  createBinding(ss, Cs, ts, ks) {
    const os = `${Cs._colorFormat}|${Cs._depthStencilFormat}|${Cs._depthCompare}|${Cs._sampleCount}`,
      Es = BC(this.device, Cs);
    if (ss === this.skyLastRenderable) {
      let ts = null;
      return {
        renderable: ss,
        pipeline: Es,
        draw: ss => ts ? this.drawSky(ss, Cs, os, ts) : 0,
        update: ss => {
          ts = ss
        }
      }
    }
    return {
      renderable: ss,
      pipeline: Es,
      draw: ss => (ks ? ks.execute(ss, Cs, os) : 0) + this.drawList(ss, Cs, os, ts)
    }
  }
  drawSky(ss, Cs, ts, ks) {
    const os = this.skyCovered(Cs, ts, ks),
      Es = os ? this.earthSkyDraws.skyBodyCover.list : this.lists.skyDraws,
      Ps = Es.length > 0;
    if (Ps) {
      var Os;
      const ts = (null !== (Os = Cs._depthCompare) && void 0 !== Os ? Os : VC).startsWith("greater") ? 0 : 1;
      ss.setViewport(0, 0, ks.targetWidth, ks.targetHeight, ts, ts)
    }
    const zs = os ? this.earthSkyDraws.skyBodyCover.draw(ss, (ks => this.drawList(ss, Cs, ts, ks))) : this.drawList(ss, Cs, ts, Es);
    return Ps && ss.setViewport(0, 0, ks.targetWidth, ks.targetHeight, 0, 1), zs
  }
  skyCovered(ss, Cs, ts) {
    const ks = this.earthSkyDraws.skyBodyCover,
      os = ks.needs.length > 0 && ks.fits(ts);
    if (!os && !ks.aheadOn(ts)) return !1;
    for (const Os of this.lists.skyDraws) this.readyDraw(Os, ss, Cs);
    let Es = os;
    for (const Os of ks.needs) Es = null !== this.pipelineFor(Os, ss, Cs) && Es;
    let Ps = !0;
    for (const Os of ks.warms) Ps = this.settledOn(Os, ss, Cs) && Ps;
    for (const Os of ks.dusk) Ps = this.settledOn(Os, ss, Cs) && Ps;
    return ks.warmedOn(Cs, Ps), Es
  }
  settledOn(ss, Cs, ts) {
    return null !== this.pipelineFor(ss, Cs, ts) || ss.program.failed || !1 === this.pipelines.get(`${ss.pipelineKey}|${ts}`)
  }
  drawList(ss, Cs, ts, ks) {
    let os = 0;
    const Es = this.binder;
    Es.reset();
    for (const Ps of ks) {
      const ks = this.readyDraw(Ps, Cs, ts);
      ks && (Es.bind(ss, ks, ks.inputs.pipeline, this.meshSlots.bindGroup, ks.slotOffset), ks.indexBuffer ? ss.drawIndexed(ks.count, ks.instances, ks.first, 0, 0) : ss.draw(ks.count, ks.instances, ks.first, 0), os++)
    }
    return os
  }
  awaitsCells(ss) {
    var Cs;
    return !(null === (Cs = ss.packParts) || void 0 === Cs || !Cs.cells) && ! function(ss) {
      var Cs;
      return null !== (Cs = QO.get(ss)) && void 0 !== Cs && Cs
    }(this.device)
  }
  readyDraw(ss, Cs, ts) {
    const ks = ss.whileCompiling && this.readyDraw(ss.whileCompiling, Cs, ts),
      os = !!this.pipelineFor(ss, Cs, ts) && (!ss.needs || !!this.pipelineFor(ss.needs, Cs, ts));
    return ss.warms && this.pipelineFor(ss.warms, Cs, ts), os ? ss : ks
  }
  pipelineFor(ss, Cs, ts) {
    var ks, os;
    if (ss.program.failed) return null;
    const Es = this.awaitsCells(ss.program),
      Ps = ss.inputs;
    if (Ps.pipeline && Ps.pipelineTarget === ts) return Es ? null : Ps.pipeline;
    const Os = `${ss.pipelineKey}|${ts}`,
      zs = this.pipelines.get(Os);
    if (void 0 !== zs) return zs && (Ps.pipeline = zs, Ps.pipelineTarget = ts), Es ? null : zs || null;
    this.pipelines.set(Os, null);
    const {
      program: hs,
      layout: ps,
      state: xs
    } = ss;
    let Ds;
    xs.canvasAlphaOne && (Ds = {
      [MC]: 1
    }), xs.gateOpen && (Ds = {
      ...Ds,
      [BE]: 1
    });
    const qs = {
      label: `standard-${hs.id}`,
      layout: hs.pipelineLayout,
      vertex: {
        module: hs.vertex,
        entryPoint: "main",
        buffers: ps.buffers
      },
      fragment: AC({
        module: hs.fragment,
        entryPoint: "main",
        constants: Ds
      }, Cs, xs.blend, xs.colourWrite, xs.blendAlpha),
      depthStencil: Cs._depthStencilFormat ? {
        format: Cs._depthStencilFormat,
        depthCompare: null !== (ks = null !== (os = xs.depthCompare) && void 0 !== os ? os : Cs._depthCompare) && void 0 !== ks ? ks : VC,
        depthWriteEnabled: xs.depthWrite,
        depthBias: xs.depthBias,
        depthBiasSlopeScale: xs.depthBiasSlopeScale
      } : void 0,
      multisample: {
        count: Cs._sampleCount
      },
      primitive: {
        topology: xs.topology,
        frontFace: xs.frontFace,
        cullMode: xs.cullMode
      }
    };
    return this.compiling++, this.device.createRenderPipelineAsync(qs).then((ss => {
      this.compiling--, this.pipelines.set(Os, ss)
    }), (ss => {
      this.compiling--, this.reportFailure(hs, Os, ss)
    })), null
  }
  forEachSunShadowCaster(ss) {
    const Cs = this.caster,
      ts = (ts, ks, os) => {
        const Es = ts.unit && function(ss) {
          const Cs = ss.material.model;
          return null !== Cs && (Cs.lifeform || Cs.item) && Cs.castsSunShadow && "triangle-list" === ss.state.topology
        }(ts) ? MP(ts.unit) : null;
        if (!Es) return;
        const Ps = ts.unit.owner;
        switch (Cs.geometry = Es, Cs.skip = Ps.noSunShadowVertices, Cs.indexed = null !== ts.indexBuffer, Cs.first = ts.first, Cs.count = ts.count, Cs.OD = ks, Cs.worldAt = os, Cs.instances = null, Cs.instanceCount = 1, Cs.thin = !1, DP(Ps)) {
          case "thin": {
            const ss = Ps._thinInstanceDataStorage.matrixData;
            if (!ss) return;
            Cs.instances = ss, Cs.instanceCount = Math.min(ts.instances, ss.length / 16), Cs.thin = !0;
            break
          }
          case "instanced": {
            const ss = this.resources.batchUploads.get(Ps);
            if (!ss || ss.frame !== this.frame || !this.writeBatchCasters(ss)) return;
            break
          }
        }
        ss(Cs)
      };
    for (const ks of this.lists.opaqueDraws) ts(ks, this.meshSlots.data, ks.slotOffset / 4);
    this.thinBundle.forEachDrawn(ts)
  }
  writeBatchCasters(ss) {
    const {
      caster: Cs
    } = this, ts = ss.packedMatrices, ks = ss.count;
    Cs.instances = ts, Cs.instanceCount = ks;
    let os = -1;
    for (let Es = 0; Es < ks; Es++) {
      const Cs = ez(ss.packedRowMesh(Es));
      Cs && os < 0 ? (this.casterWorlds.length < 16 * ks && (this.casterWorlds = new Float32Array(ts.length)), this.casterWorlds.set(ts.subarray(0, 16 * Es)), os = Es) : !Cs && os >= 0 && (this.casterWorlds.set(ts.subarray(16 * Es, 16 * Es + 16), 16 * os), os++)
    }
    return os >= 0 && (Cs.instances = this.casterWorlds, Cs.instanceCount = os), Cs.instanceCount > 0
  }
  async reportFailure(ss, Cs, ts) {
    const ks = [];
    let os = !0;
    for (const [Es, Ps] of [
        ["vertex", ss.vertex],
        ["fragment", ss.fragment]
      ]) {
      const ss = await Ps.getCompilationInfo();
      for (const Cs of ss.messages) os &&= "error" !== Cs.type, ks.push(`${Es}:${Cs.lineNum}:${Cs.linePos} ${Cs.type}: ${Cs.message}`)
    }
    if (os && !ss.packGroup) return this.pipelines.set(Cs, !1), console.error(`Lite: pipeline ${Cs} failed`, ts), void DC(this.device, "mesh", ss.kind, ts);
    ss.failed || (ss.failed = !0, console.error(`Lite: program ${ss.id} failed`, ts, ks.join("\n"), {
      program: ss.program,
      key: ss.key
    }), DC(this.device, "mesh", ss.kind, ts, os ? null : ks[0]))
  }
}

function ez(ss) {
  var Cs, ts;
  const ks = null === (Cs = ss.E_) || void 0 === Cs || null === (ts = Cs.aShaderPackItem) || void 0 === ts ? void 0 : ts.x;
  return void 0 !== ks && 0 !== (ks & cC.i)
}
var Nz = ts(56597),
  mz = ts(56602),
  jz = ts(56610),
  sh = ts(56555);
const Ch = [0, 3, 1, 4, 2, 5];

function th(ss, Cs, ts, ks, os) {
  const Es = ts[0].width;
  try {
    return os ? function(ss, Cs, ts) {
      const ks = (0, sh.c)(ss, ts, ts, 6);
      for (let os = 0; os < 6; os++)(0, sh.g)(ss, ks, os, Cs[Ch[os]], {
        invertY: !1
      });
      return ks.texture
    }(ss, ts, Es) : function(ss, Cs, ts, ks) {
      const os = ss.createTexture({
        label: "sink-cube",
        size: {
          width: ts,
          height: ts,
          depthOrArrayLayers: 6
        },
        format: ks,
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
        textureBindingViewDimension: "cube"
      });
      for (let Es = 0; Es < 6; Es++) ss.queue.copyExternalImageToTexture({
        source: Cs[Ch[Es]]
      }, {
        texture: os,
        origin: {
          x: 0,
          y: 0,
          z: Es
        }
      }, {
        width: ts,
        height: ts
      });
      return os
    }(Cs, ts, Es, 1 === ks ? "r8unorm" : "rgba8unorm")
  } finally {
    kh(ts)
  }
}

function kh(ss) {
  for (const Cs of null !== ss && void 0 !== ss ? ss : []) null === Cs || void 0 === Cs || Cs.close()
}
async function oh(ss) {
  const Cs = [],
    ts = [];
  if (await Promise.all(ss.map(((ss, ks) => (Cs[ks] = null, ss.then((ss => {
      Cs[ks] = ss
    }), (ss => {
      ts.push(ss)
    })))))), ts.length > 0) throw kh(Cs), ts[0];
  return Cs
}
class Eh {
  constructor(ss) {
    this.capacity = ss, this.starts = [], this.lengths = [], this.used = 0, ss > 0 && (this.starts.push(0), this.lengths.push(ss))
  }
  allocate(ss) {
    let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.capacity;
    const {
      starts: ts,
      lengths: ks
    } = this;
    for (let os = 0; os < ts.length && ts[os] + ss <= Cs; os++) {
      if (ks[os] < ss) continue;
      const Cs = ts[os];
      return ks[os] === ss ? (ts.splice(os, 1), ks.splice(os, 1)) : (ts[os] += ss, ks[os] -= ss), this.used += ss, Cs
    }
    return -1
  }
  free(ss, Cs) {
    this.used -= Cs;
    const ts = Math.min(ss + Cs, this.capacity);
    ts > ss && this.release(ss, ts - ss)
  }
  take(ss, Cs) {
    const {
      starts: ts,
      lengths: ks
    } = this;
    let os = ts.length - 1;
    for (; os >= 0 && ts[os] > ss;) os--;
    if (os < 0 || ss + Cs > ts[os] + ks[os]) throw new Error(`RangeAllocator: [${ss}, ${ss+Cs}) is not free`);
    const Es = ts[os] + ks[os];
    ts[os] === ss ? Es === ss + Cs ? (ts.splice(os, 1), ks.splice(os, 1)) : (ts[os] = ss + Cs, ks[os] = Es - ss - Cs) : (ks[os] = ss - ts[os], Es > ss + Cs && (ts.splice(os + 1, 0, ss + Cs), ks.splice(os + 1, 0, Es - ss - Cs))), this.used += Cs
  }
  grow(ss) {
    const Cs = this.capacity;
    this.capacity = ss, this.release(Cs, ss - Cs)
  }
  truncate(ss) {
    const {
      starts: Cs,
      lengths: ts
    } = this;
    for (let ks = Cs.length - 1; ks >= 0 && Cs[ks] + ts[ks] > ss; ks--) Cs[ks] >= ss ? (Cs.splice(ks, 1), ts.splice(ks, 1)) : ts[ks] = ss - Cs[ks];
    this.capacity = ss
  }
  release(ss, Cs) {
    const {
      starts: ts,
      lengths: ks
    } = this;
    let os = 0,
      Es = ts.length;
    for (; os < Es;) {
      const Cs = os + Es >> 1;
      ts[Cs] < ss ? os = Cs + 1 : Es = Cs
    }
    const Ps = os,
      Os = Ps > 0 && ts[Ps - 1] + ks[Ps - 1] === ss,
      zs = Ps < ts.length && ss + Cs === ts[Ps];
    Os && zs ? (ks[Ps - 1] += Cs + ks[Ps], ts.splice(Ps, 1), ks.splice(Ps, 1)) : Os ? ks[Ps - 1] += Cs : zs ? (ts[Ps] = ss, ks[Ps] += Cs) : (ts.splice(Ps, 0, ss), ks.splice(Ps, 0, Cs))
  }
}
const Ph = 256;
class Oh {
  constructor(ss, Cs) {
    let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
      ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
    this.device = ss, this.onReplaced = Cs, this.mergeGap = ts, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.LT = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
    const os = Math.max(Ph, Math.ceil(ks / Ph) * Ph);
    this.bytes = new Uint8Array(os), this.words = new Uint32Array(this.bytes.buffer), this.LT = new Eh(os / Ph)
  }
  get buffer() {
    return this.gpu ??= this.createGpu(this.bytes.byteLength)
  }
  static slotBytes(ss) {
    return Math.max(1, Math.ceil(ss / Ph)) * Ph
  }
  allocate(ss) {
    let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
      ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss;
    const ks = Oh.slotBytes(ss),
      os = ks / Ph;
    let Es = this.LT.allocate(os);
    Es < 0 && (this.grow(this.LT.capacity + os), Es = this.LT.allocate(os));
    const Ps = Es * Ph;
    return this.growTo(Ps + Math.max(ts, ks)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, Ps, Ps + ks), Cs && this.bytes.set(new Uint8Array(Cs.buffer, Cs.byteOffset, Math.min(Cs.byteLength, ks)), Ps), this.markDirty(Ps, Ps + ks), Ps
  }
  growTo(ss) {
    const Cs = Math.ceil(ss / Ph);
    Cs > this.LT.capacity && this.grow(Cs)
  }
  free(ss, Cs) {
    this.freed.push(ss, Cs)
  }
  write(ss, Cs, ts, ks) {
    let os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
    if (ks <= 0) return;
    ks <= 1024 && 0 === (3 & (ss | ts | ks)) ? this.copyWords(ss >> 2, Cs.buffer, ts >> 2, ks >> 2) : this.bytes.set(new Uint8Array(Cs.buffer, ts, ks), ss);
    let Es = ss + ks;
    if (os) {
      const Cs = ss + 4 * Math.ceil(ks / 4);
      this.bytes.fill(0, Es, Cs), Es = Cs
    }
    this.markDirty(ss, Es)
  }
  copyWords(ss, Cs, ts, ks) {
    let os = this.sourceWords.get(Cs);
    os || (os = new Uint32Array(Cs, 0, Cs.byteLength >> 2), this.sourceWords.set(Cs, os));
    const Es = this.words;
    for (let Ps = 0; Ps < ks; Ps++) Es[ss + Ps] = os[ts + Ps]
  }
  move(ss, Cs, ts) {
    this.bytes.copyWithin(Cs, ss, ss + ts), this.markDirty(Cs, Cs + ts)
  }
  flush() {
    for (const Cs of this.retired) this.onReplaced(Cs), Cs.destroy();
    this.retired.length = 0;
    const ss = this.dirtyStarts.length;
    if (ss > 0) {
      const {
        dirtyStarts: Cs,
        dirtyEnds: ts,
        order: ks
      } = this;
      ks.length = ss;
      for (let Os = 0; Os < ss; Os++) ks[Os] = Os;
      ss > 1 && ks.sort(((ss, ts) => Cs[ss] - Cs[ts]));
      const os = this.mergeGap;
      let Es = Cs[ks[0]],
        Ps = ts[ks[0]];
      for (let Os = 1; Os < ss; Os++) {
        const ss = ks[Os];
        Cs[ss] - Ps <= os ? Ps = Math.max(Ps, ts[ss]) : (this.send(Es, Ps), Es = Cs[ss], Ps = ts[ss])
      }
      this.send(Es, Ps), Cs.length = 0, ts.length = 0
    }
    this.holding = !1
  }
  mx() {
    this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
    const ss = this.freed;
    for (let Cs = 0; Cs < ss.length; Cs += 2) this.LT.free(ss[Cs] / Ph, ss[Cs + 1] / Ph);
    ss.length = 0
  }
  send(ss, Cs) {
    this.device.queue.writeBuffer(this.gpu, ss, this.bytes.buffer, ss, Cs - ss);
    for (const ts of this.replaced) {
      const ks = Math.min(Cs, ts.size);
      ks > ss && this.device.queue.writeBuffer(ts, ss, this.bytes.buffer, ss, ks - ss)
    }
  }
  markDirty(ss, Cs) {
    ss &= -4, Cs = Cs + 3 & -4, this.holding ? (this.dirtyStarts.push(ss), this.dirtyEnds.push(Cs)) : this.send(ss, Cs)
  }
  grow(ss) {
    const Cs = this.LT.capacity,
      ts = Math.max(2 * Cs, ss),
      ks = new Uint8Array(ts * Ph);
    ks.set(this.bytes);
    const os = this.gpu;
    this.gpu = this.createGpu(ks.byteLength), this.bytes = ks, this.words = new Uint32Array(ks.buffer), this.LT.grow(ts), os && (this.replaced.push(os), this.onReplaced(os)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, Cs * Ph)
  }
  createGpu(ss) {
    return this.device.createBuffer({
      label: "sink-dynamic-arena",
      size: ss,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
    })
  }
}

function zh(ss) {
  return Array.isArray(ss) ? new Float32Array(ss) : ss
}

function hh(ss, Cs, ts, ks, os) {
  const Es = Ys(os),
    Ps = Math.min(os, ks.byteLength);
  if (Es === Ps && ks.byteOffset % 4 === 0) return void ss.queue.writeBuffer(Cs, ts, ks.buffer, ks.byteOffset, Es);
  const Os = new Uint8Array(Es);
  Os.set(new Uint8Array(ks.buffer, ks.byteOffset, Ps)), ss.queue.writeBuffer(Cs, ts, Os)
}

function ph(ss, Cs, ts) {
  const ks = "linear",
    os = "nearest";
  let Es = os,
    Ps = os,
    Os = "nearest",
    zs = !Cs;
  switch (ss) {
    case 11:
      Es = ks, Ps = ks;
      break;
    case 3:
      Es = ks, Ps = ks, Os = Cs ? "linear" : "nearest";
      break;
    case 8:
      Os = Cs ? "linear" : "nearest";
      break;
    case 4:
      break;
    case 5:
      Ps = ks;
      break;
    case 6:
      Ps = ks, Os = Cs ? "linear" : "nearest";
      break;
    case 7:
      Ps = ks, zs = !0;
      break;
    case 9:
      Es = ks;
      break;
    case 10:
      Es = ks, Os = Cs ? "linear" : "nearest";
      break;
    case 2:
      Es = ks, Ps = ks, ts > 1 ? (Os = "linear", zs = !1) : zs = !0;
      break;
    case 12:
      Es = ks, zs = !0;
      break;
    default:
      zs = !0
  }
  return ts > 1 && !zs ? {
    magFilter: ks,
    minFilter: ks,
    mipmapFilter: "linear",
    maxAnisotropy: ts
  } : {
    magFilter: Es,
    minFilter: Ps,
    mipmapFilter: Os,
    ...zs ? {
      lodMinClamp: 0,
      lodMaxClamp: 0
    } : {}
  }
}

function xh(ss) {
  return 0 === ss ? "clamp-to-edge" : 2 === ss ? "mirror-repeat" : "repeat"
}
class Dh {
  constructor(ss, Cs) {
    let {
      vertexArena: ts = !0
    } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    this.engine = ss, this.device = Cs, this.buffers = new WeakMap, this.Rts = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.handleBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = ts ? this.createArena() : null
  }
  createArena() {
    return new Oh(this.device, (ss => {
      var Cs;
      null === (Cs = this.onDestroy) || void 0 === Cs || Cs.call(this, ss), this.gpuBuffersVersion++
    }))
  }
  rebind(ss, Cs) {
    this.engine = ss, this.device = Cs, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.handleBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
    for (const ts of this.liveUploads) ts.rebind();
    for (const ts of this.rebindWaiters.splice(0)) ts()
  }
  flushUploads() {
    var ss;
    null === (ss = this.arena) || void 0 === ss || ss.flush()
  }
  endUploadFrame() {
    var ss;
    null === (ss = this.arena) || void 0 === ss || ss.mx()
  }
  vertexBufferCreated(ss, Cs, ts) {
    let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ts ? "sink-dynamic-vertices" : "sink-vertices";
    this.bufferDeleted(ss);
    const os = zh(Cs);
    ss.capacity = os.byteLength, this.buffers.set(ss, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: ts && null !== this.arena,
      pending: os,
      ownsPending: !1,
      usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: ks
    })
  }
  vertexBufferUpdated(ss, Cs) {
    let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
      ks = arguments.length > 3 ? arguments[3] : void 0;
    const os = this.buffers.get(ss);
    if (!os) return;
    const Es = zh(Cs),
      Ps = void 0 === ks ? Es.byteLength : Math.min(ks, Es.byteLength);
    this.update(os, Es, ts, Ps)
  }
  vertexBufferFloatsUpdated(ss, Cs, ts, ks) {
    const os = this.buffers.get(ss);
    if (!os) return;
    const Es = ts * Float32Array.BYTES_PER_ELEMENT,
      Ps = (ks - ts) * Float32Array.BYTES_PER_ELEMENT;
    os.slot >= 0 && Ps > 0 && Es + Ps <= os.size ? this.writeSlot(os, Es, Cs, Cs.byteOffset + Es, Ps, !1) : os.gpu && Ps > 0 && Es + Ps <= os.gpu.size ? this.device.queue.writeBuffer(os.gpu, Es, Cs.buffer, Cs.byteOffset + Es, Ps) : this.update(os, Cs.subarray(ts, ks), Es, Ps)
  }
  indexBufferCreated(ss, Cs) {
    let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
    this.bufferDeleted(ss);
    const ks = function(ss) {
      if (ss instanceof Uint16Array || ss instanceof Uint32Array) return ss;
      for (let Cs = 0; Cs < ss.length; Cs++)
        if (ss[Cs] >= 65535) return new Uint32Array(ss);
      return new Uint16Array(ss)
    }(Cs);
    ss.is32Bits = 4 === ks.BYTES_PER_ELEMENT, ss.capacity = ks.byteLength, this.buffers.set(ss, {
      gpu: null,
      slot: -1,
      slotBytes: 0,
      size: 0,
      arena: !1,
      pending: ks,
      ownsPending: ks !== Cs,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      label: ts
    })
  }
  bufferDeleted(ss) {
    const Cs = this.buffers.get(ss);
    null !== Cs && void 0 !== Cs && Cs.gpu ? (this.destroyBuffer(Cs.gpu), this.gpuBuffersVersion++) : Cs && Cs.slot >= 0 && (this.arena.free(Cs.slot, Cs.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(ss)
  }
  update(ss, Cs, ts, ks) {
    if (ss.slot >= 0) this.updateSlot(ss, Cs, ts, ks);
    else if (ss.gpu) {
      if (ts + Ys(ks) > ss.gpu.size) {
        const Cs = this.device.createBuffer({
            label: ss.label,
            size: Ys(Math.max(2 * ss.gpu.size, ts + ks)),
            usage: ss.usage | GPUBufferUsage.COPY_SRC
          }),
          os = this.device.createCommandEncoder();
        os.copyBufferToBuffer(ss.gpu, 0, Cs, 0, ss.gpu.size), this.device.queue.submit([os.finish()]), this.destroyBuffer(ss.gpu), this.gpuBuffersVersion++, ss.gpu = Cs
      }
      hh(this.device, ss.gpu, ts, Cs, ks)
    } else {
      const Es = new Uint8Array(Cs.buffer, Cs.byteOffset, ks),
        Ps = ss.pending;
      if (Ps && ss.ownsPending && ts + ks <= Ps.byteLength) new Uint8Array(Ps.buffer, Ps.byteOffset, Ps.byteLength).set(Es, ts);
      else if (Ps && 0 === ts && ks === Ps.byteLength && Cs.byteLength === ks) ss.pending = Cs, ss.ownsPending = !1;
      else {
        var os;
        const Cs = new Uint8Array(Math.max(null !== (os = null === Ps || void 0 === Ps ? void 0 : Ps.byteLength) && void 0 !== os ? os : 0, ts + ks));
        Ps && Cs.set(new Uint8Array(Ps.buffer, Ps.byteOffset, Ps.byteLength)), Cs.set(Es, ts), ss.pending = Cs, ss.ownsPending = !0
      }
    }
  }
  updateSlot(ss, Cs, ts, ks) {
    const os = this.arena;
    ts + Ys(ks) > ss.size && (ss.size = Ys(Math.max(2 * ss.size, ts + ks)), os.growTo(ss.slot + ss.size), this.gpuBuffersVersion++), 0 === ks ? this.writeSlot(ss, ts, fh, 0, 4, !1) : this.writeSlot(ss, ts, Cs, Cs.byteOffset, ks, !0)
  }
  writeSlot(ss, Cs, ts, ks, os, Es) {
    const Ps = Cs + (Es ? Ys(os) : os);
    Ps > ss.slotBytes && this.moveSlot(ss, Ps), this.arena.write(ss.slot + Cs, ts, ks, os, Es)
  }
  moveSlot(ss, Cs) {
    const ts = this.arena,
      ks = Oh.slotBytes(Math.max(Cs, Math.min(2 * ss.slotBytes, ss.size))),
      os = ts.allocate(ks, null, ss.size);
    ts.move(ss.slot, os, ss.slotBytes), ts.free(ss.slot, ss.slotBytes), ss.slot = os, ss.slotBytes = ks, this.gpuBuffersVersion++
  }
  cover(ss, Cs) {
    const ts = this.buffers.get(ss);
    if (!ts || ts.slot < 0) return !1;
    const ks = Math.min(Cs, ts.size);
    return !(ks <= ts.slotBytes) && (this.moveSlot(ts, ks), !0)
  }
  destroyBuffer(ss) {
    var Cs;
    null === (Cs = this.onDestroy) || void 0 === Cs || Cs.call(this, ss), ss.destroy()
  }
  gpuBuffer(ss) {
    const Cs = this.buffers.get(ss);
    if (!Cs) return null;
    if (Cs.slot >= 0) return this.arena.buffer;
    if (Cs.arena && Cs.pending) {
      const ss = Cs.pending,
        ts = this.arena;
      return Cs.size = Ys(ss.byteLength), Cs.slotBytes = Oh.slotBytes(function(ss) {
        const Cs = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength);
        let ts = Cs.length;
        if (ss.byteOffset % 4 === 0) {
          for (; ts % 4 !== 0 && 0 === Cs[ts - 1];) ts--;
          if (ts % 4 === 0) {
            const Cs = new Uint32Array(ss.buffer, ss.byteOffset, ts / 4);
            let ks = Cs.length;
            for (; ks > 0 && 0 === Cs[ks - 1];) ks--;
            ts = 4 * ks
          }
        }
        for (; ts > 0 && 0 === Cs[ts - 1];) ts--;
        return ts
      }(ss)), Cs.slot = ts.allocate(Cs.slotBytes, ss, Cs.size), Cs.pending = null, ts.buffer
    }
    if (!Cs.gpu && Cs.pending) {
      const ss = Cs.pending;
      Cs.gpu = this.device.createBuffer({
        label: Cs.label,
        size: Ys(ss.byteLength),
        usage: Cs.usage
      }), hh(this.device, Cs.gpu, 0, ss, ss.byteLength), Cs.pending = null
    }
    return Cs.gpu
  }
  gpuOffset(ss) {
    var Cs, ts;
    const ks = null !== (Cs = null === (ts = this.buffers.get(ss)) || void 0 === ts ? void 0 : ts.slot) && void 0 !== Cs ? Cs : -1;
    return ks < 0 ? 0 : ks
  }
  gpuEnd(ss) {
    var Cs, ts;
    const ks = this.buffers.get(ss);
    return ks ? ks.slot >= 0 ? ks.slot + ks.size : null !== (Cs = null === (ts = ks.gpu) || void 0 === ts ? void 0 : ts.size) && void 0 !== Cs ? Cs : 0 : 0
  }
  vertexInput(ss, Cs, ts) {
    var ks, os, Es, Ps;
    return null !== (ks = null !== (os = ts && this.modelInput(ts, Cs)) && void 0 !== os ? os : null === (Es = null !== (Ps = this.Rts.get(ss)) && void 0 !== Ps ? Ps : this.batchUploads.get(ss)) || void 0 === Es ? void 0 : Es.inputs[Cs]) && void 0 !== ks ? ks : null
  }
  modelInput(ss, Cs) {
    const ts = this.geometrySlot(ss);
    let ks = ts.inputs.get(Cs);
    if (void 0 === ks) {
      const os = ss.vertexAttributes.find((ss => ss.kind === Cs));
      ks = os ? new TC(this.modelKey(ts, os.data, !1), os.offset, os.stride, os.components, !1, os.glType, os.isNormalized) : null, ts.inputs.set(Cs, ks)
    }
    return ks
  }
  modelIndex(ss) {
    return ss.indexData && this.modelKey(this.geometrySlot(ss), ss.indexData, !0)
  }
  geometrySlot(ss) {
    var Cs;
    let ts = ss.gpu[Gs.f.lite];
    if ((null === (Cs = ts) || void 0 === Cs ? void 0 : Cs.epoch) !== this.epoch) {
      const Cs = new Map,
        ks = () => {
          for (const ss of Cs.values()) this.bufferDeleted(ss)
        },
        os = ss => {
          const ts = Cs.get(ss);
          ts && this.vertexBufferUpdated(ts, ss)
        };
      ts = {
        keys: Cs,
        inputs: new Map,
        release: ks,
        updated: os,
        epoch: this.epoch
      }, ss.gpu[Gs.f.lite] = ts
    }
    return ts
  }
  modelKey(ss, Cs, ts) {
    let ks = ss.keys.get(Cs);
    if (!ks) {
      if (ts) {
        const ss = {
          capacity: 0,
          is32Bits: !1
        };
        this.indexBufferCreated(ss, Cs, "model-indices"), ks = ss
      } else ks = {
        capacity: 0
      }, this.vertexBufferCreated(ks, Cs, !1, "model-vertices");
      ss.keys.set(Cs, ks)
    }
    return ks
  }
  indexFormat(ss) {
    return ss.is32Bits ? "uint32" : "uint16"
  }
  get texturesLoading() {
    return this.pending
  }
  releaseSlot(ss, Cs) {
    --ss.refs > 0 || (this.releaseTexture(ss), kh(ss.images), null !== Cs && this.textures.delete(Cs))
  }
  load(ss, Cs) {
    const {
      epoch: ts
    } = this, ks = Cs.decoded = async function(ss) {
      if ("cube" === ss.kind) return async function(ss) {
        if (6 !== ss.length) throw new Error(`${ss.length} files where six faces were expected`);
        const Cs = await oh(ss.map((ss => CC(ss)))),
          ts = Cs[0].width;
        return oh(Cs.map((async ss => {
          if (ss.width === ts && ss.height === ts) return ss;
          try {
            return await createImageBitmap(ss, {
              ...ms,
              resizeWidth: ts,
              resizeHeight: ts
            })
          } finally {
            ss.close()
          }
        })))
      }(ss.files);
      if ("data" === ss.kind && ss.data) return [await createImageBitmap(new Blob([ss.data]), ms)];
      return [await CC(qh(ss))]
    }(ss.source).then((ss => {
      0 === Cs.refs || ts !== this.epoch ? kh(ss) : Cs.images = ss
    }));
    this.track(Cs, qh(ss.source), ks, (() => {
      Cs.wanted && !Cs.failed && Cs.refs > 0 && this.upload(ss, Cs)
    }))
  }
  canvasUpdated(ss, Cs, ts) {
    const {
      state: ks
    } = this.textureSlot(ss);
    ks.dynamicSource = {
      invertY: Cs,
      premultiplied: ts
    }, ks.dynamic && this.pushDynamic(ss.source, ks)
  }
  bindEngineTexture(ss, Cs) {
    this.handleBindings.set(ss, Cs)
  }
  async atlasArrays(ss) {
    const {
      device: Cs,
      epoch: ts
    } = this;
    let ks;
    try {
      ks = await kC(Cs, ss)
    } catch (Es) {
      if (ts === this.epoch) {
        if (!xC(Cs)) throw Es;
        await new Promise((ss => {
          this.rebindWaiters.push(ss)
        }))
      }
      return this.atlasArrays(ss)
    }
    if (ks.forEach(((Cs, ts) => {
        this.atlasSources.has(Cs) || this.atlasSources.set(Cs, {
          sources: ss,
          index: ts,
          stride: ks[0].layers
        })
      })), ts !== this.epoch) return ks;
    const os = (0, Nz.b)(this.engine, {
      magFilter: "nearest",
      minFilter: "nearest",
      mipmapFilter: "linear",
      addressModeU: "repeat",
      addressModeV: "repeat"
    });
    for (const Ps of ks) this.handleBindings.has(Ps) || this.handleBindings.set(Ps, {
      view: Ps.texture.createView({
        dimension: "2d-array"
      }),
      sampler: os
    });
    return ks
  }
  boundTexture(ss) {
    const Cs = this.handleBindings.get(ss);
    if (Cs) return Cs;
    const ts = this.atlasSources.get(ss);
    if (ts) return this.rebuildAtlas(ss, ts), null;
    const ks = ss;
    if (ks.released) return null;
    const os = this.textureSlot(ks, !0),
      {
        state: Es
      } = os;
    if (!Es.view && (Es.wanted = !0, Es.loading || Es.failed || this.upload(ks, Es), !Es.view)) return null;
    const Ps = this.chosenSampler(ks, os),
      Os = os.bound;
    return Os && Os.view === Es.view && Os.sampler === Ps ? Os : (os.bound = {
      view: Es.view,
      sampler: Ps
    }, os.bound)
  }
  rebuildAtlas(ss, Cs) {
    let {
      sources: ts,
      index: ks,
      stride: os
    } = Cs;
    if (this.atlasRebuilds.has(ss)) return;
    this.atlasRebuilds.add(ss);
    const {
      epoch: Es
    } = this;
    this.atlasArrays(ts).then((Cs => {
      Cs[0].layers === os && Cs[ks] ? Es === this.epoch && this.handleBindings.set(ss, this.handleBindings.get(Cs[ks])) : console.error(`Lite: the new device splits the atlas ${sC(ts.urls[0])} into other arrays than its materials read`)
    }), (ss => {
      console.error(`Lite: could not build the atlas ${sC(ts.urls[0])} again on a new device`, ss)
    }))
  }
  textureLoaded(ss) {
    var Cs, ts;
    return null !== (Cs = null === (ts = this.heldSlot(ss)) || void 0 === ts ? void 0 : ts.state.decoded) && void 0 !== Cs ? Cs : null
  }
  textureFailed(ss) {
    var Cs;
    return !0 === (null === (Cs = this.heldSlot(ss)) || void 0 === Cs ? void 0 : Cs.state.failed)
  }
  heldSlot(ss) {
    const Cs = ss.gpu[Gs.f.lite];
    return (null === Cs || void 0 === Cs ? void 0 : Cs.epoch) === this.epoch ? Cs : void 0
  }
  chosenSampler(ss, Cs) {
    const {
      samplingMode: ts,
      wrapU: ks,
      wrapV: os
    } = ss.sampler, Es = Cs.state.hasMips, Ps = function(ss, Cs) {
      const {
        bilinear: ts,
        trilinear: ks
      } = Gs.h;
      return !Cs && ss !== ts || 11 !== ss && ss !== ks && ss !== ts ? 1 : 4
    }(ts, Es), Os = Cs.sampler;
    if (Os && Os.samplingMode === ts && Os.hasMips === Es && Os.anisotropy === Ps && Os.wrapU === ks && Os.wrapV === os) return Os.sampler;
    const zs = this.samplerFor(ts, Es, Ps, ks, os);
    return Cs.sampler = {
      samplingMode: ts,
      hasMips: Es,
      anisotropy: Ps,
      wrapU: ks,
      wrapV: os,
      sampler: zs
    }, zs
  }
  releaseTexture(ss) {
    var Cs, ts;
    ss.view && (null === (ts = this.onDestroy) || void 0 === ts || ts.call(this, ss.view));
    null === (Cs = ss.destroy) || void 0 === Cs || Cs.call(ss)
  }
  textureSlot(ss) {
    let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    const ts = ss.gpu[Gs.f.lite];
    if ((null === ts || void 0 === ts ? void 0 : ts.epoch) === this.epoch) return ts;
    const ks = function(ss) {
      let {
        source: Cs,
        sampler: ts
      } = ss;
      return "canvas" === Cs.kind ? null : `${Cs.kind}|${qh(Cs)}|${ts.noMipmap}|${ts.samplingMode}|${ts.invertY}`
    }(ss);
    let os = null === ks ? void 0 : this.textures.get(ks);
    var Es;
    os || (os = {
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
      dynamicSource: null !== (Es = null === ts || void 0 === ts ? void 0 : ts.state.dynamicSource) && void 0 !== Es ? Es : null
    }, null !== ks && (this.textures.set(ks, os), this.load(ss, os), Cs && !ts && this.firstBindDecodes++));
    os.refs++;
    const Ps = os,
      {
        epoch: Os
      } = this,
      zs = {
        state: os,
        bound: null,
        sampler: null,
        release: () => {
          Os === this.epoch && this.releaseSlot(Ps, ks)
        },
        epoch: Os
      };
    return ss.gpu[Gs.f.lite] = zs, zs
  }
  samplerFor(ss, Cs, ts, ks, os) {
    const Es = `${ss}|${Cs}|${ts}|${ks}|${os}`;
    let Ps = this.samplers.get(Es);
    if (!Ps) {
      const Os = {
        ...ph(ss, Cs, ts),
        addressModeU: xh(ks),
        addressModeV: xh(os)
      };
      Ps = (0, Nz.b)(this.engine, Os), this.samplers.set(Es, Ps)
    }
    return Ps
  }
  upload(ss, Cs) {
    const {
      source: ts,
      sampler: ks
    } = ss;
    Cs.hasMips = !ks.noMipmap, "canvas" === ts.kind ? this.createDynamic(ts, Cs) : "cube" === ts.kind ? this.uploadCube(Cs, ts.luminance) : this.uploadImage(Cs, !0 === ks.invertY, ts.url)
  }
  uploadImage(ss, Cs, ts) {
    const [ks] = ss.images;
    ss.images = null;
    const {
      epoch: os
    } = this, Es = (0, mz.e)(this.engine, ks, {
      mipMaps: ss.hasMips,
      invertY: Cs,
      srgb: !1
    }).then((Cs => {
      ks.close(), 0 !== ss.refs && os === this.epoch ? (ss.view = Cs.view, ss.destroy = Cs.texture.destroy.bind(Cs.texture)) : Cs.texture.destroy()
    }));
    this.track(ss, ts, Es)
  }
  track(ss, Cs, ts, ks) {
    const {
      epoch: os
    } = this;
    ss.loading = !0, this.pending++, ts.catch((ts => {
      os === this.epoch && (ss.failed = !0, console.warn(`Lite: could not load texture ${sC(Cs)}`, ts))
    })).finally((() => {
      os === this.epoch && (ss.loading = !1, this.pending--, null === ks || void 0 === ks || ks())
    }))
  }
  uploadCube(ss, Cs) {
    const ts = ss.images;
    ss.images = null;
    const ks = th(this.engine, this.device, ts, (0, Gs.y)(Cs), ss.hasMips);
    ss.view = ks.createView({
      dimension: "cube"
    }), ss.destroy = () => {
      ks.destroy()
    }
  }
  createDynamic(ss, Cs) {
    const {
      canvas: ts
    } = ss, ks = (0, jz.e)(this.engine, Math.max(1, ts.width), Math.max(1, ts.height), {
      mipMaps: Cs.hasMips,
      srgb: !1
    });
    Cs.dynamic = ks, Cs.view = ks.view, Cs.destroy = () => {
      ks.texture.destroy()
    }, this.pushDynamic(ss, Cs)
  }
  pushDynamic(ss, Cs) {
    const ts = Cs.dynamicSource,
      ks = Cs.dynamic,
      {
        canvas: os
      } = ss;
    if (ts && ks && 0 !== os.width && 0 !== os.height) return os.width !== ks.width || os.height !== ks.height ? (this.releaseTexture(Cs), Cs.dynamic = null, Cs.view = null, void this.createDynamic(ss, Cs)) : void(0, jz.f)(this.engine, ks, os, {
      invertY: ts.invertY,
      premultiplyAlpha: ts.premultiplied
    })
  }
}

function qh(ss) {
  return "cube" === ss.kind ? ss.rootUrl : "canvas" === ss.kind ? "canvas" : ss.url
}
const fh = new Uint8Array(4);
var Hh = ts(41948);

function Th(ss) {
  const Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
  ss._colorAttachment.storeOp = ss._targetSignature._sampleCount > 1 ? Cs : "store";
  const ts = ss._renderPassDescriptor.depthStencilAttachment;
  ts && (ts.depthStoreOp = Cs, ts.stencilStoreOp && (ts.stencilStoreOp = Cs))
}
var Mh = ts(40841),
  wh = ts(40363),
  Xh = ts(40407),
  Ah = ts(40446),
  Sh = ts(42964);
const uh = new Float64Array([1, 1, 1]),
  nh = new Float64Array([0, 1, 0]),
  vh = new Float64Array(4),
  lh = new Float32Array(16),
  Vh = new Float64Array(3),
  Gh = new Float64Array(4);

function ah(ss, Cs, ts) {
  ss.fov = Cs.fov, ss.near = Cs.near, ss.far = Cs.far, ss.renderWidth = ts.renderWidth, ss.renderHeight = ts.renderHeight, (0, Ah.m)(Cs.holderRotation, 0, vh, 0), (0, Ah.b)(uh, 0, vh, 0, Cs.holderPosition, 0, lh);
  const ks = Cs.bCs;
  Vh[0] = ks[0], Vh[1] = ks[1], Vh[2] = ks[2] + 1;
  const os = ss.viewMatrix;
  (0, Ah.g)(ks, Vh, nh, os), (0, Ah.f)(os, 0, os), (0, Ah.i)(os, lh, 0, os), (0, Ah.f)(os, 0, os);
  const Es = ss.worldMatrix;
  (0, Ah.f)(os, 0, Es), ss.eye[0] = Es[12], ss.eye[1] = Es[13], ss.eye[2] = Es[14], Gh[0] = ss.fov, Gh[1] = ss.renderWidth / ss.renderHeight, Gh[2] = ss.near, Gh[3] = ss.far, (0, Ah.k)(Gh, ss.projectionMatrix), (0, Ah.i)(os, ss.projectionMatrix, 0, ss.viewProjectionMatrix), (0, Sh.f)(ss.viewProjectionMatrix, ss.frustum)
}

function Fh(ss, Cs) {
  let ts = ss.frustumPlanes;
  ts || (ts = ss.frustumPlanes = Array.from({
    length: 6
  }, (() => new Mh.c(0, 0, 0, 0))));
  for (let ks = 0; ks < 6; ks++) {
    const ss = ts[ks].normal;
    ss._x = Cs[4 * ks], ss._y = Cs[4 * ks + 1], ss._z = Cs[4 * ks + 2], ss._isDirty = !0, ts[ks].d = Cs[4 * ks + 3]
  }
}

function Bh(ss, Cs) {
  const ts = Cs.clearColor;
  ss.clearColour[0] = ts.r, ss.clearColour[1] = ts.g, ss.clearColour[2] = ts.b, ss.clearColour[3] = ts.a;
  const ks = Cs.ambientColor;
  ss.ambientColour[0] = ks.r, ss.ambientColour[1] = ks.g, ss.ambientColour[2] = ks.b, ss.animationRatio = Cs.animationRatio, ss.frameId = Cs.frameId, ss.version++
}

function bh(ss, Cs) {
  (0, Xh.F)(Cs, ss.skyLightColour, 0, ss.ambientLightColour, 0), ss.IEs.set(Cs.IEs)
}

function ch(ss) {
  const Cs = ss.model.view;
  return Cs.animTick = (0, wh.f)(), Cs.timeMs = performance.now(), Bh(Cs, ss.fT), ss.mD.Wf && bh(Cs, ss), ss.model.update(Cs.frameId), Cs
}

function Kh(ss) {
  const Cs = ss.fT,
    {
      view: ts,
      BCs: ks
    } = ss.model;
  return ah(ts, ks, Cs.zH()), Cs.onBeforeRenderObservable.notifyObservers(Cs), Fh(Cs, ts.frustum), Cs.onBeforeCameraRenderObservable.notifyObservers(Cs.activeCamera), ch(ss)
}
var Rh = ts(40502),
  Lh = ts(40891);

function gh(ss) {
  var Cs, ts;
  const ks = (0, ls.kb)(ss);
  if (!ks || ks.diffuseTexture && (0, Lh.h)(ss)) return null;
  const os = null === (Cs = (0, ls.z)(ks, ns.g.name)) || void 0 === Cs ? void 0 : Cs.state,
    Es = null === (ts = (0, ls.z)(ks, Dz.d.name)) || void 0 === ts ? void 0 : ts.state,
    Ps = new Float32Array(16);
  return function(ss, Cs, ts, ks, os) {
    var Es, Ps;
    const Os = uo;
    os.set(ss.diffuseColor, Os.diffuse), os[Os.diffuse + 3] = ss.alpha, os.set(ss.ambientColor, Os.ambientAndCutoff), os[Os.ambientAndCutoff + 3] = ss.alphaCutOff, os.set(ss.emissiveColor, Os.emissiveAndLevel), os[Os.emissiveAndLevel + 3] = null !== (Es = null === (Ps = ss.diffuseTexture) || void 0 === Ps ? void 0 : Ps.level) && void 0 !== Es ? Es : 1, os[Os.anim + 3] = ks ? 1 : 0, null !== Cs && void 0 !== Cs && Cs.animDataPerTex ? (os[Os.anim + 1] = wh.c, os[Os.anim + 2] = Cs.animDataPerTex.length / 3 - 1) : ts && (os[Os.anim + 1] = ts.numAnimStates, os[Os.anim + 2] = ts.ticksPerAnimState)
  }(ks, os, Es, (0, Lh.l)(ss), Ps), {
    model: ks,
    atlas: os,
    texture: os ? "atlas" : ks.diffuseTexture ? "single" : "none",
    animated: os ? !!os.animDataPerTex : !!Es,
    liquid: (0, Lh.j)(ss),
    customRenderMat: (0, Lh.h)(ss),
    uniformData: Ps
  }
}
var Uh = ts(4650);
class yh {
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
class Wh {
  constructor(ss, Cs) {
    this.arena = ss, this.LT = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.LT = new Eh(Cs);
    const ts = new yh(Cs);
    ts.buffer = this.createBuffer(ts, !1), this.backings.push(ts), this.refresh()
  }
  get capacity() {
    return this.LT.capacity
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
    for (const Cs of this.backings) ss += Cs.units * (this.arena.unitBytes + (Cs.twin ? this.arena.twinUnitBytes : 0));
    return ss
  }
  holds(ss) {
    return ss.start + ss.length <= this.usable
  }
  bindable(ss) {
    return !ss || !!this.twin
  }
  draws(ss, Cs) {
    return this.holds(ss) && this.bindable(Cs)
  }
  lost(ss) {
    return this.dropped || ss.start + ss.length > this.capacity
  }
  write(ss, Cs) {
    const {
      device: ts,
      unitBytes: ks
    } = this.arena;
    for (const os of this.backings) {
      const Es = (os.units - ss.start) * ks;
      Es > 0 && ts.queue.writeBuffer(os.buffer, ss.start * ks, Cs, 0, Math.min(Cs.byteLength, Es))
    }
  }
  writeLight(ss, Cs) {
    const {
      device: ts,
      twinUnitBytes: ks,
      verticesPerUnit: os
    } = this.arena, {
      light: Es,
      count: Ps
    } = this.arena.twinLight(Cs, Math.min(Cs.length, ss.length * os));
    for (const Os of this.backings) {
      Os.twin || (Os.twin = this.createBuffer(Os, !0));
      const Cs = (Os.units - ss.start) * os;
      Cs > 0 && ts.queue.writeBuffer(Os.twin, ss.start * ks, Es, 0, Math.min(Ps, Cs))
    }
  }
  grow(ss) {
    this.arena.assertNotDrawing();
    const {
      device: Cs,
      unitBytes: ts,
      label: ks
    } = this.arena, os = this.backings[this.backings.length - 1], Es = new yh(ss), Ps = Cs.createCommandEncoder({
      label: `${ks}-grow`
    });
    Es.buffer = this.createBuffer(Es, !1), Ps.copyBufferToBuffer(os.buffer, 0, Es.buffer, 0, os.units * ts), os.twin && (Es.twin = this.createBuffer(Es, !0), Ps.copyBufferToBuffer(os.twin, 0, Es.twin, 0, os.units * this.arena.twinUnitBytes)), Cs.queue.submit([Ps.finish()]), this.backings.push(Es), this.LT.grow(ss)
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
  createBuffer(ss, Cs) {
    const {
      device: ts,
      unitBytes: ks,
      twinUnitBytes: os,
      usage: Es,
      label: Ps
    } = this.arena;
    ts.pushErrorScope("out-of-memory");
    const Os = ts.createBuffer({
      label: Cs ? `${Ps}-light` : Ps,
      size: ss.units * (Cs ? os : ks),
      usage: (Cs ? this.arena.twinUsage : Es) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
    });
    return this.arena.awaitingVerdict++, ts.popErrorScope().then((ts => {
      this.arena.awaitingVerdict--, this.settle(ss, Cs, !ts, !0)
    }), (ts => {
      this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${Ps} buffer, taken as failed: ${String(ts)}`), this.settle(ss, Cs, !1, !1)
    })), Os
  }
  settle(ss, Cs, ts, ks) {
    const os = this.backings.indexOf(ss);
    if (!(this.dropped || os < 0)) {
      if (!ts) {
        if (ks && this.arena.ranOutOfMemory(ss.units, ss.units * (Cs ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === os) return void this.drop();
        for (const ss of this.backings.splice(os)) ss.destroy();
        return this.LT.truncate(this.backings[os - 1].units), this.growable = !1, void this.promote()
      }
      Cs ? ss.twinReady = !0 : (ss.bufferReady = !0, this.arena.allocatedBuffer(ss.units)), this.promote()
    }
  }
  promote() {
    const {
      backings: ss
    } = this;
    let Cs = 0;
    for (; Cs + 1 < ss.length && ss[Cs].ready && ss[Cs + 1].ready;) Cs++;
    for (const ts of ss.splice(0, Cs)) ts.destroy();
    this.refresh()
  }
  refresh() {
    const ss = this.backings[0];
    this.buffer = ss.buffer, this.twin = ss.twinReady ? ss.twin : null, this.usable = !this.dropped && ss.bufferReady ? ss.units : 0
  }
}
class ih {
  constructor(ss, Cs, ts, ks) {
    let {
      verticesPerUnit: os = 1,
      twinUsage: Es = GPUBufferUsage.VERTEX
    } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (this.device = ss, this.unitBytes = Cs, this.usage = ts, this.label = ks, this.pages = [], this.Nx = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, KC.e)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), Cs % 4 !== 0) throw new Error(`${ks}: ${Cs}-byte units cannot keep every range four-byte aligned`);
    this.verticesPerUnit = os, this.twinUsage = Es, this.twinValueBytes = os > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * os
  }
  twinLight(ss, Cs) {
    if (4 === this.twinValueBytes) return this.widened.length < Cs && (this.widened = new Float32Array(Math.max(Cs, 2 * this.widened.length))), this.widened.set(ss.subarray(0, Cs)), {
      light: this.widened,
      count: Cs
    };
    const ts = Cs % this.verticesPerUnit;
    if (0 === ts) return {
      light: ss,
      count: Cs
    };
    const ks = Cs - ts + this.verticesPerUnit;
    return this.padded.length < ks && (this.padded = new Uint16Array(Math.max(ks, 2 * this.padded.length))), this.padded.set(ss.subarray(0, Cs)), this.padded.fill(0, Cs, ks), {
      light: this.padded,
      count: ks
    }
  }
  allocate(ss) {
    if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), ss > this.limit) return null;
    this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
    for (const os of this.pages) {
      const Cs = os.LT.allocate(ss);
      if (Cs >= 0) return {
        page: os,
        start: Cs,
        length: ss
      }
    }
    const Cs = this.pages[this.pages.length - 1];
    if (null !== Cs && void 0 !== Cs && Cs.canGrow) {
      const ts = Math.min(this.ceiling, Math.max(2 * Cs.capacity, Cs.capacity + ss));
      if (ts - Cs.capacity >= ss) return Cs.grow(ts), {
        page: Cs,
        start: Cs.LT.allocate(ss),
        length: ss
      }
    }
    Cs && Cs !== this.pages[0] && 0 === Cs.LT.used && Cs.drop();
    const ts = Math.floor(1048576 / this.unitBytes),
      ks = new Wh(this, Math.max(ss, Math.min(this.ceiling, ts)));
    return this.pages.push(ks), {
      page: ks,
      start: ks.LT.allocate(ss),
      length: ss
    }
  }
  free(ss) {
    this.assertNotDrawing(), ss.page.LT.free(ss.start, ss.length), this.dropIfEmpty(ss.page)
  }
  reallocate(ss, Cs, ts) {
    if (this.assertNotDrawing(), !ss.page.draws(ss, ts)) {
      this.free(ss);
      const ts = this.allocate(Cs);
      return ts && {
        range: ts,
        Gx: !1
      }
    }
    if (ss.page.LT.free(ss.start, ss.length), Cs <= this.limit)
      for (const os of this.pages) {
        const ks = os.bindable(ts) ? os.LT.allocate(Cs, os.usable) : -1;
        if (ks >= 0) return this.dropIfEmpty(ss.page), {
          range: {
            page: os,
            start: ks,
            length: Cs
          },
          Gx: !1
        }
      }
    ss.page.LT.take(ss.start, ss.length);
    const ks = this.allocate(Cs);
    return !ks || ks.page.draws(ks, ts) ? (this.free(ss), ks && {
      range: ks,
      Gx: !1
    }) : {
      range: ks,
      Gx: !0
    }
  }
  dropIfEmpty(ss) {
    0 === ss.LT.used && ss !== this.pages[0] && ss !== this.pages[this.pages.length - 1] && ss.drop()
  }
  retire() {
    for (const ss of this.pages) ss.retire()
  }
  remove(ss) {
    const Cs = this.pages.indexOf(ss);
    Cs >= 0 && this.pages.splice(Cs, 1)
  }
  ranOutOfMemory(ss, Cs) {
    this.warnOnce("outOfMemory", `out of GPU memory for a ${Cs}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, ss), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, ss) / 2));
    const ts = performance.now();
    ts >= this.shortageUntil && (this.forgetFailedAt = ts + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = ts + 1e3)
  }
  allocatedBuffer(ss) {
    ss >= this.failed && (this.failed = 1 / 0);
    const Cs = Math.min(2 * ss, Math.floor((ss + this.failed) / 2));
    this.ceiling = Math.min(this.limit, Math.max(this.ceiling, Cs))
  }
  stats() {
    let ss = 0,
      Cs = 0,
      ts = 0,
      ks = 0;
    for (const os of this.pages) ss += os.capacity, Cs += os.LT.used, ts += os.hasTwin ? os.capacity * this.twinUnitBytes : 0, ks += os.allocatedBytes;
    return {
      pages: this.pages.length,
      capacityBytes: ss * this.unitBytes,
      usedBytes: Cs * this.unitBytes,
      twinBytes: ts,
      allocatedBytes: ks
    }
  }
  assertNotDrawing() {}
  pageLimit() {
    const {
      maxBufferSize: ss,
      maxStorageBufferBindingSize: Cs
    } = this.device.limits;
    let ts = Math.floor(Math.min(67108864, ss) / this.unitBytes);
    return this.usage & GPUBufferUsage.STORAGE && (ts = Math.min(ts, Math.floor(Cs / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (ts = Math.min(ts, Math.floor(Cs / this.twinUnitBytes))), ts
  }
}
const rh = 16383;

function Zh(ss, Cs, ts, ks, os) {
  let Es = 0;
  for (let Ps = ts; Ps < ks; Ps += rh) ss.drawIndexed(6 * Math.min(rh, ks - Ps), 1, 0, Cs + 4 * Ps, os), Es++;
  return Es
}
class Qh {
  constructor(ss, Cs) {
    this.recordsGroup = Cs, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
    const ts = Ft.f.strideWithoutAtlas;
    this.vertexArena = new ih(ss, ts, GPUBufferUsage.VERTEX, `terrain-vertices-${ts}`), this.quadArena = new ih(ss, Rh.e, GPUBufferUsage.STORAGE, "terrain-quads", {
      verticesPerUnit: 4,
      twinUsage: GPUBufferUsage.STORAGE
    });
    const ks = (0, Bt.f)(new Uint16Array(98298), rh);
    this.quadPattern = ss.createBuffer({
      label: "terrain-quad-pattern",
      size: ks.byteLength,
      usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
    }), ss.queue.writeBuffer(this.quadPattern, 0, ks)
  }
  retire() {
    this.vertexArena.retire(), this.quadArena.retire()
  }
  replace(ss, Cs, ts, ks, os) {
    const Es = Cs.packedVertices,
      Ps = Es ? this.quadArena : this.vertexArena,
      Os = Es ? ts : ks,
      zs = ss.vertices;
    let hs;
    if (zs && zs.page.arena === Ps) hs = Ps.reallocate(zs, Os, os);
    else {
      const ss = Ps.allocate(Os),
        Cs = !!ss && !!zs && zs.page.draws(zs, os) && !ss.page.draws(ss, os);
      !Cs && zs && zs.page.arena.free(zs), hs = ss && {
        range: ss,
        Gx: Cs
      }
    }
    if (!hs) return ss.vertices = null, ss.lit = !1, "tooBig";
    const {
      range: ps
    } = hs, xs = Es ? new Uint8Array(Es.buffer, Es.byteOffset, Es.byteLength) : new Uint8Array(Cs.vertices);
    return ps.page.write(ps, xs), hs.Gx ? ps : (ss.vertices = ps, ss.lit = !1, "placed")
  }
  setLight(ss, Cs) {
    const {
      vertices: ts
    } = ss;
    ts && 0 !== Cs.length && ts.page.live && (Cs.length < ss.vertexCount ? ts.page.arena.warnOnce("shortLight", `a part's ${Cs.length} light values are fewer than its ${ss.vertexCount} vertices, so its light is left as it was`) : (ts.page.writeLight(ts, Cs), ss.lit = !0))
  }
  lightFullSky(ss, Cs) {
    this.fullSky.length < Cs && (this.fullSky = new Uint16Array(Math.max(Cs, 4096)).fill(Uh.g));
    for (const ts of ss) {
      const ss = ts.vertices;
      ss.page.live && (ss.page.writeLight(ss, this.fullSky), ts.lit = !0)
    }
  }
  backed(ss) {
    const {
      vertices: Cs
    } = ss;
    return !!Cs && Cs.page.holds(Cs)
  }
  lost(ss) {
    const {
      vertices: Cs
    } = ss;
    return !!Cs && Cs.page.lost(Cs)
  }
  release(ss) {
    ss.vertices && ss.vertices.page.arena.free(ss.vertices), ss.vertices = null, ss.lit = !1
  }
  setDrawing(ss) {
    this.forgetBound()
  }
  draw(ss, Cs, ts) {
    let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Cs.faceCount;
    const Es = Cs.vertices,
      Ps = Es.page,
      Os = ts ? Ps.twin : null;
    if (!Ps.holds(Es) || ts && !Os) return 0;
    const {
      verticesPerUnit: zs
    } = Ps.arena;
    let hs = Es.start * zs;
    this.boundPattern || (ss.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
    const ps = ks + os;
    if (zs > 1) return Ps.buffer === this.boundRecords && Os === this.boundRecordsLight || (ss.setBindGroup(1, this.recordsGroup(Ps.buffer, Os)), this.boundRecords = Ps.buffer, this.boundRecordsLight = Os), Zh(ss, hs, ks, ps, Cs.slot);
    Ps.buffer !== this.boundVertices && (ss.setVertexBuffer(0, Ps.buffer), this.boundVertices = Ps.buffer), Os && Os !== this.boundLight && (ss.setVertexBuffer(1, Os), this.boundLight = Os);
    const xs = Cs.faceCount;
    return ps <= xs ? Zh(ss, hs, ks, ps, Cs.slot) : Zh(ss, hs, ks, xs, Cs.slot) + Zh(ss, hs, Math.max(ks, xs) - xs, ps - xs, Cs.slot)
  }
  get buffersAwaitingVerdict() {
    let ss = 0;
    for (const Cs of this.arenas()) ss += Cs.awaitingVerdict;
    return ss
  }* arenas() {
    yield this.vertexArena, yield this.quadArena
  }
  forgetBound() {
    this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
  }
}
class Jh {
  constructor(ss, Cs, ts, ks) {
    this.device = ss, this.splitBefore = Cs, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = ss.createBuffer({
      label: "scene-depth-unproject",
      size: 8,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    });
    const os = ss.createShaderModule({
      label: "scene-depth-copy",
      code: (Es = ts._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${Es?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
    });
    var Es;
    ss.createRenderPipelineAsync({
      label: "scene-depth-copy",
      layout: "auto",
      vertex: {
        module: os,
        entryPoint: "copyVertex"
      },
      fragment: {
        module: os,
        entryPoint: "copyFragment",
        targets: [{
          format: "r32float"
        }]
      }
    }).then((ss => {
      this.pipeline = ss, this.building = !1
    }), (ss => {
      this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", ss)
    })), ts._executeWithTransmission = () => this.execute(ts, ks)
  }
  get compiling() {
    return this.building
  }
  setWanted(ss) {
    this.wanted = ss
  }
  setPlanes(ss, Cs) {
    ss === this.near && Cs === this.far || (this.near = ss, this.far = Cs, this.unproject[0] = ss / (Cs - ss), this.unproject[1] = Cs * ss / (Cs - ss), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
  }
  get view() {
    var ss, Cs;
    return null !== (ss = null === (Cs = this.copy) || void 0 === Cs ? void 0 : Cs.view) && void 0 !== ss ? ss : null
  }
  execute(ss, Cs) {
    var ts;
    null === (ts = this.retired) || void 0 === ts || ts.destroy(), this.retired = null;
    const ks = vC(Cs),
      os = ss._transparentBindings,
      Es = this.wanted && this.pipeline ? this.splitIndex(os) : -1,
      Ps = ss._colorAttachment,
      Os = Ps.resolveTarget;
    Es >= 0 && (Ps.resolveTarget = void 0, Th(ss, !0));
    let zs = ks.beginRenderPass(ss._renderPassDescriptor);
    zs.setBindGroup(0, ss._sceneBG);
    let hs = this.drawList(zs, Cs, ss._opaqueBindings, 0, ss._opaqueBindings.length);
    if (hs += this.drawList(zs, Cs, ss._directBindings, 0, ss._directBindings.length), hs += this.drawList(zs, Cs, os, 0, Es >= 0 ? Es : os.length), zs.end(), Es < 0) return hs;
    Th(ss);
    const ps = ss._renderPassDescriptor.depthStencilAttachment,
      {
        depthLoadOp: xs,
        stencilLoadOp: Ds
      } = ps,
      qs = Ps.loadOp;
    Ps.resolveTarget = Os;
    try {
      this.copyDepth(ks, ss), Ps.loadOp = "load", ps.depthLoadOp = "load", Ds && (ps.stencilLoadOp = "load"), zs = ks.beginRenderPass(ss._renderPassDescriptor), zs.setBindGroup(0, ss._sceneBG), hs += this.drawList(zs, Cs, os, Es, os.length), zs.end()
    } finally {
      Ps.loadOp = qs, ps.depthLoadOp = xs, ps.stencilLoadOp = Ds
    }
    return hs
  }
  splitIndex(ss) {
    for (let Cs = 0; Cs < ss.length; Cs++)
      if (ss[Cs].renderable === this.splitBefore) return Cs;
    return -1
  }
  drawList(ss, Cs, ts, ks, os) {
    let Es = null,
      Ps = 0;
    for (let Os = ks; Os < os; Os++) {
      const ks = ts[Os],
        os = ks.renderable.mesh;
      os && !1 === os.visible || (ks.pipeline !== Es && (ss.setPipeline(ks.pipeline), Es = ks.pipeline), Ps += ks.draw(ss, Cs))
    }
    return Ps
  }
  copyDepth(ss, Cs) {
    var ts, ks;
    const os = (null !== (ts = Cs._config.depth) && void 0 !== ts ? ts : Cs._config.rt)._depthTexture,
      Es = (null === (ks = this.copy) || void 0 === ks ? void 0 : ks.source) === os ? this.copy : this.remakeCopy(os),
      Ps = ss.beginRenderPass(Es.pass);
    Ps.setPipeline(this.pipeline), Ps.setBindGroup(0, Es.bindGroup), Ps.draw(3), Ps.end()
  }
  remakeCopy(ss) {
    var Cs, ts;
    this.retired = null !== (Cs = null === (ts = this.copy) || void 0 === ts ? void 0 : ts.texture) && void 0 !== Cs ? Cs : null;
    const ks = this.device.createTexture({
        label: "scene-depth",
        size: [ss.width, ss.height],
        format: "r32float",
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      os = ks.createView(),
      Es = this.device.createBindGroup({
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
      Ps = {
        label: "scene-depth-copy",
        colorAttachments: [{
          view: os,
          loadOp: "clear",
          storeOp: "store",
          clearValue: [0, 0, 0, 0]
        }]
      };
    return this.copy = {
      source: ss,
      texture: ks,
      view: os,
      bindGroup: Es,
      pass: Ps
    }, this.copy
  }
}
const Ih = "rgba8unorm";

function Yh(ss) {
  return ss ? 15 : 1
}
class dh {
  constructor(ss, Cs, ts, ks) {
    this.device = ss, this.terrain = ks, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = Cs._targetSignature._sampleCount > 1, this.cameraBuffer = ss.createBuffer({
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
    const os = ss.createBindGroupLayout({
      label: "sun-shadow-mask-empty",
      entries: []
    });
    this.empty = ss.createBindGroup({
      label: "sun-shadow-mask-empty",
      layout: os,
      entries: []
    });
    const Es = ss.createShaderModule({
      label: "sun-shadow-mask",
      code: (Ps = this.edge, `${(0,LC.A)()}${Qk({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${Ps?Bk:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${Yh(Ps)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${Ps?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
    });
    var Ps;
    ss.createRenderPipelineAsync({
      label: "sun-shadow-mask",
      layout: ss.createPipelineLayout({
        bindGroupLayouts: [this.layout, os, os, cO(ss, {
          depth: !1,
          sunShadow: !0,
          sky: !1,
          noise: !1
        })]
      }),
      vertex: {
        module: Es,
        entryPoint: "maskVertex"
      },
      fragment: {
        module: Es,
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
    const Os = Cs._executeWithTransmission;
    Cs._executeWithTransmission = ss => this.execute(Cs, ts, (() => Os ? Os(ss) : function(ss, Cs) {
      const ts = vC(Cs).beginRenderPass(ss._renderPassDescriptor);
      ts.setBindGroup(0, ss._sceneBG);
      let ks = eh(ts, Cs, ss._opaqueBindings);
      return ks += eh(ts, Cs, ss._directBindings), ks += eh(ts, Cs, ss._transparentBindings), ts.end(), ks
    }(Cs, ts)))
  }
  get compiling() {
    return this.building
  }
  get view() {
    var ss, Cs;
    return null !== (ss = null === (Cs = this.targets) || void 0 === Cs ? void 0 : Cs.maskView) && void 0 !== ss ? ss : null
  }
  get maskFormat() {
    return this.edge ? "rg32float" : "r8unorm"
  }
  prepare(ss) {
    ! function(ss, Cs) {
      const ts = ss.worldMatrix,
        ks = ss.projectionMatrix,
        os = 1 / ks[0],
        Es = 1 / ks[5],
        Ps = ss.far * ss.near / (ss.far - ss.near);
      Cs[0] = ss.eye[0], Cs[1] = ss.eye[1], Cs[2] = ss.eye[2], Cs[3] = 2 ** -23 / Ps, Cs[4] = ts[0] * os, Cs[5] = ts[1] * os, Cs[6] = ts[2] * os, Cs[7] = Ps, Cs[8] = ts[4] * Es, Cs[9] = ts[5] * Es, Cs[10] = ts[6] * Es, Cs[11] = ss.near / (ss.far - ss.near), Cs[12] = ts[8], Cs[13] = ts[9], Cs[14] = ts[10], Cs[15] = 0
    }(ss, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
  }
  execute(ss, Cs, ts) {
    if (this.retire(), !this.terrain.readsMask) return ts();
    const ks = this.targetsFor(ss),
      os = vC(Cs),
      Es = ss._renderPassDescriptor.depthStencilAttachment;
    this.edge || (ks.prepass.depthStencilAttachment.view = Es.view);
    const Ps = this.terrain.drawPrepass(os, ks.prepass, ss._sceneBG);
    if (0 === Ps) return ts();
    if (this.trace(os, ks), this.edge) return Ps + 1 + ts();
    const {
      depthLoadOp: Os,
      stencilLoadOp: zs
    } = Es;
    Es.depthLoadOp = "load", zs && (Es.stencilLoadOp = "load");
    try {
      return Ps + 1 + ts()
    } finally {
      Es.depthLoadOp = Os, Es.stencilLoadOp = zs
    }
  }
  trace(ss, Cs) {
    const ts = this.terrain.sunShadowGroup(),
      ks = ss.beginRenderPass(Cs.trace);
    this.pipeline && ts && (ks.setPipeline(this.pipeline), ks.setBindGroup(0, Cs.bindGroup), ks.setBindGroup(1, this.empty), ks.setBindGroup(2, this.empty), ks.setBindGroup(3, ts), ks.draw(3)), ks.end()
  }
  retire() {
    const ss = this.retired;
    var Cs;
    ss && (ss.mask.destroy(), ss.normals.destroy(), null === (Cs = ss.depth) || void 0 === Cs || Cs.destroy(), this.retired = null)
  }
  targetsFor(ss) {
    var Cs, ts;
    const ks = (null !== (Cs = ss._config.depth) && void 0 !== Cs ? Cs : ss._config.rt)._depthTexture;
    return (null === (ts = this.targets) || void 0 === ts ? void 0 : ts.source) === ks ? this.targets : this.remake(ss, ks)
  }
  remake(ss, Cs) {
    var ts;
    this.retired = this.targets;
    const ks = [Cs.width, Cs.height],
      os = this.device.createTexture({
        label: "sun-shadow-mask",
        size: ks,
        format: this.maskFormat,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Es = this.device.createTexture({
        label: "sun-shadow-prepass-normals",
        size: ks,
        format: Ih,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }),
      Ps = null !== (ts = ss._targetSignature._depthStencilFormat) && void 0 !== ts ? ts : Cs.format,
      Os = this.edge ? this.device.createTexture({
        label: "sun-shadow-prepass-depth",
        size: ks,
        format: Ps,
        usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
      }) : null,
      zs = ss._renderPassDescriptor.depthStencilAttachment,
      hs = Ps.includes("stencil"),
      ps = {
        label: "sun-shadow-prepass",
        colorAttachments: [{
          view: Es.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [.5, 1, .5, 0]
        }],
        depthStencilAttachment: {
          view: Os ? Os.createView() : zs.view,
          depthClearValue: zs.depthClearValue,
          depthLoadOp: "clear",
          depthStoreOp: "store",
          ...hs ? {
            stencilClearValue: zs.stencilClearValue,
            stencilLoadOp: "clear",
            stencilStoreOp: "store"
          } : {}
        }
      },
      xs = this.device.createBindGroup({
        label: "sun-shadow-mask",
        layout: this.layout,
        entries: [{
          binding: 0,
          resource: (null !== Os && void 0 !== Os ? Os : Cs).createView({
            aspect: "depth-only"
          })
        }, {
          binding: 1,
          resource: {
            buffer: this.cameraBuffer
          }
        }, {
          binding: 2,
          resource: Es.createView()
        }]
      }),
      Ds = {
        label: "sun-shadow-mask",
        colorAttachments: [{
          view: os.createView(),
          loadOp: "clear",
          storeOp: "store",
          clearValue: [Yh(this.edge), 0, 0, 0]
        }]
      };
    return this.targets = {
      source: Cs,
      mask: os,
      maskView: os.createView(),
      normals: Es,
      depth: Os,
      bindGroup: xs,
      prepass: ps,
      trace: Ds
    }, this.targets
  }
}

function eh(ss, Cs, ts) {
  let ks = null,
    os = 0;
  for (const Es of ts) {
    const ts = Es.renderable.mesh;
    ts && !1 === ts.visible || (Es.pipeline !== ks && (ss.setPipeline(Es.pipeline), ks = Es.pipeline), os += Es.draw(ss, Cs))
  }
  return os
}
const Nh = 6e4,
  mh = {
    status: "ok"
  },
  jh = {
    status: "skipped"
  };
async function sp(ss, Cs) {
  const {
    isCancelled: ts
  } = ss;
  if (ts()) return {
    status: "kC"
  };
  const {
    target: ks
  } = Cs;
  if (!ks) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
    status: "skipped"
  };
  const os = [],
    Es = Promise.all(Array.from(new Set(ss.materials), (async ts => {
      os.push(await async function(ss, Cs, ts, ks) {
        const os = {
          lighting: ss.lighting,
          dirLightCount: Math.min(ss.dirLightCount, 4),
          Wf: ss.runtime
        };
        try {
          const Es = Cs.material(ks);
          return Es && Xo(Cs.programKey(Es, !1, os)) ? (await Es.ready, ss.isCancelled() ? mh : Es.bindGroupLayout ? await async function(ss, Cs, ts, ks) {
            const {
              device: os
            } = ss;
            let Es, Ps;
            os.pushErrorScope("validation");
            try {
              Es = ss.pipelineBuild(Cs, ts, ks)
            } finally {
              Ps = os.popErrorScope().catch((() => null))
            }
            const [Os, zs] = await Promise.all([Ps, Es.built.then((() => null), (ss => null !== ss && void 0 !== ss ? ss : new Error("pipeline failed")))]);
            if (!Os && !zs) return mh;
            const hs = await Cp(Es.module),
              ps = hs.length > 0 ? hs.map((ss => `${Es.name} ${ss.lineNum}:${ss.linePos}: ${ss.message}`)).join("\n") : `${Es.name}: ${tp(null!==zs&&void 0!==zs?zs:Os)}`;
            return {
              status: "failed",
              material: Cs.model.name,
              message: ps
            }
          }(Cs, Es, Cs.programKey(Es, "none" !== Es.texture, os), ts): (console.warn(`Shader pack: skipped the compile check for "${ks.name}", whose textures failed to load`), jh)) : mh
        } catch (Es) {
          return {
            status: "failed",
            material: ks.name,
            message: tp(Es)
          }
        }
      }(ss, Cs, ks, ts))
    }))),
    Ps = function(ss, Cs) {
      let ts, ks, os = !1;
      const Es = new Promise((Es => {
        var Ps;
        ts = setTimeout((() => {
          Es("timeout")
        }), null !== (Ps = Cs.timeoutMs) && void 0 !== Ps ? Ps : Nh), ks = setInterval((() => {
          Cs.isCancelled() && Es("kC")
        }), 50), ss.lost.then((() => {
          os = !0, Es("lost")
        }))
      }));
      return {
        signal: Es,
        lost: () => os,
        dispose: () => {
          clearTimeout(ts), clearInterval(ks)
        }
      }
    }(Cs.device, ss);
  let Os;
  try {
    Os = await Promise.race([Es.then((() => "done")), Ps.signal])
  } finally {
    Ps.dispose()
  }
  if ("kC" === Os || ts()) return {
    status: "kC"
  };
  const zs = os.find((ss => "failed" === ss.status));
  return zs && "lost" !== Os && !Ps.lost() && await new Promise((ss => {
    setTimeout(ss, 0)
  })), "lost" === Os || Ps.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
    status: "skipped"
  }) : zs ? {
    status: "failed",
    failure: {
      material: zs.material,
      message: zs.message
    }
  } : "timeout" === Os ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(hs=ss.timeoutMs)&&void 0!==hs?hs:Nh)/1e3} s`), {
    status: "skipped"
  }) : os.some((ss => "skipped" === ss.status)) ? {
    status: "skipped"
  } : {
    status: "ok"
  };
  var hs
}
async function Cp(ss) {
  if (!ss) return [];
  try {
    return (await ss.getCompilationInfo()).messages.filter((ss => "error" === ss.type))
  } catch {
    return []
  }
}

function tp(ss) {
  var Cs;
  return null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.message) && void 0 !== Cs ? Cs : String(ss)
}

function kp(ss, Cs, ts, ks, os) {
  Xo(Cs) ? Cp(ks).then((Cs => {
    const [ks] = Cs;
    DC(ss, "terrain", ts, os, ks ? `${ks.lineNum}:${ks.linePos} error: ${ks.message}` : null)
  })) : DC(ss, "terrain", ts, os)
}
var op = ts(40506),
  Ep = ts(40519),
  Pp = ts(40531),
  Op = ts(4640);

function zp(ss, Cs, ts, ks, os) {
  const Es = Math.hypot(ts[0], ts[1], ts[2]);
  if (!(Es > 0)) return;
  const Ps = [ts[0] / Es, ts[1] / Es, ts[2] / Es],
    Os = [Math.floor(Cs[0]), Math.floor(Cs[1]), Math.floor(Cs[2])],
    zs = [0, 0, 0],
    hs = [1 / 0, 1 / 0, 1 / 0],
    ps = [1 / 0, 1 / 0, 1 / 0];
  for (let qs = 0; qs < 3; qs++) Ps[qs] > 0 ? (zs[qs] = 1, hs[qs] = (Os[qs] + 1 - Cs[qs]) / Ps[qs], ps[qs] = 1 / Ps[qs]) : Ps[qs] < 0 && (zs[qs] = -1, hs[qs] = (Os[qs] - Cs[qs]) / Ps[qs], ps[qs] = -1 / Ps[qs]);
  const {
    Zx: xs
  } = ss;
  let Ds = ss.Xss(Os[0], Os[1], Os[2]);
  for (;;) {
    const Cs = hs[0] < hs[1] ? hs[0] < hs[2] ? 0 : 2 : hs[1] < hs[2] ? 1 : 2;
    if (hs[Cs] > ks) return;
    const ts = zs[Cs] > 0 ? Os[Cs] + 1 : Os[Cs];
    Os[Cs] += zs[Cs], hs[Cs] += ps[Cs];
    const Es = ss.Xss(Os[0], Os[1], Os[2]),
      Ps = Es !== Ds && !(ss.opaque[Ds] && ss.opaque[Es]);
    if (Ps) {
      const ks = [Os[0], Os[1], Os[2]];
      ks[Cs] = ts;
      const Es = Math.floor(ks[0] / xs),
        Ps = Math.floor(ks[1] / xs),
        zs = Math.floor(ks[2] / xs);
      !ss.isDrawn(Es, Ps, zs) && ss.hasParts(Es, Ps, zs) && os.add(`${Es},${Ps},${zs}`)
    }
    if (Ps && ss.occluders[Es]) return;
    Ds = Es
  }
}

function hp(ss, Cs) {
  return ss.group - Cs.group || ss.nearest - Cs.nearest
}
class pp {
  constructor(ss, Cs) {
    this.device = ss, this.lV = Cs, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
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
    const Cs = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.next++;
    if (8 * Cs >= this.data.length) {
      const ss = new Float32Array(2 * this.data.length);
      ss.set(this.data), this.data = ss, this.words = new Uint32Array(ss.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.lV()
    }
    return Cs
  }
  release(ss) {
    this.free.push(ss)
  }
  set(ss, Cs, ts, ks, os) {
    const Es = 8 * ss + Bo;
    this.data[Es] = Cs, this.data[Es + 1] = ts, this.data[Es + 2] = ks, this.setVisibility(ss, os)
  }
  setVisibility(ss, Cs) {
    this.data[8 * ss + bo] = Cs, this.markDirty(ss, ss)
  }
  setFaces(ss, Cs, ts) {
    const ks = 8 * ss;
    this.words[ks + co] = Cs, this.words[ks + Ko] = ts, this.markDirty(ss, ss)
  }
  markDirty(ss, Cs) {
    this.dirtyMin = Math.min(this.dirtyMin, ss), this.dirtyMax = Math.max(this.dirtyMax, Cs)
  }
  flush() {
    if (this.dirtyMax < this.dirtyMin) return;
    this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
  }
}
const xp = Fo,
  Dp = !0;
const qp = {
    arrayStride: 4,
    stepMode: "vertex",
    attributes: [{
      shaderLocation: xp.packedLight,
      offset: 0,
      format: "float32"
    }]
  },
  fp = {
    srcFactor: "src-alpha",
    dstFactor: "one-minus-src-alpha",
    operation: "add"
  };
class Hp {
  constructor(ss) {
    this.device = ss, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.shaderPackSky = null, this.chunks = new Map, this.pending = new Map, this.remeshOwed = new Set, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(So), this.dirLightUniforms = this.frameUniforms.subarray(Ao.dirLights, Ao.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, KC.e)(), this.faceGroups = !0, this.visibilityGraph = Dp, this.visCull = Dp, this.visCheck = !1, this.visCullMinDistance = Pp.h, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new Xp, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.Wf = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new Qh(ss, ((ss, Cs) => this.recordsGroup(ss, Cs))), this.slots = new pp(ss, (() => {
      this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
    })), this.sceneLayout = lC(ss), this.frameLayout = ss.createBindGroupLayout({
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
      bind: (ss, Cs) => this.createBinding(this.opaqueRenderable, Cs, !1)
    }, this.transparentRenderable = {
      order: 200,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (ss, Cs) => this.createBinding(this.transparentRenderable, Cs, !0)
    }
  }
  retire() {
    this.geometry.retire()
  }
  installSceneDepth(ss, Cs) {
    this.sceneDepth = new Jh(this.device, this.transparentRenderable, ss, Cs)
  }
  createFrameBindGroup() {
    let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
      Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
          buffer: null !== Cs && void 0 !== Cs ? Cs : this.slots.buffer
        }
      }]
    })
  }
  recordsGroup(ss, Cs) {
    const ts = null !== Cs && void 0 !== Cs ? Cs : ss;
    let ks = this.recordsGroups.get(ts);
    return ks || (ks = this.createFrameBindGroup(ss, Cs), this.recordsGroups.set(ts, ks)), ks
  }
  setChunkMesh(ss, Cs, ts) {
    var ks;
    let os = this.chunks.get(ss);
    os ? (this.dropPending(os), this.remeshOwed.delete(os)) : (os = {
      mesh: ss,
      slot: this.slots.allocate(),
      origin: [ts[0], ts[1], ts[2]],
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
    }, this.chunks.set(ss, os), this.writeSlot(os));
    const Es = (0, Rh.g)(Cs),
      Ps = {
        material: ss.material ? this.materialFor(ss.material) : null,
        packed: !!Cs.packedVertices,
        vertexCount: Es,
        faceCount: Es / 4,
        faceGroups: null !== (ks = Cs.faceGroups) && void 0 !== ks ? ks : null
      };
    if (0 === Ps.faceCount) return this.geometry.release(os), void this.setShape(os, Ps);
    const Os = this.geometry.replace(os, Cs, Ps.faceCount, Es, this.lighting);
    if ("tooBig" === Os) return this.setShape(os, Ps), void this.warnOnce("tooBig", `Lite terrain: a chunk of ${os.vertexCount} vertices is more than a buffer may hold, and is left out.`);
    "placed" === Os ? (os.pendingLosses = 0, this.setShape(os, Ps), this.setFaces(os)) : this.pending.set(os, {
      ...Ps,
      slot: os.slot,
      vertices: Os,
      lit: !1
    }), Cs.Qf && this.setChunkMeshLight(ss, Cs.Qf)
  }
  setChunkMeshLight(ss, Cs) {
    const ts = this.chunks.get(ss);
    var ks;
    ts && this.geometry.setLight(null !== (ks = this.pending.get(ts)) && void 0 !== ks ? ks : ts, Cs)
  }
  setShape(ss, Cs) {
    ss.material = Cs.material, ss.packed = Cs.packed, ss.vertexCount = Cs.vertexCount, ss.faceCount = Cs.faceCount;
    const {
      faceGroups: ts
    } = Cs;
    if (ss.faceGroups = ts, ts) {
      const Cs = op.j;
      ss.planePX = ts[Cs], ss.planeNX = ts[Cs + 1], ss.planePY = ts[Cs + 2], ss.planeNY = ts[Cs + 3], ss.planePZ = ts[Cs + 4], ss.planeNZ = ts[Cs + 5]
    }
    this.drawWhole(ss)
  }
  setFaces(ss) {
    ss.packed && this.slots.setFaces(ss.slot, ss.vertices.start + ss.faceCount, ss.faceCount)
  }
  dropPending(ss) {
    const Cs = this.pending.get(ss);
    Cs && (this.geometry.release(Cs), this.pending.delete(ss))
  }
  settlePending(ss, Cs) {
    const ts = Cs.vertices,
      {
        page: ks
      } = ts;
    ks.lost(ts) ? (this.dropPending(ss), this.remeshOwed.add(ss)) : ks.draws(ts, this.lighting) ? (ss.pendingLosses = 0, this.geometry.release(ss), this.pending.delete(ss), this.setShape(ss, Cs), ss.vertices = ts, ss.lit = Cs.lit, this.setFaces(ss)) : this.lighting && !Cs.lit && this.geometry.lightFullSky([Cs], Cs.vertexCount)
  }
  drawStats() {
    let ss = this.transparent.length;
    for (const Cs of this.opaqueBatches) ss += Cs.meshes.length;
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
    const Cs = this.chunks.get(ss);
    Cs && (this.dropPending(Cs), this.remeshOwed.delete(Cs), this.geometry.release(Cs), this.slots.release(Cs.slot), this.chunks.delete(ss))
  }
  remeshLost(ss, Cs) {
    this.geometry.release(Cs), this.remesh(ss, Cs, Cs.lostRemeshes++)
  }
  remesh(ss, Cs, ts) {
    Cs.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** ts);
    const ks = ss.OD,
      [os, Es, Ps] = ks.iPs(Cs.origin[0], Cs.origin[1], Cs.origin[2]),
      Os = ks.IH.YH(os, Es, Ps);
    Os && (Os.QH = !0, Os.eH = !0, ks.JH(Os, !1))
  }
  chooseFaceRanges(ss, Cs, ts) {
    const ks = this.faceRanges;
    ss.faceMask = ts, ss.rangeCount = (0, Ep.n)(Cs, ts, ks), ss.first0 = ks[0], ss.count0 = ks[1], ss.first1 = ks[2], ss.count1 = ks[3]
  }
  drawWhole(ss) {
    ss.faceMask = -1, ss.faceEpoch = -1, ss.rangeCount = 1, ss.first0 = 0, ss.count0 = ss.faceCount
  }
  writeSlot(ss) {
    const [Cs, ts, ks] = this.originOffset;
    this.slots.set(ss.slot, ss.origin[0] - Cs, ss.origin[1] - ts, ss.origin[2] - ks, ss.visibility)
  }
  materialFor(ss) {
    const Cs = this.materials.get(ss);
    if (Cs) return Cs;
    const ts = gh(ss);
    if (!ts) return this.warnOnce(`material:${ss.name}`, `Lite terrain cannot draw material "${ss.name}"; its chunks are skipped.`), null;
    const {
      model: ks,
      atlas: os,
      texture: Es,
      animated: Ps,
      uniformData: Os
    } = ts, zs = {
      id: this.materials.size,
      model: ks,
      texture: Es,
      animated: Ps,
      uniformData: Os,
      uniformBuffer: this.device.createBuffer({
        label: `terrain-material-${ss.name}`,
        size: Os.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      }),
      liquid: ts.liquid,
      customRenderMat: ts.customRenderMat,
      atlasCount: 0,
      ots: 0,
      atlasLayers: 0,
      bindGroup: null,
      bindGroupLayout: null,
      ready: Promise.resolve(),
      pipelineIds: [null, null, null, null]
    };
    return this.materials.set(ss, zs), this.device.queue.writeBuffer(zs.uniformBuffer, 0, Os), zs.ready = this.createMaterialBindGroup(zs, os).catch((Cs => {
      console.error(`Lite terrain failed to load the textures of material "${ss.name}"`, Cs)
    })), zs
  }
  materialLayout(ss) {
    const Cs = function(ss) {
        const Cs = ["uniforms"];
        if ("atlas" === ss.texture) {
          ss.animated && Cs.push("animData"), Cs.push("sampler");
          for (let ts = 0; ts < ss.atlasCount; ts++) Cs.push("textureArray")
        } else "single" === ss.texture && Cs.push("sampler", "texture");
        return Cs
      }(ss),
      ts = Cs.join(",");
    let ks = this.materialLayouts.get(ts);
    if (!ks) {
      const ss = GPUShaderStage.FRAGMENT;
      ks = this.device.createBindGroupLayout({
        label: `terrain-material-${ts}`,
        entries: Cs.map(((Cs, ts) => {
          switch (Cs) {
            case "uniforms":
              return {
                binding: ts, visibility: GPUShaderStage.VERTEX | ss, buffer: {
                  type: "uniform"
                }
              };
            case "animData":
              return {
                binding: ts, visibility: GPUShaderStage.VERTEX | ss, buffer: {
                  type: "read-only-storage"
                }
              };
            case "sampler":
              return {
                binding: ts, visibility: ss, sampler: {
                  type: "filtering"
                }
              };
            case "texture":
              return {
                binding: ts, visibility: ss, texture: {
                  sampleType: "float",
                  viewDimension: "2d"
                }
              };
            case "textureArray":
              return {
                binding: ts, visibility: ss, texture: {
                  sampleType: "float",
                  viewDimension: "2d-array"
                }
              }
          }
        }))
      }), this.materialLayouts.set(ts, ks)
    }
    return ks
  }
  async createMaterialBindGroup(ss, Cs) {
    const ts = [{
      buffer: ss.uniformBuffer
    }];
    if (Cs) {
      const ks = await kC(this.device, Cs.sources);
      ss.atlasCount = ks.length, ss.ots = ks[0].layerWidth, ss.atlasLayers = ks[0].layers, Cs.animDataPerTex && ts.push({
        buffer: ds(this.device, Float32Array.from(Cs.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
      }), ts.push(this.sampler);
      for (const ss of ks) ts.push(ss.texture.createView({
        dimension: "2d-array"
      }))
    } else if ("single" === ss.texture) {
      const {
        url: Cs
      } = ss.model.diffuseTexture.source, {
        pixels: ks,
        width: os,
        height: Es
      } = await tC(Cs);
      ts.push(this.sampler), ts.push(Ns(this.device, ks, os, Es, 1, `terrain-${Cs}`).createView({
        dimension: "2d"
      }))
    }
    const ks = this.materialLayout(this.programKey(ss, !1));
    ss.bindGroupLayout = ks, ss.bindGroup = this.device.createBindGroup({
      label: `terrain-material-${ss.model.name}`,
      layout: ks,
      entries: ts.map(((ss, Cs) => ({
        binding: Cs,
        resource: ss
      })))
    })
  }
  programKey(ss, Cs) {
    let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
    const ks = ts ? ts.lighting : this.lighting,
      os = ts ? ts.Wf : this.Wf,
      Es = {
        texture: ss.texture,
        atlasCount: ss.atlasCount,
        ots: ss.ots,
        atlasLayers: ss.atlasLayers,
        animated: ss.animated,
        alphaTest: ss.model.transparencyMode === ls.s.alphaTest,
        lighting: ks,
        dirLightCount: ts ? ts.dirLightCount : this.dirLightCount,
        packed: Cs
      };
    if (!os) return Es;
    const Ps = this.shaderPackFields(ss, os),
      Os = "atlas" === ss.texture && ss.model.transparencyMode === ls.s.opaque && qo(Ps.packVariant);
    return {
      ...Es,
      ...Ps,
      alphaTest: Es.alphaTest || Os
    }
  }
  shaderPackFields(ss, Cs) {
    const ts = this.packVariant(ss, Cs);
    return void 0 === ts ? xo : {
      packVariant: ts,
      liquid: ss.liquid
    }
  }
  packVariant(ss, Cs) {
    return ss.customRenderMat ? void 0 : function(ss, Cs) {
      const ts = ss ? ss.defineFor(Cs ? "liquid" : "terrain") : 0;
      return 0 === ts ? void 0 : ts
    }(Cs, ss.liquid)
  }
  isBlended(ss) {
    return ss.model.transparencyMode === ls.s.alphaBlend
  }
  shaderModule(ss, Cs) {
    let ts = this.modules.get(ss);
    return ts || (ts = this.device.createShaderModule({
      label: Cs,
      code: ss
    }), this.modules.set(ss, ts)), ts
  }
  pipelineFor(ss, Cs, ts) {
    let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    if (!ss.bindGroupLayout) return null;
    if (!ks) return this.pipelineOf(ss, Cs, ts);
    const os = this.pipelineIdNow(ss, Cs, !0, ts),
      Es = this.pipelines.get(os);
    if (Es) return Es;
    const Ps = this.pipelineOf(ss, Cs, ts);
    return Ps && void 0 === Es && this.startPipeline(os, ss, {
      ...this.programKey(ss, Cs),
      resting: ks
    }, ts), Ps
  }
  pipelineOf(ss, Cs, ts) {
    const ks = this.pipelineIdNow(ss, Cs, !1, ts),
      os = this.pipelines.get(ks);
    return void 0 !== os ? os : (this.startPipeline(ks, ss, this.programKey(ss, Cs), ts), null)
  }
  pipelineIdNow(ss, Cs, ts, ks) {
    const {
      lighting: os,
      dirLightCount: Es
    } = this, {
      transparencyMode: Ps,
      backFaceCulling: Os
    } = ss.model, zs = this.packVariant(ss, this.Wf), hs = (Cs ? 2 : 0) + (ts ? 1 : 0), ps = ss.pipelineIds[hs];
    if (null !== ps && ps.lighting === os && ps.dirLightCount === Es && ps.packVariant === zs && ps.transparencyMode === Ps && ps.cull === Os && ps.atlasCount === ss.atlasCount && ps.ots === ss.ots && ps.atlasLayers === ss.atlasLayers && ps.colorFormat === ks._colorFormat && ps.depthStencilFormat === ks._depthStencilFormat && ps.sampleCount === ks._sampleCount) return ps.id;
    const xs = this.programKey(ss, Cs),
      Ds = this.pipelineId(ss, ts ? {
        ...xs,
        resting: ts
      } : xs, ks);
    return ss.pipelineIds[hs] = {
      id: Ds,
      lighting: os,
      dirLightCount: Es,
      packVariant: zs,
      transparencyMode: Ps,
      cull: Os,
      atlasCount: ss.atlasCount,
      ots: ss.ots,
      atlasLayers: ss.atlasLayers,
      colorFormat: ks._colorFormat,
      depthStencilFormat: ks._depthStencilFormat,
      sampleCount: ks._sampleCount
    }, Ds
  }
  pipelineId(ss, Cs, ts) {
    return Tp(Cs, this.isBlended(ss), ss.model.backFaceCulling, ts)
  }
  pipelineBuild(ss, Cs, ts) {
    var ks;
    const os = this.pipelineId(ss, Cs, ts);
    return null !== (ks = this.builds.get(os)) && void 0 !== ks ? ks : this.startPipeline(os, ss, Cs, ts)
  }
  startPipeline(ss, Cs, ts, ks) {
    var os;
    this.pipelines.set(ss, null);
    const Es = Wo(ts),
      Ps = this.isBlended(Cs),
      Os = this.shadowMask && ks._depthStencilFormat ? function(ss, Cs, ts, ks) {
        if (void 0 === ss.packVariant || ss.liquid || Cs) return "none";
        const os = (0, gC.e)(ss.packVariant);
        return null === os || void 0 === os || !os.sunShadow || !rk(os, ts) || os.discards || ss.alphaTest && qo(ss.packVariant) ? "none" : ks ? "edge" : "plain"
      }(ts, Ps, !!this.sunShadow, ks._sampleCount > 1) : "none";
    let zs;
    try {
      zs = io(ts, !!this.sunShadow, Os)
    } catch (Ts) {
      if (!Xo(ts)) throw Ts;
      return this.failedPackBuild(ss, ts, Es, Ts)
    }
    const hs = this.shaderModule(zs, Es),
      ps = [];
    ts.packed || (ps.push(function(ss, Cs) {
      const ts = [{
        shaderLocation: xp.position,
        offset: Ft.f.wt,
        format: "float32x3"
      }, {
        shaderLocation: xp.normal,
        offset: Ft.f.normalOffset,
        format: "snorm8x4"
      }, {
        shaderLocation: xp.color,
        offset: Ft.f.colorOffset,
        format: "unorm8x4"
      }];
      return ss && ts.push({
        shaderLocation: xp.uv,
        offset: Ft.f.uvOffset,
        format: "float32x2"
      }), Cs && ts.push({
        shaderLocation: xp.blockFlagWords,
        offset: Ft.f.normalOffset,
        format: "uint32x2"
      }), {
        arrayStride: Ft.f.strideWithoutAtlas,
        stepMode: "vertex",
        attributes: ts
      }
    }("none" !== ts.texture, Xo(ts))), ts.lighting && ps.push(qp));
    const xs = Cs.model.backFaceCulling,
      Ds = {
        label: Es,
        layout: this.device.createPipelineLayout({
          bindGroupLayouts: [this.sceneLayout, this.frameLayout, Cs.bindGroupLayout, ...yO(this.device, ts, !!this.sunShadow, "none" !== Os)]
        }),
        vertex: {
          module: hs,
          entryPoint: "mainVertex",
          buffers: ps
        },
        fragment: AC({
          module: hs,
          entryPoint: "mainFragment"
        }, ks, Ps ? fp : null),
        depthStencil: ks._depthStencilFormat ? {
          format: ks._depthStencilFormat,
          depthCompare: null !== (os = ks._depthCompare) && void 0 !== os ? os : VC,
          depthWriteEnabled: !0
        } : void 0,
        multisample: {
          count: ks._sampleCount
        },
        primitive: {
          topology: "triangle-list",
          frontFace: "ccw",
          cullMode: xs ? "back" : "none"
        }
      },
      qs = ts.resting ? 0 : 1;
    this.compiling += qs;
    const fs = "none" === Os ? this.device.createRenderPipelineAsync(Ds) : this.startMaskPipelines(hs, Ds, "edge" === Os);
    fs.then((Cs => {
      this.compiling -= qs, this.pipelines.set(ss, Cs)
    }), (ss => {
      this.compiling -= qs, console.error(`Lite terrain pipeline ${Es} failed`, ss), kp(this.device, ts, Es, hs, ss)
    }));
    const Hs = {
      name: Es,
      module: hs,
      built: fs
    };
    return this.builds.set(ss, Hs), Hs
  }
  startMaskPipelines(ss, Cs, ts) {
    const ks = Cs.depthStencil,
      os = this.device.createRenderPipelineAsync(ts ? Cs : {
        ...Cs,
        depthStencil: {
          ...ks,
          depthCompare: "equal",
          depthWriteEnabled: !1
        }
      }),
      Es = this.device.createRenderPipelineAsync({
        ...Cs,
        label: `${Cs.label}-prepass`,
        fragment: {
          module: ss,
          entryPoint: "prepassFragment",
          targets: [{
            format: Ih
          }]
        },
        multisample: {
          count: 1
        }
      });
    return Promise.all([os, Es]).then((ss => {
      let [Cs, ts] = ss;
      return this.prepassOf.set(Cs, ts), this.maskPipelines++, Cs
    }))
  }
  failedPackBuild(ss, Cs, ts, ks) {
    console.error(`Lite terrain pipeline ${ts} failed`, ks), kp(this.device, Cs, ts, null, ks);
    const os = Promise.reject(ks);
    os.catch((() => {}));
    const Es = {
      name: ts,
      module: null,
      built: os
    };
    return this.builds.set(ss, Es), Es
  }
  checkShaderPack(ss) {
    return sp(ss, {
      device: this.device,
      target: this.target,
      material: ss => this.materialFor(ss),
      programKey: (ss, Cs, ts) => this.programKey(ss, Cs, ts),
      pipelineBuild: (ss, Cs, ts) => this.pipelineBuild(ss, Cs, ts)
    })
  }
  createBinding(ss, Cs, ts) {
    return this.target = Cs, {
      renderable: ss,
      pipeline: BC(this.device, Cs),
      draw: ss => {
        this.geometry.setDrawing(!0);
        try {
          return ts ? this.drawTransparent(ss, Cs) : this.drawOpaque(ss, Cs)
        } finally {
          this.geometry.setDrawing(!1)
        }
      }
    }
  }
  prepare(ss, Cs) {
    var ts, ks, os, Es;
    const {
      mD: Ps
    } = ss;
    this.lighting = ss.hT;
    const Os = (0, Xh.B)(Cs);
    this.dirLightCount = Math.min(Os, 4), this.Wf = null !== (ts = Ps.Wf) && void 0 !== ts ? ts : null, Os > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(ss, Cs), this.animateMaterials(Cs.animTick);
    const zs = Ps.Hq,
      hs = zs[0] !== this.originOffset[0] || zs[1] !== this.originOffset[1] || zs[2] !== this.originOffset[2];
    hs && (this.originOffset[0] = zs[0], this.originOffset[1] = zs[1], this.originOffset[2] = zs[2]);
    const ps = Cs.eye;
    this.eye[0] = ps[0], this.eye[1] = ps[1], this.eye[2] = ps[2], this.writeShaderPackInputs();
    const xs = Cs.projectionMatrix,
      Ds = 0 === xs[15];
    let qs = 0;
    (hs || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
    let {
      faceEpoch: fs
    } = this;
    bC(this.transparentRenderable._worldCenter, Cs, aC), this.resetBatches(Ds), this.transparent.length = 0, this.unlit.length = 0;
    const Hs = Ps.OD.Qx,
      Ts = Hs / 2 * Math.sqrt(3);
    let Ms = 0;
    const ws = !!this.Wf && Do(this.Wf.defineFor("liquid"));
    let Xs = !1;
    const As = null !== (ks = null === (os = Ps.uB) || void 0 === os ? void 0 : os.visibility) && void 0 !== ks ? ks : null,
      Ss = this.visCull && Ds && 0 === this.compiling && null !== As && Ps.OD.zps[0] >= this.visCullMinDistance ? this.target : null,
      us = this.visPassable,
      ns = this.visCandidates,
      vs = this.visCandidateBatches;
    us.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
    let ls = 0;
    this.visCulledParts = 0, this.visCulledTriangles = 0;
    let Vs = 0;
    const Gs = (ss, ts) => {
      if (!ts) return this.transparent.push(ss), void(Vs += 2 * ss.faceCount);
      if (null !== ss.faceGroups && ts.faceCull) {
        if (0 === qs && (qs = (0, Ep.d)(xs, Cs.renderWidth, Cs.renderHeight), qs !== this.faceFocalPx && (this.faceFocalPx = qs, fs = ++this.faceEpoch)), ss.faceEpoch !== fs) {
          ss.faceEpoch = fs;
          const Cs = Math.sqrt(ss.distance) + Ts,
            ts = (0, Ep.g)(ss.planePX, ss.planeNX, ss.planePY, ss.planeNY, ss.planePZ, ss.planeNZ, this.eye[0] - (ss.origin[0] - this.originOffset[0]), this.eye[1] - (ss.origin[1] - this.originOffset[1]), this.eye[2] - (ss.origin[2] - this.originOffset[2]), (0, Ep.e)(Cs, qs));
          ts !== ss.faceMask && this.chooseFaceRanges(ss, ss.faceGroups, ts)
        }
        if (0 === ss.rangeCount) return
      } else - 1 !== ss.faceMask && this.drawWhole(ss);
      ts.meshes.push(ss), Vs += 2 * ((ss.rangeCount > 0 ? ss.count0 : 0) + (ss.rangeCount > 1 ? ss.count1 : 0))
    };
    for (const [Fs, Bs] of this.pending) this.settlePending(Fs, Bs);
    for (const Fs of this.remeshOwed) performance.now() >= Fs.lostRetryAt && (this.remeshOwed.delete(Fs), this.remesh(Ps, Fs, Fs.pendingLosses++));
    for (const Fs of this.chunks.values()) {
      hs && this.writeSlot(Fs);
      const ss = Fs.mesh.visibility;
      ss !== Fs.visibility && (Fs.visibility = ss, this.slots.setVisibility(Fs.slot, ss));
      const {
        material: ts
      } = Fs;
      this.geometry.lost(Fs) && performance.now() >= Fs.lostRetryAt && this.remeshLost(Ps, Fs);
      const ks = !(null === ts || void 0 === ts || !ts.bindGroup) && this.geometry.backed(Fs),
        os = ks && this.lighting && !Fs.vertices.page.twin;
      if (Ss && (Number.isNaN(Fs.key) && (Fs.ci = Math.floor(Fs.origin[0] / Hs), Fs.cj = Math.floor(Fs.origin[1] / Hs), Fs.ck = Math.floor(Fs.origin[2] / Hs), Fs.key = (0, Op.j)(Fs.ci, Fs.cj, Fs.ck)), (!ks || ss < 1 || os || !this.batchDraws(ts, Fs.packed, Ss)) && this.visSeeThrough(Fs, Ss) && us.add(Fs.key)), !ks) continue;
      os || (Fs.lostRemeshes = 0);
      const Es = Fs.origin[0] - this.originOffset[0],
        Os = Fs.origin[1] - this.originOffset[1],
        zs = Fs.origin[2] - this.originOffset[2];
      if (!(0, Sh.d)(Cs.frustum, Es, Os, zs, Hs)) continue;
      const ps = Es + Hs / 2 - this.eye[0],
        xs = Os + Hs / 2 - this.eye[1],
        qs = zs + Hs / 2 - this.eye[2];
      if (Fs.distance = ps * ps + xs * xs + qs * qs, this.lighting && !Fs.lit && (Ms = Math.max(Ms, Fs.vertexCount), this.unlit.push(Fs)), os) continue;
      const fs = this.isBlended(ts) ? null : this.batchFor(ts, Fs.packed, Fs.vertices.page, 1 === ss, Ds);
      Ss ? (ns[ls] = Fs, vs[ls++] = fs) : Gs(Fs, fs)
    }
    const as = Ss ? this.sweepVisibility(ss, Cs, As) : null;
    null === (Es = (0, kz.y)(Ps)) || void 0 === Es || Es.update(Cs.frustum, this.originOffset, Hs, as);
    for (let Fs = 0; Fs < ls; Fs++) {
      const ss = ns[Fs];
      !as || as.isDrawn(ss.ci, ss.cj, ss.ck) ? Gs(ss, vs[Fs]) : (this.visCulledParts++, this.visCulledTriangles += 2 * ss.faceCount)
    }
    for (const Fs of this.transparent) Xs ||= ws && Fs.material.liquid && !Fs.material.customRenderMat;
    this.submittedTriangles = Vs, as && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(ss, Cs, as)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(Xs) : Xs && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && Ms > 0 && this.geometry.lightFullSky(this.unlit, Ms);
    for (const Fs of this.opaqueBatches) this.chunkSorter.sort(Fs.meshes, 1) || Fs.meshes.sort(Mp);
    this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(wp)
  }
  sweepVisibility(ss, Cs, ts) {
    const {
      OD: ks
    } = ss.mD, os = ks.Qx, Es = this.visPassable, Ps = this.eye[0] + this.originOffset[0], Os = this.eye[1] + this.originOffset[1], zs = this.eye[2] + this.originOffset[2];
    if (!ts.eyeClear(Ps, Os, zs, Cs.near, Cs.projectionMatrix, ks)) return null;
    const [hs, ps] = ks.zps, xs = ts.update(Ps, Os, zs, os, hs, ps, Es);
    return this.visSweeps = ts.sweeps, xs ? ts : null
  }
  visSeeThrough(ss, Cs) {
    const {
      material: ts
    } = ss;
    return (!ts || !this.isBlended(ts)) && (ss.mesh.visibility < 1 || !(null !== ts && void 0 !== ts && ts.bindGroup) || ss.faceCount > 0 && (!this.geometry.backed(ss) || this.lighting && !ss.vertices.page.twin) || !this.batchDraws(ts, ss.packed, Cs))
  }
  batchDraws(ss, Cs, ts) {
    var ks;
    const os = Cs ? 2 : 0;
    if (ss === this.visDrawsMaterial && function(ss, Cs) {
        return 0 !== (ss & 1 << Cs)
      }(this.visDrawsBits, os)) return 0 !== (this.visDrawsBits & 2 << os);
    let Es = null !== (ks = this.visBatchDraws.get(ss)) && void 0 !== ks ? ks : 0;
    if (!(Es & 1 << os)) {
      Es |= 1 << os | (!!ss.bindGroupLayout && this.canDraw(ss, Cs) && !!this.pipelines.get(this.pipelineIdNow(ss, Cs, !1, ts)) ? 2 << os : 0), this.visBatchDraws.set(ss, Es)
    }
    return this.visDrawsMaterial = ss, this.visDrawsBits = Es, 0 !== (Es & 2 << os)
  }
  runVisCheck(ss, Cs, ts) {
    const {
      mD: ks
    } = ss, {
      OD: os
    } = ks, Es = os.Qx, Ps = new Set;
    for (const qs of this.chunks.values()) Ps.add(qs.key);
    const Os = RP.Matrix.FromArray(Cs.viewProjectionMatrix).invert(),
      [zs, hs, ps] = this.originOffset,
      xs = new RP.pH,
      Ds = function(ss, Cs, ts, ks) {
        const os = new Set;
        for (let Es = 0; Es < 27; Es++)
          for (let Ps = 0; Ps < 48; Ps++) {
            const Os = ts((Ps + .5) / 48 * 2 - 1, (Es + .5) / 27 * 2 - 1);
            zp(ss, Cs, [Os[0] - Cs[0], Os[1] - Cs[1], Os[2] - Cs[2]], ks, os)
          }
        return os
      }({
        Xss: (ss, Cs, ts) => os.Xss(ss, Cs, ts),
        occluders: ts.occluders,
        opaque: ts.opaque,
        Zx: Es,
        isDrawn: (ss, Cs, ks) => ts.isDrawn(ss, Cs, ks),
        hasParts: (ss, Cs, ts) => Ps.has((0, Op.j)(ss, Cs, ts))
      }, [this.eye[0] + zs, this.eye[1] + hs, this.eye[2] + ps], ((ss, Cs) => (RP.pH.TransformCoordinatesFromFloatsToRef(ss, Cs, .5, Os, xs), [xs.x + zs, xs.y + hs, xs.z + ps])), (os.zps[0] + 1) * Es);
    this.visViolations = Ds.size;
    for (const qs of Ds) this.warnOnce(`vis:${qs}`, `Lite terrain cave culling skipped chunk ${qs}, which a ray from the eye reaches.`)
  }
  writeShaderPackInputs() {
    const ss = this.Wf;
    !ss || 0 === ss.defineFor("terrain") && 0 === ss.defineFor("liquid") || (this.shaderPackInputs ??= new WO(this.device, ss.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(ss, this.eye, this.lighting))
  }
  bindShaderPackInputs(ss, Cs, ts) {
    var ks, os, Es, Ps;
    let Os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    const zs = this.packVariant(Cs, ts);
    if (void 0 === zs) return;
    this.shaderPackInputs || (this.shaderPackInputs = new WO(this.device, ts.textureLayers(), this.sunShadow, this.shaderPackSky), this.shaderPackInputs.write(ts, this.eye, this.lighting));
    const hs = Do(zs) ? null !== (ks = null === (os = this.sceneDepth) || void 0 === os ? void 0 : os.view) && void 0 !== ks ? ks : this.standIn() : null,
      ps = Os ? null !== (Es = null === (Ps = this.shadowMask) || void 0 === Ps ? void 0 : Ps.view) && void 0 !== Es ? Es : this.standIn() : null;
    this.shaderPackInputs.bind(ss, hs, RO(zs, !!this.sunShadow), ps, LO(zs), gO(zs), UO(zs))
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
    var ss, Cs;
    return null !== (ss = null === (Cs = this.shaderPackInputs) || void 0 === Cs ? void 0 : Cs.bindGroupFor(null, !0)) && void 0 !== ss ? ss : null
  }
  resetBatches(ss) {
    const Cs = this.opaqueBatches;
    let ts = 0;
    for (const ks of Cs) ks.meshes.length > 0 && (ks.meshes.length = 0, ks.faceCull = this.batchFaceCull(ks.material, ss), Cs[ts++] = ks);
    Cs.length = ts
  }
  orderBatches() {
    const ss = this.opaqueBatches;
    for (let Cs = 0; Cs < ss.length; Cs++) {
      const ts = ss[Cs];
      ts.group = Cs;
      for (let ks = 0; ks < Cs; ks++) {
        const Cs = ss[ks];
        if (Cs.material === ts.material && Cs.packed === ts.packed) {
          ts.group = Cs.group;
          break
        }
      }
      ts.nearest = ts.meshes.length > 0 ? ts.meshes[0].distance : 1 / 0
    }
    ss.sort(hp)
  }
  batchFor(ss, Cs, ts, ks, os) {
    for (const Ps of this.opaqueBatches)
      if (Ps.material === ss && Ps.packed === Cs && Ps.page === ts && Ps.resting === ks) return Ps;
    const Es = {
      material: ss,
      packed: Cs,
      page: ts,
      resting: ks,
      meshes: [],
      group: 0,
      nearest: 0,
      faceCull: this.batchFaceCull(ss, os)
    };
    return this.opaqueBatches.push(Es), Es
  }
  batchFaceCull(ss, Cs) {
    return !(!Cs || !(0, op.l)(ss.model)) && (!this.Wf || ! function(ss) {
      var Cs;
      return !(null === (Cs = (0, gC.e)(ss)) || void 0 === Cs || !Cs.movesVertices)
    }(this.packVariant(ss, this.Wf)))
  }
  writeFrameUniforms(ss, Cs) {
    const ts = this.frameUniforms,
      ks = Ao;
    if ((0, Xh.C)(ss, ts), ts[ks.fogInfos] = Cs.fogEnabled ? Cs.fogMode : 0, ts[ks.fogInfos + 1] = Cs.fogStart, ts[ks.fogInfos + 2] = Cs.fogEnd, ts[ks.fogInfos + 3] = Cs.fogDensity, ts.set(Cs.fogColour, ks.fogColour), ts[ks.outputHeight] = Cs.renderHeight, ts.set(Cs.ambientColour, ks.sceneAmbient), (0, Xh.w)(Cs, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
      const Cs = (0, Rh.j)(ss.FH, ss.oH, ss.EH);
      for (let ss = 0; ss < 4; ss++) ts[ks.aoLevels + ss] = Cs[ss] / 255;
      this.aoLevelsWritten = !0
    }
    this.device.queue.writeBuffer(this.frameBuffer, 0, ts)
  }
  animateMaterials(ss) {
    const Cs = uo.anim;
    for (const ts of this.materials.values()) ts.animated && (ts.uniformData[Cs] = ss, this.device.queue.writeBuffer(ts.uniformBuffer, 4 * Cs, ts.uniformData, Cs, 1))
  }
  canDraw(ss, Cs) {
    return !("atlas" === ss.texture && !Cs) || (this.warnOnce(`stride:${ss.id}`, `Lite terrain: material "${ss.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
  }
  drawOpaque(ss, Cs) {
    let ts = 0;
    ss.setBindGroup(1, this.frameBindGroup);
    for (const ks of this.opaqueBatches) {
      if (!ks.meshes.length || !this.canDraw(ks.material, ks.packed)) continue;
      const os = this.pipelineFor(ks.material, ks.packed, Cs, ks.resting);
      os && (ss.setPipeline(os), ss.setBindGroup(2, ks.material.bindGroup), this.Wf && this.bindShaderPackInputs(ss, ks.material, this.Wf, this.prepassOf.has(os)), ts += this.drawBatch(ss, ks))
    }
    return ts
  }
  get readsMask() {
    return this.maskPipelines > 0
  }
  drawPrepass(ss, Cs, ts) {
    const ks = this.target,
      os = this.Wf;
    if (!ks || !os || 0 === this.maskPipelines) return 0;
    let Es = 0,
      Ps = null;
    this.geometry.setDrawing(!0);
    try {
      for (const Os of this.opaqueBatches) {
        if (!Os.meshes.length || !this.canDraw(Os.material, Os.packed)) continue;
        const zs = this.pipelineFor(Os.material, Os.packed, ks, Os.resting),
          hs = zs && this.prepassOf.get(zs);
        hs && (Ps || (Ps = ss.beginRenderPass(Cs), Ps.setBindGroup(0, ts), Ps.setBindGroup(1, this.frameBindGroup)), Ps.setPipeline(hs), Ps.setBindGroup(2, Os.material.bindGroup), this.bindShaderPackInputs(Ps, Os.material, os, !0), Es += this.drawBatch(Ps, Os))
      }
    } finally {
      var Os;
      null === (Os = Ps) || void 0 === Os || Os.end(), this.geometry.setDrawing(!1)
    }
    return Es
  }
  drawBatch(ss, Cs) {
    let ts = 0;
    for (const ks of Cs.meshes) {
      const {
        rangeCount: Cs
      } = ks;
      Cs > 0 && (ts += this.geometry.draw(ss, ks, this.lighting, ks.first0, ks.count0), Cs > 1 && (ts += this.geometry.draw(ss, ks, this.lighting, ks.first1, ks.count1)))
    }
    return ts
  }
  drawTransparent(ss, Cs) {
    let ts = 0,
      ks = null,
      os = null;
    ss.setBindGroup(1, this.frameBindGroup);
    for (const Es of this.transparent) {
      const Ps = Es.material;
      if (!this.canDraw(Ps, Es.packed)) continue;
      const Os = this.pipelineFor(Ps, Es.packed, Cs);
      Os && (Os !== ks && (ss.setPipeline(Os), ks = Os, this.Wf && this.bindShaderPackInputs(ss, Ps, this.Wf)), Ps !== os && (ss.setBindGroup(2, Ps.bindGroup), os = Ps), ts += this.geometry.draw(ss, Es, this.lighting))
    }
    return ts
  }
}

function Tp(ss, Cs, ts, ks) {
  return `${Wo(ss)}|${ss.atlasLayers}|${ss.ots}|${Cs}|${ts}|${ks._colorFormat}|${ks._depthStencilFormat}|${ks._sampleCount}`
}

function Mp(ss, Cs) {
  return ss.distance - Cs.distance
}

function wp(ss, Cs) {
  return Cs.distance - ss.distance
}
class Xp {
  constructor() {
    this.left = []
  }
  sort(ss, Cs) {
    for (let ts = 0; ts < ss.length; ts++) {
      const Cs = ss[ts].distance;
      if (Cs - Cs !== 0) return !1
    }
    return this.sortRange(ss, 0, ss.length, Cs), !0
  }
  sortRange(ss, Cs, ts, ks) {
    if (ts - Cs <= 16) {
      for (let os = Cs + 1; os < ts; os++) {
        const ts = ss[os],
          Es = ks * ts.distance;
        let Ps = os - 1;
        for (; Ps >= Cs && ks * ss[Ps].distance > Es; Ps--) ss[Ps + 1] = ss[Ps];
        ss[Ps + 1] = ts
      }
      return
    }
    const os = Cs + ts >>> 1;
    if (this.sortRange(ss, Cs, os, ks), this.sortRange(ss, os, ts, ks), ks * ss[os - 1].distance <= ks * ss[os].distance) return;
    const {
      left: Es
    } = this, Ps = os - Cs;
    for (let ps = 0; ps < Ps; ps++) Es[ps] = ss[Cs + ps];
    let Os = 0,
      zs = os,
      hs = Cs;
    for (; Os < Ps && zs < ts;) ss[hs++] = ks * ss[zs].distance < ks * Es[Os].distance ? ss[zs++] : Es[Os++];
    for (; Os < Ps;) ss[hs++] = Es[Os++]
  }
}
const Ap = Math.ceil(102);

function Sp(ss, Cs, ts, ks) {
  let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Cs;
  const Es = Math.min(Cs, ts),
    Ps = new Uint32Array(kk(ks));
  for (let Os = 0; Os < ks; Os++) {
    const Cs = Math.floor(Os * Es / ks),
      ts = Math.max(Cs + 1, Math.floor((Os + 1) * Es / ks));
    for (let zs = 0; zs < ks; zs++) {
      const hs = Math.floor(zs * Es / ks),
        ps = Math.max(hs + 1, Math.floor((zs + 1) * Es / ks));
      let xs = 0;
      for (let ks = Cs; ks < ts; ks++)
        for (let Cs = hs; Cs < ps; Cs++) ss[ks * os + Cs] >= Ap && xs++;
      if (2 * xs >= (ts - Cs) * (ps - hs)) {
        const ss = zs + ks * Os;
        Ps[ss >>> 5] |= 1 << (31 & ss)
      }
    }
  }
  return Ps
}

function np(ss) {
  return Math.max(1, Math.min(16, ss))
}
class vp {
  constructor(ss, Cs) {
    let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
    this.sink = ss, this.loadTexture = Cs, this.warn = ts, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
  }
  update(ss, Cs) {
    return (ss.Y1 !== this.builtVersion || this.blockCaster.length !== Cs) && (this.build(ss, Cs), !0)
  }
  build(ss, Cs) {
    this.builtVersion = ss.Y1;
    const ts = new Uint16Array(Cs),
      ks = new Map;
    for (let os = 1; os < Cs; os++) {
      const Cs = this.classify(ss, os, ks);
      if (null === Cs || Cs === mt) {
        ts[os] = null === Cs ? 0 : mt;
        continue
      }
      let Es = this.byKey.get(Cs.key);
      void 0 === Es && (Es = this.allocate(Cs), this.byKey.set(Cs.key, Es)), ts[os] = Es
    }
    this.blockCaster = ts, this.pending = Promise.all(this.loads).then((() => {}))
  }
  option(ss, Cs) {
    const ts = ss.Vts[Cs];
    if ("function" !== typeof ts) return ts;
    try {
      return ts()
    } catch (ks) {
      return this.warnOnce(`Sun shadows: no caster option for block ${Cs}: ${ks instanceof Error?ks.message:String(ks)}`), null
    }
  }
  classify(ss, Cs, ts) {
    const ks = this.option(ss, Cs);
    if ("none" === ks) return null;
    if (ks && ks.planes.length > 0) {
      const ss = ks.planes.slice(0, 4);
      return {
        kind: "planes",
        key: `planes:${JSON.stringify(ss)}`,
        planes: ss
      }
    }
    if (ss.Nq[Cs]) return null;
    const os = ss.mq[Cs] ? ss.o4(Cs) : null;
    if (os && os.length >= 6) {
      const ss = function(ss) {
        const Cs = new Uint32Array(16);
        for (let ts = 0; ts + 6 <= ss.length; ts += 6) {
          const ks = [0, 1, 2].map((Cs => Math.max(0, Math.ceil(8 * ss[ts + Cs] - .5)))),
            os = [0, 1, 2].map((Cs => Math.min(7, Math.floor(8 * ss[ts + Cs + 3] - .5))));
          for (let ss = ks[2]; ss <= os[2]; ss++)
            for (let ts = ks[1]; ts <= os[1]; ts++)
              for (let Es = ks[0]; Es <= os[0]; Es++) {
                const ks = Es + 8 * (ts + 8 * ss);
                Cs[ks >>> 5] |= 1 << (31 & ks)
              }
        }
        return Cs
      }(os);
      return function(ss) {
        return ss.every((ss => 4294967295 === ss))
      }(ss) ? mt : ss.every((ss => 0 === ss)) ? null : {
        kind: "shape",
        key: `shape:${ss.join(",")}`,
        mask: ss
      }
    }
    if (ss.aU[Cs] || !ss.BH[Cs]) return null;
    const Es = [0, 1, 2, 3, 4, 5].map((ks => {
      const os = ss.bH[6 * Cs + ks];
      let Es = ts.get(os);
      return void 0 === Es && (Es = function(ss) {
        if (!ss || ss.rH) return null;
        const {
          kts: Cs,
          ots: ts,
          sts: ks
        } = ss;
        if (!Cs || !ts || !(ts > 0) || void 0 === ks || !(ks >= 0)) return null;
        const os = Cs[0],
          Es = ts * ts * 4;
        if (!os || os.byteLength < Es) return null;
        const Ps = Math.floor(os.byteLength / Es),
          Os = Cs[Math.floor(ks / Ps)];
        if (!Os) return null;
        const zs = new Uint8Array(Os.buffer, Os.byteOffset, Os.byteLength),
          hs = ks % Ps * Es;
        if (hs + Es > zs.length) return null;
        const ps = new Uint8Array(ts * ts);
        let xs = !1;
        for (let Ds = 0; Ds < ps.length; Ds++) ps[Ds] = zs[hs + 4 * Ds + 3], xs ||= ps[Ds] < Ap;
        return xs ? {
          alpha: ps,
          width: ts
        } : null
      }(ss.iH(os)), ts.set(os, Es)), Es
    }));
    if (Es.every((ss => null === ss))) return mt;
    const Ps = np(Math.max(...Es.map((ss => {
        var Cs;
        return null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.width) && void 0 !== Cs ? Cs : 1
      })))),
      Os = new Uint32Array(kk(Ps)).fill(4294967295),
      zs = Es.map((ss => null === ss ? Os : Sp(ss.alpha, ss.width, ss.width, Ps)));
    return {
      kind: "cutout",
      key: `cutout:${Ps}:${zs.map((ss=>ss.join(","))).join("|")}`,
      size: Ps,
      faces: zs
    }
  }
  allocate(ss) {
    if (this.nextCaster >= Ek) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
    const Cs = this.nextCaster++;
    if (this.writeCaster(Cs, jt, 0, 0, 0), "shape" === ss.kind) {
      const ts = this.allocateMask(ss.mask.length);
      ts >= 0 && (this.sink(ts, ss.mask), this.writeCaster(Cs, sk, ts, 0, 8))
    } else if ("cutout" === ss.kind) {
      const ts = kk(ss.size),
        ks = this.allocateMask(6 * ts);
      if (ks >= 0) {
        const os = new Uint32Array(6 * ts);
        ss.faces.forEach(((ss, Cs) => {
          os.set(ss, Cs * ts)
        })), this.sink(ks, os), this.writeCaster(Cs, tk, ks, 0, ss.size)
      }
    } else this.planesLoading++, this.loads.push(this.loadPlanes(Cs, ss.planes).finally((() => {
      this.planesLoading--
    })));
    return Cs
  }
  async loadPlanes(ss, Cs) {
    const ts = await Promise.all(Cs.map((ss => this.texture(ss.texture))));
    if (ts.some((ss => null === ss))) return;
    const ks = ts,
      os = np(Math.max(...ks.map((ss => Math.min(ss.width, ss.height))))),
      Es = kk(os),
      Ps = this.allocateMask(Cs.length * (4 + Es));
    if (Ps < 0) return;
    const Os = new Uint32Array(Cs.length * (4 + Es)),
      zs = 4 * Cs.length;
    Cs.forEach(((ss, Cs) => {
      const ts = Ps + zs + Cs * Es;
      Os.set(function(ss, Cs) {
        const [ts, ks] = ss.tangent, os = Math.hypot(ts, ks) || 1, Es = ts / os, Ps = ks / os, Os = ss.centre[0] * Ps - ss.centre[1] * Es, zs = new Uint32Array(4);
        return new Float32Array(zs.buffer, 0, 3).set([Es, Ps, Os]), zs[3] = Cs, zs
      }(ss, ts), 4 * Cs), Os.set(Sp(ks[Cs].alpha, ks[Cs].width, ks[Cs].height, os), zs + Cs * Es)
    })), this.sink(Ps, Os), this.writeCaster(ss, Ck, Ps, Cs.length, os)
  }
  texture(ss) {
    let Cs = this.textures.get(ss);
    return Cs || (Cs = this.loadTexture(ss).catch((Cs => (this.warn(`Sun shadows: no mask for ${ss}: ${Cs instanceof Error?Cs.message:String(Cs)}`), null))), this.textures.set(ss, Cs)), Cs
  }
  allocateMask(ss) {
    if (this.nextMaskWord + ss > Pk) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
    const Cs = 32768 + this.nextMaskWord;
    return this.nextMaskWord += ss, Cs
  }
  writeCaster(ss, Cs, ts, ks, os) {
    this.sink(0 + 4 * ss, Uint32Array.of(Cs, ts, ks, os))
  }
  warnOnce(ss) {
    this.warned.has(ss) || (this.warned.add(ss), this.warn(ss))
  }
}
var lp = ts(4620);

function Vp(ss) {
  return !ss.QH && !ss.yR && !ss.SH
}

function Gp() {
  return {
    bricks: new Uint32Array(Zt),
    cells: new Uint16Array(32768),
    special: new Uint8Array(it)
  }
}
class ap {
  constructor(ss, Cs, ts) {
    let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
    this.casters = ss, this.writeVoxels = Cs, this.writePool = ts, this.warn = ks, this.eyeChunk = null, this.slotChunk = new Array(Rt).fill(null), this.slotVersion = new Float64Array(Rt).fill(-1), this.slotPool = new Array(Rt).fill(null), this.starved = new Uint8Array(Rt), this.queue = [], this.queued = new Uint8Array(Rt), this.queueSorted = !0, this.freePool = new Uint32Array(Ok), this.freeCount = Ok, this.casterTable = null, this.warnedPool = !1, this.scratch = Gp(), this.victimScratch = Gp(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * Rt), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
    for (let os = 0; os < Ok; os++) this.freePool[os] = 65535 - os
  }
  get queuedCount() {
    return this.queue.length
  }
  get poolInUse() {
    return Ok - this.freeCount
  }
  chunkAdded(ss) {
    if (null === this.eyeChunk || !this.inRadius(ss.i, ss.j, ss.k)) return;
    const Cs = dt(ss.i, ss.j, ss.k);
    this.slotChunk[Cs] = ss, this.slotVersion[Cs] = -1, this.enqueue(Cs)
  }
  update(ss, Cs, ts) {
    const ks = this.casters.blockCaster;
    if (ks !== this.casterTable) {
      this.casterTable = ks;
      for (let ss = 0; ss < Rt; ss++) this.slotVersion[ss] = -1, this.slotChunk[ss] && this.enqueue(ss)
    }
    const os = Math.floor(ss[0] / 32),
      Es = Math.floor(ss[1] / 32),
      Ps = Math.floor(ss[2] / 32);
    (null === this.eyeChunk || this.eyeChunk[0] !== os || this.eyeChunk[1] !== Es || this.eyeChunk[2] !== Ps) && (this.eyeChunk = [os, Es, Ps], this.follow(Cs), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
    for (let Os = 0; Os < Rt; Os++) {
      const ss = this.slotChunk[Os];
      ss && (ss.gR || ss.vH !== this.slotVersion[Os]) && this.enqueue(Os)
    }
    this.drain(ts), this.windowTopStale && this.writeWindowTop()
  }
  writeRecord(ss, Cs) {
    this.records.set(Cs, 4 * ss), this.windowTopStale = !0, this.writeVoxels(4 * ss, Cs)
  }
  writeWindowTop() {
    this.windowTopStale = !1;
    const ss = this.records;
    let Cs = -1 / 0;
    for (let ks = 0; ks < ss.length; ks += 4) {
      const ts = 255 & ss[ks + 3];
      ts !== Ut && ts !== yt || !this.inRadius(ss[ks], ss[ks + 1], ss[ks + 2]) || (Cs = Math.max(Cs, ss[ks + 1] * bt + (ss[ks + 3] >>> 8)))
    }
    const ts = Cs === -1 / 0 ? 1 : Cs + Jt;
    ts !== this.windowTop[0] && (this.windowTop[0] = ts, this.writeVoxels(Qt, this.windowTop))
  }
  follow(ss) {
    const Cs = this.eyeChunk,
      [ts, ks, os] = ct;
    for (let Ps = -os; Ps <= os; Ps++)
      for (let os = -ks; os <= ks; os++)
        for (let ks = -ts; ks <= ts; ks++) {
          var Es;
          const ts = Cs[0] + ks,
            Os = Cs[1] + os,
            zs = Cs[2] + Ps,
            hs = dt(ts, Os, zs),
            ps = this.slotChunk[hs];
          if (ps && !ps.gR && ps.i === ts && ps.j === Os && ps.k === zs) continue;
          const xs = null !== (Es = ss(ts, Os, zs)) && void 0 !== Es ? Es : null;
          ps && (ps.i !== ts || ps.j !== Os || ps.k !== zs) && this.slotPool[hs] && (this.release(hs), this.record.fill(0), this.writeRecord(hs, this.record)), this.slotChunk[hs] = xs, this.slotVersion[hs] = -1, (xs || ps) && this.enqueue(hs)
        }
  }
  requeueStarved() {
    for (let ss = 0; ss < Rt; ss++) this.starved[ss] && this.slotChunk[ss] && this.enqueue(ss)
  }
  enqueue(ss) {
    this.queued[ss] || (this.queued[ss] = 1, this.queue.push(ss), this.queueSorted = !1)
  }
  drain(ss) {
    if (0 === this.queue.length) return;
    if (!this.queueSorted) {
      const ss = new Map;
      for (const Cs of this.queue) ss.set(Cs, this.slotDistance(Cs));
      this.queue.sort(((Cs, ts) => ss.get(ts) - ss.get(Cs))), this.queueSorted = !0
    }
    const Cs = performance.now();
    let ts = 0;
    const ks = [];
    for (; this.queue.length > 0 && (0 === ts || performance.now() - Cs < ss);) {
      const ss = this.queue.pop(),
        Cs = this.slotChunk[ss];
      !Cs || Cs.gR || Vp(Cs) ? (this.queued[ss] = 0, this.encodeSlot(ss), ts++) : ks.push(ss)
    }
    for (let os = ks.length - 1; os >= 0; os--) this.queue.push(ks[os])
  }
  slotDistance(ss) {
    const Cs = this.slotChunk[ss],
      ts = this.eyeChunk;
    return Cs ? Math.max(Math.abs(Cs.i - ts[0]), Math.abs(Cs.j - ts[1]), Math.abs(Cs.k - ts[2])) : 0
  }
  inRadius(ss, Cs, ts) {
    const ks = this.eyeChunk,
      [os, Es, Ps] = ct;
    return Math.abs(ss - ks[0]) <= os && Math.abs(Cs - ks[1]) <= Es && Math.abs(ts - ks[2]) <= Ps
  }
  release(ss) {
    const Cs = this.slotPool[ss];
    if (Cs) {
      for (let ss = Cs.length - 1; ss >= 0; ss--) this.freePool[this.freeCount++] = Cs[ss];
      this.slotPool[ss] = null
    }
  }
  encodeSlot(ss) {
    var Cs, ts, ks, os, Es;
    let Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
      Os = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
    const zs = null !== (Cs = null === (ts = this.slotPool[ss]) || void 0 === ts ? void 0 : ts.length) && void 0 !== Cs ? Cs : 0;
    this.release(ss), this.starved[ss] = 0;
    const hs = this.slotChunk[ss],
      ps = this.record;
    if (!hs || hs.gR || !hs.Xq) return this.slotChunk[ss] = null, this.slotVersion[ss] = -1, ps.fill(0), this.writeRecord(ss, ps), void(zs > 0 && this.requeueStarved());
    this.slotVersion[ss] = hs.vH;
    const xs = this.encodeBricks(hs, ss, Ps, Os);
    ps[0] = hs.i, ps[1] = hs.j, ps[2] = hs.k, ps[3] = xs, this.writeRecord(ss, ps), null === (ks = this.encoded) || void 0 === ks || ks.call(this, hs), Os && (null !== (os = null === (Es = this.slotPool[ss]) || void 0 === Es ? void 0 : Es.length) && void 0 !== os ? os : 0) < zs && this.requeueStarved()
  }
  encodeBricks(ss, Cs, ts, ks) {
    if (ss.Yf) return gt;
    const os = this.casters.blockCaster,
      {
        data: Es,
        stride: Ps,
        offset: Os
      } = ss.Xq,
      [zs, hs, ps] = Ps,
      xs = bt,
      {
        bricks: Ds,
        cells: qs,
        special: fs
      } = ts;
    Ds.fill(0), fs.fill(0);
    let Hs = 0,
      Ts = 0,
      Ms = 0;
    for (let ws = 0; ws < xs; ws++) {
      const Cs = ws >> 2,
        ts = 3 & ws,
        ks = ss.Tf[ws],
        Ps = ks === lp.e ? -1 : ks < os.length ? os[ks] : 0;
      if (0 !== Ps)
        for (let ss = 0; ss < xs; ss++) {
          const ks = ss >> 2,
            Xs = 3 & ss;
          let As = Os + ss * zs + ws * hs;
          for (let ss = 0; ss < xs; ss++, As += ps) {
            let Os = Ps;
            if (Os < 0) {
              const ss = Es[As];
              if (Os = ss < os.length ? os[ss] : 0, 0 === Os) continue
            }
            const zs = et(ks, Cs, ss >> 2),
              hs = Nt(Xs, ts, 3 & ss);
            Ds[3 * zs + (hs >>> 5)] |= 1 << (31 & hs), qs[zs * Wt + hs] = Os, Hs++, Ms = ws, Os === mt ? Ts++ : fs[zs] = 1
          }
        }
    }
    return 0 === Hs ? gt : 32768 === Ts ? Ut | Ms << 8 : (this.writePoolEntries(Cs, ts, ks), this.writeVoxels(rt + Cs * Zt, Ds), yt | Ms << 8)
  }
  writePoolEntries(ss, Cs, ts) {
    const {
      bricks: ks,
      cells: os,
      special: Es
    } = Cs, Ps = this.entry;
    let Os = 0;
    for (let ps = 0; ps < it; ps++) Os += Es[ps];
    if (0 === Os) return;
    ts && this.freeCount < Os && this.evictBeyond(ss, Os);
    const zs = new Uint32Array(ts ? Math.min(Os, this.freeCount) : 0);
    let hs = 0;
    for (let ps = 0; ps < it; ps++) {
      if (!Es[ps]) continue;
      const ts = 3 * ps;
      if (hs === zs.length) {
        this.dropSpecials(Cs, ps), this.starved[ss] = 1;
        continue
      }
      const Os = this.freePool[--this.freeCount];
      zs[hs++] = Os;
      for (let ss = 0; ss < Wt; ss++) {
        const Cs = ks[ts + (ss >>> 5)] >>> (31 & ss) & 1 ? os[ps * Wt + ss] : 0;
        1 & ss ? Ps[ss >> 1] |= Cs << 16 : Ps[ss >> 1] = Cs
      }
      ks[ts + 2] = Os + 1, this.writePool(zk + 32 * Os, Ps)
    }
    zs.length > 0 && (this.slotPool[ss] = zs)
  }
  evictBeyond(ss, Cs) {
    const ts = this.slotDistance(ss),
      ks = [];
    for (let os = 0; os < Rt; os++) os !== ss && this.slotPool[os] && this.slotDistance(os) > ts && ks.push(os);
    ks.sort(((ss, Cs) => this.slotDistance(Cs) - this.slotDistance(ss)));
    for (const os of ks) {
      if (this.freeCount >= Cs) return;
      const ss = this.slotChunk[os];
      ss && !ss.gR && ss.Xq && (ss.vH === this.slotVersion[os] || Vp(ss)) && this.encodeSlot(os, this.victimScratch, !1)
    }
  }
  dropSpecials(ss, Cs) {
    this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
    const ts = 3 * Cs;
    for (let ks = 0; ks < Wt; ks++) ss.cells[Cs * Wt + ks] !== mt && (ss.bricks[ts + (ks >>> 5)] &= ~(1 << (31 & ks)))
  }
}
class Fp {
  constructor(ss) {
    this.device = ss, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new Xk, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.OD = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = ss.createBuffer({
      label: "sun-shadow-entities",
      size: 589828,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.gridBuffer = ss.createBuffer({
      label: "sun-shadow-entity-grids",
      size: 16777216,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    })
  }
  update(ss, Cs, ts) {
    this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
    const {
      frame: ks
    } = this;
    ks.Jx(ss, Cs), ts.forEachSunShadowCaster((ss => {
      this.add(ss)
    })), ks.finish();
    const os = 0 === ks.parts;
    if (os && this.uploadedEmpty) return;
    this.uploadedEmpty = os;
    const {
      queue: Es
    } = this.device, {
      words: Ps
    } = ks;
    Es.writeBuffer(this.frameBuffer, 0, Ps, 0, 16385), ks.refs > 0 && Es.writeBuffer(this.frameBuffer, 65540, Ps, Dk, ks.refs), os || Es.writeBuffer(this.frameBuffer, 327684, Ps, qk, ks.parts * xk)
  }
  add(ss) {
    const Cs = this.gridFor(ss);
    if (!Cs) return;
    const {
      frame: ts
    } = this, {
      OD: ks,
      worldAt: os,
      instances: Es,
      instanceCount: Ps,
      thin: Os
    } = ss;
    if (Es)
      for (let zs = 0; zs < Ps; zs++) Os ? (Sk(Es, 16 * zs, ks, os, this.OD), ts.add(Cs, this.OD)) : ts.add(Cs, Es, 16 * zs);
    else ts.add(Cs, ks, os)
  }
  gridFor(ss) {
    let {
      geometry: Cs,
      indexed: ts,
      first: ks,
      count: os,
      skip: Es
    } = ss, Ps = this.grids.get(Cs);
    Ps || (Ps = new Map, this.grids.set(Cs, Ps));
    const Os = `${ts?ks:-1-ks}:${os}:${null!==Es&&void 0!==Es?Es:""}`;
    let zs = Ps.get(Os);
    if (void 0 !== zs || this.gridsFull) return zs;
    const hs = performance.now();
    if (this.bakeDeadline < 0) this.bakeDeadline = hs + 2;
    else if (hs > this.bakeDeadline) return;
    return zs = this.bake(Cs, ts, ks, os, Es), void 0 !== zs && Ps.set(Os, zs), zs
  }
  bake(ss, Cs, ts, ks, os) {
    const Es = ss.vertexAttributes.find((ss => "position" === ss.kind)),
      Ps = Es ? function(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
        const Es = ss => Cs ? Cs[ts + ss] : ts + ss,
          Ps = ss => null !== os && [0, 1, 2].some((Cs => {
            const ts = Es(ss + Cs);
            return ts >= os[0] && ts < os[1]
          })),
          Os = [1 / 0, 1 / 0, 1 / 0],
          zs = [-1 / 0, -1 / 0, -1 / 0];
        for (let ws = 0; ws + 2 < ks; ws += 3)
          if (!Ps(ws))
            for (let Cs = 0; Cs < 3; Cs++) {
              const ts = Es(ws + Cs);
              for (let Cs = 0; Cs < 3; Cs++) Os[Cs] = Math.min(Os[Cs], ss[3 * ts + Cs]), zs[Cs] = Math.max(zs[Cs], ss[3 * ts + Cs])
            }
        const hs = Math.max(zs[0] - Os[0], zs[1] - Os[1], zs[2] - Os[2]);
        if (!(hs > 0)) return null;
        const ps = hs / 64,
          xs = [0, 0, 0],
          Ds = [0, 0, 0],
          qs = [0, 0, 0];
        for (let ws = 0; ws < 3; ws++) xs[ws] = Math.min(65, Math.ceil((zs[ws] - Os[ws]) / ps) + 1), Ds[ws] = Os[ws] - ps / 2, qs[ws] = Ds[ws] + xs[ws] * ps;
        const fs = new Uint32Array(Math.ceil(xs[0] * xs[1] * xs[2] / 32)),
          Hs = new Float64Array(9),
          Ts = [0, 0, 0],
          Ms = [0, 0, 0];
        for (let ws = 0; ws + 2 < ks; ws += 3)
          if (!Ps(ws)) {
            for (let Cs = 0; Cs < 3; Cs++) {
              const ts = Es(ws + Cs);
              for (let ks = 0; ks < 3; ks++) Hs[3 * Cs + ks] = ss[3 * ts + ks]
            }
            for (let ss = 0; ss < 3; ss++) {
              const Cs = Math.min(Hs[ss], Hs[3 + ss], Hs[6 + ss]),
                ts = Math.max(Hs[ss], Hs[3 + ss], Hs[6 + ss]);
              Ts[ss] = Math.max(0, Math.floor((Cs - Ds[ss]) / ps - 1e-6)), Ms[ss] = Math.min(xs[ss] - 1, Math.floor((ts - Ds[ss]) / ps + 1e-6))
            }
            for (let ss = Ts[2]; ss <= Ms[2]; ss++)
              for (let Cs = Ts[1]; Cs <= Ms[1]; Cs++)
                for (let ts = Ts[0]; ts <= Ms[0]; ts++)
                  if (uk(Hs, Ds[0] + (ts + .5) * ps, Ds[1] + (Cs + .5) * ps, Ds[2] + (ss + .5) * ps, ps / 2)) {
                    const ks = ts + xs[0] * (Cs + xs[1] * ss);
                    fs[ks >>> 5] |= 1 << (31 & ks)
                  }
          } return {
          words: fs,
          lo: Ds,
          hi: qs,
          cell: ps,
          dims: xs
        }
      }((0, tO.h)(Es, ss.vertexCount), Cs ? ss.indexData : null, ts, ks, os) : null;
    if (!Ps) return null;
    const {
      words: Os,
      ...zs
    } = Ps;
    if (this.gridTop + Os.length > Hk) return void(this.gridsFull = !0);
    const hs = this.gridTop;
    return this.gridTop += Os.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * hs, Os), {
      ...zs,
      at: hs
    }
  }
}
const Bp = Math.cos(1 * Math.PI / 180);

function bp(ss, Cs) {
  return ss[0] * Cs[0] + ss[1] * Cs[1] + ss[2] * Cs[2] < Bp
}
async function cp(ss) {
  const {
    pixels: Cs,
    width: ts,
    height: ks
  } = await tC(ss), os = new Uint8Array(ts * ks);
  for (let Es = 0; Es < os.length; Es++) os[Es] = Cs[4 * Es + 3];
  return {
    width: ts,
    height: ks,
    alpha: os
  }
}
class Kp {
  constructor(ss, Cs) {
    this.device = ss, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(vk.n), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = ss.createBuffer({
      label: "sun-shadow",
      size: 128,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.voxelBuffer = ss.createBuffer({
      label: "sun-shadow-voxels",
      size: 4 * It,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.special = ss.createBuffer({
      label: "sun-shadow-special",
      size: 9568256,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    });
    const [ts, ks, os] = vk.p;
    this.volume = ss.createTexture({
      label: "sun-shadow-volume",
      size: {
        width: ts,
        height: ks,
        depthOrArrayLayers: os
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
      size: vk.n,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    }), this.entities = Cs ? new Fp(ss) : null, this.entityStandIn = Cs ? null : ss.createBuffer({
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
    var ss, Cs;
    const ts = [];
    !this.volumePassStarted || this.volumePass || this.volumePassFailed || ts.push("Lite sun shadow volume pipeline compiling");
    const ks = null !== (ss = null === (Cs = this.casters) || void 0 === Cs ? void 0 : Cs.planesLoading) && void 0 !== ss ? ss : 0;
    return ks > 0 && ts.push(`${ks} Lite sun shadow plane casters loading their textures`), ts
  }
  entries() {
    var ss, Cs, ts, ks;
    const os = LC.q;
    return [{
      binding: os.uniform,
      resource: {
        buffer: this.uniform
      }
    }, {
      binding: os.Xq,
      resource: {
        buffer: this.voxelBuffer
      }
    }, {
      binding: os.special,
      resource: {
        buffer: this.special
      }
    }, {
      binding: os.volume,
      resource: this.volumeView
    }, {
      binding: os.sampler,
      resource: this.volumeSampler
    }, {
      binding: os.entities,
      resource: {
        buffer: null !== (ss = null === (Cs = this.entities) || void 0 === Cs ? void 0 : Cs.frameBuffer) && void 0 !== ss ? ss : this.entityStandIn
      }
    }, {
      binding: os.entityGrids,
      resource: {
        buffer: null !== (ts = null === (ks = this.entities) || void 0 === ks ? void 0 : ks.gridBuffer) && void 0 !== ts ? ts : this.entityStandIn
      }
    }]
  }
  prepare(ss, Cs, ts) {
    var ks;
    this.entitiesThisFrame = !1;
    const os = null !== (ks = null === ts || void 0 === ts ? void 0 : ts.sunShadowReach()) && void 0 !== ks ? ks : {
      sunShadow: !1,
      airShadow: !1
    };
    if (!ts || !os.sunShadow && !os.airShadow) return void(this.volumeHolds = null);
    if (ss.OD.Qx !== bt) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${ss.OD.Qx}; everything is lit.`)));
    const Es = this.start(ss);
    this.casters.update(ss.gx, ss.gx.mq.length);
    const Ps = ss.Hq;
    for (let Ds = 0; Ds < 3; Ds++) this.eye[Ds] = Cs[Ds] + Ps[Ds];
    const Os = (0, vk.s)(this.eye);
    this.staleNear = Os;
    const zs = ss.OD.IH;
    Es.update(this.eye, ((ss, Cs, ts) => zs.YH(ss, Cs, ts)), 1);
    const hs = (0, vk.q)(ts.sunDirection()),
      ps = Es.eyeChunk,
      xs = this.uniformInts;
    for (let Ds = 0; Ds < 3; Ds++) xs[Ds] = ps[Ds], xs[4 + Ds] = Os[Ds];
    this.entitiesThisFrame = null !== this.entities && os.sunShadow, this.entitiesThisFrame && wk(this.uniformFloats, 8, Cs, hs), null !== this.volumeHolds && (this.castersWritten || bp(hs, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(Os, hs, ps)
  }
  markStale(ss) {
    const Cs = this.staleNear,
      ts = bt,
      ks = [ss.i * ts, ss.j * ts, ss.k * ts];
    for (let Es = 0; Es < 3; Es++)
      if (ks[Es] + ts <= Cs[Es] - ts || ks[Es] >= Cs[Es] + vk.p[Es] + ts) return;
    if (this.staleAll) return void(this.staleAllSwept = this.swept);
    const os = this.stale;
    for (let Es = 0; Es < os.length; Es += 4)
      if (os[Es] === ss.i && os[Es + 1] === ss.j && os[Es + 2] === ss.k) return void(os[Es + 3] = this.swept);
    if (16 === os.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
    os.push(ss.i, ss.j, ss.k, this.swept)
  }
  writeStale() {
    const ss = this.swept,
      Cs = this.stale;
    this.staleAll && ss - this.staleAllSwept >= vk.j && (this.staleAll = !1, Cs.length = 0);
    let ts = 0;
    for (let os = 0; os < Cs.length; os += 4)
      if (ss - Cs[os + 3] < vk.j) {
        for (let ss = 0; ss < 4; ss++) Cs[ts + ss] = Cs[os + ss];
        ts += 4
      } Cs.length = ts;
    const ks = this.uniformInts;
    ks[3] = this.staleAll ? 5 : ts / 4;
    for (let os = 0; os < 4; os++)
      for (let ss = 0; ss < 3; ss++) ks[16 + 4 * os + ss] = 4 * os < ts ? Cs[4 * os + ss] * bt : 0
  }
  writeUniform() {
    const ss = this.uniformInts;
    let Cs = this.uniformWritten;
    if (Cs) {
      let ts = !0;
      for (let ks = 0; ks < ss.length && ts; ks++) ts = ss[ks] === Cs[ks];
      if (ts) return
    }
    Cs ??= this.uniformWritten = new Int32Array(ss.length), Cs.set(ss), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
  }
  traceEntities(ss) {
    this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, ss)
  }
  computeVolume(ss, Cs, ts) {
    const ks = this.buildVolumePass();
    if (!ks) return void(this.volumeHolds = null);
    const os = (0, vk.r)(this.volumeHolds, ss);
    this.volumeHolds = ss;
    const Es = 1 === os.length && os[0].size.every(((ss, Cs) => ss === vk.p[Cs])),
      Ps = this.sweptChunk,
      Os = this.sweptLight,
      zs = Cs[0] !== Os[0] || Cs[1] !== Os[1] || Cs[2] !== Os[2],
      hs = ts[0] !== Ps[0] || ts[1] !== Ps[1] || ts[2] !== Ps[2],
      ps = zs && bp(Cs, Os);
    if ((Es || this.written || hs || ps) && (this.fastLeft = vk.j), Es || this.written || zs || hs) {
      this.written = !1;
      for (let ss = 0; ss < 3; ss++) Ps[ss] = ts[ss], Os[ss] = Cs[ss];
      this.sweepLeft = Es ? 0 : vk.j
    }
    if (Es ? this.swept += vk.j : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, os.push(...(0, vk.u)(ss, this.slice)), this.slice = (this.slice + 1) % vk.j, this.swept++), 0 === os.length) return;
    const xs = (0, vk.x)(this.workData, Cs, os);
    this.device.queue.writeBuffer(this.work, 0, this.workData);
    const Ds = this.device.createCommandEncoder({
        label: "sun-shadow-volume"
      }),
      qs = Ds.beginComputePass({
        label: "sun-shadow-volume"
      });
    qs.setPipeline(ks.pipeline), qs.setBindGroup(Gk.group, ks.bindGroup), qs.dispatchWorkgroups(Math.ceil(xs / vk.m)), qs.end(), this.device.queue.submit([Ds.finish()])
  }
  buildVolumePass() {
    if (this.volumePass || this.volumePassStarted) return this.volumePass;
    this.volumePassStarted = !0;
    const ss = Gk,
      Cs = GPUShaderStage.COMPUTE,
      ts = this.device.createBindGroupLayout({
        label: "sun-shadow-volume",
        entries: [{
          binding: ss.uniform,
          visibility: Cs,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: ss.Xq,
          visibility: Cs,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ss.special,
          visibility: Cs,
          buffer: {
            type: "read-only-storage"
          }
        }, {
          binding: ss.work,
          visibility: Cs,
          buffer: {
            type: "uniform"
          }
        }, {
          binding: ss.volume,
          visibility: Cs,
          storageTexture: {
            access: "write-only",
            format: "rgba8unorm",
            viewDimension: "3d"
          }
        }]
      }),
      ks = this.device.createBindGroup({
        label: "sun-shadow-volume",
        layout: ts,
        entries: [{
          binding: ss.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: ss.Xq,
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
        bindGroupLayouts: [ts]
      }),
      compute: {
        module: this.device.createShaderModule({
          label: "sun-shadow-volume",
          code: ak()
        }),
        entryPoint: "main"
      }
    }).then((ss => {
      this.volumePass = {
        pipeline: ss,
        bindGroup: ks
      }
    }), (ss => {
      this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(ss)}`)
    })), null
  }
  start(ss) {
    if (this.window) return this.window;
    const Cs = (ss, Cs) => {
      this.written = !0, this.device.queue.writeBuffer(this.special, 4 * ss, Cs)
    };
    this.casters = new vp(((ss, ts) => {
      this.castersWritten = !0, Cs(ss, ts)
    }), cp);
    const ts = new ap(this.casters, ((ss, Cs) => {
      this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * ss, Cs)
    }), Cs);
    ts.encoded = ss => {
      this.markStale(ss)
    };
    const ks = ss => {
      ts.chunkAdded(ss)
    };
    return ss.OD.on("chunkAdded", ks), this.stopWindow = () => {
      ss.OD.removeListener("chunkAdded", ks)
    }, this.window = ts, ts
  }
}
var Rp = ts(41890),
  Lp = ts(41899);
const gp = 0,
  Up = 3,
  yp = 4,
  Wp = 5;

function ip(ss, Cs, ts, ks) {
  ss.drawOffset(Cs, ks + gp), Cs[ks + Up] = ss.drawTime(), ts[ks + yp] = ss.ring.drawStart(), ts[ks + Wp] = ss.ring.drawCount()
}
const rp = `\n${Vo}\n\nconst MAX_STOPS = ${Lp.c}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${Lp.c/4}>,\n\tcolor1: array<vec4f, ${Lp.c}>,\n\tcolor2: array<vec4f, ${Lp.c}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${Lp.c}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${Lp.c}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
var Zp = ts(56502);
class Qp {
  constructor(ss, Cs, ts, ks) {
    this.device = ss, this.system = Cs, this.frameIndex = ts, this.bindings = ks, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, Zp.f)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (ss, Cs) => {
      this.device.queue.writeBuffer(this.ring, ss * Lp.e * 4, this.system.ring.records, ss * Lp.e, (Cs - ss) * Lp.e)
    };
    const {
      name: os
    } = Cs;
    this.ring = ss.createBuffer({
      label: `particles-${os}`,
      size: Cs.ring.records.byteLength,
      usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
    }), this.uniforms = ss.createBuffer({
      label: `particles-uniforms-${os}`,
      size: 4 * Lp.q,
      usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
    })
  }
  writeUniforms(ss) {
    const Cs = (0, Zp.d)(this.system, this.uniformBits, ss);
    Cs && (this.uniformBits = Cs, this.device.queue.writeBuffer(this.uniforms, 0, Cs))
  }
  bind() {
    const {
      system: ss
    } = this, Cs = this.texture;
    (0, Zp.k)(ss, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
      label: `particles-ramp-${ss.name}`,
      size: [Lp.k, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
      texture: this.ramp
    }, this.rampTexels.texels, {
      bytesPerRow: 4 * Lp.k
    }, [Lp.k, 1]));
    const ts = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
    this.bindGroup && this.boundView === Cs.view && this.boundSampler === Cs.sampler && this.boundRamp === ts || (this.boundView = Cs.view, this.boundSampler = Cs.sampler, this.boundRamp = ts, this.bindGroup = this.device.createBindGroup({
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
        resource: Cs.sampler
      }, {
        binding: 3,
        resource: Cs.view
      }, {
        binding: 4,
        resource: this.bindings.rampSampler
      }, {
        binding: 5,
        resource: ts
      }]
    }))
  }
  destroy() {
    var ss;
    this.ring.destroy(), this.uniforms.destroy(), null === (ss = this.ramp) || void 0 === ss || ss.destroy()
  }
}
class Jp {
  constructor(ss, Cs) {
    this.device = ss, this.resources = Cs, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, KC.e)(), this.build(), this.renderable = {
      order: 251,
      isTransparent: !0,
      _worldCenter: [0, 0, 0],
      bind: (ss, Cs) => (this.bindTarget(Cs), {
        renderable: this.renderable,
        pipeline: BC(this.device, Cs),
        draw: ss => Cs === this.preparedTarget ? this.draw(ss) : 0
      })
    }
  }
  rebind(ss) {
    this.device = ss, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
    for (const [Cs, ts] of this.systems) {
      const ks = new Qp(ss, Cs, ts.frameIndex, this.bindings),
        os = Cs.ring.drawCount();
      os > 0 && ks.upload(0, os), this.systems.set(Cs, ks)
    }
  }
  build() {
    const {
      device: ss
    } = this, Cs = ss.createBindGroupLayout({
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
      bindGroupLayouts: [lC(ss), Cs, this.frameLayout]
    }), this.module = ss.createShaderModule({
      label: "particles",
      code: rp
    });
    const ts = ss.createTexture({
      label: "particles-no-ramp",
      size: [1, 1],
      format: "rgba8unorm",
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
    });
    ss.queue.writeTexture({
      texture: ts
    }, new Uint8Array([255, 255, 255, 255]), {
      bytesPerRow: 4
    }, [1, 1]), this.bindings = {
      layout: Cs,
      rampSampler: ss.createSampler({
        label: "particles-ramp",
        magFilter: "nearest",
        minFilter: "nearest",
        addressModeU: "repeat",
        addressModeV: "repeat"
      }),
      whiteRamp: ts.createView()
    }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
  }
  get Cxs() {
    return this.systems.size
  }
  reset() {
    for (const ss of this.systems.keys()) ss.reset()
  }
  describePendingWork() {
    return (0, Rp.g)(this.systems.keys(), "Lite")
  }
  Qm(ss, Cs) {
    const ts = new Rp.e(ss, Cs, this);
    return this.systems.set(ts, new Qp(this.device, ts, this.allocateFrameIndex(), this.bindings)), ts
  }
  Fks(ss, Cs) {
    for (const ts of this.systems.keys()) ts.Fks(ss, Cs)
  }
  canDraw(ss) {
    const Cs = this.systems.get(ss),
      ts = ss.texture ? this.resources.boundTexture(ss.texture) : null;
    if (!Cs || !ts || !this.targetPipelines) return !1;
    if (Cs.texture = ts, Cs.pipelines.length = 0, !PC(ss.blendMode)) return this.warnOnce(`blend:${ss.blendMode}`, `particle blend mode ${ss.blendMode} is not drawn (${ss.name})`), !0;
    const ks = (0, Is.l)(ss.blendMode);
    for (const os of ks) {
      const ss = this.pipelineFor(os);
      if (!1 === ss) return Cs.pipelines.length = 0, !0;
      ss && Cs.pipelines.push(ss)
    }
    return Cs.pipelines.length === ks.length
  }
  disposeStopped(ss) {
    ss.dispose()
  }
  remove(ss) {
    const Cs = this.systems.get(ss);
    Cs && (this.systems.delete(ss), Cs.destroy(), this.freeFrameIndices.push(Cs.frameIndex))
  }
  prepare(ss) {
    const Cs = ss.animationRatio || 1;
    bC(this.renderable._worldCenter, ss, GC), this.preparedTarget = this.target, this.draws.length = 0;
    let ts = 0;
    for (const ks of this.systems.values()) {
      const ss = ks.system;
      if (!ss.animateIfActive(Cs)) continue;
      if (ss.ring.takeUploads(ks.upload), !ss.hasLiveParticles() || 0 === ks.pipelines.length) continue;
      ks.writeUniforms(this.warnOnce), ks.bind();
      const os = 64 * ks.frameIndex;
      ks.count = ss.ring.drawCount(), ip(ss, this.frameData, this.frameBits, os), ts = Math.max(ts, os + 64), this.draws.push(ks)
    }
    ts > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, ts)
  }
  draw(ss) {
    let Cs = 0,
      ts = null;
    for (const ks of this.draws) {
      ss.setBindGroup(1, ks.bindGroup), ss.setBindGroup(2, this.frameBindGroup, [256 * ks.frameIndex]);
      for (const os of ks.pipelines) os !== ts && (ss.setPipeline(os), ts = os), ss.draw(4, ks.count), Cs++
    }
    return Cs
  }
  bindTarget(ss) {
    this.target = ss;
    const Cs = `${ss._colorFormat}|${ss._depthStencilFormat}|${ss._depthCompare}|${ss._sampleCount}`;
    let ts = this.pipelines.get(Cs);
    ts || (ts = new Map, this.pipelines.set(Cs, ts)), this.targetPipelines = ts
  }
  pipelineFor(ss) {
    var Cs;
    const ts = this.targetPipelines,
      ks = ts.get(ss);
    if (void 0 !== ks) return ks;
    ts.set(ss, null);
    const os = this.target,
      Es = ss === Is.e,
      Ps = null !== (Cs = os._depthCompare) && void 0 !== Cs ? Cs : VC,
      {
        device: Os
      } = this;
    return Os.createRenderPipelineAsync({
      label: `particles-${ss}`,
      layout: this.pipelineLayout,
      vertex: {
        module: this.module,
        entryPoint: "mainVertex"
      },
      fragment: AC({
        module: this.module,
        entryPoint: "mainFragment",
        constants: {
          MULTIPLY_PASS: Es ? 1 : 0
        }
      }, os, OC((0, Is.j)(ss))),
      primitive: {
        topology: "triangle-strip",
        cullMode: "none"
      },
      depthStencil: os._depthStencilFormat ? {
        format: os._depthStencilFormat,
        depthCompare: Ps,
        depthWriteEnabled: !1
      } : void 0,
      multisample: {
        count: os._sampleCount
      }
    }).then((Cs => {
      ts.set(ss, Cs)
    }), (Cs => {
      ts.set(ss, !1), console.error("Lite particle pipeline failed", Cs), DC(Os, "particles", `blend-${ss}`, Cs)
    })), null
  }
  allocateFrameIndex() {
    const ss = this.freeFrameIndices.pop();
    if (void 0 !== ss) return ss;
    const Cs = this.nextFrameIndex++;
    if (64 * (Cs + 1) > this.frameData.length) {
      const ss = new Float32Array(2 * this.frameData.length);
      ss.set(this.frameData), this.frameData = ss, this.frameBits = new Uint32Array(ss.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
    }
    return Cs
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
class Ip {
  constructor(ss, Cs, ts, ks, os) {
    this.lite = ss, this.canvas = Cs, this.info = ts, this.resources = os, this.hOs = !1, this.needPOTTextures = !1, this.Bts = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
      reset: () => {
        this.lastFrameTime = null
      }
    }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = Cs.width, this.renderHeight = Cs.height, this.caps = {
      maxTextureSize: ks.maxTextureDimension2D,
      texture2DArrayMaxLayerCount: ks.maxTextureArrayLayers
    }
  }
  getCaps() {
    return this.caps
  }
  detach() {
    this.lite = null
  }
  rebind(ss) {
    this.lite = ss, (0, Ws.p)(ss, this.renderWidth, this.renderHeight)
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
  setSize(ss, Cs) {
    if (this.renderWidth === ss && this.renderHeight === Cs) return !1;
    const ts = this.renderWidth,
      ks = this.renderHeight;
    this.renderWidth = ss, this.renderHeight = Cs;
    const os = this.lite;
    if (null === os) return !0;
    try {
      (0, Ws.p)(os, ss, Cs)
    } catch (Es) {
      if (Es instanceof DOMException && "InvalidStateError" === Es.name) {
        this.renderWidth = ts, this.renderHeight = ks;
        try {
          (0, Ws.p)(os, ts, ks)
        } catch {
          this.canvas.width = ts, this.canvas.height = ks
        }
        return console.warn("WebGPU could not allocate render targets for resize", ss, Cs, Es.message), !1
      }
      throw Es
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
  qB() {
    const ss = performance.now();
    this.deltaTime = null === this.lastFrameTime ? 0 : ss - this.lastFrameTime, this.lastFrameTime = ss
  }
  getDeltaTime() {
    return this.deltaTime
  }
  createCanvas(ss, Cs) {
    const ts = document.createElement("canvas");
    return ts.width = ss, ts.height = Cs, ts
  }
  Rts(ss, Cs) {
    var ts;
    return null !== (ts = this.resources.Rts.get(ss)) && void 0 !== ts ? ts : new fC(this.resources, ss, Cs)
  }
  atlasArrays(ss) {
    return this.resources.atlasArrays(ss)
  }
}
class Yp {
  constructor() {
    this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
  }
  copyFromView(ss) {
    this.fov = ss.fov, this.nearPlane = ss.near, this.farPlane = ss.far;
    const Cs = ss.worldMatrix;
    for (let ts = 0; ts < 16; ts++)
      if (this.worldMatrix[ts] !== Cs[ts]) return this.worldMatrix.set(Cs), void this.worldMatrixVersion++
  }
}
class dp {
  constructor(ss, Cs, ts, ks) {
    this.canvas = Cs, this.options = ts, this.bEs = void 0, this.backendName = "WebGPU (Lite)", this.kks = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new Yp, this.lastFrameTime = 0, this.engine = void 0, this.fT = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.shaderPackSky = void 0, this.refusals = void 0, this.halted = !1, this.CD = null, this.firstTerrain = null, this.trialFrames = 0, this.install(ss);
    const {
      resources: os,
      meshes: Es
    } = ss;
    this.resources = os, this.particles = ss.particles, this.bEs = new Ip(ss.engine, Cs, ks, ss.device.limits, os), (0, Gs.F)({
      hO: ss => {
        bs(ss) && os.textureSlot(ss)
      },
      loaded: ss => bs(ss) ? os.textureLoaded(ss) : null,
      canvasUpdated: (ss, Cs, ts) => {
        bs(ss) && os.canvasUpdated(ss, Cs, ts)
      }
    }), this.kks = Es.kks, this.modelMeshes = Es.modelMeshes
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
    this.engine = ss.engine, this.fT = ss.fT, this.sceneTask = ss.sceneTask, this.device = ss.device, this.liteTerrain = ss.terrain, this.meshes = ss.meshes, this.sunShadow = ss.sunShadow, this.shaderPackSky = ss.shaderPackSky;
    const Cs = new Zs(ss.device.lost);
    this.refusals = Cs, Cs.deviceLost.then((() => {
      var Cs;
      Cs = ss.device, pC.add(Cs)
    })), ss.fT.camera = this.camera
  }
  async rebuild() {
    var ss, Cs, ts, ks, os;
    const Es = await jp();
    this.halted = !0, this.liteTerrain.retire(), null === (ss = this.sunShadow) || void 0 === ss || ss.dispose(), this.bEs.detach();
    try {
      (0, is.b)(this.engine)
    } catch (ps) {
      console.warn("Lite: disposing the lost device's engine threw", ps)
    }
    const Ps = {
        width: this.bEs.renderWidth,
        height: this.bEs.renderHeight
      },
      Os = await sx(this.canvas, this.options, Ps, Es),
      zs = uC(Os),
      hs = Cx(zs);
    try {
      this.resources.rebind(Os, zs), this.particles.rebind(zs), this.kks.dropSteady();
      const ss = {
          resources: this.resources,
          particles: this.particles,
          kks: this.kks,
          modelMeshes: this.modelMeshes
        },
        Cs = await tx(Os, zs, this.options, ss),
        ts = hs();
      if (null !== ts) throw new Error(`WebGPU device lost while Lite was rebuilding (${ts.reason}): ${ts.message}`);
      const {
        r: ks,
        g: os,
        b: Es
      } = this.fT.clearColor;
      this.install(Cs), this.setClearColour(ks, os, Es), this.bEs.rebind(Os)
    } catch (ps) {
      throw zs.destroy(), ps
    }
    return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (Cs = this.CD) || void 0 === Cs || Cs.resize(), null === (ts = this.CD) || void 0 === ts || null === (ks = ts.mD) || void 0 === ks || null === (os = ks.uB) || void 0 === os || os.remeshForRendererRebuild(), {
      terrainDrawn: this.whenTerrainDrawn()
    }
  }
  whenTerrainDrawn() {
    return new Promise(((ss, Cs) => {
      this.firstTerrain = {
        drawn: ss,
        failed: Cs
      }
    }))
  }
  get castsEntitySunShadows() {
    var ss, Cs;
    return null !== (ss = null === (Cs = this.sunShadow) || void 0 === Cs ? void 0 : Cs.tracesEntities) && void 0 !== ss && ss
  }
  get sampleCount() {
    return this.engine.msaaSamples
  }
  attach(ss) {
    this.CD = ss, this.modelMeshes.attach(ss.model, ss.sceneMirror);
    const Cs = ss.fT;
    this.setClearColour(Cs.clearColor.r, Cs.clearColor.g, Cs.clearColor.b), Cs.draw = () => {
      this.drawFrame(ss, Cs)
    }
  }
  get Nx() {
    return !this.refusals.lost && !this.halted
  }
  render(ss) {
    if (this.Nx) {
      try {
        this.bEs.qB(), ss.fT.render()
      } catch (Cs) {
        throw this.refusals.frameFailed(Cs), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(Cs), this.firstTerrain = null), Cs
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
    var ss, Cs, ts, ks;
    const os = [...this.particles.describePendingWork(), ...null !== (ss = null === (Cs = this.sunShadow) || void 0 === Cs ? void 0 : Cs.describePendingWork()) && void 0 !== ss ? ss : []],
      Es = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (ts = this.terrain.sceneDepth) && void 0 !== ts && ts.compiling ? 1 : 0) + (null !== (ks = this.terrain.shadowMask) && void 0 !== ks && ks.compiling ? 1 : 0);
    Es > 0 && os.push(`${Es} Lite pipelines compiling`);
    const Ps = this.terrain.buffersAwaitingVerdict;
    Ps > 0 && os.push(`${Ps} Lite terrain buffers awaiting their out-of-memory verdict`);
    const Os = this.resources.texturesLoading;
    return Os > 0 && os.push(`${Os} Lite textures loading`), os
  }
  prepareTexture(ss) {
    return null !== this.resources.boundTexture(ss) || this.resources.textureFailed(ss)
  }
  drawFrame(ss, Cs) {
    var ts, ks, os, Es, Ps, Os, zs;
    const hs = Kh(ss);
    this.camera.copyFromView(hs), this.setClearColour(hs.clearColour[0], hs.clearColour[1], hs.clearColour[2]), null === (ts = this.sunShadow) || void 0 === ts || ts.prepare(ss.mD, hs.eye, null !== (ks = ss.mD.Wf) && void 0 !== ks ? ks : null), this.shaderPackSky.prepare(hs, ss.model.earthSky, ss.model.skyCube, null !== (os = ss.mD.Wf) && void 0 !== os ? os : null), this.terrain.prepare(ss, hs), null === (Es = this.terrain.sceneDepth) || void 0 === Es || Es.setPlanes(hs.near, hs.far), null === (Ps = this.terrain.shadowMask) || void 0 === Ps || Ps.prepare(hs), Th(this.sceneTask), this.meshes.prepare(Cs, hs, ss.model.earthSky, null !== (Os = ss.mD.Wf) && void 0 !== Os ? Os : null), this.particles.prepare(hs);
    const ps = performance.now();
    this.resources.flushUploads(), null === (zs = this.sunShadow) || void 0 === zs || zs.traceEntities(this.meshes);
    try {
      (0, Ws.o)(this.engine, this.lastFrameTime > 0 ? ps - this.lastFrameTime : 0)
    } finally {
      this.resources.endUploadFrame()
    }
    this.lastFrameTime = ps, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(ps), this.firstTerrain = null)
  }
  setClearColour(ss, Cs, ts) {
    const ks = this.fT.clearColor;
    ks.r = ss, ks.g = Cs, ks.b = ts, ks.a = 1
  }
}

function ep(ss) {
  const Cs = {};
  for (const ts in ss.limits) {
    const ks = ss.limits[ts];
    "number" === typeof ks && (Cs[ts] = ks)
  }
  return Cs
}
const Np = "WebGPU device lost while Lite was starting";
async function mp(ss, Cs) {
  const ts = await jp(),
    ks = ts.info,
    os = {
      vendor: (null === ks || void 0 === ks ? void 0 : ks.vendor) || "unknown vendor",
      renderer: (null === ks || void 0 === ks ? void 0 : ks.architecture) || "unknown renderer",
      version: (null === ks || void 0 === ks ? void 0 : ks.description) || "unknown version"
    };
  ss.style.background = "black";
  const Es = await sx(ss, Cs, Cs.bufferSize, ts),
    Ps = uC(Es),
    Os = Cx(Ps);
  try {
    const ts = new dp(await tx(Es, Ps, Cs, null), ss, Cs, os),
      ks = Os();
    if (null !== ks) {
      const {
        reason: ss,
        message: Cs
      } = ks;
      throw Object.assign(new Error(`${Np} (${ss}): ${Cs}`), {
        fallbackReason: Np
      })
    }
    return ts
  } catch (zs) {
    throw Ps.destroy(), null === Os() ? zs : (0, Hh.e)(zs, "device")
  }
}
async function jp() {
  const ss = await navigator.gpu.requestAdapter({
    powerPreference: "high-performance"
  });
  if (!ss) throw (0, Hh.e)(new Error("No WebGPU adapter"), "no_adapter");
  return ss
}
async function sx(ss, Cs, ts, ks) {
  let os;
  try {
    os = await (0, Ws.f)(ss, {
      msaaSamples: Cs.mI ? 4 : 1,
      requiredLimits: ep(ks),
      alphaMode: "premultiplied"
    })
  } catch (Ps) {
    throw (0, Hh.e)(Ps, "#47" === (null === (Es = Ps) || void 0 === Es ? void 0 : Es.message) ? "no_adapter" : "device")
  }
  var Es;
  return null !== ts && (0, Ws.p)(os, ts.width, ts.height), os
}

function Cx(ss) {
  let Cs = null;
  return ss.lost.then((ss => {
    Cs = ss, console.error(`WebGPU device lost (${ss.reason}): ${ss.message}`)
  })), () => Cs
}
async function tx(ss, Cs, ts, ks) {
  var os, Es;
  let {
    sceneDepth: Ps,
    sunShadow: Os
  } = ts;
  const zs = (0, rs.e)(ss),
    hs = null !== (os = null === ks || void 0 === ks ? void 0 : ks.resources) && void 0 !== os ? os : new Dh(ss, Cs),
    ps = new Hp(Cs),
    xs = new dz(Cs, hs, (ss => function(ss, Cs) {
      for (const ks of nC(ss)) {
        var ts;
        if (ks._targetSignature === Cs) return null !== (ts = ks._sceneBG) && void 0 !== ts ? ts : null
      }
      return null
    }(zs, ss)), null === ks || void 0 === ks ? void 0 : ks.kks, null === ks || void 0 === ks ? void 0 : ks.modelMeshes),
    Ds = null !== (Es = null === ks || void 0 === ks ? void 0 : ks.particles) && void 0 !== Es ? Es : new Jp(Cs, hs);
  for (const Ts of function(ss, Cs, ts) {
      return [Cs.opaqueRenderable, ss.opaqueRenderable, ss.skyLastRenderable, ts.renderable, Cs.transparentRenderable, ss.transparentRenderable, ss.frontRenderable]
    }(xs, ps, Ds)) SC(zs, Ts);
  ! function(ss, Cs) {
    ss._prePasses.push({
      execute: ss => (Cs(ss), 0)
    })
  }(zs, (ss => {
    xs.encodeEarthSkyLut(ss)
  }));
  const qs = function(ss) {
    for (const Cs of nC(ss))
      if ("fT" === Cs.name) return Cs;
    throw new Error("Lite: the scene has no render task named scene")
  }(zs);
  Ps && ps.installSceneDepth(qs, ss);
  const fs = Os ? new Kp(Cs, Os.entities) : null;
  ps.sunShadow = fs, fs && null !== Os && void 0 !== Os && Os.entities && (ps.shadowMask = new dh(Cs, qs, ss, ps)), xs.sunShadow = fs;
  const Hs = new AO(Cs, hs);
  return ps.shaderPackSky = Hs, xs.shaderPackSky = Hs, await (0, rs.h)(zs), {
    engine: ss,
    fT: zs,
    sceneTask: qs,
    device: Cs,
    terrain: ps,
    meshes: xs,
    sunShadow: fs,
    shaderPackSky: Hs,
    resources: hs,
    particles: Ds
  }
}
}, 39193: (ss, Cs, ts) => {
  ts.d(Cs, {
    A: () => Ts,
    E: () => Ms,
    I: () => ws,
    b: () => os,
    e: () => ks,
    f: () => Hs,
    g: () => qs,
    h: () => As,
    i: () => ps,
    k: () => xs,
    n: () => Es,
    p: () => hs,
    q: () => Os,
    s: () => zs,
    t: () => Ps,
    w: () => Xs
  });
  const ks = 3,
    os = 0,
    Es = 1,
    Ps = 2,
    Os = {
      uniform: 3,
      Xq: 4,
      special: 5,
      volume: 6,
      sampler: 7,
      entities: 8,
      entityGrids: 9
    },
    zs = 10,
    hs = {
      uniform: 11,
      cube: 12,
      sampler: 13,
      lookup: 22,
      lookupSampler: 23
    },
    ps = {
      texture: 14,
      sampler: 15
    },
    xs = 256,
    Ds = "BloxdPackInputs",
    qs = "bloxdPackInputs",
    fs = [{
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
    Hs = 80;

  function Ts() {
    const ss = fs.map((ss => {
        let {
          name: Cs,
          type: ts
        } = ss;
        return `    ${Cs}: ${ts},\n`
      })).join(""),
      Cs = `@group(${ks})`,
      ts = ps;
    return `struct ${Ds} {\n${ss}}\n${Cs} @binding(${os}) var<uniform> ${qs}: ${Ds};\n${Cs} @binding(${ts.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Cs} @binding(${ts.sampler}) var bloxdNoiseSampler: sampler;\n`
  }

  function Ms() {
    const ss = new Uint8Array(xs * xs * 4);
    for (let Cs = 0; Cs < ss.length; Cs++) {
      let ts = Cs ^ Cs >>> 16;
      ts = Math.imul(ts, 2146121005), ts ^= ts >>> 15, ts = Math.imul(ts, 2221713035), ss[Cs] = (ts ^ ts >>> 16) >>> 24
    }
    return ss
  }

  function ws(ss, Cs) {
    const ts = new DataView(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Hs),
      [ks, os, Es, Ps, Os, zs] = fs;
    ts.setFloat32(ks.offset, Cs.seconds, !0), ts.setUint32(os.offset, Cs.lit ? 1 : 0, !0);
    for (let hs = 0; hs < 3; hs++) ts.setInt32(Es.offset + 4 * hs, Cs.renderOffset[hs], !0), ts.setFloat32(Ps.offset + 4 * hs, Cs.sunDirection[hs], !0), ts.setFloat32(Os.offset + 4 * hs, Cs.eyePosition[hs], !0), ts.setFloat32(zs.offset + 4 * hs, Cs.shadowDirection[hs], !0)
  }

  function Xs(ss) {
    const Cs = new Uint32Array(Math.max(1, ss.length));
    return ss.forEach(((ss, ts) => {
      let {
        id: ks,
        rotation: os
      } = ss;
      Cs[ts] = 65535 & ks | (3 & os) << 16
    })), Cs
  }
  const As = {
    off: 0,
    strict: 1,
    allow: 2
  }
}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);