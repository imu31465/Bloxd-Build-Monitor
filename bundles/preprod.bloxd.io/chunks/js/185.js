export const id = 185;
export const ids = [185];
export const modules = {
  44475: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => PU,
      e: () => ZU,
      i: () => TU,
      m: () => nU,
      n: () => hU
    });
    var qU = yU(1477),
      RU = yU(3444),
      DU = yU(40062),
      VU = yU(40425);
    class kU {
      constructor(UU, oU) {
        this.pose = UU, this.nodes = void 0, this.nodes = UU.boneNames.map((UU => oU.get(UU)))
      }
      write(UU) {
        this.pose.pose(UU), (0, VU.q)(this.pose, this.nodes)
      }
    }

    function MU(UU) {
      UU.unfreezeWorldMatrix();
      for (const oU of UU.getChildren()) MU(oU)
    }
    async function ZU(UU, oU, yU, qU) {
      let {
        keepTransforms: RU,
        backFaceCulling: VU
      } = qU;
      const kU = await (0, DU.l)(oU, UU),
        ZU = (0, DU.g)(null !== yU && void 0 !== yU ? yU : oU, UU, void 0, VU);
      (0, DU.p)(kU, ZU, {
        keepTransforms: RU,
        backFaceCulling: VU,
        onProcessedMesh: oU => {
          UU.vVU(oU, !1), oU.isVisible = !1
        }
      });
      for (const DU of kU.rootNodes) MU(DU);
      return kU
    }

    function nU(UU, oU) {
      for (const yU of [UU, ...UU.getChildMeshes()]) "isVisible" in yU && (yU.isVisible = oU)
    }

    function TU(UU) {
      const oU = new Map;
      for (const yU of UU.getNodes()) oU.set(yU.name, yU);
      return oU
    }

    function hU(UU, oU, yU, qU) {
      nU(UU, !0), (0, DU.u)(UU, oU.overlayColour), yU.attachTransformNode(UU, qU, yU.getNamedNode(qU, oU.destNode))
    }
    class PU {
      constructor(UU, oU, yU) {
        this.kC = UU, this.thinInstMgr = oU, this.W8 = yU, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(UU, oU, yU) {
        const qU = (0, DU.k)(UU, oU);
        return qU in this.modelCache || (this.modelCache[qU] = (async () => {
          try {
            const qU = TU(await ZU(this.kC, UU, oU, {
                keepTransforms: void 0 !== yU,
                backFaceCulling: !1
              })),
              RU = void 0 === yU ? null : (0, VU.o)(yU, (UU => {
                const oU = qU.get(UU);
                return oU ? (0, VU.m)(oU) : null
              }));
            return {
              nodesByName: qU,
              bones: null === RU ? null : new kU(RU, qU)
            }
          } catch (RU) {
            throw delete this.modelCache[qU], console.error(`Failed to load preview attachment ${qU}:`, RU), RU
          }
        })()), this.modelCache[qU]
      }
      async update(UU, oU) {
        var yU;
        const {
          thinInstMgr: DU,
          W8: VU
        } = this;
        this.cosmeticNames[UU] = oU;
        const kU = this.attachmentsByType[UU];
        if (kU)
          for (const {
              mesh: RU,
              destNode: ZU,
              bones: TU
            }
            of kU) {
            null !== TU && (0, qU.$)(this.shownBones, TU), nU(RU, !1);
            const UU = DU.getNamedNode(VU, ZU);
            DU.detachTransformNodeIfFound(RU, VU, UU)
          }
        this.attachmentsByType[UU] = [];
        const MU = (0, RU.o)(UU, oU);
        if (null !== MU && void 0 !== MU && null !== (yU = MU.attachments) && void 0 !== yU && yU.length)
          for (const qU of MU.attachments) {
            let yU;
            try {
              yU = await this.loadModel(qU.modelGlb, qU.texture, qU.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[UU] !== oU) return;
            const RU = yU.nodesByName.get(qU.modelNode);
            RU ? (hU(RU, qU, DU, VU), this.attachmentsByType[UU].push({
              mesh: RU,
              destNode: qU.destNode,
              bones: yU.bones
            }), null !== yU.bones && this.shownBones.push(yU.bones)) : console.error(`Preview attachment node ${qU.modelNode} not found in ${qU.modelGlb}`)
          }
      }
      writePoses(UU) {
        for (const oU of this.shownBones) oU.write(UU)
      }
    }
  },
  44437: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      openMobLineupPreview: () => uU,
      openMobPreview: () => dU,
      openPetPreview: () => XU
    });
    var qU = yU(43215),
      RU = yU(43468),
      DU = yU(44446),
      VU = yU(40080),
      kU = yU(39972),
      MU = yU(43623),
      ZU = yU(44469),
      nU = yU(41396),
      TU = yU(40055),
      hU = yU(40036),
      PU = yU(39965),
      pU = yU(41309),
      mU = yU(41300),
      CU = yU(41039),
      wU = yU(40062),
      KU = yU(2794),
      FU = yU(44475),
      eU = yU(3444);
    const lU = new Map;

    function sU(UU, oU) {
      const yU = function(UU) {
        return UU.flatMap((UU => {
          var oU;
          let [yU, qU] = UU;
          const RU = void 0 === qU || null === (oU = (0, eU.o)(yU, qU)) || void 0 === oU ? void 0 : oU.attachments;
          return null !== RU && void 0 !== RU ? RU : []
        }))
      }(oU).map((oU => function(UU, oU) {
        let {
          modelGlb: yU,
          texture: qU,
          animation: RU
        } = oU;
        const DU = void 0 !== RU,
          VU = `${(0,wU.k)(yU,qU)}|${DU}`;
        let kU = lU.get(VU);
        return kU || (kU = (0, FU.e)(UU, yU, qU, {
          keepTransforms: DU,
          backFaceCulling: !1
        }).then(FU.i, (UU => {
          throw lU.delete(VU), UU
        })), lU.set(VU, kU)), kU
      }(UU, oU).then((UU => ({
        attachment: oU,
        nodes: UU
      })), (UU => (console.error(`Mob preview: could not load ${oU.modelGlb}`, UU), null)))));
      return Promise.all(yU).then((UU => UU.filter((UU => null !== UU))))
    }
    var rU = yU(41100),
      aU = yU(41063),
      OU = yU(40693),
      JU = yU(40519);
    yU(44479), yU(43862), yU(44484);
    const GU = 22,
      YU = 13,
      QU = Math.PI - Math.PI / 16,
      AU = 6,
      HU = Math.PI / 4;
    let bU = null;
    const xU = {},
      NU = new Map;

    function zU() {
      if (null !== bU) return bU;
      const UU = document.createElement("canvas");
      UU.classList.add("MobPreviewCanvas");
      const oU = new qU.b(UU, !0, {
        preserveDrawingBuffer: !0
      });
      oU.tVU = (0, KU.g)().bT.engine.tVU;
      const yU = new RU.b(oU);
      yU.clearColor = new VU.c(0, 0, 0, 0), yU.ambientColor = new VU.Color3(1, 1, 1);
      const ZU = new DU.e("mw", Math.PI / 2, Math.PI / 2, GU, kU.cp.Zero(), yU),
        nU = new MU.d("light", new kU.cp(-.1, 1, -.3), yU);
      return nU.diffuse = new VU.Color3(1, 1, 1), nU.specular = new VU.Color3(1, 1, 1), nU.groundColor = new VU.Color3(.5, .5, .5), bU = {
        engine: oU,
        kC: yU,
        canvas: UU,
        camera: ZU
      }, bU
    }

    function vU(UU) {
      return xU[UU] ??= (0, CU.A)(UU, zU().kC, !0).catch((oU => {
        throw delete xU[UU], oU
      })), xU[UU]
    }

    function tU(UU) {
      let oU = NU.get(UU);
      return oU || (oU = OU.z[UU].loadModel(zU().kC, !1).then((UU => (UU.KJ(!1), UU)), (oU => {
        throw NU.delete(UU), oU
      })), NU.set(UU, oU)), oU
    }

    function gU() {
      return 2 * GU * Math.tan(zU().camera.fov / 2)
    }

    function LU(UU) {
      var oU, yU, qU;
      let {
        mobType: RU,
        variation: DU,
        animation: VU
      } = UU, MU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const lU = null !== (oU = null === MU || void 0 === MU ? void 0 : MU.size) && void 0 !== oU ? oU : 1,
        GU = null !== (yU = null === MU || void 0 === MU ? void 0 : MU.cosmetics) && void 0 !== yU ? yU : [],
        AU = null !== (qU = null === MU || void 0 === MU ? void 0 : MU.sG) && void 0 !== qU ? qU : null;
      let HU = !1,
        bU = null,
        xU = null;
      const {
        engine: NU,
        kC: LU
      } = zU(), IU = LU.onBeforeRenderObservable.add((() => {
        var UU;
        null === (UU = xU) || void 0 === UU || UU.render(NU.getDeltaTime())
      })), BU = null === AU ? null : tU(AU).catch((UU => (console.error(`Mob preview: could not load ${AU}`, UU), null)));
      return Promise.all([vU(RU), BU, sU(zU().kC, GU)]).then((UU => {
        var oU, yU, qU, sU;
        let [NU, vU, tU] = UU;
        if (HU) return;
        const LU = (0, KU.g)().bT.K8,
          {
            hitBoxDimensions: IU
          } = (0, nU.c)(RU),
          BU = YU / Math.max(IU.height, IU.width);
        if (bU = (0, CU.n)(RU, BU * lU, !0, !0), LU.setPosition(bU, eU, -IU.height * BU / 2 + (null !== (oU = null === MU || void 0 === MU ? void 0 : MU.lift) && void 0 !== oU ? oU : 0) * gU(), 0), LU.setRotationEulerY(bU, QU), NU.meshApi instanceof aU.d && GU.length > 0) {
          for (const [UU, oU] of GU) NU.meshApi.updatePlayerCosmetic(null, bU, UU, oU, !0);
          ! function(UU, oU) {
            const yU = (0, KU.g)().bT.K8;
            for (const {
                attachment: DU,
                nodes: VU
              }
              of UU) {
              const UU = VU.get(DU.modelNode);
              if (!UU) {
                console.error(`Mob preview: attachment node ${DU.modelNode} not found in ${DU.modelGlb}`);
                continue
              }
              let kU = null;
              try {
                kU = (0, wU.e)(UU, `${UU.name}Worn`), (0, FU.n)(kU, DU, yU, oU)
              } catch (RU) {
                var qU;
                console.error(`Mob preview: could not wear ${DU.modelNode} of ${DU.modelGlb}`, RU), null === (qU = kU) || void 0 === qU || qU.dispose()
              }
            }
          }(tU, bU)
        } else NU.meshApi.updateVariation(bU, RU, null !== DU && void 0 !== DU ? DU : "default");
        null !== AU && null !== vU && function(UU, oU, yU, qU) {
          var RU;
          const DU = OU.z[UU],
            VU = (0, pU.j)();
          (0, pU.e)(DU, null === (RU = (0, rU.e)(yU).meshMetadata.heldItemPositionParams) || void 0 === RU ? void 0 : RU.itemOffset, VU);
          const MU = JU.d * VU.AT.y,
            nU = VU.usesQuaternion ? VU.quaternion : kU.Quaternion.FromEulerVector(VU.rotation),
            TU = new ZU.d(`${oU.name}Hand`, zU().kC);
          TU.position.Av((0, mU.e)(VU.position, nU, MU, DU.heldModelOffsetY())), TU.rotationQuaternion = nU, TU.AT.set(VU.AT.x, MU, VU.AT.z), oU.clone(`${oU.name}Held`, TU).KJ(!0);
          const hU = (0, KU.g)().bT.K8;
          hU.attachTransformNode(TU, qU, hU.getNamedNode(qU, "ArmRightMesh"))
        }(AU, vU, RU, bU), LU.set(bU, "aOpacity", 1);
        const jU = null !== (yU = (0, rU.e)(RU).meshMetadata.lifeformTypeForModelOverride) && void 0 !== yU ? yU : RU;
        xU = new PU.AnimatorState, xU.thinInstMgr = LU, xU.W8 = bU, xU.fDU = LU.PVU(bU, 0), xU.modelLifeformType = jU, xU.nodeNameAliases = null !== (qU = null === (sU = (0, TU.e)(jU)) || void 0 === sU ? void 0 : sU.nodeNameAliases) && void 0 !== qU ? qU : null, xU.startAnimation(VU, hU.f.Movement)
      })).catch((UU => {
        console.error(`Mob preview: could not load ${RU}`, UU)
      })), () => {
        HU = !0, LU.onBeforeRenderObservable.remove(IU), null !== bU && (0, KU.g)().bT.K8.delete(bU)
      }
    }

    function IU(UU, oU) {
      return LU({
        mobType: "NPC",
        variation: null,
        animation: UU.animation
      }, UU, oU)
    }

    function BU(UU) {
      let {
        mobType: oU,
        variation: yU,
        metaInfo: qU,
        tamed: RU
      } = UU, DU = !1, VU = null, kU = 0;
      const MU = (0, KU.g)(),
        ZU = MU.bT.K8,
        nU = UU => {
          kU += HU * (UU / 1e3) % (2 * Math.PI), ZU.setRotationEulerY(VU, kU)
        };
      return vU(oU).then((UU => {
        if (DU) return;
        VU = (0, CU.n)(oU, AU, !0, !0), ZU.setPosition(VU, 0, -AU, 0), UU.meshApi.updateVariation(VU, oU, yU);
        const kU = {
          wool: "Sheared" !== qU,
          saddle: "Saddled" === qU,
          antlers: "Antlers" === qU,
          collar: RU
        };
        for (const [oU, yU] of Object.entries(kU)) ZU.hasGroup(VU, oU) && UU.meshApi.setMeshGroupVisibility(VU, oU, yU);
        ZU.set(VU, "aOpacity", 1), MU.on("renderTickBegin", nU)
      })).catch((UU => {
        console.error(`Pet preview: could not load ${oU}`, UU)
      })), () => {
        DU = !0, MU.off("renderTickBegin", nU), null !== VU && ZU.delete(VU)
      }
    }
    class jU {
      constructor(UU, oU) {
        this.place = oU, this.remove = null;
        const {
          engine: yU,
          kC: qU,
          canvas: RU
        } = zU();
        UU.appendChild(RU), yU.resize(), yU.runRenderLoop((() => {
          qU.render()
        }))
      }
      show(UU) {
        var oU;
        null === (oU = this.remove) || void 0 === oU || oU.call(this), this.remove = this.place(UU)
      }
      resize(UU, oU) {
        const {
          engine: yU,
          canvas: qU
        } = zU();
        qU.width = UU, qU.height = oU, yU.resize()
      }
      close() {
        var UU;
        zU().engine.stopRenderLoop(), null === (UU = this.remove) || void 0 === UU || UU.call(this), this.remove = null
      }
    }
    class SU {
      constructor(UU) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new jU(UU, (() => () => {}))
      }
      show(UU) {
        UU.figures !== this.view.figures && this.preload(UU.figures), this.view = UU, this.place()
      }
      resize(UU, oU) {
        this.preview.resize(UU, oU), this.aspect = UU / oU, this.place()
      }
      close() {
        this.preview.close();
        for (const UU of this.placed) null === UU || void 0 === UU || UU.remove();
        this.placed = []
      }
      preload(UU) {
        const oU = () => {};
        vU("NPC").catch(oU);
        for (const {
            sG: yU,
            cosmetics: qU
          }
          of UU) null !== yU && tU(yU).catch(oU), sU(zU().kC, qU).catch(oU)
      }
      place() {
        const {
          figures: UU,
          shown: oU
        } = this.view, yU = UU.map(((yU, qU) => {
          var RU;
          const DU = null !== (RU = this.placed[qU]) && void 0 !== RU ? RU : null;
          if (!oU[qU]) return null === DU || void 0 === DU || DU.remove(), null;
          const VU = (kU = (qU + .5) / UU.length, MU = this.aspect, (.5 - kU) * gU() * MU);
          var kU, MU;
          return null !== DU && DU.figure === yU && DU.x === VU ? DU : (null === DU || void 0 === DU || DU.remove(), {
            figure: yU,
            x: VU,
            remove: IU(yU, VU)
          })
        }));
        for (const qU of this.placed.slice(UU.length)) null === qU || void 0 === qU || qU.remove();
        this.placed = yU
      }
    }

    function dU(UU) {
      return new jU(UU, LU)
    }

    function uU(UU) {
      return new SU(UU)
    }

    function XU(UU) {
      return new jU(UU, BU)
    }
  },
  41806: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => hU
    });
    var qU = yU(40098),
      RU = yU(40218),
      DU = yU(40202),
      VU = yU(40111),
      kU = yU(40100);

    function MU(UU) {
      return `\n\t\t\t\t${(0,kU.C)(UU,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, kU.F)(UU, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, kU.F)(UU, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, kU.p)(UU, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function ZU(UU, oU) {
      let yU = (0, kU.Hb)(UU, "skele" + (oU - 1));
      for (let RU = oU - 2; RU >= 0; RU--) yU = (0, kU.vb)(UU, `boneIdx == ${RU}`, (0, kU.Hb)(UU, `skele${RU}`), yU);
      const qU = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,kU.F)(UU,"int","boneIdx",(0,kU.Cb)(UU,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,kU.F)(UU,"vec3","bone",yU)}\n\t\t\t\t${(0,kU.F)(UU,"vec2","pivot",(0,kU.p)(UU,"vec2","0.0",`${(0,kU.Ob)(UU,"position")}.z`))}\n\t\t\t\t${(0,kU.bb)(UU)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${qU}));`:`positionUpdated.yz += ${qU};`}\n\t\t`
    }

    function nU(UU) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,kU.p)(UU,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const TU = {
        x: 0,
        y: 0,
        z: 0,
        nT(UU, oU) {
          return this.x = UU[oU], this.y = UU[oU + 1], this.z = UU[oU + 2], this
        }
      },
      hU = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (UU, oU) => ({
          ...(0, qU.d)("CAPE"),
          BLOXD_CAPE_BONES: `${UU}`,
          BLOXD_CAPE_MAX_Y: (0, RU.gb)(oU)
        }),
        getUniforms(UU) {
          return (0, DU.d)(function(UU) {
            const oU = [];
            for (let yU = 0; yU < UU; yU++) oU.push({
              name: `skele${yU}`,
              type: "highp vec3"
            });
            return oU
          }(this.skeleLen), "vertex", UU)
        },
        bind(UU) {
          for (let oU = 0; oU < this.skeleLen; oU++) UU.updateVector3(`skele${oU}`, TU.nT(this.skele, 3 * oU))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(UU, oU) {
          return "vertex" !== UU ? null : {
            CUSTOM_VERTEX_DEFINITIONS: MU(oU),
            CUSTOM_VERTEX_UPDATE_POSITION: ZU(oU, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: nU(oU)
          }
        }
      };
    (0, VU.m)(hU)
  },
  41689: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => nU,
      h: () => TU
    });
    var qU = yU(40098),
      RU = yU(40202),
      DU = yU(40100),
      VU = yU(40111);
    const kU = "bloxdTextLodBias",
      MU = [{
        name: kU,
        type: "float"
      }],
      ZU = "bloxdTextSample",
      nU = {
        planes: -.5,
        boards: -.5
      },
      TU = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, qU.d)("TEXT_SAMPLER"),
        getUniforms: UU => (0, RU.d)(MU, "fragment", UU),
        bind(UU) {
          UU.updateFloat(kU, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(UU, oU) {
          if ("fragment" !== UU) return null;
          const yU = (0, DU.K)(oU, `vec4 ${ZU}(sampler2D s, vec2 uv, float bias)`, `fn ${ZU}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            qU = (0, DU.K)(oU, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            RU = `${(0,DU.V)(oU,"vDiffuseUV")} + uvOffset`,
            VU = (0, DU.K)(oU, `${ZU}(diffuseSampler, ${RU}, ${(0,DU.Hb)(oU,kU)})`, `${ZU}(diffuseSampler, diffuseSamplerSampler, ${RU}, ${(0,DU.Hb)(oU,kU)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${yU} {\n\t\t\t\t\t${(0,DU.F)(oU,"vec4","texel",qU)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,DU.p)(oU,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,DU.p)(oU,"vec3","0.0")}, ${(0,DU.p)(oU,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, DU.I)(oU)]: `baseColor = ${VU};`
          }
        }
      };
    (0, VU.m)(TU)
  },
  44484: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      CapeMaterialPlugin: () => eU,
      HueTintMaterialPlugin: () => lU,
      LifeformMaterialPlugin: () => sU,
      OverlayMaterialPlugin: () => rU
    });
    var qU = yU(44490),
      RU = yU(40955);
    class DU extends((0, qU.i)(RU.e)) {}(0, qU.k)(RU.e, DU);
    var VU = yU(40214);
    class kU extends((0, qU.i)(VU.h)) {}(0, qU.k)(VU.h, kU);
    var MU = yU(40764);
    class ZU extends((0, qU.i)(MU.e)) {}(0, qU.k)(MU.e, ZU);
    var nU = yU(40229),
      TU = yU(43636),
      hU = yU(40227);
    class PU extends((0, qU.i)(hU.i)) {
      constructor(UU, oU, yU) {
        super(UU, oU, yU), (0, nU.i)(UU)
      }
      dispose(UU) {
        (0, nU.k)(this._material), super.dispose(UU)
      }
    }(0, qU.k)(hU.i, PU), (0, hU.l)({
      disableUnusedSpecularTerm: qU.e,
      isLightingDisabled: UU => UU instanceof TU.StandardMaterial && UU.disableLighting
    });
    var pU = yU(41689);
    class mU extends((0, qU.i)(pU.h)) {}(0, qU.k)(pU.h, mU);
    var CU = yU(41806),
      wU = yU(40093),
      KU = yU(41080),
      FU = yU(40225);
    class eU extends((0, qU.i)(CU.c)) {}(0, qU.k)(CU.c, eU);
    class lU extends((0, qU.i)(wU.d)) {}(0, qU.k)(wU.d, lU);
    class sU extends((0, qU.i)(KU.l)) {}(0, qU.k)(KU.l, sU);
    class rU extends((0, qU.i)(FU.c)) {}(0, qU.k)(FU.c, rU)
  },
  10633: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => RU,
      g: () => VU,
      i: () => kU,
      m: () => MU
    });
    var qU = yU(28);
    const RU = "touchSprintChanged";
    let DU = !0;

    function VU() {
      return DU
    }

    function kU(UU) {
      UU !== DU && (DU = UU, qU.m.MT(RU, UU))
    }

    function MU(UU, oU) {
      return null !== UU && null !== oU && UU > oU
    }
  },
  44490: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => BU,
      i: () => FU,
      k: () => WU
    });
    var qU = yU(43636),
      RU = yU(44494),
      DU = yU(44540),
      VU = yU(44497),
      kU = yU(40736),
      MU = yU(40745),
      ZU = yU(40748),
      nU = yU(40755),
      TU = yU(40192),
      hU = yU(40145),
      PU = yU(40151),
      pU = yU(44503),
      mU = yU(40111),
      CU = yU(40134),
      wU = yU(40100);

    function KU(UU, oU) {
      return Object.assign((function(UU, yU, qU, RU) {
        return oU(this.featureState, UU, yU, qU, RU)
      }), {
        mT: UU
      })
    }

    function FU(UU) {
      const oU = class extends pU.b {
          constructor(oU, yU) {
            const qU = (0, CU.fb)(oU),
              RU = qU && (0, CU.t)(qU, UU.name);
            for (var DU = arguments.length, VU = new Array(DU > 2 ? DU - 2 : 0), kU = 2; kU < DU; kU++) VU[kU - 2] = arguments[kU];
            super(oU, UU.name, UU.priority, RU ? RU.defines : UU.defines(...VU), !1), this.featureState = void 0, this.featureState = yU, this._pluginManager._addPlugin(this), this._enable(!0), (0, CU.v)(this._material, UU, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return UU.className
          }
          isCompatible(UU) {
            return UU === wU.c.GLSL || UU === wU.c.WGSL
          }
        },
        yU = (0, mU.g)(UU);
      for (const [qU, RU] of Object.entries(mU.b)) {
        const DU = UU[qU];
        if (DU) {
          const UU = yU[qU];
          Object.defineProperty(oU.prototype, RU, {
            value: KU(DU, UU),
            writable: !0,
            configurable: !0
          })
        }
      }
      return oU
    }
    class eU extends(FU(kU.e)) {}
    var lU = yU(43215),
      sU = yU(44511),
      rU = yU(44520);

    function aU(UU, oU, yU) {
      return (0, rU.g)(yU, oU.urls, (() => async function(UU, oU, yU) {
        const {
          width: qU
        } = UU[0].getSize(), RU = UU.map(((UU, yU) => {
          var RU;
          const DU = Math.round(UU.getSize().height / qU),
            VU = null === oU || void 0 === oU ? void 0 : oU[yU];
          return {
            pixels: VU && VU.byteLength === qU * qU * DU * 4 ? VU : null !== (RU = OU.get(UU.getInternalTexture())) && void 0 !== RU ? RU : UU._readPixelsSync(),
            layers: DU
          }
        })), DU = Math.min(yU.Ep().getCaps().texture2DArrayMaxLayerCount, 256), kU = (0, rU.c)(RU, qU, DU).map((UU => {
          let {
            pixels: oU,
            layers: RU
          } = UU;
          return {
            atlas: new sU.d(oU, qU, qU, RU, lU.b.TEXTUREFORMAT_RGBA, yU, !0, !1, VU.c.NEAREST_NEAREST_MIPLINEAR),
            layers: RU
          }
        }));
        return UU.forEach(((UU, oU) => {
          const qU = UU.getInternalTexture();
          OU.has(qU) || (! function(UU, oU) {
            const yU = oU.createRawTexture(new Uint8Array(4), 1, 1, lU.b.TEXTUREFORMAT_RGBA, !1, !1, VU.c.NEAREST_SAMPLINGMODE);
            UU._hardwareTexture.release(), oU.unbindAllTextures(), yU._swapAndDie(UU, !1)
          }(qU, yU.Ep()), OU.set(qU, RU[oU].pixels))
        })), kU
      }(UU, oU.pixels, yU)))
    }
    const OU = new WeakMap;
    var JU = yU(40762);
    class GU extends(FU(MU.i)) {
      constructor(UU, oU) {
        super(UU, oU), this.loaded = new Set, this.mirrors = void 0, this.mirrors = oU.textures.map((UU => UU.mirror)), oU.useWebGL2 && !oU.imagesPerAtlas.length && oU.textureAtlases.splice(0, oU.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((UU, oU) => {
          UU.onLoadObservable.add((UU => {
            this.setTextureArrayData(UU, oU).catch((UU => {
              console.error(`Failed to build the texture arrays, at atlas ${oU}`, UU)
            }))
          }))
        })), (0, JU.m)(oU, UU.shaderLanguage)
      }
      async setTextureArrayData(UU, oU) {
        const yU = this.featureState,
          {
            width: qU,
            height: RU
          } = UU.getSize(),
          DU = this._material.shaderLanguage;
        if (!yU.useWebGL2) return void(0, JU.f)(this._material, yU, oU, qU, Math.round(RU / qU), DU);
        if (this.loaded.add(oU), this.loaded.size < this.mirrors.length) return;
        const VU = await aU(this.mirrors, yU.sources, this._material.iW());
        (0, JU.e)(this._material, yU, VU, qU, DU)
      }
    }
    var YU = yU(44525),
      QU = yU(43673),
      AU = yU(39972),
      HU = yU(44529),
      bU = yU(43790),
      xU = yU(43668),
      NU = yU(44469),
      zU = yU(40389),
      vU = yU(44538);
    class tU extends YU.b {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const gU = {
      Mesh: HU.d,
      TransformNode: NU.d,
      ZT: YU.b,
      VertexBuffer: YU.d,
      BoundingInfo: QU.b,
      cp: AU.cp,
      ArenaBuffer: tU,
      SubMesh: xU.d,
      VertexData: bU.e,
      MirroredGeometry: vU.d,
      meshFromArrays: vU.e,
      plainMeshFromArrays: vU.g
    };
    (0, zU.g)(gU);
    var LU = yU(40229);
    class IU extends(FU(nU.h)) {
      constructor(UU, oU) {
        if (super(UU, oU), UU instanceof qU.StandardMaterial && oU.dirLightCount > 0) {
          const oU = UU,
            yU = oU._blockDirtyMechanism;
          oU._blockDirtyMechanism = !0, UU.disableLighting = !0, oU._blockDirtyMechanism = yU;
          const qU = (0, CU.fb)(UU);
          qU && (qU.disableLighting = !0, (0, CU.eb)(qU))
        }(0, LU.i)(UU)
      }
      dispose(UU) {
        (0, LU.k)(this._material), super.dispose(UU)
      }
    }

    function BU(UU, oU) {
      if (!(oU instanceof qU.StandardMaterial) || oU.specularTexture) return;
      const {
        r: yU,
        g: RU,
        b: DU
      } = oU.specularColor;
      0 === yU && 0 === RU && 0 === DU && (UU.SPECULARTERM = !1)
    }(0, nU.e)({
      disableUnusedSpecularTerm: BU
    });
    var jU = yU(40157),
      SU = yU(40400);
    const dU = new RegExp(`^#define ${ZU.d}\\s*$`, "m");
    class uU extends(FU(ZU.k)) {
      constructor(UU, oU) {
        super(UU, oU), this.Np = !1, oU.ditherOnlyWhileFading && (SU.e.add(UU), this.prewarmDitherTwins(UU))
      }
      prewarmDitherTwins(UU) {
        const oU = new WeakSet;
        UU.onEffectCreatedObservable.add((yU => {
          let {
            effect: qU,
            subMesh: RU
          } = yU;
          if (this.featureState.prewarmingDither || oU.has(qU)) return;
          oU.add(qU);
          const DU = null === RU || void 0 === RU ? void 0 : RU.getMesh();
          DU && !dU.test(qU.defines) && UU.iW().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(DU) || oU.delete(qU)
          }))
        }))
      }
      prewarmDither(UU) {
        if (this.Np || UU.FQ()) return !1;
        const oU = new xU.d(0, 0, 0, 0, 0, UU, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(UU, oU)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== oU.effect
      }
      dispose(UU) {
        this.Np = !0, super.dispose(UU)
      }
    }
    class XU extends(FU(TU.c)) {}
    const EU = new Map;

    function WU(UU, oU) {
      EU.set(UU, oU)
    }
    WU(kU.e, eU), WU(MU.i, GU), WU(ZU.k, uU), WU(nU.h, IU), WU(TU.c, XU), (0, hU.e)({
      create: (UU, oU) => {
        const yU = new qU.StandardMaterial(UU.name, oU);
        return (0, jU.r)(UU, yU), yU.detailMap._pluginDefineNames
      },
      write: (UU, oU, yU) => {
        (0, jU.X)(UU.mirror, oU, yU)
      },
      addFeature: (UU, oU, yU) => {
        const qU = EU.get(oU.feature);
        if (!qU) throw new Error(`${oU.feature.name} has no plugin class (registerPluginClass)`);
        new qU(UU.mirror, oU.state, ...yU)
      },
      texture: (UU, oU, yU) => {
        let {
          url: qU,
          noMipmap: RU,
          invertY: DU,
          samplingMode: kU,
          data: MU,
          sets: ZU
        } = yU;
        if (!MU) {
          const yU = new VU.c(qU, oU, RU, DU, kU);
          return Object.assign(yU, ZU), void(0, PU.I)(UU, yU)
        }
        const nU = {},
          TU = new Promise(((UU, oU) => {
            nU.onLoad = UU, nU.onError = (UU, yU) => {
              oU(new Error(`${MU.context}: ${(null===yU||void 0===yU?void 0:yU.message)||UU||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: hU,
            bytes: pU,
            label: mU
          } = MU,
          CU = {
            noMipmap: RU,
            invertY: !1,
            samplingMode: kU,
            ...nU,
            mimeType: hU,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          wU = new VU.c(null, oU, CU);
        jU.v.set(wU, TU), Object.assign(wU, ZU), wU.updateURL(qU, pU);
        const KU = wU.getInternalTexture();
        KU && (KU.label = mU), UU.uvSet = wU.coordinatesIndex, UU.matrix.set((0, jU.Q)(wU)), (0, PU.I)(UU, wU)
      },
      cube: (UU, oU, yU) => {
        let {
          rootUrl: qU,
          files: DU,
          noMipmap: kU,
          luminance: MU
        } = yU;
        const {
          samplingMode: ZU
        } = UU.sampler, nU = ZU === (0, PU.x)(kU) ? null : () => {
          (0, jU.N)(TU, ZU)
        }, TU = new RU.e(qU, oU, null, kU, DU, nU, null, (0, PU.v)(MU));
        TU.coordinatesMode = VU.c.SKYBOX_MODE, (0, PU.I)(UU, TU)
      },
      canvas: (UU, oU, yU) => {
        let {
          width: qU,
          height: RU,
          mipmaps: kU,
          samplingMode: MU,
          hasAlpha: ZU = !1,
          wrap: nU = VU.c.CLAMP_ADDRESSMODE
        } = yU;
        const TU = new DU.d(oU, {
          width: qU,
          height: RU
        }, UU, kU, MU);
        TU.hasAlpha = ZU, TU.wrapU = nU, TU.wrapV = nU;
        const hU = (0, jU.D)(TU);
        return (0, jU.F)(hU, TU), hU
      }
    })
  },
  44538: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => nU,
      e: () => TU,
      g: () => hU
    });
    var qU = yU(44525),
      RU = yU(43449),
      DU = yU(43673),
      VU = yU(43796),
      kU = yU(44529),
      MU = yU(43790),
      ZU = yU(40270);
    class nU extends VU.d {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (UU, oU) => {
          this.releaseUnlessInstanced(oU)
        }, this.onLinked = null
      }
      link(UU) {
        var oU;
        (0, ZU.m)(UU), this.model = UU, null === (oU = this.onLinked) || void 0 === oU || oU.call(this, UU)
      }
      relink() {
        this.release();
        const UU = [];
        for (const RU of Object.values(this._vertexBuffers))
          if (!RU.getIsInstanced()) {
            const {
              byteOffset: oU,
              byteStride: yU,
              type: qU,
              normalized: DU
            } = RU;
            UU.push({
              kind: RU.getKind(),
              data: RU.getData(),
              offset: oU,
              stride: yU,
              components: RU.getSize(),
              glType: qU,
              isNormalized: DU
            })
          } const oU = this._indices.length ? this._indices : null,
          {
            minimum: yU,
            maximum: qU
          } = this.extend;
        this.link(new ZU.d(UU, oU, this.getTotalVertices(), new Float64Array(yU.LVU()), new Float64Array(qU.LVU())))
      }
      copy(UU) {
        if (!this.model) return super.copy(UU);
        const oU = new nU(UU, this.iW()),
          yU = this.IVU(void 0, !0);
        yU && oU.setIndices(yU);
        let VU = !1;
        for (const DU in this._vertexBuffers) {
          const UU = this._vertexBuffers[DU],
            yU = UU.getData();
          if (!yU) continue;
          const kU = UU.getSize(),
            {
              type: MU,
              byteOffset: ZU,
              byteStride: nU,
              normalized: TU
            } = UU;
          VU ||= UU.isUpdatable();
          const hU = UU.getIsInstanced() ? (yU instanceof Array ? 4 * yU.length : yU.byteLength) / nU : this.getTotalVertices(),
            PU = (0, RU.p)(yU, kU, MU, ZU, nU, hU, !0),
            pU = {
              updatable: UU.isUpdatable(),
              stride: kU,
              type: MU,
              normalized: TU,
              takeBufferOwnership: !0,
              instanced: UU.getIsInstanced()
            };
          oU.setVerticesBuffer(new qU.d(this.Ep(), PU, DU, pU), hU)
        }
        return oU._updatable = VU, oU._boundingInfo = new DU.b(this.extend.minimum, this.extend.maximum), oU.relink(), oU
      }
      static mergeMeshes(UU, oU, yU, qU, RU, DU) {
        const MU = UU[0].iW(),
          ZU = new kU.d(UU[0].name + "_merged", MU),
          TU = new nU(VU.d.RandomId(), MU, void 0, !1, ZU);
        try {
          if (!kU.d.MergeMeshes(UU, oU, yU, ZU, RU, DU)) return ZU.dispose(), null
        } catch (hU) {
          throw ZU.dispose(), hU
        }
        return TU.relink(), ZU
      }
      removeVerticesData(UU) {
        this.releaseUnlessInstanced(UU), super.removeVerticesData(UU)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(UU) {
        var oU;
        UU && null !== (oU = this.getVertexBuffer(UU)) && void 0 !== oU && oU.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, ZU.s)(this.model), this.model = null)
      }
    }

    function TU(UU, oU, yU) {
      let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new kU.d(UU, yU);
      const RU = (0, ZU.j)(oU),
        {
          positions: DU,
          normals: TU,
          uvs: hU,
          indices: PU,
          named: pU = {}
        } = oU,
        mU = new MU.e;
      mU.positions = DU, mU.normals = null !== TU && void 0 !== TU ? TU : null, mU.uvs = null !== hU && void 0 !== hU ? hU : null, mU.indices = PU;
      const CU = new nU(VU.d.RandomId(), yU, mU, !1, qU);
      for (const {
          kind: VU,
          components: kU
        }
        of RU.vertexAttributes) VU in pU && qU.setVerticesData(VU, pU[VU], !1, kU);
      return CU.link(RU), qU
    }

    function hU(UU, oU, yU) {
      let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const RU = new kU.d(UU, yU),
        {
          positions: DU,
          normals: VU,
          uvs: ZU,
          indices: nU
        } = oU;
      return Object.assign(new MU.e, {
        positions: DU,
        normals: VU,
        uvs: ZU,
        indices: nU
      }).applyToMesh(RU, qU), RU
    }
  },
  44520: (UU, oU, yU) => {
    function qU(UU, oU, yU) {
      const qU = oU * oU * 4,
        RU = UU[0].layers,
        DU = RU * (UU.length - 1) + UU[UU.length - 1].layers,
        VU = new Uint8Array(DU * qU);
      UU.forEach(((oU, yU) => {
        const DU = yU + 1 < UU.length ? Math.min(oU.layers, RU) : oU.layers;
        VU.set(new Uint8Array(oU.pixels.buffer, oU.pixels.byteOffset, DU * qU), yU * RU * qU)
      }));
      const kU = Math.max(1, Math.min(DU, yU || DU));
      if (kU === DU) return [{
        pixels: VU,
        layers: DU
      }];
      const MU = [];
      for (let ZU = 0; ZU < DU; ZU += kU) {
        const UU = Math.min(DU, ZU + kU);
        MU.push({
          pixels: VU.slice(ZU * qU, UU * qU),
          layers: UU - ZU
        })
      }
      return MU
    }
    yU.d(oU, {
      c: () => qU,
      g: () => DU
    });
    const RU = new WeakMap;

    function DU(UU, oU, yU) {
      var qU, DU;
      const VU = null !== (qU = RU.get(UU)) && void 0 !== qU ? qU : new Map;
      RU.set(UU, VU);
      const kU = null !== (DU = VU.get(oU[0])) && void 0 !== DU ? DU : [];
      VU.set(oU[0], kU);
      const MU = kU.find((UU => UU.urls.length === oU.length && UU.urls.every(((UU, yU) => UU === oU[yU]))));
      if (MU) return MU.built;
      const ZU = {
        urls: [...oU],
        built: yU()
      };
      return kU.push(ZU), ZU.built.catch((() => {
        kU.splice(kU.indexOf(ZU), 1)
      })), ZU.built
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);