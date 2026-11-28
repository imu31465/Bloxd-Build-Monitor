export const id = 122;
export const ids = [122];
export const modules = {
  43081: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => RJ,
      e: () => FJ,
      g: () => hJ,
      h: () => iJ,
      l: () => SJ
    });
    var eJ = cJ(1247),
      sJ = cJ(3198),
      nJ = cJ(38671),
      WJ = cJ(39035);
    class PJ {
      constructor(JJ, ZJ) {
        this.pose = JJ, this.nodes = void 0, this.nodes = JJ.boneNames.map((JJ => ZJ.get(JJ)))
      }
      write(JJ) {
        this.pose.pose(JJ), (0, WJ.j)(this.pose, this.nodes)
      }
    }

    function xJ(JJ) {
      JJ.unfreezeWorldMatrix();
      for (const ZJ of JJ.getChildren()) xJ(ZJ)
    }
    async function FJ(JJ, ZJ, cJ, eJ) {
      let {
        keepTransforms: sJ,
        backFaceCulling: WJ
      } = eJ;
      const PJ = await (0, nJ.g)(ZJ, JJ),
        FJ = (0, nJ.e)(null !== cJ && void 0 !== cJ ? cJ : ZJ, JJ, void 0, WJ);
      (0, nJ.h)(PJ, FJ, {
        keepTransforms: sJ,
        backFaceCulling: WJ,
        onProcessedMesh: ZJ => {
          JJ.jsJ(ZJ, !1), ZJ.isVisible = !1
        }
      });
      for (const nJ of PJ.rootNodes) xJ(nJ);
      return PJ
    }

    function iJ(JJ, ZJ) {
      JJ.isVisible = ZJ;
      for (const cJ of JJ.getChildMeshes()) cJ.isVisible = ZJ
    }

    function hJ(JJ) {
      const ZJ = new Map;
      for (const cJ of JJ.getNodes()) ZJ.set(cJ.name, cJ);
      return ZJ
    }

    function SJ(JJ, ZJ, cJ, eJ) {
      iJ(JJ, !0), (0, nJ.j)(JJ, ZJ.overlayColour), cJ.attachTransformNode(JJ, eJ, cJ.getNamedNode(eJ, ZJ.destNode))
    }
    class RJ {
      constructor(JJ, ZJ, cJ) {
        this.hg = JJ, this.thinInstMgr = ZJ, this.FY = cJ, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(JJ, ZJ, cJ) {
        const eJ = (0, nJ.f)(JJ, ZJ);
        return eJ in this.modelCache || (this.modelCache[eJ] = (async () => {
          try {
            const eJ = hJ(await FJ(this.hg, JJ, ZJ, {
                keepTransforms: void 0 !== cJ,
                backFaceCulling: !1
              })),
              sJ = void 0 === cJ ? null : (0, WJ.h)(cJ, (JJ => {
                const ZJ = eJ.get(JJ);
                return ZJ ? (0, WJ.f)(ZJ) : null
              }));
            return {
              nodesByName: eJ,
              bones: null === sJ ? null : new PJ(sJ, eJ)
            }
          } catch (sJ) {
            throw delete this.modelCache[eJ], console.error(`Failed to load preview attachment ${eJ}:`, sJ), sJ
          }
        })()), this.modelCache[eJ]
      }
      async update(JJ, ZJ) {
        var cJ;
        const {
          thinInstMgr: nJ,
          FY: WJ
        } = this;
        this.cosmeticNames[JJ] = ZJ;
        const PJ = this.attachmentsByType[JJ];
        if (PJ)
          for (const {
              mesh: sJ,
              destNode: FJ,
              bones: hJ
            }
            of PJ) {
            null !== hJ && (0, eJ.eb)(this.shownBones, hJ), iJ(sJ, !1);
            const JJ = nJ.getNamedNode(WJ, FJ);
            nJ.detachTransformNodeIfFound(sJ, WJ, JJ)
          }
        this.attachmentsByType[JJ] = [];
        const xJ = (0, sJ.k)(JJ, ZJ);
        if (null !== xJ && void 0 !== xJ && null !== (cJ = xJ.attachments) && void 0 !== cJ && cJ.length)
          for (const eJ of xJ.attachments) {
            let cJ;
            try {
              cJ = await this.loadModel(eJ.modelGlb, eJ.texture, eJ.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[JJ] !== ZJ) return;
            const sJ = cJ.nodesByName.get(eJ.modelNode);
            sJ ? (SJ(sJ, eJ, nJ, WJ), this.attachmentsByType[JJ].push({
              mesh: sJ,
              destNode: eJ.destNode,
              bones: cJ.bones
            }), null !== cJ.bones && this.shownBones.push(cJ.bones)) : console.error(`Preview attachment node ${eJ.modelNode} not found in ${eJ.modelGlb}`)
          }
      }
      writePoses(JJ) {
        for (const ZJ of this.shownBones) ZJ.write(JJ)
      }
    }
  },
  40387: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => SJ
    });
    var eJ = cJ(38716),
      sJ = cJ(38821),
      nJ = cJ(38806),
      WJ = cJ(38732),
      PJ = cJ(38721);

    function xJ(JJ) {
      return `\n\t\t\t\t${(0,PJ.z)(JJ,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, PJ.F)(JJ, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, PJ.F)(JJ, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, PJ.n)(JJ, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function FJ(JJ, ZJ) {
      let cJ = (0, PJ.Db)(JJ, "skele" + (ZJ - 1));
      for (let sJ = ZJ - 2; sJ >= 0; sJ--) cJ = (0, PJ.ub)(JJ, `boneIdx == ${sJ}`, (0, PJ.Db)(JJ, `skele${sJ}`), cJ);
      const eJ = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,PJ.F)(JJ,"int","boneIdx",(0,PJ.yb)(JJ,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,PJ.F)(JJ,"vec3","bone",cJ)}\n\t\t\t\t${(0,PJ.F)(JJ,"vec2","pivot",(0,PJ.n)(JJ,"vec2","0.0",`${(0,PJ.Ib)(JJ,"position")}.z`))}\n\t\t\t\t${(0,PJ.cb)(JJ)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${eJ}));`:`positionUpdated.yz += ${eJ};`}\n\t\t`
    }

    function iJ(JJ) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,PJ.n)(JJ,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const hJ = {
        x: 0,
        y: 0,
        z: 0,
        jh(JJ, ZJ) {
          return this.x = JJ[ZJ], this.y = JJ[ZJ + 1], this.z = JJ[ZJ + 2], this
        }
      },
      SJ = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (JJ, ZJ) => ({
          ...(0, eJ.e)("CAPE"),
          BLOXD_CAPE_BONES: `${JJ}`,
          BLOXD_CAPE_MAX_Y: (0, sJ.mb)(ZJ)
        }),
        getUniforms(JJ) {
          return (0, nJ.e)(function(JJ) {
            const ZJ = [];
            for (let cJ = 0; cJ < JJ; cJ++) ZJ.push({
              name: `skele${cJ}`,
              type: "highp vec3"
            });
            return ZJ
          }(this.skeleLen), "vertex", JJ)
        },
        bind(JJ) {
          for (let ZJ = 0; ZJ < this.skeleLen; ZJ++) JJ.updateVector3(`skele${ZJ}`, hJ.jh(this.skele, 3 * ZJ))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(JJ, ZJ) {
          return "vertex" !== JJ ? null : {
            CUSTOM_VERTEX_DEFINITIONS: xJ(ZJ),
            CUSTOM_VERTEX_UPDATE_POSITION: FJ(ZJ, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: iJ(ZJ)
          }
        }
      };
    (0, WJ.l)(SJ)
  },
  40265: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => iJ,
      e: () => hJ
    });
    var eJ = cJ(38716),
      sJ = cJ(38806),
      nJ = cJ(38721),
      WJ = cJ(38732);
    const PJ = "bloxdTextLodBias",
      xJ = [{
        name: PJ,
        type: "float"
      }],
      FJ = "bloxdTextSample",
      iJ = {
        planes: -.5,
        boards: -.5
      },
      hJ = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, eJ.e)("TEXT_SAMPLER"),
        getUniforms: JJ => (0, sJ.e)(xJ, "fragment", JJ),
        bind(JJ) {
          JJ.updateFloat(PJ, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(JJ, ZJ) {
          if ("fragment" !== JJ) return null;
          const cJ = (0, nJ.L)(ZJ, `vec4 ${FJ}(sampler2D s, vec2 uv, float bias)`, `fn ${FJ}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            eJ = (0, nJ.L)(ZJ, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            sJ = `${(0,nJ.V)(ZJ,"vDiffuseUV")} + uvOffset`,
            WJ = (0, nJ.L)(ZJ, `${FJ}(diffuseSampler, ${sJ}, ${(0,nJ.Db)(ZJ,PJ)})`, `${FJ}(diffuseSampler, diffuseSamplerSampler, ${sJ}, ${(0,nJ.Db)(ZJ,PJ)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${cJ} {\n\t\t\t\t\t${(0,nJ.F)(ZJ,"vec4","texel",eJ)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,nJ.n)(ZJ,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,nJ.n)(ZJ,"vec3","0.0")}, ${(0,nJ.n)(ZJ,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, nJ.G)(ZJ)]: `baseColor = ${WJ};`
          }
        }
      };
    (0, WJ.l)(hJ)
  },
  43089: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      CapeMaterialPlugin: () => IJ,
      HueTintMaterialPlugin: () => wJ,
      LifeformMaterialPlugin: () => LJ,
      OverlayMaterialPlugin: () => AJ
    });
    var eJ = cJ(43095),
      sJ = cJ(39494);
    class nJ extends((0, eJ.g)(sJ.c)) {}(0, eJ.i)(sJ.c, nJ);
    var WJ = cJ(38818);
    class PJ extends((0, eJ.g)(WJ.g)) {}(0, eJ.i)(WJ.g, PJ);
    var xJ = cJ(39354);
    class FJ extends((0, eJ.g)(xJ.d)) {}(0, eJ.i)(xJ.d, FJ);
    var iJ = cJ(38840),
      hJ = cJ(42221),
      SJ = cJ(38831);
    class RJ extends((0, eJ.g)(SJ.c)) {
      constructor(JJ, ZJ, cJ) {
        super(JJ, ZJ, cJ), (0, iJ.g)(JJ)
      }
      dispose(JJ) {
        (0, iJ.h)(this._material), super.dispose(JJ)
      }
    }(0, eJ.i)(SJ.c, RJ), (0, SJ.e)({
      disableUnusedSpecularTerm: eJ.e,
      isLightingDisabled: JJ => JJ instanceof hJ.StandardMaterial && JJ.disableLighting
    });
    var CJ = cJ(40265);
    class tJ extends((0, eJ.g)(CJ.e)) {}(0, eJ.i)(CJ.e, tJ);
    var gJ = cJ(40387),
      pJ = cJ(38708),
      qJ = cJ(39625),
      jJ = cJ(38828);
    class IJ extends((0, eJ.g)(gJ.b)) {}(0, eJ.i)(gJ.b, IJ);
    class wJ extends((0, eJ.g)(pJ.b)) {}(0, eJ.i)(pJ.b, wJ);
    class LJ extends((0, eJ.g)(qJ.o)) {}(0, eJ.i)(qJ.o, LJ);
    class AJ extends((0, eJ.g)(jJ.e)) {}(0, eJ.i)(jJ.e, AJ)
  },
  10183: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ,
      f: () => WJ,
      j: () => PJ,
      m: () => xJ
    });
    var eJ = cJ(18);
    const sJ = "touchSprintChanged";
    let nJ = !0;

    function WJ() {
      return nJ
    }

    function PJ(JJ) {
      JJ !== nJ && (nJ = JJ, eJ.j.ph(sJ, JJ))
    }

    function xJ(JJ, ZJ) {
      return null !== JJ && null !== ZJ && JJ > ZJ
    }
  },
  43095: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => NJ,
      g: () => jJ,
      i: () => XJ
    });
    var eJ = cJ(42221),
      sJ = cJ(43100),
      nJ = cJ(43158),
      WJ = cJ(43109),
      PJ = cJ(39324),
      xJ = cJ(39333),
      FJ = cJ(39335),
      iJ = cJ(39343),
      hJ = cJ(38795),
      SJ = cJ(38755),
      RJ = cJ(38763),
      CJ = cJ(43116),
      tJ = cJ(38732),
      gJ = cJ(38741),
      pJ = cJ(38721);

    function qJ(JJ, ZJ) {
      return Object.assign((function(JJ, cJ, eJ, sJ) {
        return ZJ(this.featureState, JJ, cJ, eJ, sJ)
      }), {
        bh: JJ
      })
    }

    function jJ(JJ) {
      const ZJ = class extends CJ.d {
          constructor(ZJ, cJ) {
            const eJ = (0, gJ._)(ZJ),
              sJ = eJ && (0, gJ.u)(eJ, JJ.name);
            for (var nJ = arguments.length, WJ = new Array(nJ > 2 ? nJ - 2 : 0), PJ = 2; PJ < nJ; PJ++) WJ[PJ - 2] = arguments[PJ];
            super(ZJ, JJ.name, JJ.priority, sJ ? sJ.defines : JJ.defines(...WJ), !1), this.featureState = void 0, this.featureState = cJ, this._pluginManager._addPlugin(this), this._enable(!0), (0, gJ.x)(this._material, JJ, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return JJ.className
          }
          isCompatible(JJ) {
            return JJ === pJ.d.GLSL || JJ === pJ.d.WGSL
          }
        },
        cJ = (0, tJ.i)(JJ);
      for (const [eJ, sJ] of Object.entries(tJ.d)) {
        const nJ = JJ[eJ];
        if (nJ) {
          const JJ = cJ[eJ];
          Object.defineProperty(ZJ.prototype, sJ, {
            value: qJ(nJ, JJ),
            writable: !0,
            configurable: !0
          })
        }
      }
      return ZJ
    }
    class IJ extends(jJ(PJ.b)) {}
    var wJ = cJ(41786),
      LJ = cJ(43125),
      AJ = cJ(43133);

    function bJ(JJ, ZJ, cJ) {
      return (0, AJ.e)(cJ, ZJ.urls, (() => async function(JJ, ZJ, cJ) {
        const {
          width: eJ
        } = JJ[0].getSize(), sJ = JJ.map(((JJ, cJ) => {
          var sJ;
          const nJ = Math.round(JJ.getSize().height / eJ),
            WJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ[cJ];
          return {
            pixels: WJ && WJ.byteLength === eJ * eJ * nJ * 4 ? WJ : null !== (sJ = EJ.get(JJ.getInternalTexture())) && void 0 !== sJ ? sJ : JJ._readPixelsSync(),
            layers: nJ
          }
        })), nJ = Math.min(cJ.TC().getCaps().texture2DArrayMaxLayerCount, 256), PJ = (0, AJ.c)(sJ, eJ, nJ).map((JJ => {
          let {
            pixels: ZJ,
            layers: sJ
          } = JJ;
          return {
            atlas: new LJ.d(ZJ, eJ, eJ, sJ, wJ.d.TEXTUREFORMAT_RGBA, cJ, !0, !1, WJ.d.NEAREST_NEAREST_MIPLINEAR),
            layers: sJ
          }
        }));
        return JJ.forEach(((JJ, ZJ) => {
          const eJ = JJ.getInternalTexture();
          EJ.has(eJ) || (! function(JJ, ZJ) {
            const cJ = ZJ.createRawTexture(new Uint8Array(4), 1, 1, wJ.d.TEXTUREFORMAT_RGBA, !1, !1, WJ.d.NEAREST_SAMPLINGMODE);
            JJ._hardwareTexture.release(), ZJ.unbindAllTextures(), cJ._swapAndDie(JJ, !1)
          }(eJ, cJ.TC()), EJ.set(eJ, sJ[ZJ].pixels))
        })), PJ
      }(JJ, ZJ.pixels, cJ)))
    }
    const EJ = new WeakMap;
    var HJ = cJ(39345);
    class aJ extends(jJ(xJ.g)) {
      constructor(JJ, ZJ) {
        super(JJ, ZJ), this.loaded = new Set, this.mirrors = void 0, this.mirrors = ZJ.textures.map((JJ => JJ.mirror)), ZJ.useWebGL2 && !ZJ.imagesPerAtlas.length && ZJ.textureAtlases.splice(0, ZJ.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((JJ, ZJ) => {
          JJ.onLoadObservable.add((JJ => {
            this.setTextureArrayData(JJ, ZJ).catch((JJ => {
              console.error(`Failed to build the texture arrays, at atlas ${ZJ}`, JJ)
            }))
          }))
        })), (0, HJ.k)(ZJ, JJ.shaderLanguage)
      }
      async setTextureArrayData(JJ, ZJ) {
        const cJ = this.featureState,
          {
            width: eJ,
            height: sJ
          } = JJ.getSize(),
          nJ = this._material.shaderLanguage;
        if (!cJ.useWebGL2) return void(0, HJ.f)(this._material, cJ, ZJ, eJ, Math.round(sJ / eJ), nJ);
        if (this.loaded.add(ZJ), this.loaded.size < this.mirrors.length) return;
        const WJ = await bJ(this.mirrors, cJ.sources, this._material.rM());
        (0, HJ.b)(this._material, cJ, WJ, eJ, nJ)
      }
    }
    var vJ = cJ(43141),
      zJ = cJ(42261),
      QJ = cJ(38576),
      VJ = cJ(43146),
      GJ = cJ(42377),
      kJ = cJ(42248),
      dJ = cJ(43073),
      MJ = cJ(39004),
      YJ = cJ(43152);
    class uJ extends vJ.b {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const OJ = {
      Mesh: VJ.e,
      TransformNode: dJ.c,
      qh: vJ.b,
      VertexBuffer: vJ.c,
      BoundingInfo: zJ.b,
      Jt: QJ.Jt,
      ArenaBuffer: uJ,
      SubMesh: kJ.d,
      VertexData: GJ.b,
      MirroredGeometry: YJ.c,
      meshFromArrays: YJ.g,
      plainMeshFromArrays: YJ.j
    };
    (0, MJ.f)(OJ);
    var KJ = cJ(38840);
    class lJ extends(jJ(iJ.k)) {
      constructor(JJ, ZJ) {
        if (super(JJ, ZJ), JJ instanceof eJ.StandardMaterial && ZJ.dirLightCount > 0) {
          const ZJ = JJ,
            cJ = ZJ._blockDirtyMechanism;
          ZJ._blockDirtyMechanism = !0, JJ.disableLighting = !0, ZJ._blockDirtyMechanism = cJ;
          const eJ = (0, gJ._)(JJ);
          eJ && (eJ.disableLighting = !0, (0, gJ.Y)(eJ))
        }(0, KJ.g)(JJ)
      }
      dispose(JJ) {
        (0, KJ.h)(this._material), super.dispose(JJ)
      }
    }

    function NJ(JJ, ZJ) {
      if (!(ZJ instanceof eJ.StandardMaterial) || ZJ.specularTexture) return;
      const {
        r: cJ,
        g: sJ,
        b: nJ
      } = ZJ.specularColor;
      0 === cJ && 0 === sJ && 0 === nJ && (JJ.SPECULARTERM = !1)
    }(0, iJ.g)({
      disableUnusedSpecularTerm: NJ
    });
    var yJ = cJ(38766),
      DJ = cJ(39011);
    const BJ = new RegExp(`^#define ${FJ.b}\\s*$`, "m");
    class rJ extends(jJ(FJ.h)) {
      constructor(JJ, ZJ) {
        super(JJ, ZJ), this.KC = !1, ZJ.ditherOnlyWhileFading && (DJ.h.add(JJ), this.prewarmDitherTwins(JJ))
      }
      prewarmDitherTwins(JJ) {
        const ZJ = new WeakSet;
        JJ.onEffectCreatedObservable.add((cJ => {
          let {
            effect: eJ,
            subMesh: sJ
          } = cJ;
          if (this.featureState.prewarmingDither || ZJ.has(eJ)) return;
          ZJ.add(eJ);
          const nJ = null === sJ || void 0 === sJ ? void 0 : sJ.getMesh();
          nJ && !BJ.test(eJ.defines) && JJ.rM().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(nJ) || ZJ.delete(eJ)
          }))
        }))
      }
      prewarmDither(JJ) {
        if (this.KC || JJ.uH()) return !1;
        const ZJ = new kJ.d(0, 0, 0, 0, 0, JJ, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(JJ, ZJ)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== ZJ.effect
      }
      dispose(JJ) {
        this.KC = !0, super.dispose(JJ)
      }
    }
    class mJ extends(jJ(hJ.b)) {}
    const fJ = new Map;

    function XJ(JJ, ZJ) {
      fJ.set(JJ, ZJ)
    }
    XJ(PJ.b, IJ), XJ(xJ.g, aJ), XJ(FJ.h, rJ), XJ(iJ.k, lJ), XJ(hJ.b, mJ), (0, SJ.e)({
      create: (JJ, ZJ) => {
        const cJ = new eJ.StandardMaterial(JJ.name, ZJ);
        return (0, yJ.n)(JJ, cJ), cJ.detailMap._pluginDefineNames
      },
      write: (JJ, ZJ, cJ) => {
        (0, yJ.P)(JJ.mirror, ZJ, cJ)
      },
      addFeature: (JJ, ZJ, cJ) => {
        const eJ = fJ.get(ZJ.feature);
        if (!eJ) throw new Error(`${ZJ.feature.name} has no plugin class (registerPluginClass)`);
        new eJ(JJ.mirror, ZJ.state, ...cJ)
      },
      texture: (JJ, ZJ, cJ) => {
        let {
          url: eJ,
          noMipmap: sJ,
          invertY: nJ,
          samplingMode: PJ,
          data: xJ,
          sets: FJ
        } = cJ;
        if (!xJ) {
          const cJ = new WJ.d(eJ, ZJ, sJ, nJ, PJ);
          return Object.assign(cJ, FJ), void(0, RJ.H)(JJ, cJ)
        }
        const iJ = {},
          hJ = new Promise(((JJ, ZJ) => {
            iJ.onLoad = JJ, iJ.onError = (JJ, cJ) => {
              ZJ(new Error(`${xJ.context}: ${(null===cJ||void 0===cJ?void 0:cJ.message)||JJ||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: SJ,
            bytes: CJ,
            label: tJ
          } = xJ,
          gJ = {
            noMipmap: sJ,
            invertY: !1,
            samplingMode: PJ,
            ...iJ,
            mimeType: SJ,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          pJ = new WJ.d(null, ZJ, gJ);
        yJ.r.set(pJ, hJ), Object.assign(pJ, FJ), pJ.updateURL(eJ, CJ);
        const qJ = pJ.getInternalTexture();
        qJ && (qJ.label = tJ), JJ.uvSet = pJ.coordinatesIndex, JJ.matrix.set((0, yJ.L)(pJ)), (0, RJ.H)(JJ, pJ)
      },
      cube: (JJ, ZJ, cJ) => {
        let {
          rootUrl: eJ,
          files: nJ,
          noMipmap: PJ,
          luminance: xJ
        } = cJ;
        const {
          samplingMode: FJ
        } = JJ.sampler, iJ = FJ === (0, RJ.z)(PJ) ? null : () => {
          (0, yJ.J)(hJ, FJ)
        }, hJ = new sJ.b(eJ, ZJ, null, PJ, nJ, iJ, null, (0, RJ.x)(xJ));
        hJ.coordinatesMode = WJ.d.SKYBOX_MODE, (0, RJ.H)(JJ, hJ)
      },
      canvas: (JJ, ZJ, cJ) => {
        let {
          width: eJ,
          height: sJ,
          mipmaps: PJ,
          samplingMode: xJ,
          hasAlpha: FJ = !1,
          wrap: iJ = WJ.d.CLAMP_ADDRESSMODE
        } = cJ;
        const hJ = new nJ.d(ZJ, {
          width: eJ,
          height: sJ
        }, JJ, PJ, xJ);
        hJ.hasAlpha = FJ, hJ.wrapU = iJ, hJ.wrapV = iJ;
        const SJ = (0, yJ.x)(hJ);
        return (0, yJ.A)(SJ, hJ), SJ
      }
    })
  },
  43152: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => iJ,
      g: () => hJ,
      j: () => SJ
    });
    var eJ = cJ(43141),
      sJ = cJ(42014),
      nJ = cJ(42261),
      WJ = cJ(42381),
      PJ = cJ(43146),
      xJ = cJ(42377),
      FJ = cJ(38889);
    class iJ extends WJ.e {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (JJ, ZJ) => {
          this.releaseUnlessInstanced(ZJ)
        }, this.onLinked = null
      }
      link(JJ) {
        var ZJ;
        (0, FJ.l)(JJ), this.model = JJ, null === (ZJ = this.onLinked) || void 0 === ZJ || ZJ.call(this, JJ)
      }
      relink() {
        this.release();
        const JJ = [];
        for (const sJ of Object.values(this._vertexBuffers))
          if (!sJ.getIsInstanced()) {
            const {
              byteOffset: ZJ,
              byteStride: cJ,
              type: eJ,
              normalized: nJ
            } = sJ;
            JJ.push({
              kind: sJ.getKind(),
              data: sJ.getData(),
              offset: ZJ,
              stride: cJ,
              components: sJ.getSize(),
              glType: eJ,
              isNormalized: nJ
            })
          } const ZJ = this._indices.length ? this._indices : null,
          {
            minimum: cJ,
            maximum: eJ
          } = this.extend;
        this.link(new FJ.h(JJ, ZJ, this.getTotalVertices(), new Float64Array(cJ.gsJ()), new Float64Array(eJ.gsJ())))
      }
      copy(JJ) {
        if (!this.model) return super.copy(JJ);
        const ZJ = new iJ(JJ, this.rM()),
          cJ = this.cnJ(void 0, !0);
        cJ && ZJ.setIndices(cJ);
        let WJ = !1;
        for (const nJ in this._vertexBuffers) {
          const JJ = this._vertexBuffers[nJ],
            cJ = JJ.getData();
          if (!cJ) continue;
          const PJ = JJ.getSize(),
            {
              type: xJ,
              byteOffset: FJ,
              byteStride: iJ,
              normalized: hJ
            } = JJ;
          WJ ||= JJ.isUpdatable();
          const SJ = JJ.getIsInstanced() ? (cJ instanceof Array ? 4 * cJ.length : cJ.byteLength) / iJ : this.getTotalVertices(),
            RJ = (0, sJ.n)(cJ, PJ, xJ, FJ, iJ, SJ, !0),
            CJ = {
              updatable: JJ.isUpdatable(),
              stride: PJ,
              type: xJ,
              normalized: hJ,
              takeBufferOwnership: !0,
              instanced: JJ.getIsInstanced()
            };
          ZJ.setVerticesBuffer(new eJ.c(this.TC(), RJ, nJ, CJ), SJ)
        }
        return ZJ._updatable = WJ, ZJ._boundingInfo = new nJ.b(this.extend.minimum, this.extend.maximum), ZJ.relink(), ZJ
      }
      static mergeMeshes(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const xJ = JJ[0].rM(),
          FJ = new PJ.e(JJ[0].name + "_merged", xJ),
          hJ = new iJ(WJ.e.RandomId(), xJ, void 0, !1, FJ);
        try {
          if (!PJ.e.MergeMeshes(JJ, ZJ, cJ, FJ, sJ, nJ)) return FJ.dispose(), null
        } catch (SJ) {
          throw FJ.dispose(), SJ
        }
        return hJ.relink(), FJ
      }
      removeVerticesData(JJ) {
        this.releaseUnlessInstanced(JJ), super.removeVerticesData(JJ)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(JJ) {
        var ZJ;
        JJ && null !== (ZJ = this.getVertexBuffer(JJ)) && void 0 !== ZJ && ZJ.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, FJ.t)(this.model), this.model = null)
      }
    }

    function hJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new PJ.e(JJ, cJ);
      const sJ = (0, FJ.k)(ZJ),
        {
          positions: nJ,
          normals: hJ,
          uvs: SJ,
          indices: RJ,
          named: CJ = {}
        } = ZJ,
        tJ = new xJ.b;
      tJ.positions = nJ, tJ.normals = null !== hJ && void 0 !== hJ ? hJ : null, tJ.uvs = null !== SJ && void 0 !== SJ ? SJ : null, tJ.indices = RJ;
      const gJ = new iJ(WJ.e.RandomId(), cJ, tJ, !1, eJ);
      for (const {
          kind: WJ,
          components: PJ
        }
        of sJ.vertexAttributes) WJ in CJ && eJ.setVerticesData(WJ, CJ[WJ], !1, PJ);
      return gJ.link(sJ), eJ
    }

    function SJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const sJ = new PJ.e(JJ, cJ),
        {
          positions: nJ,
          normals: WJ,
          uvs: FJ,
          indices: iJ
        } = ZJ;
      return Object.assign(new xJ.b, {
        positions: nJ,
        normals: WJ,
        uvs: FJ,
        indices: iJ
      }).applyToMesh(sJ, eJ), sJ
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
  5831: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      h: () => SJ,
      l: () => xJ,
      n: () => CJ,
      o: () => FJ,
      p: () => RJ
    });
    var eJ = cJ(5833),
      sJ = cJ(5835);
    const nJ = !1,
      WJ = eJ.i.map((JJ => {
        const ZJ = [];
        for (let nJ = 1; nJ <= JJ.reach; nJ++) ZJ.push(sJ.k[(0, eJ.h)(JJ.source, nJ)].id);
        const cJ = "water" === JJ.family;
        return Object.freeze({
          name: JJ.kind,
          family: JJ.family,
          reach: JJ.reach,
          stepTicks: cJ ? 5 : 10,
          slopeDistance: cJ ? 4 : 2,
          sourceId: sJ.k[JJ.source].id,
          fallingId: sJ.k[(0, eJ.d)(JJ.source)].id,
          flowingIds: Object.freeze(ZJ),
          makesSources: cJ,
          stillId: sJ.k[JJ.still].id
        })
      })),
      PJ = new Map;
    for (const tJ of WJ) PJ.set(tJ.sourceId, Object.freeze({
      kind: tJ,
      state: "source",
      distance: 0
    })), PJ.set(tJ.fallingId, Object.freeze({
      kind: tJ,
      state: "falling",
      distance: 0
    })), tJ.flowingIds.forEach(((JJ, ZJ) => {
      PJ.set(JJ, Object.freeze({
        kind: tJ,
        state: "flowing",
        distance: ZJ + 1
      }))
    }));

    function xJ(JJ) {
      return WJ.find((ZJ => ZJ.name === JJ))
    }

    function FJ(JJ) {
      return null === JJ ? void 0 : PJ.get(JJ)
    }
    const iJ = new Uint8Array(65536);
    for (const [tJ, gJ] of PJ) iJ[tJ] = "source" === gJ.state ? 1 : 2;
    const hJ = new Map;
    for (const tJ of WJ) hJ.set(tJ.stillId, tJ.family);

    function SJ(JJ) {
      var ZJ, cJ;
      return null !== (ZJ = null === (cJ = FJ(JJ)) || void 0 === cJ ? void 0 : cJ.kind.family) && void 0 !== ZJ ? ZJ : RJ(JJ)
    }

    function RJ(JJ) {
      var ZJ;
      return null === JJ ? null : null !== (ZJ = hJ.get(JJ)) && void 0 !== ZJ ? ZJ : null
    }
    sJ.k.Obsidian.id, sJ.k["Messy Stone"].id;

    function CJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let JJ = 0;
        for (const ZJ of WJ) JJ = Math.max(JJ, ZJ.stillId, ZJ.sourceId, ZJ.fallingId, ...ZJ.flowingIds);
        return JJ
      }() + 1;
      const ZJ = new Uint8Array(JJ);
      for (const cJ of WJ) {
        const eJ = ("water" === cJ.family ? 1 : 2) << 4;
        for (const sJ of [cJ.stillId, cJ.sourceId, cJ.fallingId, ...cJ.flowingIds]) sJ < JJ && (ZJ[sJ] = eJ)
      }
      return ZJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);