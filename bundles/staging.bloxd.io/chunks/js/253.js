export const id = 253;
export const ids = [253];
export const modules = {
  54439: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ms,
      g: () => ls,
      j: () => Ks,
      n: () => vs
    });
    var Ts = fs(39164),
      ws = fs(40787),
      Ds = fs(40780);

    function Ks(ss, Qs, fs, Ts) {
      const ws = Ds.w;
      Qs.fill(0), ss.gravity.toArray(Qs, ws.gravity), ss.colorDead.toArray(Qs, ws.colorDead), fs[ws.ramp] = ss.useRampGradients ? 1 : 0;
      const Ks = ss.getColorGradients(),
        ls = as(ss, Ks, "colour", Ts);
      fs[ws.colorCount] = ls;
      for (let Ds = 0; Ds < ls; Ds++) {
        var Fs;
        const ss = Ks[Bs(Ks, Ds)];
        Qs[ws.colorPositions + Ds] = ss.gradient, ss.color1.toArray(Qs, ws.color1 + 4 * Ds), (null !== (Fs = ss.color2) && void 0 !== Fs ? Fs : ss.color1).toArray(Qs, ws.color2 + 4 * Ds)
      }
      const vs = ss.getVelocityGradients(),
        Us = as(ss, vs, "vM", Ts);
      fs[ws.velocityCount] = Us;
      for (let Ds = 0; Ds < Us; Ds++) es(Qs, ws.vM + 4 * Ds, vs[Bs(vs, Ds)]);
      const Hs = ss.useRampGradients ? ss.getColorRemapGradients() : null,
        Os = as(ss, Hs, "colour remap", Ts);
      fs[ws.remapCount] = Os;
      for (let Ds = 0; Ds < Os; Ds++) es(Qs, ws.remap + 4 * Ds, Hs[Bs(Hs, Ds)])
    }

    function ls() {
      return {
        key: [],
        texels: new Uint8Array(4 * Ds.m)
      }
    }
    const Fs = [];

    function vs(ss, Qs) {
      return Us(ss, Fs), !ys(Fs, Qs.key) && (Qs.key.length = 0, Qs.key.push(...Fs), Qs.key.length > 0 && function(ss, Qs) {
        for (let fs = 0; fs < Ds.m; fs++) ws.j.GetCurrentGradient(fs / Ds.m, ss, ((ss, Qs, fs) => {
          Ts.Color3.LerpToRef(ss.color, Qs.color, fs, Hs)
        })), Qs[4 * fs] = 255 * Hs.r, Qs[4 * fs + 1] = 255 * Hs.g, Qs[4 * fs + 2] = 255 * Hs.b, Qs[4 * fs + 3] = 255
      }(ss.getRampGradients(), Qs.texels), !0)
    }

    function Us(ss, Qs) {
      Qs.length = 0;
      const fs = ss.useRampGradients ? ss.getRampGradients() : null;
      if (null !== fs && void 0 !== fs && fs.length) {
        Qs.push(fs.length);
        for (const ss of fs) Qs.push(ss.gradient, ss.color.r, ss.color.g, ss.color.b)
      }
    }
    const Hs = new Ts.Color3;

    function as(ss, Qs, fs, Ts) {
      return Qs ? Qs.length > Ds.e ? (Ts(`particleStops:${fs}`, `GPU particles use the first 2 and last ${Ds.e-2} of more than ${Ds.e} ${fs} gradient stops (${ss.name})`), Ds.e) : Qs.length : 0
    }

    function Bs(ss, Qs) {
      return Qs < 2 || ss.length <= Ds.e ? Qs : ss.length - Ds.e + Qs
    }
    const Os = new Float32Array(Ds.q),
      As = new Uint32Array(Os.buffer);

    function Ms(ss, Qs, fs) {
      return Ks(ss, Os, As, fs), Qs && ys(As, Qs) ? null : As.slice()
    }

    function ys(ss, Qs) {
      if (ss.length !== Qs.length) return !1;
      for (let fs = 0; fs < ss.length; fs++)
        if (ss[fs] !== Qs[fs]) return !1;
      return !0
    }

    function es(ss, Qs, fs) {
      var Ts;
      ss[Qs] = fs.gradient, ss[Qs + 1] = fs.factor1, ss[Qs + 2] = null !== (Ts = fs.factor2) && void 0 !== Ts ? Ts : fs.factor1
    }
  },
  43368: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs) {
      const Ts = Qs * Qs * 4,
        ws = ss[0].layers,
        Ds = ws * (ss.length - 1) + ss[ss.length - 1].layers,
        Ks = new Uint8Array(Ds * Ts);
      ss.forEach(((Qs, fs) => {
        const Ds = fs + 1 < ss.length ? Math.min(Qs.layers, ws) : Qs.layers;
        Ks.set(new Uint8Array(Qs.pixels.buffer, Qs.pixels.byteOffset, Ds * Ts), fs * ws * Ts)
      }));
      const ls = Math.max(1, Math.min(Ds, fs || Ds));
      if (ls === Ds) return [{
        pixels: Ks,
        layers: Ds
      }];
      const Fs = [];
      for (let vs = 0; vs < Ds; vs += ls) {
        const ss = Math.min(Ds, vs + ls);
        Fs.push({
          pixels: Ks.slice(vs * Ts, ss * Ts),
          layers: ss - vs
        })
      }
      return Fs
    }
    fs.d(Qs, {
      e: () => Ts,
      i: () => Ds
    });
    const ws = new WeakMap;

    function Ds(ss, Qs, fs) {
      var Ts, Ds;
      const Ks = null !== (Ts = ws.get(ss)) && void 0 !== Ts ? Ts : new Map;
      ws.set(ss, Ks);
      const ls = null !== (Ds = Ks.get(Qs[0])) && void 0 !== Ds ? Ds : [];
      Ks.set(Qs[0], ls);
      const Fs = ls.find((ss => ss.urls.length === Qs.length && ss.urls.every(((ss, fs) => ss === Qs[fs]))));
      if (Fs) return Fs.built;
      const vs = {
        urls: [...Qs],
        built: fs()
      };
      return ls.push(vs), vs.built.catch((() => {
        ls.splice(ls.indexOf(vs), 1)
      })), vs.built
    }
  },
  54437: (ss, Qs, fs) => {
    function Ts() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      const Qs = new Set;
      return (fs, Ts) => {
        Qs.has(fs) || (Qs.add(fs), console.warn(ss + Ts))
      }
    }
    fs.d(Qs, {
      c: () => Ts
    })
  },
  54486: (ss, Qs, fs) => {
    fs.d(Qs, {
      createLiteRendererAsync: () => VF,
      liteBabylonBackend: () => Vs,
      setPipelineFailureHook: () => vQ
    });
    var Ts = fs(39164),
      ws = fs(39525),
      Ds = fs(39909),
      Ks = fs(39228),
      ls = fs(39919);
    class Fs extends ls.c {
      constructor() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        super(...Qs), this.color = new Ts.Color3(1, 1, 1), this.alpha = 1, this.material = {
          name: "colorShader",
          uniqueId: Qs[0].Rm().getUniqueId(),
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
    const vs = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
      Us = ss => 1 << vs.indexOf(ss),
      Hs = Us("VERTEXCOLOR"),
      as = Us("INSTANCES"),
      Bs = Us("THIN_INSTANCES"),
      Os = Us("INSTANCESCOLOR"),
      As = Us("FOG"),
      Ms = Us("LITE_FRONT_LAYER");

    function ys(ss, Qs, fs, Ts) {
      let ws = 0;
      return ss.isVerticesDataPresent("color") && (ws |= Hs), "none" !== Qs && (ws |= as), "thin" === Qs && (ws |= Bs, ss.isVerticesDataPresent("instanceColor") && (ws |= Os)), Ts.fogEnabled && ss.applyFog && 0 !== Ts.fogMode && (ws |= As), fs >= 1 && (ws |= Ms), ws
    }

    function es(ss, Qs) {
      ss.updateColor4("color", Qs.color, Qs.alpha)
    }
    var ns = fs(39849),
      Ns = fs(39310);
    var cs = fs(39237),
      Gs = fs(39181),
      Cs = fs(39835),
      ks = fs(39841),
      hs = fs(39212),
      Zs = fs(39221),
      Ls = fs(39230);
    const ds = Gs.e.GLSL;
    class ts {
      constructor(ss, Qs) {
        this.name = ss, this.qA = Qs, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.sV = {
          addOnce: ss => {
            this.disposers.push(ss)
          }
        }, this.uniqueId = Qs.getUniqueId()
      }
      get isFrozen() {
        return this.checkReadyOnlyOnce
      }
      Rm() {
        return this.qA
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
        return (0, hs.T)(this.model, ss.visibility, ss.hasVertexAlpha)
      }
      needAlphaTestingForMesh(ss) {
        return (0, hs.U)(this.model, ss.visibility, ss.hasVertexAlpha)
      }
      dispose() {
        (0, Ns.l)(this);
        for (const ss of this.disposers.splice(0)) ss()
      }
      get model() {
        return (0, hs.ab)(this)
      }
    }
    const rs = new WeakSet;

    function us(ss) {
      return rs.has(ss)
    }

    function Is(ss) {
      rs.add(ss)
    }
    const ps = {
      create: (ss, Qs) => ((0, cs.q)(ss, new ts(ss.name, Qs)), Zs.b.defines()),
      write: () => {},
      addFeature: (ss, Qs) => {
        const fs = ss.mirror;
        Qs.feature === ks.j && Qs.state.dirLightCount > 0 && (ss.disableLighting = !0, (0, hs.Y)(ss)), "BLOXD_LIGHTING" in Qs.defines && (0, Ns.j)(fs), Qs.feature === Cs.h && ((0, ns.o)(Qs.state, ds), function(ss, Qs) {
          const fs = ss.Rm().tO();
          setTimeout((() => {
            fs.atlasArrays(Qs.sources).then((fs => {
              (0, ns.e)(ss, Qs, fs.map((ss => ({
                atlas: ss,
                layers: ss.layers
              }))), fs[0].layerWidth, ds)
            })).catch((ss => {
              console.error("Failed to build the atlas's texture arrays", ss)
            }))
          }))
        }(fs, Qs.state))
      },
      texture: (ss, Qs, fs) => {
        let {
          data: Ts,
          sets: ws
        } = fs;
        var Ds;
        (Is(ss), Ts) && (ss.uvSet = null !== (Ds = null === ws || void 0 === ws ? void 0 : ws.coordinatesIndex) && void 0 !== Ds ? Ds : 0, (0, cs.Q)(ss.matrix, null !== ws && void 0 !== ws ? ws : {}))
      },
      cube: Is,
      canvas: (ss, Qs, fs) => {
        let {
          width: Ts,
          height: ws,
          mipmaps: Ds,
          samplingMode: Ks = Ls.h.trilinear,
          hasAlpha: ls = !1,
          wrap: Fs = Ls.b.clamp
        } = fs;
        const vs = function(ss) {
            return ss.getContext("2d", {
              willReadFrequently: !0
            }), ss
          }(ss.tO().createCanvas(Ts, ws)),
          Us = new Ls.l("2d", {
            kind: "canvas",
            width: Ts,
            height: ws,
            canvas: vs
          }, {
            samplingMode: Ks,
            wrapU: Fs,
            wrapV: Fs,
            noMipmap: !Ds,
            invertY: !0
          });
        return Us.hasAlpha = ls, Is(Us), Us
      }
    };
    var xs = fs(39322),
      qs = fs(39081);
    class ms {
      constructor(ss, Qs, fs) {
        this.engine = ss, this.clearColor = Qs, this.ambientColor = fs, this.onBeforeRenderObservable = new qs.e, this.onBeforeCameraRenderObservable = new qs.e, this.onAfterRenderObservable = new qs.e, this.activeCamera = null, this.useRightHandedSystem = !1, this.iblIntensity = 1, this.particlesEnabled = !0, this.meshes = [], this.materials = [], this.textures = [], this.transformNodes = [], this.Lk = [], this.frustumPlanes = void 0, this.draw = () => {}, this.frameId = 0, this.animationRatio = 1, this.lastId = 0, this.pending = []
      }
      tO() {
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
        const Qs = this.pending.indexOf(ss); - 1 !== Qs && this.pending.splice(Qs, 1)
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

    function is() {
      throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
    }
    const Vs = {
      hws: is,
      tFs: (ss, Qs) => {
        const fs = new ms(ss.engine, Ts.e.FromArray(Qs.clearColor), Ts.Color3.FromArray(Qs.ambientColor));
        (0, Ks.d)(ps, fs), ss.qA = fs,
          function(ss, Qs) {
            const fs = Object.assign((0, xs.g)(ss, "camera"), {
              layerMask: 268435455
            });
            ss.model.nodes.setWorldSource(fs.row, ss.model.view.worldMatrix), ss.camera = Qs.activeCamera = fs
          }(ss, fs), (0, ws.h)(ss, ((ss, Qs, fs) => (0, Ds.h)(ss, Qs, fs, ls.c)))
      },
      hFs: () => {},
      setBabylonFog: () => {},
      rFs: is,
      xFs: () => {},
      linesFromArrays: (ss, Qs, fs) => (0, Ds.h)(ss, Qs, fs, Fs),
      mA: () => {},
      pFs: is
    };
    var Es = fs(54543),
      zs = fs(54549),
      Ys = fs(54564);
    class gs {
      constructor(ss) {
        this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
        const Qs = new Promise((ss => {
          this.refused = ss
        }));
        this.deviceLost = Promise.race([ss, Qs]), this.deviceLost.then((() => {
          this.lost = !0
        }))
      }
      frameDrawn() {
        this.refusedFrames = 0
      }
      frameFailed(ss) {
        (function(ss) {
          const {
            name: Qs,
            message: fs
          } = null !== ss && void 0 !== ss ? ss : {};
          return "InvalidStateError" === Qs && "string" === typeof fs && fs.startsWith("GPUDevice.")
        })(ss) && (this.refusedFrames++, 3 === this.refusedFrames && this.refused({
          reason: "unknown",
          message: ss.message,
          framesRefused: !0
        }))
      }
    }
    var bs = fs(43368),
      Ws = fs(40793);

    function Xs(ss) {
      return Math.max(4, 4 * Math.ceil(ss / 4))
    }

    function Rs(ss, Qs, fs, Ts) {
      const ws = ss.createBuffer({
        label: Ts,
        size: Xs(Qs.byteLength),
        usage: fs,
        mappedAtCreation: !0
      });
      return new Uint8Array(ws.getMappedRange(), 0, Qs.byteLength).set(new Uint8Array(Qs.buffer, Qs.byteOffset, Qs.byteLength)), ws.unmap(), ws
    }

    function Ps(ss, Qs) {
      return Math.floor(Math.log2(Math.max(ss, Qs))) + 1
    }

    function os(ss, Qs, fs, Ts, ws, Ds) {
      const Ks = ss.createTexture({
          label: Ds,
          size: {
            width: fs,
            height: Ts,
            depthOrArrayLayers: ws
          },
          format: "rgba8unorm",
          mipLevelCount: Ps(fs, Ts),
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }),
        ls = (Qs, fs, Ts, Ds) => {
          ss.queue.writeTexture({
            texture: Ks,
            mipLevel: fs
          }, Qs, {
            bytesPerRow: 4 * Ts,
            rowsPerImage: Ds
          }, {
            width: Ts,
            height: Ds,
            depthOrArrayLayers: ws
          })
        };
      ls(Qs, 0, fs, Ts);
      let Fs = 1;
      for (const vs of function*(ss, Qs, fs, Ts) {
          let ws = ss,
            Ds = Qs,
            Ks = fs;
          for (; Ds > 1 || Ks > 1;) {
            const ss = Math.max(1, Ds >> 1),
              Qs = Math.max(1, Ks >> 1),
              fs = new Uint8Array(ss * Qs * Ts * 4),
              ls = 4 * Ds;
            let Fs = 0;
            for (let vs = 0; vs < Ts; vs++) {
              const Ts = vs * ls * Ks;
              for (let vs = 0; vs < Qs; vs++) {
                const Qs = Ts + Math.min(2 * vs, Ks - 1) * ls,
                  Us = Ts + Math.min(2 * vs + 1, Ks - 1) * ls;
                for (let Ts = 0; Ts < ss; Ts++) {
                  const ss = 4 * Math.min(2 * Ts, Ds - 1),
                    Ks = 4 * Math.min(2 * Ts + 1, Ds - 1);
                  for (let Ts = 0; Ts < 4; Ts++) fs[Fs++] = ws[Qs + ss + Ts] + ws[Qs + Ks + Ts] + ws[Us + ss + Ts] + ws[Us + Ks + Ts] + 2 >> 2
                }
              }
            }
            yield {
              data: fs,
              width: ss,
              height: Qs
            }, ws = fs, Ds = ss, Ks = Qs
          }
        }(Qs, fs, Ts, ws)) ls(vs.data, Fs++, vs.width, vs.height);
      return Ks
    }
    const Ss = {
      premultiplyAlpha: "none",
      colorSpaceConversion: "none"
    };

    function sQ(ss) {
      if (ss.startsWith("data:")) {
        const Qs = ss.search(/[;,]/);
        return `data:${Qs>5?ss.slice(5,Qs):""} URL of ${ss.length} characters`
      }
      return ss.length > 80 ? `${ss.slice(0,80)}...` : ss
    }
    async function QQ(ss) {
      const Qs = await fetch(ss);
      if (!Qs.ok) throw new Error(`${sQ(ss)}: ${Qs.status} ${Qs.statusText}`);
      return createImageBitmap(await Qs.blob(), Ss)
    }
    async function fQ(ss) {
      const Qs = await QQ(ss),
        fs = new OffscreenCanvas(Qs.width, Qs.height),
        Ts = fs.getContext("2d", {
          willReadFrequently: !0
        });
      if (!Ts) throw new Error("No 2D context to decode an image");
      Ts.drawImage(Qs, 0, 0);
      const {
        data: ws
      } = Ts.getImageData(0, 0, Qs.width, Qs.height);
      return Qs.close(), {
        pixels: new Uint8Array(ws.buffer, ws.byteOffset, ws.byteLength),
        width: fs.width,
        height: fs.height
      }
    }

    function TQ(ss, Qs) {
      return (0, bs.i)(ss, Qs.urls, (async () => {
        const fs = await Promise.all(Qs.urls.map((async (ss, fs) => {
            var Ts, ws, Ds, Ks, ls;
            return null !== (Ks = null !== (ws = null === (Ds = Qs.pixels) || void 0 === Ds ? void 0 : Ds[fs]) && void 0 !== ws ? ws : null, ls = Qs.layerWidth, Ts = null !== Ks && void 0 !== Ks && Ks.byteLength && ls && Ks.byteLength % (ls * ls * 4) === 0 ? {
              pixels: Ks,
              layerWidth: ls,
              layers: Ks.byteLength / (ls * ls * 4)
            } : null) && void 0 !== Ts ? Ts : await async function(ss) {
              const {
                pixels: Qs,
                width: fs
              } = await fQ(ss);
              return {
                pixels: Qs,
                layerWidth: fs,
                layers: Qs.byteLength / (fs * fs * 4)
              }
            }(ss)
          }))),
          Ts = fs[0].layerWidth;
        return (0, bs.e)(fs, Ts, ss.limits.maxTextureArrayLayers).map(((fs, ws) => {
          let {
            pixels: Ds,
            layers: Ks
          } = fs;
          return {
            texture: os(ss, Ds, Ts, Ts, Ks, `atlas-${ws}-${sQ(Qs.urls[0])}`),
            layerWidth: Ts,
            layers: Ks
          }
        }))
      }))
    }
    const wQ = new Map([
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
      DQ = new Map([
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

    function KQ(ss) {
      for (const Qs of (0, Ws.i)(ss))
        if (!DQ.has((0, Ws.g)(Qs))) return !1;
      return !0
    }

    function lQ(ss) {
      const Qs = DQ.get(ss);
      if (!Qs) return null;
      const [fs, Ts, ws] = Qs;
      return {
        srcFactor: wQ.get(fs),
        dstFactor: wQ.get(Ts),
        operation: ws
      }
    }
    let FQ = null;

    function vQ(ss) {
      FQ = ss
    }
    const UQ = new WeakSet;

    function HQ(ss) {
      return UQ.has(ss)
    }

    function aQ(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
      var Ds;
      HQ(ss) || (null === (Ds = FQ) || void 0 === Ds || Ds(Qs, fs, Ts, ws))
    }
    class BQ {
      constructor(ss) {
        this.resources = ss, this.matrixKey = {
          gH: 0
        }, this.attributesKey = {
          gH: 0
        }, this.inputs = Object.create(null);
        for (let Qs = 0; Qs < 4; Qs++) this.inputs[`world${Qs}`] = new MQ(this.matrixKey, 16 * Qs, 64, 4)
      }
      release() {
        this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
      }
      bind(ss, Qs) {
        this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, ss, !0), Qs && this.resources.vertexBufferCreated(this.attributesKey, Qs, !0)
      }
    }
    class OQ extends BQ {
      constructor(ss, Qs, fs) {
        super(ss), this.mesh = Qs, this.rowStride = void 0, this.matrices = null, this.attributes = null;
        const Ts = this.inputs;
        let ws = 0;
        for (const {
            size: Ks
          }
          of fs) ws += Ks;
        for (const {
            name: Ks,
            offset: ls,
            size: Fs,
            type: vs
          }
          of fs) Ts[Ks] = new MQ(this.attributesKey, 4 * ls, 4 * ws, Fs, !0, vs);
        this.rowStride = ws, ss.QQs.set(Qs, this);
        const Ds = Qs.isVerticesDataPresent;
        Qs.isVerticesDataPresent = (ss, fs) => ss in Ts || Ds.call(Qs, ss, fs)
      }
      attach(ss, Qs) {
        this.matrices = ss, this.attributes = Qs, this.bind(ss, Qs), this.mirror(ss, ss.length, ss.length / 16)
      }
      rebind() {
        this.bind(this.matrices, this.attributes)
      }
      rQs(ss) {
        this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, ss ? 64 * ss : void 0)
      }
      uQs() {
        this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
      }
      matrixRows(ss, Qs) {
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 16 * ss, 16 * Qs)
      }
      attributeRows(ss, Qs) {
        this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, ss * this.rowStride, Qs * this.rowStride)
      }
      release() {
        super.release(), this.matrices = null, this.attributes = null, this.mirror(null, 512, 0)
      }
      mirror(ss, Qs, fs) {
        const Ts = this.mesh._thinInstanceDataStorage;
        Ts.matrixData = ss, Ts.matrixBufferSize = Qs, Ts.worldMatrices = null, Ts.instancesCount = fs
      }
    }
    class AQ extends BQ {
      constructor(ss, Qs, fs) {
        var Ts, ws, Ds, Ks;
        super(ss), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (Ts = null === fs || void 0 === fs ? void 0 : fs.interleavedKinds) && void 0 !== Ts ? Ts : null, this.offsets = null !== (ws = null === fs || void 0 === fs ? void 0 : fs.interleavedOffsets) && void 0 !== ws ? ws : [], this.rowStride = null !== (Ds = null === fs || void 0 === fs ? void 0 : fs.interleavedRowStride) && void 0 !== Ds ? Ds : 0, null === (Ks = this.layout) || void 0 === Ks || Ks.forEach(((ss, Qs) => {
          this.inputs[ss] = new MQ(this.attributesKey, 4 * this.offsets[Qs], 4 * this.rowStride, fs.strides[ss])
        })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), ss.batchUploads.set(Qs, this), Qs.sV.addOnce((() => {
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
        const Qs = this.packedBatch;
        return Qs.renderSelf ? 0 === ss ? this.packedSource : Qs.instances[ss - 1] : Qs.instances[ss]
      }
      get packedAttributes() {
        return this.attributes
      }
      pack(ss, Qs, fs, Ts) {
        const ws = (Qs.renderSelf ? 1 : 0) + Qs.rows.length;
        if (this.frame = Ts, this.count = ws, this.packedSource = ss, this.packedBatch = Qs, 0 === ws) return;
        if (ss.getWorldMatrix(), 16 * ws > this.matrices.length) {
          let ss = this.matrices.length / 16;
          for (; ss < ws;) ss *= 2;
          this.matrices = new Float32Array(16 * ss), this.attributes &&= new Float32Array(ss * this.rowStride), this.bind(this.matrices, this.attributes)
        }
        let Ds = 0;
        Qs.renderSelf && this.packRow(Ds++, ss, Qs.row, fs);
        for (let Ks = 0; Ks < Qs.rows.length; Ks++) this.packRow(Ds++, Qs.instances[Ks], Qs.rows[Ks], fs);
        this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * ws), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, ws * this.rowStride)
      }
      packRow(ss, Qs, fs, Ts) {
        const ws = this.matrices;
        if (fs < 0) ws.set(Qs.getWorldMatrix().m, 16 * ss);
        else
          for (let vs = 0; vs < 16; vs++) ws[16 * ss + vs] = Ts[16 * fs + vs];
        const Ds = this.attributes;
        if (!Ds) return;
        const Ks = Qs.YV,
          ls = this.layout;
        for (let vs = 0; vs < ls.length; vs++) {
          var Fs;
          const Qs = null !== (Fs = Ks[ls[vs]]) && void 0 !== Fs ? Fs : 0,
            fs = ss * this.rowStride + this.offsets[vs];
          Qs.toArray ? Qs.toArray(Ds, fs) : Qs.copyToArray ? Qs.copyToArray(Ds, fs) : Ds[fs] = Qs
        }
      }
    }
    class MQ {
      constructor(ss, Qs, fs, Ts) {
        let ws = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5126,
          Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        this.key = ss, this.byteOffset = Qs, this.byteStride = fs, this.size = Ts, this.instanced = ws, this.type = Ds, this.normalized = Ks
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
    const yQ = "CANVAS_ALPHA_ONE",
      eQ = `override ${yQ}: bool = false;`,
      nQ = {
        srcFactor: "zero",
        dstFactor: "one",
        operation: "add"
      };

    function NQ(ss, Qs, fs) {
      var Ts;
      let ws = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const Ds = null !== (Ts = Qs._colorFormat) && void 0 !== Ts ? Ts : "bgra8unorm",
        Ks = ws ? 15 : 0;
      return fs ? {
        ...ss,
        targets: [{
          format: Ds,
          blend: {
            color: fs,
            alpha: nQ
          },
          writeMask: Ks
        }]
      } : {
        ...ss,
        constants: {
          ...ss.constants,
          [yQ]: 1
        },
        targets: [{
          format: Ds,
          writeMask: Ks
        }]
      }
    }

    function cQ(ss, Qs) {
      ss._renderables.push(Qs)
    }

    function GQ(ss) {
      return ss._device
    }

    function jQ(ss) {
      var Qs, fs;
      return null !== (Qs = null === (fs = ss._frameGraph) || void 0 === fs ? void 0 : fs._tasks) && void 0 !== Qs ? Qs : []
    }

    function CQ(ss) {
      return ss._currentEncoder
    }

    function kQ(ss) {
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
    const hQ = "greater-equal",
      ZQ = 2e5,
      LQ = 1e5,
      dQ = new WeakMap;

    function tQ(ss, Qs) {
      let fs = dQ.get(ss);
      if (!fs) {
        fs = {
          module: ss.createShaderModule({
            label: "placeholder",
            code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
          }),
          pipelines: new Map
        }, dQ.set(ss, fs)
      }
      const Ts = `${Qs._colorFormat}|${Qs._depthStencilFormat}|${Qs._sampleCount}`;
      let ws = fs.pipelines.get(Ts);
      if (!ws) {
        var Ds;
        const {
          module: Ks
        } = fs;
        ws = ss.createRenderPipeline({
          label: `placeholder ${Ts}`,
          layout: ss.createPipelineLayout({
            bindGroupLayouts: []
          }),
          vertex: {
            module: Ks,
            entryPoint: "v"
          },
          fragment: {
            module: Ks,
            entryPoint: "f",
            targets: [{
              format: null !== (Ds = Qs._colorFormat) && void 0 !== Ds ? Ds : "bgra8unorm",
              writeMask: 0
            }]
          },
          depthStencil: Qs._depthStencilFormat ? {
            format: Qs._depthStencilFormat,
            depthCompare: "always",
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: Qs._sampleCount
          }
        }), fs.pipelines.set(Ts, ws)
      }
      return ws
    }

    function JQ(ss, Qs, fs) {
      const Ts = Qs.eye,
        ws = Qs.viewMatrix;
      ss[0] = Ts[0] + ws[2] * fs, ss[1] = Ts[1] + ws[6] * fs, ss[2] = Ts[2] + ws[10] * fs
    }
    var rQ = fs(39961),
      uQ = fs(54437),
      IQ = fs(39195);
    const pQ = Math.PI,
      xQ = pQ / 1.95,
      qQ = [5e-4 / 94, 125e-7, 5e-4 / 18],
      mQ = [
        [68e-8, .686],
        [55e-8, .678],
        [45e-8, .666]
      ].map((ss => {
        let [Qs, fs] = ss;
        return .434 * pQ * Math.pow(2 * pQ / Qs, 2) * fs
      }));

    function iQ(ss, Qs, fs) {
      const {
        up: Ts,
        mieDirectionalG: ws
      } = ss, Ds = 1 - zQ(1 - Math.exp(Qs[1] / 45e4), 0, 1), Ks = ss.rayleigh - (1 - Ds), ls = Math.hypot(Qs[0], Qs[1], Qs[2]), Fs = ls > 0 ? 1 / ls : 0, vs = fs.sunDir;
      for (let Bs = 0; Bs < 3; Bs++) vs[Bs] = Qs[Bs] * Fs;
      const Us = vs[0] * Ts[0] + vs[1] * Ts[1] + vs[2] * Ts[2],
        Hs = 1e3 * Math.max(0, 1 - Math.exp(-(xQ - Math.acos(zQ(Us, -1, 1))) / 1.5));
      fs.sunE = Hs;
      const as = .2 * ss.turbidity * 1e-17 * ss.mieCoefficient;
      for (let Bs = 0; Bs < 3; Bs++) {
        const ss = qQ[Bs] * Ks,
          Qs = mQ[Bs] * as,
          Ts = Hs / (ss + Qs);
        fs.inScatterR[Bs] = ss * Ts, fs.inScatterM[Bs] = Qs * Ts, fs.extinctionBeta[Bs] = 8400 * ss + 1250 * Qs
      }
      return fs.sunsetMix = zQ(Math.pow(1 - Us, 5), 0, 1), fs.sunDiscE = 19e3 * Hs, fs.mieScale = (1 - ws * ws) / (4 * pQ), fs.mieBase = 1 + ws * ws, fs.mieSlope = 2 * ws, fs
    }
    const VQ = {
      A: .15,
      B: .5,
      C: .1,
      D: .2,
      E: .02,
      F: .3
    };
    const EQ = 1 / function(ss) {
      const {
        A: Qs,
        B: fs,
        C: Ts,
        D: ws,
        E: Ds,
        F: Ks
      } = VQ;
      return (ss * (Qs * ss + Ts * fs) + ws * Ds) / (ss * (Qs * ss + fs) + ws * Ks) - Ds / Ks
    }(1e3);

    function zQ(ss, Qs, fs) {
      return Math.min(Math.max(ss, Qs), fs)
    }
    const YQ = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;

    function gQ(ss, Qs) {
      const fs = new Map(Qs),
        Ts = [],
        ws = [],
        Ds = () => 0 === ws.length || ws[ws.length - 1].active;
      let Ks = null;
      const ls = () => {
        const ss = [...fs].filter((ss => {
            let [, Qs] = ss;
            return !0 !== Qs
          })),
          Qs = ss.map((ss => {
            let [Qs] = ss;
            return Qs
          })).join("|");
        Ks = ss.length ? new RegExp(`\\b(${Qs})\\b`, "g") : null
      };
      ls();
      for (const Fs of ss.split("\n")) {
        const ss = YQ.exec(Fs);
        if (!ss) {
          Ds() && Ts.push(Ks ? bQ(Fs, Ks, fs) : Fs);
          continue
        }
        const Qs = ss[1],
          vs = ss[2].trim();
        if ("ifdef" === Qs || "ifndef" === Qs || "if" === Qs) {
          const ss = Ds(),
            Ts = "if" === Qs ? WQ(vs, fs) : fs.has(vs) === ("ifdef" === Qs);
          ws.push({
            active: ss && Ts,
            parentActive: ss,
            taken: Ts
          })
        } else if ("elif" === Qs || "else" === Qs) {
          const ss = ws[ws.length - 1];
          if (!ss) throw new Error(`#${Qs} without #if`);
          const Ts = !ss.taken && ("else" === Qs || WQ(vs, fs));
          ss.active = ss.parentActive && Ts, ss.taken = ss.taken || Ts
        } else if ("endif" === Qs) {
          if (!ws.pop()) throw new Error("#endif without #if")
        } else if (Ds()) {
          const [ss, ...Ts] = vs.split(/\s+/);
          "undef" === Qs ? fs.delete(ss) : fs.set(ss, !Ts.length || Ts.join(" ")), ls()
        }
      }
      if (ws.length) throw new Error("Unterminated #if");
      return Ts.join("\n")
    }

    function bQ(ss, Qs, fs) {
      return ss.replace(Qs, (ss => {
        const Qs = fs.get(ss);
        return "string" === typeof Qs ? Qs : ss
      }))
    }

    function WQ(ss, Qs) {
      var fs;
      const Ts = null !== (fs = ss.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== fs ? fs : [];
      let ws = 0;
      const Ds = () => Ts[ws],
        Ks = () => Ts[ws++],
        ls = ss => {
          const fs = /^\d/.test(ss) ? ss : Qs.get(ss);
          return "string" === typeof fs ? parseInt(fs) : Number.NaN
        },
        Fs = () => {
          const ss = Ks();
          if ("!" === ss) return !Fs();
          if ("(" === ss) {
            const ss = Us();
            return Ks(), ss
          }
          if ("defined" === ss) {
            const ss = "(" === Ds();
            ss && Ks();
            const fs = Ks();
            return ss && Ks(), Qs.has(fs)
          }
          const fs = Ds();
          if ("==" === fs || "!=" === fs || ">" === fs || "<" === fs || ">=" === fs || "<=" === fs) {
            Ks();
            const Qs = ls(ss),
              Ts = ls(Ks());
            if (Number.isNaN(Qs) || Number.isNaN(Ts)) return !1;
            switch (fs) {
              case "==":
                return Qs === Ts;
              case "!=":
                return Qs !== Ts;
              case ">":
                return Qs > Ts;
              case "<":
                return Qs < Ts;
              case ">=":
                return Qs >= Ts;
              default:
                return Qs <= Ts
            }
          }
          return Qs.has(ss)
        },
        vs = () => {
          let ss = Fs();
          for (;
            "&&" === Ds();) {
            Ks();
            const Qs = Fs();
            ss = ss && Qs
          }
          return ss
        },
        Us = () => {
          let ss = vs();
          for (;
            "||" === Ds();) {
            Ks();
            const Qs = vs();
            ss = ss || Qs
          }
          return ss
        },
        Hs = Us();
      if (ws !== Ts.length) throw new Error(`Cannot evaluate #if ${ss}`);
      return Hs
    }
    var XQ = fs(39291),
      RQ = fs(39398),
      PQ = fs(39407),
      oQ = fs(38297),
      SQ = fs(40830);
    const sf = 32,
      Qf = [10, 3, 10],
      ff = [21, 7, 21],
      Tf = ff[0] * ff[1] * ff[2],
      wf = 0,
      Df = 1,
      Kf = 2,
      lf = 3,
      Ff = 64,
      vf = 512,
      Uf = 4 * Tf,
      Hf = 1536,
      af = Uf + Tf * Hf,
      Bf = 1073741824,
      Of = af + 1;

    function Af(ss, Qs) {
      const fs = ss % Qs;
      return fs < 0 ? fs + Qs : fs
    }

    function Mf(ss, Qs, fs) {
      return Ts = Af(ss, ff[0]), ws = Af(Qs, ff[1]), Ds = Af(fs, ff[2]), Ts + ff[0] * (ws + ff[1] * Ds);
      var Ts, ws, Ds
    }

    function yf(ss, Qs, fs) {
      return ss + 8 * (Qs + 8 * fs)
    }

    function ef(ss, Qs, fs) {
      return ss + 4 * (Qs + 4 * fs)
    }
    const nf = 65535,
      Nf = 0,
      Gf = 1,
      jf = 2,
      Cf = 3;

    function kf(ss) {
      return Math.ceil(ss * ss / 32)
    }
    const hf = 8192,
      Zf = 1 << 18,
      Lf = 65536,
      df = 294912,
      tf = 128,
      Jf = 4096,
      rf = 16,
      uf = 16385,
      If = 81921,
      pf = 147457,
      xf = 4194304;
    const qf = [0, 0, 0],
      mf = [0, 0, 0];

    function Vf(ss, Qs, fs, Ts) {
      ! function(ss, Qs, fs) {
        const [Ts, ws, Ds] = [ss[0], ss[1], ss[2]];
        let Ks, ls, Fs;
        Math.abs(ws) < .99 ? (Ks = Ds, ls = 0, Fs = -Ts) : (Ks = -ws, ls = Ts, Fs = 0);
        const vs = Math.hypot(Ks, ls, Fs);
        Qs[0] = Ks / vs, Qs[1] = ls / vs, Qs[2] = Fs / vs, fs[0] = ws * Qs[2] - Ds * Qs[1], fs[1] = Ds * Qs[0] - Ts * Qs[2], fs[2] = Ts * Qs[1] - ws * Qs[0]
      }(Ts, qf, mf);
      const ws = 1 / 32;
      for (const [Ds, Ks] of [
          [0, qf],
          [4, mf]
        ]) {
        for (let fs = 0; fs < 3; fs++) ss[Qs + Ds + fs] = Ks[fs] * ws;
        ss[Qs + Ds + 3] = -(Ks[0] * fs[0] + Ks[1] * fs[1] + Ks[2] * fs[2]) * ws
      }
    }
    class Ef {
      constructor() {
        this.words = new Uint32Array(pf), this.parts = 0, this.refs = 0, this.floats = new Float32Array(this.words.buffer), this.rects = new Int32Array(16384), this.counts = new Uint32Array(16384), this.inverse = new Float64Array(16), this.view = new Float32Array(8), this.viewAt = 0, this.light = [0, 1, 0]
      }
      AH(ss, Qs) {
        this.parts = 0, this.refs = 0, this.view = ss, this.viewAt = Qs;
        const fs = ss[Qs + 1] * ss[Qs + 6] - ss[Qs + 2] * ss[Qs + 5],
          Ts = ss[Qs + 2] * ss[Qs + 4] - ss[Qs] * ss[Qs + 6],
          ws = ss[Qs] * ss[Qs + 5] - ss[Qs + 1] * ss[Qs + 4],
          Ds = Math.hypot(fs, Ts, ws) || 1;
        this.light[0] = fs / Ds, this.light[1] = Ts / Ds, this.light[2] = ws / Ds
      }
      add(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (this.parts >= Jf || ! function(ss, Qs, fs) {
            const Ts = ss[Qs],
              ws = ss[Qs + 1],
              Ds = ss[Qs + 2],
              Ks = ss[Qs + 3],
              ls = ss[Qs + 4],
              Fs = ss[Qs + 5],
              vs = ss[Qs + 6],
              Us = ss[Qs + 7],
              Hs = ss[Qs + 8],
              as = ss[Qs + 9],
              Bs = ss[Qs + 10],
              Os = ss[Qs + 11],
              As = ss[Qs + 12],
              Ms = ss[Qs + 13],
              ys = ss[Qs + 14],
              es = ss[Qs + 15],
              ns = Ts * Fs - ws * ls,
              Ns = Ts * vs - Ds * ls,
              cs = Ts * Us - Ks * ls,
              Gs = ws * vs - Ds * Fs,
              Cs = ws * Us - Ks * Fs,
              ks = Ds * Us - Ks * vs,
              hs = Hs * Ms - as * As,
              Zs = Hs * ys - Bs * As,
              Ls = Hs * es - Os * As,
              ds = as * ys - Bs * Ms,
              ts = as * es - Os * Ms,
              rs = Bs * es - Os * ys,
              us = ns * rs - Ns * ts + cs * ds + Gs * Ls - Cs * Zs + ks * hs;
            if (!(Math.abs(us) > 1e-12)) return !1;
            const Is = 1 / us;
            return fs[0] = (Fs * rs - vs * ts + Us * ds) * Is, fs[1] = (Ds * ts - ws * rs - Ks * ds) * Is, fs[2] = (Ms * ks - ys * Cs + es * Gs) * Is, fs[3] = (Bs * Cs - as * ks - Os * Gs) * Is, fs[4] = (vs * Ls - ls * rs - Us * Zs) * Is, fs[5] = (Ts * rs - Ds * Ls + Ks * Zs) * Is, fs[6] = (ys * cs - As * ks - es * Ns) * Is, fs[7] = (Hs * ks - Bs * cs + Os * Ns) * Is, fs[8] = (ls * ts - Fs * Ls + Us * hs) * Is, fs[9] = (ws * Ls - Ts * ts - Ks * hs) * Is, fs[10] = (As * Cs - Ms * cs + es * ns) * Is, fs[11] = (as * cs - Hs * Cs - Os * ns) * Is, fs[12] = (Fs * Zs - ls * ds - vs * hs) * Is, fs[13] = (Ts * ds - ws * Zs + Ds * hs) * Is, fs[14] = (Ms * Ns - As * Gs - ys * ns) * Is, fs[15] = (Hs * Gs - as * Ns + Bs * ns) * Is, !0
          }(Qs, fs, this.inverse)) return;
        const {
          view: Ts,
          viewAt: ws
        } = this, Ds = fs;
        let Ks = 1 / 0,
          ls = 1 / 0,
          Fs = -1 / 0,
          vs = -1 / 0,
          Us = -1 / 0;
        const [Hs, as, Bs] = this.light;
        for (let cs = 0; cs < 8; cs++) {
          const fs = 1 & cs ? ss.hi[0] : ss.lo[0],
            Os = 2 & cs ? ss.hi[1] : ss.lo[1],
            As = 4 & cs ? ss.hi[2] : ss.lo[2],
            Ms = fs * Qs[Ds] + Os * Qs[Ds + 4] + As * Qs[Ds + 8] + Qs[Ds + 12],
            ys = fs * Qs[Ds + 1] + Os * Qs[Ds + 5] + As * Qs[Ds + 9] + Qs[Ds + 13],
            es = fs * Qs[Ds + 2] + Os * Qs[Ds + 6] + As * Qs[Ds + 10] + Qs[Ds + 14],
            ns = Ts[ws] * Ms + Ts[ws + 1] * ys + Ts[ws + 2] * es + Ts[ws + 3],
            Ns = Ts[ws + 4] * Ms + Ts[ws + 5] * ys + Ts[ws + 6] * es + Ts[ws + 7];
          Ks = Math.min(Ks, ns), ls = Math.min(ls, Ns), Fs = Math.max(Fs, ns), vs = Math.max(vs, Ns), Us = Math.max(Us, Hs * Ms + as * ys + Bs * es)
        }
        if (Fs < -1 || vs < -1 || Ks >= 1 || ls >= 1) return;
        const Os = this.parts++,
          As = this.rects;
        As[4 * Os] = zf(Ks), As[4 * Os + 1] = zf(ls), As[4 * Os + 2] = zf(Fs), As[4 * Os + 3] = zf(vs);
        const Ms = this.inverse,
          {
            cell: ys,
            dims: es,
            lo: ns
          } = ss,
          Ns = If + Os * rf;
        for (let cs = 0; cs < 3; cs++) this.floats[Ns + 4 * cs] = Ms[cs] / ys, this.floats[Ns + 4 * cs + 1] = Ms[4 + cs] / ys, this.floats[Ns + 4 * cs + 2] = Ms[8 + cs] / ys, this.floats[Ns + 4 * cs + 3] = (Ms[12 + cs] - ns[cs]) / ys;
        this.words[Ns + 12] = ss.at, this.floats[Ns + 13] = Us + .001 * (1 + Math.abs(Us)), this.words[Ns + 14] = es[0] | es[1] << 8 | es[2] << 16
      }
      finish() {
        const ss = tf,
          {
            counts: Qs,
            rects: fs,
            words: Ts
          } = this;
        Qs.fill(0);
        let ws = 0,
          Ds = 0;
        for (; Ds < this.parts; Ds++) {
          const Ts = 4 * Ds,
            Ks = (fs[Ts + 2] - fs[Ts] + 1) * (fs[Ts + 3] - fs[Ts + 1] + 1);
          if (ws + Ks > 65536) break;
          ws += Ks;
          for (let ws = fs[Ts + 1]; ws <= fs[Ts + 3]; ws++)
            for (let Ds = fs[Ts]; Ds <= fs[Ts + 2]; Ds++) Qs[ws * ss + Ds]++
        }
        let Ks = 0;
        for (let Fs = 0; Fs < 16384; Fs++) Ts[Fs] = Ks, Ks += Qs[Fs], Qs[Fs] = Ts[Fs];
        Ts[16384] = Ks;
        for (let Fs = 0; Fs < Ds; Fs++) {
          const ws = 4 * Fs;
          for (let Ds = fs[ws + 1]; Ds <= fs[ws + 3]; Ds++)
            for (let Ks = fs[ws]; Ks <= fs[ws + 2]; Ks++) Ts[uf + Qs[Ds * ss + Ks]++] = Fs
        }
        const ls = this.floats;
        for (let Fs = 0; Fs < 16384; Fs++) {
          const ss = uf + Ts[Fs],
            Qs = ss + Math.min(Ts[Fs + 1] - Ts[Fs], 64);
          for (let fs = ss + 1; fs < Qs; fs++) {
            const Qs = Ts[fs],
              ws = ls[81934 + Qs * rf];
            let Ds = fs - 1;
            for (; Ds >= ss && ls[81934 + Ts[Ds] * rf] < ws; Ds--) Ts[Ds + 1] = Ts[Ds];
            Ts[Ds + 1] = Qs
          }
        }
        this.refs = ws
      }
    }

    function zf(ss) {
      return Math.min(127, Math.max(0, Math.floor((.5 * ss + .5) * tf)))
    }

    function Yf(ss, Qs, fs, Ts, ws) {
      for (let Ds = 0; Ds < 4; Ds++)
        for (let Ks = 0; Ks < 4; Ks++) ws[4 * Ds + Ks] = ss[Qs + 4 * Ds] * fs[Ts + Ks] + ss[Qs + 4 * Ds + 1] * fs[Ts + 4 + Ks] + ss[Qs + 4 * Ds + 2] * fs[Ts + 8 + Ks] + ss[Qs + 4 * Ds + 3] * fs[Ts + 12 + Ks]
    }

    function gf(ss, Qs, fs, Ts, ws) {
      const Ds = ss[0] - Qs,
        Ks = ss[1] - fs,
        ls = ss[2] - Ts,
        Fs = ss[3] - Qs,
        vs = ss[4] - fs,
        Us = ss[5] - Ts,
        Hs = ss[6] - Qs,
        as = ss[7] - fs,
        Bs = ss[8] - Ts;
      if (Math.min(Ds, Fs, Hs) > ws || Math.max(Ds, Fs, Hs) < -ws) return !1;
      if (Math.min(Ks, vs, as) > ws || Math.max(Ks, vs, as) < -ws) return !1;
      if (Math.min(ls, Us, Bs) > ws || Math.max(ls, Us, Bs) < -ws) return !1;
      const Os = Fs - Ds,
        As = vs - Ks,
        Ms = Us - ls,
        ys = Hs - Fs,
        es = as - vs,
        ns = Bs - Us,
        Ns = As * ns - Ms * es,
        cs = Ms * ys - Os * ns,
        Gs = Os * es - As * ys;
      if (Math.abs(Ns * Ds + cs * Ks + Gs * ls) > ws * (Math.abs(Ns) + Math.abs(cs) + Math.abs(Gs))) return !1;
      const Cs = [Os, As, Ms, ys, es, ns, Ds - Hs, Ks - as, ls - Bs];
      for (let ks = 0; ks < 3; ks++) {
        const ss = Cs[3 * ks],
          Qs = Cs[3 * ks + 1],
          fs = Cs[3 * ks + 2];
        for (let Ts = 0; Ts < 3; Ts++) {
          const Os = 0 === Ts ? 0 : 1 === Ts ? fs : -Qs,
            As = 0 === Ts ? -fs : 1 === Ts ? 0 : ss,
            Ms = 0 === Ts ? Qs : 1 === Ts ? -ss : 0,
            ys = Os * Ds + As * Ks + Ms * ls,
            es = Os * Fs + As * vs + Ms * Us,
            ns = Os * Hs + As * as + Ms * Bs,
            Ns = ws * (Math.abs(Os) + Math.abs(As) + Math.abs(Ms));
          if (Math.min(ys, es, ns) > Ns || Math.max(ys, es, ns) < -Ns) return !1
        }
      }
      return !0
    }
    const bf = new Float32Array(1);
    new Uint32Array(bf.buffer);
    var Wf = fs(40835);

    function Xf(ss) {
      const [Qs, fs, Ts] = Wf.u;
      return `struct BloxdSpSunShadow {\n\teyeChunk: vec3i,\n\tstaleCount: u32,\n\tvolumeLo: vec3i,\n\tentityX: vec4f,\n\tentityY: vec4f,\n\tstale: array<vec4i, 4>,\n}\n@group(${ss.group}) @binding(${ss.uniform}) var<uniform> bloxdSpSunShadow: BloxdSpSunShadow;\nfn bloxdSpVolumeTexel(cell: vec3i) -> vec3i {\n\treturn cell & vec3i(${Qs-1}, ${fs-1}, ${Ts-1});\n}\n`
    }

    function Rf(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [ws, Ds, Ks] = ff, [ls, Fs, vs] = Qf, Us = Math.log2(sf), Hs = Ts ? "var<private> bloxdSpCrossed: bool;\n" : "", as = Ts ? "\t\t\tbloxdSpCrossed = true;\n" : "";
      return `@group(${ss.group}) @binding(${ss.Wa}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${ss.group}) @binding(${ss.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${fs?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${Hs}struct BloxdSpBoxExit {\n\tt: f32,\n\taxis: i32,\n\tcell: vec3i,\n}\n// inv: 1 / d, 0 where d is, taken once per ray rather than divided per exit\nfn bloxdSpExitBox(o: vec3f, d: vec3f, inv: vec3f, lo: vec3i, offset: vec3i, size: i32) -> BloxdSpBoxExit {\n\tlet low = vec3f(lo - offset);\n\tlet far = select(low, low + f32(size), d > vec3f(0.0));\n\tlet ta = select(vec3f(1e30), (far - o) * inv, d != vec3f(0.0));\n\tvar axis = 0;\n\tvar t = ta.x;\n\tif (ta.y < t) {\n\t\tt = ta.y;\n\t\taxis = 1;\n\t}\n\tif (ta.z < t) {\n\t\tt = ta.z;\n\t\taxis = 2;\n\t}\n\tlet inside = clamp(vec3i(floor(o + t * d)) + offset, lo, lo + vec3i(size - 1));\n\tlet beyond = select(lo - vec3i(1), lo + vec3i(size), d > vec3f(0.0));\n\t// select, not cell[axis] = beyond[axis]: dynamic indexing spills the vector to memory on some drivers (~9% of the frame on Mali)\n\tlet cell = select(inside, beyond, vec3<bool>(axis == 0, axis == 1, axis == 2));\n\treturn BloxdSpBoxExit(t, axis, cell);\n}\nfn bloxdSpMaskBit(word: u32, bit: u32) -> bool {\n\treturn ((bloxdSpShadowSpecial[word + (bit >> 5u)] >> (bit & 31u)) & 1u) == 1u;\n}\nfn bloxdSpCasterBlocks(caster: u32, o: vec3f, d: vec3f, cell: vec3i, offset: vec3i, t0: f32, t1: f32, axis: i32) -> bool {\n\tlet base = 0u + caster * 4u;\n\tlet kind = bloxdSpShadowSpecial[base];\n\tlet data = bloxdSpShadowSpecial[base + 1u];\n\t// Every loop here has a fixed bound, whatever the buffers hold: a GPU stuck in one loses the device\n\tlet count = min(bloxdSpShadowSpecial[base + 2u], 4u);\n\tlet size = bloxdSpShadowSpecial[base + 3u];\n\tlet q = o - vec3f(cell - offset);\n\tif (kind == ${Gf}u) {\n\t\tlet qs = q * 8.0;\n\t\tlet ds = d * 8.0;\n\t\tlet invs = select(vec3f(0.0), 1.0 / ds, ds != vec3f(0.0));\n\t\tvar sub = clamp(vec3i(floor(qs + t0 * ds)), vec3i(0), vec3i(7));\n\t\tfor (var step = 0; step < 24; step++) {\n\t\t\tif (bloxdSpMaskBit(data, u32(sub.x + 8 * (sub.y + 8 * sub.z)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t\tlet exit = bloxdSpExitBox(qs, ds, invs, sub, vec3i(0), 1);\n\t\t\t// Only the axis it left by can be out of the shape\n\t\t\tif (exit.t >= t1 || any(exit.cell < vec3i(0)) || any(exit.cell >= vec3i(8))) {\n\t\t\t\treturn false;\n\t\t\t}\n\t\t\tsub = exit.cell;\n\t\t}\n\t\treturn false;\n\t}\n\tlet fs = f32(size);\n\tif (kind == ${jf}u) {\n\t\tfor (var p = 0u; p < count; p++) {\n\t\t\tlet plane = data + p * 4u;\n\t\t\tlet tx = bitcast<f32>(bloxdSpShadowSpecial[plane]);\n\t\t\tlet tz = bitcast<f32>(bloxdSpShadowSpecial[plane + 1u]);\n\t\t\tlet along = bitcast<f32>(bloxdSpShadowSpecial[plane + 2u]);\n\t\t\tlet dn = d.x * tz - d.z * tx;\n\t\t\tif (abs(dn) < 1e-6) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet t = (along - ((q.x - 0.5) * tz - (q.z - 0.5) * tx)) / dn;\n\t\t\t// Not a plane the trace starts on (SUN_SHADOW_PLANE_START), nor in its first cell one within depth's error of it\n\t\t\tif (t < select(t0, t0 + 0.0009765625, axis < 0) || t > t1${fs?" || (axis < 0 && abs(t * dn) < bloxdSpPlaneTolerance)":""}) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tlet h = q + t * d;\n\t\t\tlet u = (h.x - 0.5) * tx + (h.z - 0.5) * tz + 0.5;\n\t\t\tlet v = 1.0 - h.y;\n\t\t\tif (u < 0.0 || u >= 1.0 || v < 0.0 || v >= 1.0) {\n\t\t\t\tcontinue;\n\t\t\t}\n\t\t\tif (bloxdSpMaskBit(bloxdSpShadowSpecial[plane + 3u], u32(floor(u * fs)) + size * u32(floor(v * fs)))) {\n\t\t\t\treturn true;\n\t\t\t}\n\t\t}\n\t\treturn false;\n\t}\n\tif (kind == ${Cf}u && axis >= 0) {\n\t\t// In through the +axis face going down the axis, else the -axis face; faces go +x, -x, +y, -y, +z, -z\n\t\tlet plusFace = d[axis] < 0.0;\n\t\tlet face = u32(2 * axis) + select(1u, 0u, plusFace);\n\t\tlet h = clamp(q + t0 * d, vec3f(0.0), vec3f(1.0));\n\t\t// As terrain samples faces (terrainShader.ts packedUv)\n\t\tvar uv = vec2f(select(h.x, 1.0 - h.x, plusFace), 1.0 - h.y);\n\t\tif (axis == 0) {\n\t\t\tuv = vec2f(select(1.0 - h.z, h.z, plusFace), 1.0 - h.y);\n\t\t} else if (axis == 1) {\n\t\t\tuv = vec2f(select(1.0 - h.x, h.x, plusFace), 1.0 - h.z);\n\t\t}\n\t\tlet texel = min(vec2u(floor(uv * fs)), vec2u(size - 1u));\n\t\treturn bloxdSpMaskBit(data + face * ((size * size + 31u) / 32u), texel.x + size * texel.y);\n\t}\n\treturn false;\n}\nfn bloxdSpWindowSlot(chunk: vec3i) -> u32 {\n\tlet window = vec3i(${ws}, ${Ds}, ${Ks});\n\tlet r = chunk % window;\n\tlet s = select(r, r + window, r < vec3i(0));\n\treturn u32(s.x + ${ws} * (s.y + ${Ds} * s.z));\n}\nfn bloxdSpWindowHas(chunk: vec3i) -> bool {\n\treturn all(abs(chunk - bloxdSpSunShadow.eyeChunk) <= vec3i(${ls}, ${Fs}, ${vs}));\n}\nfn bloxdSpCellFull(cell: vec3i) -> bool {\n\tlet chunk = cell >> vec3u(${Us}u);\n\tif (!bloxdSpWindowHas(chunk)) {\n\t\treturn false;\n\t}\n\tlet slot = bloxdSpWindowSlot(chunk);\n\tlet record = slot * 4u;\n\tlet named = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\tlet state = bloxdSpShadowVoxels[record + 3u] & 255u;\n\tif (!named || state != ${lf}u) {\n\t\treturn named && state == ${Kf}u;\n\t}\n\tlet local = cell - chunk * 32;\n\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\tlet brickBase = ${Uf}u + slot * 1536u + brick * 3u;\n\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\tif (((bloxdSpShadowVoxels[brickBase + (bit >> 5u)] >> (bit & 31u)) & 1u) == 0u) {\n\t\treturn false;\n\t}\n\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\tif (pool == 0u) {\n\t\treturn true;\n\t}\n\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\treturn ((entry >> ((bit & 1u) * 16u)) & 0xffffu) == 65535u;\n}\n// ownCell: whether the caster in the cell it starts in can block it (sunShadowTrace.ts traceSunShadow)\nfn bloxdSpShadowMarch(o: vec3f, d: vec3f, offset: vec3i, maxSteps: i32, ownCell: bool) -> vec4f {\n\tvar cell = vec3i(floor(o)) + offset;\n\tvar t = 0.0;\n\tvar axis = -1;\n\tlet inv = select(vec3f(0.0), 1.0 / d, d != vec3f(0.0));\n\t// The chunk the slot and record were read for: they change only with it\n\tvar cached = vec3i(-2147483647);\n\tvar slot = 0u;\n\tvar named = false;\n\tvar state = 0u;\n\t// Rising above the window's highest cell that may block, it crosses nothing more (0: never written)\n\tlet windowWord = bloxdSpShadowVoxels[${af}u];\n\tlet windowTop = select(2147483647, bitcast<i32>(windowWord) - 1073741824, d.y > 0.0 && windowWord != 0u);\n${Qs?"\tlet exits = bloxdSpRayFresh(o, d, offset);\n":""}\tfor (var step = 0; step < maxSteps; step++) {\n${Qs?`\t\tif (exits && step > 0 && step % ${Sf} == 0 && bloxdSpVolumeOpenLit(o + t * d, offset)) {\n\t\t\treturn vec4f(o + t * d, -1.0);\n\t\t}\n`:""}\t\tif (cell.y > windowTop) {\n\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t}\n\t\tlet chunk = cell >> vec3u(${Us}u);\n\t\tif (any(chunk != cached)) {\n\t\t\tif (!bloxdSpWindowHas(chunk)) {\n\t\t\t\treturn vec4f(o + t * d, 1.0);\n\t\t\t}\n\t\t\tcached = chunk;\n\t\t\tslot = bloxdSpWindowSlot(chunk);\n\t\t\tlet record = slot * 4u;\n\t\t\tnamed = all(bitcast<vec3i>(vec3u(bloxdSpShadowVoxels[record], bloxdSpShadowVoxels[record + 1u], bloxdSpShadowVoxels[record + 2u])) == chunk);\n\t\t\tstate = bloxdSpShadowVoxels[record + 3u];\n\t\t}\n\t\tlet chunkLo = chunk * 32;\n\t\tlet kind = state & 255u;\n\t\t// Rising above its highest cell that may block, it crosses nothing more in the chunk\n\t\tif (!named || kind == ${wf}u || kind == ${Df}u || (d.y > 0.0 && cell.y - chunkLo.y > i32(state >> 8u))) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo, offset, 32);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tif (kind == ${Kf}u) {\n\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t}\n\t\tlet local = cell - chunkLo;\n\t\tlet brick = u32((local.x >> 2u) + 8 * ((local.y >> 2u) + 8 * (local.z >> 2u)));\n\t\tlet brickBase = ${Uf}u + slot * 1536u + brick * 3u;\n\t\tlet low = bloxdSpShadowVoxels[brickBase];\n\t\tlet high = bloxdSpShadowVoxels[brickBase + 1u];\n\t\tif (low == 0u && high == 0u) {\n\t\t\tlet exit = bloxdSpExitBox(o, d, inv, chunkLo + (local & vec3i(~3)), offset, 4);\n\t\t\tt = max(t, exit.t);\n\t\t\taxis = exit.axis;\n\t\t\tcell = exit.cell;\n\t\t\tcontinue;\n\t\t}\n\t\tlet bit = u32((local.x & 3) + 4 * ((local.y & 3) + 4 * (local.z & 3)));\n\t\tlet exit = bloxdSpExitBox(o, d, inv, cell, offset, 1);\n\t\tif (((select(high, low, bit < 32u) >> (bit & 31u)) & 1u) == 1u) {\n\t\t\tlet pool = bloxdSpShadowVoxels[brickBase + 2u];\n\t\t\tif (pool == 0u) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n\t\t\tlet entry = bloxdSpShadowSpecial[294912u + (pool - 1u) * 32u + (bit >> 1u)];\n\t\t\tlet caster = (entry >> ((bit & 1u) * 16u)) & 0xffffu;\n\t\t\tif (caster == 65535u || ((ownCell || axis >= 0) && bloxdSpCasterBlocks(caster, o, d, cell, offset, t, exit.t, axis))) {\n\t\t\t\treturn vec4f(o + t * d, 0.0);\n\t\t\t}\n${as}\t\t}\n\t\tt = max(t, exit.t);\n\t\taxis = exit.axis;\n\t\tcell = exit.cell;\n\t}\n\treturn vec4f(o + t * d, -1.0);\n}\n`
    }
    const Pf = {
      group: 0,
      uniform: 0,
      Wa: 1,
      special: 2,
      work: 3,
      volume: 4
    };

    function of() {
      const ss = Pf;
      return `${Xf(ss)}${Rf(ss,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${Wf.d}>,\n}\n@group(${ss.group}) @binding(${ss.work}) var<uniform> bloxdSpVolumeWork: BloxdSpVolumeWork;\n@group(${ss.group}) @binding(${ss.volume}) var bloxdSpVolumeOut: texture_storage_3d<rgba8unorm, write>;\n@compute @workgroup_size(${Wf.n})\nfn main(@builtin(global_invocation_id) id: vec3u) {\n\tvar at = 0u;\n\tlet boxes = min(bloxdSpVolumeWork.boxes, ${Wf.d}u);\n\tfor (var b = 1u; b < boxes; b++) {\n\t\tif (id.x >= bloxdSpVolumeWork.box[b].first) {\n\t\t\tat = b;\n\t\t}\n\t}\n\tlet box = bloxdSpVolumeWork.box[at];\n\tlet index = id.x - box.first;\n\tif (index >= box.size.x * box.size.y * box.size.z) {\n\t\treturn;\n\t}\n\tlet r = box.lo + vec3i(vec3u(index % box.size.x, (index / box.size.x) % box.size.y, index / (box.size.x * box.size.y)));\n\t// From the cell's centre, relative to the volume's corner: exact in f32\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet cell = lo + r;\n\tlet open = !bloxdSpCellFull(cell);\n\tvar lit = 0.0;\n\tbloxdSpCrossed = false;\n\tif (open) {\n\t\t// Past its own caster: a cell's light is what reaches it (sunShadowVolume.ts sunShadowVolumeCell)\n\t\tlet march = bloxdSpShadowMarch(vec3f(r) + vec3f(0.5), bloxdSpVolumeWork.light, lo, ${Wf.g}, false);\n\t\tlit = select(march.w, 1.0, march.w < 0.0);\n\t}\n\ttextureStore(bloxdSpVolumeOut, bloxdSpVolumeTexel(cell), vec4f(lit, select(0.0, 1.0, open), select(0.0, 1.0, lit == 1.0 && !bloxdSpCrossed), 1.0));\n}\n`
    }
    const Sf = 2;
    const sT = "fn bloxdSpNormalCode(n: vec3f) -> f32 {\n\tlet a = abs(n);\n\tif (a.x >= a.y && a.x >= a.z) {\n\t\treturn select(1.0, 0.0, n.x > 0.0);\n\t}\n\tif (a.y >= a.z) {\n\t\treturn select(3.0, 2.0, n.y > 0.0);\n\t}\n\treturn select(5.0, 4.0, n.z > 0.0);\n}\n";

    function QT(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      const Ts = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${Qs.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y));\n}\n`,
        ws = "trace" === fs || "lit" === fs,
        Ds = "maskEdge" === fs ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
        Ks = ws ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${Qs.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of steps, or open and lit from here: on from the volume, from where it got to\n\t\tbloxdSpLit = bloxdSpVolumeAt(bloxdSpMarch.xyz, ${Qs.renderOffset});\n\t}\n\tif (bloxdSpLit > 0.0 && !bloxdSpShadowFirstPerson) {\n\t\t// Lifeforms and items, but not on the first-person held item, which the body you're in would shade as you turn\n\t\tbloxdSpLit *= bloxdSpEntityLight(bloxdSpShadowPosition, bloxdSpLight.xyz, bloxdSpFacingDot);\n\t}\n\treturn ${"lit"===fs?"bloxdSpLit":"bloxdSpLight.w * bloxdSpFacing * bloxdSpLit"};\n` : `\treturn bloxdSpLight.w * bloxdSpFacing * ${Ds};\n`;
      return `${Ts}${ss.sunShadow?`var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${ws?function(){const[ss,Qs,fs]=Wf.u;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxdSpSunShadow.staleCount > 4u) {\n\t\treturn false;\n\t}\n\tlet inv = select(vec3f(1e30), 1.0 / d, d != vec3f(0.0));\n\tlet count = bloxdSpSunShadow.staleCount;\n\tfor (var b = 0u; b < count; b++) {\n\t\tlet lo = vec3f(bloxdSpSunShadow.stale[b].xyz - offset) - 1.0;\n\t\tlet a = (lo - o) * inv;\n\t\tlet z = (lo + 34.0 - o) * inv;\n\t\tlet near = max(max(min(a.x, z.x), min(a.y, z.y)), min(a.z, z.z));\n\t\tlet far = min(min(max(a.x, z.x), max(a.y, z.y)), max(a.z, z.z));\n\t\tif (far >= max(near, 0.0)) {\n\t\t\treturn false;\n\t\t}\n\t}\n\treturn true;\n}\nfn bloxdSpVolumeOpenLit(p: vec3f, offset: vec3i) -> bool {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${ss}.0, ${Qs}.0, ${fs}.0);\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.5)) || any(r > size - vec3f(0.5))) {\n\t\treturn false;\n\t}\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, (r + vec3f(bloxdSpVolumeTexel(lo))) / size, 0.0);\n\treturn sample.b >= 0.999;\n}\n`}():""}fn bloxdShadow() -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\t// A face lit by its own light\n\tif (bloxdSpShadowEmissive) {\n\t\treturn 1.0;\n\t}\n\tlet bloxdSpFacingDot = dot(bloxdSpShadowNormal, bloxdSpLight.xyz);\n\tlet bloxdSpFacing = smoothstep(0.0, 0.5, bloxdSpFacingDot);\n\tif (bloxdSpLight.w <= 0.0 || bloxdSpFacing <= 0.0) {\n\t\treturn 0.0;\n\t}\n${Ks}}\n`:""}${ss.airShadow?`fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${Qs.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${Qs.renderOffset});\n}\n`:""}`
    }
    const fT = "bloxdSpOwnTexture";

    function TT(ss) {
      return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${ss.texture}) - 1u)))`
    }
    const wT = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${rQ.d.map((ss=>{let[Qs,fs]=ss;return`\tbloxdSpOut.${Qs} = (bloxdSpWord & ${fs}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;

    function DT(ss) {
      return `bloxdSpFlags(${ss})`
    }
    const KT = `${oQ.k}.eyePosition`;

    function lT(ss, Qs, fs, Ts, ws) {
      const Ds = ss.indexOf(Qs);
      if (Ds < 0 || ss.indexOf(Qs, Ds + 1) >= 0) throw new Error(`Lite's ${ws} program changed at the shader pack ${Ts} hook: ${Ds<0?"no":"more than one"} anchor (lite/${ws}ShaderPack.ts)`);
      return ss.slice(0, Ds) + fs + ss.slice(Ds + Qs.length)
    }

    function FT(ss) {
      return ss.sunShadow || ss.airShadow
    }

    function vT(ss, Qs) {
      return Qs && FT(ss)
    }
    const UT = {
      group: oQ.f,
      ...oQ.s
    };

    function HT(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
      if (!FT(ss)) return "";
      if (Qs) {
        const Qs = UT,
          ws = "trace" === fs || "lit" === fs;
        let Ds = "";
        ss.sunShadow && (Ds = ws ? `${Rf(Qs,!0,"lit"===fs)}${Ts=Qs,`@group(${Ts.group}) @binding(${Ts.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${Ts.group}) @binding(${Ts.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn bloxdSpEntityRow(i: u32) -> vec4f {\n\treturn bitcast<vec4f>(vec4u(bloxdSpShadowEntities[i], bloxdSpShadowEntities[i + 1u], bloxdSpShadowEntities[i + 2u], bloxdSpShadowEntities[i + 3u]));\n}\nfn bloxdSpEntityLight(p: vec3f, light: vec3f, facing: f32) -> f32 {\n\tlet p4 = vec4f(p, 1.0);\n\tlet across = vec2f(dot(bloxdSpSunShadow.entityX, p4), dot(bloxdSpSunShadow.entityY, p4));\n\tif (any(abs(across) >= vec2f(1.0))) {\n\t\treturn 1.0;\n\t}\n\tlet bin = vec2u(clamp(vec2i(floor((across * 0.5 + 0.5) * 128.0)), vec2i(0), vec2i(127)));\n\tlet b = bin.y * 128u + bin.x;\n\tlet start = bloxdSpShadowEntities[b];\n\tlet count = min(bloxdSpShadowEntities[b + 1u] - start, 64u);\n\tlet along = dot(p, light);\n\tfor (var k = 0u; k < count; k++) {\n\t\tlet base = 81921u + bloxdSpShadowEntities[16385u + start + k] * 16u;\n\t\t// Ending before the fragment along the light, as do those after it: their rays can't meet them\n\t\tif (bitcast<f32>(bloxdSpShadowEntities[base + 13u]) < along) {\n\t\t\tbreak;\n\t\t}\n\t\tlet r0 = bloxdSpEntityRow(base);\n\t\tlet r1 = bloxdSpEntityRow(base + 4u);\n\t\tlet r2 = bloxdSpEntityRow(base + 8u);\n\t\tlet packed = bloxdSpShadowEntities[base + 14u];\n\t\tlet dims = vec3u(packed & 0xffu, (packed >> 8u) & 0xffu, packed >> 16u);\n\t\t// In cells from the grid's low corner, and per unit along the light\n\t\tlet q = vec3f(dot(r0, p4), dot(r1, p4), dot(r2, p4));\n\t\t// Its rows' least squared length: the square of 1 over its largest scale, in cells\n\t\tlet shortest = min(min(dot(r0.xyz, r0.xyz), dot(r1.xyz, r1.xyz)), dot(r2.xyz, r2.xyz));\n\t\tvar dq = vec3f(dot(r0.xyz, light), dot(r1.xyz, light), dot(r2.xyz, light));\n\t\tdq = select(dq, vec3f(1e-9), abs(dq) < vec3f(1e-9));\n\t\tlet inv = 1.0 / dq;\n\t\tlet size = vec3f(dims);\n\t\tlet ta = -q * inv;\n\t\tlet tb = (size - q) * inv;\n\t\tlet tlo = min(ta, tb);\n\t\tlet thi = max(ta, tb);\n\t\t// Off the face's plane, past the cells around its own surface: its largest cells, over how fast the light leaves the\n\t\t// plane (finite as the face turns away)\n\t\tlet t0 = max(max(tlo.x, tlo.y), max(tlo.z, 2.0 * inverseSqrt(shortest) / max(facing, 1e-3)));\n\t\tlet t1 = min(min(thi.x, thi.y), thi.z);\n\t\tif (t0 >= t1) {\n\t\t\tcontinue;\n\t\t}\n\t\tlet up = dq > vec3f(0.0);\n\t\tvar at = vec3i(clamp(floor(q + dq * t0), vec3f(0.0), size - 1.0));\n\t\tlet step = select(vec3i(-1), vec3i(1), up);\n\t\tlet delta = abs(inv);\n\t\tvar next = (vec3f(at) + select(vec3f(0.0), vec3f(1.0), up) - q) * inv;\n\t\tlet data = bloxdSpShadowEntities[base + 12u];\n\t\tfor (var s = 0; s < 198; s++) {\n\t\t\tlet index = u32(at.x) + dims.x * (u32(at.y) + dims.y * u32(at.z));\n\t\t\tif ((bloxdSpShadowEntityGrids[data + (index >> 5u)] & (1u << (index & 31u))) != 0u) {\n\t\t\t\treturn 0.0;\n\t\t\t}\n\t\t\tif (next.x <= next.y && next.x <= next.z) {\n\t\t\t\tat.x += step.x;\n\t\t\t\tnext.x += delta.x;\n\t\t\t} else if (next.y <= next.z) {\n\t\t\t\tat.y += step.y;\n\t\t\t\tnext.y += delta.y;\n\t\t\t} else {\n\t\t\t\tat.z += step.z;\n\t\t\t\tnext.z += delta.z;\n\t\t\t}\n\t\t\tif (any(at < vec3i(0)) || any(at >= vec3i(dims))) {\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn 1.0;\n}\n`}` : function(ss, Qs, fs) {
          const Ts = `@group(${ss}) @binding(${Qs}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
          return fs ? `${Ts}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${sT}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0);\n\tlet mCode = floor(m.r * 0.5);\n\tlet mError = select(1e30, abs(m.g - bloxdSpShadowZ), mCode == code);\n\tif (mError <= tolerance) {\n\t\treturn m.r - mCode * 2.0;\n\t}\n\tlet last = vec2i(textureDimensions(bloxdSpShadowMask)) - 1;\n\tvar lit = m.r - mCode * 2.0;\n\tvar error = mError;\n${["-1, 0","1, 0","0, -1","0, 1"].map((ss=>`\t{\n\t\tlet o = vec2i(${ss});\n\t\tlet q = textureLoad(bloxdSpShadowMask, clamp(bloxdSpShadowPixel + o, vec2i(0), last), 0);\n\t\tlet qCode = floor(q.r * 0.5);\n\t\tlet e = abs(q.g - (bloxdSpShadowZ + dot(vec2f(o), bloxdSpShadowDz)));\n\t\tif (qCode == code && e < error) {\n\t\t\terror = e;\n\t\t\tlit = q.r - qCode * 2.0;\n\t\t}\n\t}\n`)).join("")}\treturn lit;\n}\n` : Ts
        }(Qs.group, oQ.v, "maskEdge" === fs));
        const Ks = {
          shadowDirection: `${oQ.k}.shadowDirection`,
          renderOffset: `${oQ.k}.renderOffset`,
          eyePosition: `${oQ.k}.eyePosition`
        };
        return `${Xf(Qs)}${Ds}${function(ss){const[Qs,fs,Ts]=Wf.u;return`@group(${ss.group}) @binding(${ss.volume}) var bloxdSpShadowVolume: texture_3d<f32>;\n@group(${ss.group}) @binding(${ss.sampler}) var bloxdSpShadowVolumeSampler: sampler;\nfn bloxdSpVolumeAt(p: vec3f, offset: vec3i) -> f32 {\n\tlet lo = bloxdSpSunShadow.volumeLo;\n\tlet size = vec3f(${Qs}.0, ${fs}.0, ${Ts}.0);\n\t// From the volume's low corner, in whole blocks either side, so f32 keeps it exact\n\tlet r = p - vec3f(lo - offset);\n\tif (any(r < vec3f(0.0)) || any(r > size)) {\n\t\treturn 1.0;\n\t}\n\t// Clear of the edges, where filtering would wrap onto the far side\n\tlet uvw = (clamp(r, vec3f(0.5), size - vec3f(0.5)) + vec3f(bloxdSpVolumeTexel(lo))) / size;\n\tlet sample = textureSampleLevel(bloxdSpShadowVolume, bloxdSpShadowVolumeSampler, uvw, 0.0);\n\tif (sample.g < 0.03125) {\n\t\treturn 1.0;\n\t}\n\treturn min(sample.r / sample.g, 1.0);\n}\n`}(Qs)}${QT(ss,Ks,fs)}`
      }
      var Ts;
      return `${ss.sunShadow?"fn bloxdShadow() -> f32 {\n\treturn 1.0;\n}\n":""}${ss.airShadow?"fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\treturn 1.0;\n}\n":""}`
    }

    function aT(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
      if (!Qs) return "";
      const Ds = (Ks = "fragmentInputs.vPositionW", ls = ss.sunShadow ? {
        normal: fs,
        flags: Ts
      } : null, `\n\tbloxdSpShadowPosition = ${Ks};\n${ls?`\tbloxdSpShadowNormal = normalize(${ls.normal});\n\tbloxdSpShadowEmissive = (${ls.flags} & ${rQ.b.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${ls.flags} & ${rQ.g}u) != 0u;\n`:""}`);
      var Ks, ls;
      return ss.sunShadow && ("mask" === ws || "maskEdge" === ws) ? `${Ds}${Fs="fragmentInputs.position",vs="maskEdge"===ws,`\n\tbloxdSpShadowPixel = vec2i(${Fs}.xy);\n${vs?`\tbloxdSpShadowZ = ${Fs}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${Fs}.z), dpdy(${Fs}.z));\n`:""}`}` : Ds;
      var Fs, vs
    }
    const BT = "bloxdSpTextureRotation",
      OT = "bloxdSpTextureLayers",
      AT = `@group(${oQ.f}) @binding(${oQ.y}) var<storage, read> ${OT}: array<u32>;\n`;

    function MT(ss) {
      return `\tvertexOutputs.vPackTexture = ${OT}[min(u32(${ss}), arrayLength(&${OT}) - 1u)];\n`
    }

    function yT(ss) {
      return void 0 !== ss.uv
    }

    function eT(ss) {
      if (!ss) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
      if (yT(ss)) return function(ss) {
        const {
          texture: Qs,
          cells: fs,
          layers: Ts
        } = ss, ws = `textureDimensions(${Qs}, bloxdSpLevel)`, Ds = fs ? `max(vec2u(vec2f(${ws}) / ${fs}), vec2u(1u))` : ws, Ks = fs ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Ds};\n\tlet bloxdSpIndex = u32(round(bloxdSpCellIndex));\n\tlet bloxdSpAcross = max(u32(round(${fs}.x)), 1u);\n\tlet bloxdSpDown = max(u32(round(${fs}.y)), 1u);\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\tlet bloxdSpCellAt = vec2u(bloxdSpIndex % bloxdSpAcross, bloxdSpIndex / bloxdSpAcross % bloxdSpDown);\n\treturn textureLoad(${Qs}, min(bloxdSpCellAt * bloxdSpSize + bloxdSpAt, ${ws} - 1u), bloxdSpLevel);\n}\n` : `fn bloxdSpOwnTexel(bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${Ds};\n\tlet bloxdSpAt = min(vec2u(fract(bloxdSpUv) * vec2f(bloxdSpSize)), bloxdSpSize - 1u);\n\treturn textureLoad(${Qs}, bloxdSpAt, bloxdSpLevel);\n}\n`;
        let ls;
        if (fs)
          if (1 === Ts.length) ls = `\treturn bloxdSpOwnTexel(${Ts[0]}, bloxdSpUv, bloxdSpLevel);\n`;
          else {
            const ss = Ts.length - 1;
            ls = `\tvar bloxdSpColour = bloxdSpOwnTexel(${Ts[ss]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
            for (let Qs = ss - 1; Qs >= 0; Qs--) ls += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${Ts[Qs]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a));\n\t}\n`;
            ls += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
          }
        else ls = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
        return `${ss.id?`var<private> ${fT}: u32;\n`:""}${Ks}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${TT(ss)};\n\treturn ${Ds};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId != ${ss.id?fT:"0u"}) {\n\t\treturn vec4f(1.0);\n\t}\n\tlet bloxdSpLevel = ${TT(ss)};\n${ls}}\n`
      }(ss);
      const Qs = ss,
        fs = ss => {
          const fs = ss > 0 ? `bloxdSpLayer - ${Qs.layers*ss}u` : "bloxdSpLayer";
          return `return textureSampleLevel(textureAtlas${ss}, ${Qs.sampler}, bloxdSpTurned, ${fs}, round(bloxdSpMipLevel));`
        };
      let Ts = "";
      for (let Ds = 0; Ds < Qs.count - 1; Ds++) Ts += `\tif (bloxdSpLayer < ${Qs.layers*(Ds+1)}u) {\n\t\t${fs(Ds)}\n\t}\n`;
      const ws = Qs.frame ? `${Qs.frame("f32(bloxdSpTextureId - 1u)","let bloxdSpFrame = ")}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n` : "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
      return `var<private> ${BT}: u32;\n${AT}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn textureDimensions(textureAtlas0, u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(textureAtlas0) - 1u))));\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId == 0u) {\n\t\treturn vec4f(1.0);\n\t}\n\t// Each quarter turn clockwise the face shows its texture at reads the unturned texture at (v, 1 - u)\n\tvar bloxdSpTurned = bloxdSpUv;\n\tif (${BT} == 1u) {\n\t\tbloxdSpTurned = vec2f(bloxdSpUv.y, 1.0 - bloxdSpUv.x);\n\t} else if (${BT} == 2u) {\n\t\tbloxdSpTurned = 1.0 - bloxdSpUv;\n\t} else if (${BT} == 3u) {\n\t\tbloxdSpTurned = vec2f(1.0 - bloxdSpUv.y, bloxdSpUv.x);\n\t}\n${ws}${Ts}\t${fs(Qs.count-1)}\n}\n`
    }

    function nT(ss, Qs, fs) {
      return !!ss.surface && "bloxdDefaultSurface" !== ss.surface && function(ss, Qs) {
        return "liquid" === Qs || !ss
      }(Qs, fs)
    }

    function NT(ss, Qs) {
      return ss.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${Qs.vertexLocalPosition}, ${DT(Qs.vertexFlags)});\n\t\tlet bloxdSpVertex = ${ss.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t}\n` : ""
    }

    function cT(ss, Qs, fs, Ts, ws) {
      if (!ss.surface) return "";
      const Ds = (ss, Qs) => `\n\tlet bloxdSpTexelUV = ${ss};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = clamp(bloxdSpLod, 0.0, f32(textureNumLevels(${Qs}) - 1u));`;
      let Ks = "",
        ls = "0u, 0u, vec2f(0.0), 0.0";
      const Fs = Ts && yT(Ts) ? Ts : null,
        vs = Ts && !yT(Ts) ? Ts : null;
      if (Fs) {
        Ks = `${Fs.id?`\n\tlet bloxdSpTexture = ${Fs.id};\n\t${fT} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${Fs.uv};${Ds(function(ss,Qs){var fs;return`${null!==(fs=ss.levelUv)&&void 0!==fs?fs:ss.cells?`${Qs} / ${ss.cells}`:Qs} * vec2f(textureDimensions(${ss.texture}))`}(Fs,"bloxdSpUv"),Fs.texture)}`, ls = (Fs.id ? `${fT}, bloxdSpTexture >> 16u` : "0u, 0u") + ", bloxdSpUv, bloxdSpMipLevel"
      } else vs && (Ks = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;\n\t${BT} = bloxdSpTexture >> 16u;${Ds(`fragmentInputs.vMainUV1 * ${(0,XQ.rb)(vs.width)}`,"textureAtlas0")}`, ls = `bloxdSpTexture & 0xffffu, ${BT}, fragmentInputs.vMainUV1, bloxdSpMipLevel`);
      const Us = ws.overlayColour,
        Hs = Us ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
        as = "bloxdDefaultSurface" !== ss.surface || Us ? `\n\tbaseColor = vec4f(${Hs}, baseColor.a);` : "",
        Bs = nT(ss, Qs, fs) ? `\n\t${ws.alphaOut} = bloxdSpSurface.alpha;` : "";
      return `${Ks}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${ws.alpha}, ${ws.enchantTier}, ${ws.enchantColour}, ${ws.enchantSpeed}, ${null!==Us&&void 0!==Us?Us:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${ws.normal}, ${ws.localPosition}, ${DT(ws.flags)}, ${ls});\n\tlet bloxdSpSurface = ${ss.surface}(bloxdSpSurfaceIn);${as}${Bs}\n`
    }
    const GT = "bloxdSpLightIn";

    function jT(ss, Qs, fs, Ts) {
      if (!ss.light) return "";
      const {
        lambert: ws,
        diffuse: Ds,
        emissive: Ks,
        ambient: ls,
        fogColour: Fs,
        fogAlpha: vs,
        normal: Us,
        glow: Hs
      } = Ts, as = [`${XQ.k}.rgb`, `${XQ.k}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", XQ.j], Bs = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];

      function Os(ss, Qs) {
        return null === Hs ? ss : `mix(${ss}, ${Qs}, ${Hs})`
      }
      const As = (Qs ? as.map(((ss, Qs) => Os(ss, Bs[Qs]))) : Bs).join(", "),
        Ms = fs ? Os(ws, "0.0") : "0.0";
      return `\tvar ${GT} = BloxdLightIn(vec3f(0.0), ${Ms}, ${Ds}, ${Os(Ks,"vec3f(1.0)")}, ${ls}, ${As}, ${Fs}, ${vs}, fragmentInputs.vPositionW, ${Us}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSurfaceIn.uv, bloxdSpSurfaceIn.mipLevel);\n\t${GT}.litColour = bloxdLitColour(bloxdSpSurface, ${GT});\n`
    }

    function CT(ss) {
      return ss.light ? `\n\t{\n\t\tlet bloxdSpLight = ${ss.light}(bloxdSpSurface, ${GT});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
    }
    const kT = "\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n",
      hT = "\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n",
      ZT = "\treturn color;\n}",
      LT = {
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
    const dT = Object.freeze({});

    function tT(ss) {
      var Qs;
      return !(null === (Qs = (0, SQ.i)(ss)) || void 0 === Qs || !Qs.sceneDepth)
    }

    function JT(ss) {
      const Qs = (0, SQ.i)(ss);
      return !!Qs && nT(Qs.hooks, Qs.strict, Qs.program)
    }

    function rT(ss, Qs, fs, Ts) {
      return lT(ss, Qs, fs, Ts, "terrain")
    }

    function uT(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
      const Ds = function(ss) {
          return (0, SQ.e)(ss.packVariant, ss.liquid ? "liquid" : "terrain")
        }(ss),
        {
          hooks: Ks
        } = Ds,
        ls = vT(Ds, Ts),
        Fs = "edge" === ws ? "maskEdge" : "plain" === ws ? "mask" : "trace",
        vs = NT(Ks, LT);
      vs && (Qs = rT(Qs, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n", `\tvar worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);${vs}\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n`, "vertex"));
      const Us = "atlas" === ss.texture ? {
          count: ss.atlasCount,
          layers: ss.atlasLayers,
          width: ss.Lss,
          sampler: "atlasSampler",
          frame: ss.animated ? fs : null
        } : null,
        Hs = `${Ds.sceneDepth?"\n\tbloxdSpPixel = vec2i(fragmentInputs.position.xy);\n\tbloxdSpPositionW = fragmentInputs.vPositionW;\n":""}${aT(Ds,ls,LT.normal,LT.flags,Fs)}${cT(Ks,Ds.strict,Ds.program,Us,LT)}`;
      Hs && (Qs = rT(Qs, kT, `${kT.slice(0,-1)}${Hs}`, "surface"));
      const as = CT(Ks);
      return as && (Qs = rT(Qs, hT, `${jT(Ks,ss.lighting,ss.dirLightCount>0,LT)}${hT}`, "light input"), Qs = rT(Qs, ZT, `${as.slice(1)}${ZT}`, "light")), `${(0,oQ.B)()}${Ds.sceneDepth?`@group(${oQ.f}) @binding(${oQ.q}) var bloxdSpSceneDepth: texture_2d<f32>;\nvar<private> bloxdSpPixel: vec2i;\nvar<private> bloxdSpPositionW: vec3f;\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind {\n\tlet bloxdSpZ = textureLoad(bloxdSpSceneDepth, bloxdSpPixel, 0).r;\n\tif (bloxdSpZ <= 0.0) {\n\t\treturn BloxdOpaqueBehind(false, vec3f(0.0), 0.0);\n\t}\n\tlet bloxdSpEye = ${KT};\n\tlet bloxdSpScale = max(bloxdSpZ / (scene.view * vec4f(bloxdSpPositionW, 1.0)).z, 1.0);\n\tlet bloxdSpBehind = bloxdSpEye + (bloxdSpPositionW - bloxdSpEye) * bloxdSpScale;\n\treturn BloxdOpaqueBehind(true, bloxdSpBehind, distance(bloxdSpBehind, bloxdSpEye));\n}\n`:""}${HT(Ds,ls,Fs)}${eT(Us)}${wT}fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * 0.5)) + bloxdRenderOffset();\n}\n${Ds.code}${Qs}`
    }
    const IT = Gs.e.WGSL;

    function pT(ss) {
      return void 0 !== ss.packVariant
    }
    const xT = {
        qFs: 0,
        mFs: 4,
        iFs: 8,
        VFs: 12,
        fogInfos: 16,
        fogColour: 20,
        outputHeight: 23,
        sceneAmbient: 24,
        dirLights: 28,
        aoLevels: 44
      },
      qT = xT.aoLevels + 4,
      mT = {
        diffuse: 0,
        ambientAndCutoff: 4,
        emissiveAndLevel: 8,
        anim: 12
      },
      iT = "\nstruct TerrainFrameUniforms {\n\tuHeldLightColour: vec4f,\n\tuHeldLightPos: vec4f,\n\tuSkyLightColour: vec3f,\n\tuAmbientLightColour: vec3f,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tsceneAmbient: vec3f,\n\tuDirLights: array<vec4f, 4>,\n\taoLevels: vec4f,\n}\n",
      VT = "\nstruct TerrainMaterialUniforms {\n\tvDiffuseColor: vec4f,\n\tambientAndCutoff: vec4f,\n\temissiveAndLevel: vec4f,\n\tanim: vec4f,\n}\n",
      ET = "\nstruct LiteSceneUniforms {\n\tviewProjection: mat4x4f,\n\tview: mat4x4f,\n\tvEyePosition: vec4f,\n}\n@group(0) @binding(0) var<uniform> scene: LiteSceneUniforms;\nfn liteWorldLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, clip.z * 0.5, clip.w);\n}\nfn liteFrontLayer(clip: vec4f) -> vec4f {\n\treturn vec4f(clip.xy, (clip.z + clip.w) * 0.5, clip.w);\n}\n",
      zT = "\n\tlet fading = fragmentInputs.vVisibility < 255.0 / 256.0;\n\tif (fading && fragmentInputs.vVisibility < bayerDither(vec2f(fragmentInputs.position.x, uniforms.outputHeight - fragmentInputs.position.y))) {\n\t\tdiscard;\n\t}\n",
      YT = "\nfn calcFogFactor(fogDistance: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = uniforms.vFogInfos.y;\n\tlet fogEnd = uniforms.vFogInfos.z;\n\tlet fogDensity = uniforms.vFogInfos.w;\n\tlet dist = length(fogDistance);\n\tif (uniforms.vFogInfos.x == 3.0) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (uniforms.vFogInfos.x == 1.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (uniforms.vFogInfos.x == 2.0) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n",
      gT = {
        position: 0,
        normal: 1,
        color: 2,
        uv: 3,
        packedLight: 5,
        blockFlagWords: 7
      },
      bT = 0,
      WT = 3,
      XT = 4,
      RT = 5,
      PT = `\nfn packedNormal(dir: u32) -> vec4f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\treturn vec4f(select(0.0, s, axis == 0u), select(0.0, s, axis == 1u), select(0.0, s, axis == 2u), 0.0);\n}\nfn packedUv(p: vec3f, dir: u32, corner: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet du = select(-${RQ.b}, ${RQ.b}, corner == 0u || corner == 3u);\n\tlet dv = select(-${RQ.b}, ${RQ.b}, corner < 2u);\n\tif (axis == 0u) {\n\t\treturn vec2f(s * (p.z + du), -(p.y + dv));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(s * (p.x + dv), -(p.z + du));\n\t}\n\treturn vec2f(-s * (p.x + du), -(p.y + dv));\n}\n`,
      oT = `\n@group(1) @binding(2) var<storage, read> quads: array<u32>;\n// A quad's light: its four slots' packed values as u16, two a word, the lower slot in the low half (liteTerrainArena.ts)\n@group(1) @binding(3) var<storage, read> quadLight: array<u32>;\nfn quadSlotLight(quad: u32, slot: u32) -> f32 {\n\tlet pair = quadLight[quad * 2u + (slot >> 1u)];\n\treturn f32(select(pair, pair >> 16u, (slot & 1u) == 1u) & 0xffffu);\n}\nfn slotCorner(dir: u32, diagonal: u32, slot: u32) -> u32 {\n\tlet reversed = any(vec3u(dir) == vec3u(${[0,1,2,3,4,5].filter((ss=>PQ.d>>ss&1)).join("u, ")}u));\n\treturn (diagonal + select(slot, 4u - slot, reversed)) & 3u;\n}\nfn quadCorner(r0: u32, axis: u32, corner: u32) -> vec3f {\n\tlet w = f32(((r0 >> 18u) & 63u) + 1u) * select(0.0, 1.0, corner == 1u || corner == 2u);\n\tlet h = f32(((r0 >> 24u) & 63u) + 1u) * select(0.0, 1.0, corner >= 2u);\n\tlet du = select(vec3f(0.0, 0.0, w), vec3f(w, 0.0, 0.0), axis == 2u);\n\tlet dv = select(vec3f(0.0, h, 0.0), vec3f(h, 0.0, 0.0), axis == 1u);\n\treturn vec3f(f32(r0 & 63u), f32((r0 >> 6u) & 63u), f32((r0 >> 12u) & 63u)) + du + dv;\n}\n`;
    const ST = {
      kH: "material.anim.x",
      stride: "material.anim.y",
      count: "material.anim.z",
      perTexture: ss => `animDataPerTex[${ss}]`
    };

    function sw(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ST;
      return `\n\tlet atlasIdxIn = ${ss};\n\tlet animTick = ${fs.kH};\n\tlet animTickStride = ${fs.stride};\n\tlet numAnimTextures = ${fs.count};\n\t${(0,Cs.e)(Gs.e.WGSL,fs.perTexture)}\n\t${Qs}animLayer;\n`
    }

    function Qw(ss) {
      const Qs = (Qs, fs) => {
        const Ts = Qs > 0 ? `fragmentInputs.texAtlasIndex - ${ss.atlasLayers.toFixed(1)} * ${Qs.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
        return `${fs?"textureSampleLevel":"textureSample"}(textureAtlas${Qs}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${Ts}))${fs?", atlasLod":""})`
      };
      if (1 === ss.atlasCount) return `baseColor = ${Qs(0,!1)};`;
      let fs = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,XQ.rb)(ss.Lss)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
      for (let Ts = 0; Ts < ss.atlasCount; Ts++) {
        const ws = ss.atlasLayers * (Ts + 1) - .5;
        fs += `${Ts>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,XQ.rb)(ws)}) {\n\t\tbaseColor = ${Qs(Ts,!0)};\n\t}`
      }
      return fs
    }

    function fw(ss) {
      return `terrain-${ss.texture}${"atlas"===ss.texture?ss.atlasCount:""}${ss.animated?"-anim":""}${ss.alphaTest?"-test":""}${ss.lighting?"-lit":""}-dir${ss.dirLightCount}${ss.packed?"-packed":""}${pT(ss)?`-sp${ss.packVariant}`:""}${ss.liquid?"-liquid":""}${ss.resting?"-rest":""}`
    }

    function Tw(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
      const Ts = function(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
        const fs = "none" !== ss.texture,
          Ts = "atlas" === ss.texture,
          ws = ss.dirLightCount > 0,
          Ds = pT(ss);
        if (ss.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${ss.dirLightCount}`);
        let Ks = 1,
          ls = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
        if (Ts) {
          ss.animated && (ls += `@group(2) @binding(${Ks++}) var<storage, read> animDataPerTex: array<f32>;\n`), ls += `@group(2) @binding(${Ks++}) var atlasSampler: sampler;\n`;
          for (let Qs = 0; Qs < ss.atlasCount; Qs++) ls += `@group(2) @binding(${Ks++}) var textureAtlas${Qs}: texture_2d_array<f32>;\n`
        } else "single" === ss.texture && (ls += `@group(2) @binding(${Ks++}) var diffuseSamplerSampler: sampler;\n`, ls += `@group(2) @binding(${Ks++}) var diffuseSampler: texture_2d<f32>;\n`);
        const Fs = function(ss) {
            const Qs = gT,
              fs = "none" !== ss.texture,
              Ts = "atlas" === ss.texture,
              ws = pT(ss),
              Ds = ss.dirLightCount > 0;
            return ss.packed ? {
              declarations: `\nstruct PackedVertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@builtin(vertex_index) vertexIndex: u32,\n}\nstruct VertexInputs {\n\tchunkSlot: u32,\n\tposition: vec3f,\n\tnormal: vec4f,\n\tcolor: vec4f,\n\t${fs?"uv: vec2f,":""}\n\t${Ts?"texAtlasIndices: f32,":""}\n\t${ss.lighting?"aPackedLightLevels: f32,":""}\n\t${ws?"blockFlagWords: vec2u,":""}\n}\n${PT}\n${oT}\n${"single"===ss.texture?"\nfn packedFaceUvOffset(r0: u32, dir: u32) -> vec2f {\n\tlet axis = dir >> 1u;\n\tlet s = 1.0 - 2.0 * f32(dir & 1u);\n\tlet x = f32(r0 & 63u);\n\tlet y = f32((r0 >> 6u) & 63u);\n\tlet z = f32((r0 >> 12u) & 63u);\n\tif (axis == 0u) {\n\t\treturn vec2f(-s * z, y + f32(((r0 >> 24u) & 63u) + 1u));\n\t}\n\tif (axis == 1u) {\n\t\treturn vec2f(-s * x, z + f32(((r0 >> 18u) & 63u) + 1u));\n\t}\n\treturn vec2f(s * x, y + f32(((r0 >> 24u) & 63u) + 1u));\n}\n":""}\n`,
              parameter: "packedInputs: PackedVertexInputs",
              decode: `\n\tvar vertexInputs: VertexInputs;\n\tlet part = chunks[packedInputs.chunkSlot];\n\tlet drawn = packedInputs.vertexIndex >> 2u;\n\tlet quad = select(drawn, drawn - part.faceCount, drawn >= part.faceEnd);\n\tlet slot = packedInputs.vertexIndex & 3u;\n\tlet r2 = quads[quad * 3u + 2u];\n\tlet dir = r2 & 7u;\n\tlet corner = slotCorner(dir, (r2 >> 11u) & 1u, slot);\n\tlet position = quadCorner(quads[quad * 3u], dir >> 1u, corner);\n\tlet face = quads[quad * 3u + 1u];\n\t// A constant shift a slot, as render-shaders' terrain.wgsl decodes it\n\tlet aoBits = r2 >> 3u;\n\tlet ao = select(select(aoBits, aoBits >> 2u, slot == 1u), select(aoBits >> 4u, aoBits >> 6u, slot == 3u), slot >= 2u) & 3u;\n\tvertexInputs.chunkSlot = packedInputs.chunkSlot;\n\tvertexInputs.position = position;\n\tvertexInputs.normal = packedNormal(dir);\n\t// Packed parts are untinted, so the colour is the AO level's, as unorm8 decodes it; its alpha no program reads\n\tvertexInputs.color = vec4f(vec3f(uniforms.aoLevels[ao]), 1.0);\n\t${fs?"vertexInputs.uv = packedUv(position, dir, corner);":""}\n\t${"single"===ss.texture?"vertexInputs.uv += packedFaceUvOffset(quads[quad * 3u], dir);":""}\n\t${Ts?"vertexInputs.texAtlasIndices = f32(face & 0xffffu);":""}\n\t${ss.lighting?"vertexInputs.aPackedLightLevels = quadSlotLight(quad, slot);":""}\n\t${ws?"vertexInputs.blockFlagWords = vec2u(face, face << 8u);":""}\n\t// An emissive fluid's face (lava; word 2's bit 20, voxel-mesher's fluid_flow.rs), lit the same on every side. This\n\t// client's fluid column has families only, so its records carry no top cut, flow or raise (bits 12-19 and 24-27)\n\t${Ds?"let fluidUnshaded = ((r2 >> 20u) & 1u) != 0u;":""}\n`
            } : {
              declarations: `\nstruct VertexInputs {\n\t@builtin(instance_index) chunkSlot: u32,\n\t@location(${Qs.position}) position: vec3f,\n\t@location(${Qs.normal}) normal: vec4f,\n\t@location(${Qs.color}) color: vec4f,\n\t${fs?`@location(${Qs.uv}) uv: vec2f,`:""}\n\t${ss.lighting?`@location(${Qs.packedLight}) aPackedLightLevels: f32,`:""}\n\t${ws?`@location(${Qs.blockFlagWords}) blockFlagWords: vec2u,`:""}\n}\n`,
              parameter: "vertexInputs: VertexInputs",
              decode: Ds ? "let fluidUnshaded = material.anim.w != 0.0;" : ""
            }
          }(ss),
          vs = `\n${ET}\n${iT}\n${VT}\n@group(1) @binding(0) var<uniform> uniforms: TerrainFrameUniforms;\n/** Per chunk part, indexed by the draw's first instance (TERRAIN_CHUNK_SLOT_WORDS words). */\nstruct TerrainChunk {\n\t/** Into the render frame. */\n\ttranslation: vec3f,\n\t/** The fade-in. */\n\tvisibility: f32,\n\t/** Quad records only: where the part's faces end in its page, in records, and how many it has. */\n\tfaceEnd: u32,\n\tfaceCount: u32,\n}\n@group(1) @binding(1) var<storage, read> chunks: array<TerrainChunk>;\n${ls}\n${eQ}\n${Fs.declarations}\nstruct Varyings {\n\t${"none"===Qs?"":"// Invariant: at 1x the scene's pass draws over the pre-pass's depth with an equal test\n\t@invariant "}@builtin(position) position: vec4f,\n\t// Centroid, as an edge pixel's centre can lie past its face and packs floor this to find the block\n\t@location(0) @interpolate(perspective, centroid) vPositionW: vec3f,\n\t@location(1) vNormalW: vec3f,\n\t@location(2) vColor: vec3f,\n\t@location(3) vFogDistance: vec3f,\n\t${ss.resting?"":"@location(4) @interpolate(flat) vVisibility: f32,"}\n\t${ws?"@location(5) vTerrainLambert: f32,":""}\n\t${fs?"@location(6) @interpolate(perspective, centroid) vMainUV1: vec2f,":""}\n\t${Ts?"@location(7) texAtlasIndex: f32,":""}\n\t${ss.lighting?"@location(8) vLightLevels: vec4f,":""}\n\t${Ds?"@location(9) @interpolate(flat) vBlockFlags: u32,":""}\n\t${Ds&&Ts?"@location(10) @interpolate(flat) vPackTexture: u32,":""}\n}\n\n${ss.resting?"":(0,XQ.v)(IT)}\n${YT}\n\n@vertex\nfn mainVertex(${Fs.parameter}) -> Varyings {\n\t${Fs.decode}\n\tvar vertexOutputs: Varyings;\n\tlet chunk = chunks[vertexInputs.chunkSlot];\n\t${Ds?`vertexOutputs.vBlockFlags = ((vertexInputs.blockFlagWords.x >> 24u) << 8u) | (vertexInputs.blockFlagWords.y >> 24u) | ${rQ.b.placed}u;`:""}\n\t${Ds&&Ts?MT("vertexInputs.texAtlasIndices").trim():""}\n\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz);\n\tvertexOutputs.vColor = vertexInputs.color.rgb;\n\tvertexOutputs.vFogDistance = (scene.view * worldPos).xyz;\n\t${ss.resting?"":"vertexOutputs.vVisibility = chunk.visibility;"}\n\t${fs?"vertexOutputs.vMainUV1 = vertexInputs.uv;":""}\n\t${Ts?function(ss){return ss?sw("vertexInputs.texAtlasIndices","vertexOutputs.texAtlasIndex = "):"vertexOutputs.texAtlasIndex = vertexInputs.texAtlasIndices;"}(ss.animated):""}\n\t${"single"===ss.texture&&ss.animated?"\n\tlet frameTick = floor(material.anim.x / material.anim.z);\n\tlet animTexIndex = frameTick - material.anim.y * floor(frameTick / material.anim.y);\n\tvertexOutputs.vMainUV1.y = (vertexOutputs.vMainUV1.y + animTexIndex) / material.anim.y;\n":""}\n\t${(0,XQ.hb)(IT)}\n\t${(0,XQ.S)(IT,ss.dirLightCount)}\n\t${ws?"vertexOutputs.vTerrainLambert = select(vertexOutputs.vTerrainLambert, 1.0, fluidUnshaded);":""}\n\treturn vertexOutputs;\n}\n\n@fragment\nfn mainFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${ss.resting?"":zT}\n\tvar baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${Ts?Qw(ss):""}\n\t${"single"===ss.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${fs?"alpha *= baseColor.a;\n\tbaseColor = vec4f(baseColor.rgb * material.emissiveAndLevel.w, baseColor.a);":""}\n\tbaseColor = vec4f(baseColor.rgb * fragmentInputs.vColor, baseColor.a);\n\t${ss.alphaTest?"if (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}\n\talpha = 1.0;":""}\n\tvar diffuseBase = vec3f(0.0);\n\t${ws?"diffuseBase += vec3f(fragmentInputs.vTerrainLambert);":""}\n\tlet ambient = material.ambientAndCutoff.xyz * uniforms.sceneAmbient;\n\tlet finalDiffuse = clamp(diffuseBase * material.vDiffuseColor.rgb + material.emissiveAndLevel.xyz + ambient, vec3f(0.0), vec3f(1.0)) * baseColor.rgb;\n\t// Nothing past here changes alpha: light, fog and a pack's light hook keep it\n\tvar color = vec4f(finalDiffuse, select(alpha, 1.0, ${yQ}));\n\t${pT(ss)?(0,XQ.ob)(Gs.e.WGSL):(0,XQ.ab)(IT)}\n\tcolor = vec4f(max(color.rgb, vec3f(0.0)), color.a);\n\tlet fog = calcFogFactor(fragmentInputs.vFogDistance);\n\tcolor = vec4f(mix(uniforms.vFogColor, color.rgb, fog), color.a);\n\treturn color;\n}\n`,
          Us = new Set;
        ss.lighting && Us.add("BLOXD_LIGHTING");
        ws && Us.add("BLOXD_TERRAIN_DIRECTIONAL");
        return gQ(vs, new Map([...Us].map((ss => [ss, !0]))))
      }(ss, fs);
      if (!pT(ss)) return Ts;
      const ws = uT(ss, Ts, sw, Qs, fs);
      return "none" === fs ? ws : `${ws}${function(ss){const Qs="none"!==ss.texture&&ss.alphaTest;return`\n@fragment\nfn prepassFragment(fragmentInputs: Varyings) -> @location(0) vec4f {\n\t${ss.resting?"":zT}\n\t${ss.alphaTest?`var baseColor = vec4f(1.0);\n\tvar alpha = material.vDiffuseColor.a;\n\t${Qs&&"atlas"===ss.texture?Qw(ss):""}\n\t${Qs&&"single"===ss.texture?"baseColor = textureSample(diffuseSampler, diffuseSamplerSampler, fragmentInputs.vMainUV1);":""}\n\t${Qs?"alpha *= baseColor.a;":""}\n\tif (alpha < material.ambientAndCutoff.w) {\n\t\tdiscard;\n\t}`:""}\n\tlet emissive = (fragmentInputs.vBlockFlags & ${rQ.b.emissive}u) != 0u;\n\treturn vec4f(normalize(fragmentInputs.vNormalW) * 0.5 + 0.5, select(0.0, 1.0, emissive));\n}\n`}(ss)}`
    }
    const ww = new Map([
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

    function Dw(ss, Qs) {
      const fs = new Map;
      let Ts = 0;
      const ws = [],
        Ds = [],
        Ks = [];
      for (const vs of Qs) {
        var ls, Fs;
        const Qs = null !== (ls = vs.type.trim().split(/\s+/).pop()) && void 0 !== ls ? ls : vs.type,
          Us = ww.get(Qs);
        if (!Us) throw new Error(`Lite: no uniform layout for ${vs.name}: ${vs.type}`);
        const Hs = null !== (Fs = vs.arraySize) && void 0 !== Fs ? Fs : 0,
          as = Hs ? 4 : Us.align;
        Ts = Math.ceil(Ts / as) * as;
        const Bs = Hs ? 4 * Math.ceil(Us.floats / 4) : Us.floats;
        if (fs.set(vs.name, {
            offset: Ts,
            floats: Us.floats,
            arraySize: Hs,
            stride: Bs
          }), Hs && Us.floats <= 2) {
          const Qs = `${ss}_${Ks.length}_strided`;
          Ds.push(`struct ${Qs} {\n\t@size(16) el: ${Us.wgsl},\n}`), Ks.push(vs.name), ws.push(`\t@align(16) ${vs.name}: array<${Qs}, ${Hs}>,`)
        } else Hs ? ws.push(`\t@align(16) ${vs.name}: array<${Us.wgsl}, ${Hs}>,`) : ws.push(`\t${vs.name}: ${Us.wgsl},`);
        Ts += Hs ? Bs * Hs : Us.floats
      }
      return {
        slots: fs,
        floats: Math.max(4, 4 * Math.ceil(Ts / 4)),
        wgsl: `${Ds.join("\n")}\nstruct ${ss} {\n${ws.join("\n")}\n}\n`,
        stridedArrays: Ks
      }
    }
    const Kw = [{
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
      lw = [{
        name: "vOpacityInfos",
        type: "vec2"
      }, {
        name: "opacityMatrix",
        type: "mat4"
      }],
      Fw = [{
        name: "vEmissiveInfos",
        type: "vec2"
      }, {
        name: "emissiveMatrix",
        type: "mat4"
      }];

    function vw(ss, Qs) {
      return `#if defined(${ss}) && ${ss}DIRECTUV == 0\nvarying v${Qs}UV: vec2f;\n#endif`
    }

    function Uw(ss, Qs, fs) {
      return `#if defined(${ss}) && ${ss}DIRECTUV == 0\nif (uniforms.v${Qs}Infos.x==0.)\n{vertexOutputs.v${Qs}UV= (uniforms.${fs}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${Qs}UV= (uniforms.${fs}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
    }

    function Hw(ss, Qs, fs) {
      return `#ifdef ${ss}\n#if ${ss}DIRECTUV == 1\n#define v${Qs}UV vMainUV1\n#elif ${ss}DIRECTUV == 2\n#define v${Qs}UV vMainUV2\n#else\nvarying v${Qs}UV: vec2f;\n#endif\nvar ${fs}SamplerSampler: sampler;\nvar ${fs}Sampler: texture_2d<f32>;\n#endif`
    }
    const aw = {
        lights: 0,
        lightStride: 12,
        fogInfos: 96,
        fogColour: 100,
        outputHeight: 103,
        animTick: 104,
        timeMs: 105
      },
      Bw = 256,
      Ow = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) @binding(0) var<uniform> frame: LiteFrameUniforms;\nstruct Mesh {\n\tworld: mat4x4f,\n\tvisibility: f32,\n}\n@group(1) @binding(1) var<uniform> mesh: Mesh;\nstruct Internals {\n\tyFactor_: f32,\n\ttextureOutputHeight_: f32,\n}\nconst internals = Internals(1.0, 0.0);\n",
      Aw = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
      Mw = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
      yw = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertexOutputs.vColor.a);\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvertexOutputs.vColor*=vertexInputs.instanceColor;\n#endif\n#endif",
      ew = "#ifdef LITE_FRONT_LAYER\nvertexOutputs.position=liteFrontLayer(vertexOutputs.position);\n#else\nvertexOutputs.position=liteWorldLayer(vertexOutputs.position);\n#endif\nreturn vertexOutputs;",
      nw = "#ifdef FOG\nfn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;\nvar fogStart: f32=frame.vFogInfos.y;\nvar fogEnd: f32=frame.vFogInfos.z;\nvar fogDensity: f32=frame.vFogInfos.w;\nvar fogDistance: f32=length(fragmentInputs.vFogDistance);\nif (3.==frame.vFogInfos.x)\n{fogCoeff=(fogEnd-fogDistance)/(fogEnd-fogStart);\n}\nelse if (1.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDensity);\n}\nelse if (2.==frame.vFogInfos.x)\n{fogCoeff=1.0/pow(2.71828,fogDistance*fogDistance*fogDensity*fogDensity);\n}\nreturn clamp(fogCoeff,0.0,1.0);\n}\n#endif",
      Nw = "const LinearEncodePowerApprox: f32=2.2;\nconst GammaEncodePowerApprox: f32=1.0/LinearEncodePowerApprox;\nfn inverseMat3(inMatrix: mat3x3f)->mat3x3f {let a00: f32=inMatrix[0][0];let a01: f32=inMatrix[0][1];let a02: f32=inMatrix[0][2];let a10: f32=inMatrix[1][0];let a11: f32=inMatrix[1][1];let a12: f32=inMatrix[1][2];let a20: f32=inMatrix[2][0];let a21: f32=inMatrix[2][1];let a22: f32=inMatrix[2][2];let b01: f32=a22*a11-a12*a21;let b11: f32=-a22*a10+a12*a20;let b21: f32=a21*a10-a11*a20;let det: f32=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,\nb11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,\nb21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}\nfn toLinearSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(LinearEncodePowerApprox));}\nfn toGammaSpaceVec3(color: vec3f)->vec3f {return pow(color,vec3f(GammaEncodePowerApprox));}\nfn fromRGBD(rgbd: vec4<f32>)->vec3f {let rgb=toLinearSpaceVec3(rgbd.rgb);return rgb/rgbd.a;}",
      Gw = `\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#ifdef UV2\nattribute uv2: vec2f;\n#endif\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Aw}\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nvarying vDiffuseUV: vec2f;\n#endif\n${vw("OPACITY","Opacity")}\n${vw("EMISSIVE","Emissive")}\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\n${Nw}\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvar positionUpdated: vec3f=vertexInputs.position;\n#ifdef NORMAL\nvar normalUpdated: vec3f=vertexInputs.normal;\n#endif\n#ifdef UV1\nvar uvUpdated: vec2f=vertexInputs.uv;\n#endif\n#ifdef UV2\nvar uv2Updated: vec2f=vertexInputs.uv2;\n#endif\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n#ifdef REFLECTIONMAP_SKYBOX\nvertexOutputs.vPositionUVW=positionUpdated;\n#endif\n#define CUSTOM_VERTEX_UPDATE_POSITION\n#define CUSTOM_VERTEX_UPDATE_NORMAL\n${Mw}\nvar worldPos: vec4f=finalWorld*vec4f(positionUpdated,1.0);\n#ifdef NORMAL\nvar normalWorld: mat3x3f= mat3x3f(finalWorld[0].xyz,finalWorld[1].xyz,finalWorld[2].xyz);\n#if defined(INSTANCES) && defined(THIN_INSTANCES)\nvertexOutputs.vNormalW=normalUpdated/ vec3f(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vertexOutputs.vNormalW=normalize(normalWorld*vertexOutputs.vNormalW);\n#else\n#ifdef NONUNIFORMSCALING\nnormalWorld=transpose(inverseMat3(normalWorld));\n#endif\nvertexOutputs.vNormalW=normalize(normalWorld*normalUpdated);\n#endif\n#endif\n#define CUSTOM_VERTEX_UPDATE_WORLDPOS\nvertexOutputs.position=scene.viewProjection*worldPos;\nvertexOutputs.vPositionW= worldPos.xyz;\n#ifndef UV1\nvar uvUpdated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV1\nvertexOutputs.vMainUV1=uvUpdated;\n#endif\n#ifndef UV2\nvar uv2Updated: vec2f=vec2f(0.,0.);\n#endif\n#ifdef MAINUV2\nvertexOutputs.vMainUV2=uv2Updated;\n#endif\n#if defined(DIFFUSE) && DIFFUSEDIRECTUV == 0\nif (uniforms.vDiffuseInfos.x==0.)\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.vDiffuseUV= (uniforms.diffuseMatrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif\n${Uw("OPACITY","Opacity","opacity")}\n${Uw("EMISSIVE","Emissive","emissive")}\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${yw}\n#define CUSTOM_VERTEX_MAIN_END\n${ew}\n}\n`;
    const jw = `\n#ifdef MAINUV1\nvarying vMainUV1: vec2f;\n#endif\n#ifdef MAINUV2\nvarying vMainUV2: vec2f;\n#endif\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n#ifdef DIFFUSE\n#if DIFFUSEDIRECTUV == 1\n#define vDiffuseUV vMainUV1\n#elif DIFFUSEDIRECTUV == 2\n#define vDiffuseUV vMainUV2\n#else\nvarying vDiffuseUV: vec2f;\n#endif\nvar diffuseSamplerSampler: sampler;\nvar diffuseSampler: texture_2d<f32>;\n#endif\n${Hw("OPACITY","Opacity","opacity")}\n${Hw("EMISSIVE","Emissive","emissive")}\nstruct lightingInfo\n{diffuse: vec3f,\n};\nfn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->lightingInfo {var result: lightingInfo;\nvar lightVectorW: vec3f;\nvar attenuation: f32=1.0;\nif (lightData.w==0.)\n{var direction: vec3f=lightData.xyz-fragmentInputs.vPositionW;\nattenuation=max(0.,1.0-length(direction)/range);\nlightVectorW=normalize(direction);\n}\nelse\n{lightVectorW=normalize(-lightData.xyz);\n}\nvar ndl: f32=max(0.,dot(vNormal,lightVectorW));\nresult.diffuse=ndl*diffuseColor*attenuation;\nreturn result;\n}\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);\n}\n#ifdef REFLECTION\nvar reflectionCubeSamplerSampler: sampler;var reflectionCubeSampler: texture_cube<f32>;\n#ifdef REFLECTIONMAP_SKYBOX\nvarying vPositionUVW: vec3f;\n#endif\nfn computeSkyBoxCoords(positionW: vec3f,reflectionMatrix: mat4x4f)->vec3f\n{return (reflectionMatrix* vec4f(positionW,1.)).xyz;}\nfn computeReflectionCoords(worldPos: vec4f,worldNormal: vec3f)->vec3f\n{\n#ifdef REFLECTIONMAP_SKYBOX\nreturn computeSkyBoxCoords(fragmentInputs.vPositionUVW,uniforms.reflectionMatrix);\n#else\nreturn vec3f(0.);\n#endif\n}\n#endif\n${Nw}\n${nw}\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#define CUSTOM_FRAGMENT_MAIN_BEGIN\nvar viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-fragmentInputs.vPositionW);var baseColor: vec4f= vec4f(1.,1.,1.,1.);var diffuseColor: vec3f=uniforms.vDiffuseColor.rgb;var alpha: f32=uniforms.vDiffuseColor.a;\n#ifdef NORMAL\nvar normalW: vec3f=normalize(fragmentInputs.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)));\nnormalW=select(-normalW,normalW,dot(normalW,viewDirectionW)>=0.0);\n#endif\n#ifdef TWOSIDEDLIGHTING\nnormalW=select(-normalW,normalW,fragmentInputs.frontFacing);\n#endif\nvar uvOffset: vec2f= vec2f(0.0,0.0);\n#ifdef DIFFUSE\nbaseColor=TEXRD(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vDiffuseUV+uvOffset);\n#if defined(ALPHATEST) && !defined(ALPHATEST_AFTERALLALPHACOMPUTATIONS)\nif (baseColor.a<uniforms.alphaCutOff) {discard;}\n#endif\n#ifdef ALPHAFROMDIFFUSE\nalpha*=baseColor.a;\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_ALPHA\nbaseColor=vec4f(baseColor.rgb*uniforms.vDiffuseInfos.y,baseColor.a);\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nbaseColor=vec4f(baseColor.rgb*fragmentInputs.vColor.rgb,baseColor.a);\n#endif\n#define CUSTOM_FRAGMENT_UPDATE_DIFFUSE\nvar baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n#define CUSTOM_FRAGMENT_BEFORE_LIGHTS\nvar glossiness: f32=uniforms.vSpecularColor.a;var specularColor: vec3f=uniforms.vSpecularColor.rgb;\nvar diffuseBase: vec3f= vec3f(0.,0.,0.);var info: lightingInfo;\nvar shadow: f32=1.;var aggShadow: f32=0.;var numLights: f32=0.;\n${Array.from({length:4},((ss,Qs)=>function(ss){const Qs=`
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
      Qs
    }.vLightDiffuse;\
    n #define CUSTOM_LIGHT$ {
      ss
    }
    _COLOR\ ninfo = computeLighting(viewDirectionW, normalW, $ {
      Qs
    }.vLightData, diffuse$ {
      ss
    }.rgb, $ {
      Qs
    }.vLightSpecular.rgb, diffuse$ {
      ss
    }.a, glossiness);\
    nshadow = 1.;\
    naggShadow += shadow;\
    nnumLights += 1.0;\
    ndiffuseBase += info.diffuse * shadow;\
    n #endif`}(Qs))).join("\n")}\naggShadow=aggShadow/numLights;var refractionColor: vec4f= vec4f(0.,0.,0.,1.);\nvar reflectionColor: vec4f= vec4f(0.,0.,0.,1.);\n#ifdef REFLECTION\nvar vReflectionUVW: vec3f=computeReflectionCoords( vec4f(fragmentInputs.vPositionW,1.0),normalW);\n#ifdef REFLECTIONMAP_OPPOSITEZ\nvReflectionUVW=vec3f(vReflectionUVW.x,vReflectionUVW.y,vReflectionUVW.z*-1.0);\n#endif\n#ifdef ROUGHNESS\nvar bias: f32=uniforms.vReflectionInfos.y;\nreflectionColor=textureSampleLevel(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW,bias);\n#else\nreflectionColor=textureSample(reflectionCubeSampler,reflectionCubeSamplerSampler,vReflectionUVW);\n#endif\n#ifdef LITE_REFLECTION_LUMINANCE\nreflectionColor=vec4f(reflectionColor.rrr,1.0);\n#endif\n#ifdef RGBDREFLECTION\nreflectionColor=vec4f(fromRGBD(reflectionColor),reflectionColor.a);\n#endif\n#ifdef IS_REFLECTION_LINEAR\nreflectionColor=vec4f(toGammaSpaceVec3(reflectionColor.rgb),reflectionColor.a);\n#endif\nreflectionColor=vec4f(reflectionColor.rgb*uniforms.vReflectionInfos.x,reflectionColor.a);\n#endif\n#ifdef OPACITY\nvar opacityMap: vec4f=TEXRD(opacitySampler,opacitySamplerSampler,fragmentInputs.vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap=vec4f(opacityMap.rgb* vec3f(0.3,0.59,0.11),opacityMap.a);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* uniforms.vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*uniforms.vOpacityInfos.y;\n#endif\n#endif\n#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nalpha*=fragmentInputs.vColor.a;\n#endif\n#ifdef ALPHATEST\n#ifdef ALPHATEST_AFTERALLALPHACOMPUTATIONS\nif (alpha<uniforms.alphaCutOff) {discard;}\n#endif\n#ifndef ALPHABLEND\nalpha=1.0;\n#endif\n#endif\nvar emissiveColor: vec3f=uniforms.vEmissiveColor;\n#ifdef EMISSIVE\nemissiveColor+=TEXRD(emissiveSampler,emissiveSamplerSampler,fragmentInputs.vEmissiveUV+uvOffset).rgb*uniforms.vEmissiveInfos.y;\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\n#ifdef LINKEMISSIVEWITHDIFFUSE\nvar finalDiffuse: vec3f=clamp((diffuseBase+emissiveColor)*diffuseColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#else\nvar finalDiffuse: vec3f=clamp(diffuseBase*diffuseColor+emissiveColor+uniforms.vAmbientColor,vec3f(0.0),vec3f(1.0))*baseColor.rgb;\n#endif\n#endif\nvar finalSpecular: vec3f= vec3f(0.0);\n#ifdef REFLECTIONOVERALPHA\nalpha=clamp(alpha+dot(reflectionColor.rgb, vec3f(0.3,0.59,0.11)),0.0,1.0);\n#endif\n#ifdef EMISSIVEASILLUMINATION\nvar color: vec4f= vec4f(clamp(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+emissiveColor+refractionColor.rgb,vec3f(0.0),vec3f(1.0)),alpha);\n#else\nvar color: vec4f= vec4f(finalDiffuse*baseAmbientColor+finalSpecular+reflectionColor.rgb+refractionColor.rgb,alpha);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FOG\ncolor=vec4f(max(color.rgb,vec3f(0.)),color.a);\n#ifdef FOG\nvar fog: f32=CalcFogFactor();\ncolor= vec4f(mix(frame.vFogColor,color.rgb,fog),color.a);\n#endif\ncolor=vec4f(color.rgb,color.a*mesh.visibility);\n#ifdef PREMULTIPLYALPHA\ncolor=vec4f(color.rgb*color.a, color.a);\n#endif\n#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR\nfragmentOutputs.color=color;\n#define CUSTOM_FRAGMENT_MAIN_END\nreturn fragmentOutputs;\n}\n`, Cw = /^([gimus]+)!/, kw = new Set;

    function hw(ss) {
      kw.has(ss) || (kw.add(ss), console.warn(`Lite: no place for plugin code at ${ss} in the standard shader: it is left out`))
    }

    function Zw(ss, Qs) {
      let fs = ss;
      const Ts = new Map;
      for (const [Ds, Ks] of Qs) {
        var ws;
        Ts.set(Ds, `${null!==(ws=Ts.get(Ds))&&void 0!==ws?ws:""}${Ks}\n`)
      }
      for (const [Ds, Ks] of Ts) {
        if (!Ds.startsWith("!")) {
          const ss = `#define ${Ds}`;
          if (!fs.includes(ss)) {
            hw(Ds);
            continue
          }
          fs = fs.replace(ss, (() => `\n${Ks}\n${ss}`));
          continue
        }
        let ss = Ds.substring(1),
          Qs = "g";
        if (ss.startsWith("!")) Qs = "", ss = ss.substring(1);
        else {
          const fs = Cw.exec(ss);
          fs && (Qs = fs[1], ss = ss.substring(Qs.length + 1))
        }
        const Ts = new RegExp(ss, Qs.includes("g") ? Qs : `${Qs}g`);
        let ws = Ts.exec(fs);
        for (ws || hw(Ds); ws;) {
          const ss = ws,
            Qs = Ks.replace(/\$(\d+)/g, ((Qs, fs) => Number(fs) < ss.length ? ss[Number(fs)] : ""));
          fs = fs.substring(0, ss.index) + Qs + fs.substring(ss.index + ss[0].length), Ts.lastIndex = ss.index + Qs.length, ws = Ts.exec(fs)
        }
      }
      return fs
    }
    const Lw = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
      dw = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
      tw = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;

    function Jw(ss) {
      const Qs = {
        attributes: [],
        varyings: [],
        uniforms: [],
        textures: [],
        samplers: new Set,
        body: ""
      };
      let fs = ss.replace(Lw, ((ss, fs, Ts, ws, Ds, Ks) => ("attribute" === fs ? Qs.attributes.push({
        name: Ds,
        type: Ks
      }) : void 0 === fs ? Qs.varyings.push({
        name: Ds,
        type: Ks,
        interpolation: uw(Ks, Ts, ws)
      }) : Qs.uniforms.push({
        name: Ds,
        type: rw(Ks)
      }), "")));
      return fs = fs.replace(dw, ((ss, fs) => (Qs.samplers.add(fs), ""))), fs = fs.replace(tw, ((ss, fs, Ts) => (Qs.textures.push({
        name: fs,
        type: Ts
      }), ""))), Qs.body = fs, Qs
    }

    function rw(ss) {
      const Qs = ss.replace(/\s+/g, "").replace("vec2<f32>", "vec2f").replace("vec3<f32>", "vec3f").replace("vec4<f32>", "vec4f").replace("mat4x4<f32>", "mat4x4f"),
        fs = new Map([
          ["f32", "float"],
          ["vec2f", "vec2"],
          ["vec3f", "vec3"],
          ["vec4f", "vec4"],
          ["mat4x4f", "mat4"]
        ]).get(Qs);
      if (!fs) throw new Error(`Lite: unsupported uniform type ${ss}`);
      return fs
    }

    function uw(ss, Qs, fs) {
      return void 0 === Qs && void 0 === fs ? /^(u32|i32|vec\du|vec\di|vec\d<[ui]32>)$/.test(ss.replace(/\s+/g, "")) ? "@interpolate(flat) " : "" : "flat" === Qs ? "@interpolate(flat) " : `@interpolate(${null!==Qs&&void 0!==Qs?Qs:"perspective"}, ${null!==fs&&void 0!==fs?fs:"center"}) `
    }

    function Iw(ss) {
      return mw({
        defines: ss.defines,
        vertex: Zw(Gw, ss.vertexCode),
        fragment: Zw(jw, ss.fragmentCode),
        members: [...Kw, ...ss.defines.has("OPACITY") ? lw : [], ...ss.defines.has("EMISSIVE") ? Fw : [], ...ss.pluginUniforms],
        structName: "StandardUniforms"
      })
    }

    function pw(ss) {
      const Qs = ss.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
      if (Qs === ss) throw new Error("Lite: fragment main has no return");
      return Qs
    }
    const xw = `\nattribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n${Aw}\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\nvertexInputs = input;\n#ifdef VERTEXCOLOR\nvar colorUpdated: vec4f=vertexInputs.color;\n#endif\n${Mw}\nvar worldPos: vec4f=finalWorld*vec4f(vertexInputs.position,1.0);\nvertexOutputs.position=scene.viewProjection*worldPos;\n#ifdef FOG\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#endif\n${yw}\n${ew}\n}\n`,
      qw = `\nuniform color: vec4f;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvarying vColor: vec4f;\n#endif\n#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n${nw}\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {\nfragmentInputs = input;\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvar color: vec4f=fragmentInputs.vColor;\n#else\nvar color: vec4f=uniforms.color;\n#endif\n#ifdef FOG\ncolor=vec4f(mix(frame.vFogColor,color.rgb,CalcFogFactor()),color.a);\n#endif\nfragmentOutputs.color=color;\nreturn fragmentOutputs;\n}\n`;

    function mw(ss) {
      const Qs = ss.defines,
        fs = Jw(gQ(ss.vertex, Qs)),
        Ts = Jw(gQ(ss.fragment, Qs)),
        ws = new Map;
      for (const ns of [...fs.varyings, ...Ts.varyings]) ws.has(ns.name) || ws.set(ns.name, ns);
      const Ds = [...ws.values()].map(((ss, Qs) => `\t@location(${Qs}) ${ss.interpolation}${ss.name}: ${ss.type},`)),
        Ks = [...ss.members];
      for (const ns of [...fs.uniforms, ...Ts.uniforms]) Ks.some((ss => ss.name === ns.name)) || Ks.push(ns);
      const ls = Dw(ss.structName, Ks),
        Fs = [],
        vs = [];
      let Us = 1;
      const Hs = new Set;
      for (const ns of [...fs.textures, ...Ts.textures]) {
        if (Hs.has(ns.name)) continue;
        Hs.add(ns.name);
        const ss = `${ns.name}Sampler`,
          Qs = Us++,
          fs = Us++,
          Ts = ns.type.startsWith("texture_2d_array") ? "2d-array" : ns.type.startsWith("texture_cube") ? "cube" : "2d";
        Fs.push({
          name: ns.name,
          binding: Qs,
          samplerBinding: fs,
          dimension: Ts
        }), vs.push(`@group(2) @binding(${Qs}) var ${ns.name}: ${ns.type};`), vs.push(`@group(2) @binding(${fs}) var ${ss}: sampler;`)
      }
      for (const ns of [...fs.samplers, ...Ts.samplers])
        if (!Hs.has(ns.replace(/Sampler$/, ""))) throw new Error(`Lite: sampler ${ns} has no texture`);
      const as = [ET, Ow, ls.wgsl, `@group(2) @binding(0) var<uniform> uniforms: ${ss.structName};`, ...vs].join("\n"),
        Bs = fs.attributes,
        Os = ["struct VertexInputs {", "\t@builtin(vertex_index) vertexIndex: u32,", "\t@builtin(instance_index) instanceIndex: u32,", ...fs.attributes.map(((ss, Qs) => `\t@location(${Qs}) ${ss.name}: ${ss.type},`)), "}", "var<private> vertexInputs: VertexInputs;"].join("\n"),
        As = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...Ds, "}", "var<private> vertexOutputs: FragmentInputs;"].join("\n"),
        Ms = ["struct FragmentInputs {", "\t@builtin(position) position: vec4f,", ...Ts.body.includes("fragmentInputs.frontFacing") ? ["\t@builtin(front_facing) frontFacing: bool,"] : [], ...Ds, "}", "var<private> fragmentInputs: FragmentInputs;", "struct FragmentOutputs {", "\t@location(0) color: vec4f,", "}", "var<private> fragmentOutputs: FragmentOutputs;", eQ, "fn canvasOutputs() -> FragmentOutputs {", `\tif (${yQ}) {`, "\t\tfragmentOutputs.color.a = 1.0;", "\t}", "\treturn fragmentOutputs;", "}"].join("\n"),
        ys = ss => {
          for (const Qs of ls.stridedArrays) ss = ss.replace(new RegExp(`\\b${Qs}\\s*\\[(.*?)\\]`, "g"), `${Qs}[$1].el`);
          return ss
        };
      return {
        vertex: `${as}\n${Os}\n${As}\n${ys(fs.body)}`,
        fragment: `diagnostic(off, derivative_uniformity);\n${as}\n${Ms}\n${pw((es=ys(Ts.body),es.includes("fragmentInputs.position")?es.replace("fragmentInputs = input;","fragmentInputs = input;\nfragmentInputs.position.y = frame.outputHeight - fragmentInputs.position.y;"):es))}`,
        attributes: Bs,
        material: ls,
        textures: Fs
      };
      var es
    }
    const iw = [6, 4, 5, 7, 6, 5, 0, 2, 3, 1, 0, 3, 5, 1, 3, 7, 5, 3, 0, 4, 6, 2, 0, 6, 3, 2, 6, 7, 3, 6, 0, 1, 5, 4, 0, 5],
      Vw = ss => ({
        name: ss,
        type: "vec3"
      }),
      Ew = ss => ({
        name: ss,
        type: "float"
      }),
      zw = Dw("EarthSkyUniforms", [Vw("viewFrom"), Ew("exposureScale"), Vw("zenithOffset"), Ew("fogOn"), Vw("up"), Ew("ditherOn"), Vw("sun"), Ew("turbidity"), Vw("tint"), Ew("rayleigh"), Vw("sunDir"), Ew("mieStrength"), Vw("inScatterR"), Ew("mieFocus"), Vw("inScatterM"), Ew("sunE"), Vw("extinctionBeta"), Ew("sunsetMix"), Ew("mieScale"), Ew("mieBase"), Ew("mieSlope"), Ew("sunDiscE"), Ew("exposure")]),
      Yw = `${ET}\n${Ow}\n${zw.wgsl}\n@group(2) @binding(0) var<uniform> sky: EarthSkyUniforms;\nstruct EarthSkyVarying {\n\t@builtin(position) position: vec4f,\n\t@location(0) worldPosition: vec3f,\n\t@location(1) fogDistance: vec3f,\n\t@location(2) tint: vec3f,\n}\n`,
      gw = `\n@vertex\nfn main(@builtin(vertex_index) index: u32) -> EarthSkyVarying {\n\tlet corners = array<u32, 36>(${iw.join(", ")});\n\tlet corner = corners[index];\n\tlet position = vec3f(f32(corner & 1u), f32((corner >> 1u) & 1u), f32(corner >> 2u)) - 0.5;\n\tvar out: EarthSkyVarying;\n\tout.position = liteWorldLayer(scene.viewProjection * mesh.world * vec4f(position, 1.0));\n\tlet worldPosition = mesh.world * vec4f(position, 1.0);\n\tout.worldPosition = worldPosition.xyz;\n\tout.fogDistance = (scene.view * worldPosition).xyz;\n\tout.tint = sky.tint;\n\treturn out;\n}\n`,
      bw = `\n${eQ}\nconst PI: f32 = 3.141592653589793238462643383279502884197169;\nconst SUN_DISC_COS: f32 = 0.999956676946448443553574619906976478926848692873900859324;\n${Object.entries(VQ).map((ss=>{let[Qs,fs]=ss;return`const TONE_${Qs}: f32 = ${fs};`})).join(" ")}\n\n// The rest of main's prelude, as it was, for sky pack overrides that use it; the default calls none of it\nconst WAVELENGTHS: vec3f = vec3f(680E-9, 550E-9, 450E-9);\nconst MIE_K: vec3f = vec3f(0.686, 0.678, 0.666);\nconst MIE_V: f32 = 4.0;\nconst RAYLEIGH_ZENITH_LENGTH: f32 = 8.4E3;\nconst MIE_ZENITH_LENGTH: f32 = 1.25E3;\nconst SUN_INTENSITY: f32 = 1000.0;\nconst SUN_CUTOFF: f32 = PI / 1.95;\nconst SUN_STEEPNESS: f32 = 1.5;\nconst TONE_WHITE: f32 = 1000.0;\n\nfn rayleighBeta() -> vec3f { return vec3f(0.0005) / vec3f(94, 40, 18); }\n\nfn rayleighPhase(cosTheta: f32) -> f32 { return (3.0 / (16.0 * PI)) * (1.0 + pow(cosTheta, 2.0)); }\n\nfn mieBeta(wavelengths: vec3f, k: vec3f, turbidity: f32) -> vec3f {\n\tvar c: f32 = (0.2 * turbidity) * 10E-18;\n\treturn 0.434 * c * PI * pow((2.0 * PI) / wavelengths, vec3f(MIE_V - 2.0)) * k;\n}\n\nfn henyeyGreenstein(cosTheta: f32, g: f32) -> f32 {\n\treturn (1.0 / (4.0 * PI)) * ((1.0 - pow(g, 2.0)) / pow(1.0 - 2.0 * g * cosTheta + pow(g, 2.0), 1.5));\n}\n\nfn sunIntensity(zenithAngleCos: f32) -> f32 {\n\treturn SUN_INTENSITY * max(0.0, 1.0 - exp((-(SUN_CUTOFF - acos(zenithAngleCos)) / SUN_STEEPNESS)));\n}\n\n// A sky shader pack can replace earthSkyRadiance (the scattering, over EarthSkyInput) or earthSkyColour (the tonemap) by\n// name. The prelude, EarthSkyInput and both signatures are main's, so a pack written against main compiles unchanged.\nstruct EarthSkyInput {\n\tview: vec3f, zenithView: vec3f, sun: vec3f, up: vec3f,\n\tturbidity: f32, rayleigh: f32, mieStrength: f32, mieFocus: f32,\n}\n\nfn filmic(x: vec3f) -> vec3f {\n\treturn ((x * (TONE_A * x + TONE_C * TONE_B) + TONE_D * TONE_E) / (x * (TONE_A * x + TONE_B) + TONE_D * TONE_F)) - TONE_E / TONE_F;\n}\n\n// The default reads input's view, zenithView and up, and the terms the CPU precomputes from the frame's uniforms\n// (earthSkyDerived.ts) straight from sky: they already include input's sun, turbidity, rayleigh, mieStrength and mieFocus.\nfn earthSkyRadiance(input: EarthSkyInput) -> vec3f {\n\t// cos(acos(x)) is x: the Rayleigh and Mie optical lengths share this denominator\n\tlet cosZenith = max(0.0, dot(input.up, input.zenithView));\n\tlet zenithAngle = acos(cosZenith);\n\tlet opticalLength = 1.0 / (cosZenith + 0.15 * pow(93.885 - ((zenithAngle * 180.0) / PI), -1.253));\n\tlet extinction = exp(-sky.extinctionBeta * opticalLength);\n\tlet cosTheta = dot(input.view, sky.sunDir);\n\tlet rCos = cosTheta * 0.5 + 0.5;\n\tlet rPhase = (3.0 / (16.0 * PI)) * (1.0 + rCos * rCos);\n\tlet mBase = sky.mieBase - sky.mieSlope * cosTheta;\n\tlet mPhase = sky.mieScale * inverseSqrt(mBase) / mBase;\n\tlet scattered = sky.inScatterR * rPhase + sky.inScatterM * mPhase;\n\tlet lit = scattered * (1.0 - extinction);\n\tlet inScattered = lit * sqrt(lit) * mix(vec3f(1.0), sqrt(scattered * extinction), vec3f(sky.sunsetMix));\n\tlet sunDisc = smoothstep(SUN_DISC_COS, SUN_DISC_COS + 0.00002, cosTheta);\n\tlet night = (0.1 + sky.sunDiscE * sunDisc) * extinction;\n\treturn (inScattered + night) * 0.04 + vec3f(0.0, 0.001, 0.0025) * 0.3;\n}\n\n// The contract for overrides: exposure is SkyMaterial's luminance (main passes sky.exposure), as Babylon's tonemap reads it.\n// The default tonemaps with the frame's precomputed sky.exposureScale, its log2(2 / exposure^4), written together with it.\nfn earthSkyColour(radiance: vec3f, exposure: f32) -> vec3f {\n\treturn filmic(sky.exposureScale * radiance) * ${EQ};\n}\n\nfn ditherOffset(seed: vec2f, variance: f32) -> f32 {\n\tlet rand: f32 = fract(sin(dot(seed.xy, vec2f(12.9898, 78.233))) * 43758.5453);\n\tlet normVariance: f32 = variance / 255.0;\n\treturn mix(-normVariance, normVariance, rand);\n}\n\nfn fogFactor(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = frame.vFogInfos.y;\n\tlet fogEnd = frame.vFogInfos.z;\n\tlet fogDensity = frame.vFogInfos.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if (1.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * fogDensity);\n\t} else if (2.0 == frame.vFogInfos.x) {\n\t\tfogCoeff = 1.0 / pow(2.71828, dist * dist * fogDensity * fogDensity);\n\t}\n\treturn clamp(fogCoeff, 0.0, 1.0);\n}\n\n@fragment\nfn main(input: EarthSkyVarying) -> @location(0) vec4f {\n\tlet toSky = input.worldPosition - sky.viewFrom;\n\tlet radiance = earthSkyRadiance(EarthSkyInput(normalize(toSky), normalize(toSky + sky.zenithOffset), sky.sun, sky.up, sky.turbidity, sky.rayleigh, sky.mieStrength, sky.mieFocus));\n\t// Parity: off, the dither and fog branches are skipped, as Babylon leaves them out with its defines; the dither reads the WebGL frag coord, as in Babylon\n\tvar dither = 0.0;\n\tif (sky.ditherOn != 0.0) { dither = ditherOffset(vec2f(input.position.x, frame.outputHeight - input.position.y), 0.5); }\n\tvar colour = clamp(vec4f(earthSkyColour(radiance, sky.exposure) * input.tint + dither, 1.0), vec4f(0.0), vec4f(1.0));\n\tif (sky.fogOn != 0.0) { colour = vec4f(mix(frame.vFogColor, colour.rgb, fogFactor(input.fogDistance)), colour.a); }\n\t// The canvas's alpha on the unblended pipeline it draws in (canvasFragment)\n\tif (${yQ}) { colour.a = 1.0; }\n\treturn colour;\n}\n`;
    var Ww = fs(39044);
    const Xw = new Ww.rO,
      Rw = new Ww.rO,
      Pw = new Ww.Quaternion,
      ow = new Float64Array(3),
      Sw = new class {
        constructor() {
          this.sunDir = new Float64Array(3), this.sunE = 0, this.inScatterR = new Float64Array(3), this.inScatterM = new Float64Array(3), this.extinctionBeta = new Float64Array(3), this.sunsetMix = 0, this.sunDiscE = 0, this.mieScale = 0, this.mieBase = 0, this.mieSlope = 0
        }
      },
      sD = new Float64Array(16);

    function QD(ss, Qs, fs) {
      const Ts = fs.worldMatrix;
      var ws;
      ss.updateFloat3("viewFrom", Ts[12], Ts[13], Ts[14]), ss.updateFloatsFrom("zenithOffset", Qs.cameraOffset, 0, 3), ss.updateFloatsFrom("up", Qs.up, 0, 3), Qs.luminance > 0 && (ss.updateFloat("exposure", Qs.luminance), ss.updateFloat("exposureScale", (ws = Qs.luminance, Math.log2(2 / Math.pow(ws, 4))))), ss.updateFloat("turbidity", Qs.turbidity), ss.updateFloat("rayleigh", Qs.rayleigh), ss.updateFloat("mieStrength", Qs.mieCoefficient), ss.updateFloat("mieFocus", Qs.mieDirectionalG), ss.updateFloatsFrom("tint", Qs.tint, 0, 3), ss.updateFloat("fogOn", Qs.fog && fs.fogEnabled && 0 !== fs.fogMode ? 1 : 0), ss.updateFloat("ditherOn", Qs.dithering ? 1 : 0);
      const Ds = Qs.sunPosition;
      if (Xw.set(Ds[0], Ds[1], Ds[2]), !Qs.useSunPosition) {
        const ss = Math.PI * (Qs.inclination - .5),
          fs = 2 * Math.PI * (Qs.azimuth - .5);
        Xw.set(Qs.distance * Math.cos(fs) * Math.cos(ss), Qs.distance * Math.sin(-ss), Qs.distance * Math.sin(fs) * Math.cos(ss)), Ww.Quaternion.FromUnitVectorsToRef(Ww.rO.UpReadOnly, Rw.set(Qs.up[0], Qs.up[1], Qs.up[2]), Pw), Xw.rotateByQuaternionToRef(Pw, Xw)
      }
      ss.updateVector3("sun", Xw), ow[0] = Xw.x, ow[1] = Xw.y, ow[2] = Xw.z;
      const Ks = iQ(Qs, ow, Sw);
      ss.updateFloatsFrom("sunDir", Ks.sunDir, 0, 3), ss.updateFloat("sunE", Ks.sunE), ss.updateFloatsFrom("inScatterR", Ks.inScatterR, 0, 3), ss.updateFloatsFrom("inScatterM", Ks.inScatterM, 0, 3), ss.updateFloatsFrom("extinctionBeta", Ks.extinctionBeta, 0, 3), ss.updateFloat("sunsetMix", Ks.sunsetMix), ss.updateFloat("sunDiscE", Ks.sunDiscE), ss.updateFloat("mieScale", Ks.mieScale), ss.updateFloat("mieBase", Ks.mieBase), ss.updateFloat("mieSlope", Ks.mieSlope)
    }

    function fD(ss, Qs) {
      const fs = sD;
      fs[0] = Qs.far, fs[5] = Qs.far, fs[10] = Qs.far, fs[15] = 1;
      const Ts = ss.infiniteDistance;
      for (let ws = 0; ws < 3; ws++) fs[12 + ws] = ss.position[ws] + (Ts ? Qs.worldMatrix[12 + ws] : 0);
      return sD
    }
    class TD {
      constructor() {
        this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
      }
      reset() {
        this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
      }
      bind(ss, Qs, fs, Ts, ws) {
        fs !== this.pipeline && (ss.setPipeline(fs), this.pipeline = fs), ss.setBindGroup(1, Ts, [ws]);
        const Ds = Qs.material.bindGroup;
        Ds !== this.materialGroup && (ss.setBindGroup(2, Ds), this.materialGroup = Ds);
        const Ks = Qs.program.packGroup;
        Ks && Ks !== this.packGroup && (ss.setBindGroup(oQ.f, Ks), this.packGroup = Ks);
        const {
          vertexBuffers: ls,
          vertexOffsets: Fs
        } = this;
        for (let vs = 0; vs < Qs.vertexBuffers.length; vs++) ls[vs] === Qs.vertexBuffers[vs] && Fs[vs] === Qs.vertexOffsets[vs] || (ss.setVertexBuffer(vs, Qs.vertexBuffers[vs], Qs.vertexOffsets[vs]), ls[vs] = Qs.vertexBuffers[vs], Fs[vs] = Qs.vertexOffsets[vs]);
        Qs.indexBuffer && Qs.indexBuffer !== this.indexBuffer && (ss.setIndexBuffer(Qs.indexBuffer, Qs.indexFormat), this.indexBuffer = Qs.indexBuffer)
      }
    }
    class wD {
      constructor(ss, Qs, fs, Ts) {
        this.modelMeshes = ss, this.eQs = Qs, this.maker = fs, this.warnOnce = Ts, this.skyDraws = [], this.opaqueDraws = [], this.transparentDraws = [], this.frontDraws = [], this.warnIfNotDrawn = (ss, Qs) => {
          (Qs < -1 || Qs > 1) && this.warnOnce(`group:${Qs}`, `rendering group ${Qs} is not drawn`)
        }
      }
      clear() {
        this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
      }
      collect(ss) {
        this.collectGroup(ss, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(ss, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(ss, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.eQs.forEachGroup(this.warnIfNotDrawn), this.opaqueDraws.sort(DD), this.transparentDraws.sort(KD)
      }
      collectGroup(ss, Qs, fs, Ts, ws) {
        const Ds = this.modelMeshes.group(Qs),
          Ks = this.eQs.group(Qs),
          ls = 0 === Qs ? null === Ks || void 0 === Ks ? void 0 : Ks.opaque : void 0;
        this.collectList(ss, null === Ds || void 0 === Ds ? void 0 : Ds.opaque, ls || null === Ks || void 0 === Ks ? void 0 : Ks.opaque, Qs, !1, fs, ws), ls && (this.eQs.drawn += this.maker.bundleDraws(ss, ls, Qs)), this.collectList(ss, null === Ds || void 0 === Ds ? void 0 : Ds.alphaTest, void 0, Qs, !1, fs, ws), this.collectList(ss, null === Ds || void 0 === Ds ? void 0 : Ds.transparent, null === Ks || void 0 === Ks ? void 0 : Ks.transparent, Qs, !0, Ts, ws)
      }
      collectList(ss, Qs, fs, Ts, ws, Ds, Ks) {
        var ls;
        const Fs = Ds.length;
        Qs && this.maker.pushDraws(ss, Qs.units, Qs.units.length, Ts, ws, Ds, Qs.rows), fs && (this.eQs.drawn += this.maker.pushDraws(ss, fs, fs.length, Ts, ws, Ds));
        const vs = ws ? null === (ls = this.modelMeshes.group(Ts)) || void 0 === ls ? void 0 : ls.text : void 0;
        vs && this.maker.pushDraws(ss, vs.units, vs.units.length, Ts, !0, Ds, vs.rows), Ks && lD(Ds, Fs)
      }
    }

    function DD(ss, Qs) {
      return ss.program.id - Qs.program.id || ss.material.owner.uniqueId - Qs.material.owner.uniqueId
    }

    function KD(ss, Qs) {
      return ss.material.owner.uniqueId - Qs.material.owner.uniqueId
    }

    function lD(ss, Qs) {
      for (let fs = Qs + 1; fs < ss.length; fs++) {
        const Ts = ss[fs];
        let ws = fs - 1;
        for (; ws >= Qs && KD(ss[ws], Ts) > 0; ws--) ss[ws + 1] = ss[ws];
        ss[ws + 1] = Ts
      }
    }
    const FD = {};

    function vD(ss) {
      return ss.hasThinInstances ? "thin" : ss.EFs || ss._userInstancedBuffersStorage ? "instanced" : "none"
    }

    function UD(ss, Qs, fs) {
      return ss ? (fs._needUVs = !0, ss.optimizeUVAllocation && (0, Ls.K)(ss.matrix) ? (fs[`${Qs}DIRECTUV`] = ss.uvSet + 1, fs[`MAINUV${ss.uvSet+1}`] = !0) : fs[`${Qs}DIRECTUV`] = 0, !0) : (fs[`${Qs}DIRECTUV`] = 0, !1)
    }

    function HD(ss) {
      const Qs = new Map;
      for (const fs in ss) {
        if (95 === fs.charCodeAt(0)) continue;
        const Ts = ss[fs],
          ws = typeof Ts;
        "number" === ws || "string" === ws ? Qs.set(fs, String(Ts)) : Ts && "function" !== ws && Qs.set(fs, !0)
      }
      return Qs
    }

    function aD(ss) {
      const Qs = {
        markAllAsDirty: () => {}
      };
      for (const {
          defines: fs
        }
        of ss.features)
        for (const ss in fs) Qs[ss] = fs[ss];
      return Qs
    }

    function BD(ss) {
      const Qs = ss.parts.geometry;
      return null !== Qs && void 0 !== Qs && Qs.live ? Qs : null
    }

    function OD(ss) {
      var Qs;
      return null !== (Qs = BD(ss)) && void 0 !== Qs ? Qs : FD
    }
    class AD {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
        this.resources = ss, this.warnOnce = Qs, this.programWithModel = fs, this.packFailed = Ts, this.drawStates = new WeakMap, this.view = void 0, this.modelPackVariant = 0
      }
      programFor(ss, Qs, fs, Ts, ws) {
        const Ds = Qs.owner;
        let Ks = this.drawStates.get(Qs);
        if (!Ks) {
          const ss = Qs.parts.materials[Qs.range];
          if (!ss) return this.warnOnce("model", `${fs.name} on ${Ds.name} is not a model material, so it is not drawn on WebGPU (adoptModelMaterial); further ones are not reported`), null;
          Ks = {
            defines: aD(ss),
            model: ss,
            modelVersion: -1,
            definesKey: "",
            program: null,
            instancing: ws,
            groupId: Ts,
            geometry: null,
            instanceLayout: null,
            definesBits: 0,
            packVariant: 0
          }, this.drawStates.set(Qs, Ks)
        }
        if (this.programCurrent(Ks, Qs, ws, Ts)) return Ks.program;
        const {
          model: ls
        } = Ks, Fs = OD(Qs), vs = this.instanceLayout(Ds, ws), Us = this.definesBits(Ds);
        if (!this.prepareModelDefines(ss, Ds, ls, Ks.defines, Ts, ws)) return null;
        Ks.instancing = ws, Ks.groupId = Ts, Ks.modelVersion = ls.version, Ks.geometry = Fs, Ks.instanceLayout = vs, Ks.definesBits = Us;
        const Hs = function(ss) {
          let Qs = "";
          for (const [fs, Ts] of ss) Qs += !0 === Ts ? `${fs};` : `${fs}=${Ts};`;
          return Qs
        }(HD(Ks.defines));
        return Hs === Ks.definesKey && Ks.packVariant === this.modelPackVariant && Ks.program && !this.packFailed(Ks.program) || (Ks.definesKey = Hs, Ks.packVariant = this.modelPackVariant, Ks.program = this.programWithModel(ls, Ks.defines, Hs)), Ks.program
      }
      programCurrent(ss, Qs, fs, Ts) {
        return null !== ss.program && !this.packFailed(ss.program) && ss.instancing === fs && ss.groupId === Ts && this.definesHold(ss, Qs, fs)
      }
      definesHold(ss, Qs, fs) {
        return ss.modelVersion === ss.model.version && ss.geometry === OD(Qs) && ss.instanceLayout === this.instanceLayout(Qs.owner, fs) && ss.definesBits === this.definesBits(Qs.owner) && ss.packVariant === this.modelPackVariant
      }
      modelPackKind(ss) {
        var Qs;
        return 0 === this.modelPackVariant ? null : null !== (Qs = (0, hs.y)(ss, ks.j.name)) && void 0 !== Qs && Qs.active ? "placed" : ss.item ? "item" : ss.lifeform ? "lifeform" : ss.box ? "box" : null
      }
      instanceLayout(ss, Qs) {
        var fs, Ts, ws;
        return "thin" === Qs ? null !== (ws = this.resources.QQs.get(ss)) && void 0 !== ws ? ws : null : "instanced" === Qs && null !== (fs = null === (Ts = ss._userInstancedBuffersStorage) || void 0 === Ts ? void 0 : Ts.interleavedKinds) && void 0 !== fs ? fs : null
      }
      definesBits(ss) {
        const Qs = this.view;
        return (ss.visibility < 1 ? 1 : 0) | (ss.hasVertexAlpha ? 2 : 0) | (ss.applyFog ? 4 : 0) | (ss.useVertexColors ? 8 : 0) | (ss.nonUniformScaling ? 16 : 0) | (Qs.fogEnabled && 0 !== Qs.fogMode ? 32 : 0) | (Qs.lightsEnabled ? 64 : 0) | Qs.lightCount << 7
      }
      prepareLightDefines(ss, Qs, fs) {
        let Ts = 0;
        if (this.view.lightsEnabled && !Qs) {
          const Qs = Math.min(fs, 4);
          for (; Ts < this.view.lightCount && (ss[`LIGHT${Ts}`] = !0, ss[`LITE_LIGHT${Ts}_SLOT`] = Ts, Ts++, ss._needNormals = !0, Ts !== Qs););
        }
        for (let ws = Ts; ws < 4; ws++) ss[`LIGHT${ws}`] = !1, ss[`LITE_LIGHT${ws}_SLOT`] = void 0
      }
      prepareModelDefines(ss, Qs, fs, Ts, ws, Ds) {
        const {
          features: Ks
        } = fs;
        Ts._needNormals = !1, Ts._needUVs = !1;
        const ls = this.view;
        this.prepareLightDefines(Ts, fs.disableLighting, fs.maxSimultaneousLights), Ts.MAINUV1 = !1, Ts.MAINUV2 = !1;
        const Fs = fs.diffuseTexture;
        Fs ? (Ts._needUVs = !0, Ts.DIFFUSE = !0, Fs.optimizeUVAllocation && (0, Ls.K)(Fs.matrix) ? (Ts.DIFFUSEDIRECTUV = Fs.uvSet + 1, Ts[`MAINUV${Fs.uvSet+1}`] = !0) : Ts.DIFFUSEDIRECTUV = 0, Fs.uvSet > 1 && this.warnOnce(`uvset:${fs.name}`, `${fs.name} samples UV set ${Fs.uvSet+1}, which is not supported`)) : (Ts.DIFFUSE = !1, Ts.DIFFUSEDIRECTUV = 0);
        const vs = fs.opacityTexture,
          Us = fs.emissiveTexture;
        Ts.OPACITY = UD(vs, "OPACITY", Ts), Ts.OPACITYRGB = null !== vs && vs.getAlphaFromRGB, Ts.EMISSIVE = UD(Us, "EMISSIVE", Ts), (vs && vs.uvSet > 1 || Us && Us.uvSet > 1) && this.warnOnce(`uvset:${fs.name}`, `${fs.name} samples a UV set past 2, which is not supported`);
        const Hs = fs.reflectionTexture,
          as = null !== Hs;
        if (as) {
          if (!this.resources.boundTexture(Hs)) return !1;
          Ts._needNormals = !0
        }
        Ts.REFLECTION = as, Ts.REFLECTIONMAP_3D = as, Ts.REFLECTIONMAP_SKYBOX = as, Ts.REFLECTIONMAP_OPPOSITEZ = as && (ss.useRightHandedSystem ? !Hs.invertZ : Hs.invertZ), Ts.ROUGHNESS = as && fs.roughness > 0, Ts.REFLECTIONOVERALPHA = as && fs.useReflectionOverAlpha, Ts.LITE_REFLECTION_LUMINANCE = as && "cube" === Hs.source.kind && Hs.source.luminance, (Qs.skeleton || Qs.morphTargetManager) && this.warnOnce(`skin:${Qs.name}`, `${Qs.name} has bones or morph targets, which are not supported`), Ts.FOG = fs.fogEnabled && Qs.applyFog && ls.fogEnabled && 0 !== ls.fogMode, Ts.NONUNIFORMSCALING = Qs.nonUniformScaling;
        const {
          visibility: Bs,
          hasVertexAlpha: Os
        } = Qs;
        Ts.ALPHATEST = (0, hs.U)(fs, Bs, Os), Ts.ALPHAFROMDIFFUSE = (0, hs.lb)(fs), Ts.ALPHATEST_AFTERALLALPHACOMPUTATIONS = null !== fs.transparencyMode, Ts.ALPHABLEND = null === fs.transparencyMode || (0, hs.T)(fs, Bs, Os), Ts.PREMULTIPLYALPHA = 7 === fs.alphaMode || 8 === fs.alphaMode, Ts.EMISSIVEASILLUMINATION = fs.useEmissiveAsIllumination, Ts.LINKEMISSIVEWITHDIFFUSE = fs.linkEmissiveWithDiffuse, Ts.TWOSIDEDLIGHTING = !fs.backFaceCulling && fs.twoSidedLighting, Ts.INSTANCES = "none" !== Ds, Ts.THIN_INSTANCES = "thin" === Ds, Ts.LITE_FRONT_LAYER = ws >= 1;
        for (const {
            feature: Cs,
            state: ks,
            active: hs
          }
          of Ks) {
          var As, Ms;
          if (hs) null === (As = (Ms = (0, IQ.g)(Cs)).prepareDefinesBeforeAttributes) || void 0 === As || As.call(Ms, ks, Ts, ss, Qs)
        }
        this.modelPackKind(fs) && (Ts._needNormals = !0), Ts.NORMAL = Ts._needNormals && Qs.isVerticesDataPresent("normal"), Ts.UV1 = Ts._needUVs && Qs.isVerticesDataPresent("uv"), Ts.UV2 = Ts._needUVs && Qs.isVerticesDataPresent("uv2");
        const ys = Qs.useVertexColors && Qs.isVerticesDataPresent("color");
        Ts.VERTEXCOLOR = ys, Ts.VERTEXALPHA = Qs.hasVertexAlpha && ys, Ts.INSTANCESCOLOR = "none" !== Ds && Qs.isVerticesDataPresent("instanceColor");
        for (const {
            feature: Cs,
            state: ks,
            active: hs
          }
          of Ks) {
          var es, ns;
          if (hs) null === (es = (ns = (0, IQ.g)(Cs)).prepareDefines) || void 0 === es || es.call(ns, ks, Ts, ss, Qs, fs)
        }
        const Ns = ss.tO();
        for (const {
            feature: Cs,
            state: ks,
            active: hs
          }
          of Ks) {
          var cs, Gs;
          if (hs && !1 === (null === (cs = (Gs = (0, IQ.g)(Cs)).isReadyForSubMesh) || void 0 === cs ? void 0 : cs.call(Gs, ks, Ts, ss, Ns))) return !1
        }
        return !0
      }
    }

    function MD(ss, Qs, fs) {
      return ss.codeVersion !== Qs.version && function(ss, Qs) {
        const fs = [],
          Ts = [];
        for (const {
            feature: as,
            state: Bs,
            active: Os
          }
          of Qs.features) {
          var ws, Ds, Ks, ls;
          if (Os) yD(null === (ws = (Ds = (0, IQ.g)(as)).getCustomCode) || void 0 === ws ? void 0 : ws.call(Ds, Bs, "vertex", Gs.e.WGSL), fs), yD(null === (Ks = (ls = (0, IQ.g)(as)).getCustomCode) || void 0 === Ks ? void 0 : Ks.call(ls, Bs, "fragment", Gs.e.WGSL), Ts)
        }
        const Fs = [];
        for (const {
            feature: as,
            state: Bs
          }
          of Qs.features) {
          var vs, Us;
          const ss = null === (vs = (Us = (0, IQ.g)(as)).getUniforms) || void 0 === vs ? void 0 : vs.call(Us, Bs, Gs.e.WGSL);
          for (const Qs of null !== (Hs = null === ss || void 0 === ss ? void 0 : ss.ubo) && void 0 !== Hs ? Hs : []) {
            var Hs;
            Qs.size && Qs.type && Fs.push({
              name: Qs.name,
              type: Qs.type,
              arraySize: Qs.arraySize
            })
          }
        }
        ss.vertexCode = fs, ss.fragmentCode = Ts, ss.pluginUniforms = Fs, ss.codeKey = JSON.stringify([fs, Ts, Fs]), ss.codeVersion = Qs.version
      }(ss, Qs), `${fs}#${ss.codeKey}`
    }

    function yD(ss, Qs) {
      if (ss)
        for (const fs in ss) ss[fs] && Qs.push([fs, ss[fs]])
    }
    const eD = new Map([
      [512, "never"],
      [513, "greater"],
      [514, "equal"],
      [515, "greater-equal"],
      [516, "less"],
      [517, "not-equal"],
      [518, "less-equal"],
      [519, "always"]
    ]);
    class nD {
      constructor(ss) {
        this.warnOnce = ss, this.states = new Map
      }
      renderState(ss, Qs, fs, Ts) {
        var ws;
        let Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "triangle-list",
          Ks = null !== (ws = ss.sideOrientation) && void 0 !== ws ? ws : Qs.sideOrientation;
        Qs._getWorldMatrixDeterminant() < 0 && (Ks = 0 === Ks ? 1 : 0);
        const ls = "triangle-list" === Ds,
          Fs = fs ? ss.alphaMode : 0,
          vs = (!fs || (0 === Fs || ss.forceDepthWrite)) && !ss.disableDepthWrite,
          Us = ls && ss.backFaceCulling ? ss.cullBackFaces ? "back" : "front" : "none",
          Hs = ls && 0 !== Ks ? "ccw" : "cw",
          as = ss.depthFunction,
          Bs = ls ? ss.zOffset : 0,
          Os = ls ? ss.zOffsetUnits : 0,
          As = !ss.disableColorWrite;
        return Ts && Ts.alphaMode === Fs && Ts.depthWrite === vs && Ts.depthFunction === as && Ts.cullMode === Us && Ts.frontFace === Hs && Ts.zOffset === Bs && Ts.zOffsetUnits === Os && Ts.colourWrite === As && Ts.topology === Ds ? Ts : this.stateFor(Fs, vs, as, Us, Hs, Bs, Os, As, Ds)
      }
      stateFor(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs) {
        const vs = `${ss}|${Qs}|${fs}|${Ts}|${ws}|${Ds}|${Ks}|${ls}|${Fs}`;
        let Us = this.states.get(vs);
        if (!Us) {
          var Hs;
          const as = ss ? lQ(ss) : null;
          ss && !as && this.warnOnce(`alpha:${ss}`, `alpha mode ${ss} is not supported`), Us = {
            key: vs,
            alphaMode: ss,
            depthFunction: fs,
            zOffset: Ds,
            zOffsetUnits: Ks,
            topology: Fs,
            blend: as,
            depthWrite: Qs,
            depthCompare: fs && null !== (Hs = eD.get(fs)) && void 0 !== Hs ? Hs : null,
            cullMode: Ts,
            frontFace: ws,
            depthBias: -Ks,
            depthBiasSlopeScale: -Ds,
            colourWrite: ls
          }, this.states.set(vs, Us)
        }
        return Us
      }
    }
    var ND = fs(39319);

    function cD(ss) {
      if (!ss.frozen) return -1;
      let Qs = ss.version;
      for (const {
          feature: fs,
          state: Ts,
          active: ws
        }
        of ss.features) {
        if (!ws || !fs.bind) continue;
        const ss = (0, IQ.g)(fs).uniformsVersion;
        if (!ss) return -1;
        Qs += ss(Ts)
      }
      return Qs
    }
    class GD {
      constructor(ss, Qs, fs) {
        this.slots = ss, this.data = Qs, this.textures = fs, this.useUbo = !0, this.currentEffect = null, this.expected = new Set
      }
      updateFloat(ss, Qs) {
        this.write4(ss, Qs, 0, 0, 0, 1)
      }
      updateFloat2(ss, Qs, fs) {
        this.write4(ss, Qs, fs, 0, 0, 2)
      }
      updateFloat3(ss, Qs, fs, Ts) {
        this.write4(ss, Qs, fs, Ts, 0, 3)
      }
      updateFloat4(ss, Qs, fs, Ts, ws) {
        this.write4(ss, Qs, fs, Ts, ws, 4)
      }
      updateVector3(ss, Qs) {
        this.write4(ss, Qs.x, Qs.y, Qs.z, 0, 3)
      }
      updateVector4(ss, Qs) {
        this.write4(ss, Qs.x, Qs.y, Qs.z, Qs.w, 4)
      }
      updateColor3(ss, Qs) {
        this.write4(ss, Qs.r, Qs.g, Qs.b, 0, 3)
      }
      updateColor4(ss, Qs, fs) {
        this.write4(ss, Qs.r, Qs.g, Qs.b, fs, 4)
      }
      updateFloatsFrom(ss, Qs, fs, Ts) {
        const ws = this.slots.get(ss);
        if (!ws) return;
        const Ds = this.data,
          Ks = ws.offset;
        for (let ls = 0; ls < Ts; ls++) Ds[Ks + ls] = Qs[fs + ls]
      }
      updateFloat3TimesFloats(ss, Qs, fs, Ts) {
        const ws = this.slots.get(ss);
        if (!ws) return;
        const Ds = this.data,
          Ks = ws.offset;
        Ds[Ks] = Qs[fs] * Ts[0], Ds[Ks + 1] = Qs[fs + 1] * Ts[1], Ds[Ks + 2] = Qs[fs + 2] * Ts[2]
      }
      JQs(ss, Qs) {
        const fs = this.slots.get(ss);
        fs && this.data.set(Qs.m, fs.offset)
      }
      updateMatrixFloats(ss, Qs) {
        const fs = this.slots.get(ss);
        fs && this.data.set(Qs, fs.offset)
      }
      updateFloatArray(ss, Qs) {
        const fs = this.slots.get(ss);
        if (!fs) return;
        if (!fs.arraySize || fs.stride === fs.floats) return void this.data.set(Qs, fs.offset);
        const Ts = Math.min(Qs.length, fs.floats * fs.arraySize);
        for (let ws = 0; ws < Ts; ws++) this.data[fs.offset + Math.floor(ws / fs.floats) * fs.stride + ws % fs.floats] = Qs[ws]
      }
      updateArray(ss, Qs) {
        this.updateFloatArray(ss, Qs)
      }
      setTexture(ss, Qs) {
        this.textures.set(ss, Qs), this.expected.delete(ss)
      }
      expectTexture(ss) {
        this.textures.set(ss, null), this.expected.add(ss)
      }
      write4(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = this.slots.get(ss);
        if (!Ks) return;
        const ls = this.data,
          Fs = Ks.offset;
        ls[Fs] = Qs, Ds > 1 && (ls[Fs + 1] = fs), Ds > 2 && (ls[Fs + 2] = Ts), Ds > 3 && (ls[Fs + 3] = ws)
      }
    }

    function jD(ss, Qs) {
      const fs = aw,
        Ts = ND.m,
        ws = ss.lights,
        Ds = Math.min(ss.lightCount, 8);
      for (let Ks = 0; Ks < Ds; Ks++) {
        const ss = fs.lights + Ks * fs.lightStride,
          Ds = Ks * ND.e;
        Qs[ss] = ws[Ds + Ts.vector], Qs[ss + 1] = ws[Ds + Ts.vector + 1], Qs[ss + 2] = ws[Ds + Ts.vector + 2], Qs[ss + 3] = ws[Ds + Ts.kind] === ND.i.directional ? 1 : 0, Qs[ss + 4] = ws[Ds + Ts.diffuse], Qs[ss + 5] = ws[Ds + Ts.diffuse + 1], Qs[ss + 6] = ws[Ds + Ts.diffuse + 2], Qs[ss + 7] = ws[Ds + Ts.range], Qs[ss + 8] = ws[Ds + Ts.specular], Qs[ss + 9] = ws[Ds + Ts.specular + 1], Qs[ss + 10] = ws[Ds + Ts.specular + 2], Qs[ss + 11] = ws[Ds + Ts.range]
      }
      Qs[fs.fogInfos] = ss.fogMode, Qs[fs.fogInfos + 1] = ss.fogStart, Qs[fs.fogInfos + 2] = ss.fogEnd, Qs[fs.fogInfos + 3] = ss.fogDensity, Qs[fs.fogColour] = ss.fogColour[0], Qs[fs.fogColour + 1] = ss.fogColour[1], Qs[fs.fogColour + 2] = ss.fogColour[2], Qs[fs.outputHeight] = ss.renderHeight, Qs[fs.animTick] = ss.animTick, Qs[fs.timeMs] = ss.timeMs
    }
    class CD {
      constructor(ss) {
        this.instancesOf = ss
      }
      refreshModelUniforms(ss, Qs, fs, Ts) {
        const ws = cD(fs);
        if (ws >= 0 && ws === Qs.heldVersion && Qs.textures.get("diffuseSampler") === fs.diffuseTexture && Qs.textures.get("reflectionCubeSampler") === fs.reflectionTexture && Qs.textures.get("opacitySampler") === fs.opacityTexture && Qs.textures.get("emissiveSampler") === fs.emissiveTexture) return !0;
        if (ws < 0)
          for (const Ds of this.instancesOf(fs)) Ds.heldVersion = -1;
        return this.writeModelUniforms(ss, Qs, fs, Ts), Qs.heldVersion = ws, !1
      }
      writeModelUniforms(ss, Qs, fs, Ts) {
        const {
          ubo: ws
        } = Qs, Ds = fs.diffuseTexture, Ks = fs.diffuseColor;
        ws.updateFloat4("vDiffuseColor", Ks[0], Ks[1], Ks[2], fs.alpha), Ds && (ws.updateFloat2("vDiffuseInfos", Ds.uvSet, Ds.level), ws.updateMatrixFloats("diffuseMatrix", Ds.matrix)), ws.updateFloat("alphaCutOff", fs.alphaCutOff), ws.updateFloatsFrom("vEmissiveColor", fs.emissiveColor, 0, 3), ws.updateFloat3TimesFloats("vAmbientColor", Ts.ambientColour, 0, fs.ambientColor);
        const ls = fs.specularColor;
        ws.updateFloat4("vSpecularColor", ls[0], ls[1], ls[2], fs.specularPower), ws.setTexture("diffuseSampler", Ds);
        const Fs = fs.opacityTexture;
        Fs && (ws.updateFloat2("vOpacityInfos", Fs.uvSet, Fs.level), ws.updateMatrixFloats("opacityMatrix", Fs.matrix)), ws.setTexture("opacitySampler", Fs);
        const vs = fs.emissiveTexture;
        vs && (ws.updateFloat2("vEmissiveInfos", vs.uvSet, vs.level), ws.updateMatrixFloats("emissiveMatrix", vs.matrix)), ws.setTexture("emissiveSampler", vs);
        const Us = fs.reflectionTexture;
        Us && ws.updateMatrixFloats("reflectionMatrix", Us.matrix), ws.updateFloat2("vReflectionInfos", Us ? Us.level * ss.iblIntensity : 0, fs.roughness), ws.setTexture("reflectionCubeSampler", Us);
        const Hs = ss.tO();
        for (const {
            feature: Os,
            state: As,
            active: Ms
          }
          of fs.features) {
          var as, Bs;
          if (Ms) null === (as = (Bs = (0, IQ.g)(Os)).bind) || void 0 === as || as.call(Bs, As, ws, ss, Hs)
        }
      }
    }

    function kD(ss) {
      const Qs = ss.replace(/\s+/g, "");
      return /u32|^vec\du$/.test(Qs) ? "u32" : /i32|^vec\di$/.test(Qs) ? "i32" : "f32"
    }

    function hD(ss, Qs) {
      const fs = ss.getSize(),
        Ts = kD(Qs),
        ws = ss => 4 === fs ? `${ss}x4` : 2 === fs ? `${ss}x2` : null;
      if ("f32" === Ts) {
        if (5126 === ss.type) return 1 === fs ? "float32" : fs >= 2 && fs <= 4 ? `float32x${fs}` : null;
        if (!ss.normalized) return null;
        switch (ss.type) {
          case 5121:
            return ws("unorm8");
          case 5120:
            return ws("snorm8");
          case 5123:
            return ws("unorm16");
          case 5122:
            return ws("snorm16")
        }
        return null
      }
      const Ds = "u32" === Ts ? "uint" : "sint";
      switch (ss.type) {
        case 5125:
        case 5124:
          return 1 === fs ? `${Ds}32` : fs <= 4 ? `${Ds}32x${fs}` : null;
        case 5121:
        case 5120:
          return ws(`${Ds}8`);
        case 5123:
        case 5122:
          return ws(`${Ds}16`)
      }
      return null
    }

    function ZD(ss) {
      var Qs;
      const fs = /(8|16|32)(?:x(\d))?$/.exec(ss);
      return fs ? Number(fs[1]) / 8 * Number(null !== (Qs = fs[2]) && void 0 !== Qs ? Qs : 1) : 4
    }
    class LD {
      constructor(ss, Qs, fs) {
        this.resources = ss, this.limits = Qs, this.warnOnce = fs, this.layouts = new Map
      }
      resolveInputs(ss, Qs, fs, Ts) {
        const ws = [],
          Ds = fs.program.attributes,
          Ks = [];
        for (let Us = 0; Us < Ds.length; Us++) {
          const fs = Ds[Us],
            ls = fs.optional ? null : this.resources.vertexInput(ss, fs.name, Ts);
          if (!ls) {
            const ss = kD(fs.type),
              Qs = "u32" === ss ? "uint32x4" : "i32" === ss ? "sint32x4" : "float32x4";
            Ks.push(null);
            const Ts = ws.find((ss => null === ss.data));
            Ts ? Ts.attributes.push({
              shaderLocation: Us,
              offset: 0,
              format: Qs
            }) : ws.push({
              data: null,
              base: 0,
              stride: 0,
              step: "vertex",
              attributes: [{
                shaderLocation: Us,
                offset: 0,
                format: Qs
              }]
            });
            continue
          }
          const Fs = ls.getBuffer();
          Ks.push(ls);
          const vs = hD(ls, fs.type);
          if (!vs) return this.warnOnce(`format:${Qs}:${fs.name}`, `${Qs}'s ${fs.name} (type ${ls.type}, size ${ls.getSize()}) has no WebGPU vertex format`), null;
          const Hs = ls.getIsInstanced() ? "instance" : "vertex",
            as = ls.byteStride,
            Bs = ZD(vs),
            Os = ws.find((ss => ss.data === Fs && ss.stride === as && ss.step === Hs && ls.byteOffset >= ss.base && ls.byteOffset - ss.base + Bs <= as));
          Os ? Os.attributes.push({
            shaderLocation: Us,
            offset: ls.byteOffset - Os.base,
            format: vs
          }) : ws.push({
            data: Fs,
            base: ls.byteOffset,
            stride: as,
            step: Hs,
            attributes: [{
              shaderLocation: Us,
              offset: 0,
              format: vs
            }]
          })
        }
        if (ws.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${Qs}`, `${Qs} needs ${ws.length} vertex buffers`), null;
        let ls = "";
        for (const Us of ws) {
          ls += `${Us.stride}${"instance"===Us.step?"i":"v"}`;
          for (const ss of Us.attributes) ls += `,${ss.shaderLocation}:${ss.offset}:${ss.format}`;
          ls += ";"
        }
        let Fs = this.layouts.get(ls);
        Fs || (Fs = {
          key: ls,
          buffers: ws.map((ss => ({
            arrayStride: ss.stride,
            stepMode: ss.step,
            attributes: ss.attributes
          }))),
          instanceEnds: ws.map((ss => {
            let Qs = -1;
            if ("instance" === ss.step)
              for (const fs of ss.attributes) Qs = Math.max(Qs, fs.offset + ZD(fs.format));
            return Qs
          }))
        }, this.layouts.set(ls, Fs));
        const vs = ws.map((ss => ss.base));
        return {
          program: fs,
          sources: Ks,
          layout: Fs,
          slotData: ws.map((ss => ss.data)),
          cQs: vs,
          buffers: [],
          offsets: vs,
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

    function dD(ss, Qs, fs, Ts) {
      const ws = Qs.program.program.attributes;
      for (let Ds = 0; Ds < ws.length; Ds++) {
        if ((ws[Ds].optional ? null : fs.vertexInput(ss, ws[Ds].name, Ts)) !== Qs.sources[Ds]) return !1
      }
      return !0
    }
    const tD = 64;
    class JD {
      constructor(ss, Qs, fs, Ts) {
        this.device = ss, this.layout = Qs, this.frameBuffer = fs, this.label = Ts, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
      }
      ensure(ss) {
        if (ss * tD <= this.data.length) return !1;
        let Qs = 2 * this.data.length;
        for (; ss * tD > Qs;) Qs *= 2;
        const fs = new Float32Array(Qs);
        return fs.set(this.data), this.data = fs, this.buffer.destroy(), this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup(), !0
      }
      write(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const ws = this.data,
          Ds = ss * tD;
        let Ks = ws[Ds + 16] !== fs;
        for (let ls = 0; ls < 16 && !Ks; ls++) Ks = ws[Ds + ls] !== Qs[Ts + ls];
        if (Ks) {
          for (let ss = 0; ss < 16; ss++) ws[Ds + ss] = Qs[Ts + ss];
          ws[Ds + 16] = fs
        }
        return Ks
      }
      upload(ss, Qs) {
        this.device.queue.writeBuffer(this.buffer, ss * Bw, this.data, ss * tD, (Qs - ss) * tD)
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

    function rD(ss) {
      return ss.gpu[Ls.f.lite] ??= ss.materials.map(((Qs, fs) => ({
        parts: ss,
        range: fs,
        owner: ss.owner
      })))
    }

    function uD(ss) {
      var Qs, fs, Ts;
      return null !== (Qs = null !== (fs = null === (Ts = ss.parts.materials[ss.range]) || void 0 === Ts ? void 0 : Ts.mirror) && void 0 !== fs ? fs : ss.owner.material) && void 0 !== Qs ? Qs : null
    }
    const ID = ["opaque", "alphaTest", "transparent", "text"];

    function pD(ss) {
      for (const Qs of ID) ss[Qs].units.length = 0, ss[Qs].rows.length = 0
    }
    class xD {
      constructor() {
        this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, uQ.c)("Lite: ")
      }
      attach(ss, Qs) {
        this.model = ss, this.mirror = Qs
      }
      get worlds() {
        return this.model.nodes.tH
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
        for (const [Qs, fs] of this.groups)
          for (const Ts of ID)
            for (const ws of fs[Ts].units) ss(ws.owner, "text" === Ts ? "transparent" : Ts, Qs)
      }
      select(ss, Qs) {
        this.frame++, this.selectedCount = 0, this.groups.forEach(pD);
        const {
          model: fs,
          mirror: Ts
        } = this;
        if (!fs || !Ts || !ss) return;
        this.rows.length < fs.nodes.gH && (this.rows = new Int32Array(fs.nodes.gH));
        const ws = this.rows,
          Ds = fs.meshes;
        for (let ls = 0; ls < Ds.looseCount; ls++) {
          const ss = Ds.loose[ls],
            fs = Ts.nodes[ss];
          fs && !fs.isBlocked && fs.isEnabled() && !fs.cH.hasAZeroComponent && Ds.selects(ss, Qs.frustum) && (this.activate(fs, ss), this.selectedCount++)
        }
        const Ks = Ds.selectTextPlanes(Qs.frustum, ws);
        for (let ls = 0; ls < Ks; ls++) {
          const Qs = ws[ls],
            Ds = Ts.nodes[Qs],
            Ks = fs.meshes.parts[Qs];
          if (!Ds.isVisible || !(Ds.visibility > 0) || 0 === (Ds.layerMask & ss.layerMask) || !Ks) continue;
          const Fs = this.groupOf(fs.meshes.layer[Qs]).text;
          for (const ss of rD(Ks)) Fs.units.push(ss), Fs.rows.push(Qs);
          this.selectedCount++
        }
      }
      instanceBatch(ss) {
        const Qs = this.batchOf(ss);
        return Qs.dispatched || (Qs.dispatched = Qs.renderSelf = !0, Qs.row = this.rowOf(ss)), Qs
      }
      rowOf(ss) {
        return ss.row
      }
      activate(ss, Qs) {
        if (!ss.wV) {
          const fs = ss;
          if (fs.EFs) {
            const ss = this.batchOf(fs);
            ss.dispatched = !0, ss.renderSelf = !0, ss.row = Qs
          }
          return void this.dispatch(fs, Qs, Qs)
        }
        const fs = ss,
          Ts = fs.zFs;
        if (Ts._getWorldMatrixDeterminant() >= 0 !== fs._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${Ts.name}`, `A mirrored InstancedMesh of ${Ts.name} is not drawn yet`);
        const ws = this.batchOf(Ts);
        ws.instances.push(fs), ws.rows.push(Qs), ws.dispatched || (ws.dispatched = !0, this.dispatch(Ts, Qs, this.rowOf(Ts)))
      }
      batchOf(ss) {
        let Qs = this.batches.get(ss);
        return Qs || (Qs = {
          frame: 0,
          dispatched: !1,
          renderSelf: !1,
          row: -1,
          instances: [],
          rows: []
        }, this.batches.set(ss, Qs)), Qs.frame !== this.frame && (Qs.frame = this.frame, Qs.dispatched = !1, Qs.renderSelf = !1, Qs.instances.length = 0, Qs.rows.length = 0), Qs
      }
      dispatch(ss, Qs, fs) {
        const {
          layer: Ts,
          parts: ws
        } = this.model.meshes;
        if (!ws[Qs]) return;
        const Ds = this.groupOf(Ts[Qs]),
          Ks = ss;
        for (const ls of rD(ws[Qs])) {
          const ss = uD(ls);
          if (!ss) continue;
          const Qs = ss.needAlphaBlendingForMesh(Ks) ? Ds.transparent : ss.needAlphaTestingForMesh(Ks) ? Ds.alphaTest : Ds.opaque;
          Qs.units.push(ls), Qs.rows.push(fs)
        }
      }
      groupOf(ss) {
        let Qs = this.groups.get(ss);
        return Qs || (Qs = {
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
        }, this.groups.set(ss, Qs)), Qs
      }
    }

    function qD(ss) {
      ss.opaque.length = 0, ss.transparent.length = 0
    }
    class mD {
      constructor() {
        this.Vl = new Map, this.enabled = [], this.groups = new Map, this.QH = [], this.warned = new Set, this.selected = 0, this.drawn = 0
      }
      add(ss) {
        if (this.Vl.has(ss)) return;
        const Qs = {
          mesh: ss,
          observer: ss.onEffectiveEnabledStateChangedObservable.add((ss => {
            this.JG(Qs, ss)
          })),
          index: -1,
          steady: null
        };
        this.Vl.set(ss, Qs), this.JG(Qs, ss.isEnabled())
      }
      remove(ss) {
        const Qs = this.Vl.get(ss);
        Qs && (Qs.observer.remove(!0), this.JG(Qs, !1), this.Vl.delete(ss))
      }
      dropSteady() {
        for (const ss of this.Vl.values()) ss.steady = null
      }
      base(ss) {
        return this.Vl.get(ss)
      }
      drawStats() {
        return {
          drawn: this.drawn,
          selected: this.selected,
          Vl: this.Vl.size
        }
      }
      forEachSelected(ss) {
        for (const [Qs, fs] of this.groups) {
          for (const Ts of fs.opaque) ss(Ts.owner, "opaque", Qs);
          for (const Ts of fs.transparent) ss(Ts.owner, "transparent", Qs)
        }
        for (const Qs of this.QH) ss(Qs.mesh, "opaque", 0)
      }
      group(ss) {
        return this.groups.get(ss)
      }
      forEachGroup(ss) {
        this.groups.forEach(ss)
      }
      select(ss, Qs) {
        if (this.drawn = 0, this.selected = 0, this.QH.length = 0, this.groups.forEach(qD), !ss) return;
        const fs = this.enabled;
        for (let Ts = 0; Ts < fs.length; Ts++) {
          const ws = fs[Ts];
          if (ws.steady && Qs(ws, ss)) {
            this.selected++, this.QH.push(ws);
            continue
          }
          const Ds = ws.mesh;
          if (Ds.isBlocked || Ds.cH.hasAZeroComponent) continue;
          if (!Ds.isVisible || Ds.visibility <= 0 || 0 === (Ds.layerMask & ss.layerMask)) continue;
          if (Ds.EFs) {
            this.warned.has(Ds.name) || (this.warned.add(Ds.name), console.warn(`Lite: thin instance base ${Ds.name} has InstancedMeshes and is not drawn`));
            continue
          }
          const {
            parts: Ks
          } = Ds;
          if (!Ks) continue;
          Ds.computeWorldMatrix(), this.selected++;
          const ls = this.listsFor(Ds.renderingGroupId);
          for (const ss of rD(Ks)) {
            const Qs = uD(ss);
            Qs && (Qs.needAlphaBlendingForMesh(Ds) ? ls.transparent.push(ss) : ls.opaque.push(ss))
          }
        }
      }
      JG(ss, Qs) {
        if (Qs === ss.index >= 0) return;
        ss.steady = null;
        const fs = this.enabled;
        if (Qs) ss.index = fs.length, fs.push(ss);
        else {
          const Qs = fs.pop();
          Qs !== ss && (fs[ss.index] = Qs, Qs.index = ss.index), ss.index = -1
        }
      }
      listsFor(ss) {
        let Qs = this.groups.get(ss);
        return Qs || (Qs = {
          opaque: [],
          transparent: []
        }, this.groups.set(ss, Qs)), Qs
      }
    }
    var iD = fs(41745);
    class VD {
      constructor() {
        this.bundle = null, this.stale = !0, this.Vl = new Set
      }
    }
    class ED {
      constructor(ss, Qs, fs) {
        this.device = ss, this.slots = Qs, this.host = fs, this.records = new Map, this.freeSlots = [], this.slotCount = 0, this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1, this.args = new Uint32Array(320), this.argsBuffer = void 0, this.argsDirty = !1, this.main = new VD, this.Zx = new VD, this.rangedEpoch = -1, this.bundles = [], this.recordedTarget = "", this.recordedSceneGroup = null, this.binder = new TD, this.frame = 0, this.drawn = 0, this.direct = void 0, this.directThisFrame = !1, this.endRecordFrame = ss => {
          ss.seen !== this.frame && (ss.draw && (ss.draw = null, this.args[5 * ss.slot + 1] = 0, this.argsDirty = !0, this.Zx.stale ||= ss.Zx), this.frame - ss.seen > 120 && (this.records.delete(ss.unit), this.freeSlots.push(ss.slot), ss.recorded && (this.bundleOf(ss).stale = !0)))
        }, this.argsBuffer = this.createArgsBuffer(), this.direct = function(ss) {
          var Qs, fs;
          let Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Qs = null === (fs = globalThis.navigator) || void 0 === fs ? void 0 : fs.userAgent) && void 0 !== Qs ? Qs : "";
          const ws = ss.adapterInfo;
          return "intel" === (null === ws || void 0 === ws ? void 0 : ws.vendor) && "gen-12lp" === ws.architecture && Ts.includes("Windows")
        }(ss), (0, iD.F)(this.direct)
      }
      WC() {
        this.frame++, this.drawn = 0, this.directThisFrame = this.direct, (0, iD.F)(this.directThisFrame)
      }
      add(ss, Qs, fs, Ts) {
        let ws = this.records.get(ss);
        return ws || (ws = this.createRecord(ss), this.records.set(ss, ws)), ws.recorded && YD(ws, Qs) || (this.bundleOf(ws).stale = !0), this.place(ws, Qs, fs, Ts), ws
      }
      bundleOf(ss) {
        return ss.Zx ? this.Zx : this.main
      }
      addAgain(ss, Qs, fs, Ts) {
        ss.recorded || (this.bundleOf(ss).stale = !0), this.place(ss, Qs, fs, Ts)
      }
      place(ss, Qs, fs, Ts) {
        ss.seen = this.frame, ss.Zx && null === ss.draw && (this.Zx.stale = !0), ss.draw = Qs, this.drawn++, fs && this.slots.write(ss.slot, fs, Ts) && (this.slotsFrom = Math.min(this.slotsFrom, ss.slot), this.slotsTo = Math.max(this.slotsTo, ss.slot));
        const ws = this.args,
          Ds = 5 * ss.slot;
        ws[Ds] === Qs.count && ws[Ds + 1] === Qs.instances && ws[Ds + 2] === Qs.first || (ws[Ds] = Qs.count, ws[Ds + 1] = Qs.instances, ws[Ds + 2] = Qs.first, this.argsDirty = !0, this.Zx.stale ||= ss.Zx)
      }
      NH() {
        this.records.forEach(this.endRecordFrame), this.argsDirty && !this.directThisFrame && (this.device.queue.writeBuffer(this.argsBuffer, 0, this.args, 0, 5 * this.slotCount), this.argsDirty = !1), this.slotsTo >= 0 && (this.slots.upload(this.slotsFrom, this.slotsTo + 1), this.slotsFrom = Number.POSITIVE_INFINITY, this.slotsTo = -1)
      }
      forEachDrawn(ss) {
        for (const Qs of this.records.values()) Qs.draw && Qs.seen === this.frame && !Qs.Zx && ss(Qs.draw, this.slots.data, Qs.slot * Bw / 4)
      }
      resourceDestroyed(ss) {
        this.main.stale ||= this.main.Vl.has(ss), this.Zx.stale ||= this.Zx.Vl.has(ss)
      }
      execute(ss, Qs, fs) {
        if (0 === this.drawn) return 0;
        if (this.directThisFrame) return this.encode(ss, Qs, fs, "direct"), this.drawn;
        const Ts = this.host.sceneGroup(Qs);
        if (!Ts) return this.main.bundle = null, this.Zx.bundle = null, this.recordedSceneGroup = null, this.encode(ss, Qs, fs, "direct"), this.drawn;
        this.recordedTarget === fs && this.recordedSceneGroup === Ts || (this.recordedTarget = fs, this.recordedSceneGroup = Ts, this.main.stale = !0, this.Zx.stale = !0);
        const ws = this.main,
          Ds = this.Zx;
        let Ks = !1;
        !ws.stale && ws.bundle || (ws.bundle = this.record(Qs, fs, Ts, "indirect"), Ks = !0);
        const ls = (0, iD.i)();
        return (Ds.stale || this.rangedEpoch !== ls) && (this.rangedEpoch = ls, Ds.bundle = this.drawsRanged() ? this.record(Qs, fs, Ts, "Zx") : this.noRangedBundle(), Ks = !0), Ks && (this.bundles = Ds.bundle ? [ws.bundle, Ds.bundle] : [ws.bundle]), ss.executeBundles(this.bundles), ss.setBindGroup(0, Ts), this.drawn
      }
      record(ss, Qs, fs, Ts) {
        const ws = this.device.createRenderBundleEncoder({
          label: "Zx" === Ts ? "thin-bases-ranged" : "thin-bases",
          colorFormats: ss._colorFormat ? [ss._colorFormat] : [],
          depthStencilFormat: ss._depthStencilFormat,
          sampleCount: ss._sampleCount
        });
        return ws.setBindGroup(0, fs), this.encode(ws, ss, Qs, Ts), ws.finish()
      }
      noRangedBundle() {
        for (const ss of this.records.values()) ss.Zx && (ss.recorded = !1);
        return this.Zx.Vl.clear(), this.Zx.stale = !1, null
      }
      drawsRanged() {
        for (const ss of this.records.values())
          if (ss.Zx && ss.draw) return !0;
        return !1
      }
      encode(ss, Qs, fs, Ts) {
        const ws = [];
        for (const Fs of this.records.values()) "direct" !== Ts && Fs.Zx !== ("Zx" === Ts) || (Fs.recorded = !1, Fs.draw && ws.push(Fs));
        ws.sort(gD);
        const Ds = "direct" === Ts ? null : "Zx" === Ts ? this.Zx : this.main;
        null === Ds || void 0 === Ds || Ds.Vl.clear(), this.binder.reset();
        let Ks = !1;
        for (const Fs of ws) {
          var ls;
          const ws = Fs.draw,
            vs = this.host.pipelineFor(ws, Qs, fs);
          if (!vs) {
            this.host.pipelineCompiling(ws, fs) ? Ks = !0 : Ds && this.keep(Fs, ws, Ds.Vl);
            continue
          }
          let Us;
          if (Fs.Zx && "indirect" !== Ts) {
            const ss = Fs.unit.owner;
            Us = "direct" === Ts && (0, iD.q)(ss) || (0, iD.l)(ss) || void 0
          }
          if (Ds && this.keep(Fs, ws, Ds.Vl), 0 === (null === (ls = Us) || void 0 === ls ? void 0 : ls.count)) continue;
          this.binder.bind(ss, ws, vs, this.slots.bindGroup, Fs.slot * Bw);
          const Hs = 5 * Fs.slot;
          if ("indirect" === Ts) {
            ws.indexBuffer ? ss.drawIndexedIndirect(this.argsBuffer, 4 * Hs) : ss.drawIndirect(this.argsBuffer, 4 * Hs);
            continue
          }
          const as = this.args;
          Us ? zD(ss, null !== ws.indexBuffer, as, Hs, Us) : ws.indexBuffer ? ss.drawIndexed(as[Hs], as[Hs + 1], as[Hs + 2], 0, 0) : ss.draw(as[Hs], as[Hs + 1], as[Hs + 2], 0)
        }
        Ds && (Ds.stale = Ks)
      }
      keep(ss, Qs, fs) {
        ss.recorded = !0, ss.pipelineKey = Qs.pipelineKey, ss.materialGroup = Qs.material.bindGroup, ss.vertexBuffers.length = 0, ss.vertexBuffers.push(...Qs.vertexBuffers), ss.vertexOffsets = Qs.vertexOffsets, ss.indexBuffer = Qs.indexBuffer, ss.indexFormat = Qs.indexFormat;
        for (const Ts of Qs.vertexBuffers) fs.add(Ts);
        Qs.indexBuffer && fs.add(Qs.indexBuffer), fs.add(Qs.material.buffer);
        for (const Ts of Qs.material.bound) Ts && fs.add(Ts)
      }
      createRecord(ss) {
        let Qs = this.freeSlots.pop();
        return void 0 === Qs && (Qs = this.slotCount++, this.grow()), {
          unit: ss,
          slot: Qs,
          Zx: void 0 !== (0, iD.l)(ss.owner),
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
        if (this.slots.ensure(this.slotCount) && (this.slotsFrom = 0, this.slotsTo = this.slotCount - 1, this.main.stale = !0, this.Zx.stale = !0), 5 * this.slotCount > this.args.length) {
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

    function zD(ss, Qs, fs, Ts, ws) {
      const Ds = fs[Ts + 1],
        Ks = ws.data;
      for (let ls = 0; ls < ws.count; ls++) {
        const ws = Math.min(Ks[2 * ls], Ds),
          Fs = Math.min(Ks[2 * ls + 1], Ds - ws);
        0 !== Fs && (Qs ? ss.drawIndexed(fs[Ts], Fs, fs[Ts + 2], 0, ws) : ss.draw(fs[Ts], Fs, fs[Ts + 2], ws))
      }
    }

    function YD(ss, Qs) {
      if (ss.pipelineKey !== Qs.pipelineKey || ss.materialGroup !== Qs.material.bindGroup || ss.indexBuffer !== Qs.indexBuffer || ss.indexFormat !== Qs.indexFormat || ss.vertexOffsets !== Qs.vertexOffsets || ss.vertexBuffers.length !== Qs.vertexBuffers.length) return !1;
      for (let fs = 0; fs < ss.vertexBuffers.length; fs++)
        if (ss.vertexBuffers[fs] !== Qs.vertexBuffers[fs]) return !1;
      return !0
    }

    function gD(ss, Qs) {
      return DD(ss.draw, Qs.draw)
    }
    const bD = new WeakMap,
      WD = {
        depth: !1,
        sunShadow: !1
      };

    function XD(ss, Qs) {
      let fs = bD.get(ss);
      fs || (fs = new Map, bD.set(ss, fs));
      const Ts = `${Qs.depth?"-depth":""}${Qs.sunShadow?"-shadow":""}${Qs.shadowMask?"-mask":""}`;
      let ws = fs.get(Ts);
      if (!ws) {
        const Ds = [{
          binding: oQ.d,
          visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          buffer: {
            type: "uniform",
            minBindingSize: oQ.g
          }
        }, {
          binding: oQ.y,
          visibility: GPUShaderStage.VERTEX,
          buffer: {
            type: "read-only-storage"
          }
        }];
        Qs.depth && Ds.push({
          binding: oQ.q,
          visibility: GPUShaderStage.FRAGMENT,
          texture: {
            sampleType: "unfilterable-float"
          }
        }), Qs.sunShadow && Ds.push(... function() {
          const ss = GPUShaderStage.FRAGMENT,
            Qs = oQ.s;
          return [{
            binding: Qs.uniform,
            visibility: ss,
            buffer: {
              type: "uniform"
            }
          }, {
            binding: Qs.Wa,
            visibility: ss,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: Qs.special,
            visibility: ss,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: Qs.volume,
            visibility: ss,
            texture: {
              sampleType: "float",
              viewDimension: "3d"
            }
          }, {
            binding: Qs.sampler,
            visibility: ss,
            sampler: {
              type: "filtering"
            }
          }, {
            binding: Qs.entities,
            visibility: ss,
            buffer: {
              type: "read-only-storage"
            }
          }, {
            binding: Qs.entityGrids,
            visibility: ss,
            buffer: {
              type: "read-only-storage"
            }
          }]
        }()), Qs.shadowMask && Ds.push({
          binding: oQ.v,
          visibility: GPUShaderStage.FRAGMENT,
          texture: {
            sampleType: "unfilterable-float"
          }
        }), ws = ss.createBindGroupLayout({
          label: `${Qs.depth?"terrain-":""}shader-pack-inputs${Ts}`,
          entries: Ds
        }), fs.set(Ts, ws)
      }
      return ws
    }

    function RD(ss) {
      return XD(ss, WD)
    }

    function PD(ss, Qs) {
      if (!Qs) return !1;
      const fs = (0, SQ.i)(ss);
      return !!fs && vT(fs, Qs)
    }

    function oD(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (!pT(Qs)) return [];
      return [XD(ss, {
        depth: tT(Qs.packVariant),
        sunShadow: PD(Qs.packVariant, fs),
        shadowMask: Ts
      })]
    }
    class SD {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.device = ss, this.sunShadow = fs, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(oQ.g), this.groups = new Map, this.depthView = null, this.maskView = null, this.buffer = ss.createBuffer({
          label: "shader-pack-inputs",
          size: oQ.g,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        const Ts = (0, oQ.z)(Qs);
        this.textures = ss.createBuffer({
          label: "shader-pack-textures",
          size: Ts.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), ss.queue.writeBuffer(this.textures, 0, Ts), this.bindGroup = ss.createBindGroup({
          label: "shader-pack-inputs",
          layout: RD(ss),
          entries: this.entries()
        })
      }
      entries() {
        return [{
          binding: oQ.d,
          resource: {
            buffer: this.buffer
          }
        }, {
          binding: oQ.y,
          resource: {
            buffer: this.textures
          }
        }]
      }
      write(ss, Qs, fs) {
        (0, oQ.C)(this.data, {
          seconds: ss.seconds(),
          lit: fs,
          renderOffset: ss.renderOffset(),
          wfs: ss.wfs(),
          eyePosition: Qs,
          shadowDirection: ss.shadowDirection()
        }), this.device.queue.writeBuffer(this.buffer, 0, this.data)
      }
      bindGroupFor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Ts = Qs ? this.sunShadow : null;
        if ((Qs || fs) && !Ts) throw new Error("A shader pack program binds sun shadows on a page without them");
        if (!ss && !Ts) return this.bindGroup;
        (ss && ss !== this.depthView || fs && fs !== this.maskView) && (this.depthView = null !== ss && void 0 !== ss ? ss : this.depthView, this.maskView = null !== fs && void 0 !== fs ? fs : this.maskView, this.groups.clear());
        const ws = (ss ? 1 : 0) | (Ts ? 2 : 0) | (fs ? 4 : 0);
        let Ds = this.groups.get(ws);
        if (!Ds) {
          const Qs = this.entries();
          ss && Qs.push({
            binding: oQ.q,
            resource: ss
          }), Ts && Qs.push(...Ts.entries()), fs && Qs.push({
            binding: oQ.v,
            resource: fs
          }), Ds = this.device.createBindGroup({
            label: `${ss||fs?"terrain-":""}shader-pack-inputs${ss?"-depth":""}${Ts?"-shadow":""}${fs?"-mask":""}`,
            layout: XD(this.device, {
              depth: !!ss,
              sunShadow: !!Ts,
              shadowMask: !!fs
            }),
            entries: Qs
          }), this.groups.set(ws, Ds)
        }
        return Ds
      }
      bind(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        ss.setBindGroup(oQ.f, this.bindGroupFor(Qs, fs, Ts))
      }
    }

    function sK(ss, Qs, fs) {
      if (ss.gpuVersion === Qs.gpuBuffersVersion) return !0;
      let Ts;
      do {
        if (Ts = Qs.gpuBuffersVersion, !QK(ss, Qs, fs)) return !1
      } while (Qs.gpuBuffersVersion !== Ts);
      return ss.gpuVersion = Ts, ss.fitInstances = 0, !0
    }

    function QK(ss, Qs, fs) {
      let Ts = null;
      for (let Ds = 0; Ds < ss.slotData.length; Ds++) {
        var ws;
        const Ks = ss.slotData[Ds],
          ls = Ks ? Qs.gpuBuffer(Ks) : fs;
        if (!ls) return !1;
        Ks && ss.layout.instanceEnds[Ds] < 0 && Qs.cover(Ks, Number.POSITIVE_INFINITY), ss.buffers[Ds] = ls;
        const Fs = ss.cQs[Ds] + (Ks ? Qs.gpuOffset(Ks) : 0);
        Fs !== (null !== (ws = Ts) && void 0 !== ws ? ws : ss.offsets)[Ds] && (Ts ??= ss.offsets.slice(), Ts[Ds] = Fs), ss.ends[Ds] = Ks ? Qs.gpuEnd(Ks) : ls.size
      }
      return Ts && (ss.offsets = Ts), !0
    }

    function fK(ss, Qs, fs, Ts) {
      if (Qs <= ss.fitInstances) return null;
      const {
        layout: ws,
        ends: Ds,
        offsets: Ks,
        slotData: ls,
        cQs: Fs
      } = ss;
      let vs = !1;
      for (let Us = 0; Us < ws.buffers.length; Us++) {
        const ss = ws.instanceEnds[Us];
        if (ss < 0) continue;
        const Ts = (Qs - 1) * ws.buffers[Us].arrayStride + ss;
        if (Ds[Us] - Ks[Us] < Ts) return {
          index: Us,
          needed: Ts
        };
        const Hs = ls[Us];
        Hs && fs.cover(Hs, Fs[Us] + Ts) && (vs = !0)
      }
      return vs && sK(ss, fs, Ts), ss.fitInstances = Qs, null
    }
    var TK = fs(39828),
      wK = fs(39858);
    const DK = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
      KK = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
      lK = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
      FK = `((vertexInputs.aPackedLightLevels >> 16u) | ${rQ.b.placed}u)`,
      vK = "u32(vertexInputs.aShaderPackItem.x)",
      UK = `${rQ.b.lifeform}u`;

    function HK(ss) {
      return "item" === ss.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
    }
    const aK = "bloxdSpEnchant",
      BK = "floor(finalWorld[3].xyz)";

    function OK(ss, Qs, fs) {
      return "placed" === Qs.kind && ss.reads[fs].includes("bloxdFragmentBlockPosition")
    }

    function AK(ss, Qs) {
      let [fs, Ts] = ss;
      return fs === Qs.point && Ts === Qs.code
    }

    function MK(ss, Qs) {
      var fs;
      return null === (fs = ss.find((ss => ss[Qs]))) || void 0 === fs ? void 0 : fs[Qs]
    }

    function yK(ss, Qs) {
      const fs = MK(ss, "texture"),
        Ts = MK(ss, "enchantTier"),
        ws = MK(ss, "glow"),
        Ds = MK(ss, "overlay"),
        Ks = Ds ? Qs.filter((ss => AK(ss, Ds))).length : 0;
      return Ds && 1 === Ks ? {
        texture: fs,
        overlay: Ds,
        enchantTier: Ts,
        glow: ws
      } : {
        texture: fs,
        enchantTier: Ts,
        glow: ws
      }
    }

    function eK(ss) {
      if ("item" === ss.kind) {
        return {
          vertexFlags: `(${vK} & 0xffffu)`,
          varying: "vPackItem",
          value: vK,
          flags: "(fragmentInputs.vPackItem & 0xffffu)",
          enchantTier: "(fragmentInputs.vPackItem >> 16u)"
        }
      }
      return ss.defines.BLOXD_LIGHT_WORD ? {
        vertexFlags: FK,
        varying: "vPackFlags",
        value: FK,
        flags: "fragmentInputs.vPackFlags",
        enchantTier: "0u"
      } : null
    }

    function nK(ss) {
      return "lifeform" === ss.kind ? UK : "0u"
    }

    function NK(ss) {
      return !!ss.BLOXD_PLUGIN_ENCHANTMENT
    }

    function cK(ss, Qs) {
      const {
        enchantTier: fs
      } = Qs;
      return fs && NK(Qs.defines) && "lifeform" === Qs.kind && ZK(ss, "enchantTier") ? fs : null
    }

    function GK(ss, Qs) {
      return NK(Qs.defines) && ZK(ss, "enchantSpeed")
    }

    function jK(ss) {
      const {
        overlay: Qs,
        defines: fs
      } = ss;
      if (!Qs || !fs.DIFFUSE) return null;
      const Ts = fs.VERTEXCOLOR || fs.INSTANCESCOLOR && fs.INSTANCES;
      return `vec4f(${Qs.colour}.rgb * uniforms.vDiffuseInfos.y${Ts?" * fragmentInputs.vColor.rgb":""}, ${Qs.colour}.a)`
    }
    const CK = "fragmentInputs.vPackTexture";

    function kK(ss) {
      const {
        atlas: Qs,
        defines: fs,
        texture: Ts
      } = ss;
      if (Qs || !fs.DIFFUSE) return null;
      if (Ts) return {
        texture: "diffuseSampler",
        ...Ts
      };
      const ws = {
        texture: "diffuseSampler",
        cells: null,
        layers: [],
        uv: `fragmentInputs.${1===fs.DIFFUSEDIRECTUV?"vMainUV1":2===fs.DIFFUSEDIRECTUV?"vMainUV2":"vDiffuseUV"}`
      };
      if ("box" !== ss.kind) return ws;
      if (!fs.BLOXD_PLUGIN_ANIMATED) return {
        ...ws,
        id: CK
      };
      const Ds = Gs.e.WGSL,
        Ks = (0, Gs.Gb)(Ds, "uAnimStatesNum"),
        ls = (0, Gs.kb)(Ds, (0, TK.d)(Ds), Ks),
        Fs = "fragmentInputs.vMainUV1";
      return {
        texture: "diffuseSampler",
        cells: `vec2f(1.0, ${Ks})`,
        layers: [ls],
        uv: `vec2f(${Fs}.x, ${Fs}.y * ${Ks} - ${ls})`,
        levelUv: Fs,
        id: CK
      }
    }

    function hK(ss, Qs) {
      return "box" === Qs.kind && !!ss.hooks.surface && null !== kK(Qs)
    }

    function ZK(ss, Qs) {
      return ss.reads.fragment.includes(Qs)
    }

    function LK(ss) {
      return !!ss.BLOXD_LIGHTING && !ss.BLOXD_UNLIT
    }

    function dK(ss, Qs, fs, Ts) {
      const ws = ss.filter((ss => {
        let [fs, Ts] = ss;
        return "CUSTOM_FRAGMENT_BEFORE_FOG" === fs && Ts === Qs
      }));
      if (1 !== ws.length) throw new Error(`A model program for shader packs has ${0===ws.length?"no":"more than one"} ${Ts} code before fog (lite/modelShaderPack.ts)`);
      return ss.map((ss => ss === ws[0] ? [ss[0], fs] : ss))
    }

    function tK(ss, Qs, fs, Ts) {
      const {
        hooks: ws
      } = ss, {
        kind: Ds,
        defines: Ks
      } = Qs, ls = [...fs];
      var Fs;
      Qs.atlas && ws.surface && ls.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", MT("atlasIdxIn")]), "item" === Ds && ls.push(["CUSTOM_VERTEX_DEFINITIONS", (0, Gs.g)(Gs.e.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "\nfn bloxdSpQuarterTurns(v: vec2f, quarters: u32) -> vec2f {\n    let c = select(select(0.0, -1.0, quarters == 2u), 1.0, quarters == 0u);\n    let s = select(select(0.0, -1.0, quarters == 3u), 1.0, quarters == 1u);\n    return vec2f(v.x * c - v.y * s, v.x * s + v.y * c);\n}\nfn bloxdSpItemLocalPosition(position: vec3f, item: vec4f) -> vec3f {\n    let p = position * item.y + vec3f(0.0, item.z, 0.0);\n    let turn = u32(item.w);\n    let yz = bloxdSpQuarterTurns(p.yz, turn >> 2u);\n    let zx = bloxdSpQuarterTurns(vec2f(yz.y, p.x), turn & 3u);\n    return vec3f(zx.y, yz.x, zx.x);\n}\n"]), hK(ss, Qs) && ls.push(["CUSTOM_VERTEX_DEFINITIONS", (0, Gs.g)(Gs.e.WGSL, "aShaderPackItem", "vec4")], ["CUSTOM_VERTEX_DEFINITIONS", "varying vPackTexture: u32;"], ["CUSTOM_VERTEX_MAIN_END", (Fs = "vertexInputs.aShaderPackItem.x", `\tvertexOutputs.vPackTexture = select(0u, ${OT}[min(u32(${Fs}) - 1u, arrayLength(&${OT}) - 1u)], ${Fs} > 0.5);\n`)]);
      const vs = eK(Qs);
      vs && (ws.surface || ws.light) && ls.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${vs.varying}: u32;`], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.${vs.varying} = ${vs.value};`]);
      let Us = Ts;
      if (OK(ss, Qs, "fragment") && (ls.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackCell: vec3i;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackCell = vec3i(${BK});`]), Us = [...Us, ["CUSTOM_FRAGMENT_MAIN_BEGIN", "bloxdSpCell = vec3f(fragmentInputs.vPackCell);"]]), ZK(ss, "localPosition") && ls.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackLocalPosition: vec3f;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackLocalPosition = ${HK(Qs)};`]), NK(Ks) && ws.surface) {
        GK(ss, Qs) && ls.push(["CUSTOM_VERTEX_DEFINITIONS", "flat varying vPackEnchantSpeed: f32;"], ["CUSTOM_VERTEX_MAIN_END", "vertexOutputs.vPackEnchantSpeed = vertexInputs.aEnchantmentSpeed;"]);
        const fs = cK(ss, Qs);
        fs && ls.push(["CUSTOM_VERTEX_DEFINITIONS", "varying vPackEnchantTier: u32;"], ["CUSTOM_VERTEX_MAIN_END", `vertexOutputs.vPackEnchantTier = u32(${fs});`]);
        const Ts = (0, Gs.ub)(Gs.e.WGSL, "color", "mix(color.xyz, bloxdSpSurface.enchantColour.rgb, bloxdSpSurface.enchantColour.a)");
        Us = [...dK(Us, (0, wK.k)(Gs.e.WGSL), Ts, "enchantment"), ["CUSTOM_FRAGMENT_DEFINITIONS", (0, wK.e)(aK)]]
      }
      const {
        overlay: Hs
      } = Qs;
      Hs && jK(Qs) && ws.surface && (Us = Us.filter((ss => !AK(ss, Hs))));
      const as = ws.light ? function(ss) {
        return "placed" === ss.kind ? {
          name: "terrain",
          engine: (0, XQ.ab)(Gs.e.WGSL),
          pack: (0, XQ.ob)(Gs.e.WGSL)
        } : ss.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
          name: "entity",
          engine: (0, XQ.T)(Gs.e.WGSL),
          pack: (0, XQ.lb)(Gs.e.WGSL)
        } : null
      }(Qs) : null;
      if (as && (Us = dK(Us, as.engine, as.pack, `${as.name} light`), "placed" !== Ds && LK(Ks))) {
        const ss = Ks.BLOXD_UNIFORM_ENTITY_LIGHT ? (0, Gs.Gb)(Gs.e.WGSL, "uEntityLightLevels") : (0, Gs.Mb)(Gs.e.WGSL, "aLightLevels");
        ls.push(["CUSTOM_VERTEX_DEFINITIONS", `varying ${XQ.e}: vec4f;`], ["CUSTOM_VERTEX_MAIN_END", (0, XQ.nb)(Gs.e.WGSL, ss)])
      }
      return {
        vertexCode: ls,
        fragmentCode: Us
      }
    }

    function JK(ss, Qs, fs, Ts) {
      return lT(ss, Qs, fs, Ts, "model")
    }
    const rK = "\t@builtin(position) position: vec4f,\n";

    function uK(ss, Qs) {
      const fs = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(ss)[0];
      return `${fs}${Qs}${ss.slice(fs.length)}`
    }

    function IK(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const {
        hooks: ws
      } = Qs, Ds = vT(Qs, Ts), {
        kind: Ks,
        defines: ls
      } = fs, Fs = function(ss, Qs) {
        var fs, Ts, ws, Ds;
        const {
          defines: Ks
        } = Qs, ls = eK(Qs), Fs = !!Ks.FOG, vs = NK(Ks), Us = null !== (fs = null === ls || void 0 === ls ? void 0 : ls.enchantTier) && void 0 !== fs ? fs : cK(ss, Qs) ? "fragmentInputs.vPackEnchantTier" : "0u", Hs = "lifeform" === Qs.kind && !Ks.ALPHAFROMDIFFUSE;
        return {
          vertexFlags: null !== (Ts = null === ls || void 0 === ls ? void 0 : ls.vertexFlags) && void 0 !== Ts ? Ts : nK(Qs),
          vertexLocalPosition: HK(Qs),
          flags: null !== (ws = null === ls || void 0 === ls ? void 0 : ls.flags) && void 0 !== ws ? ws : nK(Qs),
          normal: "normalW",
          alpha: Hs ? "alpha * baseColor.a" : "alpha",
          alphaOut: Hs ? "baseColor.a" : "alpha",
          lambert: "diffuseBase.r",
          diffuse: "diffuseColor",
          emissive: "emissiveColor",
          ambient: "uniforms.vAmbientColor",
          fogColour: Fs ? "frame.vFogColor" : "vec3f(0.0)",
          fogAlpha: Fs ? "1.0 - fog" : "0.0",
          enchantTier: Us,
          enchantColour: vs ? `${aK}(fragmentInputs.vEnchantRgbAndRotY, fragmentInputs.vPositionAndAnimTick, baseColor.rgb)` : "vec4f(0.0)",
          enchantSpeed: GK(ss, Qs) ? "fragmentInputs.vPackEnchantSpeed" : "0.0",
          localPosition: ZK(ss, "localPosition") ? "fragmentInputs.vPackLocalPosition" : "vec3f(0.0)",
          overlayColour: jK(Qs),
          glow: null !== (Ds = Qs.glow) && void 0 !== Ds ? Ds : null
        }
      }(Qs, fs), vs = ss.textures.filter((ss => /^textureAtlas\d+$/.test(ss.name))).length, Us = fs.atlas && vs > 0 ? {
        count: vs,
        layers: fs.atlas.layers,
        width: fs.atlas.width,
        sampler: "textureAtlas0Sampler",
        frame: ss.material.slots.has("uAnimDataPerTex") ? (Qs, fs) => sw(Qs, fs, function(ss) {
          const Qs = ss.material.stridedArrays.includes("uAnimDataPerTex") ? ".el" : "";
          return {
            kH: "frame.animTick",
            stride: "uniforms.uAnimData.y",
            count: "uniforms.uAnimData.z",
            perTexture: ss => `uniforms.uAnimDataPerTex[${ss}]${Qs}`
          }
        }(ss)) : null
      } : null, Hs = "placed" === Ks ? "var<private> bloxdSpCell: vec3f;\nfn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\tlet bloxdSpBehind = bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0);\n\tlet bloxdSpInside = all(abs(bloxdSpBehind - bloxdSpCell - 0.5) <= vec3f(0.5 + 1.0 / 256.0));\n\treturn select(vec3i(floor(bloxdSpBehind)), vec3i(bloxdSpCell), bloxdSpInside) + bloxdRenderOffset();\n}\n" : "fn bloxdFragmentBlockPosition(bloxdSpPosition: vec3f, bloxdSpNormal: vec3f) -> vec3i {\n\treturn vec3i(floor(bloxdSpPosition - bloxdSpNormal * (1.0 / 64.0))) + bloxdRenderOffset();\n}\n", as = null !== Us && void 0 !== Us ? Us : kK(fs), Bs = function(ss, fs) {
        let Ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
        return `${(0,oQ.B)()}${HT(Qs,fs)}${Ts}${eT(ss)}${wT}${Hs}${Qs.code}`
      };
      let {
        vertex: Os,
        fragment: As
      } = ss;
      const Ms = NT(ws, Fs);
      if (Ms) {
        const ss = OK(Qs, fs, "vertex") ? `\tbloxdSpCell = ${BK};\n` : "";
        Os = JK(Os, DK, `${ss}${Ms.slice(1)}${DK}`, "vertex")
      }
      const ys = `${aT(Qs,Ds,function(ss,Qs){return Qs.TWOSIDEDLIGHTING?ss:`select(-(${ss}), ${ss}, fragmentInputs.frontFacing)`}(Fs.normal,ls),Fs.flags)}${cT(ws,Qs.strict,Qs.program,as,Fs)}`;
      ys && (As = JK(As, KK, `${ys.slice(1)}${KK}`, "surface")), Ds && Qs.sunShadow && !ls.TWOSIDEDLIGHTING && (As = JK(As, rK, `${rK}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
      const es = CT(ws);
      if (es) {
        const ss = jT(ws, LK(ls), !0, Fs);
        As = JK(As, lK, `${ss}${es.slice(1)}${lK}`, "light")
      }
      const ns = hK(Qs, fs) ? AT : "";
      return {
        ...ss,
        vertex: uK(Os, Bs(Us, !1, ns)),
        fragment: uK(As, Bs(as, Ds))
      }
    }
    const pK = {
      name: "earthSky",
      uniqueId: -1
    };
    class xK {
      constructor(ss, Qs) {
        this.resources = ss, this.epoch = Qs, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
      }
      release() {
        for (const ss of this.instances.values()) ss.released = !0, this.resources.destroyBuffer(ss.buffer);
        this.instances.clear()
      }
    }

    function qK(ss) {
      return ss.failed && null !== ss.packGroup
    }
    class mK {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new mD,
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new xD;
        this.device = ss, this.resources = Qs, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.eQs = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new TD, this.sceneLayout = void 0, this.frameLayout = void 0, this.frameUniforms = new Float32Array(108), this.frameBuffer = void 0, this.meshSlots = void 0, this.zeroBuffer = void 0, this.programs = new Map, this.earthSkyProgram = null, this.earthSkyUniforms = null, this.earthSkyFrom = null, this.drawDefines = void 0, this.modelUniforms = new CD((ss => this.modelSlot(ss).instances.values())), this.vertexLayouts = void 0, this.inputs = new WeakMap, this.unbuildable = new Set, this.linePrograms = new Map, this.materials = new WeakMap, this.pipelines = new Map, this.compiling = 0, this.warnOnce = (0, uQ.c)("Lite: "), this.renderStates = new nD(this.warnOnce), this.nextProgramId = 0, this.frame = 0, this.packInputs = null, this.sunShadow = null, this.caster = {}, this.casterWorlds = new Float32Array(0), this.view = void 0, this.steadyPhase = 0, this.keepSteadyBase = (ss, Qs) => this.keepSteady(ss, Qs), this.lists = void 0, this.slotCount = 0, this.eQs = Ts, this.modelMeshes = ws, this.lists = new wD(ws, Ts, this, this.warnOnce), this.drawDefines = new AD(Qs, this.warnOnce, ((ss, Qs, fs) => this.programWithModel(ss, Qs, fs)), qK), this.vertexLayouts = new LD(Qs, ss.limits, this.warnOnce), this.sceneLayout = kQ(ss), this.frameLayout = ss.createBindGroupLayout({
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
        }), this.meshSlots = new JD(ss, this.frameLayout, this.frameBuffer, "meshes-per-draw"), this.zeroBuffer = ss.createBuffer({
          label: "meshes-zero-attribute",
          size: 16,
          usage: GPUBufferUsage.VERTEX
        }), this.thinBundle = new ED(ss, new JD(ss, this.frameLayout, this.frameBuffer, "thin-bases-slots"), {
          pipelineFor: (ss, Qs, fs) => this.pipelineFor(ss, Qs, fs),
          pipelineCompiling: (ss, Qs) => !ss.program.failed && !1 !== this.pipelines.get(`${ss.pipelineKey}|${Qs}`),
          sceneGroup: ss => {
            const Qs = fs(ss);
            return Qs || this.warnOnce("scene-group", "no render task draws to this target: thin bases are drawn without a bundle"), Qs
          }
        }), Qs.onDestroy = ss => {
          this.thinBundle.resourceDestroyed(ss)
        }, this.skyLastRenderable = this.renderable(1e3, !1, this.lists.skyDraws), this.opaqueRenderable = this.renderable(150, !1, this.lists.opaqueDraws, this.thinBundle), this.transparentRenderable = this.renderable(300, !0, this.lists.transparentDraws), this.frontRenderable = this.renderable(400, !0, this.lists.frontDraws)
      }
      renderable(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const ws = {
          order: ss,
          isTransparent: Qs,
          _direct: !Qs,
          bind: (ss, Qs) => this.createBinding(ws, Qs, fs, Ts)
        };
        return ws
      }
      get pipelinesCompiling() {
        return this.compiling
      }
      prepare(ss, Qs, fs) {
        var Ts;
        let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        this.frame++, this.view = Qs, this.drawDefines.view = Qs, this.thinBundle.WC(), this.writeFrameUniforms();
        const Ds = null !== (Ts = null === ws || void 0 === ws ? void 0 : ws.defineFor("model")) && void 0 !== Ts ? Ts : 0;
        this.drawDefines.modelPackVariant = Ds, ws && 0 !== Ds && (this.packInputs ??= new SD(this.device, ws.textureLayers(), this.sunShadow), this.packInputs.write(ws, Qs.eye, ws.rA())), this.lists.clear(), this.slotCount = 0;
        const Ks = ss.activeCamera;
        this.eQs.select(Ks, this.keepSteadyBase), this.modelMeshes.select(Ks, Qs), fs && this.pushEarthSky(fs), this.lists.collect(ss), this.thinBundle.NH(), this.uploadMeshSlots()
      }
      pushDraws(ss, Qs, fs, Ts, ws, Ds) {
        let Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
        const ls = Ds.length;
        for (let Fs = 0; Fs < fs; Fs++) {
          const fs = Qs[Fs];
          let ls = this.retainedDraw(ss, fs, Ts, ws);
          if (void 0 === ls && (ls = this.drawFor(ss, fs, Ts, ws), this.retain(fs, ls)), ls) {
            const ss = fs.owner,
              Qs = Ks ? Ks[Fs] : -1;
            ls.slotOffset = Qs < 0 ? this.writeMeshSlot(ss.getWorldMatrix().m, ss.visibility) : this.writeMeshSlot(this.modelMeshes.worlds, this.modelMeshes.visibility[Qs], 16 * Qs), Ds.push(ls)
          }
        }
        return Ds.length - ls
      }
      bundleDraws(ss, Qs, fs) {
        let Ts = 0;
        for (const ws of Qs) {
          let Qs = this.retainedDraw(ss, ws, fs, !1);
          const Ds = void 0 !== Qs;
          if (void 0 === Qs && (Qs = this.drawFor(ss, ws, fs, !1), this.retain(ws, Qs)), Qs) {
            const ss = ws.owner,
              fs = this.thinBundle.add(ws, Qs, ss.getWorldMatrix().m, ss.visibility);
            Ds && this.steadyFrom(ws, Qs, fs), Ts++
          }
        }
        return Ts
      }
      steadyFrom(ss, Qs, fs) {
        const Ts = ss.owner,
          ws = this.eQs.base(Ts),
          Ds = Ts.material,
          {
            drawState: Ks,
            instance: ls
          } = Qs.inputs.retained;
        if (!ws || !Ds || 1 !== ss.parts.materials.length || uD(ss) !== Ds) return;
        const Fs = ws.steady ??= {
          unit: ss,
          material: Ds,
          visibility: 1,
          draw: Qs,
          record: fs,
          drawState: Ks,
          instance: ls,
          bindGroup: null,
          gpuVersion: -1,
          fitInstances: 0,
          worldFlag: -1,
          handedFrame: -1,
          phase: this.steadyPhase++ % 8
        };
        Fs.unit = ss, Fs.material = Ds, Fs.visibility = Ts.visibility, Fs.draw = Qs, Fs.record = fs, Fs.drawState = Ks, Fs.instance = ls, Fs.bindGroup = ls.bindGroup, Fs.gpuVersion = this.resources.gpuBuffersVersion, Fs.fitInstances = Qs.inputs.fitInstances, Fs.worldFlag = Ts.getWorldMatrix().updateFlag, Fs.handedFrame = this.frame
      }
      keepSteady(ss, Qs) {
        const fs = ss.steady;
        if (fs.handedFrame !== this.frame - 1 || (this.frame + fs.phase) % 8 === 0) return !1;
        const Ts = ss.mesh,
          {
            unit: ws,
            draw: Ds,
            instance: Ks,
            drawState: ls
          } = fs,
          Fs = Ts.forcedInstanceCount || Ts.CQs;
        if (!Ts.isVisible || Ts.EFs || Ts.visibility !== fs.visibility || 0 === (Ts.layerMask & Qs.layerMask) || Ts.material !== fs.material || 0 !== Ts.renderingGroupId || Ts.hasVertexAlpha || !this.drawDefines.definesHold(ls, ws, ls.instancing) || fs.gpuVersion !== this.resources.gpuBuffersVersion || !this.inputsStamped(Ds.inputs, ws, ls.instancing, Ds.program) || Ds.program.failed || Ks.released || Fs <= 0 || Fs > fs.fitInstances) return !1;
        if (Ks.frame !== this.frame && this.bindMaterial(Ks, this.modelUniforms.refreshModelUniforms(Ts.Rm(), Ks, Ks.model, this.view)), !Ks.bindable || Ks.bindGroup !== fs.bindGroup) return !1;
        const vs = Ts.computeWorldMatrix(),
          Us = vs.updateFlag !== fs.worldFlag;
        return fs.worldFlag = vs.updateFlag, Ds.instances = Fs, this.thinBundle.addAgain(fs.record, Ds, Us ? vs.m : null, fs.visibility), fs.handedFrame = this.frame, this.eQs.drawn++, !0
      }
      retainedDraw(ss, Qs, fs, Ts) {
        const ws = this.inputs.get(Qs),
          Ds = null === ws || void 0 === ws ? void 0 : ws.retained;
        if (!ws || !Ds) return;
        const {
          drawState: Ks,
          program: ls,
          instance: Fs,
          instancing: vs
        } = Ds, Us = Qs.owner;
        if (vD(Us) !== vs) return;
        const Hs = this.instanceCount(Us, vs);
        if (Hs <= 0) return null;
        if (Fs.released || ls.failed || Ks.program !== ls || !this.drawDefines.programCurrent(Ks, Qs, vs, fs) || !this.inputsStamped(ws, Qs, vs, ls) || Us.isUnIndexed !== Ds.unIndexed || this.indexKey(Qs) !== Ds.indexData) return;
        if (Ds.indexBuffer && Ds.gpuVersion !== this.resources.gpuBuffersVersion) {
          const ss = this.resources.gpuBuffer(Ds.indexData);
          if (!ss) return;
          Ds.indexBuffer = ss, Ds.gpuVersion = this.resources.gpuBuffersVersion
        }
        let as = !1;
        if (Fs.frame !== this.frame && (as = this.modelUniforms.refreshModelUniforms(ss, Fs, Fs.model, this.view)), !this.bindMaterial(Fs, as) || !this.withGpuBuffers(ws) || !this.instanceBuffersFit(Us.name, ws, Hs)) return null;
        const Bs = this.makeDraw(ls, ws, this.renderStates.renderState(Ks.model, Us, Ts, ws.state), Fs, Hs);
        return this.setRange(Bs, Qs, Ds.indexBuffer, Ds.indexData), Bs
      }
      retain(ss, Qs) {
        const fs = this.drawDefines.drawStates.get(ss);
        if (!Qs || !fs || fs.program !== Qs.program) {
          const Qs = this.inputs.get(ss);
          return void(Qs && (Qs.retained = null))
        }
        const Ts = ss.owner,
          ws = fs.instancing,
          Ds = this.indexKey(ss),
          Ks = Qs.inputs.retained;
        Ks ? (Ks.drawState = fs, Ks.instancing = ws, Ks.program = Qs.program, Ks.instance = Qs.material, Ks.indexData = Ds, Ks.unIndexed = Ts.isUnIndexed, Ks.indexBuffer = Qs.indexBuffer, Ks.gpuVersion = this.resources.gpuBuffersVersion) : Qs.inputs.retained = {
          drawState: fs,
          instancing: ws,
          program: Qs.program,
          instance: Qs.material,
          indexData: Ds,
          unIndexed: Ts.isUnIndexed,
          indexBuffer: Qs.indexBuffer,
          gpuVersion: this.resources.gpuBuffersVersion
        }
      }
      drawFor(ss, Qs, fs, Ts) {
        const ws = Qs.owner,
          Ds = uD(Qs);
        if (!Ds) return null;
        const Ks = Ds.getClassName();
        let ls = null;
        if (function(ss) {
            return "LinesMesh" === ss.getClassName()
          }(ws)) {
          if (! function(ss) {
              return "ShaderMaterial" === ss.getClassName() && "color" === ss.shaderPath
            }(Ds)) return this.warnOnce(`lines:${Ks}`, `A LinesMesh with a ${Ks} is not drawn yet (${Ds.name})`), null;
          ls = ws
        } else if ("StandardMaterial" !== Ks && "LiteMaterial" !== Ks) return this.warnOnce(`class:${Ks}`, `${Ks} is not drawn yet (${Ds.name})`), null;
        const Fs = vD(ws),
          vs = this.instanceCount(ws, Fs);
        if (vs <= 0) return null;
        const Us = ls ? this.lineProgramFor(ws, fs, Fs) : this.drawDefines.programFor(ss, Qs, Ds, fs, Fs);
        if (!Us || Us.failed) return null;
        const Hs = ls ? null : this.drawDefines.drawStates.get(Qs).model,
          as = Hs ? this.modelInstance(Hs, Us) : this.materialInstance(ws, Us);
        let Bs = !1;
        if (as.frame !== this.frame && (ls ? es(as.ubo, ls) : Bs = this.modelUniforms.refreshModelUniforms(ss, as, as.model, this.view)), !this.bindMaterial(as, Bs)) return null;
        const Os = this.meshInputs(Qs, Us, Fs);
        if (!Os || !this.instanceBuffersFit(ws.name, Os, vs)) return null;
        const As = this.indexKey(Qs);
        let Ms = null;
        if (As && !ws.isUnIndexed && (Ms = this.resources.gpuBuffer(As), !Ms)) return null;
        const ys = this.renderStates.renderState(null !== Hs && void 0 !== Hs ? Hs : Ds, ws, Ts, Os.state, ls ? "line-list" : "triangle-list"),
          ns = this.makeDraw(Us, Os, ys, as, vs);
        return this.setRange(ns, Qs, Ms, As), ns
      }
      indexKey(ss) {
        const Qs = BD(ss);
        return Qs ? this.resources.modelIndex(Qs) : null
      }
      setRange(ss, Qs, fs, Ts) {
        fs && (ss.indexBuffer = fs, ss.indexFormat = this.resources.indexFormat(Ts));
        const ws = 4 * Qs.range + (fs ? 0 : 2);
        ss.unit = Qs, ss.first = Qs.parts.DM[ws], ss.count = Qs.parts.DM[ws + 1]
      }
      makeDraw(ss, Qs, fs, Ts, ws) {
        Qs.state !== fs && (Qs.state = fs, Qs.pipelineKey = `${ss.id}|${Qs.layout.key}|${fs.key}`, Qs.pipeline = null);
        const Ds = Qs.draw ??= {
          program: ss,
          inputs: Qs,
          pipelineKey: "",
          layout: Qs.layout,
          state: fs,
          material: Ts,
          slotOffset: 0,
          vertexBuffers: Qs.buffers,
          vertexOffsets: Qs.offsets,
          indexBuffer: null,
          indexFormat: "uint16",
          first: 0,
          count: 0,
          instances: ws,
          unit: null
        };
        return Ds.program = ss, Ds.pipelineKey = Qs.pipelineKey, Ds.state = fs, Ds.material = Ts, Ds.vertexOffsets = Qs.offsets, Ds.indexBuffer = null, Ds.instances = ws, Ds
      }
      instanceCount(ss, Qs) {
        switch (Qs) {
          case "thin":
            return ss.forcedInstanceCount || ss.CQs;
          case "instanced":
            return this.prepareInstances(ss);
          case "none":
            return 1
        }
      }
      prepareInstances(ss) {
        const Qs = function(ss, Qs) {
          const fs = Qs._userInstancedBuffersStorage,
            Ts = ss.batchUploads.get(Qs);
          if (Ts) {
            var ws;
            if (Ts.layout === (null !== (ws = null === fs || void 0 === fs ? void 0 : fs.interleavedKinds) && void 0 !== ws ? ws : null)) return Ts;
            Ts.release()
          }
          return new AQ(ss, Qs, fs)
        }(this.resources, ss);
        return Qs.frame !== this.frame && Qs.pack(ss, this.modelMeshes.instanceBatch(ss), this.modelMeshes.worlds, this.frame), Qs.count
      }
      programWithModel(ss, Qs, fs) {
        const Ts = this.modelSlot(ss),
          ws = MD(Ts, ss, fs),
          Ds = this.drawDefines.modelPackKind(ss),
          Ks = Ds ? function(ss, Qs, fs, Ts) {
            const ws = (0, hs.y)(ss, Cs.h.name),
              Ds = [];
            for (const {
                feature: Fs,
                state: vs,
                active: Us
              }
              of ss.features) {
              var Ks, ls;
              const ss = Us ? null === (Ks = (ls = (0, IQ.g)(Fs)).UO) || void 0 === Ks ? void 0 : Ks.call(ls, vs) : void 0;
              ss && Ds.push(ss)
            }
            return {
              kind: Qs,
              atlas: null !== ws && void 0 !== ws && ws.active ? (0, Cs.c)(ws.state) : null,
              defines: fs,
              ...yK(Ds, Ts)
            }
          }(ss, Ds, Qs, Ts.fragmentCode) : null;
        if (Ks && function(ss) {
            const Qs = ss.defines;
            return (null === ss.atlas || !!Qs.DIFFUSE && 1 === Qs.DIFFUSEDIRECTUV) && !!Qs.NORMAL && !Qs.REFLECTION && !Qs.EMISSIVEASILLUMINATION && !Qs.LINKEMISSIVEWITHDIFFUSE
          }(Ks)) {
          const fs = this.modelPackProgram(ss, Qs, `${ws}#${Ds}#sp${this.drawDefines.modelPackVariant}`, Ts, Ks);
          if (fs && !fs.failed) return fs
        }
        const ls = this.programs.get(ws);
        if (ls || this.unbuildable.has(ws)) return null !== ls && void 0 !== ls ? ls : null;
        let Fs;
        try {
          Fs = Iw({
            defines: HD(Qs),
            vertexCode: Ts.vertexCode,
            fragmentCode: Ts.fragmentCode,
            pluginUniforms: Ts.pluginUniforms
          })
        } catch (vs) {
          return this.unbuildable.add(ws), this.warnOnce(`build:${ws}`, `could not build a program for ${ss.name}: ${String(vs)}`), null
        }
        return this.createProgram(ws, Fs, "standard")
      }
      modelPackProgram(ss, Qs, fs, Ts, ws) {
        const Ds = this.programs.get(fs);
        if (Ds || this.unbuildable.has(fs)) return null !== Ds && void 0 !== Ds ? Ds : null;
        const Ks = this.drawDefines.modelPackVariant;
        let ls;
        try {
          const ss = function(ss) {
              return (0, SQ.e)(ss, "model")
            }(Ks),
            fs = tK(ss, ws, Ts.vertexCode, Ts.fragmentCode);
          ls = IK(Iw({
            defines: HD(Qs),
            ...fs,
            pluginUniforms: Ts.pluginUniforms
          }), ss, ws, !!this.sunShadow)
        } catch (Us) {
          return this.unbuildable.add(fs), this.warnOnce(`build:${fs}`, `could not build a shader pack program for ${ss.name}, which draws without the pack: ${String(Us)}`), null
        }
        const Fs = PD(Ks, !!this.sunShadow),
          vs = {
            group: this.packInputs.bindGroupFor(null, Fs),
            layout: XD(this.device, {
              depth: !1,
              sunShadow: Fs
            })
          };
        return this.createProgram(fs, ls, function(ss) {
          return `standard-sp${ss}`
        }(Ks), vs)
      }
      lineProgramFor(ss, Qs, fs) {
        const Ts = ys(ss, fs, Qs, this.view);
        let ws = this.linePrograms.get(Ts);
        var Ds;
        return ws || (ws = this.createProgram(`lines#${Ts}`, (Ds = function(ss) {
          const Qs = new Map;
          for (let fs = 0; fs < vs.length; fs++) ss & 1 << fs && Qs.set(vs[fs], !0);
          return Qs
        }(Ts), mw({
          defines: Ds,
          vertex: xw,
          fragment: qw,
          members: [],
          structName: "MaterialUniforms"
        })), "color"), this.linePrograms.set(Ts, ws)), ws
      }
      createProgram(ss, Qs, fs) {
        var Ts;
        let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Ds = this.nextProgramId++,
          Ks = `${fs}-${Ds}`,
          ls = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
          Fs = [{
            binding: 0,
            visibility: ls,
            buffer: {
              type: "uniform"
            }
          }];
        for (const Hs of Qs.textures) Fs.push({
          binding: Hs.binding,
          visibility: ls,
          texture: {
            viewDimension: Hs.dimension
          }
        }), Fs.push({
          binding: Hs.samplerBinding,
          visibility: ls,
          sampler: {}
        });
        const vs = this.device.createBindGroupLayout({
            label: Ks,
            entries: Fs
          }),
          Us = {
            key: ss,
            id: Ds,
            kind: fs,
            program: Qs,
            vertex: this.device.createShaderModule({
              label: `${Ks}-vertex`,
              code: Qs.vertex
            }),
            fragment: this.device.createShaderModule({
              label: `${Ks}-fragment`,
              code: Qs.fragment
            }),
            materialLayout: vs,
            pipelineLayout: this.device.createPipelineLayout({
              label: Ks,
              bindGroupLayouts: [this.sceneLayout, this.frameLayout, vs, ...ws ? [ws.layout] : []]
            }),
            packGroup: null !== (Ts = null === ws || void 0 === ws ? void 0 : ws.group) && void 0 !== Ts ? Ts : null,
            failed: !1
          };
        return this.programs.set(ss, Us), Us
      }
      writeFrameUniforms() {
        const ss = this.frameUniforms;
        jD(this.view, ss), this.device.queue.writeBuffer(this.frameBuffer, 0, ss)
      }
      materialInstance(ss, Qs) {
        let fs = this.materials.get(ss);
        if (!fs) {
          const Qs = new Map;
          this.materials.set(ss, Qs);
          const {
            resources: Ts,
            materials: ws
          } = this;
          ss.sV.addOnce((() => {
            for (const ss of Qs.values()) ss.released = !0, Ts.destroyBuffer(ss.buffer);
            ws.delete(ss)
          })), fs = Qs
        }
        let Ts = fs.get(Qs.key);
        return Ts || (Ts = this.newMaterialInstance(ss, null, Qs), fs.set(Qs.key, Ts)), Ts
      }
      modelInstance(ss, Qs) {
        const fs = this.modelSlot(ss);
        let Ts = fs.instances.get(Qs.key);
        return Ts || (Ts = this.newMaterialInstance(ss, ss, Qs), fs.instances.set(Qs.key, Ts)), Ts
      }
      modelSlot(ss) {
        var Qs;
        let fs = ss.gpu[Ls.f.lite];
        return (null === (Qs = fs) || void 0 === Qs ? void 0 : Qs.epoch) !== this.resources.epoch && (fs = new xK(this.resources, this.resources.epoch), ss.gpu[Ls.f.lite] = fs), fs
      }
      newMaterialInstance(ss, Qs, fs) {
        const Ts = fs.program.material.floats,
          ws = new Float32Array(Ts),
          Ds = new Map;
        return {
          owner: ss,
          model: Qs,
          program: fs,
          data: ws,
          uploaded: new Float32Array(Ts).fill(Number.NaN),
          buffer: this.device.createBuffer({
            label: `${ss.name}-uniforms`,
            size: Math.max(16, 4 * Ts),
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          }),
          textures: Ds,
          ubo: new GD(fs.program.material.slots, ws, Ds),
          bindGroup: null,
          bound: new Array(2 * fs.program.textures.length).fill(null),
          frame: -1,
          bindable: !1,
          released: !1,
          heldVersion: -1
        }
      }
      pushEarthSky(ss) {
        var Qs;
        const fs = this.earthSkyProgram ??= this.createProgram("earthSky", {
            vertex: Yw + gw,
            fragment: Yw + bw,
            attributes: [],
            material: zw,
            textures: []
          }, "earthSky"),
          Ts = this.earthSkyUniforms ??= this.newMaterialInstance(pK, null, fs);
        this.earthSkyFrom !== ss && (this.earthSkyFrom = ss, Ts.data.fill(0)), QD(Ts.ubo, ss, this.view);
        const ws = this.vertexInputs(fs, pK, "earthSky", fs, null);
        if (fs.failed || !ws || !this.bindMaterial(Ts, !1)) return;
        const Ds = null !== (Qs = ws.state) && void 0 !== Qs ? Qs : this.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"),
          Ks = this.makeDraw(fs, ws, Ds, Ts, 1);
        Ks.count = iw.length;
        const ls = fD(ss, this.view);
        Ks.slotOffset = this.writeMeshSlot(ls, 1), this.lists.skyDraws.push(Ks)
      }
      uploadIfChanged(ss) {
        const {
          data: Qs,
          uploaded: fs
        } = ss;
        for (let Ts = 0; Ts < Qs.length; Ts++)
          if (Qs[Ts] !== fs[Ts]) return fs.set(Qs), void this.device.queue.writeBuffer(ss.buffer, 0, Qs)
      }
      bindMaterial(ss, Qs) {
        return ss.frame !== this.frame && (ss.frame = this.frame, Qs || this.uploadIfChanged(ss), ss.bindable = this.bindTextures(ss)), ss.bindable
      }
      bindTextures(ss) {
        const {
          program: Qs,
          bound: fs
        } = ss, Ts = Qs.program.textures;
        let ws = !ss.bindGroup,
          Ds = !0;
        for (let Ks = 0; Ks < Ts.length; Ks++) {
          const Qs = ss.textures.get(Ts[Ks].name),
            ls = Qs ? this.resources.boundTexture(Qs) : null;
          ls ? fs[2 * Ks] === ls.view && fs[2 * Ks + 1] === ls.sampler || (fs[2 * Ks] = ls.view, fs[2 * Ks + 1] = ls.sampler, ws = !0) : (Qs || ss.ubo.expected.has(Ts[Ks].name) || this.warnOnce(`texture:${ss.owner.name}:${Ts[Ks].name}`, `${ss.owner.name} has no ${Ts[Ks].name}`), Ds = !1)
        }
        if (!Ds) return ws && (ss.bindGroup = null), !1;
        if (ws) {
          const ws = [{
            binding: 0,
            resource: {
              buffer: ss.buffer
            }
          }];
          for (let ss = 0; ss < Ts.length; ss++) ws.push({
            binding: Ts[ss].binding,
            resource: fs[2 * ss]
          }), ws.push({
            binding: Ts[ss].samplerBinding,
            resource: fs[2 * ss + 1]
          });
          ss.bindGroup = this.device.createBindGroup({
            label: `${ss.owner.name}-material`,
            layout: Qs.materialLayout,
            entries: ws
          })
        }
        return !0
      }
      writeMeshSlot(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, ss, Qs, fs), this.slotCount++ * Bw
      }
      uploadMeshSlots() {
        this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
      }
      vertexInputs(ss, Qs, fs, Ts, ws) {
        let Ds = this.inputs.get(ss);
        if (!Ds || Ds.program !== Ts || !dD(Qs, Ds, this.resources, ws)) {
          var Ks;
          if (Ds = null !== (Ks = this.vertexLayouts.resolveInputs(Qs, fs, Ts, ws)) && void 0 !== Ks ? Ks : void 0, !Ds) return null;
          this.inputs.set(ss, Ds)
        }
        return this.withGpuBuffers(Ds)
      }
      meshInputs(ss, Qs, fs) {
        const Ts = this.inputs.get(ss);
        if (Ts && this.inputsStamped(Ts, ss, fs, Qs)) return this.withGpuBuffers(Ts);
        const ws = ss.owner,
          Ds = BD(ss),
          Ks = this.vertexInputs(ss, ws, ws.name, Qs, Ds);
        return Ks && (Ks.geometry = OD(ss), Ks.instanceLayout = this.drawDefines.instanceLayout(ws, fs)), Ks
      }
      inputsStamped(ss, Qs, fs, Ts) {
        return function(ss, Qs, fs, Ts) {
          return ss.program === fs && ss.geometry === OD(Qs) && ss.instanceLayout === Ts
        }(ss, Qs, Ts, this.drawDefines.instanceLayout(Qs.owner, fs))
      }
      withGpuBuffers(ss) {
        return sK(ss, this.resources, this.zeroBuffer) ? ss : null
      }
      instanceBuffersFit(ss, Qs, fs) {
        const Ts = fK(Qs, fs, this.resources, this.zeroBuffer);
        if (Ts) {
          const ws = Qs.ends[Ts.index] - Qs.offsets[Ts.index] + Qs.cQs[Ts.index];
          return this.warnOnce(`overrun:${ss}`, `${ss} draws ${fs} instances from a ${ws}-byte buffer (${Ts.needed} needed)`), !1
        }
        return !0
      }
      createBinding(ss, Qs, fs, Ts) {
        const ws = `${Qs._colorFormat}|${Qs._depthStencilFormat}|${Qs._depthCompare}|${Qs._sampleCount}`,
          Ds = tQ(this.device, Qs);
        if (ss === this.skyLastRenderable) {
          let fs = null;
          return {
            renderable: ss,
            pipeline: Ds,
            draw: ss => fs ? this.drawSky(ss, Qs, ws, fs) : 0,
            update: ss => {
              fs = ss
            }
          }
        }
        return {
          renderable: ss,
          pipeline: Ds,
          draw: ss => (Ts ? Ts.execute(ss, Qs, ws) : 0) + this.drawList(ss, Qs, ws, fs)
        }
      }
      drawSky(ss, Qs, fs, Ts) {
        const ws = this.lists.skyDraws,
          Ds = ws.length > 0;
        if (Ds) {
          var Ks;
          const fs = (null !== (Ks = Qs._depthCompare) && void 0 !== Ks ? Ks : hQ).startsWith("greater") ? 0 : 1;
          ss.setViewport(0, 0, Ts.targetWidth, Ts.targetHeight, fs, fs)
        }
        const ls = this.drawList(ss, Qs, fs, ws);
        return Ds && ss.setViewport(0, 0, Ts.targetWidth, Ts.targetHeight, 0, 1), ls
      }
      drawList(ss, Qs, fs, Ts) {
        let ws = 0;
        const Ds = this.binder;
        Ds.reset();
        for (const Ks of Ts) {
          const Ts = this.pipelineFor(Ks, Qs, fs);
          Ts && (Ds.bind(ss, Ks, Ts, this.meshSlots.bindGroup, Ks.slotOffset), Ks.indexBuffer ? ss.drawIndexed(Ks.count, Ks.instances, Ks.first, 0, 0) : ss.draw(Ks.count, Ks.instances, Ks.first, 0), ws++)
        }
        return ws
      }
      pipelineFor(ss, Qs, fs) {
        var Ts, ws;
        if (ss.program.failed) return null;
        const Ds = ss.inputs;
        if (Ds.pipeline && Ds.pipelineTarget === fs) return Ds.pipeline;
        const Ks = `${ss.pipelineKey}|${fs}`,
          ls = this.pipelines.get(Ks);
        if (void 0 !== ls) return ls && (Ds.pipeline = ls, Ds.pipelineTarget = fs), ls || null;
        this.pipelines.set(Ks, null);
        const {
          program: Fs,
          layout: vs,
          state: Us
        } = ss, Hs = {
          label: `standard-${Fs.id}`,
          layout: Fs.pipelineLayout,
          vertex: {
            module: Fs.vertex,
            entryPoint: "main",
            buffers: vs.buffers
          },
          fragment: NQ({
            module: Fs.fragment,
            entryPoint: "main"
          }, Qs, Us.blend, Us.colourWrite),
          depthStencil: Qs._depthStencilFormat ? {
            format: Qs._depthStencilFormat,
            depthCompare: null !== (Ts = null !== (ws = Us.depthCompare) && void 0 !== ws ? ws : Qs._depthCompare) && void 0 !== Ts ? Ts : hQ,
            depthWriteEnabled: Us.depthWrite,
            depthBias: Us.depthBias,
            depthBiasSlopeScale: Us.depthBiasSlopeScale
          } : void 0,
          multisample: {
            count: Qs._sampleCount
          },
          primitive: {
            topology: Us.topology,
            frontFace: Us.frontFace,
            cullMode: Us.cullMode
          }
        };
        return this.compiling++, this.device.createRenderPipelineAsync(Hs).then((ss => {
          this.compiling--, this.pipelines.set(Ks, ss)
        }), (ss => {
          this.compiling--, this.reportFailure(Fs, Ks, ss)
        })), null
      }
      forEachSunShadowCaster(ss) {
        const Qs = this.caster,
          fs = (fs, Ts, ws) => {
            const Ds = fs.unit && function(ss) {
              const Qs = ss.material.model;
              return null !== Qs && (Qs.lifeform || Qs.item) && Qs.castsSunShadow && "triangle-list" === ss.state.topology
            }(fs) ? BD(fs.unit) : null;
            if (!Ds) return;
            const Ks = fs.unit.owner;
            switch (Qs.geometry = Ds, Qs.skip = Ks.noSunShadowVertices, Qs.indexed = null !== fs.indexBuffer, Qs.first = fs.first, Qs.count = fs.count, Qs.tH = Ts, Qs.worldAt = ws, Qs.instances = null, Qs.instanceCount = 1, Qs.thin = !1, vD(Ks)) {
              case "thin": {
                const ss = Ks._thinInstanceDataStorage.matrixData;
                if (!ss) return;
                Qs.instances = ss, Qs.instanceCount = Math.min(fs.instances, ss.length / 16), Qs.thin = !0;
                break
              }
              case "instanced": {
                const ss = this.resources.batchUploads.get(Ks);
                if (!ss || ss.frame !== this.frame || !this.writeBatchCasters(ss)) return;
                break
              }
            }
            ss(Qs)
          };
        for (const Ts of this.lists.opaqueDraws) fs(Ts, this.meshSlots.data, Ts.slotOffset / 4);
        this.thinBundle.forEachDrawn(fs)
      }
      writeBatchCasters(ss) {
        const {
          caster: Qs
        } = this, fs = ss.packedMatrices, Ts = ss.count;
        Qs.instances = fs, Qs.instanceCount = Ts;
        let ws = -1;
        for (let Ds = 0; Ds < Ts; Ds++) {
          const Qs = iK(ss.packedRowMesh(Ds));
          Qs && ws < 0 ? (this.casterWorlds.length < 16 * Ts && (this.casterWorlds = new Float32Array(fs.length)), this.casterWorlds.set(fs.subarray(0, 16 * Ds)), ws = Ds) : !Qs && ws >= 0 && (this.casterWorlds.set(fs.subarray(16 * Ds, 16 * Ds + 16), 16 * ws), ws++)
        }
        return ws >= 0 && (Qs.instances = this.casterWorlds, Qs.instanceCount = ws), Qs.instanceCount > 0
      }
      async reportFailure(ss, Qs, fs) {
        const Ts = [];
        let ws = !0;
        for (const [Ds, Ks] of [
            ["vertex", ss.vertex],
            ["fragment", ss.fragment]
          ]) {
          const ss = await Ks.getCompilationInfo();
          for (const Qs of ss.messages) ws &&= "error" !== Qs.type, Ts.push(`${Ds}:${Qs.lineNum}:${Qs.linePos} ${Qs.type}: ${Qs.message}`)
        }
        if (ws && !ss.packGroup) return this.pipelines.set(Qs, !1), console.error(`Lite: pipeline ${Qs} failed`, fs), void aQ(this.device, "mesh", ss.kind, fs);
        ss.failed || (ss.failed = !0, console.error(`Lite: program ${ss.id} failed`, fs, Ts.join("\n"), {
          program: ss.program,
          key: ss.key
        }), aQ(this.device, "mesh", ss.kind, fs, ws ? null : Ts[0]))
      }
    }

    function iK(ss) {
      var Qs, fs;
      const Ts = null === (Qs = ss.YV) || void 0 === Qs || null === (fs = Qs.aShaderPackItem) || void 0 === fs ? void 0 : fs.x;
      return void 0 !== Ts && 0 !== (Ts & rQ.g)
    }
    var VK = fs(54526),
      EK = fs(54532),
      zK = fs(54535),
      YK = fs(54495);
    const gK = [0, 3, 1, 4, 2, 5];

    function bK(ss, Qs, fs, Ts, ws) {
      const Ds = fs[0].width;
      try {
        return ws ? function(ss, Qs, fs) {
          const Ts = (0, YK.e)(ss, fs, fs, 6);
          for (let ws = 0; ws < 6; ws++)(0, YK.g)(ss, Ts, ws, Qs[gK[ws]], {
            invertY: !1
          });
          return Ts.texture
        }(ss, fs, Ds) : function(ss, Qs, fs, Ts) {
          const ws = ss.createTexture({
            label: "sink-cube",
            size: {
              width: fs,
              height: fs,
              depthOrArrayLayers: 6
            },
            format: Ts,
            usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
          });
          for (let Ds = 0; Ds < 6; Ds++) ss.queue.copyExternalImageToTexture({
            source: Qs[gK[Ds]]
          }, {
            texture: ws,
            origin: {
              x: 0,
              y: 0,
              z: Ds
            }
          }, {
            width: fs,
            height: fs
          });
          return ws
        }(Qs, fs, Ds, 1 === Ts ? "r8unorm" : "rgba8unorm")
      } finally {
        WK(fs)
      }
    }

    function WK(ss) {
      for (const Qs of null !== ss && void 0 !== ss ? ss : []) null === Qs || void 0 === Qs || Qs.close()
    }
    async function XK(ss) {
      const Qs = [],
        fs = [];
      if (await Promise.all(ss.map(((ss, Ts) => (Qs[Ts] = null, ss.then((ss => {
          Qs[Ts] = ss
        }), (ss => {
          fs.push(ss)
        })))))), fs.length > 0) throw WK(Qs), fs[0];
      return Qs
    }
    class RK {
      constructor(ss) {
        this.gH = ss, this.starts = [], this.lengths = [], this.used = 0, ss > 0 && (this.starts.push(0), this.lengths.push(ss))
      }
      allocate(ss) {
        const {
          starts: Qs,
          lengths: fs
        } = this;
        for (let Ts = 0; Ts < Qs.length; Ts++) {
          if (fs[Ts] < ss) continue;
          const ws = Qs[Ts];
          return fs[Ts] === ss ? (Qs.splice(Ts, 1), fs.splice(Ts, 1)) : (Qs[Ts] += ss, fs[Ts] -= ss), this.used += ss, ws
        }
        return -1
      }
      free(ss, Qs) {
        this.used -= Qs;
        const fs = Math.min(ss + Qs, this.gH);
        fs > ss && this.release(ss, fs - ss)
      }
      grow(ss) {
        const Qs = this.gH;
        this.gH = ss, this.release(Qs, ss - Qs)
      }
      truncate(ss) {
        const {
          starts: Qs,
          lengths: fs
        } = this;
        for (let Ts = Qs.length - 1; Ts >= 0 && Qs[Ts] + fs[Ts] > ss; Ts--) Qs[Ts] >= ss ? (Qs.splice(Ts, 1), fs.splice(Ts, 1)) : fs[Ts] = ss - Qs[Ts];
        this.gH = ss
      }
      release(ss, Qs) {
        const {
          starts: fs,
          lengths: Ts
        } = this;
        let ws = 0,
          Ds = fs.length;
        for (; ws < Ds;) {
          const Qs = ws + Ds >> 1;
          fs[Qs] < ss ? ws = Qs + 1 : Ds = Qs
        }
        const Ks = ws,
          ls = Ks > 0 && fs[Ks - 1] + Ts[Ks - 1] === ss,
          Fs = Ks < fs.length && ss + Qs === fs[Ks];
        ls && Fs ? (Ts[Ks - 1] += Qs + Ts[Ks], fs.splice(Ks, 1), Ts.splice(Ks, 1)) : ls ? Ts[Ks - 1] += Qs : Fs ? (fs[Ks] = ss, Ts[Ks] += Qs) : (fs.splice(Ks, 0, ss), Ts.splice(Ks, 0, Qs))
      }
    }
    const PK = 256;
    class oK {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
        this.device = ss, this.onReplaced = Qs, this.mergeGap = fs, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.DM = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], this.freed = [], this.holding = !0;
        const ws = Math.max(PK, Math.ceil(Ts / PK) * PK);
        this.bytes = new Uint8Array(ws), this.words = new Uint32Array(this.bytes.buffer), this.DM = new RK(ws / PK)
      }
      get buffer() {
        return this.gpu ??= this.createGpu(this.bytes.byteLength)
      }
      static slotBytes(ss) {
        return Math.max(1, Math.ceil(ss / PK)) * PK
      }
      allocate(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss;
        const Ts = oK.slotBytes(ss),
          ws = Ts / PK;
        let Ds = this.DM.allocate(ws);
        Ds < 0 && (this.grow(this.DM.gH + ws), Ds = this.DM.allocate(ws));
        const Ks = Ds * PK;
        return this.growTo(Ks + Math.max(fs, Ts)), this.gpu ??= this.createGpu(this.bytes.byteLength), this.bytes.fill(0, Ks, Ks + Ts), Qs && this.bytes.set(new Uint8Array(Qs.buffer, Qs.byteOffset, Math.min(Qs.byteLength, Ts)), Ks), this.markDirty(Ks, Ks + Ts), Ks
      }
      growTo(ss) {
        const Qs = Math.ceil(ss / PK);
        Qs > this.DM.gH && this.grow(Qs)
      }
      free(ss, Qs) {
        this.freed.push(ss, Qs)
      }
      write(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (Ts <= 0) return;
        Ts <= 1024 && 0 === (3 & (ss | fs | Ts)) ? this.copyWords(ss >> 2, Qs.buffer, fs >> 2, Ts >> 2) : this.bytes.set(new Uint8Array(Qs.buffer, fs, Ts), ss);
        let Ds = ss + Ts;
        if (ws) {
          const Qs = ss + 4 * Math.ceil(Ts / 4);
          this.bytes.fill(0, Ds, Qs), Ds = Qs
        }
        this.markDirty(ss, Ds)
      }
      copyWords(ss, Qs, fs, Ts) {
        let ws = this.sourceWords.get(Qs);
        ws || (ws = new Uint32Array(Qs, 0, Qs.byteLength >> 2), this.sourceWords.set(Qs, ws));
        const Ds = this.words;
        for (let Ks = 0; Ks < Ts; Ks++) Ds[ss + Ks] = ws[fs + Ks]
      }
      move(ss, Qs, fs) {
        this.bytes.copyWithin(Qs, ss, ss + fs), this.markDirty(Qs, Qs + fs)
      }
      flush() {
        for (const Qs of this.retired) this.onReplaced(Qs), Qs.destroy();
        this.retired.length = 0;
        const ss = this.dirtyStarts.length;
        if (ss > 0) {
          const {
            dirtyStarts: Qs,
            dirtyEnds: fs,
            order: Ts
          } = this;
          Ts.length = ss;
          for (let ls = 0; ls < ss; ls++) Ts[ls] = ls;
          ss > 1 && Ts.sort(((ss, fs) => Qs[ss] - Qs[fs]));
          const ws = this.mergeGap;
          let Ds = Qs[Ts[0]],
            Ks = fs[Ts[0]];
          for (let ls = 1; ls < ss; ls++) {
            const ss = Ts[ls];
            Qs[ss] - Ks <= ws ? Ks = Math.max(Ks, fs[ss]) : (this.send(Ds, Ks), Ds = Qs[ss], Ks = fs[ss])
          }
          this.send(Ds, Ks), Qs.length = 0, fs.length = 0
        }
        this.holding = !1
      }
      NH() {
        this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
        const ss = this.freed;
        for (let Qs = 0; Qs < ss.length; Qs += 2) this.DM.free(ss[Qs] / PK, ss[Qs + 1] / PK);
        ss.length = 0
      }
      send(ss, Qs) {
        this.device.queue.writeBuffer(this.gpu, ss, this.bytes.buffer, ss, Qs - ss);
        for (const fs of this.replaced) {
          const Ts = Math.min(Qs, fs.size);
          Ts > ss && this.device.queue.writeBuffer(fs, ss, this.bytes.buffer, ss, Ts - ss)
        }
      }
      markDirty(ss, Qs) {
        ss &= -4, Qs = Qs + 3 & -4, this.holding ? (this.dirtyStarts.push(ss), this.dirtyEnds.push(Qs)) : this.send(ss, Qs)
      }
      grow(ss) {
        const Qs = this.DM.gH,
          fs = Math.max(2 * Qs, ss),
          Ts = new Uint8Array(fs * PK);
        Ts.set(this.bytes);
        const ws = this.gpu;
        this.gpu = this.createGpu(Ts.byteLength), this.bytes = Ts, this.words = new Uint32Array(Ts.buffer), this.DM.grow(fs), ws && (this.replaced.push(ws), this.onReplaced(ws)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, Qs * PK)
      }
      createGpu(ss) {
        return this.device.createBuffer({
          label: "sink-dynamic-arena",
          size: ss,
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
        })
      }
    }

    function SK(ss) {
      return Array.isArray(ss) ? new Float32Array(ss) : ss
    }

    function sl(ss, Qs, fs, Ts, ws) {
      const Ds = Xs(ws),
        Ks = Math.min(ws, Ts.byteLength);
      if (Ds === Ks && Ts.byteOffset % 4 === 0) return void ss.queue.writeBuffer(Qs, fs, Ts.buffer, Ts.byteOffset, Ds);
      const ls = new Uint8Array(Ds);
      ls.set(new Uint8Array(Ts.buffer, Ts.byteOffset, Ks)), ss.queue.writeBuffer(Qs, fs, ls)
    }

    function Ql(ss, Qs, fs) {
      const Ts = "linear",
        ws = "nearest";
      let Ds = ws,
        Ks = ws,
        ls = "nearest",
        Fs = !Qs;
      switch (ss) {
        case 11:
          Ds = Ts, Ks = Ts;
          break;
        case 3:
          Ds = Ts, Ks = Ts, ls = Qs ? "linear" : "nearest";
          break;
        case 8:
          ls = Qs ? "linear" : "nearest";
          break;
        case 4:
          break;
        case 5:
          Ks = Ts;
          break;
        case 6:
          Ks = Ts, ls = Qs ? "linear" : "nearest";
          break;
        case 7:
          Ks = Ts, Fs = !0;
          break;
        case 9:
          Ds = Ts;
          break;
        case 10:
          Ds = Ts, ls = Qs ? "linear" : "nearest";
          break;
        case 2:
          Ds = Ts, Ks = Ts, fs > 1 ? (ls = "linear", Fs = !1) : Fs = !0;
          break;
        case 12:
          Ds = Ts, Fs = !0;
          break;
        default:
          Fs = !0
      }
      return fs > 1 && !Fs ? {
        magFilter: Ts,
        minFilter: Ts,
        mipmapFilter: "linear",
        maxAnisotropy: fs
      } : {
        magFilter: Ds,
        minFilter: Ks,
        mipmapFilter: ls,
        ...Fs ? {
          lodMinClamp: 0,
          lodMaxClamp: 0
        } : {}
      }
    }

    function fl(ss) {
      return 0 === ss ? "clamp-to-edge" : 2 === ss ? "mirror-repeat" : "repeat"
    }
    class Tl {
      constructor(ss, Qs) {
        let {
          vertexArena: fs = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.engine = ss, this.device = Qs, this.buffers = new WeakMap, this.QQs = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.atlasBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, this.rebindWaiters = [], this.epoch = 0, this.liveUploads = new Set, this.gpuBuffersVersion = 0, this.onDestroy = null, this.pending = 0, this.firstBindDecodes = 0, this.arena = void 0, this.arena = fs ? this.createArena() : null
      }
      createArena() {
        return new oK(this.device, (ss => {
          var Qs;
          null === (Qs = this.onDestroy) || void 0 === Qs || Qs.call(this, ss), this.gpuBuffersVersion++
        }))
      }
      rebind(ss, Qs) {
        this.engine = ss, this.device = Qs, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.atlasBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
        for (const fs of this.liveUploads) fs.rebind();
        for (const fs of this.rebindWaiters.splice(0)) fs()
      }
      flushUploads() {
        var ss;
        null === (ss = this.arena) || void 0 === ss || ss.flush()
      }
      endUploadFrame() {
        var ss;
        null === (ss = this.arena) || void 0 === ss || ss.NH()
      }
      vertexBufferCreated(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fs ? "sink-dynamic-vertices" : "sink-vertices";
        this.bufferDeleted(ss);
        const ws = SK(Qs);
        ss.gH = ws.byteLength, this.buffers.set(ss, {
          gpu: null,
          slot: -1,
          slotBytes: 0,
          size: 0,
          arena: fs && null !== this.arena,
          pending: ws,
          ownsPending: !1,
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
          label: Ts
        })
      }
      vertexBufferUpdated(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        const ws = this.buffers.get(ss);
        if (!ws) return;
        const Ds = SK(Qs),
          Ks = void 0 === Ts ? Ds.byteLength : Math.min(Ts, Ds.byteLength);
        this.update(ws, Ds, fs, Ks)
      }
      vertexBufferFloatsUpdated(ss, Qs, fs, Ts) {
        const ws = this.buffers.get(ss);
        if (!ws) return;
        const Ds = fs * Float32Array.BYTES_PER_ELEMENT,
          Ks = (Ts - fs) * Float32Array.BYTES_PER_ELEMENT;
        ws.slot >= 0 && Ks > 0 && Ds + Ks <= ws.size ? this.writeSlot(ws, Ds, Qs, Qs.byteOffset + Ds, Ks, !1) : ws.gpu && Ks > 0 && Ds + Ks <= ws.gpu.size ? this.device.queue.writeBuffer(ws.gpu, Ds, Qs.buffer, Qs.byteOffset + Ds, Ks) : this.update(ws, Qs.subarray(fs, Ts), Ds, Ks)
      }
      indexBufferCreated(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
        this.bufferDeleted(ss);
        const Ts = function(ss) {
          if (ss instanceof Uint16Array || ss instanceof Uint32Array) return ss;
          for (let Qs = 0; Qs < ss.length; Qs++)
            if (ss[Qs] >= 65535) return new Uint32Array(ss);
          return new Uint16Array(ss)
        }(Qs);
        ss.is32Bits = 4 === Ts.BYTES_PER_ELEMENT, ss.gH = Ts.byteLength, this.buffers.set(ss, {
          gpu: null,
          slot: -1,
          slotBytes: 0,
          size: 0,
          arena: !1,
          pending: Ts,
          ownsPending: Ts !== Qs,
          usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
          label: fs
        })
      }
      bufferDeleted(ss) {
        const Qs = this.buffers.get(ss);
        null !== Qs && void 0 !== Qs && Qs.gpu ? (this.destroyBuffer(Qs.gpu), this.gpuBuffersVersion++) : Qs && Qs.slot >= 0 && (this.arena.free(Qs.slot, Qs.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(ss)
      }
      update(ss, Qs, fs, Ts) {
        if (ss.slot >= 0) this.updateSlot(ss, Qs, fs, Ts);
        else if (ss.gpu) {
          if (fs + Xs(Ts) > ss.gpu.size) {
            const Qs = this.device.createBuffer({
                label: ss.label,
                size: Xs(Math.max(2 * ss.gpu.size, fs + Ts)),
                usage: ss.usage | GPUBufferUsage.COPY_SRC
              }),
              ws = this.device.createCommandEncoder();
            ws.copyBufferToBuffer(ss.gpu, 0, Qs, 0, ss.gpu.size), this.device.queue.submit([ws.finish()]), this.destroyBuffer(ss.gpu), this.gpuBuffersVersion++, ss.gpu = Qs
          }
          sl(this.device, ss.gpu, fs, Qs, Ts)
        } else {
          const Ds = new Uint8Array(Qs.buffer, Qs.byteOffset, Ts),
            Ks = ss.pending;
          if (Ks && ss.ownsPending && fs + Ts <= Ks.byteLength) new Uint8Array(Ks.buffer, Ks.byteOffset, Ks.byteLength).set(Ds, fs);
          else if (Ks && 0 === fs && Ts === Ks.byteLength && Qs.byteLength === Ts) ss.pending = Qs, ss.ownsPending = !1;
          else {
            var ws;
            const Qs = new Uint8Array(Math.max(null !== (ws = null === Ks || void 0 === Ks ? void 0 : Ks.byteLength) && void 0 !== ws ? ws : 0, fs + Ts));
            Ks && Qs.set(new Uint8Array(Ks.buffer, Ks.byteOffset, Ks.byteLength)), Qs.set(Ds, fs), ss.pending = Qs, ss.ownsPending = !0
          }
        }
      }
      updateSlot(ss, Qs, fs, Ts) {
        const ws = this.arena;
        fs + Xs(Ts) > ss.size && (ss.size = Xs(Math.max(2 * ss.size, fs + Ts)), ws.growTo(ss.slot + ss.size), this.gpuBuffersVersion++), 0 === Ts ? this.writeSlot(ss, fs, Dl, 0, 4, !1) : this.writeSlot(ss, fs, Qs, Qs.byteOffset, Ts, !0)
      }
      writeSlot(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = Qs + (Ds ? Xs(ws) : ws);
        Ks > ss.slotBytes && this.moveSlot(ss, Ks), this.arena.write(ss.slot + Qs, fs, Ts, ws, Ds)
      }
      moveSlot(ss, Qs) {
        const fs = this.arena,
          Ts = oK.slotBytes(Math.max(Qs, Math.min(2 * ss.slotBytes, ss.size))),
          ws = fs.allocate(Ts, null, ss.size);
        fs.move(ss.slot, ws, ss.slotBytes), fs.free(ss.slot, ss.slotBytes), ss.slot = ws, ss.slotBytes = Ts, this.gpuBuffersVersion++
      }
      cover(ss, Qs) {
        const fs = this.buffers.get(ss);
        if (!fs || fs.slot < 0) return !1;
        const Ts = Math.min(Qs, fs.size);
        return !(Ts <= fs.slotBytes) && (this.moveSlot(fs, Ts), !0)
      }
      destroyBuffer(ss) {
        var Qs;
        null === (Qs = this.onDestroy) || void 0 === Qs || Qs.call(this, ss), ss.destroy()
      }
      gpuBuffer(ss) {
        const Qs = this.buffers.get(ss);
        if (!Qs) return null;
        if (Qs.slot >= 0) return this.arena.buffer;
        if (Qs.arena && Qs.pending) {
          const ss = Qs.pending,
            fs = this.arena;
          return Qs.size = Xs(ss.byteLength), Qs.slotBytes = oK.slotBytes(function(ss) {
            const Qs = new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength);
            let fs = Qs.length;
            if (ss.byteOffset % 4 === 0) {
              for (; fs % 4 !== 0 && 0 === Qs[fs - 1];) fs--;
              if (fs % 4 === 0) {
                const Qs = new Uint32Array(ss.buffer, ss.byteOffset, fs / 4);
                let Ts = Qs.length;
                for (; Ts > 0 && 0 === Qs[Ts - 1];) Ts--;
                fs = 4 * Ts
              }
            }
            for (; fs > 0 && 0 === Qs[fs - 1];) fs--;
            return fs
          }(ss)), Qs.slot = fs.allocate(Qs.slotBytes, ss, Qs.size), Qs.pending = null, fs.buffer
        }
        if (!Qs.gpu && Qs.pending) {
          const ss = Qs.pending;
          Qs.gpu = this.device.createBuffer({
            label: Qs.label,
            size: Xs(ss.byteLength),
            usage: Qs.usage
          }), sl(this.device, Qs.gpu, 0, ss, ss.byteLength), Qs.pending = null
        }
        return Qs.gpu
      }
      gpuOffset(ss) {
        var Qs, fs;
        const Ts = null !== (Qs = null === (fs = this.buffers.get(ss)) || void 0 === fs ? void 0 : fs.slot) && void 0 !== Qs ? Qs : -1;
        return Ts < 0 ? 0 : Ts
      }
      gpuEnd(ss) {
        var Qs, fs;
        const Ts = this.buffers.get(ss);
        return Ts ? Ts.slot >= 0 ? Ts.slot + Ts.size : null !== (Qs = null === (fs = Ts.gpu) || void 0 === fs ? void 0 : fs.size) && void 0 !== Qs ? Qs : 0 : 0
      }
      vertexInput(ss, Qs, fs) {
        var Ts, ws, Ds, Ks;
        return null !== (Ts = null !== (ws = fs && this.modelInput(fs, Qs)) && void 0 !== ws ? ws : null === (Ds = null !== (Ks = this.QQs.get(ss)) && void 0 !== Ks ? Ks : this.batchUploads.get(ss)) || void 0 === Ds ? void 0 : Ds.inputs[Qs]) && void 0 !== Ts ? Ts : null
      }
      modelInput(ss, Qs) {
        const fs = this.geometrySlot(ss);
        let Ts = fs.inputs.get(Qs);
        if (void 0 === Ts) {
          const ws = ss.vertexAttributes.find((ss => ss.kind === Qs));
          Ts = ws ? new MQ(this.modelKey(fs, ws.data, !1), ws.offset, ws.stride, ws.components, !1, ws.glType, ws.isNormalized) : null, fs.inputs.set(Qs, Ts)
        }
        return Ts
      }
      modelIndex(ss) {
        return ss.indexData && this.modelKey(this.geometrySlot(ss), ss.indexData, !0)
      }
      geometrySlot(ss) {
        var Qs;
        let fs = ss.gpu[Ls.f.lite];
        if ((null === (Qs = fs) || void 0 === Qs ? void 0 : Qs.epoch) !== this.epoch) {
          const Qs = new Map,
            Ts = () => {
              for (const ss of Qs.values()) this.bufferDeleted(ss)
            },
            ws = ss => {
              const fs = Qs.get(ss);
              fs && this.vertexBufferUpdated(fs, ss)
            };
          fs = {
            keys: Qs,
            inputs: new Map,
            release: Ts,
            updated: ws,
            epoch: this.epoch
          }, ss.gpu[Ls.f.lite] = fs
        }
        return fs
      }
      modelKey(ss, Qs, fs) {
        let Ts = ss.keys.get(Qs);
        if (!Ts) {
          if (fs) {
            const ss = {
              gH: 0,
              is32Bits: !1
            };
            this.indexBufferCreated(ss, Qs, "model-indices"), Ts = ss
          } else Ts = {
            gH: 0
          }, this.vertexBufferCreated(Ts, Qs, !1, "model-vertices");
          ss.keys.set(Qs, Ts)
        }
        return Ts
      }
      indexFormat(ss) {
        return ss.is32Bits ? "uint32" : "uint16"
      }
      get texturesLoading() {
        return this.pending
      }
      releaseSlot(ss, Qs) {
        --ss.refs > 0 || (this.releaseTexture(ss), WK(ss.images), null !== Qs && this.textures.delete(Qs))
      }
      load(ss, Qs) {
        const {
          epoch: fs
        } = this, Ts = Qs.decoded = async function(ss) {
          if ("cube" === ss.kind) return async function(ss) {
            if (6 !== ss.length) throw new Error(`${ss.length} files where six faces were expected`);
            const Qs = await XK(ss.map((ss => QQ(ss)))),
              fs = Qs[0].width;
            return XK(Qs.map((async ss => {
              if (ss.width === fs && ss.height === fs) return ss;
              try {
                return await createImageBitmap(ss, {
                  ...Ss,
                  resizeWidth: fs,
                  resizeHeight: fs
                })
              } finally {
                ss.close()
              }
            })))
          }(ss.files);
          if ("data" === ss.kind && ss.data) return [await createImageBitmap(new Blob([ss.data]), Ss)];
          return [await QQ(wl(ss))]
        }(ss.source).then((ss => {
          0 === Qs.refs || fs !== this.epoch ? WK(ss) : Qs.images = ss
        }));
        this.track(Qs, wl(ss.source), Ts, (() => {
          Qs.wanted && !Qs.failed && Qs.refs > 0 && this.upload(ss, Qs)
        }))
      }
      canvasUpdated(ss, Qs, fs) {
        const {
          state: Ts
        } = this.textureSlot(ss);
        Ts.dynamicSource = {
          invertY: Qs,
          premultiplied: fs
        }, Ts.dynamic && this.pushDynamic(ss.source, Ts)
      }
      async atlasArrays(ss) {
        const {
          device: Qs,
          epoch: fs
        } = this;
        let Ts;
        try {
          Ts = await TQ(Qs, ss)
        } catch (Ds) {
          if (fs === this.epoch) {
            if (!HQ(Qs)) throw Ds;
            await new Promise((ss => {
              this.rebindWaiters.push(ss)
            }))
          }
          return this.atlasArrays(ss)
        }
        if (Ts.forEach(((Qs, fs) => {
            this.atlasSources.has(Qs) || this.atlasSources.set(Qs, {
              sources: ss,
              index: fs,
              stride: Ts[0].layers
            })
          })), fs !== this.epoch) return Ts;
        const ws = (0, VK.d)(this.engine, {
          magFilter: "nearest",
          minFilter: "nearest",
          mipmapFilter: "linear",
          addressModeU: "repeat",
          addressModeV: "repeat"
        });
        for (const Ks of Ts) this.atlasBindings.has(Ks) || this.atlasBindings.set(Ks, {
          view: Ks.texture.createView({
            dimension: "2d-array"
          }),
          sampler: ws
        });
        return Ts
      }
      boundTexture(ss) {
        const Qs = this.atlasBindings.get(ss);
        if (Qs) return Qs;
        const fs = this.atlasSources.get(ss);
        if (fs) return this.rebuildAtlas(ss, fs), null;
        const Ts = ss;
        if (Ts.released) return null;
        const ws = this.textureSlot(Ts, !0),
          {
            state: Ds
          } = ws;
        if (!Ds.view && (Ds.wanted = !0, Ds.loading || Ds.failed || this.upload(Ts, Ds), !Ds.view)) return null;
        const Ks = this.chosenSampler(Ts, ws),
          ls = ws.bound;
        return ls && ls.view === Ds.view && ls.sampler === Ks ? ls : (ws.bound = {
          view: Ds.view,
          sampler: Ks
        }, ws.bound)
      }
      rebuildAtlas(ss, Qs) {
        let {
          sources: fs,
          index: Ts,
          stride: ws
        } = Qs;
        if (this.atlasRebuilds.has(ss)) return;
        this.atlasRebuilds.add(ss);
        const {
          epoch: Ds
        } = this;
        this.atlasArrays(fs).then((Qs => {
          Qs[0].layers === ws && Qs[Ts] ? Ds === this.epoch && this.atlasBindings.set(ss, this.atlasBindings.get(Qs[Ts])) : console.error(`Lite: the new device splits the atlas ${sQ(fs.urls[0])} into other arrays than its materials read`)
        }), (ss => {
          console.error(`Lite: could not build the atlas ${sQ(fs.urls[0])} again on a new device`, ss)
        }))
      }
      textureLoaded(ss) {
        var Qs, fs;
        return null !== (Qs = null === (fs = this.heldSlot(ss)) || void 0 === fs ? void 0 : fs.state.decoded) && void 0 !== Qs ? Qs : null
      }
      textureFailed(ss) {
        var Qs;
        return !0 === (null === (Qs = this.heldSlot(ss)) || void 0 === Qs ? void 0 : Qs.state.failed)
      }
      heldSlot(ss) {
        const Qs = ss.gpu[Ls.f.lite];
        return (null === Qs || void 0 === Qs ? void 0 : Qs.epoch) === this.epoch ? Qs : void 0
      }
      chosenSampler(ss, Qs) {
        const {
          samplingMode: fs,
          wrapU: Ts,
          wrapV: ws
        } = ss.sampler, Ds = Qs.state.hasMips, Ks = function(ss, Qs) {
          const {
            bilinear: fs,
            trilinear: Ts
          } = Ls.h;
          return !Qs && ss !== fs || 11 !== ss && ss !== Ts && ss !== fs ? 1 : 4
        }(fs, Ds), ls = Qs.sampler;
        if (ls && ls.samplingMode === fs && ls.hasMips === Ds && ls.anisotropy === Ks && ls.wrapU === Ts && ls.wrapV === ws) return ls.sampler;
        const Fs = this.samplerFor(fs, Ds, Ks, Ts, ws);
        return Qs.sampler = {
          samplingMode: fs,
          hasMips: Ds,
          anisotropy: Ks,
          wrapU: Ts,
          wrapV: ws,
          sampler: Fs
        }, Fs
      }
      releaseTexture(ss) {
        var Qs, fs;
        ss.view && (null === (fs = this.onDestroy) || void 0 === fs || fs.call(this, ss.view));
        null === (Qs = ss.destroy) || void 0 === Qs || Qs.call(ss)
      }
      textureSlot(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const fs = ss.gpu[Ls.f.lite];
        if ((null === fs || void 0 === fs ? void 0 : fs.epoch) === this.epoch) return fs;
        const Ts = function(ss) {
          let {
            source: Qs,
            sampler: fs
          } = ss;
          return "canvas" === Qs.kind ? null : `${Qs.kind}|${wl(Qs)}|${fs.noMipmap}|${fs.samplingMode}|${fs.invertY}`
        }(ss);
        let ws = null === Ts ? void 0 : this.textures.get(Ts);
        var Ds;
        ws || (ws = {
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
          dynamicSource: null !== (Ds = null === fs || void 0 === fs ? void 0 : fs.state.dynamicSource) && void 0 !== Ds ? Ds : null
        }, null !== Ts && (this.textures.set(Ts, ws), this.load(ss, ws), Qs && !fs && this.firstBindDecodes++));
        ws.refs++;
        const Ks = ws,
          {
            epoch: ls
          } = this,
          Fs = {
            state: ws,
            bound: null,
            sampler: null,
            release: () => {
              ls === this.epoch && this.releaseSlot(Ks, Ts)
            },
            epoch: ls
          };
        return ss.gpu[Ls.f.lite] = Fs, Fs
      }
      samplerFor(ss, Qs, fs, Ts, ws) {
        const Ds = `${ss}|${Qs}|${fs}|${Ts}|${ws}`;
        let Ks = this.samplers.get(Ds);
        if (!Ks) {
          const ls = {
            ...Ql(ss, Qs, fs),
            addressModeU: fl(Ts),
            addressModeV: fl(ws)
          };
          Ks = (0, VK.d)(this.engine, ls), this.samplers.set(Ds, Ks)
        }
        return Ks
      }
      upload(ss, Qs) {
        const {
          source: fs,
          sampler: Ts
        } = ss;
        Qs.hasMips = !Ts.noMipmap, "canvas" === fs.kind ? this.createDynamic(fs, Qs) : "cube" === fs.kind ? this.uploadCube(Qs, fs.luminance) : this.uploadImage(Qs, !0 === Ts.invertY, fs.url)
      }
      uploadImage(ss, Qs, fs) {
        const [Ts] = ss.images;
        ss.images = null;
        const {
          epoch: ws
        } = this, Ds = (0, EK.e)(this.engine, Ts, {
          mipMaps: ss.hasMips,
          invertY: Qs,
          srgb: !1
        }).then((Qs => {
          Ts.close(), 0 !== ss.refs && ws === this.epoch ? (ss.view = Qs.view, ss.destroy = Qs.texture.destroy.bind(Qs.texture)) : Qs.texture.destroy()
        }));
        this.track(ss, fs, Ds)
      }
      track(ss, Qs, fs, Ts) {
        const {
          epoch: ws
        } = this;
        ss.loading = !0, this.pending++, fs.catch((fs => {
          ws === this.epoch && (ss.failed = !0, console.warn(`Lite: could not load texture ${sQ(Qs)}`, fs))
        })).finally((() => {
          ws === this.epoch && (ss.loading = !1, this.pending--, null === Ts || void 0 === Ts || Ts())
        }))
      }
      uploadCube(ss, Qs) {
        const fs = ss.images;
        ss.images = null;
        const Ts = bK(this.engine, this.device, fs, (0, Ls.B)(Qs), ss.hasMips);
        ss.view = Ts.createView({
          dimension: "cube"
        }), ss.destroy = () => {
          Ts.destroy()
        }
      }
      createDynamic(ss, Qs) {
        const {
          canvas: fs
        } = ss, Ts = (0, zK.c)(this.engine, Math.max(1, fs.width), Math.max(1, fs.height), {
          mipMaps: Qs.hasMips,
          srgb: !1
        });
        Qs.dynamic = Ts, Qs.view = Ts.view, Qs.destroy = () => {
          Ts.texture.destroy()
        }, this.pushDynamic(ss, Qs)
      }
      pushDynamic(ss, Qs) {
        const fs = Qs.dynamicSource,
          Ts = Qs.dynamic,
          {
            canvas: ws
          } = ss;
        if (fs && Ts && 0 !== ws.width && 0 !== ws.height) return ws.width !== Ts.width || ws.height !== Ts.height ? (this.releaseTexture(Qs), Qs.dynamic = null, Qs.view = null, void this.createDynamic(ss, Qs)) : void(0, zK.e)(this.engine, Ts, ws, {
          invertY: fs.invertY,
          premultiplyAlpha: fs.premultiplied
        })
      }
    }

    function wl(ss) {
      return "cube" === ss.kind ? ss.rootUrl : "canvas" === ss.kind ? "canvas" : ss.url
    }
    const Dl = new Uint8Array(4);
    var Kl = fs(40821);

    function ll(ss) {
      const Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
      ss._colorAttachment.storeOp = ss._targetSignature._sampleCount > 1 ? Qs : "store";
      const fs = ss._renderPassDescriptor.depthStencilAttachment;
      fs && (fs.depthStoreOp = Qs, fs.stencilStoreOp && (fs.stencilStoreOp = Qs))
    }
    var Fl = fs(39771),
      vl = fs(39270),
      Ul = fs(39343),
      Hl = fs(41749);
    const al = new Float64Array([1, 1, 1]),
      Bl = new Float64Array([0, 1, 0]),
      Ol = new Float64Array(4),
      Al = new Float32Array(16),
      Ml = new Float64Array(3),
      yl = new Float64Array(4);

    function el(ss, Qs, fs) {
      ss.fov = Qs.fov, ss.near = Qs.near, ss.far = Qs.far, ss.renderWidth = fs.renderWidth, ss.renderHeight = fs.renderHeight, (0, Ul.u)(Qs.holderRotation, 0, Ol, 0), (0, Ul.d)(al, 0, Ol, 0, Qs.holderPosition, 0, Al);
      const Ts = Qs.Qss;
      Ml[0] = Ts[0], Ml[1] = Ts[1], Ml[2] = Ts[2] + 1;
      const ws = ss.viewMatrix;
      (0, Ul.k)(Ts, Ml, Bl, ws), (0, Ul.i)(ws, 0, ws), (0, Ul.o)(ws, Al, 0, ws), (0, Ul.i)(ws, 0, ws);
      const Ds = ss.worldMatrix;
      (0, Ul.i)(ws, 0, Ds), ss.eye[0] = Ds[12], ss.eye[1] = Ds[13], ss.eye[2] = Ds[14], yl[0] = ss.fov, yl[1] = ss.renderWidth / ss.renderHeight, yl[2] = ss.near, yl[3] = ss.far, (0, Ul.r)(yl, ss.projectionMatrix), (0, Ul.o)(ws, ss.projectionMatrix, 0, ss.viewProjectionMatrix), (0, Hl.i)(ss.viewProjectionMatrix, ss.frustum)
    }

    function nl(ss, Qs) {
      let fs = ss.frustumPlanes;
      fs || (fs = ss.frustumPlanes = Array.from({
        length: 6
      }, (() => new Fl.c(0, 0, 0, 0))));
      for (let Ts = 0; Ts < 6; Ts++) {
        const ss = fs[Ts].normal;
        ss._x = Qs[4 * Ts], ss._y = Qs[4 * Ts + 1], ss._z = Qs[4 * Ts + 2], ss._isDirty = !0, fs[Ts].d = Qs[4 * Ts + 3]
      }
    }

    function Nl(ss, Qs) {
      const fs = Qs.clearColor;
      ss.clearColour[0] = fs.r, ss.clearColour[1] = fs.g, ss.clearColour[2] = fs.b, ss.clearColour[3] = fs.a;
      const Ts = Qs.ambientColor;
      ss.ambientColour[0] = Ts.r, ss.ambientColour[1] = Ts.g, ss.ambientColour[2] = Ts.b, ss.animationRatio = Qs.animationRatio, ss.frameId = Qs.frameId, ss.version++
    }

    function cl(ss) {
      const Qs = ss.model.view;
      return Qs.animTick = (0, vl.e)(), Qs.timeMs = performance.now(), Nl(Qs, ss.qA), ss.model.update(Qs.frameId), Qs
    }

    function Gl(ss) {
      const Qs = ss.qA,
        {
          view: fs,
          sss: Ts
        } = ss.model;
      return el(fs, Ts, Qs.tO()), Qs.onBeforeRenderObservable.notifyObservers(Qs), nl(Qs, fs.frustum), Qs.onBeforeCameraRenderObservable.notifyObservers(Qs.activeCamera), cl(ss)
    }
    var jl = fs(39313),
      Cl = fs(39424),
      kl = fs(39825);

    function hl(ss) {
      var Qs, fs;
      const Ts = (0, hs.ab)(ss);
      if (!Ts || Ts.diffuseTexture && (0, kl.f)(ss)) return null;
      const ws = null === (Qs = (0, hs.y)(Ts, Cs.h.name)) || void 0 === Qs ? void 0 : Qs.state,
        Ds = null === (fs = (0, hs.y)(Ts, TK.c.name)) || void 0 === fs ? void 0 : fs.state,
        Ks = new Float32Array(16);
      return function(ss, Qs, fs, Ts, ws) {
        var Ds, Ks;
        const ls = mT;
        ws.set(ss.diffuseColor, ls.diffuse), ws[ls.diffuse + 3] = ss.alpha, ws.set(ss.ambientColor, ls.ambientAndCutoff), ws[ls.ambientAndCutoff + 3] = ss.alphaCutOff, ws.set(ss.emissiveColor, ls.emissiveAndLevel), ws[ls.emissiveAndLevel + 3] = null !== (Ds = null === (Ks = ss.diffuseTexture) || void 0 === Ks ? void 0 : Ks.level) && void 0 !== Ds ? Ds : 1, ws[ls.anim + 3] = Ts ? 1 : 0, null !== Qs && void 0 !== Qs && Qs.animDataPerTex ? (ws[ls.anim + 1] = vl.d, ws[ls.anim + 2] = Qs.animDataPerTex.length / 3 - 1) : fs && (ws[ls.anim + 1] = fs.numAnimStates, ws[ls.anim + 2] = fs.ticksPerAnimState)
      }(Ts, ws, Ds, (0, kl.k)(ss), Ks), {
        model: Ts,
        atlas: ws,
        texture: ws ? "atlas" : Ts.diffuseTexture ? "single" : "none",
        animated: ws ? !!ws.animDataPerTex : !!Ds,
        liquid: (0, kl.i)(ss),
        customRenderMat: (0, kl.f)(ss),
        uniformData: Ks
      }
    }
    var Zl = fs(4140);
    class Ll {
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
    class dl {
      constructor(ss, Qs) {
        this.arena = ss, this.DM = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.DM = new RK(Qs);
        const fs = new Ll(Qs);
        fs.buffer = this.createBuffer(fs, !1), this.backings.push(fs), this.refresh()
      }
      get gH() {
        return this.DM.gH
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
        for (const Qs of this.backings) ss += Qs.units * (this.arena.unitBytes + (Qs.twin ? this.arena.twinUnitBytes : 0));
        return ss
      }
      holds(ss) {
        return ss.start + ss.length <= this.usable
      }
      lost(ss) {
        return this.dropped || ss.start + ss.length > this.gH
      }
      write(ss, Qs) {
        const {
          device: fs,
          unitBytes: Ts
        } = this.arena;
        for (const ws of this.backings) {
          const Ds = (ws.units - ss.start) * Ts;
          Ds > 0 && fs.queue.writeBuffer(ws.buffer, ss.start * Ts, Qs, 0, Math.min(Qs.byteLength, Ds))
        }
      }
      writeLight(ss, Qs) {
        const {
          device: fs,
          twinUnitBytes: Ts,
          verticesPerUnit: ws
        } = this.arena, {
          light: Ds,
          count: Ks
        } = this.arena.twinLight(Qs, Math.min(Qs.length, ss.length * ws));
        for (const ls of this.backings) {
          ls.twin || (ls.twin = this.createBuffer(ls, !0));
          const Qs = (ls.units - ss.start) * ws;
          Qs > 0 && fs.queue.writeBuffer(ls.twin, ss.start * Ts, Ds, 0, Math.min(Ks, Qs))
        }
      }
      grow(ss) {
        this.arena.assertNotDrawing();
        const {
          device: Qs,
          unitBytes: fs,
          label: Ts
        } = this.arena, ws = this.backings[this.backings.length - 1], Ds = new Ll(ss), Ks = Qs.createCommandEncoder({
          label: `${Ts}-grow`
        });
        Ds.buffer = this.createBuffer(Ds, !1), Ks.copyBufferToBuffer(ws.buffer, 0, Ds.buffer, 0, ws.units * fs), ws.twin && (Ds.twin = this.createBuffer(Ds, !0), Ks.copyBufferToBuffer(ws.twin, 0, Ds.twin, 0, ws.units * this.arena.twinUnitBytes)), Qs.queue.submit([Ks.finish()]), this.backings.push(Ds), this.DM.grow(ss)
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
      createBuffer(ss, Qs) {
        const {
          device: fs,
          unitBytes: Ts,
          twinUnitBytes: ws,
          usage: Ds,
          label: Ks
        } = this.arena;
        fs.pushErrorScope("out-of-memory");
        const ls = fs.createBuffer({
          label: Qs ? `${Ks}-light` : Ks,
          size: ss.units * (Qs ? ws : Ts),
          usage: (Qs ? this.arena.twinUsage : Ds) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
        });
        return this.arena.awaitingVerdict++, fs.popErrorScope().then((fs => {
          this.arena.awaitingVerdict--, this.settle(ss, Qs, !fs, !0)
        }), (fs => {
          this.arena.awaitingVerdict--, this.arena.warnOnce("noVerdict", `no out-of-memory verdict for a ${Ks} buffer, taken as failed: ${String(fs)}`), this.settle(ss, Qs, !1, !1)
        })), ls
      }
      settle(ss, Qs, fs, Ts) {
        const ws = this.backings.indexOf(ss);
        if (!(this.dropped || ws < 0)) {
          if (!fs) {
            if (Ts && this.arena.ranOutOfMemory(ss.units, ss.units * (Qs ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === ws) return void this.drop();
            for (const ss of this.backings.splice(ws)) ss.destroy();
            return this.DM.truncate(this.backings[ws - 1].units), this.growable = !1, void this.promote()
          }
          Qs ? ss.twinReady = !0 : (ss.bufferReady = !0, this.arena.allocatedBuffer(ss.units)), this.promote()
        }
      }
      promote() {
        const {
          backings: ss
        } = this;
        let Qs = 0;
        for (; Qs + 1 < ss.length && ss[Qs].ready && ss[Qs + 1].ready;) Qs++;
        for (const fs of ss.splice(0, Qs)) fs.destroy();
        this.refresh()
      }
      refresh() {
        const ss = this.backings[0];
        this.buffer = ss.buffer, this.twin = ss.twinReady ? ss.twin : null, this.usable = !this.dropped && ss.bufferReady ? ss.units : 0
      }
    }
    class tl {
      constructor(ss, Qs, fs, Ts) {
        let {
          verticesPerUnit: ws = 1,
          twinUsage: Ds = GPUBufferUsage.VERTEX
        } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.device = ss, this.unitBytes = Qs, this.usage = fs, this.label = Ts, this.pages = [], this.nH = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.ceiling = -1, this.failed = 1 / 0, this.shortages = 0, this.forgetFailedAt = 0, this.shortageUntil = -1 / 0, this.warnOnce = (0, uQ.c)("Lite terrain: "), this.padded = new Uint16Array(0), this.widened = new Float32Array(0), Qs % 4 !== 0) throw new Error(`${Ts}: ${Qs}-byte units cannot keep every range four-byte aligned`);
        this.verticesPerUnit = ws, this.twinUsage = Ds, this.twinValueBytes = ws > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * ws
      }
      twinLight(ss, Qs) {
        if (4 === this.twinValueBytes) return this.widened.length < Qs && (this.widened = new Float32Array(Math.max(Qs, 2 * this.widened.length))), this.widened.set(ss.subarray(0, Qs)), {
          light: this.widened,
          count: Qs
        };
        const fs = Qs % this.verticesPerUnit;
        if (0 === fs) return {
          light: ss,
          count: Qs
        };
        const Ts = Qs - fs + this.verticesPerUnit;
        return this.padded.length < Ts && (this.padded = new Uint16Array(Math.max(Ts, 2 * this.padded.length))), this.padded.set(ss.subarray(0, Qs)), this.padded.fill(0, Qs, Ts), {
          light: this.padded,
          count: Ts
        }
      }
      allocate(ss) {
        if (this.assertNotDrawing(), this.limit < 0 && (this.limit = this.ceiling = this.pageLimit()), ss > this.limit) return null;
        this.failed !== 1 / 0 && performance.now() >= this.forgetFailedAt && (this.failed = 1 / 0, this.ceiling = this.limit);
        for (const ws of this.pages) {
          const Qs = ws.DM.allocate(ss);
          if (Qs >= 0) return {
            page: ws,
            start: Qs,
            length: ss
          }
        }
        const Qs = this.pages[this.pages.length - 1];
        if (null !== Qs && void 0 !== Qs && Qs.canGrow) {
          const fs = Math.min(this.ceiling, Math.max(2 * Qs.gH, Qs.gH + ss));
          if (fs - Qs.gH >= ss) return Qs.grow(fs), {
            page: Qs,
            start: Qs.DM.allocate(ss),
            length: ss
          }
        }
        Qs && Qs !== this.pages[0] && 0 === Qs.DM.used && Qs.drop();
        const fs = Math.floor(1048576 / this.unitBytes),
          Ts = new dl(this, Math.max(ss, Math.min(this.ceiling, fs)));
        return this.pages.push(Ts), {
          page: Ts,
          start: Ts.DM.allocate(ss),
          length: ss
        }
      }
      free(ss) {
        this.assertNotDrawing();
        const {
          page: Qs
        } = ss;
        Qs.DM.free(ss.start, ss.length), 0 === Qs.DM.used && Qs !== this.pages[0] && Qs !== this.pages[this.pages.length - 1] && Qs.drop()
      }
      retire() {
        for (const ss of this.pages) ss.retire()
      }
      remove(ss) {
        const Qs = this.pages.indexOf(ss);
        Qs >= 0 && this.pages.splice(Qs, 1)
      }
      ranOutOfMemory(ss, Qs) {
        this.warnOnce("outOfMemory", `out of GPU memory for a ${Qs}-byte ${this.label} buffer; its chunks are meshed again`), this.failed = Math.min(this.failed, ss), this.ceiling = Math.max(1, Math.floor(Math.min(this.ceiling, ss) / 2));
        const fs = performance.now();
        fs >= this.shortageUntil && (this.forgetFailedAt = fs + Math.min(6e5, 3e4 * 2 ** this.shortages++), this.shortageUntil = fs + 1e3)
      }
      allocatedBuffer(ss) {
        ss >= this.failed && (this.failed = 1 / 0);
        const Qs = Math.min(2 * ss, Math.floor((ss + this.failed) / 2));
        this.ceiling = Math.min(this.limit, Math.max(this.ceiling, Qs))
      }
      stats() {
        let ss = 0,
          Qs = 0,
          fs = 0,
          Ts = 0;
        for (const ws of this.pages) ss += ws.gH, Qs += ws.DM.used, fs += ws.hasTwin ? ws.gH * this.twinUnitBytes : 0, Ts += ws.allocatedBytes;
        return {
          pages: this.pages.length,
          capacityBytes: ss * this.unitBytes,
          usedBytes: Qs * this.unitBytes,
          twinBytes: fs,
          allocatedBytes: Ts
        }
      }
      assertNotDrawing() {}
      pageLimit() {
        const {
          maxBufferSize: ss,
          maxStorageBufferBindingSize: Qs
        } = this.device.limits;
        let fs = Math.floor(Math.min(67108864, ss) / this.unitBytes);
        return this.usage & GPUBufferUsage.STORAGE && (fs = Math.min(fs, Math.floor(Qs / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (fs = Math.min(fs, Math.floor(Qs / this.twinUnitBytes))), fs
      }
    }
    const Jl = 16383;

    function rl(ss, Qs, fs, Ts, ws) {
      let Ds = 0;
      for (let Ks = fs; Ks < Ts; Ks += Jl) ss.drawIndexed(6 * Math.min(Jl, Ts - Ks), 1, 0, Qs + 4 * Ks, ws), Ds++;
      return Ds
    }
    class ul {
      constructor(ss, Qs) {
        this.recordsGroup = Qs, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
        const fs = RQ.d.strideWithoutAtlas;
        this.vertexArena = new tl(ss, fs, GPUBufferUsage.VERTEX, `terrain-vertices-${fs}`), this.quadArena = new tl(ss, Cl.d, GPUBufferUsage.STORAGE, "terrain-quads", {
          verticesPerUnit: 4,
          twinUsage: GPUBufferUsage.STORAGE
        });
        const Ts = (0, PQ.e)(new Uint16Array(98298), Jl);
        this.quadPattern = ss.createBuffer({
          label: "terrain-quad-pattern",
          size: Ts.byteLength,
          usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
        }), ss.queue.writeBuffer(this.quadPattern, 0, Ts)
      }
      retire() {
        this.vertexArena.retire(), this.quadArena.retire()
      }
      set(ss, Qs) {
        const fs = Qs.packedVertices,
          Ts = fs ? this.quadArena.allocate(ss.faceCount) : this.vertexArena.allocate(ss.vertexCount);
        if (!Ts) return !1;
        ss.vertices = Ts;
        const ws = fs ? new Uint8Array(fs.buffer, fs.byteOffset, fs.byteLength) : new Uint8Array(Qs.vertices);
        return Ts.page.write(Ts, ws), !0
      }
      setLight(ss, Qs) {
        const {
          vertices: fs
        } = ss;
        fs && 0 !== Qs.length && fs.page.live && (Qs.length < ss.vertexCount ? fs.page.arena.warnOnce("shortLight", `a part's ${Qs.length} light values are fewer than its ${ss.vertexCount} vertices, so its light is left as it was`) : (fs.page.writeLight(fs, Qs), ss.lit = !0))
      }
      lightFullSky(ss, Qs) {
        this.fullSky.length < Qs && (this.fullSky = new Uint16Array(Math.max(Qs, 4096)).fill(Zl.m));
        for (const fs of ss) {
          const ss = fs.vertices;
          ss.page.live && (ss.page.writeLight(ss, this.fullSky), fs.lit = !0)
        }
      }
      backed(ss) {
        const {
          vertices: Qs
        } = ss;
        return !!Qs && Qs.page.holds(Qs)
      }
      lost(ss) {
        const {
          vertices: Qs
        } = ss;
        return !!Qs && Qs.page.lost(Qs)
      }
      release(ss) {
        ss.vertices && ss.vertices.page.arena.free(ss.vertices), ss.vertices = null, ss.lit = !1
      }
      setDrawing(ss) {
        this.forgetBound()
      }
      draw(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qs.faceCount;
        const Ds = Qs.vertices,
          Ks = Ds.page,
          ls = fs ? Ks.twin : null;
        if (!Ks.holds(Ds) || fs && !ls) return 0;
        const {
          verticesPerUnit: Fs
        } = Ks.arena;
        let vs = Ds.start * Fs;
        this.boundPattern || (ss.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
        const Us = Ts + ws;
        if (Fs > 1) return Ks.buffer === this.boundRecords && ls === this.boundRecordsLight || (ss.setBindGroup(1, this.recordsGroup(Ks.buffer, ls)), this.boundRecords = Ks.buffer, this.boundRecordsLight = ls), rl(ss, vs, Ts, Us, Qs.slot);
        Ks.buffer !== this.boundVertices && (ss.setVertexBuffer(0, Ks.buffer), this.boundVertices = Ks.buffer), ls && ls !== this.boundLight && (ss.setVertexBuffer(1, ls), this.boundLight = ls);
        const Hs = Qs.faceCount;
        return Us <= Hs ? rl(ss, vs, Ts, Us, Qs.slot) : rl(ss, vs, Ts, Hs, Qs.slot) + rl(ss, vs, Math.max(Ts, Hs) - Hs, Us - Hs, Qs.slot)
      }
      get buffersAwaitingVerdict() {
        let ss = 0;
        for (const Qs of this.arenas()) ss += Qs.awaitingVerdict;
        return ss
      }* arenas() {
        yield this.vertexArena, yield this.quadArena
      }
      forgetBound() {
        this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
      }
    }
    class Il {
      constructor(ss, Qs, fs, Ts) {
        this.device = ss, this.splitBefore = Qs, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = ss.createBuffer({
          label: "scene-depth-unproject",
          size: 8,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        const ws = ss.createShaderModule({
          label: "scene-depth-copy",
          code: (Ds = fs._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${Ds?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn copyFragment(@builtin(position) pixel: vec4f) -> @location(0) f32 {\n\tlet d = textureLoad(depth, vec2i(pixel.xy), 0);\n\tif (d <= 0.0) {\n\t\treturn 0.0;\n\t}\n\treturn unproject.y / (2.0 * d + unproject.x);\n}\n`)
        });
        var Ds;
        ss.createRenderPipelineAsync({
          label: "scene-depth-copy",
          layout: "auto",
          vertex: {
            module: ws,
            entryPoint: "copyVertex"
          },
          fragment: {
            module: ws,
            entryPoint: "copyFragment",
            targets: [{
              format: "r32float"
            }]
          }
        }).then((ss => {
          this.pipeline = ss, this.building = !1
        }), (ss => {
          this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", ss)
        })), fs._executeWithTransmission = () => this.execute(fs, Ts)
      }
      get compiling() {
        return this.building
      }
      setWanted(ss) {
        this.wanted = ss
      }
      setPlanes(ss, Qs) {
        ss === this.near && Qs === this.far || (this.near = ss, this.far = Qs, this.unproject[0] = ss / (Qs - ss), this.unproject[1] = Qs * ss / (Qs - ss), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
      }
      get view() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.copy) || void 0 === Qs ? void 0 : Qs.view) && void 0 !== ss ? ss : null
      }
      execute(ss, Qs) {
        var fs;
        null === (fs = this.retired) || void 0 === fs || fs.destroy(), this.retired = null;
        const Ts = CQ(Qs),
          ws = ss._transparentBindings,
          Ds = this.wanted && this.pipeline ? this.splitIndex(ws) : -1,
          Ks = ss._colorAttachment,
          ls = Ks.resolveTarget;
        Ds >= 0 && (Ks.resolveTarget = void 0, ll(ss, !0));
        let Fs = Ts.beginRenderPass(ss._renderPassDescriptor);
        Fs.setBindGroup(0, ss._sceneBG);
        let vs = this.drawList(Fs, Qs, ss._opaqueBindings, 0, ss._opaqueBindings.length);
        if (vs += this.drawList(Fs, Qs, ss._directBindings, 0, ss._directBindings.length), vs += this.drawList(Fs, Qs, ws, 0, Ds >= 0 ? Ds : ws.length), Fs.end(), Ds < 0) return vs;
        ll(ss);
        const Us = ss._renderPassDescriptor.depthStencilAttachment,
          {
            depthLoadOp: Hs,
            stencilLoadOp: as
          } = Us,
          Bs = Ks.loadOp;
        Ks.resolveTarget = ls;
        try {
          this.copyDepth(Ts, ss), Ks.loadOp = "load", Us.depthLoadOp = "load", as && (Us.stencilLoadOp = "load"), Fs = Ts.beginRenderPass(ss._renderPassDescriptor), Fs.setBindGroup(0, ss._sceneBG), vs += this.drawList(Fs, Qs, ws, Ds, ws.length), Fs.end()
        } finally {
          Ks.loadOp = Bs, Us.depthLoadOp = Hs, Us.stencilLoadOp = as
        }
        return vs
      }
      splitIndex(ss) {
        for (let Qs = 0; Qs < ss.length; Qs++)
          if (ss[Qs].renderable === this.splitBefore) return Qs;
        return -1
      }
      drawList(ss, Qs, fs, Ts, ws) {
        let Ds = null,
          Ks = 0;
        for (let ls = Ts; ls < ws; ls++) {
          const Ts = fs[ls],
            ws = Ts.renderable.mesh;
          ws && !1 === ws.visible || (Ts.pipeline !== Ds && (ss.setPipeline(Ts.pipeline), Ds = Ts.pipeline), Ks += Ts.draw(ss, Qs))
        }
        return Ks
      }
      copyDepth(ss, Qs) {
        var fs, Ts;
        const ws = (null !== (fs = Qs._config.depth) && void 0 !== fs ? fs : Qs._config.rt)._depthTexture,
          Ds = (null === (Ts = this.copy) || void 0 === Ts ? void 0 : Ts.source) === ws ? this.copy : this.remakeCopy(ws),
          Ks = ss.beginRenderPass(Ds.pass);
        Ks.setPipeline(this.pipeline), Ks.setBindGroup(0, Ds.bindGroup), Ks.draw(3), Ks.end()
      }
      remakeCopy(ss) {
        var Qs, fs;
        this.retired = null !== (Qs = null === (fs = this.copy) || void 0 === fs ? void 0 : fs.texture) && void 0 !== Qs ? Qs : null;
        const Ts = this.device.createTexture({
            label: "scene-depth",
            size: [ss.width, ss.height],
            format: "r32float",
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          ws = Ts.createView(),
          Ds = this.device.createBindGroup({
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
          Ks = {
            label: "scene-depth-copy",
            colorAttachments: [{
              view: ws,
              loadOp: "clear",
              storeOp: "store",
              clearValue: [0, 0, 0, 0]
            }]
          };
        return this.copy = {
          source: ss,
          texture: Ts,
          view: ws,
          bindGroup: Ds,
          pass: Ks
        }, this.copy
      }
    }
    const pl = "rgba8unorm";

    function xl(ss) {
      return ss ? 15 : 1
    }
    class ql {
      constructor(ss, Qs, fs, Ts) {
        this.device = ss, this.terrain = Ts, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = Qs._targetSignature._sampleCount > 1, this.cameraBuffer = ss.createBuffer({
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
        const ws = ss.createBindGroupLayout({
          label: "sun-shadow-mask-empty",
          entries: []
        });
        this.empty = ss.createBindGroup({
          label: "sun-shadow-mask-empty",
          layout: ws,
          entries: []
        });
        const Ds = ss.createShaderModule({
          label: "sun-shadow-mask",
          code: (Ks = this.edge, `${(0,oQ.B)()}${HT({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\tforward: vec3f,\n}\n@group(0) @binding(1) var<uniform> bloxdSmCamera: BloxdSmCamera;\n@group(0) @binding(2) var bloxdSmNormal: texture_2d<f32>;\n${Ks?sT:""}\n@vertex\nfn maskVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {\n\tlet corner = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];\n\treturn vec4f(corner, 0.0, 1.0);\n}\n\n@fragment\nfn maskFragment(@builtin(position) pixel: vec4f) -> @location(0) vec4f {\n\tlet at = vec2i(pixel.xy);\n\tlet d = textureLoad(bloxdSmDepth, at, 0).x;\n\tif (d <= 0.0) {\n\t\treturn vec4f(${xl(Ks)}.0, 0.0, 0.0, 0.0);\n\t}\n\t// View z from the depth as it is, then along the pixel's ray: an inverse view-projection would round d against 1\n\tlet size = vec2f(textureDimensions(bloxdSmDepth));\n\tlet ndc = vec2f(pixel.x / size.x * 2.0 - 1.0, 1.0 - pixel.y / size.y * 2.0);\n\tlet z = bloxdSmCamera.depthScale / (2.0 * d + bloxdSmCamera.depthBias);\n\tlet packed = textureLoad(bloxdSmNormal, at, 0);\n\tbloxdSpShadowPosition = bloxdSmCamera.eye + z * (bloxdSmCamera.forward + ndc.x * bloxdSmCamera.right + ndc.y * bloxdSmCamera.up);\n\t// Capped well inside the quarter block origins start off their face: past it, a few pixels\n\tbloxdSpPlaneTolerance = min(z * z * bloxdSmCamera.tolerance, 0.125);\n\tbloxdSpShadowNormal = normalize(packed.xyz * 2.0 - 1.0);\n\tbloxdSpShadowEmissive = packed.w > 0.5;\n\treturn ${Ks?"vec4f(bloxdSpNormalCode(bloxdSpShadowNormal) * 2.0 + bloxdShadow(), d, 0.0, 0.0)":"vec4f(bloxdShadow())"};\n}\n`)
        });
        var Ks;
        ss.createRenderPipelineAsync({
          label: "sun-shadow-mask",
          layout: ss.createPipelineLayout({
            bindGroupLayouts: [this.layout, ws, ws, XD(ss, {
              depth: !1,
              sunShadow: !0
            })]
          }),
          vertex: {
            module: Ds,
            entryPoint: "maskVertex"
          },
          fragment: {
            module: Ds,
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
        const ls = Qs._executeWithTransmission;
        Qs._executeWithTransmission = ss => this.execute(Qs, fs, (() => ls ? ls(ss) : function(ss, Qs) {
          const fs = CQ(Qs).beginRenderPass(ss._renderPassDescriptor);
          fs.setBindGroup(0, ss._sceneBG);
          let Ts = ml(fs, Qs, ss._opaqueBindings);
          return Ts += ml(fs, Qs, ss._directBindings), Ts += ml(fs, Qs, ss._transparentBindings), fs.end(), Ts
        }(Qs, fs)))
      }
      get compiling() {
        return this.building
      }
      get view() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.targets) || void 0 === Qs ? void 0 : Qs.maskView) && void 0 !== ss ? ss : null
      }
      get maskFormat() {
        return this.edge ? "rg32float" : "r8unorm"
      }
      prepare(ss) {
        ! function(ss, Qs) {
          const fs = ss.worldMatrix,
            Ts = ss.projectionMatrix,
            ws = 1 / Ts[0],
            Ds = 1 / Ts[5],
            Ks = ss.far * ss.near / (ss.far - ss.near);
          Qs[0] = ss.eye[0], Qs[1] = ss.eye[1], Qs[2] = ss.eye[2], Qs[3] = 2 ** -23 / Ks, Qs[4] = fs[0] * ws, Qs[5] = fs[1] * ws, Qs[6] = fs[2] * ws, Qs[7] = Ks, Qs[8] = fs[4] * Ds, Qs[9] = fs[5] * Ds, Qs[10] = fs[6] * Ds, Qs[11] = ss.near / (ss.far - ss.near), Qs[12] = fs[8], Qs[13] = fs[9], Qs[14] = fs[10], Qs[15] = 0
        }(ss, this.camera), this.device.queue.writeBuffer(this.cameraBuffer, 0, this.camera)
      }
      execute(ss, Qs, fs) {
        if (this.retire(), !this.terrain.readsMask) return fs();
        const Ts = this.targetsFor(ss),
          ws = CQ(Qs),
          Ds = ss._renderPassDescriptor.depthStencilAttachment;
        this.edge || (Ts.prepass.depthStencilAttachment.view = Ds.view);
        const Ks = this.terrain.drawPrepass(ws, Ts.prepass, ss._sceneBG);
        if (0 === Ks) return fs();
        if (this.trace(ws, Ts), this.edge) return Ks + 1 + fs();
        const {
          depthLoadOp: ls,
          stencilLoadOp: Fs
        } = Ds;
        Ds.depthLoadOp = "load", Fs && (Ds.stencilLoadOp = "load");
        try {
          return Ks + 1 + fs()
        } finally {
          Ds.depthLoadOp = ls, Ds.stencilLoadOp = Fs
        }
      }
      trace(ss, Qs) {
        const fs = this.terrain.sunShadowGroup(),
          Ts = ss.beginRenderPass(Qs.trace);
        this.pipeline && fs && (Ts.setPipeline(this.pipeline), Ts.setBindGroup(0, Qs.bindGroup), Ts.setBindGroup(1, this.empty), Ts.setBindGroup(2, this.empty), Ts.setBindGroup(3, fs), Ts.draw(3)), Ts.end()
      }
      retire() {
        const ss = this.retired;
        var Qs;
        ss && (ss.mask.destroy(), ss.normals.destroy(), null === (Qs = ss.depth) || void 0 === Qs || Qs.destroy(), this.retired = null)
      }
      targetsFor(ss) {
        var Qs, fs;
        const Ts = (null !== (Qs = ss._config.depth) && void 0 !== Qs ? Qs : ss._config.rt)._depthTexture;
        return (null === (fs = this.targets) || void 0 === fs ? void 0 : fs.source) === Ts ? this.targets : this.remake(ss, Ts)
      }
      remake(ss, Qs) {
        var fs;
        this.retired = this.targets;
        const Ts = [Qs.width, Qs.height],
          ws = this.device.createTexture({
            label: "sun-shadow-mask",
            size: Ts,
            format: this.maskFormat,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          Ds = this.device.createTexture({
            label: "sun-shadow-prepass-normals",
            size: Ts,
            format: pl,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }),
          Ks = null !== (fs = ss._targetSignature._depthStencilFormat) && void 0 !== fs ? fs : Qs.format,
          ls = this.edge ? this.device.createTexture({
            label: "sun-shadow-prepass-depth",
            size: Ts,
            format: Ks,
            usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
          }) : null,
          Fs = ss._renderPassDescriptor.depthStencilAttachment,
          vs = Ks.includes("stencil"),
          Us = {
            label: "sun-shadow-prepass",
            colorAttachments: [{
              view: Ds.createView(),
              loadOp: "clear",
              storeOp: "store",
              clearValue: [.5, 1, .5, 0]
            }],
            depthStencilAttachment: {
              view: ls ? ls.createView() : Fs.view,
              depthClearValue: Fs.depthClearValue,
              depthLoadOp: "clear",
              depthStoreOp: "store",
              ...vs ? {
                stencilClearValue: Fs.stencilClearValue,
                stencilLoadOp: "clear",
                stencilStoreOp: "store"
              } : {}
            }
          },
          Hs = this.device.createBindGroup({
            label: "sun-shadow-mask",
            layout: this.layout,
            entries: [{
              binding: 0,
              resource: (null !== ls && void 0 !== ls ? ls : Qs).createView({
                aspect: "depth-only"
              })
            }, {
              binding: 1,
              resource: {
                buffer: this.cameraBuffer
              }
            }, {
              binding: 2,
              resource: Ds.createView()
            }]
          }),
          as = {
            label: "sun-shadow-mask",
            colorAttachments: [{
              view: ws.createView(),
              loadOp: "clear",
              storeOp: "store",
              clearValue: [xl(this.edge), 0, 0, 0]
            }]
          };
        return this.targets = {
          source: Qs,
          mask: ws,
          maskView: ws.createView(),
          normals: Ds,
          depth: ls,
          bindGroup: Hs,
          prepass: Us,
          trace: as
        }, this.targets
      }
    }

    function ml(ss, Qs, fs) {
      let Ts = null,
        ws = 0;
      for (const Ds of fs) {
        const fs = Ds.renderable.mesh;
        fs && !1 === fs.visible || (Ds.pipeline !== Ts && (ss.setPipeline(Ds.pipeline), Ts = Ds.pipeline), ws += Ds.draw(ss, Qs))
      }
      return ws
    }
    const il = 6e4,
      Vl = {
        status: "ok"
      },
      El = {
        status: "skipped"
      };
    async function zl(ss, Qs) {
      const {
        isCancelled: fs
      } = ss;
      if (fs()) return {
        status: "wQ"
      };
      const {
        target: Ts
      } = Qs;
      if (!Ts) return console.warn("Shader pack: skipped the compile check, as Lite hasn't bound terrain yet"), {
        status: "skipped"
      };
      const ws = [],
        Ds = Promise.all(Array.from(new Set(ss.materials), (async fs => {
          ws.push(await async function(ss, Qs, fs, Ts) {
            const ws = {
              lighting: ss.lighting,
              dirLightCount: Math.min(ss.dirLightCount, 4),
              UO: ss.runtime
            };
            try {
              const Ds = Qs.material(Ts);
              return Ds && pT(Qs.programKey(Ds, !1, ws)) ? (await Ds.ready, ss.isCancelled() ? Vl : Ds.bindGroupLayout ? await async function(ss, Qs, fs, Ts) {
                const {
                  device: ws
                } = ss;
                let Ds, Ks;
                ws.pushErrorScope("validation");
                try {
                  Ds = ss.pipelineBuild(Qs, fs, Ts)
                } finally {
                  Ks = ws.popErrorScope().catch((() => null))
                }
                const [ls, Fs] = await Promise.all([Ks, Ds.built.then((() => null), (ss => null !== ss && void 0 !== ss ? ss : new Error("pipeline failed")))]);
                if (!ls && !Fs) return Vl;
                const vs = await Yl(Ds.module),
                  Us = vs.length > 0 ? vs.map((ss => `${Ds.name} ${ss.lineNum}:${ss.linePos}: ${ss.message}`)).join("\n") : `${Ds.name}: ${gl(null!==Fs&&void 0!==Fs?Fs:ls)}`;
                return {
                  status: "failed",
                  material: Qs.model.name,
                  message: Us
                }
              }(Qs, Ds, Qs.programKey(Ds, "none" !== Ds.texture, ws), fs): (console.warn(`Shader pack: skipped the compile check for "${Ts.name}", whose textures failed to load`), El)) : Vl
            } catch (Ds) {
              return {
                status: "failed",
                material: Ts.name,
                message: gl(Ds)
              }
            }
          }(ss, Qs, Ts, fs))
        }))),
        Ks = function(ss, Qs) {
          let fs, Ts, ws = !1;
          const Ds = new Promise((Ds => {
            var Ks;
            fs = setTimeout((() => {
              Ds("timeout")
            }), null !== (Ks = Qs.timeoutMs) && void 0 !== Ks ? Ks : il), Ts = setInterval((() => {
              Qs.isCancelled() && Ds("wQ")
            }), 50), ss.lost.then((() => {
              ws = !0, Ds("lost")
            }))
          }));
          return {
            signal: Ds,
            lost: () => ws,
            dispose: () => {
              clearTimeout(fs), clearInterval(Ts)
            }
          }
        }(Qs.device, ss);
      let ls;
      try {
        ls = await Promise.race([Ds.then((() => "done")), Ks.signal])
      } finally {
        Ks.dispose()
      }
      if ("wQ" === ls || fs()) return {
        status: "wQ"
      };
      const Fs = ws.find((ss => "failed" === ss.status));
      return Fs && "lost" !== ls && !Ks.lost() && await new Promise((ss => {
        setTimeout(ss, 0)
      })), "lost" === ls || Ks.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
        status: "skipped"
      }) : Fs ? {
        status: "failed",
        failure: {
          material: Fs.material,
          message: Fs.message
        }
      } : "timeout" === ls ? (console.warn(`Shader pack: skipped the compile check, which didn't finish in ${(null!==(vs=ss.timeoutMs)&&void 0!==vs?vs:il)/1e3} s`), {
        status: "skipped"
      }) : ws.some((ss => "skipped" === ss.status)) ? {
        status: "skipped"
      } : {
        status: "ok"
      };
      var vs
    }
    async function Yl(ss) {
      if (!ss) return [];
      try {
        return (await ss.getCompilationInfo()).messages.filter((ss => "error" === ss.type))
      } catch {
        return []
      }
    }

    function gl(ss) {
      var Qs;
      return null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.message) && void 0 !== Qs ? Qs : String(ss)
    }

    function bl(ss, Qs, fs, Ts, ws) {
      pT(Qs) ? Yl(Ts).then((Qs => {
        const [Ts] = Qs;
        aQ(ss, "terrain", fs, ws, Ts ? `${Ts.lineNum}:${Ts.linePos} error: ${Ts.message}` : null)
      })) : aQ(ss, "terrain", fs, ws)
    }
    var Wl = fs(39432),
      Xl = fs(39446),
      Rl = fs(39460),
      Pl = fs(4126);

    function ol(ss, Qs, fs, Ts, ws) {
      const Ds = Math.hypot(fs[0], fs[1], fs[2]);
      if (!(Ds > 0)) return;
      const Ks = [fs[0] / Ds, fs[1] / Ds, fs[2] / Ds],
        ls = [Math.floor(Qs[0]), Math.floor(Qs[1]), Math.floor(Qs[2])],
        Fs = [0, 0, 0],
        vs = [1 / 0, 1 / 0, 1 / 0],
        Us = [1 / 0, 1 / 0, 1 / 0];
      for (let Bs = 0; Bs < 3; Bs++) Ks[Bs] > 0 ? (Fs[Bs] = 1, vs[Bs] = (ls[Bs] + 1 - Qs[Bs]) / Ks[Bs], Us[Bs] = 1 / Ks[Bs]) : Ks[Bs] < 0 && (Fs[Bs] = -1, vs[Bs] = (ls[Bs] - Qs[Bs]) / Ks[Bs], Us[Bs] = -1 / Ks[Bs]);
      const {
        BH: Hs
      } = ss;
      let as = ss.l_(ls[0], ls[1], ls[2]);
      for (;;) {
        const Qs = vs[0] < vs[1] ? vs[0] < vs[2] ? 0 : 2 : vs[1] < vs[2] ? 1 : 2;
        if (vs[Qs] > Ts) return;
        const fs = Fs[Qs] > 0 ? ls[Qs] + 1 : ls[Qs];
        ls[Qs] += Fs[Qs], vs[Qs] += Us[Qs];
        const Ds = ss.l_(ls[0], ls[1], ls[2]),
          Ks = Ds !== as && !(ss.opaque[as] && ss.opaque[Ds]);
        if (Ks) {
          const Ts = [ls[0], ls[1], ls[2]];
          Ts[Qs] = fs;
          const Ds = Math.floor(Ts[0] / Hs),
            Ks = Math.floor(Ts[1] / Hs),
            Fs = Math.floor(Ts[2] / Hs);
          !ss.isDrawn(Ds, Ks, Fs) && ss.hasParts(Ds, Ks, Fs) && ws.add(`${Ds},${Ks},${Fs}`)
        }
        if (Ks && ss.occluders[Ds]) return;
        as = Ds
      }
    }

    function Sl(ss, Qs) {
      return ss.group - Qs.group || ss.nearest - Qs.nearest
    }
    class sF {
      constructor(ss, Qs) {
        this.device = ss, this.hN = Qs, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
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
        const Qs = null !== (ss = this.free.pop()) && void 0 !== ss ? ss : this.next++;
        if (8 * Qs >= this.data.length) {
          const ss = new Float32Array(2 * this.data.length);
          ss.set(this.data), this.data = ss, this.words = new Uint32Array(ss.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.hN()
        }
        return Qs
      }
      release(ss) {
        this.free.push(ss)
      }
      set(ss, Qs, fs, Ts, ws) {
        const Ds = 8 * ss + bT;
        this.data[Ds] = Qs, this.data[Ds + 1] = fs, this.data[Ds + 2] = Ts, this.setVisibility(ss, ws)
      }
      setVisibility(ss, Qs) {
        this.data[8 * ss + WT] = Qs, this.markDirty(ss, ss)
      }
      setFaces(ss, Qs, fs) {
        const Ts = 8 * ss;
        this.words[Ts + XT] = Qs, this.words[Ts + RT] = fs, this.markDirty(ss, ss)
      }
      markDirty(ss, Qs) {
        this.dirtyMin = Math.min(this.dirtyMin, ss), this.dirtyMax = Math.max(this.dirtyMax, Qs)
      }
      flush() {
        if (this.dirtyMax < this.dirtyMin) return;
        this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
      }
    }
    const QF = gT,
      fF = !0;
    const TF = {
        arrayStride: 4,
        stepMode: "vertex",
        attributes: [{
          shaderLocation: QF.packedLight,
          offset: 0,
          format: "float32"
        }]
      },
      wF = {
        srcFactor: "src-alpha",
        dstFactor: "one-minus-src-alpha",
        operation: "add"
      };
    class DF {
      constructor(ss) {
        this.device = ss, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.sceneDepth = null, this.sunShadow = null, this.shadowMask = null, this.chunks = new Map, this.materials = new Map, this.slots = void 0, this.sceneLayout = void 0, this.frameLayout = void 0, this.materialLayouts = new Map, this.frameUniforms = new Float32Array(qT), this.dirLightUniforms = this.frameUniforms.subarray(xT.dirLights, xT.aoLevels), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.recordsGroups = new WeakMap, this.modules = new Map, this.pipelines = new Map, this.prepassOf = new WeakMap, this.maskPipelines = 0, this.builds = new Map, this.target = null, this.compiling = 0, this.sampler = void 0, this.geometry = void 0, this.warnOnce = (0, uQ.c)(), this.faceGroups = !0, this.visibilityGraph = fF, this.visCull = fF, this.visCheck = !1, this.visCullMinDistance = Rl.h, this.visCheckFrame = 0, this.visCandidates = [], this.visCandidateBatches = [], this.visPassable = new Set, this.visBatchDraws = new Map, this.visDrawsMaterial = null, this.visDrawsBits = 0, this.visCulledParts = 0, this.visCulledTriangles = 0, this.visViolations = 0, this.visSweeps = 0, this.submittedTriangles = 0, this.chunkSorter = new vF, this.opaqueBatches = [], this.transparent = [], this.unlit = [], this.lighting = !1, this.dirLightCount = 0, this.aoLevelsWritten = !1, this.originOffset = [0, 0, 0], this.eye = [0, 0, 0], this.faceRanges = new Int32Array(4), this.faceEpoch = 0, this.faceEye = [NaN, NaN, NaN], this.faceFocalPx = NaN, this.UO = null, this.shaderPackInputs = null, this.depthStandIn = null, this.geometry = new ul(ss, ((ss, Qs) => this.recordsGroup(ss, Qs))), this.slots = new sF(ss, (() => {
          this.frameBindGroup = this.createFrameBindGroup(), this.recordsGroups = new WeakMap
        })), this.sceneLayout = kQ(ss), this.frameLayout = ss.createBindGroupLayout({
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
          bind: (ss, Qs) => this.createBinding(this.opaqueRenderable, Qs, !1)
        }, this.transparentRenderable = {
          order: 200,
          isTransparent: !0,
          _worldCenter: [0, 0, 0],
          bind: (ss, Qs) => this.createBinding(this.transparentRenderable, Qs, !0)
        }
      }
      retire() {
        this.geometry.retire()
      }
      installSceneDepth(ss, Qs) {
        this.sceneDepth = new Il(this.device, this.transparentRenderable, ss, Qs)
      }
      createFrameBindGroup() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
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
              buffer: null !== Qs && void 0 !== Qs ? Qs : this.slots.buffer
            }
          }]
        })
      }
      recordsGroup(ss, Qs) {
        const fs = null !== Qs && void 0 !== Qs ? Qs : ss;
        let Ts = this.recordsGroups.get(fs);
        return Ts || (Ts = this.createFrameBindGroup(ss, Qs), this.recordsGroups.set(fs, Ts)), Ts
      }
      setChunkMesh(ss, Qs, fs) {
        var Ts;
        let ws = this.chunks.get(ss);
        ws ? this.geometry.release(ws) : (ws = {
          mesh: ss,
          slot: this.slots.allocate(),
          origin: [fs[0], fs[1], fs[2]],
          material: null,
          vertices: null,
          lit: !1,
          faceCount: 0,
          vertexCount: 0,
          packed: !1,
          lostRemeshes: 0,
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
        }, this.chunks.set(ss, ws), this.writeSlot(ws)), ws.material = ss.material ? this.materialFor(ss.material) : null, ws.packed = !!Qs.packedVertices, ws.vertexCount = (0, Cl.f)(Qs), ws.faceCount = ws.vertexCount / 4;
        const Ds = null !== (Ts = Qs.faceGroups) && void 0 !== Ts ? Ts : null;
        if (ws.faceGroups = Ds, Ds) {
          const ss = Wl.k;
          ws.planePX = Ds[ss], ws.planeNX = Ds[ss + 1], ws.planePY = Ds[ss + 2], ws.planeNY = Ds[ss + 3], ws.planePZ = Ds[ss + 4], ws.planeNZ = Ds[ss + 5]
        }
        this.drawWhole(ws), 0 !== ws.faceCount && (this.geometry.set(ws, Qs) ? (ws.packed && this.slots.setFaces(ws.slot, ws.vertices.start + ws.faceCount, ws.faceCount), Qs.BO && this.setChunkMeshLight(ss, Qs.BO)) : this.warnOnce("tooBig", `Lite terrain: a chunk of ${ws.vertexCount} vertices is more than a buffer may hold, and is left out.`))
      }
      setChunkMeshLight(ss, Qs) {
        const fs = this.chunks.get(ss);
        fs && this.geometry.setLight(fs, Qs)
      }
      drawStats() {
        let ss = this.transparent.length;
        for (const Qs of this.opaqueBatches) ss += Qs.meshes.length;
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
        const Qs = this.chunks.get(ss);
        Qs && (this.geometry.release(Qs), this.slots.release(Qs.slot), this.chunks.delete(ss))
      }
      remeshLost(ss, Qs) {
        this.geometry.release(Qs), Qs.lostRetryAt = performance.now() + Math.min(6e4, 1e3 * 2 ** Qs.lostRemeshes++);
        const fs = ss.tH,
          [Ts, ws, Ds] = fs.QDs(Qs.origin[0], Qs.origin[1], Qs.origin[2]),
          Ks = fs.AA.MA(Ts, ws, Ds);
        Ks && (Ks.BA = !0, Ks.eA = !0, fs.OA(Ks, !1))
      }
      chooseFaceRanges(ss, Qs, fs) {
        const Ts = this.faceRanges;
        ss.faceMask = fs, ss.rangeCount = (0, Xl.i)(Qs, fs, Ts), ss.first0 = Ts[0], ss.count0 = Ts[1], ss.first1 = Ts[2], ss.count1 = Ts[3]
      }
      drawWhole(ss) {
        ss.faceMask = -1, ss.faceEpoch = -1, ss.rangeCount = 1, ss.first0 = 0, ss.count0 = ss.faceCount
      }
      writeSlot(ss) {
        const [Qs, fs, Ts] = this.originOffset;
        this.slots.set(ss.slot, ss.origin[0] - Qs, ss.origin[1] - fs, ss.origin[2] - Ts, ss.visibility)
      }
      materialFor(ss) {
        const Qs = this.materials.get(ss);
        if (Qs) return Qs;
        const fs = hl(ss);
        if (!fs) return this.warnOnce(`material:${ss.name}`, `Lite terrain cannot draw material "${ss.name}"; its chunks are skipped.`), null;
        const {
          model: Ts,
          atlas: ws,
          texture: Ds,
          animated: Ks,
          uniformData: ls
        } = fs, Fs = {
          id: this.materials.size,
          model: Ts,
          texture: Ds,
          animated: Ks,
          uniformData: ls,
          uniformBuffer: this.device.createBuffer({
            label: `terrain-material-${ss.name}`,
            size: ls.byteLength,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
          }),
          liquid: fs.liquid,
          customRenderMat: fs.customRenderMat,
          atlasCount: 0,
          Lss: 0,
          atlasLayers: 0,
          bindGroup: null,
          bindGroupLayout: null,
          ready: Promise.resolve(),
          pipelineIds: [null, null, null, null]
        };
        return this.materials.set(ss, Fs), this.device.queue.writeBuffer(Fs.uniformBuffer, 0, ls), Fs.ready = this.createMaterialBindGroup(Fs, ws).catch((Qs => {
          console.error(`Lite terrain failed to load the textures of material "${ss.name}"`, Qs)
        })), Fs
      }
      materialLayout(ss) {
        const Qs = function(ss) {
            const Qs = ["uniforms"];
            if ("atlas" === ss.texture) {
              ss.animated && Qs.push("animData"), Qs.push("sampler");
              for (let fs = 0; fs < ss.atlasCount; fs++) Qs.push("textureArray")
            } else "single" === ss.texture && Qs.push("sampler", "texture");
            return Qs
          }(ss),
          fs = Qs.join(",");
        let Ts = this.materialLayouts.get(fs);
        if (!Ts) {
          const ss = GPUShaderStage.FRAGMENT;
          Ts = this.device.createBindGroupLayout({
            label: `terrain-material-${fs}`,
            entries: Qs.map(((Qs, fs) => {
              switch (Qs) {
                case "uniforms":
                  return {
                    binding: fs, visibility: GPUShaderStage.VERTEX | ss, buffer: {
                      type: "uniform"
                    }
                  };
                case "animData":
                  return {
                    binding: fs, visibility: GPUShaderStage.VERTEX | ss, buffer: {
                      type: "read-only-storage"
                    }
                  };
                case "sampler":
                  return {
                    binding: fs, visibility: ss, sampler: {
                      type: "filtering"
                    }
                  };
                case "texture":
                  return {
                    binding: fs, visibility: ss, texture: {
                      sampleType: "float",
                      viewDimension: "2d"
                    }
                  };
                case "textureArray":
                  return {
                    binding: fs, visibility: ss, texture: {
                      sampleType: "float",
                      viewDimension: "2d-array"
                    }
                  }
              }
            }))
          }), this.materialLayouts.set(fs, Ts)
        }
        return Ts
      }
      async createMaterialBindGroup(ss, Qs) {
        const fs = [{
          buffer: ss.uniformBuffer
        }];
        if (Qs) {
          const Ts = await TQ(this.device, Qs.sources);
          ss.atlasCount = Ts.length, ss.Lss = Ts[0].layerWidth, ss.atlasLayers = Ts[0].layers, Qs.animDataPerTex && fs.push({
            buffer: Rs(this.device, Float32Array.from(Qs.animDataPerTex), GPUBufferUsage.STORAGE, "terrain-anim")
          }), fs.push(this.sampler);
          for (const ss of Ts) fs.push(ss.texture.createView({
            dimension: "2d-array"
          }))
        } else if ("single" === ss.texture) {
          const {
            url: Qs
          } = ss.model.diffuseTexture.source, {
            pixels: Ts,
            width: ws,
            height: Ds
          } = await fQ(Qs);
          fs.push(this.sampler), fs.push(os(this.device, Ts, ws, Ds, 1, `terrain-${Qs}`).createView({
            dimension: "2d"
          }))
        }
        const Ts = this.materialLayout(this.programKey(ss, !1));
        ss.bindGroupLayout = Ts, ss.bindGroup = this.device.createBindGroup({
          label: `terrain-material-${ss.model.name}`,
          layout: Ts,
          entries: fs.map(((ss, Qs) => ({
            binding: Qs,
            resource: ss
          })))
        })
      }
      programKey(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Ts = fs ? fs.lighting : this.lighting,
          ws = fs ? fs.UO : this.UO,
          Ds = {
            texture: ss.texture,
            atlasCount: ss.atlasCount,
            Lss: ss.Lss,
            atlasLayers: ss.atlasLayers,
            animated: ss.animated,
            alphaTest: ss.model.transparencyMode === hs.n.alphaTest,
            lighting: Ts,
            dirLightCount: fs ? fs.dirLightCount : this.dirLightCount,
            packed: Qs
          };
        if (!ws) return Ds;
        const Ks = this.shaderPackFields(ss, ws),
          ls = "atlas" === ss.texture && ss.model.transparencyMode === hs.n.opaque && JT(Ks.packVariant);
        return {
          ...Ds,
          ...Ks,
          alphaTest: Ds.alphaTest || ls
        }
      }
      shaderPackFields(ss, Qs) {
        const fs = this.packVariant(ss, Qs);
        return void 0 === fs ? dT : {
          packVariant: fs,
          liquid: ss.liquid
        }
      }
      packVariant(ss, Qs) {
        return ss.customRenderMat ? void 0 : function(ss, Qs) {
          const fs = ss ? ss.defineFor(Qs ? "liquid" : "terrain") : 0;
          return 0 === fs ? void 0 : fs
        }(Qs, ss.liquid)
      }
      isBlended(ss) {
        return ss.model.transparencyMode === hs.n.alphaBlend
      }
      shaderModule(ss, Qs) {
        let fs = this.modules.get(ss);
        return fs || (fs = this.device.createShaderModule({
          label: Qs,
          code: ss
        }), this.modules.set(ss, fs)), fs
      }
      pipelineFor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!ss.bindGroupLayout) return null;
        if (!Ts) return this.pipelineOf(ss, Qs, fs);
        const ws = this.pipelineIdNow(ss, Qs, !0, fs),
          Ds = this.pipelines.get(ws);
        if (Ds) return Ds;
        const Ks = this.pipelineOf(ss, Qs, fs);
        return Ks && void 0 === Ds && this.startPipeline(ws, ss, {
          ...this.programKey(ss, Qs),
          resting: Ts
        }, fs), Ks
      }
      pipelineOf(ss, Qs, fs) {
        const Ts = this.pipelineIdNow(ss, Qs, !1, fs),
          ws = this.pipelines.get(Ts);
        return void 0 !== ws ? ws : (this.startPipeline(Ts, ss, this.programKey(ss, Qs), fs), null)
      }
      pipelineIdNow(ss, Qs, fs, Ts) {
        const {
          lighting: ws,
          dirLightCount: Ds
        } = this, {
          transparencyMode: Ks,
          backFaceCulling: ls
        } = ss.model, Fs = this.packVariant(ss, this.UO), vs = (Qs ? 2 : 0) + (fs ? 1 : 0), Us = ss.pipelineIds[vs];
        if (null !== Us && Us.lighting === ws && Us.dirLightCount === Ds && Us.packVariant === Fs && Us.transparencyMode === Ks && Us.cull === ls && Us.atlasCount === ss.atlasCount && Us.Lss === ss.Lss && Us.atlasLayers === ss.atlasLayers && Us.colorFormat === Ts._colorFormat && Us.depthStencilFormat === Ts._depthStencilFormat && Us.sampleCount === Ts._sampleCount) return Us.id;
        const Hs = this.programKey(ss, Qs),
          as = this.pipelineId(ss, fs ? {
            ...Hs,
            resting: fs
          } : Hs, Ts);
        return ss.pipelineIds[vs] = {
          id: as,
          lighting: ws,
          dirLightCount: Ds,
          packVariant: Fs,
          transparencyMode: Ks,
          cull: ls,
          atlasCount: ss.atlasCount,
          Lss: ss.Lss,
          atlasLayers: ss.atlasLayers,
          colorFormat: Ts._colorFormat,
          depthStencilFormat: Ts._depthStencilFormat,
          sampleCount: Ts._sampleCount
        }, as
      }
      pipelineId(ss, Qs, fs) {
        return KF(Qs, this.isBlended(ss), ss.model.backFaceCulling, fs)
      }
      pipelineBuild(ss, Qs, fs) {
        var Ts;
        const ws = this.pipelineId(ss, Qs, fs);
        return null !== (Ts = this.builds.get(ws)) && void 0 !== Ts ? Ts : this.startPipeline(ws, ss, Qs, fs)
      }
      startPipeline(ss, Qs, fs, Ts) {
        var ws;
        this.pipelines.set(ss, null);
        const Ds = fw(fs),
          Ks = this.isBlended(Qs),
          ls = this.shadowMask && Ts._depthStencilFormat ? function(ss, Qs, fs, Ts) {
            if (void 0 === ss.packVariant || ss.liquid || Qs) return "none";
            const ws = (0, SQ.i)(ss.packVariant);
            return null === ws || void 0 === ws || !ws.sunShadow || !vT(ws, fs) || ws.discards || ss.alphaTest && JT(ss.packVariant) ? "none" : Ts ? "edge" : "plain"
          }(fs, Ks, !!this.sunShadow, Ts._sampleCount > 1) : "none";
        let Fs;
        try {
          Fs = Tw(fs, !!this.sunShadow, ls)
        } catch (Ms) {
          if (!pT(fs)) throw Ms;
          return this.failedPackBuild(ss, fs, Ds, Ms)
        }
        const vs = this.shaderModule(Fs, Ds),
          Us = [];
        fs.packed || (Us.push(function(ss, Qs) {
          const fs = [{
            shaderLocation: QF.position,
            offset: RQ.d.Dw,
            format: "float32x3"
          }, {
            shaderLocation: QF.normal,
            offset: RQ.d.normalOffset,
            format: "snorm8x4"
          }, {
            shaderLocation: QF.color,
            offset: RQ.d.colorOffset,
            format: "unorm8x4"
          }];
          return ss && fs.push({
            shaderLocation: QF.uv,
            offset: RQ.d.uvOffset,
            format: "float32x2"
          }), Qs && fs.push({
            shaderLocation: QF.blockFlagWords,
            offset: RQ.d.normalOffset,
            format: "uint32x2"
          }), {
            arrayStride: RQ.d.strideWithoutAtlas,
            stepMode: "vertex",
            attributes: fs
          }
        }("none" !== fs.texture, pT(fs))), fs.lighting && Us.push(TF));
        const Hs = Qs.model.backFaceCulling,
          as = {
            label: Ds,
            layout: this.device.createPipelineLayout({
              bindGroupLayouts: [this.sceneLayout, this.frameLayout, Qs.bindGroupLayout, ...oD(this.device, fs, !!this.sunShadow, "none" !== ls)]
            }),
            vertex: {
              module: vs,
              entryPoint: "mainVertex",
              buffers: Us
            },
            fragment: NQ({
              module: vs,
              entryPoint: "mainFragment"
            }, Ts, Ks ? wF : null),
            depthStencil: Ts._depthStencilFormat ? {
              format: Ts._depthStencilFormat,
              depthCompare: null !== (ws = Ts._depthCompare) && void 0 !== ws ? ws : hQ,
              depthWriteEnabled: !0
            } : void 0,
            multisample: {
              count: Ts._sampleCount
            },
            primitive: {
              topology: "triangle-list",
              frontFace: "ccw",
              cullMode: Hs ? "back" : "none"
            }
          },
          Bs = fs.resting ? 0 : 1;
        this.compiling += Bs;
        const Os = "none" === ls ? this.device.createRenderPipelineAsync(as) : this.startMaskPipelines(vs, as, "edge" === ls);
        Os.then((Qs => {
          this.compiling -= Bs, this.pipelines.set(ss, Qs)
        }), (ss => {
          this.compiling -= Bs, console.error(`Lite terrain pipeline ${Ds} failed`, ss), bl(this.device, fs, Ds, vs, ss)
        }));
        const As = {
          name: Ds,
          module: vs,
          built: Os
        };
        return this.builds.set(ss, As), As
      }
      startMaskPipelines(ss, Qs, fs) {
        const Ts = Qs.depthStencil,
          ws = this.device.createRenderPipelineAsync(fs ? Qs : {
            ...Qs,
            depthStencil: {
              ...Ts,
              depthCompare: "equal",
              depthWriteEnabled: !1
            }
          }),
          Ds = this.device.createRenderPipelineAsync({
            ...Qs,
            label: `${Qs.label}-prepass`,
            fragment: {
              module: ss,
              entryPoint: "prepassFragment",
              targets: [{
                format: pl
              }]
            },
            multisample: {
              count: 1
            }
          });
        return Promise.all([ws, Ds]).then((ss => {
          let [Qs, fs] = ss;
          return this.prepassOf.set(Qs, fs), this.maskPipelines++, Qs
        }))
      }
      failedPackBuild(ss, Qs, fs, Ts) {
        console.error(`Lite terrain pipeline ${fs} failed`, Ts), bl(this.device, Qs, fs, null, Ts);
        const ws = Promise.reject(Ts);
        ws.catch((() => {}));
        const Ds = {
          name: fs,
          module: null,
          built: ws
        };
        return this.builds.set(ss, Ds), Ds
      }
      checkShaderPack(ss) {
        return zl(ss, {
          device: this.device,
          target: this.target,
          material: ss => this.materialFor(ss),
          programKey: (ss, Qs, fs) => this.programKey(ss, Qs, fs),
          pipelineBuild: (ss, Qs, fs) => this.pipelineBuild(ss, Qs, fs)
        })
      }
      createBinding(ss, Qs, fs) {
        return this.target = Qs, {
          renderable: ss,
          pipeline: tQ(this.device, Qs),
          draw: ss => {
            this.geometry.setDrawing(!0);
            try {
              return fs ? this.drawTransparent(ss, Qs) : this.drawOpaque(ss, Qs)
            } finally {
              this.geometry.setDrawing(!1)
            }
          }
        }
      }
      prepare(ss, Qs) {
        var fs, Ts, ws, Ds;
        const {
          Ca: Ks
        } = ss;
        this.lighting = ss.rA;
        const ls = (0, jl.v)(Qs);
        this.dirLightCount = Math.min(ls, 4), this.UO = null !== (fs = Ks.UO) && void 0 !== fs ? fs : null, ls > 4 && this.warnOnce("dirLights", "Lite terrain lights with the first 4 directional lights only."), this.writeFrameUniforms(ss, Qs), this.animateMaterials(Qs.animTick);
        const Fs = Ks.za,
          vs = Fs[0] !== this.originOffset[0] || Fs[1] !== this.originOffset[1] || Fs[2] !== this.originOffset[2];
        vs && (this.originOffset[0] = Fs[0], this.originOffset[1] = Fs[1], this.originOffset[2] = Fs[2]);
        const Us = Qs.eye;
        this.eye[0] = Us[0], this.eye[1] = Us[1], this.eye[2] = Us[2], this.writeShaderPackInputs();
        const Hs = Qs.projectionMatrix,
          as = 0 === Hs[15];
        let Bs = 0;
        (vs || this.eye[0] !== this.faceEye[0] || this.eye[1] !== this.faceEye[1] || this.eye[2] !== this.faceEye[2]) && (this.faceEpoch++, this.faceEye[0] = this.eye[0], this.faceEye[1] = this.eye[1], this.faceEye[2] = this.eye[2]);
        let {
          faceEpoch: Os
        } = this;
        JQ(this.transparentRenderable._worldCenter, Qs, LQ), this.resetBatches(as), this.transparent.length = 0, this.unlit.length = 0;
        const As = Ks.tH.OH,
          Ms = As / 2 * Math.sqrt(3);
        let ys = 0;
        const es = !!this.UO && tT(this.UO.defineFor("liquid"));
        let ns = !1;
        const Ns = null !== (Ts = null === (ws = Ks.Dk) || void 0 === ws ? void 0 : ws.visibility) && void 0 !== Ts ? Ts : null,
          cs = this.visCull && as && 0 === this.compiling && null !== Ns && Ks.tH.DFs[0] >= this.visCullMinDistance ? this.target : null,
          Gs = this.visPassable,
          Cs = this.visCandidates,
          ks = this.visCandidateBatches;
        Gs.clear(), this.visBatchDraws.clear(), this.visDrawsMaterial = null;
        let hs = 0;
        this.visCulledParts = 0, this.visCulledTriangles = 0;
        let Zs = 0;
        const Ls = (ss, fs) => {
          if (!fs) return this.transparent.push(ss), void(Zs += 2 * ss.faceCount);
          if (null !== ss.faceGroups && fs.faceCull) {
            if (0 === Bs && (Bs = (0, Xl.c)(Hs, Qs.renderWidth, Qs.renderHeight), Bs !== this.faceFocalPx && (this.faceFocalPx = Bs, Os = ++this.faceEpoch)), ss.faceEpoch !== Os) {
              ss.faceEpoch = Os;
              const Qs = Math.sqrt(ss.distance) + Ms,
                fs = (0, Xl.e)(ss.planePX, ss.planeNX, ss.planePY, ss.planeNY, ss.planePZ, ss.planeNZ, this.eye[0] - (ss.origin[0] - this.originOffset[0]), this.eye[1] - (ss.origin[1] - this.originOffset[1]), this.eye[2] - (ss.origin[2] - this.originOffset[2]), (0, Xl.d)(Qs, Bs));
              fs !== ss.faceMask && this.chooseFaceRanges(ss, ss.faceGroups, fs)
            }
            if (0 === ss.rangeCount) return
          } else - 1 !== ss.faceMask && this.drawWhole(ss);
          fs.meshes.push(ss), Zs += 2 * ((ss.rangeCount > 0 ? ss.count0 : 0) + (ss.rangeCount > 1 ? ss.count1 : 0))
        };
        for (const ts of this.chunks.values()) {
          vs && this.writeSlot(ts);
          const ss = ts.mesh.visibility;
          ss !== ts.visibility && (ts.visibility = ss, this.slots.setVisibility(ts.slot, ss));
          const {
            material: fs
          } = ts;
          this.geometry.lost(ts) && performance.now() >= ts.lostRetryAt && this.remeshLost(Ks, ts);
          const Ts = !(null === fs || void 0 === fs || !fs.bindGroup) && this.geometry.backed(ts),
            ws = Ts && this.lighting && !ts.vertices.page.twin;
          if (cs && (Number.isNaN(ts.key) && (ts.ci = Math.floor(ts.origin[0] / As), ts.cj = Math.floor(ts.origin[1] / As), ts.ck = Math.floor(ts.origin[2] / As), ts.key = (0, Pl.j)(ts.ci, ts.cj, ts.ck)), (!Ts || ss < 1 || ws || !this.batchDraws(fs, ts.packed, cs)) && this.visSeeThrough(ts, cs) && Gs.add(ts.key)), !Ts) continue;
          ws || (ts.lostRemeshes = 0);
          const Ds = ts.origin[0] - this.originOffset[0],
            ls = ts.origin[1] - this.originOffset[1],
            Fs = ts.origin[2] - this.originOffset[2];
          if (!(0, Hl.e)(Qs.frustum, Ds, ls, Fs, As)) continue;
          const Us = Ds + As / 2 - this.eye[0],
            Hs = ls + As / 2 - this.eye[1],
            Bs = Fs + As / 2 - this.eye[2];
          if (ts.distance = Us * Us + Hs * Hs + Bs * Bs, this.lighting && !ts.lit && (ys = Math.max(ys, ts.vertexCount), this.unlit.push(ts)), ws) continue;
          const Os = this.isBlended(fs) ? null : this.batchFor(fs, ts.packed, ts.vertices.page, 1 === ss, as);
          cs ? (Cs[hs] = ts, ks[hs++] = Os) : Ls(ts, Os)
        }
        const ds = cs ? this.sweepVisibility(ss, Qs, Ns) : null;
        null === (Ds = (0, iD.s)(Ks)) || void 0 === Ds || Ds.update(Qs.frustum, this.originOffset, As, ds);
        for (let ts = 0; ts < hs; ts++) {
          const ss = Cs[ts];
          !ds || ds.isDrawn(ss.ci, ss.cj, ss.ck) ? Ls(ss, ks[ts]) : (this.visCulledParts++, this.visCulledTriangles += 2 * ss.faceCount)
        }
        for (const ts of this.transparent) ns ||= es && ts.material.liquid && !ts.material.customRenderMat;
        this.submittedTriangles = Zs, ds && this.visCheck && ++this.visCheckFrame >= 60 && (this.visCheckFrame = 0, this.runVisCheck(ss, Qs, ds)), this.slots.flush(), this.sceneDepth ? this.sceneDepth.setWanted(ns) : ns && this.warnOnce("sceneDepth", "Lite: a shader pack reads scene depth on a page that didn't turn it on, so liquids find nothing behind them"), this.lighting && ys > 0 && this.geometry.lightFullSky(this.unlit, ys);
        for (const ts of this.opaqueBatches) this.chunkSorter.sort(ts.meshes, 1) || ts.meshes.sort(lF);
        this.orderBatches(), this.chunkSorter.sort(this.transparent, -1) || this.transparent.sort(FF)
      }
      sweepVisibility(ss, Qs, fs) {
        const {
          tH: Ts
        } = ss.Ca, ws = Ts.OH, Ds = this.visPassable, Ks = this.eye[0] + this.originOffset[0], ls = this.eye[1] + this.originOffset[1], Fs = this.eye[2] + this.originOffset[2];
        if (!fs.eyeClear(Ks, ls, Fs, Qs.near, Qs.projectionMatrix, Ts)) return null;
        const [vs, Us] = Ts.DFs, Hs = fs.update(Ks, ls, Fs, ws, vs, Us, Ds);
        return this.visSweeps = fs.sweeps, Hs ? fs : null
      }
      visSeeThrough(ss, Qs) {
        const {
          material: fs
        } = ss;
        return (!fs || !this.isBlended(fs)) && (ss.mesh.visibility < 1 || !(null !== fs && void 0 !== fs && fs.bindGroup) || ss.faceCount > 0 && (!this.geometry.backed(ss) || this.lighting && !ss.vertices.page.twin) || !this.batchDraws(fs, ss.packed, Qs))
      }
      batchDraws(ss, Qs, fs) {
        var Ts;
        const ws = Qs ? 2 : 0;
        if (ss === this.visDrawsMaterial && function(ss, Qs) {
            return 0 !== (ss & 1 << Qs)
          }(this.visDrawsBits, ws)) return 0 !== (this.visDrawsBits & 2 << ws);
        let Ds = null !== (Ts = this.visBatchDraws.get(ss)) && void 0 !== Ts ? Ts : 0;
        if (!(Ds & 1 << ws)) {
          Ds |= 1 << ws | (!!ss.bindGroupLayout && this.canDraw(ss, Qs) && !!this.pipelines.get(this.pipelineIdNow(ss, Qs, !1, fs)) ? 2 << ws : 0), this.visBatchDraws.set(ss, Ds)
        }
        return this.visDrawsMaterial = ss, this.visDrawsBits = Ds, 0 !== (Ds & 2 << ws)
      }
      runVisCheck(ss, Qs, fs) {
        const {
          Ca: Ts
        } = ss, {
          tH: ws
        } = Ts, Ds = ws.OH, Ks = new Set;
        for (const Bs of this.chunks.values()) Ks.add(Bs.key);
        const ls = Ww.Matrix.FromArray(Qs.viewProjectionMatrix).invert(),
          [Fs, vs, Us] = this.originOffset,
          Hs = new Ww.rO,
          as = function(ss, Qs, fs, Ts) {
            const ws = new Set;
            for (let Ds = 0; Ds < 27; Ds++)
              for (let Ks = 0; Ks < 48; Ks++) {
                const ls = fs((Ks + .5) / 48 * 2 - 1, (Ds + .5) / 27 * 2 - 1);
                ol(ss, Qs, [ls[0] - Qs[0], ls[1] - Qs[1], ls[2] - Qs[2]], Ts, ws)
              }
            return ws
          }({
            l_: (ss, Qs, fs) => ws.l_(ss, Qs, fs),
            occluders: fs.occluders,
            opaque: fs.opaque,
            BH: Ds,
            isDrawn: (ss, Qs, Ts) => fs.isDrawn(ss, Qs, Ts),
            hasParts: (ss, Qs, fs) => Ks.has((0, Pl.j)(ss, Qs, fs))
          }, [this.eye[0] + Fs, this.eye[1] + vs, this.eye[2] + Us], ((ss, Qs) => (Ww.rO.TransformCoordinatesFromFloatsToRef(ss, Qs, .5, ls, Hs), [Hs.x + Fs, Hs.y + vs, Hs.z + Us])), (ws.DFs[0] + 1) * Ds);
        this.visViolations = as.size;
        for (const Bs of as) this.warnOnce(`vis:${Bs}`, `Lite terrain cave culling skipped chunk ${Bs}, which a ray from the eye reaches.`)
      }
      writeShaderPackInputs() {
        var ss;
        null !== (ss = this.UO) && void 0 !== ss && ss.isRunning() && (this.shaderPackInputs ??= new SD(this.device, this.UO.textureLayers(), this.sunShadow), this.shaderPackInputs.write(this.UO, this.eye, this.lighting))
      }
      bindShaderPackInputs(ss, Qs, fs) {
        var Ts, ws, Ds, Ks;
        let ls = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Fs = this.packVariant(Qs, fs);
        if (void 0 === Fs) return;
        this.shaderPackInputs || (this.shaderPackInputs = new SD(this.device, fs.textureLayers(), this.sunShadow), this.shaderPackInputs.write(fs, this.eye, this.lighting));
        const vs = tT(Fs) ? null !== (Ts = null === (ws = this.sceneDepth) || void 0 === ws ? void 0 : ws.view) && void 0 !== Ts ? Ts : this.standIn() : null,
          Us = ls ? null !== (Ds = null === (Ks = this.shadowMask) || void 0 === Ks ? void 0 : Ks.view) && void 0 !== Ds ? Ds : this.standIn() : null;
        this.shaderPackInputs.bind(ss, vs, PD(Fs, !!this.sunShadow), Us)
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
        var ss, Qs;
        return null !== (ss = null === (Qs = this.shaderPackInputs) || void 0 === Qs ? void 0 : Qs.bindGroupFor(null, !0)) && void 0 !== ss ? ss : null
      }
      resetBatches(ss) {
        const Qs = this.opaqueBatches;
        let fs = 0;
        for (const Ts of Qs) Ts.meshes.length > 0 && (Ts.meshes.length = 0, Ts.faceCull = this.batchFaceCull(Ts.material, ss), Qs[fs++] = Ts);
        Qs.length = fs
      }
      orderBatches() {
        const ss = this.opaqueBatches;
        for (let Qs = 0; Qs < ss.length; Qs++) {
          const fs = ss[Qs];
          fs.group = Qs;
          for (let Ts = 0; Ts < Qs; Ts++) {
            const Qs = ss[Ts];
            if (Qs.material === fs.material && Qs.packed === fs.packed) {
              fs.group = Qs.group;
              break
            }
          }
          fs.nearest = fs.meshes.length > 0 ? fs.meshes[0].distance : 1 / 0
        }
        ss.sort(Sl)
      }
      batchFor(ss, Qs, fs, Ts, ws) {
        for (const Ks of this.opaqueBatches)
          if (Ks.material === ss && Ks.packed === Qs && Ks.page === fs && Ks.resting === Ts) return Ks;
        const Ds = {
          material: ss,
          packed: Qs,
          page: fs,
          resting: Ts,
          meshes: [],
          group: 0,
          nearest: 0,
          faceCull: this.batchFaceCull(ss, ws)
        };
        return this.opaqueBatches.push(Ds), Ds
      }
      batchFaceCull(ss, Qs) {
        return !(!Qs || !(0, Wl.p)(ss.model)) && (!this.UO || ! function(ss) {
          var Qs;
          return !(null === (Qs = (0, SQ.i)(ss)) || void 0 === Qs || !Qs.movesVertices)
        }(this.packVariant(ss, this.UO)))
      }
      writeFrameUniforms(ss, Qs) {
        const fs = this.frameUniforms,
          Ts = xT;
        if ((0, jl.y)(ss, fs), fs[Ts.fogInfos] = Qs.fogEnabled ? Qs.fogMode : 0, fs[Ts.fogInfos + 1] = Qs.fogStart, fs[Ts.fogInfos + 2] = Qs.fogEnd, fs[Ts.fogInfos + 3] = Qs.fogDensity, fs.set(Qs.fogColour, Ts.fogColour), fs[Ts.outputHeight] = Qs.renderHeight, fs.set(Qs.ambientColour, Ts.sceneAmbient), (0, jl.t)(Qs, this.dirLightCount, this.dirLightUniforms), !this.aoLevelsWritten) {
          const Qs = (0, Cl.g)(ss.SO, ss.hO, ss.ZO);
          for (let ss = 0; ss < 4; ss++) fs[Ts.aoLevels + ss] = Qs[ss] / 255;
          this.aoLevelsWritten = !0
        }
        this.device.queue.writeBuffer(this.frameBuffer, 0, fs)
      }
      animateMaterials(ss) {
        const Qs = mT.anim;
        for (const fs of this.materials.values()) fs.animated && (fs.uniformData[Qs] = ss, this.device.queue.writeBuffer(fs.uniformBuffer, 4 * Qs, fs.uniformData, Qs, 1))
      }
      canDraw(ss, Qs) {
        return !("atlas" === ss.texture && !Qs) || (this.warnOnce(`stride:${ss.id}`, `Lite terrain: material "${ss.model.name}" samples the atlas but its mesh has no quad records, which hold its atlas indices.`), !1)
      }
      drawOpaque(ss, Qs) {
        let fs = 0;
        ss.setBindGroup(1, this.frameBindGroup);
        for (const Ts of this.opaqueBatches) {
          if (!Ts.meshes.length || !this.canDraw(Ts.material, Ts.packed)) continue;
          const ws = this.pipelineFor(Ts.material, Ts.packed, Qs, Ts.resting);
          ws && (ss.setPipeline(ws), ss.setBindGroup(2, Ts.material.bindGroup), this.UO && this.bindShaderPackInputs(ss, Ts.material, this.UO, this.prepassOf.has(ws)), fs += this.drawBatch(ss, Ts))
        }
        return fs
      }
      get readsMask() {
        return this.maskPipelines > 0
      }
      drawPrepass(ss, Qs, fs) {
        const Ts = this.target,
          ws = this.UO;
        if (!Ts || !ws || 0 === this.maskPipelines) return 0;
        let Ds = 0,
          Ks = null;
        this.geometry.setDrawing(!0);
        try {
          for (const ls of this.opaqueBatches) {
            if (!ls.meshes.length || !this.canDraw(ls.material, ls.packed)) continue;
            const Fs = this.pipelineFor(ls.material, ls.packed, Ts, ls.resting),
              vs = Fs && this.prepassOf.get(Fs);
            vs && (Ks || (Ks = ss.beginRenderPass(Qs), Ks.setBindGroup(0, fs), Ks.setBindGroup(1, this.frameBindGroup)), Ks.setPipeline(vs), Ks.setBindGroup(2, ls.material.bindGroup), this.bindShaderPackInputs(Ks, ls.material, ws, !0), Ds += this.drawBatch(Ks, ls))
          }
        } finally {
          var ls;
          null === (ls = Ks) || void 0 === ls || ls.end(), this.geometry.setDrawing(!1)
        }
        return Ds
      }
      drawBatch(ss, Qs) {
        let fs = 0;
        for (const Ts of Qs.meshes) {
          const {
            rangeCount: Qs
          } = Ts;
          Qs > 0 && (fs += this.geometry.draw(ss, Ts, this.lighting, Ts.first0, Ts.count0), Qs > 1 && (fs += this.geometry.draw(ss, Ts, this.lighting, Ts.first1, Ts.count1)))
        }
        return fs
      }
      drawTransparent(ss, Qs) {
        let fs = 0,
          Ts = null,
          ws = null;
        ss.setBindGroup(1, this.frameBindGroup);
        for (const Ds of this.transparent) {
          const Ks = Ds.material;
          if (!this.canDraw(Ks, Ds.packed)) continue;
          const ls = this.pipelineFor(Ks, Ds.packed, Qs);
          ls && (ls !== Ts && (ss.setPipeline(ls), Ts = ls, this.UO && this.bindShaderPackInputs(ss, Ks, this.UO)), Ks !== ws && (ss.setBindGroup(2, Ks.bindGroup), ws = Ks), fs += this.geometry.draw(ss, Ds, this.lighting))
        }
        return fs
      }
    }

    function KF(ss, Qs, fs, Ts) {
      return `${fw(ss)}|${ss.atlasLayers}|${ss.Lss}|${Qs}|${fs}|${Ts._colorFormat}|${Ts._depthStencilFormat}|${Ts._sampleCount}`
    }

    function lF(ss, Qs) {
      return ss.distance - Qs.distance
    }

    function FF(ss, Qs) {
      return Qs.distance - ss.distance
    }
    class vF {
      constructor() {
        this.left = []
      }
      sort(ss, Qs) {
        for (let fs = 0; fs < ss.length; fs++) {
          const Qs = ss[fs].distance;
          if (Qs - Qs !== 0) return !1
        }
        return this.sortRange(ss, 0, ss.length, Qs), !0
      }
      sortRange(ss, Qs, fs, Ts) {
        if (fs - Qs <= 16) {
          for (let ws = Qs + 1; ws < fs; ws++) {
            const fs = ss[ws],
              Ds = Ts * fs.distance;
            let Ks = ws - 1;
            for (; Ks >= Qs && Ts * ss[Ks].distance > Ds; Ks--) ss[Ks + 1] = ss[Ks];
            ss[Ks + 1] = fs
          }
          return
        }
        const ws = Qs + fs >>> 1;
        if (this.sortRange(ss, Qs, ws, Ts), this.sortRange(ss, ws, fs, Ts), Ts * ss[ws - 1].distance <= Ts * ss[ws].distance) return;
        const {
          left: Ds
        } = this, Ks = ws - Qs;
        for (let Us = 0; Us < Ks; Us++) Ds[Us] = ss[Qs + Us];
        let ls = 0,
          Fs = ws,
          vs = Qs;
        for (; ls < Ks && Fs < fs;) ss[vs++] = Ts * ss[Fs].distance < Ts * Ds[ls].distance ? ss[Fs++] : Ds[ls++];
        for (; ls < Ks;) ss[vs++] = Ds[ls++]
      }
    }
    const UF = Math.ceil(102);

    function HF(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qs;
      const Ds = Math.min(Qs, fs),
        Ks = new Uint32Array(kf(Ts));
      for (let ls = 0; ls < Ts; ls++) {
        const Qs = Math.floor(ls * Ds / Ts),
          fs = Math.max(Qs + 1, Math.floor((ls + 1) * Ds / Ts));
        for (let Fs = 0; Fs < Ts; Fs++) {
          const vs = Math.floor(Fs * Ds / Ts),
            Us = Math.max(vs + 1, Math.floor((Fs + 1) * Ds / Ts));
          let Hs = 0;
          for (let Ts = Qs; Ts < fs; Ts++)
            for (let Qs = vs; Qs < Us; Qs++) ss[Ts * ws + Qs] >= UF && Hs++;
          if (2 * Hs >= (fs - Qs) * (Us - vs)) {
            const ss = Fs + Ts * ls;
            Ks[ss >>> 5] |= 1 << (31 & ss)
          }
        }
      }
      return Ks
    }

    function aF(ss) {
      return Math.max(1, Math.min(16, ss))
    }
    class BF {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : console.warn;
        this.sink = ss, this.loadTexture = Qs, this.warn = fs, this.blockCaster = new Uint16Array(1), this.builtVersion = -1, this.byKey = new Map, this.nextCaster = 1, this.nextMaskWord = 0, this.warned = new Set, this.textures = new Map, this.loads = [], this.pending = Promise.resolve(), this.planesLoading = 0
      }
      update(ss, Qs) {
        return (ss.rW !== this.builtVersion || this.blockCaster.length !== Qs) && (this.build(ss, Qs), !0)
      }
      build(ss, Qs) {
        this.builtVersion = ss.rW;
        const fs = new Uint16Array(Qs),
          Ts = new Map;
        for (let ws = 1; ws < Qs; ws++) {
          const Qs = this.classify(ss, ws, Ts);
          if (null === Qs || Qs === nf) {
            fs[ws] = null === Qs ? 0 : nf;
            continue
          }
          let Ds = this.byKey.get(Qs.key);
          void 0 === Ds && (Ds = this.allocate(Qs), this.byKey.set(Qs.key, Ds)), fs[ws] = Ds
        }
        this.blockCaster = fs, this.pending = Promise.all(this.loads).then((() => {}))
      }
      option(ss, Qs) {
        const fs = ss.bss[Qs];
        if ("function" !== typeof fs) return fs;
        try {
          return fs()
        } catch (Ts) {
          return this.warnOnce(`Sun shadows: no caster option for block ${Qs}: ${Ts instanceof Error?Ts.message:String(Ts)}`), null
        }
      }
      classify(ss, Qs, fs) {
        const Ts = this.option(ss, Qs);
        if ("none" === Ts) return null;
        if (Ts && Ts.planes.length > 0) {
          const ss = Ts.planes.slice(0, 4);
          return {
            kind: "planes",
            key: `planes:${JSON.stringify(ss)}`,
            planes: ss
          }
        }
        if (ss.jB[Qs]) return null;
        const ws = ss.kB[Qs] ? ss.iW(Qs) : null;
        if (ws && ws.length >= 6) {
          const ss = function(ss) {
            const Qs = new Uint32Array(16);
            for (let fs = 0; fs + 6 <= ss.length; fs += 6) {
              const Ts = [0, 1, 2].map((Qs => Math.max(0, Math.ceil(8 * ss[fs + Qs] - .5)))),
                ws = [0, 1, 2].map((Qs => Math.min(7, Math.floor(8 * ss[fs + Qs + 3] - .5))));
              for (let ss = Ts[2]; ss <= ws[2]; ss++)
                for (let fs = Ts[1]; fs <= ws[1]; fs++)
                  for (let Ds = Ts[0]; Ds <= ws[0]; Ds++) {
                    const Ts = Ds + 8 * (fs + 8 * ss);
                    Qs[Ts >>> 5] |= 1 << (31 & Ts)
                  }
            }
            return Qs
          }(ws);
          return function(ss) {
            return ss.every((ss => 4294967295 === ss))
          }(ss) ? nf : ss.every((ss => 0 === ss)) ? null : {
            kind: "shape",
            key: `shape:${ss.join(",")}`,
            mask: ss
          }
        }
        if (ss.gL[Qs] || !ss.sA[Qs]) return null;
        const Ds = [0, 1, 2, 3, 4, 5].map((Ts => {
          const ws = ss.QA[6 * Qs + Ts];
          let Ds = fs.get(ws);
          return void 0 === Ds && (Ds = function(ss) {
            if (!ss || ss.HA) return null;
            const {
              Zss: Qs,
              Lss: fs,
              hss: Ts
            } = ss;
            if (!Qs || !fs || !(fs > 0) || void 0 === Ts || !(Ts >= 0)) return null;
            const ws = Qs[0],
              Ds = fs * fs * 4;
            if (!ws || ws.byteLength < Ds) return null;
            const Ks = Math.floor(ws.byteLength / Ds),
              ls = Qs[Math.floor(Ts / Ks)];
            if (!ls) return null;
            const Fs = new Uint8Array(ls.buffer, ls.byteOffset, ls.byteLength),
              vs = Ts % Ks * Ds;
            if (vs + Ds > Fs.length) return null;
            const Us = new Uint8Array(fs * fs);
            let Hs = !1;
            for (let as = 0; as < Us.length; as++) Us[as] = Fs[vs + 4 * as + 3], Hs ||= Us[as] < UF;
            return Hs ? {
              alpha: Us,
              width: fs
            } : null
          }(ss.UA(ws)), fs.set(ws, Ds)), Ds
        }));
        if (Ds.every((ss => null === ss))) return nf;
        const Ks = aF(Math.max(...Ds.map((ss => {
            var Qs;
            return null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.width) && void 0 !== Qs ? Qs : 1
          })))),
          ls = new Uint32Array(kf(Ks)).fill(4294967295),
          Fs = Ds.map((ss => null === ss ? ls : HF(ss.alpha, ss.width, ss.width, Ks)));
        return {
          kind: "cutout",
          key: `cutout:${Ks}:${Fs.map((ss=>ss.join(","))).join("|")}`,
          size: Ks,
          faces: Fs
        }
      }
      allocate(ss) {
        if (this.nextCaster >= hf) return this.warnOnce("Sun shadows: more than 8191 casters; the rest cast nothing."), 0;
        const Qs = this.nextCaster++;
        if (this.writeCaster(Qs, Nf, 0, 0, 0), "shape" === ss.kind) {
          const fs = this.allocateMask(ss.mask.length);
          fs >= 0 && (this.sink(fs, ss.mask), this.writeCaster(Qs, Gf, fs, 0, 8))
        } else if ("cutout" === ss.kind) {
          const fs = kf(ss.size),
            Ts = this.allocateMask(6 * fs);
          if (Ts >= 0) {
            const ws = new Uint32Array(6 * fs);
            ss.faces.forEach(((ss, Qs) => {
              ws.set(ss, Qs * fs)
            })), this.sink(Ts, ws), this.writeCaster(Qs, Cf, Ts, 0, ss.size)
          }
        } else this.planesLoading++, this.loads.push(this.loadPlanes(Qs, ss.planes).finally((() => {
          this.planesLoading--
        })));
        return Qs
      }
      async loadPlanes(ss, Qs) {
        const fs = await Promise.all(Qs.map((ss => this.texture(ss.texture))));
        if (fs.some((ss => null === ss))) return;
        const Ts = fs,
          ws = aF(Math.max(...Ts.map((ss => Math.min(ss.width, ss.height))))),
          Ds = kf(ws),
          Ks = this.allocateMask(Qs.length * (4 + Ds));
        if (Ks < 0) return;
        const ls = new Uint32Array(Qs.length * (4 + Ds)),
          Fs = 4 * Qs.length;
        Qs.forEach(((ss, Qs) => {
          const fs = Ks + Fs + Qs * Ds;
          ls.set(function(ss, Qs) {
            const [fs, Ts] = ss.tangent, ws = Math.hypot(fs, Ts) || 1, Ds = fs / ws, Ks = Ts / ws, ls = ss.centre[0] * Ks - ss.centre[1] * Ds, Fs = new Uint32Array(4);
            return new Float32Array(Fs.buffer, 0, 3).set([Ds, Ks, ls]), Fs[3] = Qs, Fs
          }(ss, fs), 4 * Qs), ls.set(HF(Ts[Qs].alpha, Ts[Qs].width, Ts[Qs].height, ws), Fs + Qs * Ds)
        })), this.sink(Ks, ls), this.writeCaster(ss, jf, Ks, Qs.length, ws)
      }
      texture(ss) {
        let Qs = this.textures.get(ss);
        return Qs || (Qs = this.loadTexture(ss).catch((Qs => (this.warn(`Sun shadows: no mask for ${ss}: ${Qs instanceof Error?Qs.message:String(Qs)}`), null))), this.textures.set(ss, Qs)), Qs
      }
      allocateMask(ss) {
        if (this.nextMaskWord + ss > Zf) return this.warnOnce("Sun shadows: casters' masks are over 262144 words; the rest cast nothing."), -1;
        const Qs = 32768 + this.nextMaskWord;
        return this.nextMaskWord += ss, Qs
      }
      writeCaster(ss, Qs, fs, Ts, ws) {
        this.sink(0 + 4 * ss, Uint32Array.of(Qs, fs, Ts, ws))
      }
      warnOnce(ss) {
        this.warned.has(ss) || (this.warned.add(ss), this.warn(ss))
      }
    }
    var OF = fs(4099);

    function AF(ss) {
      return !ss.BA && !ss.sL && !ss.YO
    }

    function MF() {
      return {
        bricks: new Uint32Array(Hf),
        cells: new Uint16Array(32768),
        special: new Uint8Array(vf)
      }
    }
    class yF {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : console.warn;
        this.casters = ss, this.writeVoxels = Qs, this.writePool = fs, this.warn = Ts, this.eyeChunk = null, this.slotChunk = new Array(Tf).fill(null), this.slotVersion = new Float64Array(Tf).fill(-1), this.slotPool = new Array(Tf).fill(null), this.starved = new Uint8Array(Tf), this.queue = [], this.queued = new Uint8Array(Tf), this.queueSorted = !0, this.freePool = new Uint32Array(Lf), this.freeCount = Lf, this.casterTable = null, this.warnedPool = !1, this.scratch = MF(), this.victimScratch = MF(), this.record = new Uint32Array(4), this.entry = new Uint32Array(32), this.records = new Int32Array(4 * Tf), this.windowTopStale = !0, this.windowTop = new Uint32Array(1), this.encoded = null;
        for (let ws = 0; ws < Lf; ws++) this.freePool[ws] = 65535 - ws
      }
      get queuedCount() {
        return this.queue.length
      }
      get poolInUse() {
        return Lf - this.freeCount
      }
      chunkAdded(ss) {
        if (null === this.eyeChunk || !this.inRadius(ss.i, ss.j, ss.k)) return;
        const Qs = Mf(ss.i, ss.j, ss.k);
        this.slotChunk[Qs] = ss, this.slotVersion[Qs] = -1, this.enqueue(Qs)
      }
      update(ss, Qs, fs) {
        const Ts = this.casters.blockCaster;
        if (Ts !== this.casterTable) {
          this.casterTable = Ts;
          for (let ss = 0; ss < Tf; ss++) this.slotVersion[ss] = -1, this.slotChunk[ss] && this.enqueue(ss)
        }
        const ws = Math.floor(ss[0] / 32),
          Ds = Math.floor(ss[1] / 32),
          Ks = Math.floor(ss[2] / 32);
        (null === this.eyeChunk || this.eyeChunk[0] !== ws || this.eyeChunk[1] !== Ds || this.eyeChunk[2] !== Ks) && (this.eyeChunk = [ws, Ds, Ks], this.follow(Qs), this.queueSorted = !1, this.requeueStarved(), this.windowTopStale = !0);
        for (let ls = 0; ls < Tf; ls++) {
          const ss = this.slotChunk[ls];
          ss && (ss.bZ || ss.WO !== this.slotVersion[ls]) && this.enqueue(ls)
        }
        this.drain(fs), this.windowTopStale && this.writeWindowTop()
      }
      writeRecord(ss, Qs) {
        this.records.set(Qs, 4 * ss), this.windowTopStale = !0, this.writeVoxels(4 * ss, Qs)
      }
      writeWindowTop() {
        this.windowTopStale = !1;
        const ss = this.records;
        let Qs = -1 / 0;
        for (let Ts = 0; Ts < ss.length; Ts += 4) {
          const fs = 255 & ss[Ts + 3];
          fs !== Kf && fs !== lf || !this.inRadius(ss[Ts], ss[Ts + 1], ss[Ts + 2]) || (Qs = Math.max(Qs, ss[Ts + 1] * sf + (ss[Ts + 3] >>> 8)))
        }
        const fs = Qs === -1 / 0 ? 1 : Qs + Bf;
        fs !== this.windowTop[0] && (this.windowTop[0] = fs, this.writeVoxels(af, this.windowTop))
      }
      follow(ss) {
        const Qs = this.eyeChunk,
          [fs, Ts, ws] = Qf;
        for (let Ks = -ws; Ks <= ws; Ks++)
          for (let ws = -Ts; ws <= Ts; ws++)
            for (let Ts = -fs; Ts <= fs; Ts++) {
              var Ds;
              const fs = Qs[0] + Ts,
                ls = Qs[1] + ws,
                Fs = Qs[2] + Ks,
                vs = Mf(fs, ls, Fs),
                Us = this.slotChunk[vs];
              if (Us && !Us.bZ && Us.i === fs && Us.j === ls && Us.k === Fs) continue;
              const Hs = null !== (Ds = ss(fs, ls, Fs)) && void 0 !== Ds ? Ds : null;
              Us && (Us.i !== fs || Us.j !== ls || Us.k !== Fs) && this.slotPool[vs] && (this.release(vs), this.record.fill(0), this.writeRecord(vs, this.record)), this.slotChunk[vs] = Hs, this.slotVersion[vs] = -1, (Hs || Us) && this.enqueue(vs)
            }
      }
      requeueStarved() {
        for (let ss = 0; ss < Tf; ss++) this.starved[ss] && this.slotChunk[ss] && this.enqueue(ss)
      }
      enqueue(ss) {
        this.queued[ss] || (this.queued[ss] = 1, this.queue.push(ss), this.queueSorted = !1)
      }
      drain(ss) {
        if (0 === this.queue.length) return;
        if (!this.queueSorted) {
          const ss = new Map;
          for (const Qs of this.queue) ss.set(Qs, this.slotDistance(Qs));
          this.queue.sort(((Qs, fs) => ss.get(fs) - ss.get(Qs))), this.queueSorted = !0
        }
        const Qs = performance.now();
        let fs = 0;
        const Ts = [];
        for (; this.queue.length > 0 && (0 === fs || performance.now() - Qs < ss);) {
          const ss = this.queue.pop(),
            Qs = this.slotChunk[ss];
          !Qs || Qs.bZ || AF(Qs) ? (this.queued[ss] = 0, this.encodeSlot(ss), fs++) : Ts.push(ss)
        }
        for (let ws = Ts.length - 1; ws >= 0; ws--) this.queue.push(Ts[ws])
      }
      slotDistance(ss) {
        const Qs = this.slotChunk[ss],
          fs = this.eyeChunk;
        return Qs ? Math.max(Math.abs(Qs.i - fs[0]), Math.abs(Qs.j - fs[1]), Math.abs(Qs.k - fs[2])) : 0
      }
      inRadius(ss, Qs, fs) {
        const Ts = this.eyeChunk,
          [ws, Ds, Ks] = Qf;
        return Math.abs(ss - Ts[0]) <= ws && Math.abs(Qs - Ts[1]) <= Ds && Math.abs(fs - Ts[2]) <= Ks
      }
      release(ss) {
        const Qs = this.slotPool[ss];
        if (Qs) {
          for (let ss = Qs.length - 1; ss >= 0; ss--) this.freePool[this.freeCount++] = Qs[ss];
          this.slotPool[ss] = null
        }
      }
      encodeSlot(ss) {
        var Qs, fs, Ts, ws, Ds;
        let Ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.scratch,
          ls = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        const Fs = null !== (Qs = null === (fs = this.slotPool[ss]) || void 0 === fs ? void 0 : fs.length) && void 0 !== Qs ? Qs : 0;
        this.release(ss), this.starved[ss] = 0;
        const vs = this.slotChunk[ss],
          Us = this.record;
        if (!vs || vs.bZ || !vs.Wa) return this.slotChunk[ss] = null, this.slotVersion[ss] = -1, Us.fill(0), this.writeRecord(ss, Us), void(Fs > 0 && this.requeueStarved());
        this.slotVersion[ss] = vs.WO;
        const Hs = this.encodeBricks(vs, ss, Ks, ls);
        Us[0] = vs.i, Us[1] = vs.j, Us[2] = vs.k, Us[3] = Hs, this.writeRecord(ss, Us), null === (Ts = this.encoded) || void 0 === Ts || Ts.call(this, vs), ls && (null !== (ws = null === (Ds = this.slotPool[ss]) || void 0 === Ds ? void 0 : Ds.length) && void 0 !== ws ? ws : 0) < Fs && this.requeueStarved()
      }
      encodeBricks(ss, Qs, fs, Ts) {
        if (ss.MO) return Df;
        const ws = this.casters.blockCaster,
          {
            data: Ds,
            stride: Ks,
            offset: ls
          } = ss.Wa,
          [Fs, vs, Us] = Ks,
          Hs = sf,
          {
            bricks: as,
            cells: Bs,
            special: Os
          } = fs;
        as.fill(0), Os.fill(0);
        let As = 0,
          Ms = 0,
          ys = 0;
        for (let es = 0; es < Hs; es++) {
          const Qs = es >> 2,
            fs = 3 & es,
            Ts = ss.EB[es],
            Ks = Ts === OF.c ? -1 : Ts < ws.length ? ws[Ts] : 0;
          if (0 !== Ks)
            for (let ss = 0; ss < Hs; ss++) {
              const Ts = ss >> 2,
                ns = 3 & ss;
              let Ns = ls + ss * Fs + es * vs;
              for (let ss = 0; ss < Hs; ss++, Ns += Us) {
                let ls = Ks;
                if (ls < 0) {
                  const ss = Ds[Ns];
                  if (ls = ss < ws.length ? ws[ss] : 0, 0 === ls) continue
                }
                const Fs = yf(Ts, Qs, ss >> 2),
                  vs = ef(ns, fs, 3 & ss);
                as[3 * Fs + (vs >>> 5)] |= 1 << (31 & vs), Bs[Fs * Ff + vs] = ls, As++, ys = es, ls === nf ? Ms++ : Os[Fs] = 1
              }
            }
        }
        return 0 === As ? Df : 32768 === Ms ? Kf | ys << 8 : (this.writePoolEntries(Qs, fs, Ts), this.writeVoxels(Uf + Qs * Hf, as), lf | ys << 8)
      }
      writePoolEntries(ss, Qs, fs) {
        const {
          bricks: Ts,
          cells: ws,
          special: Ds
        } = Qs, Ks = this.entry;
        let ls = 0;
        for (let Us = 0; Us < vf; Us++) ls += Ds[Us];
        if (0 === ls) return;
        fs && this.freeCount < ls && this.evictBeyond(ss, ls);
        const Fs = new Uint32Array(fs ? Math.min(ls, this.freeCount) : 0);
        let vs = 0;
        for (let Us = 0; Us < vf; Us++) {
          if (!Ds[Us]) continue;
          const fs = 3 * Us;
          if (vs === Fs.length) {
            this.dropSpecials(Qs, Us), this.starved[ss] = 1;
            continue
          }
          const ls = this.freePool[--this.freeCount];
          Fs[vs++] = ls;
          for (let ss = 0; ss < Ff; ss++) {
            const Qs = Ts[fs + (ss >>> 5)] >>> (31 & ss) & 1 ? ws[Us * Ff + ss] : 0;
            1 & ss ? Ks[ss >> 1] |= Qs << 16 : Ks[ss >> 1] = Qs
          }
          Ts[fs + 2] = ls + 1, this.writePool(df + 32 * ls, Ks)
        }
        Fs.length > 0 && (this.slotPool[ss] = Fs)
      }
      evictBeyond(ss, Qs) {
        const fs = this.slotDistance(ss),
          Ts = [];
        for (let ws = 0; ws < Tf; ws++) ws !== ss && this.slotPool[ws] && this.slotDistance(ws) > fs && Ts.push(ws);
        Ts.sort(((ss, Qs) => this.slotDistance(Qs) - this.slotDistance(ss)));
        for (const ws of Ts) {
          if (this.freeCount >= Qs) return;
          const ss = this.slotChunk[ws];
          ss && !ss.bZ && ss.Wa && (ss.WO === this.slotVersion[ws] || AF(ss)) && this.encodeSlot(ws, this.victimScratch, !1)
        }
      }
      dropSpecials(ss, Qs) {
        this.warnedPool || (this.warnedPool = !0, this.warn("Sun shadows: the special pool's 65536 entries are in use; plants and shapes in the furthest chunks cast nothing."));
        const fs = 3 * Qs;
        for (let Ts = 0; Ts < Ff; Ts++) ss.cells[Qs * Ff + Ts] !== nf && (ss.bricks[fs + (Ts >>> 5)] &= ~(1 << (31 & Ts)))
      }
    }
    var eF = fs(39357);
    class nF {
      constructor(ss) {
        this.device = ss, this.frameBuffer = void 0, this.gridBuffer = void 0, this.frame = new Ef, this.grids = new WeakMap, this.gridTop = 0, this.gridsFull = !1, this.uploadedEmpty = !1, this.tH = new Float64Array(16), this.bakeDeadline = 0, this.frameBuffer = ss.createBuffer({
          label: "sun-shadow-entities",
          size: 589828,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.gridBuffer = ss.createBuffer({
          label: "sun-shadow-entity-grids",
          size: 16777216,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        })
      }
      update(ss, Qs, fs) {
        this.gridsFull && (this.gridsFull = !1, this.grids = new WeakMap, this.gridTop = 0), this.bakeDeadline = -1;
        const {
          frame: Ts
        } = this;
        Ts.AH(ss, Qs), fs.forEachSunShadowCaster((ss => {
          this.add(ss)
        })), Ts.finish();
        const ws = 0 === Ts.parts;
        if (ws && this.uploadedEmpty) return;
        this.uploadedEmpty = ws;
        const {
          queue: Ds
        } = this.device, {
          words: Ks
        } = Ts;
        Ds.writeBuffer(this.frameBuffer, 0, Ks, 0, 16385), Ts.refs > 0 && Ds.writeBuffer(this.frameBuffer, 65540, Ks, uf, Ts.refs), ws || Ds.writeBuffer(this.frameBuffer, 327684, Ks, If, Ts.parts * rf)
      }
      add(ss) {
        const Qs = this.gridFor(ss);
        if (!Qs) return;
        const {
          frame: fs
        } = this, {
          tH: Ts,
          worldAt: ws,
          instances: Ds,
          instanceCount: Ks,
          thin: ls
        } = ss;
        if (Ds)
          for (let Fs = 0; Fs < Ks; Fs++) ls ? (Yf(Ds, 16 * Fs, Ts, ws, this.tH), fs.add(Qs, this.tH)) : fs.add(Qs, Ds, 16 * Fs);
        else fs.add(Qs, Ts, ws)
      }
      gridFor(ss) {
        let {
          geometry: Qs,
          indexed: fs,
          first: Ts,
          count: ws,
          skip: Ds
        } = ss, Ks = this.grids.get(Qs);
        Ks || (Ks = new Map, this.grids.set(Qs, Ks));
        const ls = `${fs?Ts:-1-Ts}:${ws}:${null!==Ds&&void 0!==Ds?Ds:""}`;
        let Fs = Ks.get(ls);
        if (void 0 !== Fs || this.gridsFull) return Fs;
        const vs = performance.now();
        if (this.bakeDeadline < 0) this.bakeDeadline = vs + 2;
        else if (vs > this.bakeDeadline) return;
        return Fs = this.bake(Qs, fs, Ts, ws, Ds), void 0 !== Fs && Ks.set(ls, Fs), Fs
      }
      bake(ss, Qs, fs, Ts, ws) {
        const Ds = ss.vertexAttributes.find((ss => "position" === ss.kind)),
          Ks = Ds ? function(ss, Qs, fs, Ts) {
            let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const Ds = ss => Qs ? Qs[fs + ss] : fs + ss,
              Ks = ss => null !== ws && [0, 1, 2].some((Qs => {
                const fs = Ds(ss + Qs);
                return fs >= ws[0] && fs < ws[1]
              })),
              ls = [1 / 0, 1 / 0, 1 / 0],
              Fs = [-1 / 0, -1 / 0, -1 / 0];
            for (let es = 0; es + 2 < Ts; es += 3)
              if (!Ks(es))
                for (let Qs = 0; Qs < 3; Qs++) {
                  const fs = Ds(es + Qs);
                  for (let Qs = 0; Qs < 3; Qs++) ls[Qs] = Math.min(ls[Qs], ss[3 * fs + Qs]), Fs[Qs] = Math.max(Fs[Qs], ss[3 * fs + Qs])
                }
            const vs = Math.max(Fs[0] - ls[0], Fs[1] - ls[1], Fs[2] - ls[2]);
            if (!(vs > 0)) return null;
            const Us = vs / 64,
              Hs = [0, 0, 0],
              as = [0, 0, 0],
              Bs = [0, 0, 0];
            for (let es = 0; es < 3; es++) Hs[es] = Math.min(65, Math.ceil((Fs[es] - ls[es]) / Us) + 1), as[es] = ls[es] - Us / 2, Bs[es] = as[es] + Hs[es] * Us;
            const Os = new Uint32Array(Math.ceil(Hs[0] * Hs[1] * Hs[2] / 32)),
              As = new Float64Array(9),
              Ms = [0, 0, 0],
              ys = [0, 0, 0];
            for (let es = 0; es + 2 < Ts; es += 3)
              if (!Ks(es)) {
                for (let Qs = 0; Qs < 3; Qs++) {
                  const fs = Ds(es + Qs);
                  for (let Ts = 0; Ts < 3; Ts++) As[3 * Qs + Ts] = ss[3 * fs + Ts]
                }
                for (let ss = 0; ss < 3; ss++) {
                  const Qs = Math.min(As[ss], As[3 + ss], As[6 + ss]),
                    fs = Math.max(As[ss], As[3 + ss], As[6 + ss]);
                  Ms[ss] = Math.max(0, Math.floor((Qs - as[ss]) / Us - 1e-6)), ys[ss] = Math.min(Hs[ss] - 1, Math.floor((fs - as[ss]) / Us + 1e-6))
                }
                for (let ss = Ms[2]; ss <= ys[2]; ss++)
                  for (let Qs = Ms[1]; Qs <= ys[1]; Qs++)
                    for (let fs = Ms[0]; fs <= ys[0]; fs++)
                      if (gf(As, as[0] + (fs + .5) * Us, as[1] + (Qs + .5) * Us, as[2] + (ss + .5) * Us, Us / 2)) {
                        const Ts = fs + Hs[0] * (Qs + Hs[1] * ss);
                        Os[Ts >>> 5] |= 1 << (31 & Ts)
                      }
              } return {
              words: Os,
              lo: as,
              hi: Bs,
              cell: Us,
              dims: Hs
            }
          }((0, eF.k)(Ds, ss.vertexCount), Qs ? ss.indexData : null, fs, Ts, ws) : null;
        if (!Ks) return null;
        const {
          words: ls,
          ...Fs
        } = Ks;
        if (this.gridTop + ls.length > xf) return void(this.gridsFull = !0);
        const vs = this.gridTop;
        return this.gridTop += ls.length, this.device.queue.writeBuffer(this.gridBuffer, 4 * vs, ls), {
          ...Fs,
          at: vs
        }
      }
    }
    const NF = Math.cos(1 * Math.PI / 180);

    function cF(ss, Qs) {
      return ss[0] * Qs[0] + ss[1] * Qs[1] + ss[2] * Qs[2] < NF
    }
    async function GF(ss) {
      const {
        pixels: Qs,
        width: fs,
        height: Ts
      } = await fQ(ss), ws = new Uint8Array(fs * Ts);
      for (let Ds = 0; Ds < ws.length; Ds++) ws[Ds] = Qs[4 * Ds + 3];
      return {
        width: fs,
        height: Ts,
        alpha: ws
      }
    }
    class jF {
      constructor(ss, Qs) {
        this.device = ss, this.uniform = void 0, this.voxelBuffer = void 0, this.special = void 0, this.volume = void 0, this.volumeView = void 0, this.volumeSampler = void 0, this.work = void 0, this.workData = new ArrayBuffer(Wf.r), this.entities = void 0, this.entityStandIn = void 0, this.entitiesThisFrame = !1, this.window = null, this.stopWindow = null, this.casters = null, this.uniformData = new ArrayBuffer(128), this.uniformInts = new Int32Array(this.uniformData), this.uniformFloats = new Float32Array(this.uniformData), this.uniformWritten = null, this.eye = [0, 0, 0], this.warned = !1, this.volumePass = null, this.volumePassStarted = !1, this.volumePassFailed = !1, this.volumeHolds = null, this.slice = 0, this.sweepLeft = 0, this.written = !1, this.sweptChunk = [0, 0, 0], this.sweptLight = [0, 0, 0], this.stale = [], this.staleAll = !1, this.staleAllSwept = 0, this.castersWritten = !1, this.swept = 0, this.fastLeft = 0, this.paced = 0, this.staleNear = [0, 0, 0], this.uniform = ss.createBuffer({
          label: "sun-shadow",
          size: 128,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.voxelBuffer = ss.createBuffer({
          label: "sun-shadow-voxels",
          size: 4 * Of,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.special = ss.createBuffer({
          label: "sun-shadow-special",
          size: 9568256,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        });
        const [fs, Ts, ws] = Wf.u;
        this.volume = ss.createTexture({
          label: "sun-shadow-volume",
          size: {
            width: fs,
            height: Ts,
            depthOrArrayLayers: ws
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
          size: Wf.r,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        }), this.entities = Qs ? new nF(ss) : null, this.entityStandIn = Qs ? null : ss.createBuffer({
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
        var ss, Qs;
        const fs = [];
        !this.volumePassStarted || this.volumePass || this.volumePassFailed || fs.push("Lite sun shadow volume pipeline compiling");
        const Ts = null !== (ss = null === (Qs = this.casters) || void 0 === Qs ? void 0 : Qs.planesLoading) && void 0 !== ss ? ss : 0;
        return Ts > 0 && fs.push(`${Ts} Lite sun shadow plane casters loading their textures`), fs
      }
      entries() {
        var ss, Qs, fs, Ts;
        const ws = oQ.s;
        return [{
          binding: ws.uniform,
          resource: {
            buffer: this.uniform
          }
        }, {
          binding: ws.Wa,
          resource: {
            buffer: this.voxelBuffer
          }
        }, {
          binding: ws.special,
          resource: {
            buffer: this.special
          }
        }, {
          binding: ws.volume,
          resource: this.volumeView
        }, {
          binding: ws.sampler,
          resource: this.volumeSampler
        }, {
          binding: ws.entities,
          resource: {
            buffer: null !== (ss = null === (Qs = this.entities) || void 0 === Qs ? void 0 : Qs.frameBuffer) && void 0 !== ss ? ss : this.entityStandIn
          }
        }, {
          binding: ws.entityGrids,
          resource: {
            buffer: null !== (fs = null === (Ts = this.entities) || void 0 === Ts ? void 0 : Ts.gridBuffer) && void 0 !== fs ? fs : this.entityStandIn
          }
        }]
      }
      prepare(ss, Qs, fs) {
        var Ts;
        this.entitiesThisFrame = !1;
        const ws = null !== (Ts = null === fs || void 0 === fs ? void 0 : fs.sunShadowReach()) && void 0 !== Ts ? Ts : {
          sunShadow: !1,
          airShadow: !1
        };
        if (!fs || !ws.sunShadow && !ws.airShadow) return void(this.volumeHolds = null);
        if (ss.tH.OH !== sf) return void(this.warned || (this.warned = !0, console.warn(`Lite: sun shadows need chunks of 32 blocks, not ${ss.tH.OH}; everything is lit.`)));
        const Ds = this.start(ss);
        this.casters.update(ss.FH, ss.FH.kB.length);
        const Ks = ss.za;
        for (let as = 0; as < 3; as++) this.eye[as] = Qs[as] + Ks[as];
        const ls = (0, Wf.F)(this.eye);
        this.staleNear = ls;
        const Fs = ss.tH.AA;
        Ds.update(this.eye, ((ss, Qs, fs) => Fs.MA(ss, Qs, fs)), 1);
        const vs = (0, Wf.x)(fs.wfs()),
          Us = Ds.eyeChunk,
          Hs = this.uniformInts;
        for (let as = 0; as < 3; as++) Hs[as] = Us[as], Hs[4 + as] = ls[as];
        this.entitiesThisFrame = null !== this.entities && ws.sunShadow, this.entitiesThisFrame && Vf(this.uniformFloats, 8, Qs, vs), null !== this.volumeHolds && (this.castersWritten || cF(vs, this.sweptLight)) && (this.staleAll = !0, this.staleAllSwept = this.swept), this.castersWritten = !1, this.writeStale(), this.writeUniform(), this.computeVolume(ls, vs, Us)
      }
      markStale(ss) {
        const Qs = this.staleNear,
          fs = sf,
          Ts = [ss.i * fs, ss.j * fs, ss.k * fs];
        for (let Ds = 0; Ds < 3; Ds++)
          if (Ts[Ds] + fs <= Qs[Ds] - fs || Ts[Ds] >= Qs[Ds] + Wf.u[Ds] + fs) return;
        if (this.staleAll) return void(this.staleAllSwept = this.swept);
        const ws = this.stale;
        for (let Ds = 0; Ds < ws.length; Ds += 4)
          if (ws[Ds] === ss.i && ws[Ds + 1] === ss.j && ws[Ds + 2] === ss.k) return void(ws[Ds + 3] = this.swept);
        if (16 === ws.length) return this.staleAll = !0, void(this.staleAllSwept = this.swept);
        ws.push(ss.i, ss.j, ss.k, this.swept)
      }
      writeStale() {
        const ss = this.swept,
          Qs = this.stale;
        this.staleAll && ss - this.staleAllSwept >= Wf.j && (this.staleAll = !1, Qs.length = 0);
        let fs = 0;
        for (let ws = 0; ws < Qs.length; ws += 4)
          if (ss - Qs[ws + 3] < Wf.j) {
            for (let ss = 0; ss < 4; ss++) Qs[fs + ss] = Qs[ws + ss];
            fs += 4
          } Qs.length = fs;
        const Ts = this.uniformInts;
        Ts[3] = this.staleAll ? 5 : fs / 4;
        for (let ws = 0; ws < 4; ws++)
          for (let ss = 0; ss < 3; ss++) Ts[16 + 4 * ws + ss] = 4 * ws < fs ? Qs[4 * ws + ss] * sf : 0
      }
      writeUniform() {
        const ss = this.uniformInts;
        let Qs = this.uniformWritten;
        if (Qs) {
          let fs = !0;
          for (let Ts = 0; Ts < ss.length && fs; Ts++) fs = ss[Ts] === Qs[Ts];
          if (fs) return
        }
        Qs ??= this.uniformWritten = new Int32Array(ss.length), Qs.set(ss), this.device.queue.writeBuffer(this.uniform, 0, this.uniformData)
      }
      traceEntities(ss) {
        this.entitiesThisFrame && this.entities.update(this.uniformFloats, 8, ss)
      }
      computeVolume(ss, Qs, fs) {
        const Ts = this.buildVolumePass();
        if (!Ts) return void(this.volumeHolds = null);
        const ws = (0, Wf.B)(this.volumeHolds, ss);
        this.volumeHolds = ss;
        const Ds = 1 === ws.length && ws[0].size.every(((ss, Qs) => ss === Wf.u[Qs])),
          Ks = this.sweptChunk,
          ls = this.sweptLight,
          Fs = Qs[0] !== ls[0] || Qs[1] !== ls[1] || Qs[2] !== ls[2],
          vs = fs[0] !== Ks[0] || fs[1] !== Ks[1] || fs[2] !== Ks[2],
          Us = Fs && cF(Qs, ls);
        if ((Ds || this.written || vs || Us) && (this.fastLeft = Wf.j), Ds || this.written || Fs || vs) {
          this.written = !1;
          for (let ss = 0; ss < 3; ss++) Ks[ss] = fs[ss], ls[ss] = Qs[ss];
          this.sweepLeft = Ds ? 0 : Wf.j
        }
        if (Ds ? this.swept += Wf.j : this.sweepLeft > 0 && (this.fastLeft > 0 || ++this.paced % 2 === 0) && (this.fastLeft = Math.max(this.fastLeft - 1, 0), this.sweepLeft--, ws.push(...(0, Wf.G)(ss, this.slice)), this.slice = (this.slice + 1) % Wf.j, this.swept++), 0 === ws.length) return;
        const Hs = (0, Wf.I)(this.workData, Qs, ws);
        this.device.queue.writeBuffer(this.work, 0, this.workData);
        const as = this.device.createCommandEncoder({
            label: "sun-shadow-volume"
          }),
          Bs = as.beginComputePass({
            label: "sun-shadow-volume"
          });
        Bs.setPipeline(Ts.pipeline), Bs.setBindGroup(Pf.group, Ts.bindGroup), Bs.dispatchWorkgroups(Math.ceil(Hs / Wf.n)), Bs.end(), this.device.queue.submit([as.finish()])
      }
      buildVolumePass() {
        if (this.volumePass || this.volumePassStarted) return this.volumePass;
        this.volumePassStarted = !0;
        const ss = Pf,
          Qs = GPUShaderStage.COMPUTE,
          fs = this.device.createBindGroupLayout({
            label: "sun-shadow-volume",
            entries: [{
              binding: ss.uniform,
              visibility: Qs,
              buffer: {
                type: "uniform"
              }
            }, {
              binding: ss.Wa,
              visibility: Qs,
              buffer: {
                type: "read-only-storage"
              }
            }, {
              binding: ss.special,
              visibility: Qs,
              buffer: {
                type: "read-only-storage"
              }
            }, {
              binding: ss.work,
              visibility: Qs,
              buffer: {
                type: "uniform"
              }
            }, {
              binding: ss.volume,
              visibility: Qs,
              storageTexture: {
                access: "write-only",
                format: "rgba8unorm",
                viewDimension: "3d"
              }
            }]
          }),
          Ts = this.device.createBindGroup({
            label: "sun-shadow-volume",
            layout: fs,
            entries: [{
              binding: ss.uniform,
              resource: {
                buffer: this.uniform
              }
            }, {
              binding: ss.Wa,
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
            bindGroupLayouts: [fs]
          }),
          compute: {
            module: this.device.createShaderModule({
              label: "sun-shadow-volume",
              code: of()
            }),
            entryPoint: "main"
          }
        }).then((ss => {
          this.volumePass = {
            pipeline: ss,
            bindGroup: Ts
          }
        }), (ss => {
          this.volumePassFailed = !0, console.warn(`Lite: sun shadows' visibility volume didn't build, so air shadows and far traces are lit: ${String(ss)}`)
        })), null
      }
      start(ss) {
        if (this.window) return this.window;
        const Qs = (ss, Qs) => {
          this.written = !0, this.device.queue.writeBuffer(this.special, 4 * ss, Qs)
        };
        this.casters = new BF(((ss, fs) => {
          this.castersWritten = !0, Qs(ss, fs)
        }), GF);
        const fs = new yF(this.casters, ((ss, Qs) => {
          this.written = !0, this.device.queue.writeBuffer(this.voxelBuffer, 4 * ss, Qs)
        }), Qs);
        fs.encoded = ss => {
          this.markStale(ss)
        };
        const Ts = ss => {
          fs.chunkAdded(ss)
        };
        return ss.tH.on("chunkAdded", Ts), this.stopWindow = () => {
          ss.tH.removeListener("chunkAdded", Ts)
        }, this.window = fs, fs
      }
    }
    var CF = fs(40778),
      kF = fs(40780);
    const hF = 0,
      ZF = 3,
      LF = 4,
      dF = 5;

    function tF(ss, Qs, fs, Ts) {
      ss.drawOffset(Qs, Ts + hF), Qs[Ts + ZF] = ss.drawTime(), fs[Ts + LF] = ss.ring.drawStart(), fs[Ts + dF] = ss.ring.drawCount()
    }
    const JF = `\n${ET}\n\nconst MAX_STOPS = ${kF.e}u;\n\nstruct SystemUniforms {\n\tgravity: vec3f,\n\tcolorCount: u32,\n\tcolorDead: vec4f,\n\tvelocityCount: u32,\n\tremapCount: u32,\n\tramp: u32,\n\tcolorPositions: array<vec4f, ${kF.e/4}>,\n\tcolor1: array<vec4f, ${kF.e}>,\n\tcolor2: array<vec4f, ${kF.e}>,\n\t// Position, factor and factor2 per stop.\n\tvelocity: array<vec4f, ${kF.e}>,\n\t// Position, min and max per stop.\n\tremap: array<vec4f, ${kF.e}>,\n}\n\n// A particle as spawned: position relative to the frame offset and spawn time; direction times emit power and\n// lifetime; size, random seed and colour.\nstruct Particle {\n\tspawn: vec4f,\n\tvelocity: vec4f,\n\tsize: f32,\n\tseed: u32,\n\tcolour: vec4f,\n}\n\nstruct SystemFrame {\n\toffset: vec3f,\n\tnow: f32,\n\t// The slot drawn first (the oldest), and the slots in use.\n\tstart: u32,\n\tcount: u32,\n}\n\n@group(1) @binding(0) var<uniform> system: SystemUniforms;\n@group(1) @binding(1) var<storage, read> particles: array<Particle>;\n@group(1) @binding(2) var diffuseSampler: sampler;\n@group(1) @binding(3) var diffuseTexture: texture_2d<f32>;\n@group(1) @binding(4) var rampSampler: sampler;\n@group(1) @binding(5) var rampTexture: texture_2d<f32>;\n@group(2) @binding(0) var<uniform> frame: SystemFrame;\n\n// The MULTIPLY pass of BLENDMULTIPLYMODE, which MULTIPLYADD draws before its ADD pass.\noverride MULTIPLY_PASS: bool = false;\n\nstruct VertexOutput {\n\t@builtin(position) position: vec4f,\n\t@location(0) uv: vec2f,\n\t@location(1) colour: vec4f,\n\t@location(2) remap: vec4f,\n}\n\nfn hash(v: u32) -> u32 {\n\tlet state = v * 747796405u + 2891336453u;\n\t// (state >> 28) + 4 as constant shifts: ANGLE's Direct3D 11 on Intel gen 7/7.5/8 shifts by a variable amount wrongly\n\tlet top = state >> 28u;\n\tlet bits0 = state >> 4u;\n\tlet bits1 = select(bits0, bits0 >> 1u, (top & 1u) != 0u);\n\tlet bits2 = select(bits1, bits1 >> 2u, (top & 2u) != 0u);\n\tlet bits3 = select(bits2, bits2 >> 4u, (top & 4u) != 0u);\n\tlet word = (select(bits3, bits3 >> 8u, (top & 8u) != 0u) ^ state) * 277803737u;\n\treturn (word >> 22u) ^ word;\n}\n\n// The particle's own random pick for a gradient stop, as Babylon picks one when the particle reaches it.\nfn random(seed: u32, stop: u32) -> f32 {\n\treturn f32(hash(seed ^ (stop * 0x9e3779b9u)) >> 8u) / 16777216.0;\n}\n\nfn colourPosition(i: u32) -> f32 {\n\treturn system.colorPositions[i / 4u][i % 4u];\n}\n\nfn stopColour(i: u32, seed: u32) -> vec4f {\n\treturn mix(system.color1[i], system.color2[i], random(seed, i));\n}\n\nfn velocityFactor(i: u32, seed: u32) -> f32 {\n\tlet stop = system.velocity[i];\n\treturn mix(stop.y, stop.z, random(seed, MAX_STOPS + i));\n}\n\n// _ProcessColorGradients / _ProcessColor at the particle's age. Babylon's GetCurrentGradient picks stop 0's pair\n// below the first stop, where a particle keeps the colour it was given for the next stop (stop 1's pick); the first\n// segment containing the ratio; or else the last stop.\nfn colourAt(p: Particle, age: f32, ratio: f32, seed: u32) -> vec4f {\n\tlet n = system.colorCount;\n\tvar colour: vec4f;\n\tif (n == 0u) {\n\t\tcolour = mix(p.colour, system.colorDead, ratio);\n\t} else if (age == 0.0) {\n\t\treturn stopColour(0u, seed);\n\t} else if (ratio < colourPosition(0u)) {\n\t\tcolour = stopColour(min(1u, n - 1u), seed);\n\t} else {\n\t\tcolour = stopColour(n - 1u, seed);\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = colourPosition(i);\n\t\t\tlet b = colourPosition(i + 1u);\n\t\t\tif (ratio >= a && ratio <= b) {\n\t\t\t\tlet scale = select(0.0, (ratio - a) / (b - a), b > a);\n\t\t\t\tcolour = mix(stopColour(i, seed), stopColour(i + 1u, seed), scale);\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\tcolour.a = max(colour.a, 0.0);\n\treturn colour;\n}\n\n// The integral of (alpha + beta s)(d + g s) over s0..s1: the distance travelled while the velocity factor is\n// alpha + beta s at age s and the direction d + g s.\nfn travel(alpha: f32, beta: f32, d: vec3f, g: vec3f, s0: f32, s1: f32) -> vec3f {\n\tlet ds = s1 - s0;\n\tlet ds2 = (s1 * s1 - s0 * s0) * 0.5;\n\tlet ds3 = (s1 * s1 * s1 - s0 * s0 * s0) / 3.0;\n\treturn d * (alpha * ds) + (g * alpha + d * beta) * ds2 + g * (beta * ds3);\n}\n\n// Where the particle has moved by its age: each frame Babylon moves it by its direction times the step and the\n// velocity factor, then adds gravity times the step to the direction. The factor is piecewise linear in the age,\n// picked as colourAt picks colours.\nfn displacement(d: vec3f, age: f32, life: f32, seed: u32) -> vec3f {\n\tlet g = system.gravity;\n\tlet n = system.velocityCount;\n\tif (n == 0u) {\n\t\treturn d * age + g * (0.5 * age * age);\n\t}\n\tvar total = vec3f(0.0);\n\tlet first = system.velocity[0u].x * life;\n\tlet beforeFirst = min(age, first);\n\tif (beforeFirst > 0.0) {\n\t\ttotal += travel(velocityFactor(min(1u, n - 1u), seed), 0.0, d, g, 0.0, beforeFirst);\n\t}\n\tfor (var i = 0u; i + 1u < n; i++) {\n\t\tlet a = system.velocity[i].x * life;\n\t\tlet b = system.velocity[i + 1u].x * life;\n\t\tlet lo = max(a, 0.0);\n\t\tlet hi = min(b, age);\n\t\tif (hi > lo) {\n\t\t\tlet fa = velocityFactor(i, seed);\n\t\t\tlet beta = (velocityFactor(i + 1u, seed) - fa) / (b - a);\n\t\t\ttotal += travel(fa - beta * a, beta, d, g, lo, hi);\n\t\t}\n\t}\n\tlet afterLast = max(system.velocity[n - 1u].x * life, 0.0);\n\tif (age > afterLast) {\n\t\ttotal += travel(velocityFactor(n - 1u, seed), 0.0, d, g, afterLast, age);\n\t}\n\treturn total;\n}\n\n// _ProcessRemapGradients: the colour remap's min and range at the ratio; a new particle has (0, 1, 0, 1).\nfn remapAt(age: f32, ratio: f32) -> vec4f {\n\tlet n = system.remapCount;\n\tif (n == 0u || age == 0.0) {\n\t\treturn vec4f(0.0, 1.0, 0.0, 1.0);\n\t}\n\tvar stop = system.remap[n - 1u].yz;\n\tif (ratio < system.remap[0u].x) {\n\t\tstop = system.remap[0u].yz;\n\t} else {\n\t\tfor (var i = 0u; i + 1u < n; i++) {\n\t\t\tlet a = system.remap[i];\n\t\t\tlet b = system.remap[i + 1u];\n\t\t\tif (ratio >= a.x && ratio <= b.x) {\n\t\t\t\tstop = mix(a.yz, b.yz, select(0.0, (ratio - a.x) / (b.x - a.x), b.x > a.x));\n\t\t\t\tbreak;\n\t\t\t}\n\t\t}\n\t}\n\treturn vec4f(stop.x, stop.y - stop.x, 0.0, 1.0);\n}\n\n@vertex\nfn mainVertex(@builtin(vertex_index) vertexIndex: u32, @builtin(instance_index) instanceIndex: u32) -> VertexOutput {\n\tvar out: VertexOutput;\n\t// One wrap, not %, as glParticleShader.ts picks the slot, since start < count and a draw's instances are count\n\t// (gpuParticleRing.ts)\n\tlet count = frame.count;\n\tlet unwrapped = frame.start + instanceIndex;\n\tlet p = particles[select(unwrapped, unwrapped - count, unwrapped >= count)];\n\tlet age = frame.now - p.spawn.w;\n\tlet life = p.velocity.w;\n\tif (!(age >= 0.0 && age < life)) {\n\t\t// Dead, or not yet written: outside the clip volume.\n\t\tout.position = vec4f(0.0, 0.0, 2.0, 1.0);\n\t\treturn out;\n\t}\n\tlet ratio = age / life;\n\tlet seed = p.seed;\n\tlet centre = frame.offset + p.spawn.xyz + displacement(p.velocity.xyz, age, life, seed);\n\t// ThinParticleSystem's billboard: the corner offset in view space, here along the camera's right and up.\n\tlet corner = vec2f(f32(vertexIndex & 1u), f32(vertexIndex >> 1u));\n\tlet offset = (corner - 0.5) * p.size;\n\tlet right = vec3f(scene.view[0][0], scene.view[1][0], scene.view[2][0]);\n\tlet up = vec3f(scene.view[0][1], scene.view[1][1], scene.view[2][1]);\n\tout.position = liteWorldLayer(scene.viewProjection * vec4f(centre + right * offset.x + up * offset.y, 1.0));\n\tout.uv = corner;\n\tout.colour = colourAt(p, age, ratio, seed);\n\tout.remap = remapAt(age, ratio);\n\treturn out;\n}\n\n// Babylon's particles.fragment with the default texture mask, without fog or image processing.\n@fragment\nfn mainFragment(in: VertexOutput) -> @location(0) vec4f {\n\tlet textureColour = textureSample(diffuseTexture, diffuseSampler, in.uv);\n\tvar colour = textureColour * in.colour;\n\tif (system.ramp != 0u) {\n\t\tlet index = clamp((colour.a - in.remap.x) / in.remap.y, 0.0, 1.0);\n\t\tlet rampColour = textureSample(rampTexture, rampSampler, vec2f(1.0 - index, 0.0));\n\t\tcolour = vec4f(colour.rgb * rampColour.rgb, clamp((colour.a * rampColour.a - in.remap.z) / in.remap.w, 0.0, 1.0));\n\t}\n\tif (MULTIPLY_PASS) {\n\t\tlet sourceAlpha = in.colour.a * textureColour.a;\n\t\tcolour = vec4f(colour.rgb * sourceAlpha + vec3f(1.0 - sourceAlpha), colour.a);\n\t}\n\treturn colour;\n}\n`;
    var rF = fs(54439);
    class uF {
      constructor(ss, Qs, fs, Ts) {
        this.device = ss, this.system = Qs, this.frameIndex = fs, this.bindings = Ts, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, rF.g)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.boundSampler = null, this.boundRamp = null, this.texture = null, this.pipelines = [], this.count = 0, this.upload = (ss, Qs) => {
          this.device.queue.writeBuffer(this.ring, ss * kF.g * 4, this.system.ring.records, ss * kF.g, (Qs - ss) * kF.g)
        };
        const {
          name: ws
        } = Qs;
        this.ring = ss.createBuffer({
          label: `particles-${ws}`,
          size: Qs.ring.records.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        }), this.uniforms = ss.createBuffer({
          label: `particles-uniforms-${ws}`,
          size: 4 * kF.q,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        })
      }
      writeUniforms(ss) {
        const Qs = (0, rF.e)(this.system, this.uniformBits, ss);
        Qs && (this.uniformBits = Qs, this.device.queue.writeBuffer(this.uniforms, 0, Qs))
      }
      bind() {
        const {
          system: ss
        } = this, Qs = this.texture;
        (0, rF.n)(ss, this.rampTexels) && this.rampTexels.key.length > 0 && (this.ramp || (this.ramp = this.device.createTexture({
          label: `particles-ramp-${ss.name}`,
          size: [kF.m, 1],
          format: "rgba8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        }), this.rampView = this.ramp.createView()), this.device.queue.writeTexture({
          texture: this.ramp
        }, this.rampTexels.texels, {
          bytesPerRow: 4 * kF.m
        }, [kF.m, 1]));
        const fs = this.rampTexels.key.length > 0 && this.rampView ? this.rampView : this.bindings.whiteRamp;
        this.bindGroup && this.boundView === Qs.view && this.boundSampler === Qs.sampler && this.boundRamp === fs || (this.boundView = Qs.view, this.boundSampler = Qs.sampler, this.boundRamp = fs, this.bindGroup = this.device.createBindGroup({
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
            resource: Qs.sampler
          }, {
            binding: 3,
            resource: Qs.view
          }, {
            binding: 4,
            resource: this.bindings.rampSampler
          }, {
            binding: 5,
            resource: fs
          }]
        }))
      }
      destroy() {
        var ss;
        this.ring.destroy(), this.uniforms.destroy(), null === (ss = this.ramp) || void 0 === ss || ss.destroy()
      }
    }
    class IF {
      constructor(ss, Qs) {
        this.device = ss, this.resources = Qs, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(4096), this.frameBits = new Uint32Array(this.frameData.buffer), this.frameBuffer = void 0, this.frameBindGroup = void 0, this.freeFrameIndices = [], this.nextFrameIndex = 0, this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.warnOnce = (0, uQ.c)(), this.build(), this.renderable = {
          order: 251,
          isTransparent: !0,
          _worldCenter: [0, 0, 0],
          bind: (ss, Qs) => (this.bindTarget(Qs), {
            renderable: this.renderable,
            pipeline: tQ(this.device, Qs),
            draw: ss => Qs === this.preparedTarget ? this.draw(ss) : 0
          })
        }
      }
      rebind(ss) {
        this.device = ss, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
        for (const [Qs, fs] of this.systems) {
          const Ts = new uF(ss, Qs, fs.frameIndex, this.bindings),
            ws = Qs.ring.drawCount();
          ws > 0 && Ts.upload(0, ws), this.systems.set(Qs, Ts)
        }
      }
      build() {
        const {
          device: ss
        } = this, Qs = ss.createBindGroupLayout({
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
          bindGroupLayouts: [kQ(ss), Qs, this.frameLayout]
        }), this.module = ss.createShaderModule({
          label: "particles",
          code: JF
        });
        const fs = ss.createTexture({
          label: "particles-no-ramp",
          size: [1, 1],
          format: "rgba8unorm",
          usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
        });
        ss.queue.writeTexture({
          texture: fs
        }, new Uint8Array([255, 255, 255, 255]), {
          bytesPerRow: 4
        }, [1, 1]), this.bindings = {
          layout: Qs,
          rampSampler: ss.createSampler({
            label: "particles-ramp",
            magFilter: "nearest",
            minFilter: "nearest",
            addressModeU: "repeat",
            addressModeV: "repeat"
          }),
          whiteRamp: fs.createView()
        }, this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
      }
      get gFs() {
        return this.systems.size
      }
      reset() {
        for (const ss of this.systems.keys()) ss.reset()
      }
      describePendingWork() {
        return (0, CF.h)(this.systems.keys(), "Lite")
      }
      mV(ss, Qs) {
        const fs = new CF.e(ss, Qs, this);
        return this.systems.set(fs, new uF(this.device, fs, this.allocateFrameIndex(), this.bindings)), fs
      }
      bQs(ss, Qs) {
        for (const fs of this.systems.keys()) fs.bQs(ss, Qs)
      }
      canDraw(ss) {
        const Qs = this.systems.get(ss),
          fs = ss.texture ? this.resources.boundTexture(ss.texture) : null;
        if (!Qs || !fs || !this.targetPipelines) return !1;
        if (Qs.texture = fs, Qs.pipelines.length = 0, !KQ(ss.blendMode)) return this.warnOnce(`blend:${ss.blendMode}`, `particle blend mode ${ss.blendMode} is not drawn (${ss.name})`), !0;
        const Ts = (0, Ws.i)(ss.blendMode);
        for (const ws of Ts) {
          const ss = this.pipelineFor(ws);
          if (!1 === ss) return Qs.pipelines.length = 0, !0;
          ss && Qs.pipelines.push(ss)
        }
        return Qs.pipelines.length === Ts.length
      }
      disposeStopped(ss) {
        ss.dispose()
      }
      remove(ss) {
        const Qs = this.systems.get(ss);
        Qs && (this.systems.delete(ss), Qs.destroy(), this.freeFrameIndices.push(Qs.frameIndex))
      }
      prepare(ss) {
        const Qs = ss.animationRatio || 1;
        JQ(this.renderable._worldCenter, ss, ZQ), this.preparedTarget = this.target, this.draws.length = 0;
        let fs = 0;
        for (const Ts of this.systems.values()) {
          const ss = Ts.system;
          if (!ss.animateIfActive(Qs)) continue;
          if (ss.ring.takeUploads(Ts.upload), !ss.hasLiveParticles() || 0 === Ts.pipelines.length) continue;
          Ts.writeUniforms(this.warnOnce), Ts.bind();
          const ws = 64 * Ts.frameIndex;
          Ts.count = ss.ring.drawCount(), tF(ss, this.frameData, this.frameBits, ws), fs = Math.max(fs, ws + 64), this.draws.push(Ts)
        }
        fs > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, fs)
      }
      draw(ss) {
        let Qs = 0,
          fs = null;
        for (const Ts of this.draws) {
          ss.setBindGroup(1, Ts.bindGroup), ss.setBindGroup(2, this.frameBindGroup, [256 * Ts.frameIndex]);
          for (const ws of Ts.pipelines) ws !== fs && (ss.setPipeline(ws), fs = ws), ss.draw(4, Ts.count), Qs++
        }
        return Qs
      }
      bindTarget(ss) {
        this.target = ss;
        const Qs = `${ss._colorFormat}|${ss._depthStencilFormat}|${ss._depthCompare}|${ss._sampleCount}`;
        let fs = this.pipelines.get(Qs);
        fs || (fs = new Map, this.pipelines.set(Qs, fs)), this.targetPipelines = fs
      }
      pipelineFor(ss) {
        var Qs;
        const fs = this.targetPipelines,
          Ts = fs.get(ss);
        if (void 0 !== Ts) return Ts;
        fs.set(ss, null);
        const ws = this.target,
          Ds = ss === Ws.c,
          Ks = null !== (Qs = ws._depthCompare) && void 0 !== Qs ? Qs : hQ,
          {
            device: ls
          } = this;
        return ls.createRenderPipelineAsync({
          label: `particles-${ss}`,
          layout: this.pipelineLayout,
          vertex: {
            module: this.module,
            entryPoint: "mainVertex"
          },
          fragment: NQ({
            module: this.module,
            entryPoint: "mainFragment",
            constants: {
              MULTIPLY_PASS: Ds ? 1 : 0
            }
          }, ws, lQ((0, Ws.g)(ss))),
          primitive: {
            topology: "triangle-strip",
            cullMode: "none"
          },
          depthStencil: ws._depthStencilFormat ? {
            format: ws._depthStencilFormat,
            depthCompare: Ks,
            depthWriteEnabled: !1
          } : void 0,
          multisample: {
            count: ws._sampleCount
          }
        }).then((Qs => {
          fs.set(ss, Qs)
        }), (Qs => {
          fs.set(ss, !1), console.error("Lite particle pipeline failed", Qs), aQ(ls, "particles", `blend-${ss}`, Qs)
        })), null
      }
      allocateFrameIndex() {
        const ss = this.freeFrameIndices.pop();
        if (void 0 !== ss) return ss;
        const Qs = this.nextFrameIndex++;
        if (64 * (Qs + 1) > this.frameData.length) {
          const ss = new Float32Array(2 * this.frameData.length);
          ss.set(this.frameData), this.frameData = ss, this.frameBits = new Uint32Array(ss.buffer), this.frameBuffer.destroy(), this.frameBuffer = this.createFrameBuffer(), this.frameBindGroup = this.createFrameBindGroup()
        }
        return Qs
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
    class pF {
      constructor(ss, Qs, fs, Ts, ws) {
        this.lite = ss, this.canvas = Qs, this.info = fs, this.resources = ws, this.UDs = !1, this.needPOTTextures = !1, this.Pss = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
          reset: () => {
            this.lastFrameTime = null
          }
        }, this.caps = void 0, this.deltaTime = 0, this.lastFrameTime = null, this.renderWidth = Qs.width, this.renderHeight = Qs.height, this.caps = {
          maxTextureSize: Ts.maxTextureDimension2D,
          texture2DArrayMaxLayerCount: Ts.maxTextureArrayLayers
        }
      }
      getCaps() {
        return this.caps
      }
      detach() {
        this.lite = null
      }
      rebind(ss) {
        this.lite = ss, (0, Es.o)(ss, this.renderWidth, this.renderHeight)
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
      setSize(ss, Qs) {
        if (this.renderWidth === ss && this.renderHeight === Qs) return !1;
        const fs = this.renderWidth,
          Ts = this.renderHeight;
        this.renderWidth = ss, this.renderHeight = Qs;
        const ws = this.lite;
        if (null === ws) return !0;
        try {
          (0, Es.o)(ws, ss, Qs)
        } catch (Ds) {
          if (Ds instanceof DOMException && "InvalidStateError" === Ds.name) {
            this.renderWidth = fs, this.renderHeight = Ts;
            try {
              (0, Es.o)(ws, fs, Ts)
            } catch {
              this.canvas.width = fs, this.canvas.height = Ts
            }
            return console.warn("WebGPU could not allocate render targets for resize", ss, Qs, Ds.message), !1
          }
          throw Ds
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
      WC() {
        const ss = performance.now();
        this.deltaTime = null === this.lastFrameTime ? 0 : ss - this.lastFrameTime, this.lastFrameTime = ss
      }
      getDeltaTime() {
        return this.deltaTime
      }
      createCanvas(ss, Qs) {
        const fs = document.createElement("canvas");
        return fs.width = ss, fs.height = Qs, fs
      }
      QQs(ss, Qs) {
        var fs;
        return null !== (fs = this.resources.QQs.get(ss)) && void 0 !== fs ? fs : new OQ(this.resources, ss, Qs)
      }
      atlasArrays(ss) {
        return this.resources.atlasArrays(ss)
      }
    }
    class xF {
      constructor() {
        this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
      }
      copyFromView(ss) {
        this.fov = ss.fov, this.nearPlane = ss.near, this.farPlane = ss.far;
        const Qs = ss.worldMatrix;
        for (let fs = 0; fs < 16; fs++)
          if (this.worldMatrix[fs] !== Qs[fs]) return this.worldMatrix.set(Qs), void this.worldMatrixVersion++
      }
    }
    class qF {
      constructor(ss, Qs, fs, Ts) {
        this.canvas = Qs, this.options = fs, this.zTs = void 0, this.backendName = "WebGPU (Lite)", this.eQs = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new xF, this.lastFrameTime = 0, this.engine = void 0, this.qA = void 0, this.sceneTask = void 0, this.device = void 0, this.liteTerrain = void 0, this.meshes = void 0, this.sunShadow = void 0, this.refusals = void 0, this.halted = !1, this.jH = null, this.firstTerrain = null, this.trialFrames = 0, this.install(ss);
        const {
          resources: ws,
          meshes: Ds
        } = ss;
        this.resources = ws, this.particles = ss.particles, this.zTs = new pF(ss.engine, Qs, Ts, ss.device.limits, ws), (0, Ls.G)({
          Vl: ss => {
            us(ss) && ws.textureSlot(ss)
          },
          loaded: ss => us(ss) ? ws.textureLoaded(ss) : null,
          canvasUpdated: (ss, Qs, fs) => {
            us(ss) && ws.canvasUpdated(ss, Qs, fs)
          }
        }), this.eQs = Ds.eQs, this.modelMeshes = Ds.modelMeshes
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
        this.engine = ss.engine, this.qA = ss.qA, this.sceneTask = ss.sceneTask, this.device = ss.device, this.liteTerrain = ss.terrain, this.meshes = ss.meshes, this.sunShadow = ss.sunShadow;
        const Qs = new gs(ss.device.lost);
        this.refusals = Qs, Qs.deviceLost.then((() => {
          var Qs;
          Qs = ss.device, UQ.add(Qs)
        })), ss.qA.camera = this.camera
      }
      async rebuild() {
        var ss, Qs, fs, Ts, ws;
        const Ds = await EF();
        this.halted = !0, this.liteTerrain.retire(), null === (ss = this.sunShadow) || void 0 === ss || ss.dispose(), this.zTs.detach();
        try {
          (0, zs.e)(this.engine)
        } catch (Us) {
          console.warn("Lite: disposing the lost device's engine threw", Us)
        }
        const Ks = {
            width: this.zTs.renderWidth,
            height: this.zTs.renderHeight
          },
          ls = await zF(this.canvas, this.options, Ks, Ds),
          Fs = GQ(ls),
          vs = YF(Fs);
        try {
          this.resources.rebind(ls, Fs), this.particles.rebind(Fs), this.eQs.dropSteady();
          const ss = {
              resources: this.resources,
              particles: this.particles,
              eQs: this.eQs,
              modelMeshes: this.modelMeshes
            },
            Qs = await gF(ls, Fs, this.options, ss),
            fs = vs();
          if (null !== fs) throw new Error(`WebGPU device lost while Lite was rebuilding (${fs.reason}): ${fs.message}`);
          const {
            r: Ts,
            g: ws,
            b: Ds
          } = this.qA.clearColor;
          this.install(Qs), this.setClearColour(Ts, ws, Ds), this.zTs.rebind(ls)
        } catch (Us) {
          throw Fs.destroy(), Us
        }
        return this.lastFrameTime = 0, this.halted = !1, this.trialFrames = 30, null === (Qs = this.jH) || void 0 === Qs || Qs.resize(), null === (fs = this.jH) || void 0 === fs || null === (Ts = fs.Ca) || void 0 === Ts || null === (ws = Ts.Dk) || void 0 === ws || ws.remeshForRendererRebuild(), {
          terrainDrawn: this.whenTerrainDrawn()
        }
      }
      whenTerrainDrawn() {
        return new Promise(((ss, Qs) => {
          this.firstTerrain = {
            drawn: ss,
            failed: Qs
          }
        }))
      }
      get castsEntitySunShadows() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.sunShadow) || void 0 === Qs ? void 0 : Qs.tracesEntities) && void 0 !== ss && ss
      }
      get sampleCount() {
        return this.engine.msaaSamples
      }
      attach(ss) {
        this.jH = ss, this.modelMeshes.attach(ss.model, ss.sceneMirror);
        const Qs = ss.qA;
        this.setClearColour(Qs.clearColor.r, Qs.clearColor.g, Qs.clearColor.b), Qs.draw = () => {
          this.drawFrame(ss, Qs)
        }
      }
      get nH() {
        return !this.refusals.lost && !this.halted
      }
      render(ss) {
        if (this.nH) {
          try {
            this.zTs.WC(), ss.qA.render()
          } catch (Qs) {
            throw this.refusals.frameFailed(Qs), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(Qs), this.firstTerrain = null), Qs
          }
          this.refusals.frameDrawn(), this.trialFrames > 0 && this.trialFrames--
        }
      }
      lastFrameDrawCalls() {
        return this.engine.drawCallCount
      }
      describePendingWork() {
        var ss, Qs, fs, Ts;
        const ws = [...this.particles.describePendingWork(), ...null !== (ss = null === (Qs = this.sunShadow) || void 0 === Qs ? void 0 : Qs.describePendingWork()) && void 0 !== ss ? ss : []],
          Ds = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (fs = this.terrain.sceneDepth) && void 0 !== fs && fs.compiling ? 1 : 0) + (null !== (Ts = this.terrain.shadowMask) && void 0 !== Ts && Ts.compiling ? 1 : 0);
        Ds > 0 && ws.push(`${Ds} Lite pipelines compiling`);
        const Ks = this.terrain.buffersAwaitingVerdict;
        Ks > 0 && ws.push(`${Ks} Lite terrain buffers awaiting their out-of-memory verdict`);
        const ls = this.resources.texturesLoading;
        return ls > 0 && ws.push(`${ls} Lite textures loading`), ws
      }
      prepareTexture(ss) {
        return null !== this.resources.boundTexture(ss) || this.resources.textureFailed(ss)
      }
      drawFrame(ss, Qs) {
        var fs, Ts, ws, Ds, Ks, ls;
        const Fs = Gl(ss);
        this.camera.copyFromView(Fs), this.setClearColour(Fs.clearColour[0], Fs.clearColour[1], Fs.clearColour[2]), null === (fs = this.sunShadow) || void 0 === fs || fs.prepare(ss.Ca, Fs.eye, null !== (Ts = ss.Ca.UO) && void 0 !== Ts ? Ts : null), this.terrain.prepare(ss, Fs), null === (ws = this.terrain.sceneDepth) || void 0 === ws || ws.setPlanes(Fs.near, Fs.far), null === (Ds = this.terrain.shadowMask) || void 0 === Ds || Ds.prepare(Fs), ll(this.sceneTask), this.meshes.prepare(Qs, Fs, ss.model.earthSky, null !== (Ks = ss.Ca.UO) && void 0 !== Ks ? Ks : null), this.particles.prepare(Fs);
        const vs = performance.now();
        this.resources.flushUploads(), null === (ls = this.sunShadow) || void 0 === ls || ls.traceEntities(this.meshes);
        try {
          (0, Es.m)(this.engine, this.lastFrameTime > 0 ? vs - this.lastFrameTime : 0)
        } finally {
          this.resources.endUploadFrame()
        }
        this.lastFrameTime = vs, this.firstTerrain && this.liteTerrain.drawStats().drawn > 0 && (this.firstTerrain.drawn(vs), this.firstTerrain = null)
      }
      setClearColour(ss, Qs, fs) {
        const Ts = this.qA.clearColor;
        Ts.r = ss, Ts.g = Qs, Ts.b = fs, Ts.a = 1
      }
    }

    function mF(ss) {
      const Qs = {};
      for (const fs in ss.limits) {
        const Ts = ss.limits[fs];
        "number" === typeof Ts && (Qs[fs] = Ts)
      }
      return Qs
    }
    const iF = "WebGPU device lost while Lite was starting";
    async function VF(ss, Qs) {
      const fs = await EF(),
        Ts = fs.info,
        ws = {
          vendor: (null === Ts || void 0 === Ts ? void 0 : Ts.vendor) || "unknown vendor",
          renderer: (null === Ts || void 0 === Ts ? void 0 : Ts.architecture) || "unknown renderer",
          version: (null === Ts || void 0 === Ts ? void 0 : Ts.description) || "unknown version"
        };
      ss.style.background = "black";
      const Ds = await zF(ss, Qs, Qs.bufferSize, fs),
        Ks = GQ(Ds),
        ls = YF(Ks);
      try {
        const fs = new qF(await gF(Ds, Ks, Qs, null), ss, Qs, ws),
          Ts = ls();
        if (null !== Ts) {
          const {
            reason: ss,
            message: Qs
          } = Ts;
          throw Object.assign(new Error(`${iF} (${ss}): ${Qs}`), {
            fallbackReason: iF
          })
        }
        return fs
      } catch (Fs) {
        throw Ks.destroy(), null === ls() ? Fs : (0, Kl.i)(Fs, "device")
      }
    }
    async function EF() {
      const ss = await navigator.gpu.requestAdapter({
        powerPreference: "high-performance"
      });
      if (!ss) throw (0, Kl.i)(new Error("No WebGPU adapter"), "no_adapter");
      return ss
    }
    async function zF(ss, Qs, fs, Ts) {
      let ws;
      try {
        ws = await (0, Es.h)(ss, {
          msaaSamples: Qs.Gws ? 4 : 1,
          requiredLimits: mF(Ts),
          alphaMode: "premultiplied"
        })
      } catch (Ks) {
        throw (0, Kl.i)(Ks, "#47" === (null === (Ds = Ks) || void 0 === Ds ? void 0 : Ds.message) ? "no_adapter" : "device")
      }
      var Ds;
      return null !== fs && (0, Es.o)(ws, fs.width, fs.height), ws
    }

    function YF(ss) {
      let Qs = null;
      return ss.lost.then((ss => {
        Qs = ss, console.error(`WebGPU device lost (${ss.reason}): ${ss.message}`)
      })), () => Qs
    }
    async function gF(ss, Qs, fs, Ts) {
      var ws, Ds;
      let {
        sceneDepth: Ks,
        sunShadow: ls
      } = fs;
      const Fs = (0, Ys.c)(ss),
        vs = null !== (ws = null === Ts || void 0 === Ts ? void 0 : Ts.resources) && void 0 !== ws ? ws : new Tl(ss, Qs),
        Us = new DF(Qs),
        Hs = new mK(Qs, vs, (ss => function(ss, Qs) {
          for (const Ts of jQ(ss)) {
            var fs;
            if (Ts._targetSignature === Qs) return null !== (fs = Ts._sceneBG) && void 0 !== fs ? fs : null
          }
          return null
        }(Fs, ss)), null === Ts || void 0 === Ts ? void 0 : Ts.eQs, null === Ts || void 0 === Ts ? void 0 : Ts.modelMeshes),
        as = null !== (Ds = null === Ts || void 0 === Ts ? void 0 : Ts.particles) && void 0 !== Ds ? Ds : new IF(Qs, vs);
      for (const As of function(ss, Qs, fs) {
          return [Qs.opaqueRenderable, ss.opaqueRenderable, ss.skyLastRenderable, fs.renderable, Qs.transparentRenderable, ss.transparentRenderable, ss.frontRenderable]
        }(Hs, Us, as)) cQ(Fs, As);
      const Bs = function(ss) {
        for (const Qs of jQ(ss))
          if ("qA" === Qs.name) return Qs;
        throw new Error("Lite: the scene has no render task named scene")
      }(Fs);
      Ks && Us.installSceneDepth(Bs, ss);
      const Os = ls ? new jF(Qs, ls.entities) : null;
      return Us.sunShadow = Os, Os && null !== ls && void 0 !== ls && ls.entities && (Us.shadowMask = new ql(Qs, Bs, ss, Us)), Hs.sunShadow = Os, await (0, Ys.d)(Fs), {
        engine: ss,
        qA: Fs,
        sceneTask: Bs,
        device: Qs,
        terrain: Us,
        meshes: Hs,
        sunShadow: Os,
        resources: vs,
        particles: as
      }
    }
  },
  38297: (ss, Qs, fs) => {
    fs.d(Qs, {
      B: () => Bs,
      C: () => Os,
      d: () => ws,
      f: () => Ts,
      g: () => as,
      k: () => Us,
      o: () => Ms,
      q: () => Ds,
      s: () => ls,
      v: () => Fs,
      y: () => Ks,
      z: () => As
    });
    const Ts = 3,
      ws = 0,
      Ds = 1,
      Ks = 2,
      ls = {
        uniform: 3,
        Wa: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Fs = 10,
      vs = "BloxdPackInputs",
      Us = "bloxdPackInputs",
      Hs = [{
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
      as = 80;

    function Bs() {
      const ss = Hs.map((ss => {
        let {
          name: Qs,
          type: fs
        } = ss;
        return `    ${Qs}: ${fs},\n`
      })).join("");
      return `struct ${vs} {\n${ss}}\n@group(${Ts}) @binding(${ws}) var<uniform> ${Us}: ${vs};\n`
    }

    function Os(ss, Qs) {
      const fs = new DataView(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, as),
        [Ts, ws, Ds, Ks, ls, Fs] = Hs;
      fs.setFloat32(Ts.offset, Qs.seconds, !0), fs.setUint32(ws.offset, Qs.lit ? 1 : 0, !0);
      for (let vs = 0; vs < 3; vs++) fs.setInt32(Ds.offset + 4 * vs, Qs.renderOffset[vs], !0), fs.setFloat32(Ks.offset + 4 * vs, Qs.wfs[vs], !0), fs.setFloat32(ls.offset + 4 * vs, Qs.eyePosition[vs], !0), fs.setFloat32(Fs.offset + 4 * vs, Qs.shadowDirection[vs], !0)
    }

    function As(ss) {
      const Qs = new Uint32Array(Math.max(1, ss.length));
      return ss.forEach(((ss, fs) => {
        let {
          id: Ts,
          rotation: ws
        } = ss;
        Qs[fs] = 65535 & Ts | (3 & ws) << 16
      })), Qs
    }
    const Ms = {
      off: 0,
      strict: 1,
      allow: 2
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);