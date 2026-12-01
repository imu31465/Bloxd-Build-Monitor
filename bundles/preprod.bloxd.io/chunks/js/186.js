export const id = 186;
export const ids = [186];
export const modules = {
  43716: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => iF,
      g: () => zF,
      i: () => qF,
      l: () => CF,
      m: () => gF
    });
    var HF = pF(1348),
      oF = pF(3232),
      vF = pF(39479),
      WF = pF(39827);
    class tF {
      constructor(FF, jF) {
        this.pose = FF, this.nodes = void 0, this.nodes = FF.boneNames.map((FF => jF.get(FF)))
      }
      write(FF) {
        this.pose.pose(FF), (0, WF.m)(this.pose, this.nodes)
      }
    }

    function KF(FF) {
      FF.unfreezeWorldMatrix();
      for (const jF of FF.getChildren()) KF(jF)
    }
    async function zF(FF, jF, pF, HF) {
      let {
        keepTransforms: oF,
        backFaceCulling: WF
      } = HF;
      const tF = await (0, vF.f)(jF, FF),
        zF = (0, vF.c)(null !== pF && void 0 !== pF ? pF : jF, FF, void 0, WF);
      (0, vF.h)(tF, zF, {
        keepTransforms: oF,
        backFaceCulling: WF,
        onProcessedMesh: jF => {
          FF.ZvF(jF, !1), jF.isVisible = !1
        }
      });
      for (const vF of tF.rootNodes) KF(vF);
      return tF
    }

    function CF(FF, jF) {
      for (const pF of [FF, ...FF.getChildMeshes()]) "isVisible" in pF && (pF.isVisible = jF)
    }

    function qF(FF) {
      const jF = new Map;
      for (const pF of FF.getNodes()) jF.set(pF.name, pF);
      return jF
    }

    function gF(FF, jF, pF, HF) {
      CF(FF, !0), (0, vF.k)(FF, jF.overlayColour), pF.attachTransformNode(FF, HF, pF.getNamedNode(HF, jF.destNode))
    }
    class iF {
      constructor(FF, jF, pF) {
        this.CZ = FF, this.thinInstMgr = jF, this.jB = pF, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(FF, jF, pF) {
        const HF = (0, vF.d)(FF, jF);
        return HF in this.modelCache || (this.modelCache[HF] = (async () => {
          try {
            const HF = qF(await zF(this.CZ, FF, jF, {
                keepTransforms: void 0 !== pF,
                backFaceCulling: !1
              })),
              oF = void 0 === pF ? null : (0, WF.h)(pF, (FF => {
                const jF = HF.get(FF);
                return jF ? (0, WF.e)(jF) : null
              }));
            return {
              nodesByName: HF,
              bones: null === oF ? null : new tF(oF, HF)
            }
          } catch (oF) {
            throw delete this.modelCache[HF], console.error(`Failed to load preview attachment ${HF}:`, oF), oF
          }
        })()), this.modelCache[HF]
      }
      async update(FF, jF) {
        var pF;
        const {
          thinInstMgr: vF,
          jB: WF
        } = this;
        this.cosmeticNames[FF] = jF;
        const tF = this.attachmentsByType[FF];
        if (tF)
          for (const {
              mesh: oF,
              destNode: zF,
              bones: qF
            }
            of tF) {
            null !== qF && (0, HF.qb)(this.shownBones, qF), CF(oF, !1);
            const FF = vF.getNamedNode(WF, zF);
            vF.detachTransformNodeIfFound(oF, WF, FF)
          }
        this.attachmentsByType[FF] = [];
        const KF = (0, oF.i)(FF, jF);
        if (null !== KF && void 0 !== KF && null !== (pF = KF.attachments) && void 0 !== pF && pF.length)
          for (const HF of KF.attachments) {
            let pF;
            try {
              pF = await this.loadModel(HF.modelGlb, HF.texture, HF.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[FF] !== jF) return;
            const oF = pF.nodesByName.get(HF.modelNode);
            oF ? (gF(oF, HF, vF, WF), this.attachmentsByType[FF].push({
              mesh: oF,
              destNode: HF.destNode,
              bones: pF.bones
            }), null !== pF.bones && this.shownBones.push(pF.bones)) : console.error(`Preview attachment node ${HF.modelNode} not found in ${HF.modelGlb}`)
          }
      }
      writePoses(FF) {
        for (const jF of this.shownBones) jF.write(FF)
      }
    }
  },
  43693: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      openMobLineupPreview: () => wF,
      openMobPreview: () => SF,
      openPetPreview: () => cF
    });
    var HF = pF(42626),
      oF = pF(42903),
      vF = pF(43696),
      WF = pF(39503),
      tF = pF(39408),
      KF = pF(43033),
      zF = pF(43708),
      CF = pF(40787),
      qF = pF(39473),
      gF = pF(39459),
      iF = pF(39404),
      lF = pF(40675),
      sF = pF(40671),
      ZF = pF(40419),
      yF = pF(39479),
      JF = pF(2511),
      RF = pF(43716),
      DF = pF(3232);
    const hF = new Map;

    function bF(FF, jF) {
      const pF = function(FF) {
        return FF.flatMap((FF => {
          var jF;
          let [pF, HF] = FF;
          const oF = void 0 === HF || null === (jF = (0, DF.i)(pF, HF)) || void 0 === jF ? void 0 : jF.attachments;
          return null !== oF && void 0 !== oF ? oF : []
        }))
      }(jF).map((jF => function(FF, jF) {
        let {
          modelGlb: pF,
          texture: HF,
          animation: oF
        } = jF;
        const vF = void 0 !== oF,
          WF = `${(0,yF.d)(pF,HF)}|${vF}`;
        let tF = hF.get(WF);
        return tF || (tF = (0, RF.g)(FF, pF, HF, {
          keepTransforms: vF,
          backFaceCulling: !1
        }).then(RF.i, (FF => {
          throw hF.delete(WF), FF
        })), hF.set(WF, tF)), tF
      }(FF, jF).then((FF => ({
        attachment: jF,
        nodes: FF
      })), (FF => (console.error(`Mob preview: could not load ${jF.modelGlb}`, FF), null)))));
      return Promise.all(pF).then((FF => FF.filter((FF => null !== FF))))
    }
    var OF = pF(40466),
      YF = pF(40443),
      XF = pF(40104),
      QF = pF(39921);
    pF(43720), pF(43255), pF(43723);
    const mF = 22,
      IF = 13,
      MF = Math.PI - Math.PI / 16,
      TF = 6,
      LF = Math.PI / 4;
    let xF = null;
    const fF = {},
      aF = new Map;

    function VF() {
      if (null !== xF) return xF;
      const FF = document.createElement("canvas");
      FF.classList.add("MobPreviewCanvas");
      const jF = new HF.d(FF, !0, {
        preserveDrawingBuffer: !0
      });
      jF.yvF = (0, JF.g)().mq.engine.yvF;
      const pF = new oF.d(jF);
      pF.clearColor = new WF.b(0, 0, 0, 0), pF.ambientColor = new WF.Color3(1, 1, 1);
      const zF = new vF.e("gy", Math.PI / 2, Math.PI / 2, mF, tF.wl.Zero(), pF),
        CF = new KF.c("light", new tF.wl(-.1, 1, -.3), pF);
      return CF.diffuse = new WF.Color3(1, 1, 1), CF.specular = new WF.Color3(1, 1, 1), CF.groundColor = new WF.Color3(.5, .5, .5), xF = {
        engine: jF,
        CZ: pF,
        canvas: FF,
        camera: zF
      }, xF
    }

    function EF(FF) {
      return fF[FF] ??= (0, ZF.v)(FF, VF().CZ, !0).catch((jF => {
        throw delete fF[FF], jF
      })), fF[FF]
    }

    function dF(FF) {
      let jF = aF.get(FF);
      return jF || (jF = XF.A[FF].loadModel(VF().CZ, !1).then((FF => (FF.gR(!1), FF)), (jF => {
        throw aF.delete(FF), jF
      })), aF.set(FF, jF)), jF
    }

    function nF() {
      return 2 * mF * Math.tan(VF().camera.fov / 2)
    }

    function BF(FF) {
      var jF, pF, HF;
      let {
        mobType: oF,
        variation: vF,
        animation: WF
      } = FF, KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, DF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const hF = null !== (jF = null === KF || void 0 === KF ? void 0 : KF.size) && void 0 !== jF ? jF : 1,
        mF = null !== (pF = null === KF || void 0 === KF ? void 0 : KF.cosmetics) && void 0 !== pF ? pF : [],
        TF = null !== (HF = null === KF || void 0 === KF ? void 0 : KF.nD) && void 0 !== HF ? HF : null;
      let LF = !1,
        xF = null,
        fF = null;
      const {
        engine: aF,
        CZ: BF
      } = VF(), AF = BF.onBeforeRenderObservable.add((() => {
        var FF;
        null === (FF = fF) || void 0 === FF || FF.render(aF.getDeltaTime())
      })), UF = null === TF ? null : dF(TF).catch((FF => (console.error(`Mob preview: could not load ${TF}`, FF), null)));
      return Promise.all([EF(oF), UF, bF(VF().CZ, mF)]).then((FF => {
        var jF, pF, HF, bF;
        let [aF, EF, dF] = FF;
        if (LF) return;
        const BF = (0, JF.g)().mq.fn,
          {
            hitBoxDimensions: AF
          } = (0, CF.b)(oF),
          UF = IF / Math.max(AF.height, AF.width);
        if (xF = (0, ZF.n)(oF, UF * hF, !0, !0), BF.setPosition(xF, DF, -AF.height * UF / 2 + (null !== (jF = null === KF || void 0 === KF ? void 0 : KF.lift) && void 0 !== jF ? jF : 0) * nF(), 0), BF.setRotationEulerY(xF, MF), aF.meshApi instanceof YF.d && mF.length > 0) {
          for (const [FF, jF] of mF) aF.meshApi.updatePlayerCosmetic(null, xF, FF, jF, !0);
          ! function(FF, jF) {
            const pF = (0, JF.g)().mq.fn;
            for (const {
                attachment: vF,
                nodes: WF
              }
              of FF) {
              const FF = WF.get(vF.modelNode);
              if (!FF) {
                console.error(`Mob preview: attachment node ${vF.modelNode} not found in ${vF.modelGlb}`);
                continue
              }
              let tF = null;
              try {
                tF = (0, yF.b)(FF, `${FF.name}Worn`), (0, RF.m)(tF, vF, pF, jF)
              } catch (oF) {
                var HF;
                console.error(`Mob preview: could not wear ${vF.modelNode} of ${vF.modelGlb}`, oF), null === (HF = tF) || void 0 === HF || HF.dispose()
              }
            }
          }(dF, xF)
        } else aF.meshApi.updateVariation(xF, oF, null !== vF && void 0 !== vF ? vF : "default");
        null !== TF && null !== EF && function(FF, jF, pF, HF) {
          var oF;
          const vF = XF.A[FF],
            WF = (0, lF.l)();
          (0, lF.d)(vF, null === (oF = (0, OF.d)(pF).meshMetadata.heldItemPositionParams) || void 0 === oF ? void 0 : oF.itemOffset, WF);
          const KF = QF.c * WF.Xq.y,
            CF = WF.usesQuaternion ? WF.quaternion : tF.Quaternion.FromEulerVector(WF.rotation),
            qF = new zF.b(`${jF.name}Hand`, VF().CZ);
          qF.position.wT((0, sF.d)(WF.position, CF, KF, vF.heldModelOffsetY())), qF.rotationQuaternion = CF, qF.Xq.set(WF.Xq.x, KF, WF.Xq.z), jF.clone(`${jF.name}Held`, qF).gR(!0);
          const gF = (0, JF.g)().mq.fn;
          gF.attachTransformNode(qF, HF, gF.getNamedNode(HF, "ArmRightMesh"))
        }(TF, EF, oF, xF), BF.set(xF, "aOpacity", 1);
        const eF = null !== (pF = (0, OF.d)(oF).meshMetadata.lifeformTypeForModelOverride) && void 0 !== pF ? pF : oF;
        fF = new iF.AnimatorState, fF.thinInstMgr = BF, fF.jB = xF, fF.xoF = BF.woF(xF, 0), fF.modelLifeformType = eF, fF.nodeNameAliases = null !== (HF = null === (bF = (0, qF.b)(eF)) || void 0 === bF ? void 0 : bF.nodeNameAliases) && void 0 !== HF ? HF : null, fF.startAnimation(WF, gF.f.Movement)
      })).catch((FF => {
        console.error(`Mob preview: could not load ${oF}`, FF)
      })), () => {
        LF = !0, BF.onBeforeRenderObservable.remove(AF), null !== xF && (0, JF.g)().mq.fn.delete(xF)
      }
    }

    function AF(FF, jF) {
      return BF({
        mobType: "NPC",
        variation: null,
        animation: FF.animation
      }, FF, jF)
    }

    function UF(FF) {
      let {
        mobType: jF,
        variation: pF,
        metaInfo: HF,
        tamed: oF
      } = FF, vF = !1, WF = null, tF = 0;
      const KF = (0, JF.g)(),
        zF = KF.mq.fn,
        CF = FF => {
          tF += LF * (FF / 1e3) % (2 * Math.PI), zF.setRotationEulerY(WF, tF)
        };
      return EF(jF).then((FF => {
        if (vF) return;
        WF = (0, ZF.n)(jF, TF, !0, !0), zF.setPosition(WF, 0, -TF, 0), FF.meshApi.updateVariation(WF, jF, pF);
        const tF = {
          wool: "Sheared" !== HF,
          saddle: "Saddled" === HF,
          antlers: "Antlers" === HF,
          collar: oF
        };
        for (const [jF, pF] of Object.entries(tF)) zF.hasGroup(WF, jF) && FF.meshApi.setMeshGroupVisibility(WF, jF, pF);
        zF.set(WF, "aOpacity", 1), KF.on("renderTickBegin", CF)
      })).catch((FF => {
        console.error(`Pet preview: could not load ${jF}`, FF)
      })), () => {
        vF = !0, KF.off("renderTickBegin", CF), null !== WF && zF.delete(WF)
      }
    }
    class eF {
      constructor(FF, jF) {
        this.place = jF, this.remove = null;
        const {
          engine: pF,
          CZ: HF,
          canvas: oF
        } = VF();
        FF.appendChild(oF), pF.resize(), pF.runRenderLoop((() => {
          HF.render()
        }))
      }
      show(FF) {
        var jF;
        null === (jF = this.remove) || void 0 === jF || jF.call(this), this.remove = this.place(FF)
      }
      resize(FF, jF) {
        const {
          engine: pF,
          canvas: HF
        } = VF();
        HF.width = FF, HF.height = jF, pF.resize()
      }
      close() {
        var FF;
        VF().engine.stopRenderLoop(), null === (FF = this.remove) || void 0 === FF || FF.call(this), this.remove = null
      }
    }
    class GF {
      constructor(FF) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new eF(FF, (() => () => {}))
      }
      show(FF) {
        FF.figures !== this.view.figures && this.preload(FF.figures), this.view = FF, this.place()
      }
      resize(FF, jF) {
        this.preview.resize(FF, jF), this.aspect = FF / jF, this.place()
      }
      close() {
        this.preview.close();
        for (const FF of this.placed) null === FF || void 0 === FF || FF.remove();
        this.placed = []
      }
      preload(FF) {
        const jF = () => {};
        EF("NPC").catch(jF);
        for (const {
            nD: pF,
            cosmetics: HF
          }
          of FF) null !== pF && dF(pF).catch(jF), bF(VF().CZ, HF).catch(jF)
      }
      place() {
        const {
          figures: FF,
          shown: jF
        } = this.view, pF = FF.map(((pF, HF) => {
          var oF;
          const vF = null !== (oF = this.placed[HF]) && void 0 !== oF ? oF : null;
          if (!jF[HF]) return null === vF || void 0 === vF || vF.remove(), null;
          const WF = (tF = (HF + .5) / FF.length, KF = this.aspect, (.5 - tF) * nF() * KF);
          var tF, KF;
          return null !== vF && vF.figure === pF && vF.x === WF ? vF : (null === vF || void 0 === vF || vF.remove(), {
            figure: pF,
            x: WF,
            remove: AF(pF, WF)
          })
        }));
        for (const HF of this.placed.slice(FF.length)) null === HF || void 0 === HF || HF.remove();
        this.placed = pF
      }
    }

    function SF(FF) {
      return new eF(FF, BF)
    }

    function wF(FF) {
      return new GF(FF)
    }

    function cF(FF) {
      return new eF(FF, UF)
    }
  },
  41210: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => gF
    });
    var HF = pF(39521),
      oF = pF(39627),
      vF = pF(39609),
      WF = pF(39530),
      tF = pF(39526);

    function KF(FF) {
      return `\n\t\t\t\t${(0,tF.q)(FF,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, tF.y)(FF, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, tF.y)(FF, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, tF.i)(FF, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function zF(FF, jF) {
      let pF = (0, tF.Ab)(FF, "skele" + (jF - 1));
      for (let oF = jF - 2; oF >= 0; oF--) pF = (0, tF.ob)(FF, `boneIdx == ${oF}`, (0, tF.Ab)(FF, `skele${oF}`), pF);
      const HF = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,tF.y)(FF,"int","boneIdx",(0,tF.ub)(FF,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,tF.y)(FF,"vec3","bone",pF)}\n\t\t\t\t${(0,tF.y)(FF,"vec2","pivot",(0,tF.i)(FF,"vec2","0.0",`${(0,tF.Fb)(FF,"position")}.z`))}\n\t\t\t\t${(0,tF.V)(FF)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${HF}));`:`positionUpdated.yz += ${HF};`}\n\t\t`
    }

    function CF(FF) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,tF.i)(FF,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const qF = {
        x: 0,
        y: 0,
        z: 0,
        vq(FF, jF) {
          return this.x = FF[jF], this.y = FF[jF + 1], this.z = FF[jF + 2], this
        }
      },
      gF = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (FF, jF) => ({
          ...(0, HF.b)("CAPE"),
          BLOXD_CAPE_BONES: `${FF}`,
          BLOXD_CAPE_MAX_Y: (0, oF.vb)(jF)
        }),
        getUniforms(FF) {
          return (0, vF.c)(function(FF) {
            const jF = [];
            for (let pF = 0; pF < FF; pF++) jF.push({
              name: `skele${pF}`,
              type: "highp vec3"
            });
            return jF
          }(this.skeleLen), "vertex", FF)
        },
        bind(FF) {
          for (let jF = 0; jF < this.skeleLen; jF++) FF.updateVector3(`skele${jF}`, qF.vq(this.skele, 3 * jF))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(FF, jF) {
          return "vertex" !== FF ? null : {
            CUSTOM_VERTEX_DEFINITIONS: KF(jF),
            CUSTOM_VERTEX_UPDATE_POSITION: zF(jF, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: CF(jF)
          }
        }
      };
    (0, WF.o)(gF)
  },
  41103: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => CF,
      h: () => qF
    });
    var HF = pF(39521),
      oF = pF(39609),
      vF = pF(39526),
      WF = pF(39530);
    const tF = "bloxdTextLodBias",
      KF = [{
        name: tF,
        type: "float"
      }],
      zF = "bloxdTextSample",
      CF = {
        planes: -.5,
        boards: -.5
      },
      qF = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, HF.b)("TEXT_SAMPLER"),
        getUniforms: FF => (0, oF.c)(KF, "fragment", FF),
        bind(FF) {
          FF.updateFloat(tF, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(FF, jF) {
          if ("fragment" !== FF) return null;
          const pF = (0, vF.E)(jF, `vec4 ${zF}(sampler2D s, vec2 uv, float bias)`, `fn ${zF}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            HF = (0, vF.E)(jF, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            oF = `${(0,vF.N)(jF,"vDiffuseUV")} + uvOffset`,
            WF = (0, vF.E)(jF, `${zF}(diffuseSampler, ${oF}, ${(0,vF.Ab)(jF,tF)})`, `${zF}(diffuseSampler, diffuseSamplerSampler, ${oF}, ${(0,vF.Ab)(jF,tF)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${pF} {\n\t\t\t\t\t${(0,vF.y)(jF,"vec4","texel",HF)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,vF.i)(jF,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,vF.i)(jF,"vec3","0.0")}, ${(0,vF.i)(jF,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, vF.z)(jF)]: `baseColor = ${WF};`
          }
        }
      };
    (0, WF.o)(qF)
  },
  43723: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      CapeMaterialPlugin: () => DF,
      HueTintMaterialPlugin: () => hF,
      LifeformMaterialPlugin: () => bF,
      OverlayMaterialPlugin: () => OF
    });
    var HF = pF(43732),
      oF = pF(40326);
    class vF extends((0, HF.f)(oF.d)) {}(0, HF.j)(oF.d, vF);
    var WF = pF(39619);
    class tF extends((0, HF.f)(WF.f)) {}(0, HF.j)(WF.f, tF);
    var KF = pF(40173);
    class zF extends((0, HF.f)(KF.h)) {}(0, HF.j)(KF.h, zF);
    var CF = pF(39642),
      qF = pF(43050),
      gF = pF(39638);
    class iF extends((0, HF.f)(gF.e)) {
      constructor(FF, jF, pF) {
        super(FF, jF, pF), (0, CF.e)(FF)
      }
      dispose(FF) {
        (0, CF.h)(this._material), super.dispose(FF)
      }
    }(0, HF.j)(gF.e, iF), (0, gF.f)({
      disableUnusedSpecularTerm: HF.d,
      isLightingDisabled: FF => FF instanceof qF.StandardMaterial && FF.disableLighting
    });
    var lF = pF(41103);
    class sF extends((0, HF.f)(lF.h)) {}(0, HF.j)(lF.h, sF);
    var ZF = pF(41210),
      yF = pF(39518),
      JF = pF(40451),
      RF = pF(39633);
    class DF extends((0, HF.f)(ZF.b)) {}(0, HF.j)(ZF.b, DF);
    class hF extends((0, HF.f)(yF.d)) {}(0, HF.j)(yF.d, hF);
    class bF extends((0, HF.f)(JF.n)) {}(0, HF.j)(JF.n, bF);
    class OF extends((0, HF.f)(RF.e)) {}(0, HF.j)(RF.e, OF)
  },
  10424: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF,
      f: () => WF,
      j: () => tF,
      l: () => KF
    });
    var HF = pF(23);
    const oF = "touchSprintChanged";
    let vF = !0;

    function WF() {
      return vF
    }

    function tF(FF) {
      FF !== vF && (vF = FF, HF.l.Hq(oF, FF))
    }

    function KF(FF, jF) {
      return null !== FF && null !== jF && FF > jF
    }
  },
  43732: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => UF,
      f: () => RF,
      j: () => rF
    });
    var HF = pF(43050),
      oF = pF(43737),
      vF = pF(43784),
      WF = pF(43743),
      tF = pF(40150),
      KF = pF(40152),
      zF = pF(40156),
      CF = pF(40159),
      qF = pF(39594),
      gF = pF(39559),
      iF = pF(39566),
      lF = pF(43748),
      sF = pF(39530),
      ZF = pF(39551),
      yF = pF(39526);

    function JF(FF, jF) {
      return Object.assign((function(FF, pF, HF, oF) {
        return jF(this.featureState, FF, pF, HF, oF)
      }), {
        Cq: FF
      })
    }

    function RF(FF) {
      const jF = class extends lF.b {
          constructor(jF, pF) {
            const HF = (0, ZF.Z)(jF),
              oF = HF && (0, ZF.u)(HF, FF.name);
            for (var vF = arguments.length, WF = new Array(vF > 2 ? vF - 2 : 0), tF = 2; tF < vF; tF++) WF[tF - 2] = arguments[tF];
            super(jF, FF.name, FF.priority, oF ? oF.defines : FF.defines(...WF), !1), this.featureState = void 0, this.featureState = pF, this._pluginManager._addPlugin(this), this._enable(!0), (0, ZF.w)(this._material, FF, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return FF.className
          }
          isCompatible(FF) {
            return FF === yF.c.GLSL || FF === yF.c.WGSL
          }
        },
        pF = (0, sF.j)(FF);
      for (const [HF, oF] of Object.entries(sF.e)) {
        const vF = FF[HF];
        if (vF) {
          const FF = pF[HF];
          Object.defineProperty(jF.prototype, oF, {
            value: JF(vF, FF),
            writable: !0,
            configurable: !0
          })
        }
      }
      return jF
    }
    class DF extends(RF(tF.c)) {}
    var hF = pF(42626),
      bF = pF(43756),
      OF = pF(43762);

    function YF(FF, jF, pF) {
      return (0, OF.d)(pF, jF.urls, (() => async function(FF, jF, pF) {
        const {
          width: HF
        } = FF[0].getSize(), oF = FF.map(((FF, pF) => {
          var oF;
          const vF = Math.round(FF.getSize().height / HF),
            WF = null === jF || void 0 === jF ? void 0 : jF[pF];
          return {
            pixels: WF && WF.byteLength === HF * HF * vF * 4 ? WF : null !== (oF = XF.get(FF.getInternalTexture())) && void 0 !== oF ? oF : FF._readPixelsSync(),
            layers: vF
          }
        })), vF = Math.min(pF.Gl().getCaps().texture2DArrayMaxLayerCount, 256), tF = (0, OF.b)(oF, HF, vF).map((FF => {
          let {
            pixels: jF,
            layers: oF
          } = FF;
          return {
            atlas: new bF.e(jF, HF, HF, oF, hF.d.TEXTUREFORMAT_RGBA, pF, !0, !1, WF.c.NEAREST_NEAREST_MIPLINEAR),
            layers: oF
          }
        }));
        return FF.forEach(((FF, jF) => {
          const HF = FF.getInternalTexture();
          XF.has(HF) || (! function(FF, jF) {
            const pF = jF.createRawTexture(new Uint8Array(4), 1, 1, hF.d.TEXTUREFORMAT_RGBA, !1, !1, WF.c.NEAREST_SAMPLINGMODE);
            FF._hardwareTexture.release(), jF.unbindAllTextures(), pF._swapAndDie(FF, !1)
          }(HF, pF.Gl()), XF.set(HF, oF[jF].pixels))
        })), tF
      }(FF, jF.pixels, pF)))
    }
    const XF = new WeakMap;
    var QF = pF(40165);
    class mF extends(RF(KF.j)) {
      constructor(FF, jF) {
        super(FF, jF), this.loaded = new Set, this.mirrors = void 0, this.mirrors = jF.textures.map((FF => FF.mirror)), jF.useWebGL2 && !jF.imagesPerAtlas.length && jF.textureAtlases.splice(0, jF.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((FF, jF) => {
          FF.onLoadObservable.add((FF => {
            this.setTextureArrayData(FF, jF).catch((FF => {
              console.error(`Failed to build the texture arrays, at atlas ${jF}`, FF)
            }))
          }))
        })), (0, QF.n)(jF, FF.shaderLanguage)
      }
      async setTextureArrayData(FF, jF) {
        const pF = this.featureState,
          {
            width: HF,
            height: oF
          } = FF.getSize(),
          vF = this._material.shaderLanguage;
        if (!pF.useWebGL2) return void(0, QF.i)(this._material, pF, jF, HF, Math.round(oF / HF), vF);
        if (this.loaded.add(jF), this.loaded.size < this.mirrors.length) return;
        const WF = await YF(this.mirrors, pF.sources, this._material.TE());
        (0, QF.e)(this._material, pF, WF, HF, vF)
      }
    }
    var IF = pF(43764),
      MF = pF(43092),
      TF = pF(39408),
      LF = pF(43766),
      xF = pF(43197),
      fF = pF(43078),
      aF = pF(43708),
      VF = pF(39800),
      EF = pF(43775);
    class dF extends IF.d {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const nF = {
      Mesh: LF.b,
      TransformNode: aF.b,
      oq: IF.d,
      VertexBuffer: IF.f,
      BoundingInfo: MF.d,
      wl: TF.wl,
      ArenaBuffer: dF,
      SubMesh: fF.e,
      VertexData: xF.e,
      MirroredGeometry: EF.d,
      meshFromArrays: EF.h,
      plainMeshFromArrays: EF.l
    };
    (0, VF.g)(nF);
    var BF = pF(39642);
    class AF extends(RF(CF.k)) {
      constructor(FF, jF) {
        if (super(FF, jF), FF instanceof HF.StandardMaterial && jF.dirLightCount > 0) {
          const jF = FF,
            pF = jF._blockDirtyMechanism;
          jF._blockDirtyMechanism = !0, FF.disableLighting = !0, jF._blockDirtyMechanism = pF;
          const HF = (0, ZF.Z)(FF);
          HF && (HF.disableLighting = !0, (0, ZF.Y)(HF))
        }(0, BF.e)(FF)
      }
      dispose(FF) {
        (0, BF.h)(this._material), super.dispose(FF)
      }
    }

    function UF(FF, jF) {
      if (!(jF instanceof HF.StandardMaterial) || jF.specularTexture) return;
      const {
        r: pF,
        g: oF,
        b: vF
      } = jF.specularColor;
      0 === pF && 0 === oF && 0 === vF && (FF.SPECULARTERM = !1)
    }(0, CF.h)({
      disableUnusedSpecularTerm: UF
    });
    var eF = pF(39570),
      GF = pF(39804);
    const SF = new RegExp(`^#define ${zF.b}\\s*$`, "m");
    class wF extends(RF(zF.j)) {
      constructor(FF, jF) {
        super(FF, jF), this.xl = !1, jF.ditherOnlyWhileFading && (GF.f.add(FF), this.prewarmDitherTwins(FF))
      }
      prewarmDitherTwins(FF) {
        const jF = new WeakSet;
        FF.onEffectCreatedObservable.add((pF => {
          let {
            effect: HF,
            subMesh: oF
          } = pF;
          if (this.featureState.prewarmingDither || jF.has(HF)) return;
          jF.add(HF);
          const vF = null === oF || void 0 === oF ? void 0 : oF.getMesh();
          vF && !SF.test(HF.defines) && FF.TE().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(vF) || jF.delete(HF)
          }))
        }))
      }
      prewarmDither(FF) {
        if (this.xl || FF.BX()) return !1;
        const jF = new fF.e(0, 0, 0, 0, 0, FF, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(FF, jF)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== jF.effect
      }
      dispose(FF) {
        this.xl = !0, super.dispose(FF)
      }
    }
    class cF extends(RF(qF.e)) {}
    const uF = new Map;

    function rF(FF, jF) {
      uF.set(FF, jF)
    }
    rF(tF.c, DF), rF(KF.j, mF), rF(zF.j, wF), rF(CF.k, AF), rF(qF.e, cF), (0, gF.c)({
      create: (FF, jF) => {
        const pF = new HF.StandardMaterial(FF.name, jF);
        return (0, eF.s)(FF, pF), pF.detailMap._pluginDefineNames
      },
      write: (FF, jF, pF) => {
        (0, eF.Z)(FF.mirror, jF, pF)
      },
      addFeature: (FF, jF, pF) => {
        const HF = uF.get(jF.feature);
        if (!HF) throw new Error(`${jF.feature.name} has no plugin class (registerPluginClass)`);
        new HF(FF.mirror, jF.state, ...pF)
      },
      texture: (FF, jF, pF) => {
        let {
          url: HF,
          noMipmap: oF,
          invertY: vF,
          samplingMode: tF,
          data: KF,
          sets: zF
        } = pF;
        if (!KF) {
          const pF = new WF.c(HF, jF, oF, vF, tF);
          return Object.assign(pF, zF), void(0, iF.H)(FF, pF)
        }
        const CF = {},
          qF = new Promise(((FF, jF) => {
            CF.onLoad = FF, CF.onError = (FF, pF) => {
              jF(new Error(`${KF.context}: ${(null===pF||void 0===pF?void 0:pF.message)||FF||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: gF,
            bytes: lF,
            label: sF
          } = KF,
          ZF = {
            noMipmap: oF,
            invertY: !1,
            samplingMode: tF,
            ...CF,
            mimeType: gF,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          yF = new WF.c(null, jF, ZF);
        eF.v.set(yF, qF), Object.assign(yF, zF), yF.updateURL(HF, lF);
        const JF = yF.getInternalTexture();
        JF && (JF.label = sF), FF.uvSet = yF.coordinatesIndex, FF.matrix.set((0, eF.O)(yF)), (0, iF.H)(FF, yF)
      },
      cube: (FF, jF, pF) => {
        let {
          rootUrl: HF,
          files: vF,
          noMipmap: tF,
          luminance: KF
        } = pF;
        const {
          samplingMode: zF
        } = FF.sampler, CF = zF === (0, iF.y)(tF) ? null : () => {
          (0, eF.M)(qF, zF)
        }, qF = new oF.b(HF, jF, null, tF, vF, CF, null, (0, iF.v)(KF));
        qF.coordinatesMode = WF.c.SKYBOX_MODE, (0, iF.H)(FF, qF)
      },
      canvas: (FF, jF, pF) => {
        let {
          width: HF,
          height: oF,
          mipmaps: tF,
          samplingMode: KF,
          hasAlpha: zF = !1,
          wrap: CF = WF.c.CLAMP_ADDRESSMODE
        } = pF;
        const qF = new vF.d(jF, {
          width: HF,
          height: oF
        }, FF, tF, KF);
        qF.hasAlpha = zF, qF.wrapU = CF, qF.wrapV = CF;
        const gF = (0, eF.D)(qF);
        return (0, eF.F)(gF, qF), gF
      }
    })
  },
  43775: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => CF,
      h: () => qF,
      l: () => gF
    });
    var HF = pF(43764),
      oF = pF(42878),
      vF = pF(43092),
      WF = pF(43200),
      tF = pF(43766),
      KF = pF(43197),
      zF = pF(39687);
    class CF extends WF.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (FF, jF) => {
          this.releaseUnlessInstanced(jF)
        }, this.onLinked = null
      }
      link(FF) {
        var jF;
        (0, zF.m)(FF), this.model = FF, null === (jF = this.onLinked) || void 0 === jF || jF.call(this, FF)
      }
      relink() {
        this.release();
        const FF = [];
        for (const oF of Object.values(this._vertexBuffers))
          if (!oF.getIsInstanced()) {
            const {
              byteOffset: jF,
              byteStride: pF,
              type: HF,
              normalized: vF
            } = oF;
            FF.push({
              kind: oF.getKind(),
              data: oF.getData(),
              offset: jF,
              stride: pF,
              components: oF.getSize(),
              glType: HF,
              isNormalized: vF
            })
          } const jF = this._indices.length ? this._indices : null,
          {
            minimum: pF,
            maximum: HF
          } = this.extend;
        this.link(new zF.g(FF, jF, this.getTotalVertices(), new Float64Array(pF.RvF()), new Float64Array(HF.RvF())))
      }
      copy(FF) {
        if (!this.model) return super.copy(FF);
        const jF = new CF(FF, this.TE()),
          pF = this.DvF(void 0, !0);
        pF && jF.setIndices(pF);
        let WF = !1;
        for (const vF in this._vertexBuffers) {
          const FF = this._vertexBuffers[vF],
            pF = FF.getData();
          if (!pF) continue;
          const tF = FF.getSize(),
            {
              type: KF,
              byteOffset: zF,
              byteStride: CF,
              normalized: qF
            } = FF;
          WF ||= FF.isUpdatable();
          const gF = FF.getIsInstanced() ? (pF instanceof Array ? 4 * pF.length : pF.byteLength) / CF : this.getTotalVertices(),
            iF = (0, oF.s)(pF, tF, KF, zF, CF, gF, !0),
            lF = {
              updatable: FF.isUpdatable(),
              stride: tF,
              type: KF,
              normalized: qF,
              takeBufferOwnership: !0,
              instanced: FF.getIsInstanced()
            };
          jF.setVerticesBuffer(new HF.f(this.Gl(), iF, vF, lF), gF)
        }
        return jF._updatable = WF, jF._boundingInfo = new vF.d(this.extend.minimum, this.extend.maximum), jF.relink(), jF
      }
      static mergeMeshes(FF, jF, pF, HF, oF, vF) {
        const KF = FF[0].TE(),
          zF = new tF.b(FF[0].name + "_merged", KF),
          qF = new CF(WF.b.RandomId(), KF, void 0, !1, zF);
        try {
          if (!tF.b.MergeMeshes(FF, jF, pF, zF, oF, vF)) return zF.dispose(), null
        } catch (gF) {
          throw zF.dispose(), gF
        }
        return qF.relink(), zF
      }
      removeVerticesData(FF) {
        this.releaseUnlessInstanced(FF), super.removeVerticesData(FF)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(FF) {
        var jF;
        FF && null !== (jF = this.getVertexBuffer(FF)) && void 0 !== jF && jF.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, zF.x)(this.model), this.model = null)
      }
    }

    function qF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tF.b(FF, pF);
      const oF = (0, zF.k)(jF),
        {
          positions: vF,
          normals: qF,
          uvs: gF,
          indices: iF,
          named: lF = {}
        } = jF,
        sF = new KF.e;
      sF.positions = vF, sF.normals = null !== qF && void 0 !== qF ? qF : null, sF.uvs = null !== gF && void 0 !== gF ? gF : null, sF.indices = iF;
      const ZF = new CF(WF.b.RandomId(), pF, sF, !1, HF);
      for (const {
          kind: WF,
          components: tF
        }
        of oF.vertexAttributes) WF in lF && HF.setVerticesData(WF, lF[WF], !1, tF);
      return ZF.link(oF), HF
    }

    function gF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const oF = new tF.b(FF, pF),
        {
          positions: vF,
          normals: WF,
          uvs: zF,
          indices: CF
        } = jF;
      return Object.assign(new KF.e, {
        positions: vF,
        normals: WF,
        uvs: zF,
        indices: CF
      }).applyToMesh(oF, HF), oF
    }
  },
  43762: (FF, jF, pF) => {
    function HF(FF, jF, pF) {
      const HF = jF * jF * 4,
        oF = FF[0].layers,
        vF = oF * (FF.length - 1) + FF[FF.length - 1].layers,
        WF = new Uint8Array(vF * HF);
      FF.forEach(((jF, pF) => {
        const vF = pF + 1 < FF.length ? Math.min(jF.layers, oF) : jF.layers;
        WF.set(new Uint8Array(jF.pixels.buffer, jF.pixels.byteOffset, vF * HF), pF * oF * HF)
      }));
      const tF = Math.max(1, Math.min(vF, pF || vF));
      if (tF === vF) return [{
        pixels: WF,
        layers: vF
      }];
      const KF = [];
      for (let zF = 0; zF < vF; zF += tF) {
        const FF = Math.min(vF, zF + tF);
        KF.push({
          pixels: WF.slice(zF * HF, FF * HF),
          layers: FF - zF
        })
      }
      return KF
    }
    pF.d(jF, {
      b: () => HF,
      d: () => vF
    });
    const oF = new WeakMap;

    function vF(FF, jF, pF) {
      var HF, vF;
      const WF = null !== (HF = oF.get(FF)) && void 0 !== HF ? HF : new Map;
      oF.set(FF, WF);
      const tF = null !== (vF = WF.get(jF[0])) && void 0 !== vF ? vF : [];
      WF.set(jF[0], tF);
      const KF = tF.find((FF => FF.urls.length === jF.length && FF.urls.every(((FF, pF) => FF === jF[pF]))));
      if (KF) return KF.built;
      const zF = {
        urls: [...jF],
        built: pF()
      };
      return tF.push(zF), zF.built.catch((() => {
        tF.splice(tF.indexOf(zF), 1)
      })), zF.built
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);