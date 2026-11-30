export const id = 181;
export const ids = [181];
export const modules = {
  43443: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => kC,
      g: () => vC,
      k: () => cC,
      l: () => bC,
      p: () => hC
    });
    var oC = lC(1355),
      aC = lC(3271),
      PC = lC(39228),
      AC = lC(39614);
    class KC {
      constructor(CC, DC) {
        this.pose = CC, this.nodes = void 0, this.nodes = CC.boneNames.map((CC => DC.get(CC)))
      }
      write(CC) {
        this.pose.pose(CC), (0, AC.r)(this.pose, this.nodes)
      }
    }

    function LC(CC) {
      CC.unfreezeWorldMatrix();
      for (const DC of CC.getChildren()) LC(DC)
    }
    async function vC(CC, DC, lC, oC) {
      let {
        keepTransforms: aC,
        backFaceCulling: AC
      } = oC;
      const KC = await (0, PC.i)(DC, CC),
        vC = (0, PC.c)(null !== lC && void 0 !== lC ? lC : DC, CC, void 0, AC);
      (0, PC.m)(KC, vC, {
        keepTransforms: aC,
        backFaceCulling: AC,
        onProcessedMesh: DC => {
          CC.taC(DC, !1), DC.isVisible = !1
        }
      });
      for (const PC of KC.rootNodes) LC(PC);
      return KC
    }

    function bC(CC, DC) {
      for (const lC of [CC, ...CC.getChildMeshes()]) "isVisible" in lC && (lC.isVisible = DC)
    }

    function cC(CC) {
      const DC = new Map;
      for (const lC of CC.getNodes()) DC.set(lC.name, lC);
      return DC
    }

    function hC(CC, DC, lC, oC) {
      bC(CC, !0), (0, PC.q)(CC, DC.overlayColour), lC.attachTransformNode(CC, oC, lC.getNamedNode(oC, DC.destNode))
    }
    class kC {
      constructor(CC, DC, lC) {
        this.mr = CC, this.thinInstMgr = DC, this.iH = lC, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(CC, DC, lC) {
        const oC = (0, PC.g)(CC, DC);
        return oC in this.modelCache || (this.modelCache[oC] = (async () => {
          try {
            const oC = cC(await vC(this.mr, CC, DC, {
                keepTransforms: void 0 !== lC,
                backFaceCulling: !1
              })),
              aC = void 0 === lC ? null : (0, AC.n)(lC, (CC => {
                const DC = oC.get(CC);
                return DC ? (0, AC.j)(DC) : null
              }));
            return {
              nodesByName: oC,
              bones: null === aC ? null : new KC(aC, oC)
            }
          } catch (aC) {
            throw delete this.modelCache[oC], console.error(`Failed to load preview attachment ${oC}:`, aC), aC
          }
        })()), this.modelCache[oC]
      }
      async update(CC, DC) {
        var lC;
        const {
          thinInstMgr: PC,
          iH: AC
        } = this;
        this.cosmeticNames[CC] = DC;
        const KC = this.attachmentsByType[CC];
        if (KC)
          for (const {
              mesh: aC,
              destNode: vC,
              bones: cC
            }
            of KC) {
            null !== cC && (0, oC.fb)(this.shownBones, cC), bC(aC, !1);
            const CC = PC.getNamedNode(AC, vC);
            PC.detachTransformNodeIfFound(aC, AC, CC)
          }
        this.attachmentsByType[CC] = [];
        const LC = (0, aC.k)(CC, DC);
        if (null !== LC && void 0 !== LC && null !== (lC = LC.attachments) && void 0 !== lC && lC.length)
          for (const oC of LC.attachments) {
            let lC;
            try {
              lC = await this.loadModel(oC.modelGlb, oC.texture, oC.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[CC] !== DC) return;
            const aC = lC.nodesByName.get(oC.modelNode);
            aC ? (hC(aC, oC, PC, AC), this.attachmentsByType[CC].push({
              mesh: aC,
              destNode: oC.destNode,
              bones: lC.bones
            }), null !== lC.bones && this.shownBones.push(lC.bones)) : console.error(`Preview attachment node ${oC.modelNode} not found in ${oC.modelGlb}`)
          }
      }
      writePoses(CC) {
        for (const DC of this.shownBones) DC.write(CC)
      }
    }
  },
  43420: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      openMobLineupPreview: () => fC,
      openMobPreview: () => mC,
      openPetPreview: () => GC
    });
    var oC = lC(42352),
      aC = lC(42639),
      PC = lC(43429),
      AC = lC(39266),
      KC = lC(39136),
      LC = lC(42788),
      vC = lC(43441),
      bC = lC(40543),
      cC = lC(39222),
      hC = lC(39194),
      kC = lC(39131),
      QC = lC(40447),
      rC = lC(40438),
      yC = lC(40187),
      iC = lC(39228),
      XC = lC(2551),
      RC = lC(43443),
      EC = lC(3271);
    const xC = new Map;

    function nC(CC, DC) {
      const lC = function(CC) {
        return CC.flatMap((CC => {
          var DC;
          let [lC, oC] = CC;
          const aC = void 0 === oC || null === (DC = (0, EC.k)(lC, oC)) || void 0 === DC ? void 0 : DC.attachments;
          return null !== aC && void 0 !== aC ? aC : []
        }))
      }(DC).map((DC => function(CC, DC) {
        let {
          modelGlb: lC,
          texture: oC,
          animation: aC
        } = DC;
        const PC = void 0 !== aC,
          AC = `${(0,iC.g)(lC,oC)}|${PC}`;
        let KC = xC.get(AC);
        return KC || (KC = (0, RC.g)(CC, lC, oC, {
          keepTransforms: PC,
          backFaceCulling: !1
        }).then(RC.k, (CC => {
          throw xC.delete(AC), CC
        })), xC.set(AC, KC)), KC
      }(CC, DC).then((CC => ({
        attachment: DC,
        nodes: CC
      })), (CC => (console.error(`Mob preview: could not load ${DC.modelGlb}`, CC), null)))));
      return Promise.all(lC).then((CC => CC.filter((CC => null !== CC))))
    }
    var wC = lC(40227),
      uC = lC(40207),
      jC = lC(39893),
      SC = lC(39695);
    lC(43451), lC(43008), lC(43457);
    const BC = 22,
      sC = 13,
      ZC = Math.PI - Math.PI / 16,
      UC = 6,
      TC = Math.PI / 4;
    let dC = null;
    const MC = {},
      IC = new Map;

    function eC() {
      if (null !== dC) return dC;
      const CC = document.createElement("canvas");
      CC.classList.add("MobPreviewCanvas");
      const DC = new oC.b(CC, !0, {
        preserveDrawingBuffer: !0
      });
      DC.FaC = (0, XC.e)().wc.engine.FaC;
      const lC = new aC.e(DC);
      lC.clearColor = new AC.e(0, 0, 0, 0), lC.ambientColor = new AC.Color3(1, 1, 1);
      const vC = new PC.d("ci", Math.PI / 2, Math.PI / 2, BC, KC.tQ.Zero(), lC),
        bC = new LC.b("light", new KC.tQ(-.1, 1, -.3), lC);
      return bC.diffuse = new AC.Color3(1, 1, 1), bC.specular = new AC.Color3(1, 1, 1), bC.groundColor = new AC.Color3(.5, .5, .5), dC = {
        engine: DC,
        mr: lC,
        canvas: CC,
        camera: vC
      }, dC
    }

    function qC(CC) {
      return MC[CC] ??= (0, yC.r)(CC, eC().mr, !0).catch((DC => {
        throw delete MC[CC], DC
      })), MC[CC]
    }

    function tC(CC) {
      let DC = IC.get(CC);
      return DC || (DC = jC.u[CC].loadModel(eC().mr, !1).then((CC => (CC.fn(!1), CC)), (DC => {
        throw IC.delete(CC), DC
      })), IC.set(CC, DC)), DC
    }

    function FC() {
      return 2 * BC * Math.tan(eC().camera.fov / 2)
    }

    function JC(CC) {
      var DC, lC, oC;
      let {
        mobType: aC,
        variation: PC,
        animation: AC
      } = CC, LC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, EC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const xC = null !== (DC = null === LC || void 0 === LC ? void 0 : LC.size) && void 0 !== DC ? DC : 1,
        BC = null !== (lC = null === LC || void 0 === LC ? void 0 : LC.cosmetics) && void 0 !== lC ? lC : [],
        UC = null !== (oC = null === LC || void 0 === LC ? void 0 : LC.qB) && void 0 !== oC ? oC : null;
      let TC = !1,
        dC = null,
        MC = null;
      const {
        engine: IC,
        mr: JC
      } = eC(), OC = JC.onBeforeRenderObservable.add((() => {
        var CC;
        null === (CC = MC) || void 0 === CC || CC.render(IC.getDeltaTime())
      })), VC = null === UC ? null : tC(UC).catch((CC => (console.error(`Mob preview: could not load ${UC}`, CC), null)));
      return Promise.all([qC(aC), VC, nC(eC().mr, BC)]).then((CC => {
        var DC, lC, oC, nC;
        let [IC, qC, tC] = CC;
        if (TC) return;
        const JC = (0, XC.e)().wc.kH,
          {
            hitBoxDimensions: OC
          } = (0, bC.d)(aC),
          VC = sC / Math.max(OC.height, OC.width);
        if (dC = (0, yC.i)(aC, VC * xC, !0, !0), JC.setPosition(dC, EC, -OC.height * VC / 2 + (null !== (DC = null === LC || void 0 === LC ? void 0 : LC.lift) && void 0 !== DC ? DC : 0) * FC(), 0), JC.setRotationEulerY(dC, ZC), IC.meshApi instanceof uC.c && BC.length > 0) {
          for (const [CC, DC] of BC) IC.meshApi.updatePlayerCosmetic(null, dC, CC, DC, !0);
          ! function(CC, DC) {
            const lC = (0, XC.e)().wc.kH;
            for (const {
                attachment: PC,
                nodes: AC
              }
              of CC) {
              const CC = AC.get(PC.modelNode);
              if (!CC) {
                console.error(`Mob preview: attachment node ${PC.modelNode} not found in ${PC.modelGlb}`);
                continue
              }
              let KC = null;
              try {
                KC = (0, iC.b)(CC, `${CC.name}Worn`), (0, RC.p)(KC, PC, lC, DC)
              } catch (aC) {
                var oC;
                console.error(`Mob preview: could not wear ${PC.modelNode} of ${PC.modelGlb}`, aC), null === (oC = KC) || void 0 === oC || oC.dispose()
              }
            }
          }(tC, dC)
        } else IC.meshApi.updateVariation(dC, aC, null !== PC && void 0 !== PC ? PC : "default");
        null !== UC && null !== qC && function(CC, DC, lC, oC) {
          var aC;
          const PC = jC.u[CC],
            AC = (0, QC.k)();
          (0, QC.f)(PC, null === (aC = (0, wC.b)(lC).meshMetadata.heldItemPositionParams) || void 0 === aC ? void 0 : aC.itemOffset, AC);
          const LC = SC.c * AC.xc.y,
            bC = AC.usesQuaternion ? AC.quaternion : KC.Quaternion.FromEulerVector(AC.rotation),
            cC = new vC.d(`${DC.name}Hand`, eC().mr);
          cC.position.mF((0, rC.c)(AC.position, bC, LC, PC.heldModelOffsetY())), cC.rotationQuaternion = bC, cC.xc.set(AC.xc.x, LC, AC.xc.z), DC.clone(`${DC.name}Held`, cC).fn(!0);
          const hC = (0, XC.e)().wc.kH;
          hC.attachTransformNode(cC, oC, hC.getNamedNode(oC, "ArmRightMesh"))
        }(UC, qC, aC, dC), JC.set(dC, "aOpacity", 1);
        const HC = null !== (lC = (0, wC.b)(aC).meshMetadata.lifeformTypeForModelOverride) && void 0 !== lC ? lC : aC;
        MC = new kC.AnimatorState, MC.thinInstMgr = JC, MC.iH = dC, MC.vaC = JC.naC(dC, 0), MC.modelLifeformType = HC, MC.nodeNameAliases = null !== (oC = null === (nC = (0, cC.c)(HC)) || void 0 === nC ? void 0 : nC.nodeNameAliases) && void 0 !== oC ? oC : null, MC.startAnimation(AC, hC.d.Movement)
      })).catch((CC => {
        console.error(`Mob preview: could not load ${aC}`, CC)
      })), () => {
        TC = !0, JC.onBeforeRenderObservable.remove(OC), null !== dC && (0, XC.e)().wc.kH.delete(dC)
      }
    }

    function OC(CC, DC) {
      return JC({
        mobType: "NPC",
        variation: null,
        animation: CC.animation
      }, CC, DC)
    }

    function VC(CC) {
      let {
        mobType: DC,
        variation: lC,
        metaInfo: oC,
        tamed: aC
      } = CC, PC = !1, AC = null, KC = 0;
      const LC = (0, XC.e)(),
        vC = LC.wc.kH,
        bC = CC => {
          KC += TC * (CC / 1e3) % (2 * Math.PI), vC.setRotationEulerY(AC, KC)
        };
      return qC(DC).then((CC => {
        if (PC) return;
        AC = (0, yC.i)(DC, UC, !0, !0), vC.setPosition(AC, 0, -UC, 0), CC.meshApi.updateVariation(AC, DC, lC);
        const KC = {
          wool: "Sheared" !== oC,
          saddle: "Saddled" === oC,
          antlers: "Antlers" === oC,
          collar: aC
        };
        for (const [DC, lC] of Object.entries(KC)) vC.hasGroup(AC, DC) && CC.meshApi.setMeshGroupVisibility(AC, DC, lC);
        vC.set(AC, "aOpacity", 1), LC.on("renderTickBegin", bC)
      })).catch((CC => {
        console.error(`Pet preview: could not load ${DC}`, CC)
      })), () => {
        PC = !0, LC.off("renderTickBegin", bC), null !== AC && vC.delete(AC)
      }
    }
    class HC {
      constructor(CC, DC) {
        this.place = DC, this.remove = null;
        const {
          engine: lC,
          mr: oC,
          canvas: aC
        } = eC();
        CC.appendChild(aC), lC.resize(), lC.runRenderLoop((() => {
          oC.render()
        }))
      }
      show(CC) {
        var DC;
        null === (DC = this.remove) || void 0 === DC || DC.call(this), this.remove = this.place(CC)
      }
      resize(CC, DC) {
        const {
          engine: lC,
          canvas: oC
        } = eC();
        oC.width = CC, oC.height = DC, lC.resize()
      }
      close() {
        var CC;
        eC().engine.stopRenderLoop(), null === (CC = this.remove) || void 0 === CC || CC.call(this), this.remove = null
      }
    }
    class WC {
      constructor(CC) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new HC(CC, (() => () => {}))
      }
      show(CC) {
        CC.figures !== this.view.figures && this.preload(CC.figures), this.view = CC, this.place()
      }
      resize(CC, DC) {
        this.preview.resize(CC, DC), this.aspect = CC / DC, this.place()
      }
      close() {
        this.preview.close();
        for (const CC of this.placed) null === CC || void 0 === CC || CC.remove();
        this.placed = []
      }
      preload(CC) {
        const DC = () => {};
        qC("NPC").catch(DC);
        for (const {
            qB: lC,
            cosmetics: oC
          }
          of CC) null !== lC && tC(lC).catch(DC), nC(eC().mr, oC).catch(DC)
      }
      place() {
        const {
          figures: CC,
          shown: DC
        } = this.view, lC = CC.map(((lC, oC) => {
          var aC;
          const PC = null !== (aC = this.placed[oC]) && void 0 !== aC ? aC : null;
          if (!DC[oC]) return null === PC || void 0 === PC || PC.remove(), null;
          const AC = (KC = (oC + .5) / CC.length, LC = this.aspect, (.5 - KC) * FC() * LC);
          var KC, LC;
          return null !== PC && PC.figure === lC && PC.x === AC ? PC : (null === PC || void 0 === PC || PC.remove(), {
            figure: lC,
            x: AC,
            remove: OC(lC, AC)
          })
        }));
        for (const oC of this.placed.slice(CC.length)) null === oC || void 0 === oC || oC.remove();
        this.placed = lC
      }
    }

    function mC(CC) {
      return new HC(CC, JC)
    }

    function fC(CC) {
      return new WC(CC)
    }

    function GC(CC) {
      return new HC(CC, VC)
    }
  },
  40924: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => hC
    });
    var oC = lC(39276),
      aC = lC(39384),
      PC = lC(39367),
      AC = lC(39297),
      KC = lC(39279);

    function LC(CC) {
      return `\n\t\t\t\t${(0,KC.A)(CC,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, KC.C)(CC, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, KC.C)(CC, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, KC.o)(CC, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function vC(CC, DC) {
      let lC = (0, KC.Bb)(CC, "skele" + (DC - 1));
      for (let aC = DC - 2; aC >= 0; aC--) lC = (0, KC.tb)(CC, `boneIdx == ${aC}`, (0, KC.Bb)(CC, `skele${aC}`), lC);
      const oC = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,KC.C)(CC,"int","boneIdx",(0,KC.wb)(CC,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,KC.C)(CC,"vec3","bone",lC)}\n\t\t\t\t${(0,KC.C)(CC,"vec2","pivot",(0,KC.o)(CC,"vec2","0.0",`${(0,KC.Kb)(CC,"position")}.z`))}\n\t\t\t\t${(0,KC.ab)(CC)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${oC}));`:`positionUpdated.yz += ${oC};`}\n\t\t`
    }

    function bC(CC) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,KC.o)(CC,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const cC = {
        x: 0,
        y: 0,
        z: 0,
        Nb(CC, DC) {
          return this.x = CC[DC], this.y = CC[DC + 1], this.z = CC[DC + 2], this
        }
      },
      hC = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (CC, DC) => ({
          ...(0, oC.d)("CAPE"),
          BLOXD_CAPE_BONES: `${CC}`,
          BLOXD_CAPE_MAX_Y: (0, aC.Bb)(DC)
        }),
        getUniforms(CC) {
          return (0, PC.c)(function(CC) {
            const DC = [];
            for (let lC = 0; lC < CC; lC++) DC.push({
              name: `skele${lC}`,
              type: "highp vec3"
            });
            return DC
          }(this.skeleLen), "vertex", CC)
        },
        bind(CC) {
          for (let DC = 0; DC < this.skeleLen; DC++) CC.updateVector3(`skele${DC}`, cC.Nb(this.skele, 3 * DC))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(CC, DC) {
          return "vertex" !== CC ? null : {
            CUSTOM_VERTEX_DEFINITIONS: LC(DC),
            CUSTOM_VERTEX_UPDATE_POSITION: vC(DC, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: bC(DC)
          }
        }
      };
    (0, AC.n)(hC)
  },
  40823: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => bC,
      g: () => cC
    });
    var oC = lC(39276),
      aC = lC(39367),
      PC = lC(39279),
      AC = lC(39297);
    const KC = "bloxdTextLodBias",
      LC = [{
        name: KC,
        type: "float"
      }],
      vC = "bloxdTextSample",
      bC = {
        planes: -.5,
        boards: -.5
      },
      cC = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, oC.d)("TEXT_SAMPLER"),
        getUniforms: CC => (0, aC.c)(LC, "fragment", CC),
        bind(CC) {
          CC.updateFloat(KC, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(CC, DC) {
          if ("fragment" !== CC) return null;
          const lC = (0, PC.J)(DC, `vec4 ${vC}(sampler2D s, vec2 uv, float bias)`, `fn ${vC}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            oC = (0, PC.J)(DC, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            aC = `${(0,PC.T)(DC,"vDiffuseUV")} + uvOffset`,
            AC = (0, PC.J)(DC, `${vC}(diffuseSampler, ${aC}, ${(0,PC.Bb)(DC,KC)})`, `${vC}(diffuseSampler, diffuseSamplerSampler, ${aC}, ${(0,PC.Bb)(DC,KC)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${lC} {\n\t\t\t\t\t${(0,PC.C)(DC,"vec4","texel",oC)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,PC.o)(DC,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,PC.o)(DC,"vec3","0.0")}, ${(0,PC.o)(DC,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, PC.D)(DC)]: `baseColor = ${AC};`
          }
        }
      };
    (0, AC.n)(cC)
  },
  43457: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      CapeMaterialPlugin: () => EC,
      HueTintMaterialPlugin: () => xC,
      LifeformMaterialPlugin: () => nC,
      OverlayMaterialPlugin: () => wC
    });
    var oC = lC(43459),
      aC = lC(40096);
    class PC extends((0, oC.d)(aC.d)) {}(0, oC.g)(aC.d, PC);
    var AC = lC(39378);
    class KC extends((0, oC.d)(AC.f)) {}(0, oC.g)(AC.f, KC);
    var LC = lC(39949);
    class vC extends((0, oC.d)(LC.f)) {}(0, oC.g)(LC.f, vC);
    var bC = lC(39408),
      cC = lC(42810),
      hC = lC(39401);
    class kC extends((0, oC.d)(hC.d)) {
      constructor(CC, DC, lC) {
        super(CC, DC, lC), (0, bC.l)(CC)
      }
      dispose(CC) {
        (0, bC.m)(this._material), super.dispose(CC)
      }
    }(0, oC.g)(hC.d, kC), (0, hC.h)({
      disableUnusedSpecularTerm: oC.c,
      isLightingDisabled: CC => CC instanceof cC.StandardMaterial && CC.disableLighting
    });
    var QC = lC(40823);
    class rC extends((0, oC.d)(QC.g)) {}(0, oC.g)(QC.g, rC);
    var yC = lC(40924),
      iC = lC(39274),
      XC = lC(40215),
      RC = lC(39392);
    class EC extends((0, oC.d)(yC.d)) {}(0, oC.g)(yC.d, EC);
    class xC extends((0, oC.d)(iC.c)) {}(0, oC.g)(iC.c, xC);
    class nC extends((0, oC.d)(XC.k)) {}(0, oC.g)(XC.k, nC);
    class wC extends((0, oC.d)(RC.c)) {}(0, oC.g)(RC.c, wC)
  },
  10262: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      i: () => AC,
      m: () => KC,
      n: () => LC
    });
    var oC = lC(29);
    const aC = "touchSprintChanged";
    let PC = !0;

    function AC() {
      return PC
    }

    function KC(CC) {
      CC !== PC && (PC = CC, oC.h.zb(aC, CC))
    }

    function LC(CC, DC) {
      return null !== CC && null !== DC && CC > DC
    }
  },
  43459: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => VC,
      d: () => RC,
      g: () => zC
    });
    var oC = lC(42810),
      aC = lC(43464),
      PC = lC(43512),
      AC = lC(43471),
      KC = lC(39924),
      LC = lC(39933),
      vC = lC(39937),
      bC = lC(39942),
      cC = lC(39359),
      hC = lC(39324),
      kC = lC(39327),
      QC = lC(43476),
      rC = lC(39297),
      yC = lC(39313),
      iC = lC(39279);

    function XC(CC, DC) {
      return Object.assign((function(CC, lC, oC, aC) {
        return DC(this.featureState, CC, lC, oC, aC)
      }), {
        oc: CC
      })
    }

    function RC(CC) {
      const DC = class extends QC.e {
          constructor(DC, lC) {
            const oC = (0, yC.Y)(DC),
              aC = oC && (0, yC.x)(oC, CC.name);
            for (var PC = arguments.length, AC = new Array(PC > 2 ? PC - 2 : 0), KC = 2; KC < PC; KC++) AC[KC - 2] = arguments[KC];
            super(DC, CC.name, CC.priority, aC ? aC.defines : CC.defines(...AC), !1), this.featureState = void 0, this.featureState = lC, this._pluginManager._addPlugin(this), this._enable(!0), (0, yC.A)(this._material, CC, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return CC.className
          }
          isCompatible(CC) {
            return CC === iC.d.GLSL || CC === iC.d.WGSL
          }
        },
        lC = (0, rC.h)(CC);
      for (const [oC, aC] of Object.entries(rC.e)) {
        const PC = CC[oC];
        if (PC) {
          const CC = lC[oC];
          Object.defineProperty(DC.prototype, aC, {
            value: XC(PC, CC),
            writable: !0,
            configurable: !0
          })
        }
      }
      return DC
    }
    class EC extends(RC(KC.e)) {}
    var xC = lC(42352),
      nC = lC(43485),
      wC = lC(43488);

    function uC(CC, DC, lC) {
      return (0, wC.d)(lC, DC.urls, (() => async function(CC, DC, lC) {
        const {
          width: oC
        } = CC[0].getSize(), aC = CC.map(((CC, lC) => {
          var aC;
          const PC = Math.round(CC.getSize().height / oC),
            AC = null === DC || void 0 === DC ? void 0 : DC[lC];
          return {
            pixels: AC && AC.byteLength === oC * oC * PC * 4 ? AC : null !== (aC = jC.get(CC.getInternalTexture())) && void 0 !== aC ? aC : CC._readPixelsSync(),
            layers: PC
          }
        })), PC = Math.min(lC.eQ().getCaps().texture2DArrayMaxLayerCount, 256), KC = (0, wC.c)(aC, oC, PC).map((CC => {
          let {
            pixels: DC,
            layers: aC
          } = CC;
          return {
            atlas: new nC.d(DC, oC, oC, aC, xC.b.TEXTUREFORMAT_RGBA, lC, !0, !1, AC.d.NEAREST_NEAREST_MIPLINEAR),
            layers: aC
          }
        }));
        return CC.forEach(((CC, DC) => {
          const oC = CC.getInternalTexture();
          jC.has(oC) || (! function(CC, DC) {
            const lC = DC.createRawTexture(new Uint8Array(4), 1, 1, xC.b.TEXTUREFORMAT_RGBA, !1, !1, AC.d.NEAREST_SAMPLINGMODE);
            CC._hardwareTexture.release(), DC.unbindAllTextures(), lC._swapAndDie(CC, !1)
          }(oC, lC.eQ()), jC.set(oC, aC[DC].pixels))
        })), KC
      }(CC, DC.pixels, lC)))
    }
    const jC = new WeakMap;
    var SC = lC(39947);
    class BC extends(RC(LC.h)) {
      constructor(CC, DC) {
        super(CC, DC), this.loaded = new Set, this.mirrors = void 0, this.mirrors = DC.textures.map((CC => CC.mirror)), DC.useWebGL2 && !DC.imagesPerAtlas.length && DC.textureAtlases.splice(0, DC.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((CC, DC) => {
          CC.onLoadObservable.add((CC => {
            this.setTextureArrayData(CC, DC).catch((CC => {
              console.error(`Failed to build the texture arrays, at atlas ${DC}`, CC)
            }))
          }))
        })), (0, SC.k)(DC, CC.shaderLanguage)
      }
      async setTextureArrayData(CC, DC) {
        const lC = this.featureState,
          {
            width: oC,
            height: aC
          } = CC.getSize(),
          PC = this._material.shaderLanguage;
        if (!lC.useWebGL2) return void(0, SC.d)(this._material, lC, DC, oC, Math.round(aC / oC), PC);
        if (this.loaded.add(DC), this.loaded.size < this.mirrors.length) return;
        const AC = await uC(this.mirrors, lC.sources, this._material.YV());
        (0, SC.c)(this._material, lC, AC, oC, PC)
      }
    }
    var sC = lC(43496),
      ZC = lC(42854),
      UC = lC(39136),
      TC = lC(43504),
      dC = lC(42951),
      MC = lC(42848),
      IC = lC(43441),
      eC = lC(39576),
      qC = lC(43507);
    class tC extends sC.b {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const FC = {
      Mesh: TC.c,
      TransformNode: IC.d,
      Yb: sC.b,
      VertexBuffer: sC.d,
      BoundingInfo: ZC.d,
      tQ: UC.tQ,
      ArenaBuffer: tC,
      SubMesh: MC.d,
      VertexData: dC.e,
      MirroredGeometry: qC.e,
      meshFromArrays: qC.i,
      plainMeshFromArrays: qC.j
    };
    (0, eC.g)(FC);
    var JC = lC(39408);
    class OC extends(RC(bC.i)) {
      constructor(CC, DC) {
        if (super(CC, DC), CC instanceof oC.StandardMaterial && DC.dirLightCount > 0) {
          const DC = CC,
            lC = DC._blockDirtyMechanism;
          DC._blockDirtyMechanism = !0, CC.disableLighting = !0, DC._blockDirtyMechanism = lC;
          const oC = (0, yC.Y)(CC);
          oC && (oC.disableLighting = !0, (0, yC.X)(oC))
        }(0, JC.l)(CC)
      }
      dispose(CC) {
        (0, JC.m)(this._material), super.dispose(CC)
      }
    }

    function VC(CC, DC) {
      if (!(DC instanceof oC.StandardMaterial) || DC.specularTexture) return;
      const {
        r: lC,
        g: aC,
        b: PC
      } = DC.specularColor;
      0 === lC && 0 === aC && 0 === PC && (CC.SPECULARTERM = !1)
    }(0, bC.h)({
      disableUnusedSpecularTerm: VC
    });
    var HC = lC(39332),
      WC = lC(39587);
    const mC = new RegExp(`^#define ${vC.d}\\s*$`, "m");
    class fC extends(RC(vC.i)) {
      constructor(CC, DC) {
        super(CC, DC), this.uQ = !1, DC.ditherOnlyWhileFading && (WC.d.add(CC), this.prewarmDitherTwins(CC))
      }
      prewarmDitherTwins(CC) {
        const DC = new WeakSet;
        CC.onEffectCreatedObservable.add((lC => {
          let {
            effect: oC,
            subMesh: aC
          } = lC;
          if (this.featureState.prewarmingDither || DC.has(oC)) return;
          DC.add(oC);
          const PC = null === aC || void 0 === aC ? void 0 : aC.getMesh();
          PC && !mC.test(oC.defines) && CC.YV().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(PC) || DC.delete(oC)
          }))
        }))
      }
      prewarmDither(CC) {
        if (this.uQ || CC.jT()) return !1;
        const DC = new MC.d(0, 0, 0, 0, 0, CC, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(CC, DC)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== DC.effect
      }
      dispose(CC) {
        this.uQ = !0, super.dispose(CC)
      }
    }
    class GC extends(RC(cC.b)) {}
    const gC = new Map;

    function zC(CC, DC) {
      gC.set(CC, DC)
    }
    zC(KC.e, EC), zC(LC.h, BC), zC(vC.i, fC), zC(bC.i, OC), zC(cC.b, GC), (0, hC.d)({
      create: (CC, DC) => {
        const lC = new oC.StandardMaterial(CC.name, DC);
        return (0, HC.n)(CC, lC), lC.detailMap._pluginDefineNames
      },
      write: (CC, DC, lC) => {
        (0, HC.V)(CC.mirror, DC, lC)
      },
      addFeature: (CC, DC, lC) => {
        const oC = gC.get(DC.feature);
        if (!oC) throw new Error(`${DC.feature.name} has no plugin class (registerPluginClass)`);
        new oC(CC.mirror, DC.state, ...lC)
      },
      texture: (CC, DC, lC) => {
        let {
          url: oC,
          noMipmap: aC,
          invertY: PC,
          samplingMode: KC,
          data: LC,
          sets: vC
        } = lC;
        if (!LC) {
          const lC = new AC.d(oC, DC, aC, PC, KC);
          return Object.assign(lC, vC), void(0, kC.I)(CC, lC)
        }
        const bC = {},
          cC = new Promise(((CC, DC) => {
            bC.onLoad = CC, bC.onError = (CC, lC) => {
              DC(new Error(`${LC.context}: ${(null===lC||void 0===lC?void 0:lC.message)||CC||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: hC,
            bytes: QC,
            label: rC
          } = LC,
          yC = {
            noMipmap: aC,
            invertY: !1,
            samplingMode: KC,
            ...bC,
            mimeType: hC,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          iC = new AC.d(null, DC, yC);
        HC.q.set(iC, cC), Object.assign(iC, vC), iC.updateURL(oC, QC);
        const XC = iC.getInternalTexture();
        XC && (XC.label = rC), CC.uvSet = iC.coordinatesIndex, CC.matrix.set((0, HC.M)(iC)), (0, kC.I)(CC, iC)
      },
      cube: (CC, DC, lC) => {
        let {
          rootUrl: oC,
          files: PC,
          noMipmap: KC,
          luminance: LC
        } = lC;
        const {
          samplingMode: vC
        } = CC.sampler, bC = vC === (0, kC.z)(KC) ? null : () => {
          (0, HC.J)(cC, vC)
        }, cC = new aC.d(oC, DC, null, KC, PC, bC, null, (0, kC.x)(LC));
        cC.coordinatesMode = AC.d.SKYBOX_MODE, (0, kC.I)(CC, cC)
      },
      canvas: (CC, DC, lC) => {
        let {
          width: oC,
          height: aC,
          mipmaps: KC,
          samplingMode: LC,
          hasAlpha: vC = !1,
          wrap: bC = AC.d.CLAMP_ADDRESSMODE
        } = lC;
        const cC = new PC.e(DC, {
          width: oC,
          height: aC
        }, CC, KC, LC);
        cC.hasAlpha = vC, cC.wrapU = bC, cC.wrapV = bC;
        const hC = (0, HC.z)(cC);
        return (0, HC.B)(hC, cC), hC
      }
    })
  },
  43507: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => bC,
      i: () => cC,
      j: () => hC
    });
    var oC = lC(43496),
      aC = lC(42614),
      PC = lC(42854),
      AC = lC(42954),
      KC = lC(43504),
      LC = lC(42951),
      vC = lC(39458);
    class bC extends AC.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (CC, DC) => {
          this.releaseUnlessInstanced(DC)
        }, this.onLinked = null
      }
      link(CC) {
        var DC;
        (0, vC.s)(CC), this.model = CC, null === (DC = this.onLinked) || void 0 === DC || DC.call(this, CC)
      }
      relink() {
        this.release();
        const CC = [];
        for (const aC of Object.values(this._vertexBuffers))
          if (!aC.getIsInstanced()) {
            const {
              byteOffset: DC,
              byteStride: lC,
              type: oC,
              normalized: PC
            } = aC;
            CC.push({
              kind: aC.getKind(),
              data: aC.getData(),
              offset: DC,
              stride: lC,
              components: aC.getSize(),
              glType: oC,
              isNormalized: PC
            })
          } const DC = this._indices.length ? this._indices : null,
          {
            minimum: lC,
            maximum: oC
          } = this.extend;
        this.link(new vC.i(CC, DC, this.getTotalVertices(), new Float64Array(lC.OaC()), new Float64Array(oC.OaC())))
      }
      copy(CC) {
        if (!this.model) return super.copy(CC);
        const DC = new bC(CC, this.YV()),
          lC = this.VaC(void 0, !0);
        lC && DC.setIndices(lC);
        let AC = !1;
        for (const PC in this._vertexBuffers) {
          const CC = this._vertexBuffers[PC],
            lC = CC.getData();
          if (!lC) continue;
          const KC = CC.getSize(),
            {
              type: LC,
              byteOffset: vC,
              byteStride: bC,
              normalized: cC
            } = CC;
          AC ||= CC.isUpdatable();
          const hC = CC.getIsInstanced() ? (lC instanceof Array ? 4 * lC.length : lC.byteLength) / bC : this.getTotalVertices(),
            kC = (0, aC.p)(lC, KC, LC, vC, bC, hC, !0),
            QC = {
              updatable: CC.isUpdatable(),
              stride: KC,
              type: LC,
              normalized: cC,
              takeBufferOwnership: !0,
              instanced: CC.getIsInstanced()
            };
          DC.setVerticesBuffer(new oC.d(this.eQ(), kC, PC, QC), hC)
        }
        return DC._updatable = AC, DC._boundingInfo = new PC.d(this.extend.minimum, this.extend.maximum), DC.relink(), DC
      }
      static mergeMeshes(CC, DC, lC, oC, aC, PC) {
        const LC = CC[0].YV(),
          vC = new KC.c(CC[0].name + "_merged", LC),
          cC = new bC(AC.d.RandomId(), LC, void 0, !1, vC);
        try {
          if (!KC.c.MergeMeshes(CC, DC, lC, vC, aC, PC)) return vC.dispose(), null
        } catch (hC) {
          throw vC.dispose(), hC
        }
        return cC.relink(), vC
      }
      removeVerticesData(CC) {
        this.releaseUnlessInstanced(CC), super.removeVerticesData(CC)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(CC) {
        var DC;
        CC && null !== (DC = this.getVertexBuffer(CC)) && void 0 !== DC && DC.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, vC.z)(this.model), this.model = null)
      }
    }

    function cC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new KC.c(CC, lC);
      const aC = (0, vC.p)(DC),
        {
          positions: PC,
          normals: cC,
          uvs: hC,
          indices: kC,
          named: QC = {}
        } = DC,
        rC = new LC.e;
      rC.positions = PC, rC.normals = null !== cC && void 0 !== cC ? cC : null, rC.uvs = null !== hC && void 0 !== hC ? hC : null, rC.indices = kC;
      const yC = new bC(AC.d.RandomId(), lC, rC, !1, oC);
      for (const {
          kind: AC,
          components: KC
        }
        of aC.vertexAttributes) AC in QC && oC.setVerticesData(AC, QC[AC], !1, KC);
      return yC.link(aC), oC
    }

    function hC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const aC = new KC.c(CC, lC),
        {
          positions: PC,
          normals: AC,
          uvs: vC,
          indices: bC
        } = DC;
      return Object.assign(new LC.e, {
        positions: PC,
        normals: AC,
        uvs: vC,
        indices: bC
      }).applyToMesh(aC, oC), aC
    }
  },
  43488: (CC, DC, lC) => {
    function oC(CC, DC, lC) {
      const oC = DC * DC * 4,
        aC = CC[0].layers,
        PC = aC * (CC.length - 1) + CC[CC.length - 1].layers,
        AC = new Uint8Array(PC * oC);
      CC.forEach(((DC, lC) => {
        const PC = lC + 1 < CC.length ? Math.min(DC.layers, aC) : DC.layers;
        AC.set(new Uint8Array(DC.pixels.buffer, DC.pixels.byteOffset, PC * oC), lC * aC * oC)
      }));
      const KC = Math.max(1, Math.min(PC, lC || PC));
      if (KC === PC) return [{
        pixels: AC,
        layers: PC
      }];
      const LC = [];
      for (let vC = 0; vC < PC; vC += KC) {
        const CC = Math.min(PC, vC + KC);
        LC.push({
          pixels: AC.slice(vC * oC, CC * oC),
          layers: CC - vC
        })
      }
      return LC
    }
    lC.d(DC, {
      c: () => oC,
      d: () => PC
    });
    const aC = new WeakMap;

    function PC(CC, DC, lC) {
      var oC, PC;
      const AC = null !== (oC = aC.get(CC)) && void 0 !== oC ? oC : new Map;
      aC.set(CC, AC);
      const KC = null !== (PC = AC.get(DC[0])) && void 0 !== PC ? PC : [];
      AC.set(DC[0], KC);
      const LC = KC.find((CC => CC.urls.length === DC.length && CC.urls.every(((CC, lC) => CC === DC[lC]))));
      if (LC) return LC.built;
      const vC = {
        urls: [...DC],
        built: lC()
      };
      return KC.push(vC), vC.built.catch((() => {
        KC.splice(KC.indexOf(vC), 1)
      })), vC.built
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);