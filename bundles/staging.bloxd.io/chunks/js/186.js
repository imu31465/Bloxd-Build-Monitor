export const id = 186;
export const ids = [186];
export const modules = {
  44481: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => QF,
      d: () => oF,
      g: () => GF,
      j: () => rF,
      m: () => kF
    });
    var KF = IF(432),
      sF = IF(3444),
      AF = IF(40149),
      uF = IF(40524);
    class iF {
      constructor(FF, cF) {
        this.pose = FF, this.nodes = void 0, this.nodes = FF.boneNames.map((FF => cF.get(FF)))
      }
      write(FF) {
        this.pose.pose(FF), (0, uF.o)(this.pose, this.nodes)
      }
    }

    function bF(FF) {
      FF.unfreezeWorldMatrix();
      for (const cF of FF.getChildren()) bF(cF)
    }
    async function oF(FF, cF, IF, KF) {
      let {
        keepTransforms: sF,
        backFaceCulling: uF
      } = KF;
      const iF = await (0, AF.n)(cF, FF),
        oF = (0, AF.h)(null !== IF && void 0 !== IF ? IF : cF, FF, void 0, uF);
      (0, AF.r)(iF, oF, {
        keepTransforms: sF,
        backFaceCulling: uF,
        onProcessedMesh: cF => {
          FF.tuF(cF, !1), cF.isVisible = !1
        }
      });
      for (const AF of iF.rootNodes) bF(AF);
      return iF
    }

    function rF(FF, cF) {
      for (const IF of [FF, ...FF.getChildMeshes()]) "isVisible" in IF && (IF.isVisible = cF)
    }

    function GF(FF) {
      const cF = new Map;
      for (const IF of FF.getNodes()) cF.set(IF.name, IF);
      return cF
    }

    function kF(FF, cF, IF, KF) {
      rF(FF, !0), (0, AF.y)(FF, cF.overlayColour), IF.attachTransformNode(FF, KF, IF.getNamedNode(KF, cF.destNode))
    }
    class QF {
      constructor(FF, cF, IF) {
        this.bB = FF, this.thinInstMgr = cF, this.Xw = IF, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(FF, cF, IF) {
        const KF = (0, AF.k)(FF, cF);
        return KF in this.modelCache || (this.modelCache[KF] = (async () => {
          try {
            const KF = GF(await oF(this.bB, FF, cF, {
                keepTransforms: void 0 !== IF,
                backFaceCulling: !1
              })),
              sF = void 0 === IF ? null : (0, uF.k)(IF, (FF => {
                const cF = KF.get(FF);
                return cF ? (0, uF.i)(cF) : null
              }));
            return {
              nodesByName: KF,
              bones: null === sF ? null : new iF(sF, KF)
            }
          } catch (sF) {
            throw delete this.modelCache[KF], console.error(`Failed to load preview attachment ${KF}:`, sF), sF
          }
        })()), this.modelCache[KF]
      }
      async update(FF, cF) {
        var IF;
        const {
          thinInstMgr: AF,
          Xw: uF
        } = this;
        this.cosmeticNames[FF] = cF;
        const iF = this.attachmentsByType[FF];
        if (iF)
          for (const {
              mesh: sF,
              destNode: oF,
              bones: GF
            }
            of iF) {
            null !== GF && (0, KF.ib)(this.shownBones, GF), rF(sF, !1);
            const FF = AF.getNamedNode(uF, oF);
            AF.detachTransformNodeIfFound(sF, uF, FF)
          }
        this.attachmentsByType[FF] = [];
        const bF = (0, sF.j)(FF, cF);
        if (null !== bF && void 0 !== bF && null !== (IF = bF.attachments) && void 0 !== IF && IF.length)
          for (const KF of bF.attachments) {
            let IF;
            try {
              IF = await this.loadModel(KF.modelGlb, KF.texture, KF.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[FF] !== cF) return;
            const sF = IF.nodesByName.get(KF.modelNode);
            sF ? (kF(sF, KF, AF, uF), this.attachmentsByType[FF].push({
              mesh: sF,
              destNode: KF.destNode,
              bones: IF.bones
            }), null !== IF.bones && this.shownBones.push(IF.bones)) : console.error(`Preview attachment node ${KF.modelNode} not found in ${KF.modelGlb}`)
          }
      }
      writePoses(FF) {
        for (const cF of this.shownBones) cF.write(FF)
      }
    }
  },
  44450: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      openMobLineupPreview: () => jF,
      openMobPreview: () => ZF,
      openPetPreview: () => NF
    });
    var KF = IF(43286),
      sF = IF(43543),
      AF = IF(44453),
      uF = IF(40175),
      iF = IF(40068),
      bF = IF(43705),
      oF = IF(44479),
      rF = IF(41471),
      GF = IF(40141),
      kF = IF(40123),
      QF = IF(40065),
      YF = IF(41367),
      zF = IF(41358),
      BF = IF(41082),
      JF = IF(40149),
      SF = IF(2707),
      VF = IF(44481),
      tF = IF(3444);
    const RF = new Map;

    function pF(FF, cF) {
      const IF = function(FF) {
        return FF.flatMap((FF => {
          var cF;
          let [IF, KF] = FF;
          const sF = void 0 === KF || null === (cF = (0, tF.j)(IF, KF)) || void 0 === cF ? void 0 : cF.attachments;
          return null !== sF && void 0 !== sF ? sF : []
        }))
      }(cF).map((cF => function(FF, cF) {
        let {
          modelGlb: IF,
          texture: KF,
          animation: sF
        } = cF;
        const AF = void 0 !== sF,
          uF = `${(0,JF.k)(IF,KF)}|${AF}`;
        let iF = RF.get(uF);
        return iF || (iF = (0, VF.d)(FF, IF, KF, {
          keepTransforms: AF,
          backFaceCulling: !1
        }).then(VF.g, (FF => {
          throw RF.delete(uF), FF
        })), RF.set(uF, iF)), iF
      }(FF, cF).then((FF => ({
        attachment: cF,
        nodes: FF
      })), (FF => (console.error(`Mob preview: could not load ${cF.modelGlb}`, FF), null)))));
      return Promise.all(IF).then((FF => FF.filter((FF => null !== FF))))
    }
    var fF = IF(41133),
      MF = IF(41101),
      eF = IF(40780),
      DF = IF(40611);
    IF(44488), IF(43935), IF(44491);
    const LF = 22,
      CF = 13,
      xF = Math.PI - Math.PI / 16,
      aF = 6,
      qF = Math.PI / 4;
    let PF = null;
    const TF = {},
      dF = new Map;

    function XF() {
      if (null !== PF) return PF;
      const FF = document.createElement("canvas");
      FF.classList.add("MobPreviewCanvas");
      const cF = new KF.d(FF, !0, {
        preserveDrawingBuffer: !0
      });
      cF.RuF = (0, SF.h)().UG.engine.RuF;
      const IF = new sF.c(cF);
      IF.clearColor = new uF.c(0, 0, 0, 0), IF.ambientColor = new uF.Color3(1, 1, 1);
      const oF = new AF.c("JJ", Math.PI / 2, Math.PI / 2, LF, iF.vY.Zero(), IF),
        rF = new bF.d("light", new iF.vY(-.1, 1, -.3), IF);
      return rF.diffuse = new uF.Color3(1, 1, 1), rF.specular = new uF.Color3(1, 1, 1), rF.groundColor = new uF.Color3(.5, .5, .5), PF = {
        engine: cF,
        bB: IF,
        canvas: FF,
        camera: oF
      }, PF
    }

    function yF(FF) {
      return TF[FF] ??= (0, BF.t)(FF, XF().bB, !0).catch((cF => {
        throw delete TF[FF], cF
      })), TF[FF]
    }

    function lF(FF) {
      let cF = dF.get(FF);
      return cF || (cF = eF.s[FF].loadModel(XF().bB, !1).then((FF => (FF.pR(!1), FF)), (cF => {
        throw dF.delete(FF), cF
      })), dF.set(FF, cF)), cF
    }

    function HF() {
      return 2 * LF * Math.tan(XF().camera.fov / 2)
    }

    function OF(FF) {
      var cF, IF, KF;
      let {
        mobType: sF,
        variation: AF,
        animation: uF
      } = FF, bF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, tF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const RF = null !== (cF = null === bF || void 0 === bF ? void 0 : bF.size) && void 0 !== cF ? cF : 1,
        LF = null !== (IF = null === bF || void 0 === bF ? void 0 : bF.cosmetics) && void 0 !== IF ? IF : [],
        aF = null !== (KF = null === bF || void 0 === bF ? void 0 : bF.pD) && void 0 !== KF ? KF : null;
      let qF = !1,
        PF = null,
        TF = null;
      const {
        engine: dF,
        bB: OF
      } = XF(), UF = OF.onBeforeRenderObservable.add((() => {
        var FF;
        null === (FF = TF) || void 0 === FF || FF.render(dF.getDeltaTime())
      })), hF = null === aF ? null : lF(aF).catch((FF => (console.error(`Mob preview: could not load ${aF}`, FF), null)));
      return Promise.all([yF(sF), hF, pF(XF().bB, LF)]).then((FF => {
        var cF, IF, KF, pF;
        let [dF, yF, lF] = FF;
        if (qF) return;
        const OF = (0, SF.h)().UG.Jw,
          {
            hitBoxDimensions: UF
          } = (0, rF.g)(sF),
          hF = CF / Math.max(UF.height, UF.width);
        if (PF = (0, BF.k)(sF, hF * RF, !0, !0), OF.setPosition(PF, tF, -UF.height * hF / 2 + (null !== (cF = null === bF || void 0 === bF ? void 0 : bF.lift) && void 0 !== cF ? cF : 0) * HF(), 0), OF.setRotationEulerY(PF, xF), dF.meshApi instanceof MF.b && LF.length > 0) {
          for (const [FF, cF] of LF) dF.meshApi.updatePlayerCosmetic(null, PF, FF, cF, !0);
          ! function(FF, cF) {
            const IF = (0, SF.h)().UG.Jw;
            for (const {
                attachment: AF,
                nodes: uF
              }
              of FF) {
              const FF = uF.get(AF.modelNode);
              if (!FF) {
                console.error(`Mob preview: attachment node ${AF.modelNode} not found in ${AF.modelGlb}`);
                continue
              }
              let iF = null;
              try {
                iF = (0, JF.e)(FF, `${FF.name}Worn`), (0, VF.m)(iF, AF, IF, cF)
              } catch (sF) {
                var KF;
                console.error(`Mob preview: could not wear ${AF.modelNode} of ${AF.modelGlb}`, sF), null === (KF = iF) || void 0 === KF || KF.dispose()
              }
            }
          }(lF, PF)
        } else dF.meshApi.updateVariation(PF, sF, null !== AF && void 0 !== AF ? AF : "default");
        null !== aF && null !== yF && function(FF, cF, IF, KF) {
          var sF;
          const AF = eF.s[FF],
            uF = (0, YF.k)();
          (0, YF.f)(AF, null === (sF = (0, fF.d)(IF).meshMetadata.heldItemPositionParams) || void 0 === sF ? void 0 : sF.itemOffset, uF);
          const bF = DF.d * uF.HG.y,
            rF = uF.usesQuaternion ? uF.quaternion : iF.Quaternion.FromEulerVector(uF.rotation),
            GF = new oF.d(`${cF.name}Hand`, XF().bB);
          GF.position.vy((0, zF.c)(uF.position, rF, bF, AF.heldModelOffsetY())), GF.rotationQuaternion = rF, GF.HG.set(uF.HG.x, bF, uF.HG.z), cF.clone(`${cF.name}Held`, GF).pR(!0);
          const kF = (0, SF.h)().UG.Jw;
          kF.attachTransformNode(GF, KF, kF.getNamedNode(KF, "ArmRightMesh"))
        }(aF, yF, sF, PF), OF.set(PF, "aOpacity", 1);
        const mF = null !== (IF = (0, fF.d)(sF).meshMetadata.lifeformTypeForModelOverride) && void 0 !== IF ? IF : sF;
        TF = new QF.AnimatorState, TF.thinInstMgr = OF, TF.Xw = PF, TF.PAF = OF.NAF(PF, 0), TF.modelLifeformType = mF, TF.nodeNameAliases = null !== (KF = null === (pF = (0, GF.e)(mF)) || void 0 === pF ? void 0 : pF.nodeNameAliases) && void 0 !== KF ? KF : null, TF.startAnimation(uF, kF.e.Movement)
      })).catch((FF => {
        console.error(`Mob preview: could not load ${sF}`, FF)
      })), () => {
        qF = !0, OF.onBeforeRenderObservable.remove(UF), null !== PF && (0, SF.h)().UG.Jw.delete(PF)
      }
    }

    function UF(FF, cF) {
      return OF({
        mobType: "NPC",
        variation: null,
        animation: FF.animation
      }, FF, cF)
    }

    function hF(FF) {
      let {
        mobType: cF,
        variation: IF,
        metaInfo: KF,
        tamed: sF
      } = FF, AF = !1, uF = null, iF = 0;
      const bF = (0, SF.h)(),
        oF = bF.UG.Jw,
        rF = FF => {
          iF += qF * (FF / 1e3) % (2 * Math.PI), oF.setRotationEulerY(uF, iF)
        };
      return yF(cF).then((FF => {
        if (AF) return;
        uF = (0, BF.k)(cF, aF, !0, !0), oF.setPosition(uF, 0, -aF, 0), FF.meshApi.updateVariation(uF, cF, IF);
        const iF = {
          wool: "Sheared" !== KF,
          saddle: "Saddled" === KF,
          antlers: "Antlers" === KF,
          collar: sF
        };
        for (const [cF, IF] of Object.entries(iF)) oF.hasGroup(uF, cF) && FF.meshApi.setMeshGroupVisibility(uF, cF, IF);
        oF.set(uF, "aOpacity", 1), bF.on("renderTickBegin", rF)
      })).catch((FF => {
        console.error(`Pet preview: could not load ${cF}`, FF)
      })), () => {
        AF = !0, bF.off("renderTickBegin", rF), null !== uF && oF.delete(uF)
      }
    }
    class mF {
      constructor(FF, cF) {
        this.place = cF, this.remove = null;
        const {
          engine: IF,
          bB: KF,
          canvas: sF
        } = XF();
        FF.appendChild(sF), IF.resize(), IF.runRenderLoop((() => {
          KF.render()
        }))
      }
      show(FF) {
        var cF;
        null === (cF = this.remove) || void 0 === cF || cF.call(this), this.remove = this.place(FF)
      }
      resize(FF, cF) {
        const {
          engine: IF,
          canvas: KF
        } = XF();
        KF.width = FF, KF.height = cF, IF.resize()
      }
      close() {
        var FF;
        XF().engine.stopRenderLoop(), null === (FF = this.remove) || void 0 === FF || FF.call(this), this.remove = null
      }
    }
    class nF {
      constructor(FF) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new mF(FF, (() => () => {}))
      }
      show(FF) {
        FF.figures !== this.view.figures && this.preload(FF.figures), this.view = FF, this.place()
      }
      resize(FF, cF) {
        this.preview.resize(FF, cF), this.aspect = FF / cF, this.place()
      }
      close() {
        this.preview.close();
        for (const FF of this.placed) null === FF || void 0 === FF || FF.remove();
        this.placed = []
      }
      preload(FF) {
        const cF = () => {};
        yF("NPC").catch(cF);
        for (const {
            pD: IF,
            cosmetics: KF
          }
          of FF) null !== IF && lF(IF).catch(cF), pF(XF().bB, KF).catch(cF)
      }
      place() {
        const {
          figures: FF,
          shown: cF
        } = this.view, IF = FF.map(((IF, KF) => {
          var sF;
          const AF = null !== (sF = this.placed[KF]) && void 0 !== sF ? sF : null;
          if (!cF[KF]) return null === AF || void 0 === AF || AF.remove(), null;
          const uF = (iF = (KF + .5) / FF.length, bF = this.aspect, (.5 - iF) * HF() * bF);
          var iF, bF;
          return null !== AF && AF.figure === IF && AF.x === uF ? AF : (null === AF || void 0 === AF || AF.remove(), {
            figure: IF,
            x: uF,
            remove: UF(IF, uF)
          })
        }));
        for (const KF of this.placed.slice(FF.length)) null === KF || void 0 === KF || KF.remove();
        this.placed = IF
      }
    }

    function ZF(FF) {
      return new mF(FF, OF)
    }

    function jF(FF) {
      return new nF(FF)
    }

    function NF(FF) {
      return new mF(FF, hF)
    }
  },
  41839: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => kF
    });
    var KF = IF(40196),
      sF = IF(40324),
      AF = IF(40310),
      uF = IF(40220),
      iF = IF(40205);

    function bF(FF) {
      return `\n\t\t\t\t${(0,iF.B)(FF,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, iF.G)(FF, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, iF.G)(FF, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, iF.r)(FF, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function oF(FF, cF) {
      let IF = (0, iF.Db)(FF, "skele" + (cF - 1));
      for (let sF = cF - 2; sF >= 0; sF--) IF = (0, iF.sb)(FF, `boneIdx == ${sF}`, (0, iF.Db)(FF, `skele${sF}`), IF);
      const KF = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,iF.G)(FF,"int","boneIdx",(0,iF.xb)(FF,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,iF.G)(FF,"vec3","bone",IF)}\n\t\t\t\t${(0,iF.G)(FF,"vec2","pivot",(0,iF.r)(FF,"vec2","0.0",`${(0,iF.Ib)(FF,"position")}.z`))}\n\t\t\t\t${(0,iF.Z)(FF)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${KF}));`:`positionUpdated.yz += ${KF};`}\n\t\t`
    }

    function rF(FF) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,iF.r)(FF,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const GF = {
        x: 0,
        y: 0,
        z: 0,
        JG(FF, cF) {
          return this.x = FF[cF], this.y = FF[cF + 1], this.z = FF[cF + 2], this
        }
      },
      kF = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (FF, cF) => ({
          ...(0, KF.b)("CAPE"),
          BLOXD_CAPE_BONES: `${FF}`,
          BLOXD_CAPE_MAX_Y: (0, sF.sb)(cF)
        }),
        getUniforms(FF) {
          return (0, AF.e)(function(FF) {
            const cF = [];
            for (let IF = 0; IF < FF; IF++) cF.push({
              name: `skele${IF}`,
              type: "highp vec3"
            });
            return cF
          }(this.skeleLen), "vertex", FF)
        },
        bind(FF) {
          for (let cF = 0; cF < this.skeleLen; cF++) FF.updateVector3(`skele${cF}`, GF.JG(this.skele, 3 * cF))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(FF, cF) {
          return "vertex" !== FF ? null : {
            CUSTOM_VERTEX_DEFINITIONS: bF(cF),
            CUSTOM_VERTEX_UPDATE_POSITION: oF(cF, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: rF(cF)
          }
        }
      };
    (0, uF.n)(kF)
  },
  41728: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => rF,
      f: () => GF
    });
    var KF = IF(40196),
      sF = IF(40310),
      AF = IF(40205),
      uF = IF(40220);
    const iF = "bloxdTextLodBias",
      bF = [{
        name: iF,
        type: "float"
      }],
      oF = "bloxdTextSample",
      rF = {
        planes: -.5,
        boards: -.5
      },
      GF = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, KF.b)("TEXT_SAMPLER"),
        getUniforms: FF => (0, sF.e)(bF, "fragment", FF),
        bind(FF) {
          FF.updateFloat(iF, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(FF, cF) {
          if ("fragment" !== FF) return null;
          const IF = (0, AF.O)(cF, `vec4 ${oF}(sampler2D s, vec2 uv, float bias)`, `fn ${oF}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            KF = (0, AF.O)(cF, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            sF = `${(0,AF.S)(cF,"vDiffuseUV")} + uvOffset`,
            uF = (0, AF.O)(cF, `${oF}(diffuseSampler, ${sF}, ${(0,AF.Db)(cF,iF)})`, `${oF}(diffuseSampler, diffuseSamplerSampler, ${sF}, ${(0,AF.Db)(cF,iF)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${IF} {\n\t\t\t\t\t${(0,AF.G)(cF,"vec4","texel",KF)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,AF.r)(cF,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,AF.r)(cF,"vec3","0.0")}, ${(0,AF.r)(cF,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, AF.K)(cF)]: `baseColor = ${uF};`
          }
        }
      };
    (0, uF.n)(GF)
  },
  44491: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      CapeMaterialPlugin: () => tF,
      HueTintMaterialPlugin: () => RF,
      LifeformMaterialPlugin: () => pF,
      OverlayMaterialPlugin: () => fF
    });
    var KF = IF(44494),
      sF = IF(40990);
    class AF extends((0, KF.h)(sF.b)) {}(0, KF.i)(sF.b, AF);
    var uF = IF(40321);
    class iF extends((0, KF.h)(uF.h)) {}(0, KF.i)(uF.h, iF);
    var bF = IF(40833);
    class oF extends((0, KF.h)(bF.i)) {}(0, KF.i)(bF.i, oF);
    var rF = IF(40341),
      GF = IF(43718),
      kF = IF(40337);
    class QF extends((0, KF.h)(kF.e)) {
      constructor(FF, cF, IF) {
        super(FF, cF, IF), (0, rF.l)(FF)
      }
      dispose(FF) {
        (0, rF.p)(this._material), super.dispose(FF)
      }
    }(0, KF.i)(kF.e, QF), (0, kF.h)({
      disableUnusedSpecularTerm: KF.d,
      isLightingDisabled: FF => FF instanceof GF.StandardMaterial && FF.disableLighting
    });
    var YF = IF(41728);
    class zF extends((0, KF.h)(YF.f)) {}(0, KF.i)(YF.f, zF);
    var BF = IF(41839),
      JF = IF(40188),
      SF = IF(41114),
      VF = IF(40333);
    class tF extends((0, KF.h)(BF.d)) {}(0, KF.i)(BF.d, tF);
    class RF extends((0, KF.h)(JF.c)) {}(0, KF.i)(JF.c, RF);
    class pF extends((0, KF.h)(SF.n)) {}(0, KF.i)(SF.n, pF);
    class fF extends((0, KF.h)(VF.d)) {}(0, KF.i)(VF.d, fF)
  },
  10878: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      e: () => uF,
      i: () => iF,
      j: () => bF
    });
    var KF = IF(34);
    const sF = "touchSprintChanged";
    let AF = !0;

    function uF() {
      return AF
    }

    function iF(FF) {
      FF !== AF && (AF = FF, KF.k.YG(sF, FF))
    }

    function bF(FF, cF) {
      return null !== FF && null !== cF && FF > cF
    }
  },
  44494: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => hF,
      h: () => VF,
      i: () => EF
    });
    var KF = IF(43718),
      sF = IF(44499),
      AF = IF(44553),
      uF = IF(44508),
      iF = IF(40813),
      bF = IF(40816),
      oF = IF(40821),
      rF = IF(40825),
      GF = IF(40298),
      kF = IF(40249),
      QF = IF(40253),
      YF = IF(44512),
      zF = IF(40220),
      BF = IF(40239),
      JF = IF(40205);

    function SF(FF, cF) {
      return Object.assign((function(FF, IF, KF, sF) {
        return cF(this.featureState, FF, IF, KF, sF)
      }), {
        fG: FF
      })
    }

    function VF(FF) {
      const cF = class extends YF.c {
          constructor(cF, IF) {
            const KF = (0, BF.gb)(cF),
              sF = KF && (0, BF.C)(KF, FF.name);
            for (var AF = arguments.length, uF = new Array(AF > 2 ? AF - 2 : 0), iF = 2; iF < AF; iF++) uF[iF - 2] = arguments[iF];
            super(cF, FF.name, FF.priority, sF ? sF.defines : FF.defines(...uF), !1), this.featureState = void 0, this.featureState = IF, this._pluginManager._addPlugin(this), this._enable(!0), (0, BF.D)(this._material, FF, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return FF.className
          }
          isCompatible(FF) {
            return FF === JF.e.GLSL || FF === JF.e.WGSL
          }
        },
        IF = (0, zF.j)(FF);
      for (const [KF, sF] of Object.entries(zF.e)) {
        const AF = FF[KF];
        if (AF) {
          const FF = IF[KF];
          Object.defineProperty(cF.prototype, sF, {
            value: SF(AF, FF),
            writable: !0,
            configurable: !0
          })
        }
      }
      return cF
    }
    class tF extends(VF(iF.c)) {}
    var RF = IF(43286),
      pF = IF(44520),
      fF = IF(44522);

    function MF(FF, cF, IF) {
      return (0, fF.h)(IF, cF.urls, (() => async function(FF, cF, IF) {
        const {
          width: KF
        } = FF[0].getSize(), sF = FF.map(((FF, IF) => {
          var sF;
          const AF = Math.round(FF.getSize().height / KF),
            uF = null === cF || void 0 === cF ? void 0 : cF[IF];
          return {
            pixels: uF && uF.byteLength === KF * KF * AF * 4 ? uF : null !== (sF = eF.get(FF.getInternalTexture())) && void 0 !== sF ? sF : FF._readPixelsSync(),
            layers: AF
          }
        })), AF = Math.min(IF.gY().getCaps().texture2DArrayMaxLayerCount, 256), iF = (0, fF.e)(sF, KF, AF).map((FF => {
          let {
            pixels: cF,
            layers: sF
          } = FF;
          return {
            atlas: new pF.e(cF, KF, KF, sF, RF.d.TEXTUREFORMAT_RGBA, IF, !0, !1, uF.b.NEAREST_NEAREST_MIPLINEAR),
            layers: sF
          }
        }));
        return FF.forEach(((FF, cF) => {
          const KF = FF.getInternalTexture();
          eF.has(KF) || (! function(FF, cF) {
            const IF = cF.createRawTexture(new Uint8Array(4), 1, 1, RF.d.TEXTUREFORMAT_RGBA, !1, !1, uF.b.NEAREST_SAMPLINGMODE);
            FF._hardwareTexture.release(), cF.unbindAllTextures(), IF._swapAndDie(FF, !1)
          }(KF, IF.gY()), eF.set(KF, sF[cF].pixels))
        })), iF
      }(FF, cF.pixels, IF)))
    }
    const eF = new WeakMap;
    var DF = IF(40827);
    class LF extends(VF(bF.h)) {
      constructor(FF, cF) {
        super(FF, cF), this.loaded = new Set, this.mirrors = void 0, this.mirrors = cF.textures.map((FF => FF.mirror)), cF.useWebGL2 && !cF.imagesPerAtlas.length && cF.textureAtlases.splice(0, cF.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((FF, cF) => {
          FF.onLoadObservable.add((FF => {
            this.setTextureArrayData(FF, cF).catch((FF => {
              console.error(`Failed to build the texture arrays, at atlas ${cF}`, FF)
            }))
          }))
        })), (0, DF.h)(cF, FF.shaderLanguage)
      }
      async setTextureArrayData(FF, cF) {
        const IF = this.featureState,
          {
            width: KF,
            height: sF
          } = FF.getSize(),
          AF = this._material.shaderLanguage;
        if (!IF.useWebGL2) return void(0, DF.f)(this._material, IF, cF, KF, Math.round(sF / KF), AF);
        if (this.loaded.add(cF), this.loaded.size < this.mirrors.length) return;
        const uF = await MF(this.mirrors, IF.sources, this._material.vN());
        (0, DF.b)(this._material, IF, uF, KF, AF)
      }
    }
    var CF = IF(44528),
      xF = IF(43773),
      aF = IF(40068),
      qF = IF(44536),
      PF = IF(43880),
      TF = IF(43762),
      dF = IF(44479),
      XF = IF(40491),
      yF = IF(44545);
    class lF extends CF.c {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const HF = {
      Mesh: qF.e,
      TransformNode: dF.d,
      zG: CF.c,
      VertexBuffer: CF.f,
      BoundingInfo: xF.d,
      vY: aF.vY,
      ArenaBuffer: lF,
      SubMesh: TF.e,
      VertexData: PF.d,
      MirroredGeometry: yF.e,
      meshFromArrays: yF.f,
      plainMeshFromArrays: yF.j
    };
    (0, XF.f)(HF);
    var OF = IF(40341);
    class UF extends(VF(rF.i)) {
      constructor(FF, cF) {
        if (super(FF, cF), FF instanceof KF.StandardMaterial && cF.dirLightCount > 0) {
          const cF = FF,
            IF = cF._blockDirtyMechanism;
          cF._blockDirtyMechanism = !0, FF.disableLighting = !0, cF._blockDirtyMechanism = IF;
          const KF = (0, BF.gb)(FF);
          KF && (KF.disableLighting = !0, (0, BF.fb)(KF))
        }(0, OF.l)(FF)
      }
      dispose(FF) {
        (0, OF.p)(this._material), super.dispose(FF)
      }
    }

    function hF(FF, cF) {
      if (!(cF instanceof KF.StandardMaterial) || cF.specularTexture) return;
      const {
        r: IF,
        g: sF,
        b: AF
      } = cF.specularColor;
      0 === IF && 0 === sF && 0 === AF && (FF.SPECULARTERM = !1)
    }(0, rF.f)({
      disableUnusedSpecularTerm: hF
    });
    var mF = IF(40261),
      nF = IF(40503);
    const ZF = new RegExp(`^#define ${oF.d}\\s*$`, "m");
    class jF extends(VF(oF.j)) {
      constructor(FF, cF) {
        super(FF, cF), this.lY = !1, cF.ditherOnlyWhileFading && (nF.d.add(FF), this.prewarmDitherTwins(FF))
      }
      prewarmDitherTwins(FF) {
        const cF = new WeakSet;
        FF.onEffectCreatedObservable.add((IF => {
          let {
            effect: KF,
            subMesh: sF
          } = IF;
          if (this.featureState.prewarmingDither || cF.has(KF)) return;
          cF.add(KF);
          const AF = null === sF || void 0 === sF ? void 0 : sF.getMesh();
          AF && !ZF.test(KF.defines) && FF.vN().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(AF) || cF.delete(KF)
          }))
        }))
      }
      prewarmDither(FF) {
        if (this.lY || FF.Ix()) return !1;
        const cF = new TF.e(0, 0, 0, 0, 0, FF, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(FF, cF)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== cF.effect
      }
      dispose(FF) {
        this.lY = !0, super.dispose(FF)
      }
    }
    class NF extends(VF(GF.e)) {}
    const wF = new Map;

    function EF(FF, cF) {
      wF.set(FF, cF)
    }
    EF(iF.c, tF), EF(bF.h, LF), EF(oF.j, jF), EF(rF.i, UF), EF(GF.e, NF), (0, kF.e)({
      create: (FF, cF) => {
        const IF = new KF.StandardMaterial(FF.name, cF);
        return (0, mF.v)(FF, IF), IF.detailMap._pluginDefineNames
      },
      write: (FF, cF, IF) => {
        (0, mF.Y)(FF.mirror, cF, IF)
      },
      addFeature: (FF, cF, IF) => {
        const KF = wF.get(cF.feature);
        if (!KF) throw new Error(`${cF.feature.name} has no plugin class (registerPluginClass)`);
        new KF(FF.mirror, cF.state, ...IF)
      },
      texture: (FF, cF, IF) => {
        let {
          url: KF,
          noMipmap: sF,
          invertY: AF,
          samplingMode: iF,
          data: bF,
          sets: oF
        } = IF;
        if (!bF) {
          const IF = new uF.b(KF, cF, sF, AF, iF);
          return Object.assign(IF, oF), void(0, QF.J)(FF, IF)
        }
        const rF = {},
          GF = new Promise(((FF, cF) => {
            rF.onLoad = FF, rF.onError = (FF, IF) => {
              cF(new Error(`${bF.context}: ${(null===IF||void 0===IF?void 0:IF.message)||FF||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: kF,
            bytes: YF,
            label: zF
          } = bF,
          BF = {
            noMipmap: sF,
            invertY: !1,
            samplingMode: iF,
            ...rF,
            mimeType: kF,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          JF = new uF.b(null, cF, BF);
        mF.y.set(JF, GF), Object.assign(JF, oF), JF.updateURL(KF, YF);
        const SF = JF.getInternalTexture();
        SF && (SF.label = zF), FF.uvSet = JF.coordinatesIndex, FF.matrix.set((0, mF.S)(JF)), (0, QF.J)(FF, JF)
      },
      cube: (FF, cF, IF) => {
        let {
          rootUrl: KF,
          files: AF,
          noMipmap: iF,
          luminance: bF
        } = IF;
        const {
          samplingMode: oF
        } = FF.sampler, rF = oF === (0, QF.C)(iF) ? null : () => {
          (0, mF.R)(GF, oF)
        }, GF = new sF.e(KF, cF, null, iF, AF, rF, null, (0, QF.A)(bF));
        GF.coordinatesMode = uF.b.SKYBOX_MODE, (0, QF.J)(FF, GF)
      },
      canvas: (FF, cF, IF) => {
        let {
          width: KF,
          height: sF,
          mipmaps: iF,
          samplingMode: bF,
          hasAlpha: oF = !1,
          wrap: rF = uF.b.CLAMP_ADDRESSMODE
        } = IF;
        const GF = new AF.b(cF, {
          width: KF,
          height: sF
        }, FF, iF, bF);
        GF.hasAlpha = oF, GF.wrapU = rF, GF.wrapV = rF;
        const kF = (0, mF.G)(GF);
        return (0, mF.I)(kF, GF), kF
      }
    })
  },
  44545: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF,
      f: () => GF,
      j: () => kF
    });
    var KF = IF(44528),
      sF = IF(43527),
      AF = IF(43773),
      uF = IF(43884),
      iF = IF(44536),
      bF = IF(43880),
      oF = IF(40381);
    class rF extends uF.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (FF, cF) => {
          this.releaseUnlessInstanced(cF)
        }, this.onLinked = null
      }
      link(FF) {
        var cF;
        (0, oF.k)(FF), this.model = FF, null === (cF = this.onLinked) || void 0 === cF || cF.call(this, FF)
      }
      relink() {
        this.release();
        const FF = [];
        for (const sF of Object.values(this._vertexBuffers))
          if (!sF.getIsInstanced()) {
            const {
              byteOffset: cF,
              byteStride: IF,
              type: KF,
              normalized: AF
            } = sF;
            FF.push({
              kind: sF.getKind(),
              data: sF.getData(),
              offset: cF,
              stride: IF,
              components: sF.getSize(),
              glType: KF,
              isNormalized: AF
            })
          } const cF = this._indices.length ? this._indices : null,
          {
            minimum: IF,
            maximum: KF
          } = this.extend;
        this.link(new oF.d(FF, cF, this.getTotalVertices(), new Float64Array(IF.fuF()), new Float64Array(KF.fuF())))
      }
      copy(FF) {
        if (!this.model) return super.copy(FF);
        const cF = new rF(FF, this.vN()),
          IF = this.MuF(void 0, !0);
        IF && cF.setIndices(IF);
        let uF = !1;
        for (const AF in this._vertexBuffers) {
          const FF = this._vertexBuffers[AF],
            IF = FF.getData();
          if (!IF) continue;
          const iF = FF.getSize(),
            {
              type: bF,
              byteOffset: oF,
              byteStride: rF,
              normalized: GF
            } = FF;
          uF ||= FF.isUpdatable();
          const kF = FF.getIsInstanced() ? (IF instanceof Array ? 4 * IF.length : IF.byteLength) / rF : this.getTotalVertices(),
            QF = (0, sF.o)(IF, iF, bF, oF, rF, kF, !0),
            YF = {
              updatable: FF.isUpdatable(),
              stride: iF,
              type: bF,
              normalized: GF,
              takeBufferOwnership: !0,
              instanced: FF.getIsInstanced()
            };
          cF.setVerticesBuffer(new KF.f(this.gY(), QF, AF, YF), kF)
        }
        return cF._updatable = uF, cF._boundingInfo = new AF.d(this.extend.minimum, this.extend.maximum), cF.relink(), cF
      }
      static mergeMeshes(FF, cF, IF, KF, sF, AF) {
        const bF = FF[0].vN(),
          oF = new iF.e(FF[0].name + "_merged", bF),
          GF = new rF(uF.d.RandomId(), bF, void 0, !1, oF);
        try {
          if (!iF.e.MergeMeshes(FF, cF, IF, oF, sF, AF)) return oF.dispose(), null
        } catch (kF) {
          throw oF.dispose(), kF
        }
        return GF.relink(), oF
      }
      removeVerticesData(FF) {
        this.releaseUnlessInstanced(FF), super.removeVerticesData(FF)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(FF) {
        var cF;
        FF && null !== (cF = this.getVertexBuffer(FF)) && void 0 !== cF && cF.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, oF.q)(this.model), this.model = null)
      }
    }

    function GF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new iF.e(FF, IF);
      const sF = (0, oF.i)(cF),
        {
          positions: AF,
          normals: GF,
          uvs: kF,
          indices: QF,
          named: YF = {}
        } = cF,
        zF = new bF.d;
      zF.positions = AF, zF.normals = null !== GF && void 0 !== GF ? GF : null, zF.uvs = null !== kF && void 0 !== kF ? kF : null, zF.indices = QF;
      const BF = new rF(uF.d.RandomId(), IF, zF, !1, KF);
      for (const {
          kind: uF,
          components: iF
        }
        of sF.vertexAttributes) uF in YF && KF.setVerticesData(uF, YF[uF], !1, iF);
      return BF.link(sF), KF
    }

    function kF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const sF = new iF.e(FF, IF),
        {
          positions: AF,
          normals: uF,
          uvs: oF,
          indices: rF
        } = cF;
      return Object.assign(new bF.d, {
        positions: AF,
        normals: uF,
        uvs: oF,
        indices: rF
      }).applyToMesh(sF, KF), sF
    }
  },
  44522: (FF, cF, IF) => {
    function KF(FF, cF, IF) {
      const KF = cF * cF * 4,
        sF = FF[0].layers,
        AF = sF * (FF.length - 1) + FF[FF.length - 1].layers,
        uF = new Uint8Array(AF * KF);
      FF.forEach(((cF, IF) => {
        const AF = IF + 1 < FF.length ? Math.min(cF.layers, sF) : cF.layers;
        uF.set(new Uint8Array(cF.pixels.buffer, cF.pixels.byteOffset, AF * KF), IF * sF * KF)
      }));
      const iF = Math.max(1, Math.min(AF, IF || AF));
      if (iF === AF) return [{
        pixels: uF,
        layers: AF
      }];
      const bF = [];
      for (let oF = 0; oF < AF; oF += iF) {
        const FF = Math.min(AF, oF + iF);
        bF.push({
          pixels: uF.slice(oF * KF, FF * KF),
          layers: FF - oF
        })
      }
      return bF
    }
    IF.d(cF, {
      e: () => KF,
      h: () => AF
    });
    const sF = new WeakMap;

    function AF(FF, cF, IF) {
      var KF, AF;
      const uF = null !== (KF = sF.get(FF)) && void 0 !== KF ? KF : new Map;
      sF.set(FF, uF);
      const iF = null !== (AF = uF.get(cF[0])) && void 0 !== AF ? AF : [];
      uF.set(cF[0], iF);
      const bF = iF.find((FF => FF.urls.length === cF.length && FF.urls.every(((FF, IF) => FF === cF[IF]))));
      if (bF) return bF.built;
      const oF = {
        urls: [...cF],
        built: IF()
      };
      return iF.push(oF), oF.built.catch((() => {
        iF.splice(iF.indexOf(oF), 1)
      })), oF.built
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);