export const id = 186;
export const ids = [186];
export const modules = {
  44720: (II, RI, sI) => {
    sI.d(RI, {
      e: () => zI,
      f: () => OI,
      g: () => AI,
      h: () => lI,
      j: () => cI
    });
    var WI = sI(1498),
      QI = sI(3506),
      TI = sI(40314),
      eI = sI(40685);
    class gI {
      constructor(II, RI) {
        this.pose = II, this.nodes = void 0, this.nodes = II.boneNames.map((II => RI.get(II)))
      }
      write(II) {
        this.pose.pose(II), (0, eI.q)(this.pose, this.nodes)
      }
    }

    function MI(II) {
      II.unfreezeWorldMatrix();
      for (const RI of II.getChildren()) MI(RI)
    }
    async function OI(II, RI, sI, WI) {
      let {
        keepTransforms: QI,
        backFaceCulling: eI
      } = WI;
      const gI = await (0, TI.h)(RI, II),
        OI = (0, TI.e)(null !== sI && void 0 !== sI ? sI : RI, II, void 0, eI);
      (0, TI.i)(gI, OI, {
        keepTransforms: QI,
        backFaceCulling: eI,
        onProcessedMesh: RI => {
          II.MeI(RI, !1), RI.isVisible = !1
        }
      });
      for (const TI of gI.rootNodes) MI(TI);
      return gI
    }

    function lI(II, RI) {
      for (const sI of [II, ...II.getChildMeshes()]) "isVisible" in sI && (sI.isVisible = RI)
    }

    function AI(II) {
      const RI = new Map;
      for (const sI of II.getNodes()) RI.set(sI.name, sI);
      return RI
    }

    function cI(II, RI, sI, WI) {
      lI(II, !0), (0, TI.o)(II, RI.overlayColour), sI.attachTransformNode(II, WI, sI.getNamedNode(WI, RI.destNode))
    }
    class zI {
      constructor(II, RI, sI) {
        this.Uq = II, this.thinInstMgr = RI, this.sG = sI, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(II, RI, sI) {
        const WI = (0, TI.f)(II, RI);
        return WI in this.modelCache || (this.modelCache[WI] = (async () => {
          try {
            const WI = AI(await OI(this.Uq, II, RI, {
                keepTransforms: void 0 !== sI,
                backFaceCulling: !1
              })),
              QI = void 0 === sI ? null : (0, eI.k)(sI, (II => {
                const RI = WI.get(II);
                return RI ? (0, eI.i)(RI) : null
              }));
            return {
              nodesByName: WI,
              bones: null === QI ? null : new gI(QI, WI)
            }
          } catch (QI) {
            throw delete this.modelCache[WI], console.error(`Failed to load preview attachment ${WI}:`, QI), QI
          }
        })()), this.modelCache[WI]
      }
      async update(II, RI) {
        var sI;
        const {
          thinInstMgr: TI,
          sG: eI
        } = this;
        this.cosmeticNames[II] = RI;
        const gI = this.attachmentsByType[II];
        if (gI)
          for (const {
              mesh: QI,
              destNode: OI,
              bones: AI
            }
            of gI) {
            null !== AI && (0, WI.jb)(this.shownBones, AI), lI(QI, !1);
            const II = TI.getNamedNode(eI, OI);
            TI.detachTransformNodeIfFound(QI, eI, II)
          }
        this.attachmentsByType[II] = [];
        const MI = (0, QI.m)(II, RI);
        if (null !== MI && void 0 !== MI && null !== (sI = MI.attachments) && void 0 !== sI && sI.length)
          for (const WI of MI.attachments) {
            let sI;
            try {
              sI = await this.loadModel(WI.modelGlb, WI.texture, WI.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[II] !== RI) return;
            const QI = sI.nodesByName.get(WI.modelNode);
            QI ? (cI(QI, WI, TI, eI), this.attachmentsByType[II].push({
              mesh: QI,
              destNode: WI.destNode,
              bones: sI.bones
            }), null !== sI.bones && this.shownBones.push(sI.bones)) : console.error(`Preview attachment node ${WI.modelNode} not found in ${WI.modelGlb}`)
          }
      }
      writePoses(II) {
        for (const RI of this.shownBones) RI.write(II)
      }
    }
  },
  44679: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      openMobLineupPreview: () => uI,
      openMobPreview: () => GI,
      openPetPreview: () => NI
    });
    var WI = sI(43448),
      QI = sI(43707),
      TI = sI(44688),
      eI = sI(40346),
      gI = sI(40238),
      MI = sI(43887),
      OI = sI(44713),
      lI = sI(41656),
      AI = sI(40311),
      cI = sI(40288),
      zI = sI(40235),
      JI = sI(41548),
      qI = sI(41541),
      XI = sI(41276),
      wI = sI(40314),
      EI = sI(2854),
      kI = sI(44720),
      bI = sI(3506);
    const xI = new Map;

    function SI(II, RI) {
      const sI = function(II) {
        return II.flatMap((II => {
          var RI;
          let [sI, WI] = II;
          const QI = void 0 === WI || null === (RI = (0, bI.m)(sI, WI)) || void 0 === RI ? void 0 : RI.attachments;
          return null !== QI && void 0 !== QI ? QI : []
        }))
      }(RI).map((RI => function(II, RI) {
        let {
          modelGlb: sI,
          texture: WI,
          animation: QI
        } = RI;
        const TI = void 0 !== QI,
          eI = `${(0,wI.f)(sI,WI)}|${TI}`;
        let gI = xI.get(eI);
        return gI || (gI = (0, kI.f)(II, sI, WI, {
          keepTransforms: TI,
          backFaceCulling: !1
        }).then(kI.g, (II => {
          throw xI.delete(eI), II
        })), xI.set(eI, gI)), gI
      }(II, RI).then((II => ({
        attachment: RI,
        nodes: II
      })), (II => (console.error(`Mob preview: could not load ${RI.modelGlb}`, II), null)))));
      return Promise.all(sI).then((II => II.filter((II => null !== II))))
    }
    var HI = sI(41324),
      pI = sI(41299),
      vI = sI(40955),
      KI = sI(40779);
    sI(44729), sI(44127), sI(44734);
    const rI = 22,
      dI = 13,
      jI = Math.PI - Math.PI / 16,
      nI = 6,
      ZI = Math.PI / 4;
    let LI = null;
    const CI = {},
      FI = new Map;

    function iI() {
      if (null !== LI) return LI;
      const II = document.createElement("canvas");
      II.classList.add("MobPreviewCanvas");
      const RI = new WI.b(II, !0, {
        preserveDrawingBuffer: !0
      });
      RI.OeI = (0, EI.h)().dA.engine.OeI;
      const sI = new QI.c(RI);
      sI.clearColor = new eI.e(0, 0, 0, 0), sI.ambientColor = new eI.Color3(1, 1, 1);
      const OI = new TI.b("Rw", Math.PI / 2, Math.PI / 2, rI, gI.VJ.Zero(), sI),
        lI = new MI.b("light", new gI.VJ(-.1, 1, -.3), sI);
      return lI.diffuse = new eI.Color3(1, 1, 1), lI.specular = new eI.Color3(1, 1, 1), lI.groundColor = new eI.Color3(.5, .5, .5), LI = {
        engine: RI,
        Uq: sI,
        canvas: II,
        camera: OI
      }, LI
    }

    function mI(II) {
      return CI[II] ??= (0, XI.y)(II, iI().Uq, !0).catch((RI => {
        throw delete CI[II], RI
      })), CI[II]
    }

    function VI(II) {
      let RI = FI.get(II);
      return RI || (RI = vI.x[II].loadModel(iI().Uq, !1).then((II => (II.lH(!1), II)), (RI => {
        throw FI.delete(II), RI
      })), FI.set(II, RI)), RI
    }

    function DI() {
      return 2 * rI * Math.tan(iI().camera.fov / 2)
    }

    function BI(II) {
      var RI, sI, WI;
      let {
        mobType: QI,
        variation: TI,
        animation: eI
      } = II, MI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, bI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const xI = null !== (RI = null === MI || void 0 === MI ? void 0 : MI.size) && void 0 !== RI ? RI : 1,
        rI = null !== (sI = null === MI || void 0 === MI ? void 0 : MI.cosmetics) && void 0 !== sI ? sI : [],
        nI = null !== (WI = null === MI || void 0 === MI ? void 0 : MI.Av) && void 0 !== WI ? WI : null;
      let ZI = !1,
        LI = null,
        CI = null;
      const {
        engine: FI,
        Uq: BI
      } = iI(), tI = BI.onBeforeRenderObservable.add((() => {
        var II;
        null === (II = CI) || void 0 === II || II.render(FI.getDeltaTime())
      })), fI = null === nI ? null : VI(nI).catch((II => (console.error(`Mob preview: could not load ${nI}`, II), null)));
      return Promise.all([mI(QI), fI, SI(iI().Uq, rI)]).then((II => {
        var RI, sI, WI, SI;
        let [FI, mI, VI] = II;
        if (ZI) return;
        const BI = (0, EI.h)().dA.hU,
          {
            hitBoxDimensions: tI
          } = (0, lI.c)(QI),
          fI = dI / Math.max(tI.height, tI.width);
        if (LI = (0, XI.m)(QI, fI * xI, !0, !0), BI.setPosition(LI, bI, -tI.height * fI / 2 + (null !== (RI = null === MI || void 0 === MI ? void 0 : MI.lift) && void 0 !== RI ? RI : 0) * DI(), 0), BI.setRotationEulerY(LI, jI), FI.meshApi instanceof pI.c && rI.length > 0) {
          for (const [II, RI] of rI) FI.meshApi.updatePlayerCosmetic(null, LI, II, RI, !0);
          ! function(II, RI) {
            const sI = (0, EI.h)().dA.hU;
            for (const {
                attachment: TI,
                nodes: eI
              }
              of II) {
              const II = eI.get(TI.modelNode);
              if (!II) {
                console.error(`Mob preview: attachment node ${TI.modelNode} not found in ${TI.modelGlb}`);
                continue
              }
              let gI = null;
              try {
                gI = (0, wI.c)(II, `${II.name}Worn`), (0, kI.j)(gI, TI, sI, RI)
              } catch (QI) {
                var WI;
                console.error(`Mob preview: could not wear ${TI.modelNode} of ${TI.modelGlb}`, QI), null === (WI = gI) || void 0 === WI || WI.dispose()
              }
            }
          }(VI, LI)
        } else FI.meshApi.updateVariation(LI, QI, null !== TI && void 0 !== TI ? TI : "default");
        null !== nI && null !== mI && function(II, RI, sI, WI) {
          var QI;
          const TI = vI.x[II],
            eI = (0, JI.i)();
          (0, JI.f)(TI, null === (QI = (0, HI.e)(sI).meshMetadata.heldItemPositionParams) || void 0 === QI ? void 0 : QI.itemOffset, eI);
          const MI = KI.d * eI.KA.y,
            lI = eI.usesQuaternion ? eI.quaternion : gI.Quaternion.FromEulerVector(eI.rotation),
            AI = new OI.c(`${RI.name}Hand`, iI().Uq);
          AI.position.VV((0, qI.e)(eI.position, lI, MI, TI.heldModelOffsetY())), AI.rotationQuaternion = lI, AI.KA.set(eI.KA.x, MI, eI.KA.z), RI.clone(`${RI.name}Held`, AI).lH(!0);
          const cI = (0, EI.h)().dA.hU;
          cI.attachTransformNode(AI, WI, cI.getNamedNode(WI, "ArmRightMesh"))
        }(nI, mI, QI, LI), BI.set(LI, "aOpacity", 1);
        const YI = null !== (sI = (0, HI.e)(QI).meshMetadata.lifeformTypeForModelOverride) && void 0 !== sI ? sI : QI;
        CI = new zI.AnimatorState, CI.thinInstMgr = BI, CI.sG = LI, CI.STI = BI.mTI(LI, 0), CI.modelLifeformType = YI, CI.nodeNameAliases = null !== (WI = null === (SI = (0, AI.b)(YI)) || void 0 === SI ? void 0 : SI.nodeNameAliases) && void 0 !== WI ? WI : null, CI.startAnimation(eI, cI.e.Movement)
      })).catch((II => {
        console.error(`Mob preview: could not load ${QI}`, II)
      })), () => {
        ZI = !0, BI.onBeforeRenderObservable.remove(tI), null !== LI && (0, EI.h)().dA.hU.delete(LI)
      }
    }

    function tI(II, RI) {
      return BI({
        mobType: "NPC",
        variation: null,
        animation: II.animation
      }, II, RI)
    }

    function fI(II) {
      let {
        mobType: RI,
        variation: sI,
        metaInfo: WI,
        tamed: QI
      } = II, TI = !1, eI = null, gI = 0;
      const MI = (0, EI.h)(),
        OI = MI.dA.hU,
        lI = II => {
          gI += ZI * (II / 1e3) % (2 * Math.PI), OI.setRotationEulerY(eI, gI)
        };
      return mI(RI).then((II => {
        if (TI) return;
        eI = (0, XI.m)(RI, nI, !0, !0), OI.setPosition(eI, 0, -nI, 0), II.meshApi.updateVariation(eI, RI, sI);
        const gI = {
          wool: "Sheared" !== WI,
          saddle: "Saddled" === WI,
          antlers: "Antlers" === WI,
          collar: QI
        };
        for (const [RI, sI] of Object.entries(gI)) OI.hasGroup(eI, RI) && II.meshApi.setMeshGroupVisibility(eI, RI, sI);
        OI.set(eI, "aOpacity", 1), MI.on("renderTickBegin", lI)
      })).catch((II => {
        console.error(`Pet preview: could not load ${RI}`, II)
      })), () => {
        TI = !0, MI.off("renderTickBegin", lI), null !== eI && OI.delete(eI)
      }
    }
    class YI {
      constructor(II, RI) {
        this.place = RI, this.remove = null;
        const {
          engine: sI,
          Uq: WI,
          canvas: QI
        } = iI();
        II.appendChild(QI), sI.resize(), sI.runRenderLoop((() => {
          WI.render()
        }))
      }
      show(II) {
        var RI;
        null === (RI = this.remove) || void 0 === RI || RI.call(this), this.remove = this.place(II)
      }
      resize(II, RI) {
        const {
          engine: sI,
          canvas: WI
        } = iI();
        WI.width = II, WI.height = RI, sI.resize()
      }
      close() {
        var II;
        iI().engine.stopRenderLoop(), null === (II = this.remove) || void 0 === II || II.call(this), this.remove = null
      }
    }
    class UI {
      constructor(II) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new YI(II, (() => () => {}))
      }
      show(II) {
        II.figures !== this.view.figures && this.preload(II.figures), this.view = II, this.place()
      }
      resize(II, RI) {
        this.preview.resize(II, RI), this.aspect = II / RI, this.place()
      }
      close() {
        this.preview.close();
        for (const II of this.placed) null === II || void 0 === II || II.remove();
        this.placed = []
      }
      preload(II) {
        const RI = () => {};
        mI("NPC").catch(RI);
        for (const {
            Av: sI,
            cosmetics: WI
          }
          of II) null !== sI && VI(sI).catch(RI), SI(iI().Uq, WI).catch(RI)
      }
      place() {
        const {
          figures: II,
          shown: RI
        } = this.view, sI = II.map(((sI, WI) => {
          var QI;
          const TI = null !== (QI = this.placed[WI]) && void 0 !== QI ? QI : null;
          if (!RI[WI]) return null === TI || void 0 === TI || TI.remove(), null;
          const eI = (gI = (WI + .5) / II.length, MI = this.aspect, (.5 - gI) * DI() * MI);
          var gI, MI;
          return null !== TI && TI.figure === sI && TI.x === eI ? TI : (null === TI || void 0 === TI || TI.remove(), {
            figure: sI,
            x: eI,
            remove: tI(sI, eI)
          })
        }));
        for (const WI of this.placed.slice(II.length)) null === WI || void 0 === WI || WI.remove();
        this.placed = sI
      }
    }

    function GI(II) {
      return new YI(II, BI)
    }

    function uI(II) {
      return new UI(II)
    }

    function NI(II) {
      return new YI(II, fI)
    }
  },
  42014: (II, RI, sI) => {
    sI.d(RI, {
      e: () => cI
    });
    var WI = sI(40371),
      QI = sI(40483),
      TI = sI(40465),
      eI = sI(40394),
      gI = sI(40378);

    function MI(II) {
      return `\n\t\t\t\t${(0,gI.x)(II,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, gI.E)(II, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, gI.E)(II, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, gI.l)(II, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function OI(II, RI) {
      let sI = (0, gI.Fb)(II, "skele" + (RI - 1));
      for (let QI = RI - 2; QI >= 0; QI--) sI = (0, gI.sb)(II, `boneIdx == ${QI}`, (0, gI.Fb)(II, `skele${QI}`), sI);
      const WI = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,gI.E)(II,"int","boneIdx",(0,gI.zb)(II,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,gI.E)(II,"vec3","bone",sI)}\n\t\t\t\t${(0,gI.E)(II,"vec2","pivot",(0,gI.l)(II,"vec2","0.0",`${(0,gI.Lb)(II,"position")}.z`))}\n\t\t\t\t${(0,gI.bb)(II)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${WI}));`:`positionUpdated.yz += ${WI};`}\n\t\t`
    }

    function lI(II) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,gI.l)(II,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const AI = {
        x: 0,
        y: 0,
        z: 0,
        eA(II, RI) {
          return this.x = II[RI], this.y = II[RI + 1], this.z = II[RI + 2], this
        }
      },
      cI = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (II, RI) => ({
          ...(0, WI.e)("CAPE"),
          BLOXD_CAPE_BONES: `${II}`,
          BLOXD_CAPE_MAX_Y: (0, QI.vb)(RI)
        }),
        getUniforms(II) {
          return (0, TI.d)(function(II) {
            const RI = [];
            for (let sI = 0; sI < II; sI++) RI.push({
              name: `skele${sI}`,
              type: "highp vec3"
            });
            return RI
          }(this.skeleLen), "vertex", II)
        },
        bind(II) {
          for (let RI = 0; RI < this.skeleLen; RI++) II.updateVector3(`skele${RI}`, AI.eA(this.skele, 3 * RI))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(II, RI) {
          return "vertex" !== II ? null : {
            CUSTOM_VERTEX_DEFINITIONS: MI(RI),
            CUSTOM_VERTEX_UPDATE_POSITION: OI(RI, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: lI(RI)
          }
        }
      };
    (0, eI.l)(cI)
  },
  41921: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI,
      i: () => AI
    });
    var WI = sI(40371),
      QI = sI(40465),
      TI = sI(40378),
      eI = sI(40394);
    const gI = "bloxdTextLodBias",
      MI = [{
        name: gI,
        type: "float"
      }],
      OI = "bloxdTextSample",
      lI = {
        planes: -.5,
        boards: -.5
      },
      AI = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, WI.e)("TEXT_SAMPLER"),
        getUniforms: II => (0, QI.d)(MI, "fragment", II),
        bind(II) {
          II.updateFloat(gI, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(II, RI) {
          if ("fragment" !== II) return null;
          const sI = (0, TI.L)(RI, `vec4 ${OI}(sampler2D s, vec2 uv, float bias)`, `fn ${OI}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            WI = (0, TI.L)(RI, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            QI = `${(0,TI.W)(RI,"vDiffuseUV")} + uvOffset`,
            eI = (0, TI.L)(RI, `${OI}(diffuseSampler, ${QI}, ${(0,TI.Fb)(RI,gI)})`, `${OI}(diffuseSampler, diffuseSamplerSampler, ${QI}, ${(0,TI.Fb)(RI,gI)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${sI} {\n\t\t\t\t\t${(0,TI.E)(RI,"vec4","texel",WI)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,TI.l)(RI,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,TI.l)(RI,"vec3","0.0")}, ${(0,TI.l)(RI,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, TI.G)(RI)]: `baseColor = ${eI};`
          }
        }
      };
    (0, eI.l)(AI)
  },
  44734: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      CapeMaterialPlugin: () => bI,
      HueTintMaterialPlugin: () => xI,
      LifeformMaterialPlugin: () => SI,
      OverlayMaterialPlugin: () => HI
    });
    var WI = sI(44741),
      QI = sI(41184);
    class TI extends((0, WI.c)(QI.d)) {}(0, WI.d)(QI.d, TI);
    var eI = sI(40474);
    class gI extends((0, WI.c)(eI.h)) {}(0, WI.d)(eI.h, gI);
    var MI = sI(41020);
    class OI extends((0, WI.c)(MI.i)) {}(0, WI.d)(MI.i, OI);
    var lI = sI(40496),
      AI = sI(43904),
      cI = sI(40494);
    class zI extends((0, WI.c)(cI.e)) {
      constructor(II, RI, sI) {
        super(II, RI, sI), (0, lI.f)(II)
      }
      dispose(II) {
        (0, lI.i)(this._material), super.dispose(II)
      }
    }(0, WI.d)(cI.e, zI), (0, cI.h)({
      disableUnusedSpecularTerm: WI.b,
      isLightingDisabled: II => II instanceof AI.StandardMaterial && II.disableLighting
    });
    var JI = sI(41921);
    class qI extends((0, WI.c)(JI.i)) {}(0, WI.d)(JI.i, qI);
    var XI = sI(42014),
      wI = sI(40363),
      EI = sI(41311),
      kI = sI(40490);
    class bI extends((0, WI.c)(XI.e)) {}(0, WI.d)(XI.e, bI);
    class xI extends((0, WI.c)(wI.d)) {}(0, WI.d)(wI.d, xI);
    class SI extends((0, WI.c)(EI.l)) {}(0, WI.d)(EI.l, SI);
    class HI extends((0, WI.c)(kI.d)) {}(0, WI.d)(kI.d, HI)
  },
  10878: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      f: () => eI,
      j: () => gI,
      k: () => MI
    });
    var WI = sI(35);
    const QI = "touchSprintChanged";
    let TI = !0;

    function eI() {
      return TI
    }

    function gI(II) {
      II !== TI && (TI = II, WI.m.QA(QI, II))
    }

    function MI(II, RI) {
      return null !== II && null !== RI && II > RI
    }
  },
  44741: (II, RI, sI) => {
    sI.d(RI, {
      b: () => fI,
      c: () => kI,
      d: () => oI
    });
    var WI = sI(43904),
      QI = sI(44746),
      TI = sI(44792),
      eI = sI(44751),
      gI = sI(40989),
      MI = sI(40998),
      OI = sI(41005),
      lI = sI(41008),
      AI = sI(40459),
      cI = sI(40422),
      zI = sI(40430),
      JI = sI(44759),
      qI = sI(40394),
      XI = sI(40412),
      wI = sI(40378);

    function EI(II, RI) {
      return Object.assign((function(II, sI, WI, QI) {
        return RI(this.featureState, II, sI, WI, QI)
      }), {
        AA: II
      })
    }

    function kI(II) {
      const RI = class extends JI.b {
          constructor(RI, sI) {
            const WI = (0, XI.Y)(RI),
              QI = WI && (0, XI.r)(WI, II.name);
            for (var TI = arguments.length, eI = new Array(TI > 2 ? TI - 2 : 0), gI = 2; gI < TI; gI++) eI[gI - 2] = arguments[gI];
            super(RI, II.name, II.priority, QI ? QI.defines : II.defines(...eI), !1), this.featureState = void 0, this.featureState = sI, this._pluginManager._addPlugin(this), this._enable(!0), (0, XI.s)(this._material, II, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return II.className
          }
          isCompatible(II) {
            return II === wI.d.GLSL || II === wI.d.WGSL
          }
        },
        sI = (0, qI.f)(II);
      for (const [WI, QI] of Object.entries(qI.c)) {
        const TI = II[WI];
        if (TI) {
          const II = sI[WI];
          Object.defineProperty(RI.prototype, QI, {
            value: EI(TI, II),
            writable: !0,
            configurable: !0
          })
        }
      }
      return RI
    }
    class bI extends(kI(gI.d)) {}
    var xI = sI(43448),
      SI = sI(44766),
      HI = sI(44775);

    function pI(II, RI, sI) {
      return (0, HI.h)(sI, RI.urls, (() => async function(II, RI, sI) {
        const {
          width: WI
        } = II[0].getSize(), QI = II.map(((II, sI) => {
          var QI;
          const TI = Math.round(II.getSize().height / WI),
            eI = null === RI || void 0 === RI ? void 0 : RI[sI];
          return {
            pixels: eI && eI.byteLength === WI * WI * TI * 4 ? eI : null !== (QI = vI.get(II.getInternalTexture())) && void 0 !== QI ? QI : II._readPixelsSync(),
            layers: TI
          }
        })), TI = Math.min(sI.iJ().getCaps().texture2DArrayMaxLayerCount, 256), gI = (0, HI.d)(QI, WI, TI).map((II => {
          let {
            pixels: RI,
            layers: QI
          } = II;
          return {
            atlas: new SI.e(RI, WI, WI, QI, xI.b.TEXTUREFORMAT_RGBA, sI, !0, !1, eI.c.NEAREST_NEAREST_MIPLINEAR),
            layers: QI
          }
        }));
        return II.forEach(((II, RI) => {
          const WI = II.getInternalTexture();
          vI.has(WI) || (! function(II, RI) {
            const sI = RI.createRawTexture(new Uint8Array(4), 1, 1, xI.b.TEXTUREFORMAT_RGBA, !1, !1, eI.c.NEAREST_SAMPLINGMODE);
            II._hardwareTexture.release(), RI.unbindAllTextures(), sI._swapAndDie(II, !1)
          }(WI, sI.iJ()), vI.set(WI, QI[RI].pixels))
        })), gI
      }(II, RI.pixels, sI)))
    }
    const vI = new WeakMap;
    var KI = sI(41011);
    class rI extends(kI(MI.k)) {
      constructor(II, RI) {
        super(II, RI), this.loaded = new Set, this.mirrors = void 0, this.mirrors = RI.textures.map((II => II.mirror)), RI.useWebGL2 && !RI.imagesPerAtlas.length && RI.textureAtlases.splice(0, RI.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((II, RI) => {
          II.onLoadObservable.add((II => {
            this.setTextureArrayData(II, RI).catch((II => {
              console.error(`Failed to build the texture arrays, at atlas ${RI}`, II)
            }))
          }))
        })), (0, KI.n)(RI, II.shaderLanguage)
      }
      async setTextureArrayData(II, RI) {
        const sI = this.featureState,
          {
            width: WI,
            height: QI
          } = II.getSize(),
          TI = this._material.shaderLanguage;
        if (!sI.useWebGL2) return void(0, KI.g)(this._material, sI, RI, WI, Math.round(QI / WI), TI);
        if (this.loaded.add(RI), this.loaded.size < this.mirrors.length) return;
        const eI = await pI(this.mirrors, sI.sources, this._material.rU());
        (0, KI.e)(this._material, sI, eI, WI, TI)
      }
    }
    var dI = sI(44778),
      jI = sI(43951),
      nI = sI(40238),
      ZI = sI(44786),
      LI = sI(44057),
      CI = sI(43939),
      FI = sI(44713),
      iI = sI(40654),
      mI = sI(44789);
    class VI extends dI.c {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const DI = {
      Mesh: ZI.c,
      TransformNode: FI.c,
      TA: dI.c,
      VertexBuffer: dI.g,
      BoundingInfo: jI.e,
      VJ: nI.VJ,
      ArenaBuffer: VI,
      SubMesh: CI.b,
      VertexData: LI.e,
      MirroredGeometry: mI.e,
      meshFromArrays: mI.i,
      plainMeshFromArrays: mI.m
    };
    (0, iI.e)(DI);
    var BI = sI(40496);
    class tI extends(kI(lI.f)) {
      constructor(II, RI) {
        if (super(II, RI), II instanceof WI.StandardMaterial && RI.dirLightCount > 0) {
          const RI = II,
            sI = RI._blockDirtyMechanism;
          RI._blockDirtyMechanism = !0, II.disableLighting = !0, RI._blockDirtyMechanism = sI;
          const WI = (0, XI.Y)(II);
          WI && (WI.disableLighting = !0, (0, XI.W)(WI))
        }(0, BI.f)(II)
      }
      dispose(II) {
        (0, BI.i)(this._material), super.dispose(II)
      }
    }

    function fI(II, RI) {
      if (!(RI instanceof WI.StandardMaterial) || RI.specularTexture) return;
      const {
        r: sI,
        g: QI,
        b: TI
      } = RI.specularColor;
      0 === sI && 0 === QI && 0 === TI && (II.SPECULARTERM = !1)
    }(0, lI.e)({
      disableUnusedSpecularTerm: fI
    });
    var YI = sI(40432),
      UI = sI(40663);
    const GI = new RegExp(`^#define ${OI.e}\\s*$`, "m");
    class uI extends(kI(OI.i)) {
      constructor(II, RI) {
        super(II, RI), this.pJ = !1, RI.ditherOnlyWhileFading && (UI.h.add(II), this.prewarmDitherTwins(II))
      }
      prewarmDitherTwins(II) {
        const RI = new WeakSet;
        II.onEffectCreatedObservable.add((sI => {
          let {
            effect: WI,
            subMesh: QI
          } = sI;
          if (this.featureState.prewarmingDither || RI.has(WI)) return;
          RI.add(WI);
          const TI = null === QI || void 0 === QI ? void 0 : QI.getMesh();
          TI && !GI.test(WI.defines) && II.rU().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(TI) || RI.delete(WI)
          }))
        }))
      }
      prewarmDither(II) {
        if (this.pJ || II.rC()) return !1;
        const RI = new CI.b(0, 0, 0, 0, 0, II, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(II, RI)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== RI.effect
      }
      dispose(II) {
        this.pJ = !0, super.dispose(II)
      }
    }
    class NI extends(kI(AI.e)) {}
    const aI = new Map;

    function oI(II, RI) {
      aI.set(II, RI)
    }
    oI(gI.d, bI), oI(MI.k, rI), oI(OI.i, uI), oI(lI.f, tI), oI(AI.e, NI), (0, cI.b)({
      create: (II, RI) => {
        const sI = new WI.StandardMaterial(II.name, RI);
        return (0, YI.k)(II, sI), sI.detailMap._pluginDefineNames
      },
      write: (II, RI, sI) => {
        (0, YI.N)(II.mirror, RI, sI)
      },
      addFeature: (II, RI, sI) => {
        const WI = aI.get(RI.feature);
        if (!WI) throw new Error(`${RI.feature.name} has no plugin class (registerPluginClass)`);
        new WI(II.mirror, RI.state, ...sI)
      },
      texture: (II, RI, sI) => {
        let {
          url: WI,
          noMipmap: QI,
          invertY: TI,
          samplingMode: gI,
          data: MI,
          sets: OI
        } = sI;
        if (!MI) {
          const sI = new eI.c(WI, RI, QI, TI, gI);
          return Object.assign(sI, OI), void(0, zI.N)(II, sI)
        }
        const lI = {},
          AI = new Promise(((II, RI) => {
            lI.onLoad = II, lI.onError = (II, sI) => {
              RI(new Error(`${MI.context}: ${(null===sI||void 0===sI?void 0:sI.message)||II||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: cI,
            bytes: JI,
            label: qI
          } = MI,
          XI = {
            noMipmap: QI,
            invertY: !1,
            samplingMode: gI,
            ...lI,
            mimeType: cI,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          wI = new eI.c(null, RI, XI);
        YI.m.set(wI, AI), Object.assign(wI, OI), wI.updateURL(WI, JI);
        const EI = wI.getInternalTexture();
        EI && (EI.label = qI), II.uvSet = wI.coordinatesIndex, II.matrix.set((0, YI.G)(wI)), (0, zI.N)(II, wI)
      },
      cube: (II, RI, sI) => {
        let {
          rootUrl: WI,
          files: TI,
          noMipmap: gI,
          luminance: MI
        } = sI;
        const {
          samplingMode: OI
        } = II.sampler, lI = OI === (0, zI.z)(gI) ? null : () => {
          (0, YI.C)(AI, OI)
        }, AI = new QI.d(WI, RI, null, gI, TI, lI, null, (0, zI.y)(MI));
        AI.coordinatesMode = eI.c.SKYBOX_MODE, (0, zI.N)(II, AI)
      },
      canvas: (II, RI, sI) => {
        let {
          width: WI,
          height: QI,
          mipmaps: gI,
          samplingMode: MI,
          hasAlpha: OI = !1,
          wrap: lI = eI.c.CLAMP_ADDRESSMODE
        } = sI;
        const AI = new TI.d(RI, {
          width: WI,
          height: QI
        }, II, gI, MI);
        AI.hasAlpha = OI, AI.wrapU = lI, AI.wrapV = lI;
        const cI = (0, YI.r)(AI);
        return (0, YI.v)(cI, AI), cI
      }
    })
  },
  44789: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI,
      i: () => AI,
      m: () => cI
    });
    var WI = sI(44778),
      QI = sI(43690),
      TI = sI(43951),
      eI = sI(44061),
      gI = sI(44786),
      MI = sI(44057),
      OI = sI(40550);
    class lI extends eI.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (II, RI) => {
          this.releaseUnlessInstanced(RI)
        }, this.onLinked = null
      }
      link(II) {
        var RI;
        (0, OI.i)(II), this.model = II, null === (RI = this.onLinked) || void 0 === RI || RI.call(this, II)
      }
      relink() {
        this.release();
        const II = [];
        for (const QI of Object.values(this._vertexBuffers))
          if (!QI.getIsInstanced()) {
            const {
              byteOffset: RI,
              byteStride: sI,
              type: WI,
              normalized: TI
            } = QI;
            II.push({
              kind: QI.getKind(),
              data: QI.getData(),
              offset: RI,
              stride: sI,
              components: QI.getSize(),
              glType: WI,
              isNormalized: TI
            })
          } const RI = this._indices.length ? this._indices : null,
          {
            minimum: sI,
            maximum: WI
          } = this.extend;
        this.link(new OI.f(II, RI, this.getTotalVertices(), new Float64Array(sI.AeI()), new Float64Array(WI.AeI())))
      }
      copy(II) {
        if (!this.model) return super.copy(II);
        const RI = new lI(II, this.rU()),
          sI = this.ceI(void 0, !0);
        sI && RI.setIndices(sI);
        let eI = !1;
        for (const TI in this._vertexBuffers) {
          const II = this._vertexBuffers[TI],
            sI = II.getData();
          if (!sI) continue;
          const gI = II.getSize(),
            {
              type: MI,
              byteOffset: OI,
              byteStride: lI,
              normalized: AI
            } = II;
          eI ||= II.isUpdatable();
          const cI = II.getIsInstanced() ? (sI instanceof Array ? 4 * sI.length : sI.byteLength) / lI : this.getTotalVertices(),
            zI = (0, QI.p)(sI, gI, MI, OI, lI, cI, !0),
            JI = {
              updatable: II.isUpdatable(),
              stride: gI,
              type: MI,
              normalized: AI,
              takeBufferOwnership: !0,
              instanced: II.getIsInstanced()
            };
          RI.setVerticesBuffer(new WI.g(this.iJ(), zI, TI, JI), cI)
        }
        return RI._updatable = eI, RI._boundingInfo = new TI.e(this.extend.minimum, this.extend.maximum), RI.relink(), RI
      }
      static mergeMeshes(II, RI, sI, WI, QI, TI) {
        const MI = II[0].rU(),
          OI = new gI.c(II[0].name + "_merged", MI),
          AI = new lI(eI.d.RandomId(), MI, void 0, !1, OI);
        try {
          if (!gI.c.MergeMeshes(II, RI, sI, OI, QI, TI)) return OI.dispose(), null
        } catch (cI) {
          throw OI.dispose(), cI
        }
        return AI.relink(), OI
      }
      removeVerticesData(II) {
        this.releaseUnlessInstanced(II), super.removeVerticesData(II)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(II) {
        var RI;
        II && null !== (RI = this.getVertexBuffer(II)) && void 0 !== RI && RI.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, OI.o)(this.model), this.model = null)
      }
    }

    function AI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new gI.c(II, sI);
      const QI = (0, OI.h)(RI),
        {
          positions: TI,
          normals: AI,
          uvs: cI,
          indices: zI,
          named: JI = {}
        } = RI,
        qI = new MI.e;
      qI.positions = TI, qI.normals = null !== AI && void 0 !== AI ? AI : null, qI.uvs = null !== cI && void 0 !== cI ? cI : null, qI.indices = zI;
      const XI = new lI(eI.d.RandomId(), sI, qI, !1, WI);
      for (const {
          kind: eI,
          components: gI
        }
        of QI.vertexAttributes) eI in JI && WI.setVerticesData(eI, JI[eI], !1, gI);
      return XI.link(QI), WI
    }

    function cI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const QI = new gI.c(II, sI),
        {
          positions: TI,
          normals: eI,
          uvs: OI,
          indices: lI
        } = RI;
      return Object.assign(new MI.e, {
        positions: TI,
        normals: eI,
        uvs: OI,
        indices: lI
      }).applyToMesh(QI, WI), QI
    }
  },
  44775: (II, RI, sI) => {
    function WI(II, RI, sI) {
      const WI = RI * RI * 4,
        QI = II[0].layers,
        TI = QI * (II.length - 1) + II[II.length - 1].layers,
        eI = new Uint8Array(TI * WI);
      II.forEach(((RI, sI) => {
        const TI = sI + 1 < II.length ? Math.min(RI.layers, QI) : RI.layers;
        eI.set(new Uint8Array(RI.pixels.buffer, RI.pixels.byteOffset, TI * WI), sI * QI * WI)
      }));
      const gI = Math.max(1, Math.min(TI, sI || TI));
      if (gI === TI) return [{
        pixels: eI,
        layers: TI
      }];
      const MI = [];
      for (let OI = 0; OI < TI; OI += gI) {
        const II = Math.min(TI, OI + gI);
        MI.push({
          pixels: eI.slice(OI * WI, II * WI),
          layers: II - OI
        })
      }
      return MI
    }
    sI.d(RI, {
      d: () => WI,
      h: () => TI
    });
    const QI = new WeakMap;

    function TI(II, RI, sI) {
      var WI, TI;
      const eI = null !== (WI = QI.get(II)) && void 0 !== WI ? WI : new Map;
      QI.set(II, eI);
      const gI = null !== (TI = eI.get(RI[0])) && void 0 !== TI ? TI : [];
      eI.set(RI[0], gI);
      const MI = gI.find((II => II.urls.length === RI.length && II.urls.every(((II, sI) => II === RI[sI]))));
      if (MI) return MI.built;
      const OI = {
        urls: [...RI],
        built: sI()
      };
      return gI.push(OI), OI.built.catch((() => {
        gI.splice(gI.indexOf(OI), 1)
      })), OI.built
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);