export const id = 122;
export const ids = [122];
export const modules = {
  43125: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => PX,
      e: () => LX,
      h: () => dX,
      l: () => cX,
      o: () => hX
    });
    var fX = CX(1314),
      aX = CX(3191),
      nX = CX(38638),
      AX = CX(39025);
    class oX {
      constructor(XX, RX) {
        this.pose = XX, this.nodes = void 0, this.nodes = XX.boneNames.map((XX => RX.get(XX)))
      }
      write(XX) {
        this.pose.pose(XX), (0, AX.q)(this.pose, this.nodes)
      }
    }

    function iX(XX) {
      XX.unfreezeWorldMatrix();
      for (const RX of XX.getChildren()) iX(RX)
    }
    async function LX(XX, RX, CX, fX) {
      let {
        keepTransforms: aX,
        backFaceCulling: AX
      } = fX;
      const oX = await (0, nX.l)(RX, XX),
        LX = (0, nX.f)(null !== CX && void 0 !== CX ? CX : RX, XX, void 0, AX);
      (0, nX.p)(oX, LX, {
        keepTransforms: aX,
        backFaceCulling: AX,
        onProcessedMesh: RX => {
          XX.AaX(RX, !1), RX.isVisible = !1
        }
      });
      for (const nX of oX.rootNodes) iX(nX);
      return oX
    }

    function cX(XX, RX) {
      XX.isVisible = RX;
      for (const CX of XX.getChildMeshes()) CX.isVisible = RX
    }

    function dX(XX) {
      const RX = new Map;
      for (const CX of XX.getNodes()) RX.set(CX.name, CX);
      return RX
    }

    function hX(XX, RX, CX, fX) {
      cX(XX, !0), (0, nX.v)(XX, RX.overlayColour), CX.attachTransformNode(XX, fX, CX.getNamedNode(fX, RX.destNode))
    }
    class PX {
      constructor(XX, RX, CX) {
        this.fe = XX, this.thinInstMgr = RX, this.Ay = CX, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(XX, RX, CX) {
        const fX = (0, nX.j)(XX, RX);
        return fX in this.modelCache || (this.modelCache[fX] = (async () => {
          try {
            const fX = dX(await LX(this.fe, XX, RX, {
                keepTransforms: void 0 !== CX,
                backFaceCulling: !1
              })),
              aX = void 0 === CX ? null : (0, AX.l)(CX, (XX => {
                const RX = fX.get(XX);
                return RX ? (0, AX.k)(RX) : null
              }));
            return {
              nodesByName: fX,
              bones: null === aX ? null : new oX(aX, fX)
            }
          } catch (aX) {
            throw delete this.modelCache[fX], console.error(`Failed to load preview attachment ${fX}:`, aX), aX
          }
        })()), this.modelCache[fX]
      }
      async update(XX, RX) {
        var CX;
        const {
          thinInstMgr: nX,
          Ay: AX
        } = this;
        this.cosmeticNames[XX] = RX;
        const oX = this.attachmentsByType[XX];
        if (oX)
          for (const {
              mesh: aX,
              destNode: LX,
              bones: dX
            }
            of oX) {
            null !== dX && (0, fX.cb)(this.shownBones, dX), cX(aX, !1);
            const XX = nX.getNamedNode(AX, LX);
            nX.detachTransformNodeIfFound(aX, AX, XX)
          }
        this.attachmentsByType[XX] = [];
        const iX = (0, aX.j)(XX, RX);
        if (null !== iX && void 0 !== iX && null !== (CX = iX.attachments) && void 0 !== CX && CX.length)
          for (const fX of iX.attachments) {
            let CX;
            try {
              CX = await this.loadModel(fX.modelGlb, fX.texture, fX.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[XX] !== RX) return;
            const aX = CX.nodesByName.get(fX.modelNode);
            aX ? (hX(aX, fX, nX, AX), this.attachmentsByType[XX].push({
              mesh: aX,
              destNode: fX.destNode,
              bones: CX.bones
            }), null !== CX.bones && this.shownBones.push(CX.bones)) : console.error(`Preview attachment node ${fX.modelNode} not found in ${fX.modelGlb}`)
          }
      }
      writePoses(XX) {
        for (const RX of this.shownBones) RX.write(XX)
      }
    }
  },
  40408: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => hX
    });
    var fX = CX(38673),
      aX = CX(38784),
      nX = CX(38767),
      AX = CX(38684),
      oX = CX(38676);

    function iX(XX) {
      return `\n\t\t\t\t${(0,oX.u)(XX,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, oX.B)(XX, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, oX.B)(XX, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, oX.l)(XX, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function LX(XX, RX) {
      let CX = (0, oX.wb)(XX, "skele" + (RX - 1));
      for (let aX = RX - 2; aX >= 0; aX--) CX = (0, oX.pb)(XX, `boneIdx == ${aX}`, (0, oX.wb)(XX, `skele${aX}`), CX);
      const fX = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,oX.B)(XX,"int","boneIdx",(0,oX.ub)(XX,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,oX.B)(XX,"vec3","bone",CX)}\n\t\t\t\t${(0,oX.B)(XX,"vec2","pivot",(0,oX.l)(XX,"vec2","0.0",`${(0,oX.Cb)(XX,"position")}.z`))}\n\t\t\t\t${(0,oX.V)(XX)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${fX}));`:`positionUpdated.yz += ${fX};`}\n\t\t`
    }

    function cX(XX) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,oX.l)(XX,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const dX = {
        x: 0,
        y: 0,
        z: 0,
        Qd(XX, RX) {
          return this.x = XX[RX], this.y = XX[RX + 1], this.z = XX[RX + 2], this
        }
      },
      hX = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (XX, RX) => ({
          ...(0, fX.e)("CAPE"),
          BLOXD_CAPE_BONES: `${XX}`,
          BLOXD_CAPE_MAX_Y: (0, aX.qb)(RX)
        }),
        getUniforms(XX) {
          return (0, nX.b)(function(XX) {
            const RX = [];
            for (let CX = 0; CX < XX; CX++) RX.push({
              name: `skele${CX}`,
              type: "highp vec3"
            });
            return RX
          }(this.skeleLen), "vertex", XX)
        },
        bind(XX) {
          for (let RX = 0; RX < this.skeleLen; RX++) XX.updateVector3(`skele${RX}`, dX.Qd(this.skele, 3 * RX))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(XX, RX) {
          return "vertex" !== XX ? null : {
            CUSTOM_VERTEX_DEFINITIONS: iX(RX),
            CUSTOM_VERTEX_UPDATE_POSITION: LX(RX, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: cX(RX)
          }
        }
      };
    (0, AX.k)(hX)
  },
  40286: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => cX,
      g: () => dX
    });
    var fX = CX(38673),
      aX = CX(38767),
      nX = CX(38676),
      AX = CX(38684);
    const oX = "bloxdTextLodBias",
      iX = [{
        name: oX,
        type: "float"
      }],
      LX = "bloxdTextSample",
      cX = {
        planes: -.5,
        boards: -.5
      },
      dX = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, fX.e)("TEXT_SAMPLER"),
        getUniforms: XX => (0, aX.b)(iX, "fragment", XX),
        bind(XX) {
          XX.updateFloat(oX, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(XX, RX) {
          if ("fragment" !== XX) return null;
          const CX = (0, nX.I)(RX, `vec4 ${LX}(sampler2D s, vec2 uv, float bias)`, `fn ${LX}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            fX = (0, nX.I)(RX, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            aX = `${(0,nX.O)(RX,"vDiffuseUV")} + uvOffset`,
            AX = (0, nX.I)(RX, `${LX}(diffuseSampler, ${aX}, ${(0,nX.wb)(RX,oX)})`, `${LX}(diffuseSampler, diffuseSamplerSampler, ${aX}, ${(0,nX.wb)(RX,oX)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${CX} {\n\t\t\t\t\t${(0,nX.B)(RX,"vec4","texel",fX)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,nX.l)(RX,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,nX.l)(RX,"vec3","0.0")}, ${(0,nX.l)(RX,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, nX.C)(RX)]: `baseColor = ${AX};`
          }
        }
      };
    (0, AX.k)(dX)
  },
  43137: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      CapeMaterialPlugin: () => uX,
      HueTintMaterialPlugin: () => jX,
      LifeformMaterialPlugin: () => SX,
      OverlayMaterialPlugin: () => zX
    });
    var fX = CX(43143),
      aX = CX(39541);
    class nX extends((0, fX.e)(aX.c)) {}(0, fX.f)(aX.c, nX);
    var AX = CX(38779);
    class oX extends((0, fX.e)(AX.f)) {}(0, fX.f)(AX.f, oX);
    var iX = CX(39352);
    class LX extends((0, fX.e)(iX.f)) {}(0, fX.f)(iX.f, LX);
    var cX = CX(38801),
      dX = CX(42231),
      hX = CX(38794);
    class PX extends((0, fX.e)(hX.f)) {
      constructor(XX, RX, CX) {
        super(XX, RX, CX), (0, cX.j)(XX)
      }
      dispose(XX) {
        (0, cX.k)(this._material), super.dispose(XX)
      }
    }(0, fX.f)(hX.f, PX), (0, hX.h)({
      disableUnusedSpecularTerm: fX.b,
      isLightingDisabled: XX => XX instanceof dX.StandardMaterial && XX.disableLighting
    });
    var GX = CX(40286);
    class NX extends((0, fX.e)(GX.g)) {}(0, fX.f)(GX.g, NX);
    var eX = CX(40408),
      bX = CX(38670),
      QX = CX(39659),
      TX = CX(38790);
    class uX extends((0, fX.e)(eX.b)) {}(0, fX.f)(eX.b, uX);
    class jX extends((0, fX.e)(bX.b)) {}(0, fX.f)(bX.b, jX);
    class SX extends((0, fX.e)(QX.n)) {}(0, fX.f)(QX.n, SX);
    class zX extends((0, fX.e)(TX.c)) {}(0, fX.f)(TX.c, zX)
  },
  10063: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX,
      g: () => AX,
      k: () => oX,
      o: () => iX
    });
    var fX = CX(27);
    const aX = "touchSprintChanged";
    let nX = !0;

    function AX() {
      return nX
    }

    function oX(XX) {
      XX !== nX && (nX = XX, fX.j.ed(aX, XX))
    }

    function iX(XX, RX) {
      return null !== XX && null !== RX && XX > RX
    }
  },
  43143: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => YX,
      e: () => TX,
      f: () => gX
    });
    var fX = CX(42231),
      aX = CX(43152),
      nX = CX(43194),
      AX = CX(43158),
      oX = CX(39325),
      iX = CX(39327),
      LX = CX(39335),
      cX = CX(39337),
      dX = CX(38752),
      hX = CX(38715),
      PX = CX(38717),
      GX = CX(43163),
      NX = CX(38684),
      eX = CX(38707),
      bX = CX(38676);

    function QX(XX, RX) {
      return Object.assign((function(XX, CX, fX, aX) {
        return RX(this.featureState, XX, CX, fX, aX)
      }), {
        zd: XX
      })
    }

    function TX(XX) {
      const RX = class extends GX.d {
          constructor(RX, CX) {
            const fX = (0, eX.cb)(RX),
              aX = fX && (0, eX.A)(fX, XX.name);
            for (var nX = arguments.length, AX = new Array(nX > 2 ? nX - 2 : 0), oX = 2; oX < nX; oX++) AX[oX - 2] = arguments[oX];
            super(RX, XX.name, XX.priority, aX ? aX.defines : XX.defines(...AX), !1), this.featureState = void 0, this.featureState = CX, this._pluginManager._addPlugin(this), this._enable(!0), (0, eX.C)(this._material, XX, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return XX.className
          }
          isCompatible(XX) {
            return XX === bX.b.GLSL || XX === bX.b.WGSL
          }
        },
        CX = (0, NX.h)(XX);
      for (const [fX, aX] of Object.entries(NX.b)) {
        const nX = XX[fX];
        if (nX) {
          const XX = CX[fX];
          Object.defineProperty(RX.prototype, aX, {
            value: QX(nX, XX),
            writable: !0,
            configurable: !0
          })
        }
      }
      return RX
    }
    class uX extends(TX(oX.d)) {}
    var jX = CX(41789),
      SX = CX(43169),
      zX = CX(43171);

    function WX(XX, RX, CX) {
      return (0, zX.g)(CX, RX.urls, (() => async function(XX, RX, CX) {
        const {
          width: fX
        } = XX[0].getSize(), aX = XX.map(((XX, CX) => {
          var aX;
          const nX = Math.round(XX.getSize().height / fX),
            AX = null === RX || void 0 === RX ? void 0 : RX[CX];
          return {
            pixels: AX && AX.byteLength === fX * fX * nX * 4 ? AX : null !== (aX = ZX.get(XX.getInternalTexture())) && void 0 !== aX ? aX : XX._readPixelsSync(),
            layers: nX
          }
        })), nX = Math.min(CX.gG().getCaps().texture2DArrayMaxLayerCount, 256), oX = (0, zX.e)(aX, fX, nX).map((XX => {
          let {
            pixels: RX,
            layers: aX
          } = XX;
          return {
            atlas: new SX.b(RX, fX, fX, aX, jX.c.TEXTUREFORMAT_RGBA, CX, !0, !1, AX.d.NEAREST_NEAREST_MIPLINEAR),
            layers: aX
          }
        }));
        return XX.forEach(((XX, RX) => {
          const fX = XX.getInternalTexture();
          ZX.has(fX) || (! function(XX, RX) {
            const CX = RX.createRawTexture(new Uint8Array(4), 1, 1, jX.c.TEXTUREFORMAT_RGBA, !1, !1, AX.d.NEAREST_SAMPLINGMODE);
            XX._hardwareTexture.release(), RX.unbindAllTextures(), CX._swapAndDie(XX, !1)
          }(fX, CX.gG()), ZX.set(fX, aX[RX].pixels))
        })), oX
      }(XX, RX.pixels, CX)))
    }
    const ZX = new WeakMap;
    var JX = CX(39343);
    class pX extends(TX(iX.k)) {
      constructor(XX, RX) {
        super(XX, RX), this.loaded = new Set, this.mirrors = void 0, this.mirrors = RX.textures.map((XX => XX.mirror)), RX.useWebGL2 && !RX.imagesPerAtlas.length && RX.textureAtlases.splice(0, RX.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((XX, RX) => {
          XX.onLoadObservable.add((XX => {
            this.setTextureArrayData(XX, RX).catch((XX => {
              console.error(`Failed to build the texture arrays, at atlas ${RX}`, XX)
            }))
          }))
        })), (0, JX.k)(RX, XX.shaderLanguage)
      }
      async setTextureArrayData(XX, RX) {
        const CX = this.featureState,
          {
            width: fX,
            height: aX
          } = XX.getSize(),
          nX = this._material.shaderLanguage;
        if (!CX.useWebGL2) return void(0, JX.g)(this._material, CX, RX, fX, Math.round(aX / fX), nX);
        if (this.loaded.add(RX), this.loaded.size < this.mirrors.length) return;
        const AX = await WX(this.mirrors, CX.sources, this._material.Bx());
        (0, JX.c)(this._material, CX, AX, fX, nX)
      }
    }
    var BX = CX(43178),
      VX = CX(42279),
      MX = CX(38542),
      UX = CX(43186),
      FX = CX(42393),
      xX = CX(42265),
      yX = CX(43121),
      kX = CX(38984),
      mX = CX(43188);
    class vX extends BX.c {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const KX = {
      Mesh: UX.d,
      TransformNode: yX.b,
      bd: BX.c,
      VertexBuffer: BX.d,
      BoundingInfo: VX.b,
      tG: MX.tG,
      ArenaBuffer: vX,
      SubMesh: xX.b,
      VertexData: FX.b,
      MirroredGeometry: mX.b,
      meshFromArrays: mX.e,
      plainMeshFromArrays: mX.h
    };
    (0, kX.g)(KX);
    var qX = CX(38801);
    class lX extends(TX(cX.g)) {
      constructor(XX, RX) {
        if (super(XX, RX), XX instanceof fX.StandardMaterial && RX.dirLightCount > 0) {
          const RX = XX,
            CX = RX._blockDirtyMechanism;
          RX._blockDirtyMechanism = !0, XX.disableLighting = !0, RX._blockDirtyMechanism = CX;
          const fX = (0, eX.cb)(XX);
          fX && (fX.disableLighting = !0, (0, eX.bb)(fX))
        }(0, qX.j)(XX)
      }
      dispose(XX) {
        (0, qX.k)(this._material), super.dispose(XX)
      }
    }

    function YX(XX, RX) {
      if (!(RX instanceof fX.StandardMaterial) || RX.specularTexture) return;
      const {
        r: CX,
        g: aX,
        b: nX
      } = RX.specularColor;
      0 === CX && 0 === aX && 0 === nX && (XX.SPECULARTERM = !1)
    }(0, cX.d)({
      disableUnusedSpecularTerm: YX
    });
    var DX = CX(38724),
      IX = CX(38996);
    const wX = new RegExp(`^#define ${LX.d}\\s*$`, "m");
    class HX extends(TX(LX.f)) {
      constructor(XX, RX) {
        super(XX, RX), this.vG = !1, RX.ditherOnlyWhileFading && (IX.f.add(XX), this.prewarmDitherTwins(XX))
      }
      prewarmDitherTwins(XX) {
        const RX = new WeakSet;
        XX.onEffectCreatedObservable.add((CX => {
          let {
            effect: fX,
            subMesh: aX
          } = CX;
          if (this.featureState.prewarmingDither || RX.has(fX)) return;
          RX.add(fX);
          const nX = null === aX || void 0 === aX ? void 0 : aX.getMesh();
          nX && !wX.test(fX.defines) && XX.Bx().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(nX) || RX.delete(fX)
          }))
        }))
      }
      prewarmDither(XX) {
        if (this.vG || XX.mp()) return !1;
        const RX = new xX.b(0, 0, 0, 0, 0, XX, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(XX, RX)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== RX.effect
      }
      dispose(XX) {
        this.vG = !0, super.dispose(XX)
      }
    }
    class sX extends(TX(dX.c)) {}
    const OX = new Map;

    function gX(XX, RX) {
      OX.set(XX, RX)
    }
    gX(oX.d, uX), gX(iX.k, pX), gX(LX.f, HX), gX(cX.g, lX), gX(dX.c, sX), (0, hX.c)({
      create: (XX, RX) => {
        const CX = new fX.StandardMaterial(XX.name, RX);
        return (0, DX.r)(XX, CX), CX.detailMap._pluginDefineNames
      },
      write: (XX, RX, CX) => {
        (0, DX.V)(XX.mirror, RX, CX)
      },
      addFeature: (XX, RX, CX) => {
        const fX = OX.get(RX.feature);
        if (!fX) throw new Error(`${RX.feature.name} has no plugin class (registerPluginClass)`);
        new fX(XX.mirror, RX.state, ...CX)
      },
      texture: (XX, RX, CX) => {
        let {
          url: fX,
          noMipmap: aX,
          invertY: nX,
          samplingMode: oX,
          data: iX,
          sets: LX
        } = CX;
        if (!iX) {
          const CX = new AX.d(fX, RX, aX, nX, oX);
          return Object.assign(CX, LX), void(0, PX.A)(XX, CX)
        }
        const cX = {},
          dX = new Promise(((XX, RX) => {
            cX.onLoad = XX, cX.onError = (XX, CX) => {
              RX(new Error(`${iX.context}: ${(null===CX||void 0===CX?void 0:CX.message)||XX||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: hX,
            bytes: GX,
            label: NX
          } = iX,
          eX = {
            noMipmap: aX,
            invertY: !1,
            samplingMode: oX,
            ...cX,
            mimeType: hX,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          bX = new AX.d(null, RX, eX);
        DX.v.set(bX, dX), Object.assign(bX, LX), bX.updateURL(fX, GX);
        const QX = bX.getInternalTexture();
        QX && (QX.label = NX), XX.uvSet = bX.coordinatesIndex, XX.matrix.set((0, DX.R)(bX)), (0, PX.A)(XX, bX)
      },
      cube: (XX, RX, CX) => {
        let {
          rootUrl: fX,
          files: nX,
          noMipmap: oX,
          luminance: iX
        } = CX;
        const {
          samplingMode: LX
        } = XX.sampler, cX = LX === (0, PX.t)(oX) ? null : () => {
          (0, DX.N)(dX, LX)
        }, dX = new aX.b(fX, RX, null, oX, nX, cX, null, (0, PX.s)(iX));
        dX.coordinatesMode = AX.d.SKYBOX_MODE, (0, PX.A)(XX, dX)
      },
      canvas: (XX, RX, CX) => {
        let {
          width: fX,
          height: aX,
          mipmaps: oX,
          samplingMode: iX,
          hasAlpha: LX = !1,
          wrap: cX = AX.d.CLAMP_ADDRESSMODE
        } = CX;
        const dX = new nX.d(RX, {
          width: fX,
          height: aX
        }, XX, oX, iX);
        dX.hasAlpha = LX, dX.wrapU = cX, dX.wrapV = cX;
        const hX = (0, DX.D)(dX);
        return (0, DX.E)(hX, dX), hX
      }
    })
  },
  43188: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => cX,
      e: () => dX,
      h: () => hX
    });
    var fX = CX(43178),
      aX = CX(42042),
      nX = CX(42279),
      AX = CX(42395),
      oX = CX(43186),
      iX = CX(42393),
      LX = CX(38864);
    class cX extends AX.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (XX, RX) => {
          this.releaseUnlessInstanced(RX)
        }, this.onLinked = null
      }
      link(XX) {
        var RX;
        (0, LX.l)(XX), this.model = XX, null === (RX = this.onLinked) || void 0 === RX || RX.call(this, XX)
      }
      relink() {
        this.release();
        const XX = [];
        for (const aX of Object.values(this._vertexBuffers))
          if (!aX.getIsInstanced()) {
            const {
              byteOffset: RX,
              byteStride: CX,
              type: fX,
              normalized: nX
            } = aX;
            XX.push({
              kind: aX.getKind(),
              data: aX.getData(),
              offset: RX,
              stride: CX,
              components: aX.getSize(),
              glType: fX,
              isNormalized: nX
            })
          } const RX = this._indices.length ? this._indices : null,
          {
            minimum: CX,
            maximum: fX
          } = this.extend;
        this.link(new LX.e(XX, RX, this.getTotalVertices(), new Float64Array(CX.CaX()), new Float64Array(fX.CaX())))
      }
      copy(XX) {
        if (!this.model) return super.copy(XX);
        const RX = new cX(XX, this.Bx()),
          CX = this.laX(void 0, !0);
        CX && RX.setIndices(CX);
        let AX = !1;
        for (const nX in this._vertexBuffers) {
          const XX = this._vertexBuffers[nX],
            CX = XX.getData();
          if (!CX) continue;
          const oX = XX.getSize(),
            {
              type: iX,
              byteOffset: LX,
              byteStride: cX,
              normalized: dX
            } = XX;
          AX ||= XX.isUpdatable();
          const hX = XX.getIsInstanced() ? (CX instanceof Array ? 4 * CX.length : CX.byteLength) / cX : this.getTotalVertices(),
            PX = (0, aX.s)(CX, oX, iX, LX, cX, hX, !0),
            GX = {
              updatable: XX.isUpdatable(),
              stride: oX,
              type: iX,
              normalized: dX,
              takeBufferOwnership: !0,
              instanced: XX.getIsInstanced()
            };
          RX.setVerticesBuffer(new fX.d(this.gG(), PX, nX, GX), hX)
        }
        return RX._updatable = AX, RX._boundingInfo = new nX.b(this.extend.minimum, this.extend.maximum), RX.relink(), RX
      }
      static mergeMeshes(XX, RX, CX, fX, aX, nX) {
        const iX = XX[0].Bx(),
          LX = new oX.d(XX[0].name + "_merged", iX),
          dX = new cX(AX.d.RandomId(), iX, void 0, !1, LX);
        try {
          if (!oX.d.MergeMeshes(XX, RX, CX, LX, aX, nX)) return LX.dispose(), null
        } catch (hX) {
          throw LX.dispose(), hX
        }
        return dX.relink(), LX
      }
      removeVerticesData(XX) {
        this.releaseUnlessInstanced(XX), super.removeVerticesData(XX)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(XX) {
        var RX;
        XX && null !== (RX = this.getVertexBuffer(XX)) && void 0 !== RX && RX.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, LX.u)(this.model), this.model = null)
      }
    }

    function dX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new oX.d(XX, CX);
      const aX = (0, LX.h)(RX),
        {
          positions: nX,
          normals: dX,
          uvs: hX,
          indices: PX,
          named: GX = {}
        } = RX,
        NX = new iX.b;
      NX.positions = nX, NX.normals = null !== dX && void 0 !== dX ? dX : null, NX.uvs = null !== hX && void 0 !== hX ? hX : null, NX.indices = PX;
      const eX = new cX(AX.d.RandomId(), CX, NX, !1, fX);
      for (const {
          kind: AX,
          components: oX
        }
        of aX.vertexAttributes) AX in GX && fX.setVerticesData(AX, GX[AX], !1, oX);
      return eX.link(aX), fX
    }

    function hX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const aX = new oX.d(XX, CX),
        {
          positions: nX,
          normals: AX,
          uvs: LX,
          indices: cX
        } = RX;
      return Object.assign(new iX.b, {
        positions: nX,
        normals: AX,
        uvs: LX,
        indices: cX
      }).applyToMesh(aX, fX), aX
    }
  },
  43171: (XX, RX, CX) => {
    function fX(XX, RX, CX) {
      const fX = RX * RX * 4,
        aX = XX[0].layers,
        nX = aX * (XX.length - 1) + XX[XX.length - 1].layers,
        AX = new Uint8Array(nX * fX);
      XX.forEach(((RX, CX) => {
        const nX = CX + 1 < XX.length ? Math.min(RX.layers, aX) : RX.layers;
        AX.set(new Uint8Array(RX.pixels.buffer, RX.pixels.byteOffset, nX * fX), CX * aX * fX)
      }));
      const oX = Math.max(1, Math.min(nX, CX || nX));
      if (oX === nX) return [{
        pixels: AX,
        layers: nX
      }];
      const iX = [];
      for (let LX = 0; LX < nX; LX += oX) {
        const XX = Math.min(nX, LX + oX);
        iX.push({
          pixels: AX.slice(LX * fX, XX * fX),
          layers: XX - LX
        })
      }
      return iX
    }
    CX.d(RX, {
      e: () => fX,
      g: () => nX
    });
    const aX = new WeakMap;

    function nX(XX, RX, CX) {
      var fX, nX;
      const AX = null !== (fX = aX.get(XX)) && void 0 !== fX ? fX : new Map;
      aX.set(XX, AX);
      const oX = null !== (nX = AX.get(RX[0])) && void 0 !== nX ? nX : [];
      AX.set(RX[0], oX);
      const iX = oX.find((XX => XX.urls.length === RX.length && XX.urls.every(((XX, CX) => XX === RX[CX]))));
      if (iX) return iX.built;
      const LX = {
        urls: [...RX],
        built: CX()
      };
      return oX.push(LX), LX.built.catch((() => {
        oX.splice(oX.indexOf(LX), 1)
      })), LX.built
    }
  },
  5681: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX,
      c: () => hX,
      f: () => iX,
      j: () => GX,
      n: () => LX,
      o: () => PX
    });
    var fX = CX(5686),
      aX = CX(5691);
    const nX = !1,
      AX = fX.k.map((XX => {
        const RX = [];
        for (let nX = 1; nX <= XX.reach; nX++) RX.push(aX.k[(0, fX.g)(XX.source, nX)].id);
        const CX = "water" === XX.family;
        return Object.freeze({
          name: XX.kind,
          family: XX.family,
          reach: XX.reach,
          stepTicks: CX ? 5 : 10,
          slopeDistance: CX ? 4 : 2,
          sourceId: aX.k[XX.source].id,
          fallingId: aX.k[(0, fX.d)(XX.source)].id,
          flowingIds: Object.freeze(RX),
          makesSources: CX,
          stillId: aX.k[XX.still].id
        })
      })),
      oX = new Map;
    for (const NX of AX) oX.set(NX.sourceId, Object.freeze({
      kind: NX,
      state: "source",
      distance: 0
    })), oX.set(NX.fallingId, Object.freeze({
      kind: NX,
      state: "falling",
      distance: 0
    })), NX.flowingIds.forEach(((XX, RX) => {
      oX.set(XX, Object.freeze({
        kind: NX,
        state: "flowing",
        distance: RX + 1
      }))
    }));

    function iX(XX) {
      return AX.find((RX => RX.name === XX))
    }

    function LX(XX) {
      return null === XX ? void 0 : oX.get(XX)
    }
    const cX = new Uint8Array(65536);
    for (const [NX, eX] of oX) cX[NX] = "source" === eX.state ? 1 : 2;
    const dX = new Map;
    for (const NX of AX) dX.set(NX.stillId, NX.family);

    function hX(XX) {
      var RX, CX;
      return null !== (RX = null === (CX = LX(XX)) || void 0 === CX ? void 0 : CX.kind.family) && void 0 !== RX ? RX : PX(XX)
    }

    function PX(XX) {
      var RX;
      return null === XX ? null : null !== (RX = dX.get(XX)) && void 0 !== RX ? RX : null
    }
    aX.k.Obsidian.id, aX.k["Messy Stone"].id;

    function GX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let XX = 0;
        for (const RX of AX) XX = Math.max(XX, RX.stillId, RX.sourceId, RX.fallingId, ...RX.flowingIds);
        return XX
      }() + 1;
      const RX = new Uint8Array(XX);
      for (const CX of AX) {
        const fX = ("water" === CX.family ? 1 : 2) << 4;
        for (const aX of [CX.stillId, CX.sourceId, CX.fallingId, ...CX.flowingIds]) aX < XX && (RX[aX] = fX)
      }
      return RX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);