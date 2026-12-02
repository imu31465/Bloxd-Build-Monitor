export const id = 182;
export const ids = [182];
export const modules = {
  44221: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => kV,
      i: () => jV,
      k: () => cV,
      m: () => ZV,
      q: () => bV
    });
    var tV = PV(1379),
      pV = PV(3413),
      fV = PV(40042),
      IV = PV(40421);
    class SV {
      constructor(VV, XV) {
        this.pose = VV, this.nodes = void 0, this.nodes = VV.boneNames.map((VV => XV.get(VV)))
      }
      write(VV) {
        this.pose.pose(VV), (0, IV.t)(this.pose, this.nodes)
      }
    }

    function gV(VV) {
      VV.unfreezeWorldMatrix();
      for (const XV of VV.getChildren()) gV(XV)
    }
    async function jV(VV, XV, PV, tV) {
      let {
        keepTransforms: pV,
        backFaceCulling: IV
      } = tV;
      const SV = await (0, fV.j)(XV, VV),
        jV = (0, fV.e)(null !== PV && void 0 !== PV ? PV : XV, VV, void 0, IV);
      (0, fV.l)(SV, jV, {
        keepTransforms: pV,
        backFaceCulling: IV,
        onProcessedMesh: XV => {
          VV.YfV(XV, !1), XV.isVisible = !1
        }
      });
      for (const fV of SV.rootNodes) gV(fV);
      return SV
    }

    function ZV(VV, XV) {
      for (const PV of [VV, ...VV.getChildMeshes()]) "isVisible" in PV && (PV.isVisible = XV)
    }

    function cV(VV) {
      const XV = new Map;
      for (const PV of VV.getNodes()) XV.set(PV.name, PV);
      return XV
    }

    function bV(VV, XV, PV, tV) {
      ZV(VV, !0), (0, fV.s)(VV, XV.overlayColour), PV.attachTransformNode(VV, tV, PV.getNamedNode(tV, XV.destNode))
    }
    class kV {
      constructor(VV, XV, PV) {
        this.RT = VV, this.thinInstMgr = XV, this.ZN = PV, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(VV, XV, PV) {
        const tV = (0, fV.h)(VV, XV);
        return tV in this.modelCache || (this.modelCache[tV] = (async () => {
          try {
            const tV = cV(await jV(this.RT, VV, XV, {
                keepTransforms: void 0 !== PV,
                backFaceCulling: !1
              })),
              pV = void 0 === PV ? null : (0, IV.m)(PV, (VV => {
                const XV = tV.get(VV);
                return XV ? (0, IV.i)(XV) : null
              }));
            return {
              nodesByName: tV,
              bones: null === pV ? null : new SV(pV, tV)
            }
          } catch (pV) {
            throw delete this.modelCache[tV], console.error(`Failed to load preview attachment ${tV}:`, pV), pV
          }
        })()), this.modelCache[tV]
      }
      async update(VV, XV) {
        var PV;
        const {
          thinInstMgr: fV,
          ZN: IV
        } = this;
        this.cosmeticNames[VV] = XV;
        const SV = this.attachmentsByType[VV];
        if (SV)
          for (const {
              mesh: pV,
              destNode: jV,
              bones: cV
            }
            of SV) {
            null !== cV && (0, tV.gb)(this.shownBones, cV), ZV(pV, !1);
            const VV = fV.getNamedNode(IV, jV);
            fV.detachTransformNodeIfFound(pV, IV, VV)
          }
        this.attachmentsByType[VV] = [];
        const gV = (0, pV.o)(VV, XV);
        if (null !== gV && void 0 !== gV && null !== (PV = gV.attachments) && void 0 !== PV && PV.length)
          for (const tV of gV.attachments) {
            let PV;
            try {
              PV = await this.loadModel(tV.modelGlb, tV.texture, tV.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[VV] !== XV) return;
            const pV = PV.nodesByName.get(tV.modelNode);
            pV ? (bV(pV, tV, fV, IV), this.attachmentsByType[VV].push({
              mesh: pV,
              destNode: tV.destNode,
              bones: PV.bones
            }), null !== PV.bones && this.shownBones.push(PV.bones)) : console.error(`Preview attachment node ${tV.modelNode} not found in ${tV.modelGlb}`)
          }
      }
      writePoses(VV) {
        for (const XV of this.shownBones) XV.write(VV)
      }
    }
  },
  44177: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      openMobLineupPreview: () => RV,
      openMobPreview: () => NV,
      openPetPreview: () => MV
    });
    var tV = PV(43156),
      pV = PV(43428),
      fV = PV(44186),
      IV = PV(40082),
      SV = PV(39964),
      gV = PV(43570),
      jV = PV(44214),
      ZV = PV(41402),
      cV = PV(40038),
      bV = PV(40021),
      kV = PV(39958),
      LV = PV(41293),
      TV = PV(41285),
      wV = PV(40993),
      nV = PV(40042),
      eV = PV(2718),
      sV = PV(44221),
      YV = PV(3413);
    const UV = new Map;

    function CV(VV, XV) {
      const PV = function(VV) {
        return VV.flatMap((VV => {
          var XV;
          let [PV, tV] = VV;
          const pV = void 0 === tV || null === (XV = (0, YV.o)(PV, tV)) || void 0 === XV ? void 0 : XV.attachments;
          return null !== pV && void 0 !== pV ? pV : []
        }))
      }(XV).map((XV => function(VV, XV) {
        let {
          modelGlb: PV,
          texture: tV,
          animation: pV
        } = XV;
        const fV = void 0 !== pV,
          IV = `${(0,nV.h)(PV,tV)}|${fV}`;
        let SV = UV.get(IV);
        return SV || (SV = (0, sV.i)(VV, PV, tV, {
          keepTransforms: fV,
          backFaceCulling: !1
        }).then(sV.k, (VV => {
          throw UV.delete(IV), VV
        })), UV.set(IV, SV)), SV
      }(VV, XV).then((VV => ({
        attachment: XV,
        nodes: VV
      })), (VV => (console.error(`Mob preview: could not load ${XV.modelGlb}`, VV), null)))));
      return Promise.all(PV).then((VV => VV.filter((VV => null !== VV))))
    }
    var lV = PV(41044),
      EV = PV(41014),
      OV = PV(40676),
      FV = PV(40504);
    PV(44225), PV(43797), PV(44230);
    const KV = 22,
      rV = 13,
      WV = Math.PI - Math.PI / 16,
      dV = 6,
      aV = Math.PI / 4;
    let iV = null;
    const zV = {},
      uV = new Map;

    function vV() {
      if (null !== iV) return iV;
      const VV = document.createElement("canvas");
      VV.classList.add("MobPreviewCanvas");
      const XV = new tV.d(VV, !0, {
        preserveDrawingBuffer: !0
      });
      XV.UfV = (0, eV.f)().Fc.engine.UfV;
      const PV = new pV.c(XV);
      PV.clearColor = new IV.c(0, 0, 0, 0), PV.ambientColor = new IV.Color3(1, 1, 1);
      const jV = new fV.c("gn", Math.PI / 2, Math.PI / 2, KV, SV.hL.Zero(), PV),
        ZV = new gV.c("light", new SV.hL(-.1, 1, -.3), PV);
      return ZV.diffuse = new IV.Color3(1, 1, 1), ZV.specular = new IV.Color3(1, 1, 1), ZV.groundColor = new IV.Color3(.5, .5, .5), iV = {
        engine: XV,
        RT: PV,
        canvas: VV,
        camera: jV
      }, iV
    }

    function DV(VV) {
      return zV[VV] ??= (0, wV.t)(VV, vV().RT, !0).catch((XV => {
        throw delete zV[VV], XV
      })), zV[VV]
    }

    function BV(VV) {
      let XV = uV.get(VV);
      return XV || (XV = OV.x[VV].loadModel(vV().RT, !1).then((VV => (VV.bC(!1), VV)), (XV => {
        throw uV.delete(VV), XV
      })), uV.set(VV, XV)), XV
    }

    function QV() {
      return 2 * KV * Math.tan(vV().camera.fov / 2)
    }

    function oV(VV) {
      var XV, PV, tV;
      let {
        mobType: pV,
        variation: fV,
        animation: IV
      } = VV, gV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, YV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const UV = null !== (XV = null === gV || void 0 === gV ? void 0 : gV.size) && void 0 !== XV ? XV : 1,
        KV = null !== (PV = null === gV || void 0 === gV ? void 0 : gV.cosmetics) && void 0 !== PV ? PV : [],
        dV = null !== (tV = null === gV || void 0 === gV ? void 0 : gV.OE) && void 0 !== tV ? tV : null;
      let aV = !1,
        iV = null,
        zV = null;
      const {
        engine: uV,
        RT: oV
      } = vV(), hV = oV.onBeforeRenderObservable.add((() => {
        var VV;
        null === (VV = zV) || void 0 === VV || VV.render(uV.getDeltaTime())
      })), qV = null === dV ? null : BV(dV).catch((VV => (console.error(`Mob preview: could not load ${dV}`, VV), null)));
      return Promise.all([DV(pV), qV, CV(vV().RT, KV)]).then((VV => {
        var XV, PV, tV, CV;
        let [uV, DV, BV] = VV;
        if (aV) return;
        const oV = (0, eV.f)().Fc.pN,
          {
            hitBoxDimensions: hV
          } = (0, ZV.c)(pV),
          qV = rV / Math.max(hV.height, hV.width);
        if (iV = (0, wV.l)(pV, qV * UV, !0, !0), oV.setPosition(iV, YV, -hV.height * qV / 2 + (null !== (XV = null === gV || void 0 === gV ? void 0 : gV.lift) && void 0 !== XV ? XV : 0) * QV(), 0), oV.setRotationEulerY(iV, WV), uV.meshApi instanceof EV.b && KV.length > 0) {
          for (const [VV, XV] of KV) uV.meshApi.updatePlayerCosmetic(null, iV, VV, XV, !0);
          ! function(VV, XV) {
            const PV = (0, eV.f)().Fc.pN;
            for (const {
                attachment: fV,
                nodes: IV
              }
              of VV) {
              const VV = IV.get(fV.modelNode);
              if (!VV) {
                console.error(`Mob preview: attachment node ${fV.modelNode} not found in ${fV.modelGlb}`);
                continue
              }
              let SV = null;
              try {
                SV = (0, nV.b)(VV, `${VV.name}Worn`), (0, sV.q)(SV, fV, PV, XV)
              } catch (pV) {
                var tV;
                console.error(`Mob preview: could not wear ${fV.modelNode} of ${fV.modelGlb}`, pV), null === (tV = SV) || void 0 === tV || tV.dispose()
              }
            }
          }(BV, iV)
        } else uV.meshApi.updateVariation(iV, pV, null !== fV && void 0 !== fV ? fV : "default");
        null !== dV && null !== DV && function(VV, XV, PV, tV) {
          var pV;
          const fV = OV.x[VV],
            IV = (0, LV.j)();
          (0, LV.d)(fV, null === (pV = (0, lV.e)(PV).meshMetadata.heldItemPositionParams) || void 0 === pV ? void 0 : pV.itemOffset, IV);
          const gV = FV.d * IV.Ec.y,
            ZV = IV.usesQuaternion ? IV.quaternion : SV.Quaternion.FromEulerVector(IV.rotation),
            cV = new jV.c(`${XV.name}Hand`, vV().RT);
          cV.position.oB((0, TV.c)(IV.position, ZV, gV, fV.heldModelOffsetY())), cV.rotationQuaternion = ZV, cV.Ec.set(IV.Ec.x, gV, IV.Ec.z), XV.clone(`${XV.name}Held`, cV).bC(!0);
          const bV = (0, eV.f)().Fc.pN;
          bV.attachTransformNode(cV, tV, bV.getNamedNode(tV, "ArmRightMesh"))
        }(dV, DV, pV, iV), oV.set(iV, "aOpacity", 1);
        const GV = null !== (PV = (0, lV.e)(pV).meshMetadata.lifeformTypeForModelOverride) && void 0 !== PV ? PV : pV;
        zV = new kV.AnimatorState, zV.thinInstMgr = oV, zV.ZN = iV, zV.DpV = oV.xpV(iV, 0), zV.modelLifeformType = GV, zV.nodeNameAliases = null !== (tV = null === (CV = (0, cV.c)(GV)) || void 0 === CV ? void 0 : CV.nodeNameAliases) && void 0 !== tV ? tV : null, zV.startAnimation(IV, bV.g.Movement)
      })).catch((VV => {
        console.error(`Mob preview: could not load ${pV}`, VV)
      })), () => {
        aV = !0, oV.onBeforeRenderObservable.remove(hV), null !== iV && (0, eV.f)().Fc.pN.delete(iV)
      }
    }

    function hV(VV, XV) {
      return oV({
        mobType: "NPC",
        variation: null,
        animation: VV.animation
      }, VV, XV)
    }

    function qV(VV) {
      let {
        mobType: XV,
        variation: PV,
        metaInfo: tV,
        tamed: pV
      } = VV, fV = !1, IV = null, SV = 0;
      const gV = (0, eV.f)(),
        jV = gV.Fc.pN,
        ZV = VV => {
          SV += aV * (VV / 1e3) % (2 * Math.PI), jV.setRotationEulerY(IV, SV)
        };
      return DV(XV).then((VV => {
        if (fV) return;
        IV = (0, wV.l)(XV, dV, !0, !0), jV.setPosition(IV, 0, -dV, 0), VV.meshApi.updateVariation(IV, XV, PV);
        const SV = {
          wool: "Sheared" !== tV,
          saddle: "Saddled" === tV,
          antlers: "Antlers" === tV,
          collar: pV
        };
        for (const [XV, PV] of Object.entries(SV)) jV.hasGroup(IV, XV) && VV.meshApi.setMeshGroupVisibility(IV, XV, PV);
        jV.set(IV, "aOpacity", 1), gV.on("renderTickBegin", ZV)
      })).catch((VV => {
        console.error(`Pet preview: could not load ${XV}`, VV)
      })), () => {
        fV = !0, gV.off("renderTickBegin", ZV), null !== IV && jV.delete(IV)
      }
    }
    class GV {
      constructor(VV, XV) {
        this.place = XV, this.remove = null;
        const {
          engine: PV,
          RT: tV,
          canvas: pV
        } = vV();
        VV.appendChild(pV), PV.resize(), PV.runRenderLoop((() => {
          tV.render()
        }))
      }
      show(VV) {
        var XV;
        null === (XV = this.remove) || void 0 === XV || XV.call(this), this.remove = this.place(VV)
      }
      resize(VV, XV) {
        const {
          engine: PV,
          canvas: tV
        } = vV();
        tV.width = VV, tV.height = XV, PV.resize()
      }
      close() {
        var VV;
        vV().engine.stopRenderLoop(), null === (VV = this.remove) || void 0 === VV || VV.call(this), this.remove = null
      }
    }
    class JV {
      constructor(VV) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new GV(VV, (() => () => {}))
      }
      show(VV) {
        VV.figures !== this.view.figures && this.preload(VV.figures), this.view = VV, this.place()
      }
      resize(VV, XV) {
        this.preview.resize(VV, XV), this.aspect = VV / XV, this.place()
      }
      close() {
        this.preview.close();
        for (const VV of this.placed) null === VV || void 0 === VV || VV.remove();
        this.placed = []
      }
      preload(VV) {
        const XV = () => {};
        DV("NPC").catch(XV);
        for (const {
            OE: PV,
            cosmetics: tV
          }
          of VV) null !== PV && BV(PV).catch(XV), CV(vV().RT, tV).catch(XV)
      }
      place() {
        const {
          figures: VV,
          shown: XV
        } = this.view, PV = VV.map(((PV, tV) => {
          var pV;
          const fV = null !== (pV = this.placed[tV]) && void 0 !== pV ? pV : null;
          if (!XV[tV]) return null === fV || void 0 === fV || fV.remove(), null;
          const IV = (SV = (tV + .5) / VV.length, gV = this.aspect, (.5 - SV) * QV() * gV);
          var SV, gV;
          return null !== fV && fV.figure === PV && fV.x === IV ? fV : (null === fV || void 0 === fV || fV.remove(), {
            figure: PV,
            x: IV,
            remove: hV(PV, IV)
          })
        }));
        for (const tV of this.placed.slice(VV.length)) null === tV || void 0 === tV || tV.remove();
        this.placed = PV
      }
    }

    function NV(VV) {
      return new GV(VV, oV)
    }

    function RV(VV) {
      return new JV(VV)
    }

    function MV(VV) {
      return new GV(VV, qV)
    }
  },
  41765: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => bV
    });
    var tV = PV(40095),
      pV = PV(40211),
      fV = PV(40197),
      IV = PV(40112),
      SV = PV(40098);

    function gV(VV) {
      return `\n\t\t\t\t${(0,SV.y)(VV,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, SV.C)(VV, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, SV.C)(VV, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, SV.n)(VV, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function jV(VV, XV) {
      let PV = (0, SV.Fb)(VV, "skele" + (XV - 1));
      for (let pV = XV - 2; pV >= 0; pV--) PV = (0, SV.vb)(VV, `boneIdx == ${pV}`, (0, SV.Fb)(VV, `skele${pV}`), PV);
      const tV = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,SV.C)(VV,"int","boneIdx",(0,SV.Ab)(VV,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,SV.C)(VV,"vec3","bone",PV)}\n\t\t\t\t${(0,SV.C)(VV,"vec2","pivot",(0,SV.n)(VV,"vec2","0.0",`${(0,SV.Ob)(VV,"position")}.z`))}\n\t\t\t\t${(0,SV.db)(VV)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${tV}));`:`positionUpdated.yz += ${tV};`}\n\t\t`
    }

    function ZV(VV) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,SV.n)(VV,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const cV = {
        x: 0,
        y: 0,
        z: 0,
        Xc(VV, XV) {
          return this.x = VV[XV], this.y = VV[XV + 1], this.z = VV[XV + 2], this
        }
      },
      bV = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (VV, XV) => ({
          ...(0, tV.e)("CAPE"),
          BLOXD_CAPE_BONES: `${VV}`,
          BLOXD_CAPE_MAX_Y: (0, pV.yb)(XV)
        }),
        getUniforms(VV) {
          return (0, fV.e)(function(VV) {
            const XV = [];
            for (let PV = 0; PV < VV; PV++) XV.push({
              name: `skele${PV}`,
              type: "highp vec3"
            });
            return XV
          }(this.skeleLen), "vertex", VV)
        },
        bind(VV) {
          for (let XV = 0; XV < this.skeleLen; XV++) VV.updateVector3(`skele${XV}`, cV.Xc(this.skele, 3 * XV))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(VV, XV) {
          return "vertex" !== VV ? null : {
            CUSTOM_VERTEX_DEFINITIONS: gV(XV),
            CUSTOM_VERTEX_UPDATE_POSITION: jV(XV, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: ZV(XV)
          }
        }
      };
    (0, IV.l)(bV)
  },
  41678: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV,
      c: () => cV
    });
    var tV = PV(40095),
      pV = PV(40197),
      fV = PV(40098),
      IV = PV(40112);
    const SV = "bloxdTextLodBias",
      gV = [{
        name: SV,
        type: "float"
      }],
      jV = "bloxdTextSample",
      ZV = {
        planes: -.5,
        boards: -.5
      },
      cV = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, tV.e)("TEXT_SAMPLER"),
        getUniforms: VV => (0, pV.e)(gV, "fragment", VV),
        bind(VV) {
          VV.updateFloat(SV, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(VV, XV) {
          if ("fragment" !== VV) return null;
          const PV = (0, fV.J)(XV, `vec4 ${jV}(sampler2D s, vec2 uv, float bias)`, `fn ${jV}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            tV = (0, fV.J)(XV, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            pV = `${(0,fV.U)(XV,"vDiffuseUV")} + uvOffset`,
            IV = (0, fV.J)(XV, `${jV}(diffuseSampler, ${pV}, ${(0,fV.Fb)(XV,SV)})`, `${jV}(diffuseSampler, diffuseSamplerSampler, ${pV}, ${(0,fV.Fb)(XV,SV)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${PV} {\n\t\t\t\t\t${(0,fV.C)(XV,"vec4","texel",tV)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,fV.n)(XV,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,fV.n)(XV,"vec3","0.0")}, ${(0,fV.n)(XV,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, fV.E)(XV)]: `baseColor = ${IV};`
          }
        }
      };
    (0, IV.l)(cV)
  },
  44230: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      CapeMaterialPlugin: () => YV,
      HueTintMaterialPlugin: () => UV,
      LifeformMaterialPlugin: () => CV,
      OverlayMaterialPlugin: () => lV
    });
    var tV = PV(44234),
      pV = PV(40910);
    class fV extends((0, tV.g)(pV.c)) {}(0, tV.k)(pV.c, fV);
    var IV = PV(40202);
    class SV extends((0, tV.g)(IV.f)) {}(0, tV.k)(IV.f, SV);
    var gV = PV(40727);
    class jV extends((0, tV.g)(gV.g)) {}(0, tV.k)(gV.g, jV);
    var ZV = PV(40225),
      cV = PV(43591),
      bV = PV(40220);
    class kV extends((0, tV.g)(bV.f)) {
      constructor(VV, XV, PV) {
        super(VV, XV, PV), (0, ZV.m)(VV)
      }
      dispose(VV) {
        (0, ZV.n)(this._material), super.dispose(VV)
      }
    }(0, tV.k)(bV.f, kV), (0, bV.i)({
      disableUnusedSpecularTerm: tV.e,
      isLightingDisabled: VV => VV instanceof cV.StandardMaterial && VV.disableLighting
    });
    var LV = PV(41678);
    class TV extends((0, tV.g)(LV.c)) {}(0, tV.k)(LV.c, TV);
    var wV = PV(41765),
      nV = PV(40091),
      eV = PV(41029),
      sV = PV(40215);
    class YV extends((0, tV.g)(wV.b)) {}(0, tV.k)(wV.b, YV);
    class UV extends((0, tV.g)(nV.d)) {}(0, tV.k)(nV.d, UV);
    class CV extends((0, tV.g)(eV.r)) {}(0, tV.k)(eV.r, CV);
    class lV extends((0, tV.g)(sV.d)) {}(0, tV.k)(sV.d, lV)
  },
  10624: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      i: () => IV,
      m: () => SV,
      n: () => gV
    });
    var tV = PV(32);
    const pV = "touchSprintChanged";
    let fV = !0;

    function IV() {
      return fV
    }

    function SV(VV) {
      VV !== fV && (fV = VV, tV.j.mZ(pV, VV))
    }

    function gV(VV, XV) {
      return null !== VV && null !== XV && VV > XV
    }
  },
  44234: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => qV,
      g: () => sV,
      k: () => yV
    });
    var tV = PV(43591),
      pV = PV(44238),
      fV = PV(44273),
      IV = PV(44241),
      SV = PV(40701),
      gV = PV(40708),
      jV = PV(40712),
      ZV = PV(40721),
      cV = PV(40183),
      bV = PV(40141),
      kV = PV(40148),
      LV = PV(44245),
      TV = PV(40112),
      wV = PV(40125),
      nV = PV(40098);

    function eV(VV, XV) {
      return Object.assign((function(VV, PV, tV, pV) {
        return XV(this.featureState, VV, PV, tV, pV)
      }), {
        Sc: VV
      })
    }

    function sV(VV) {
      const XV = class extends LV.e {
          constructor(XV, PV) {
            const tV = (0, wV.eb)(XV),
              pV = tV && (0, wV.u)(tV, VV.name);
            for (var fV = arguments.length, IV = new Array(fV > 2 ? fV - 2 : 0), SV = 2; SV < fV; SV++) IV[SV - 2] = arguments[SV];
            super(XV, VV.name, VV.priority, pV ? pV.defines : VV.defines(...IV), !1), this.featureState = void 0, this.featureState = PV, this._pluginManager._addPlugin(this), this._enable(!0), (0, wV.w)(this._material, VV, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return VV.className
          }
          isCompatible(VV) {
            return VV === nV.d.GLSL || VV === nV.d.WGSL
          }
        },
        PV = (0, TV.g)(VV);
      for (const [tV, pV] of Object.entries(TV.e)) {
        const fV = VV[tV];
        if (fV) {
          const VV = PV[tV];
          Object.defineProperty(XV.prototype, pV, {
            value: eV(fV, VV),
            writable: !0,
            configurable: !0
          })
        }
      }
      return XV
    }
    class YV extends(sV(SV.d)) {}
    var UV = PV(43156),
      CV = PV(44247),
      lV = PV(44253);

    function EV(VV, XV, PV) {
      return (0, lV.e)(PV, XV.urls, (() => async function(VV, XV, PV) {
        const {
          width: tV
        } = VV[0].getSize(), pV = VV.map(((VV, PV) => {
          var pV;
          const fV = Math.round(VV.getSize().height / tV),
            IV = null === XV || void 0 === XV ? void 0 : XV[PV];
          return {
            pixels: IV && IV.byteLength === tV * tV * fV * 4 ? IV : null !== (pV = OV.get(VV.getInternalTexture())) && void 0 !== pV ? pV : VV._readPixelsSync(),
            layers: fV
          }
        })), fV = Math.min(PV.QL().getCaps().texture2DArrayMaxLayerCount, 256), SV = (0, lV.b)(pV, tV, fV).map((VV => {
          let {
            pixels: XV,
            layers: pV
          } = VV;
          return {
            atlas: new CV.b(XV, tV, tV, pV, UV.d.TEXTUREFORMAT_RGBA, PV, !0, !1, IV.b.NEAREST_NEAREST_MIPLINEAR),
            layers: pV
          }
        }));
        return VV.forEach(((VV, XV) => {
          const tV = VV.getInternalTexture();
          OV.has(tV) || (! function(VV, XV) {
            const PV = XV.createRawTexture(new Uint8Array(4), 1, 1, UV.d.TEXTUREFORMAT_RGBA, !1, !1, IV.b.NEAREST_SAMPLINGMODE);
            VV._hardwareTexture.release(), XV.unbindAllTextures(), PV._swapAndDie(VV, !1)
          }(tV, PV.QL()), OV.set(tV, pV[XV].pixels))
        })), SV
      }(VV, XV.pixels, PV)))
    }
    const OV = new WeakMap;
    var FV = PV(40723);
    class KV extends(sV(gV.e)) {
      constructor(VV, XV) {
        super(VV, XV), this.loaded = new Set, this.mirrors = void 0, this.mirrors = XV.textures.map((VV => VV.mirror)), XV.useWebGL2 && !XV.imagesPerAtlas.length && XV.textureAtlases.splice(0, XV.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((VV, XV) => {
          VV.onLoadObservable.add((VV => {
            this.setTextureArrayData(VV, XV).catch((VV => {
              console.error(`Failed to build the texture arrays, at atlas ${XV}`, VV)
            }))
          }))
        })), (0, FV.i)(XV, VV.shaderLanguage)
      }
      async setTextureArrayData(VV, XV) {
        const PV = this.featureState,
          {
            width: tV,
            height: pV
          } = VV.getSize(),
          fV = this._material.shaderLanguage;
        if (!PV.useWebGL2) return void(0, FV.e)(this._material, PV, XV, tV, Math.round(pV / tV), fV);
        if (this.loaded.add(XV), this.loaded.size < this.mirrors.length) return;
        const IV = await EV(this.mirrors, PV.sources, this._material.xJ());
        (0, FV.b)(this._material, PV, IV, tV, fV)
      }
    }
    var rV = PV(44255),
      WV = PV(43635),
      dV = PV(39964),
      aV = PV(44257),
      iV = PV(43730),
      zV = PV(43622),
      uV = PV(44214),
      vV = PV(40394),
      DV = PV(44264);
    class BV extends rV.d {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const QV = {
      Mesh: aV.d,
      TransformNode: uV.c,
      Vc: rV.d,
      VertexBuffer: rV.e,
      BoundingInfo: WV.e,
      hL: dV.hL,
      ArenaBuffer: BV,
      SubMesh: zV.e,
      VertexData: iV.c,
      MirroredGeometry: DV.e,
      meshFromArrays: DV.h,
      plainMeshFromArrays: DV.k
    };
    (0, vV.c)(QV);
    var oV = PV(40225);
    class hV extends(sV(ZV.h)) {
      constructor(VV, XV) {
        if (super(VV, XV), VV instanceof tV.StandardMaterial && XV.dirLightCount > 0) {
          const XV = VV,
            PV = XV._blockDirtyMechanism;
          XV._blockDirtyMechanism = !0, VV.disableLighting = !0, XV._blockDirtyMechanism = PV;
          const tV = (0, wV.eb)(VV);
          tV && (tV.disableLighting = !0, (0, wV.db)(tV))
        }(0, oV.m)(VV)
      }
      dispose(VV) {
        (0, oV.n)(this._material), super.dispose(VV)
      }
    }

    function qV(VV, XV) {
      if (!(XV instanceof tV.StandardMaterial) || XV.specularTexture) return;
      const {
        r: PV,
        g: pV,
        b: fV
      } = XV.specularColor;
      0 === PV && 0 === pV && 0 === fV && (VV.SPECULARTERM = !1)
    }(0, ZV.g)({
      disableUnusedSpecularTerm: qV
    });
    var GV = PV(40154),
      JV = PV(40400);
    const NV = new RegExp(`^#define ${jV.d}\\s*$`, "m");
    class RV extends(sV(jV.g)) {
      constructor(VV, XV) {
        super(VV, XV), this.KL = !1, XV.ditherOnlyWhileFading && (JV.h.add(VV), this.prewarmDitherTwins(VV))
      }
      prewarmDitherTwins(VV) {
        const XV = new WeakSet;
        VV.onEffectCreatedObservable.add((PV => {
          let {
            effect: tV,
            subMesh: pV
          } = PV;
          if (this.featureState.prewarmingDither || XV.has(tV)) return;
          XV.add(tV);
          const fV = null === pV || void 0 === pV ? void 0 : pV.getMesh();
          fV && !NV.test(tV.defines) && VV.xJ().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(fV) || XV.delete(tV)
          }))
        }))
      }
      prewarmDither(VV) {
        if (this.KL || VV.WK()) return !1;
        const XV = new zV.e(0, 0, 0, 0, 0, VV, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(VV, XV)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== XV.effect
      }
      dispose(VV) {
        this.KL = !0, super.dispose(VV)
      }
    }
    class MV extends(sV(cV.c)) {}
    const AV = new Map;

    function yV(VV, XV) {
      AV.set(VV, XV)
    }
    yV(SV.d, YV), yV(gV.e, KV), yV(jV.g, RV), yV(ZV.h, hV), yV(cV.c, MV), (0, bV.d)({
      create: (VV, XV) => {
        const PV = new tV.StandardMaterial(VV.name, XV);
        return (0, GV.o)(VV, PV), PV.detailMap._pluginDefineNames
      },
      write: (VV, XV, PV) => {
        (0, GV.R)(VV.mirror, XV, PV)
      },
      addFeature: (VV, XV, PV) => {
        const tV = AV.get(XV.feature);
        if (!tV) throw new Error(`${XV.feature.name} has no plugin class (registerPluginClass)`);
        new tV(VV.mirror, XV.state, ...PV)
      },
      texture: (VV, XV, PV) => {
        let {
          url: tV,
          noMipmap: pV,
          invertY: fV,
          samplingMode: SV,
          data: gV,
          sets: jV
        } = PV;
        if (!gV) {
          const PV = new IV.b(tV, XV, pV, fV, SV);
          return Object.assign(PV, jV), void(0, kV.G)(VV, PV)
        }
        const ZV = {},
          cV = new Promise(((VV, XV) => {
            ZV.onLoad = VV, ZV.onError = (VV, PV) => {
              XV(new Error(`${gV.context}: ${(null===PV||void 0===PV?void 0:PV.message)||VV||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: bV,
            bytes: LV,
            label: TV
          } = gV,
          wV = {
            noMipmap: pV,
            invertY: !1,
            samplingMode: SV,
            ...ZV,
            mimeType: bV,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          nV = new IV.b(null, XV, wV);
        GV.q.set(nV, cV), Object.assign(nV, jV), nV.updateURL(tV, LV);
        const eV = nV.getInternalTexture();
        eV && (eV.label = TV), VV.uvSet = nV.coordinatesIndex, VV.matrix.set((0, GV.J)(nV)), (0, kV.G)(VV, nV)
      },
      cube: (VV, XV, PV) => {
        let {
          rootUrl: tV,
          files: fV,
          noMipmap: SV,
          luminance: gV
        } = PV;
        const {
          samplingMode: jV
        } = VV.sampler, ZV = jV === (0, kV.v)(SV) ? null : () => {
          (0, GV.F)(cV, jV)
        }, cV = new pV.d(tV, XV, null, SV, fV, ZV, null, (0, kV.t)(gV));
        cV.coordinatesMode = IV.b.SKYBOX_MODE, (0, kV.G)(VV, cV)
      },
      canvas: (VV, XV, PV) => {
        let {
          width: tV,
          height: pV,
          mipmaps: SV,
          samplingMode: gV,
          hasAlpha: jV = !1,
          wrap: ZV = IV.b.CLAMP_ADDRESSMODE
        } = PV;
        const cV = new fV.b(XV, {
          width: tV,
          height: pV
        }, VV, SV, gV);
        cV.hasAlpha = jV, cV.wrapU = ZV, cV.wrapV = ZV;
        const bV = (0, GV.y)(cV);
        return (0, GV.z)(bV, cV), bV
      }
    })
  },
  44264: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV,
      h: () => cV,
      k: () => bV
    });
    var tV = PV(44255),
      pV = PV(43405),
      fV = PV(43635),
      IV = PV(43736),
      SV = PV(44257),
      gV = PV(43730),
      jV = PV(40289);
    class ZV extends IV.e {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (VV, XV) => {
          this.releaseUnlessInstanced(XV)
        }, this.onLinked = null
      }
      link(VV) {
        var XV;
        (0, jV.m)(VV), this.model = VV, null === (XV = this.onLinked) || void 0 === XV || XV.call(this, VV)
      }
      relink() {
        this.release();
        const VV = [];
        for (const pV of Object.values(this._vertexBuffers))
          if (!pV.getIsInstanced()) {
            const {
              byteOffset: XV,
              byteStride: PV,
              type: tV,
              normalized: fV
            } = pV;
            VV.push({
              kind: pV.getKind(),
              data: pV.getData(),
              offset: XV,
              stride: PV,
              components: pV.getSize(),
              glType: tV,
              isNormalized: fV
            })
          } const XV = this._indices.length ? this._indices : null,
          {
            minimum: PV,
            maximum: tV
          } = this.extend;
        this.link(new jV.e(VV, XV, this.getTotalVertices(), new Float64Array(PV.lfV()), new Float64Array(tV.lfV())))
      }
      copy(VV) {
        if (!this.model) return super.copy(VV);
        const XV = new ZV(VV, this.xJ()),
          PV = this.EfV(void 0, !0);
        PV && XV.setIndices(PV);
        let IV = !1;
        for (const fV in this._vertexBuffers) {
          const VV = this._vertexBuffers[fV],
            PV = VV.getData();
          if (!PV) continue;
          const SV = VV.getSize(),
            {
              type: gV,
              byteOffset: jV,
              byteStride: ZV,
              normalized: cV
            } = VV;
          IV ||= VV.isUpdatable();
          const bV = VV.getIsInstanced() ? (PV instanceof Array ? 4 * PV.length : PV.byteLength) / ZV : this.getTotalVertices(),
            kV = (0, pV.r)(PV, SV, gV, jV, ZV, bV, !0),
            LV = {
              updatable: VV.isUpdatable(),
              stride: SV,
              type: gV,
              normalized: cV,
              takeBufferOwnership: !0,
              instanced: VV.getIsInstanced()
            };
          XV.setVerticesBuffer(new tV.e(this.QL(), kV, fV, LV), bV)
        }
        return XV._updatable = IV, XV._boundingInfo = new fV.e(this.extend.minimum, this.extend.maximum), XV.relink(), XV
      }
      static mergeMeshes(VV, XV, PV, tV, pV, fV) {
        const gV = VV[0].xJ(),
          jV = new SV.d(VV[0].name + "_merged", gV),
          cV = new ZV(IV.e.RandomId(), gV, void 0, !1, jV);
        try {
          if (!SV.d.MergeMeshes(VV, XV, PV, jV, pV, fV)) return jV.dispose(), null
        } catch (bV) {
          throw jV.dispose(), bV
        }
        return cV.relink(), jV
      }
      removeVerticesData(VV) {
        this.releaseUnlessInstanced(VV), super.removeVerticesData(VV)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(VV) {
        var XV;
        VV && null !== (XV = this.getVertexBuffer(VV)) && void 0 !== XV && XV.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, jV.u)(this.model), this.model = null)
      }
    }

    function cV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new SV.d(VV, PV);
      const pV = (0, jV.j)(XV),
        {
          positions: fV,
          normals: cV,
          uvs: bV,
          indices: kV,
          named: LV = {}
        } = XV,
        TV = new gV.c;
      TV.positions = fV, TV.normals = null !== cV && void 0 !== cV ? cV : null, TV.uvs = null !== bV && void 0 !== bV ? bV : null, TV.indices = kV;
      const wV = new ZV(IV.e.RandomId(), PV, TV, !1, tV);
      for (const {
          kind: IV,
          components: SV
        }
        of pV.vertexAttributes) IV in LV && tV.setVerticesData(IV, LV[IV], !1, SV);
      return wV.link(pV), tV
    }

    function bV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const pV = new SV.d(VV, PV),
        {
          positions: fV,
          normals: IV,
          uvs: jV,
          indices: ZV
        } = XV;
      return Object.assign(new gV.c, {
        positions: fV,
        normals: IV,
        uvs: jV,
        indices: ZV
      }).applyToMesh(pV, tV), pV
    }
  },
  44253: (VV, XV, PV) => {
    function tV(VV, XV, PV) {
      const tV = XV * XV * 4,
        pV = VV[0].layers,
        fV = pV * (VV.length - 1) + VV[VV.length - 1].layers,
        IV = new Uint8Array(fV * tV);
      VV.forEach(((XV, PV) => {
        const fV = PV + 1 < VV.length ? Math.min(XV.layers, pV) : XV.layers;
        IV.set(new Uint8Array(XV.pixels.buffer, XV.pixels.byteOffset, fV * tV), PV * pV * tV)
      }));
      const SV = Math.max(1, Math.min(fV, PV || fV));
      if (SV === fV) return [{
        pixels: IV,
        layers: fV
      }];
      const gV = [];
      for (let jV = 0; jV < fV; jV += SV) {
        const VV = Math.min(fV, jV + SV);
        gV.push({
          pixels: IV.slice(jV * tV, VV * tV),
          layers: VV - jV
        })
      }
      return gV
    }
    PV.d(XV, {
      b: () => tV,
      e: () => fV
    });
    const pV = new WeakMap;

    function fV(VV, XV, PV) {
      var tV, fV;
      const IV = null !== (tV = pV.get(VV)) && void 0 !== tV ? tV : new Map;
      pV.set(VV, IV);
      const SV = null !== (fV = IV.get(XV[0])) && void 0 !== fV ? fV : [];
      IV.set(XV[0], SV);
      const gV = SV.find((VV => VV.urls.length === XV.length && VV.urls.every(((VV, PV) => VV === XV[PV]))));
      if (gV) return gV.built;
      const jV = {
        urls: [...XV],
        built: PV()
      };
      return SV.push(jV), jV.built.catch((() => {
        SV.splice(SV.indexOf(jV), 1)
      })), jV.built
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);