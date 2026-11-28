export const id = 122;
export const ids = [122];
export const modules = {
  42951: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => It,
      e: () => Ct,
      f: () => Vt,
      g: () => Jt,
      j: () => pt
    });
    var dt = bt(1246),
      qt = bt(3099),
      Kt = bt(38630),
      Wt = bt(38998);
    class Dt {
      constructor(tt, jt) {
        this.pose = tt, this.nodes = void 0, this.nodes = tt.boneNames.map((tt => jt.get(tt)))
      }
      write(tt) {
        this.pose.pose(tt), (0, Wt.q)(this.pose, this.nodes)
      }
    }

    function Qt(tt) {
      tt.unfreezeWorldMatrix();
      for (const jt of tt.getChildren()) Qt(jt)
    }
    async function Ct(tt, jt, bt, dt) {
      let {
        keepTransforms: qt,
        backFaceCulling: Wt
      } = dt;
      const Dt = await (0, Kt.n)(jt, tt),
        Ct = (0, Kt.i)(null !== bt && void 0 !== bt ? bt : jt, tt, void 0, Wt);
      (0, Kt.o)(Dt, Ct, {
        keepTransforms: qt,
        backFaceCulling: Wt,
        onProcessedMesh: jt => {
          tt.YKt(jt, !1), jt.isVisible = !1
        }
      });
      for (const Kt of Dt.rootNodes) Qt(Kt);
      return Dt
    }

    function Jt(tt, jt) {
      tt.isVisible = jt;
      for (const bt of tt.getChildMeshes()) bt.isVisible = jt
    }

    function Vt(tt) {
      const jt = new Map;
      for (const bt of tt.getNodes()) jt.set(bt.name, bt);
      return jt
    }

    function pt(tt, jt, bt, dt) {
      Jt(tt, !0), (0, Kt.u)(tt, jt.overlayColour), bt.attachTransformNode(tt, dt, bt.getNamedNode(dt, jt.destNode))
    }
    class It {
      constructor(tt, jt, bt) {
        this.xT = tt, this.thinInstMgr = jt, this.iZ = bt, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(tt, jt, bt) {
        const dt = (0, Kt.k)(tt, jt);
        return dt in this.modelCache || (this.modelCache[dt] = (async () => {
          try {
            const dt = Vt(await Ct(this.xT, tt, jt, {
                keepTransforms: void 0 !== bt,
                backFaceCulling: !1
              })),
              qt = void 0 === bt ? null : (0, Wt.l)(bt, (tt => {
                const jt = dt.get(tt);
                return jt ? (0, Wt.j)(jt) : null
              }));
            return {
              nodesByName: dt,
              bones: null === qt ? null : new Dt(qt, dt)
            }
          } catch (qt) {
            throw delete this.modelCache[dt], console.error(`Failed to load preview attachment ${dt}:`, qt), qt
          }
        })()), this.modelCache[dt]
      }
      async update(tt, jt) {
        var bt;
        const {
          thinInstMgr: Kt,
          iZ: Wt
        } = this;
        this.cosmeticNames[tt] = jt;
        const Dt = this.attachmentsByType[tt];
        if (Dt)
          for (const {
              mesh: qt,
              destNode: Ct,
              bones: Vt
            }
            of Dt) {
            null !== Vt && (0, dt.hb)(this.shownBones, Vt), Jt(qt, !1);
            const tt = Kt.getNamedNode(Wt, Ct);
            Kt.detachTransformNodeIfFound(qt, Wt, tt)
          }
        this.attachmentsByType[tt] = [];
        const Qt = (0, qt.n)(tt, jt);
        if (null !== Qt && void 0 !== Qt && null !== (bt = Qt.attachments) && void 0 !== bt && bt.length)
          for (const dt of Qt.attachments) {
            let bt;
            try {
              bt = await this.loadModel(dt.modelGlb, dt.texture, dt.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[tt] !== jt) return;
            const qt = bt.nodesByName.get(dt.modelNode);
            qt ? (pt(qt, dt, Kt, Wt), this.attachmentsByType[tt].push({
              mesh: qt,
              destNode: dt.destNode,
              bones: bt.bones
            }), null !== bt.bones && this.shownBones.push(bt.bones)) : console.error(`Preview attachment node ${dt.modelNode} not found in ${dt.modelGlb}`)
          }
      }
      writePoses(tt) {
        for (const jt of this.shownBones) jt.write(tt)
      }
    }
  },
  40298: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => pt
    });
    var dt = bt(38673),
      qt = bt(38791),
      Kt = bt(38775),
      Wt = bt(38694),
      Dt = bt(38681);

    function Qt(tt) {
      return `\n\t\t\t\t${(0,Dt.z)(tt,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, Dt.E)(tt, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, Dt.E)(tt, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, Dt.r)(tt, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function Ct(tt, jt) {
      let bt = (0, Dt.Cb)(tt, "skele" + (jt - 1));
      for (let qt = jt - 2; qt >= 0; qt--) bt = (0, Dt.sb)(tt, `boneIdx == ${qt}`, (0, Dt.Cb)(tt, `skele${qt}`), bt);
      const dt = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,Dt.E)(tt,"int","boneIdx",(0,Dt.xb)(tt,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Dt.E)(tt,"vec3","bone",bt)}\n\t\t\t\t${(0,Dt.E)(tt,"vec2","pivot",(0,Dt.r)(tt,"vec2","0.0",`${(0,Dt.Lb)(tt,"position")}.z`))}\n\t\t\t\t${(0,Dt.Z)(tt)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${dt}));`:`positionUpdated.yz += ${dt};`}\n\t\t`
    }

    function Jt(tt) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Dt.r)(tt,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Vt = {
        x: 0,
        y: 0,
        z: 0,
        wC(tt, jt) {
          return this.x = tt[jt], this.y = tt[jt + 1], this.z = tt[jt + 2], this
        }
      },
      pt = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (tt, jt) => ({
          ...(0, dt.d)("CAPE"),
          BLOXD_CAPE_BONES: `${tt}`,
          BLOXD_CAPE_MAX_Y: (0, qt.ob)(jt)
        }),
        getUniforms(tt) {
          return (0, Kt.d)(function(tt) {
            const jt = [];
            for (let bt = 0; bt < tt; bt++) jt.push({
              name: `skele${bt}`,
              type: "highp vec3"
            });
            return jt
          }(this.skeleLen), "vertex", tt)
        },
        bind(tt) {
          for (let jt = 0; jt < this.skeleLen; jt++) tt.updateVector3(`skele${jt}`, Vt.wC(this.skele, 3 * jt))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(tt, jt) {
          return "vertex" !== tt ? null : {
            CUSTOM_VERTEX_DEFINITIONS: Qt(jt),
            CUSTOM_VERTEX_UPDATE_POSITION: Ct(jt, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: Jt(jt)
          }
        }
      };
    (0, Wt.q)(pt)
  },
  40198: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Jt,
      f: () => Vt
    });
    var dt = bt(38673),
      qt = bt(38775),
      Kt = bt(38681),
      Wt = bt(38694);
    const Dt = "bloxdTextLodBias",
      Qt = [{
        name: Dt,
        type: "float"
      }],
      Ct = "bloxdTextSample",
      Jt = {
        planes: -.5,
        boards: -.5
      },
      Vt = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, dt.d)("TEXT_SAMPLER"),
        getUniforms: tt => (0, qt.d)(Qt, "fragment", tt),
        bind(tt) {
          tt.updateFloat(Dt, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(tt, jt) {
          if ("fragment" !== tt) return null;
          const bt = (0, Kt.K)(jt, `vec4 ${Ct}(sampler2D s, vec2 uv, float bias)`, `fn ${Ct}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            dt = (0, Kt.K)(jt, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            qt = `${(0,Kt.Q)(jt,"vDiffuseUV")} + uvOffset`,
            Wt = (0, Kt.K)(jt, `${Ct}(diffuseSampler, ${qt}, ${(0,Kt.Cb)(jt,Dt)})`, `${Ct}(diffuseSampler, diffuseSamplerSampler, ${qt}, ${(0,Kt.Cb)(jt,Dt)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${bt} {\n\t\t\t\t\t${(0,Kt.E)(jt,"vec4","texel",dt)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Kt.r)(jt,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Kt.r)(jt,"vec3","0.0")}, ${(0,Kt.r)(jt,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Kt.H)(jt)]: `baseColor = ${Wt};`
          }
        }
      };
    (0, Wt.q)(Vt)
  },
  42963: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      CapeMaterialPlugin: () => zt,
      HueTintMaterialPlugin: () => lt,
      LifeformMaterialPlugin: () => Bt,
      OverlayMaterialPlugin: () => Yt
    });
    var dt = bt(42972),
      qt = bt(39522);
    class Kt extends((0, dt.e)(qt.e)) {}(0, dt.i)(qt.e, Kt);
    var Wt = bt(38788);
    class Dt extends((0, dt.e)(Wt.e)) {}(0, dt.i)(Wt.e, Dt);
    var Qt = bt(39354);
    class Ct extends((0, dt.e)(Qt.f)) {}(0, dt.i)(Qt.f, Ct);
    var Jt = bt(38806),
      Vt = bt(42075),
      pt = bt(38801);
    class It extends((0, dt.e)(pt.f)) {
      constructor(tt, jt, bt) {
        super(tt, jt, bt), (0, Jt.k)(tt)
      }
      dispose(tt) {
        (0, Jt.n)(this._material), super.dispose(tt)
      }
    }(0, dt.i)(pt.f, It), (0, pt.g)({
      disableUnusedSpecularTerm: dt.d,
      isLightingDisabled: tt => tt instanceof Vt.StandardMaterial && tt.disableLighting
    });
    var Tt = bt(40198);
    class nt extends((0, dt.e)(Tt.f)) {}(0, dt.i)(Tt.f, nt);
    var ot = bt(40298),
      rt = bt(38667),
      it = bt(39657),
      Rt = bt(38795);
    class zt extends((0, dt.e)(ot.e)) {}(0, dt.i)(ot.e, zt);
    class lt extends((0, dt.e)(rt.d)) {}(0, dt.i)(rt.d, lt);
    class Bt extends((0, dt.e)(it.o)) {}(0, dt.i)(it.o, Bt);
    class Yt extends((0, dt.e)(Rt.e)) {}(0, dt.i)(Rt.e, Yt)
  },
  10040: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      h: () => Wt,
      i: () => Dt,
      m: () => Qt
    });
    var dt = bt(19);
    const qt = "touchSprintChanged";
    let Kt = !0;

    function Wt() {
      return Kt
    }

    function Dt(tt) {
      tt !== Kt && (Kt = tt, dt.k.kC(qt, tt))
    }

    function Qt(tt, jt) {
      return null !== tt && null !== jt && tt > jt
    }
  },
  42972: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => gt,
      e: () => Rt,
      i: () => ft
    });
    var dt = bt(42075),
      qt = bt(42974),
      Kt = bt(43010),
      Wt = bt(42979),
      Dt = bt(39315),
      Qt = bt(39324),
      Ct = bt(39332),
      Jt = bt(39336),
      Vt = bt(38766),
      pt = bt(38729),
      It = bt(38736),
      Tt = bt(42981),
      nt = bt(38694),
      ot = bt(38715),
      rt = bt(38681);

    function it(tt, jt) {
      return Object.assign((function(tt, bt, dt, qt) {
        return jt(this.featureState, tt, bt, dt, qt)
      }), {
        qJ: tt
      })
    }

    function Rt(tt) {
      const jt = class extends Tt.d {
          constructor(jt, bt) {
            const dt = (0, ot.ab)(jt),
              qt = dt && (0, ot.A)(dt, tt.name);
            for (var Kt = arguments.length, Wt = new Array(Kt > 2 ? Kt - 2 : 0), Dt = 2; Dt < Kt; Dt++) Wt[Dt - 2] = arguments[Dt];
            super(jt, tt.name, tt.priority, qt ? qt.defines : tt.defines(...Wt), !1), this.featureState = void 0, this.featureState = bt, this._pluginManager._addPlugin(this), this._enable(!0), (0, ot.C)(this._material, tt, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return tt.className
          }
          isCompatible(tt) {
            return tt === rt.e.GLSL || tt === rt.e.WGSL
          }
        },
        bt = (0, nt.i)(tt);
      for (const [dt, qt] of Object.entries(nt.c)) {
        const Kt = tt[dt];
        if (Kt) {
          const tt = bt[dt];
          Object.defineProperty(jt.prototype, qt, {
            value: it(Kt, tt),
            writable: !0,
            configurable: !0
          })
        }
      }
      return jt
    }
    class zt extends(Rt(Dt.b)) {}
    var lt = bt(41641),
      Bt = bt(42985),
      Yt = bt(42987);

    function Nt(tt, jt, bt) {
      return (0, Yt.g)(bt, jt.urls, (() => async function(tt, jt, bt) {
        const {
          width: dt
        } = tt[0].getSize(), qt = tt.map(((tt, bt) => {
          var qt;
          const Kt = Math.round(tt.getSize().height / dt),
            Wt = null === jt || void 0 === jt ? void 0 : jt[bt];
          return {
            pixels: Wt && Wt.byteLength === dt * dt * Kt * 4 ? Wt : null !== (qt = vt.get(tt.getInternalTexture())) && void 0 !== qt ? qt : tt._readPixelsSync(),
            layers: Kt
          }
        })), Kt = Math.min(bt.HI().getCaps().texture2DArrayMaxLayerCount, 256), Dt = (0, Yt.c)(qt, dt, Kt).map((tt => {
          let {
            pixels: jt,
            layers: qt
          } = tt;
          return {
            atlas: new Bt.b(jt, dt, dt, qt, lt.c.TEXTUREFORMAT_RGBA, bt, !0, !1, Wt.b.NEAREST_NEAREST_MIPLINEAR),
            layers: qt
          }
        }));
        return tt.forEach(((tt, jt) => {
          const dt = tt.getInternalTexture();
          vt.has(dt) || (! function(tt, jt) {
            const bt = jt.createRawTexture(new Uint8Array(4), 1, 1, lt.c.TEXTUREFORMAT_RGBA, !1, !1, Wt.b.NEAREST_SAMPLINGMODE);
            tt._hardwareTexture.release(), jt.unbindAllTextures(), bt._swapAndDie(tt, !1)
          }(dt, bt.HI()), vt.set(dt, qt[jt].pixels))
        })), Dt
      }(tt, jt.pixels, bt)))
    }
    const vt = new WeakMap;
    var Ot = bt(39345);
    class St extends(Rt(Qt.g)) {
      constructor(tt, jt) {
        super(tt, jt), this.loaded = new Set, this.mirrors = void 0, this.mirrors = jt.textures.map((tt => tt.mirror)), jt.useWebGL2 && !jt.imagesPerAtlas.length && jt.textureAtlases.splice(0, jt.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((tt, jt) => {
          tt.onLoadObservable.add((tt => {
            this.setTextureArrayData(tt, jt).catch((tt => {
              console.error(`Failed to build the texture arrays, at atlas ${jt}`, tt)
            }))
          }))
        })), (0, Ot.k)(jt, tt.shaderLanguage)
      }
      async setTextureArrayData(tt, jt) {
        const bt = this.featureState,
          {
            width: dt,
            height: qt
          } = tt.getSize(),
          Kt = this._material.shaderLanguage;
        if (!bt.useWebGL2) return void(0, Ot.g)(this._material, bt, jt, dt, Math.round(qt / dt), Kt);
        if (this.loaded.add(jt), this.loaded.size < this.mirrors.length) return;
        const Wt = await Nt(this.mirrors, bt.sources, this._material.Hx());
        (0, Ot.e)(this._material, bt, Wt, dt, Kt)
      }
    }
    var Mt = bt(42994),
      Ht = bt(42113),
      ct = bt(38543),
      st = bt(42999),
      mt = bt(42237),
      et = bt(42106),
      Ut = bt(42942),
      Gt = bt(38965),
      xt = bt(43008);
    class ht extends Mt.d {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const Zt = {
      Mesh: st.c,
      TransformNode: Ut.c,
      fC: Mt.d,
      VertexBuffer: Mt.g,
      BoundingInfo: Ht.d,
      sI: ct.sI,
      ArenaBuffer: ht,
      SubMesh: et.e,
      VertexData: mt.d,
      MirroredGeometry: xt.b,
      meshFromArrays: xt.e,
      plainMeshFromArrays: xt.h
    };
    (0, Gt.g)(Zt);
    var Pt = bt(38806);
    class ut extends(Rt(Jt.j)) {
      constructor(tt, jt) {
        if (super(tt, jt), tt instanceof dt.StandardMaterial && jt.dirLightCount > 0) {
          const jt = tt,
            bt = jt._blockDirtyMechanism;
          jt._blockDirtyMechanism = !0, tt.disableLighting = !0, jt._blockDirtyMechanism = bt;
          const dt = (0, ot.ab)(tt);
          dt && (dt.disableLighting = !0, (0, ot.$)(dt))
        }(0, Pt.k)(tt)
      }
      dispose(tt) {
        (0, Pt.n)(this._material), super.dispose(tt)
      }
    }

    function gt(tt, jt) {
      if (!(jt instanceof dt.StandardMaterial) || jt.specularTexture) return;
      const {
        r: bt,
        g: qt,
        b: Kt
      } = jt.specularColor;
      0 === bt && 0 === qt && 0 === Kt && (tt.SPECULARTERM = !1)
    }(0, Jt.g)({
      disableUnusedSpecularTerm: gt
    });
    var Xt = bt(38739),
      Et = bt(38974);
    const Ft = new RegExp(`^#define ${Ct.b}\\s*$`, "m");
    class yt extends(Rt(Ct.j)) {
      constructor(tt, jt) {
        super(tt, jt), this.iI = !1, jt.ditherOnlyWhileFading && (Et.g.add(tt), this.prewarmDitherTwins(tt))
      }
      prewarmDitherTwins(tt) {
        const jt = new WeakSet;
        tt.onEffectCreatedObservable.add((bt => {
          let {
            effect: dt,
            subMesh: qt
          } = bt;
          if (this.featureState.prewarmingDither || jt.has(dt)) return;
          jt.add(dt);
          const Kt = null === qt || void 0 === qt ? void 0 : qt.getMesh();
          Kt && !Ft.test(dt.defines) && tt.Hx().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Kt) || jt.delete(dt)
          }))
        }))
      }
      prewarmDither(tt) {
        if (this.iI || tt.bM()) return !1;
        const jt = new et.e(0, 0, 0, 0, 0, tt, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(tt, jt)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== jt.effect
      }
      dispose(tt) {
        this.iI = !0, super.dispose(tt)
      }
    }
    class Lt extends(Rt(Vt.e)) {}
    const kt = new Map;

    function ft(tt, jt) {
      kt.set(tt, jt)
    }
    ft(Dt.b, zt), ft(Qt.g, St), ft(Ct.j, yt), ft(Jt.j, ut), ft(Vt.e, Lt), (0, pt.c)({
      create: (tt, jt) => {
        const bt = new dt.StandardMaterial(tt.name, jt);
        return (0, Xt.m)(tt, bt), bt.detailMap._pluginDefineNames
      },
      write: (tt, jt, bt) => {
        (0, Xt.P)(tt.mirror, jt, bt)
      },
      addFeature: (tt, jt, bt) => {
        const dt = kt.get(jt.feature);
        if (!dt) throw new Error(`${jt.feature.name} has no plugin class (registerPluginClass)`);
        new dt(tt.mirror, jt.state, ...bt)
      },
      texture: (tt, jt, bt) => {
        let {
          url: dt,
          noMipmap: qt,
          invertY: Kt,
          samplingMode: Dt,
          data: Qt,
          sets: Ct
        } = bt;
        if (!Qt) {
          const bt = new Wt.b(dt, jt, qt, Kt, Dt);
          return Object.assign(bt, Ct), void(0, It.M)(tt, bt)
        }
        const Jt = {},
          Vt = new Promise(((tt, jt) => {
            Jt.onLoad = tt, Jt.onError = (tt, bt) => {
              jt(new Error(`${Qt.context}: ${(null===bt||void 0===bt?void 0:bt.message)||tt||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: pt,
            bytes: Tt,
            label: nt
          } = Qt,
          ot = {
            noMipmap: qt,
            invertY: !1,
            samplingMode: Dt,
            ...Jt,
            mimeType: pt,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          rt = new Wt.b(null, jt, ot);
        Xt.o.set(rt, Vt), Object.assign(rt, Ct), rt.updateURL(dt, Tt);
        const it = rt.getInternalTexture();
        it && (it.label = nt), tt.uvSet = rt.coordinatesIndex, tt.matrix.set((0, Xt.J)(rt)), (0, It.M)(tt, rt)
      },
      cube: (tt, jt, bt) => {
        let {
          rootUrl: dt,
          files: Kt,
          noMipmap: Dt,
          luminance: Qt
        } = bt;
        const {
          samplingMode: Ct
        } = tt.sampler, Jt = Ct === (0, It.x)(Dt) ? null : () => {
          (0, Xt.H)(Vt, Ct)
        }, Vt = new qt.c(dt, jt, null, Dt, Kt, Jt, null, (0, It.t)(Qt));
        Vt.coordinatesMode = Wt.b.SKYBOX_MODE, (0, It.M)(tt, Vt)
      },
      canvas: (tt, jt, bt) => {
        let {
          width: dt,
          height: qt,
          mipmaps: Dt,
          samplingMode: Qt,
          hasAlpha: Ct = !1,
          wrap: Jt = Wt.b.CLAMP_ADDRESSMODE
        } = bt;
        const Vt = new Kt.d(jt, {
          width: dt,
          height: qt
        }, tt, Dt, Qt);
        Vt.hasAlpha = Ct, Vt.wrapU = Jt, Vt.wrapV = Jt;
        const pt = (0, Xt.x)(Vt);
        return (0, Xt.z)(pt, Vt), pt
      }
    })
  },
  43008: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Jt,
      e: () => Vt,
      h: () => pt
    });
    var dt = bt(42994),
      qt = bt(41873),
      Kt = bt(42113),
      Wt = bt(42244),
      Dt = bt(42999),
      Qt = bt(42237),
      Ct = bt(38853);
    class Jt extends Wt.c {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (tt, jt) => {
          this.releaseUnlessInstanced(jt)
        }, this.onLinked = null
      }
      link(tt) {
        var jt;
        (0, Ct.r)(tt), this.model = tt, null === (jt = this.onLinked) || void 0 === jt || jt.call(this, tt)
      }
      relink() {
        this.release();
        const tt = [];
        for (const qt of Object.values(this._vertexBuffers))
          if (!qt.getIsInstanced()) {
            const {
              byteOffset: jt,
              byteStride: bt,
              type: dt,
              normalized: Kt
            } = qt;
            tt.push({
              kind: qt.getKind(),
              data: qt.getData(),
              offset: jt,
              stride: bt,
              components: qt.getSize(),
              glType: dt,
              isNormalized: Kt
            })
          } const jt = this._indices.length ? this._indices : null,
          {
            minimum: bt,
            maximum: dt
          } = this.extend;
        this.link(new Ct.g(tt, jt, this.getTotalVertices(), new Float64Array(bt.RKt()), new Float64Array(dt.RKt())))
      }
      copy(tt) {
        if (!this.model) return super.copy(tt);
        const jt = new Jt(tt, this.Hx()),
          bt = this.WWt(void 0, !0);
        bt && jt.setIndices(bt);
        let Wt = !1;
        for (const Kt in this._vertexBuffers) {
          const tt = this._vertexBuffers[Kt],
            bt = tt.getData();
          if (!bt) continue;
          const Dt = tt.getSize(),
            {
              type: Qt,
              byteOffset: Ct,
              byteStride: Jt,
              normalized: Vt
            } = tt;
          Wt ||= tt.isUpdatable();
          const pt = tt.getIsInstanced() ? (bt instanceof Array ? 4 * bt.length : bt.byteLength) / Jt : this.getTotalVertices(),
            It = (0, qt.r)(bt, Dt, Qt, Ct, Jt, pt, !0),
            Tt = {
              updatable: tt.isUpdatable(),
              stride: Dt,
              type: Qt,
              normalized: Vt,
              takeBufferOwnership: !0,
              instanced: tt.getIsInstanced()
            };
          jt.setVerticesBuffer(new dt.g(this.HI(), It, Kt, Tt), pt)
        }
        return jt._updatable = Wt, jt._boundingInfo = new Kt.d(this.extend.minimum, this.extend.maximum), jt.relink(), jt
      }
      static mergeMeshes(tt, jt, bt, dt, qt, Kt) {
        const Qt = tt[0].Hx(),
          Ct = new Dt.c(tt[0].name + "_merged", Qt),
          Vt = new Jt(Wt.c.RandomId(), Qt, void 0, !1, Ct);
        try {
          if (!Dt.c.MergeMeshes(tt, jt, bt, Ct, qt, Kt)) return Ct.dispose(), null
        } catch (pt) {
          throw Ct.dispose(), pt
        }
        return Vt.relink(), Ct
      }
      removeVerticesData(tt) {
        this.releaseUnlessInstanced(tt), super.removeVerticesData(tt)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(tt) {
        var jt;
        tt && null !== (jt = this.getVertexBuffer(tt)) && void 0 !== jt && jt.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, Ct.z)(this.model), this.model = null)
      }
    }

    function Vt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Dt.c(tt, bt);
      const qt = (0, Ct.o)(jt),
        {
          positions: Kt,
          normals: Vt,
          uvs: pt,
          indices: It,
          named: Tt = {}
        } = jt,
        nt = new Qt.d;
      nt.positions = Kt, nt.normals = null !== Vt && void 0 !== Vt ? Vt : null, nt.uvs = null !== pt && void 0 !== pt ? pt : null, nt.indices = It;
      const ot = new Jt(Wt.c.RandomId(), bt, nt, !1, dt);
      for (const {
          kind: Wt,
          components: Dt
        }
        of qt.vertexAttributes) Wt in Tt && dt.setVerticesData(Wt, Tt[Wt], !1, Dt);
      return ot.link(qt), dt
    }

    function pt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const qt = new Dt.c(tt, bt),
        {
          positions: Kt,
          normals: Wt,
          uvs: Ct,
          indices: Jt
        } = jt;
      return Object.assign(new Qt.d, {
        positions: Kt,
        normals: Wt,
        uvs: Ct,
        indices: Jt
      }).applyToMesh(qt, dt), qt
    }
  },
  42987: (tt, jt, bt) => {
    function dt(tt, jt, bt) {
      const dt = jt * jt * 4,
        qt = tt[0].layers,
        Kt = qt * (tt.length - 1) + tt[tt.length - 1].layers,
        Wt = new Uint8Array(Kt * dt);
      tt.forEach(((jt, bt) => {
        const Kt = bt + 1 < tt.length ? Math.min(jt.layers, qt) : jt.layers;
        Wt.set(new Uint8Array(jt.pixels.buffer, jt.pixels.byteOffset, Kt * dt), bt * qt * dt)
      }));
      const Dt = Math.max(1, Math.min(Kt, bt || Kt));
      if (Dt === Kt) return [{
        pixels: Wt,
        layers: Kt
      }];
      const Qt = [];
      for (let Ct = 0; Ct < Kt; Ct += Dt) {
        const tt = Math.min(Kt, Ct + Dt);
        Qt.push({
          pixels: Wt.slice(Ct * dt, tt * dt),
          layers: tt - Ct
        })
      }
      return Qt
    }
    bt.d(jt, {
      c: () => dt,
      g: () => Kt
    });
    const qt = new WeakMap;

    function Kt(tt, jt, bt) {
      var dt, Kt;
      const Wt = null !== (dt = qt.get(tt)) && void 0 !== dt ? dt : new Map;
      qt.set(tt, Wt);
      const Dt = null !== (Kt = Wt.get(jt[0])) && void 0 !== Kt ? Kt : [];
      Wt.set(jt[0], Dt);
      const Qt = Dt.find((tt => tt.urls.length === jt.length && tt.urls.every(((tt, bt) => tt === jt[bt]))));
      if (Qt) return Qt.built;
      const Ct = {
        urls: [...jt],
        built: bt()
      };
      return Dt.push(Ct), Ct.built.catch((() => {
        Dt.splice(Dt.indexOf(Ct), 1)
      })), Ct.built
    }
  },
  5739: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      f: () => pt,
      i: () => Qt,
      j: () => Tt,
      m: () => Ct,
      o: () => It
    });
    var dt = bt(5747),
      qt = bt(5751);
    const Kt = !1,
      Wt = dt.g.map((tt => {
        const jt = [];
        for (let Kt = 1; Kt <= tt.reach; Kt++) jt.push(qt.h[(0, dt.f)(tt.source, Kt)].id);
        const bt = "water" === tt.family;
        return Object.freeze({
          name: tt.kind,
          family: tt.family,
          reach: tt.reach,
          stepTicks: bt ? 5 : 10,
          slopeDistance: bt ? 4 : 2,
          sourceId: qt.h[tt.source].id,
          fallingId: qt.h[(0, dt.d)(tt.source)].id,
          flowingIds: Object.freeze(jt),
          makesSources: bt,
          stillId: qt.h[tt.still].id
        })
      })),
      Dt = new Map;
    for (const nt of Wt) Dt.set(nt.sourceId, Object.freeze({
      kind: nt,
      state: "source",
      distance: 0
    })), Dt.set(nt.fallingId, Object.freeze({
      kind: nt,
      state: "falling",
      distance: 0
    })), nt.flowingIds.forEach(((tt, jt) => {
      Dt.set(tt, Object.freeze({
        kind: nt,
        state: "flowing",
        distance: jt + 1
      }))
    }));

    function Qt(tt) {
      return Wt.find((jt => jt.name === tt))
    }

    function Ct(tt) {
      return null === tt ? void 0 : Dt.get(tt)
    }
    const Jt = new Uint8Array(65536);
    for (const [nt, ot] of Dt) Jt[nt] = "source" === ot.state ? 1 : 2;
    const Vt = new Map;
    for (const nt of Wt) Vt.set(nt.stillId, nt.family);

    function pt(tt) {
      var jt, bt;
      return null !== (jt = null === (bt = Ct(tt)) || void 0 === bt ? void 0 : bt.kind.family) && void 0 !== jt ? jt : It(tt)
    }

    function It(tt) {
      var jt;
      return null === tt ? null : null !== (jt = Vt.get(tt)) && void 0 !== jt ? jt : null
    }
    qt.h.Obsidian.id, qt.h["Messy Stone"].id;

    function Tt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let tt = 0;
        for (const jt of Wt) tt = Math.max(tt, jt.stillId, jt.sourceId, jt.fallingId, ...jt.flowingIds);
        return tt
      }() + 1;
      const jt = new Uint8Array(tt);
      for (const bt of Wt) {
        const dt = ("water" === bt.family ? 1 : 2) << 4;
        for (const qt of [bt.stillId, bt.sourceId, bt.fallingId, ...bt.flowingIds]) qt < tt && (jt[qt] = dt)
      }
      return jt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);