export const id = 186;
export const ids = [186];
export const modules = {
  44880: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => KU,
      f: () => dU,
      i: () => oU,
      l: () => AU,
      o: () => WU
    });
    var tU = FU(1471),
      aU = FU(3516),
      gU = FU(40484),
      pU = FU(40844);
    class nU {
      constructor(UU, uU) {
        this.pose = UU, this.nodes = void 0, this.nodes = UU.boneNames.map((UU => uU.get(UU)))
      }
      write(UU) {
        this.pose.pose(UU), (0, pU.q)(this.pose, this.nodes)
      }
    }

    function NU(UU) {
      UU.unfreezeWorldMatrix();
      for (const uU of UU.getChildren()) NU(uU)
    }
    async function dU(UU, uU, FU, tU) {
      let {
        keepTransforms: aU,
        backFaceCulling: pU
      } = tU;
      const nU = await (0, gU.k)(uU, UU),
        dU = (0, gU.f)(null !== FU && void 0 !== FU ? FU : uU, UU, void 0, pU);
      (0, gU.l)(nU, dU, {
        keepTransforms: aU,
        backFaceCulling: pU,
        onProcessedMesh: uU => {
          UU.npU(uU, !1), uU.isVisible = !1
        }
      });
      for (const gU of nU.rootNodes) NU(gU);
      return nU
    }

    function AU(UU, uU) {
      for (const FU of [UU, ...UU.getChildMeshes()]) "isVisible" in FU && (FU.isVisible = uU)
    }

    function oU(UU) {
      const uU = new Map;
      for (const FU of UU.getNodes()) uU.set(FU.name, FU);
      return uU
    }

    function WU(UU, uU, FU, tU) {
      AU(UU, !0), (0, gU.p)(UU, uU.overlayColour), FU.attachTransformNode(UU, tU, FU.getNamedNode(tU, uU.destNode))
    }
    class KU {
      constructor(UU, uU, FU) {
        this.de = UU, this.thinInstMgr = uU, this.rY = FU, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(UU, uU, FU) {
        const tU = (0, gU.g)(UU, uU);
        return tU in this.modelCache || (this.modelCache[tU] = (async () => {
          try {
            const tU = oU(await dU(this.de, UU, uU, {
                keepTransforms: void 0 !== FU,
                backFaceCulling: !1
              })),
              aU = void 0 === FU ? null : (0, pU.l)(FU, (UU => {
                const uU = tU.get(UU);
                return uU ? (0, pU.h)(uU) : null
              }));
            return {
              nodesByName: tU,
              bones: null === aU ? null : new nU(aU, tU)
            }
          } catch (aU) {
            throw delete this.modelCache[tU], console.error(`Failed to load preview attachment ${tU}:`, aU), aU
          }
        })()), this.modelCache[tU]
      }
      async update(UU, uU) {
        var FU;
        const {
          thinInstMgr: gU,
          rY: pU
        } = this;
        this.cosmeticNames[UU] = uU;
        const nU = this.attachmentsByType[UU];
        if (nU)
          for (const {
              mesh: aU,
              destNode: dU,
              bones: oU
            }
            of nU) {
            null !== oU && (0, tU.pb)(this.shownBones, oU), AU(aU, !1);
            const UU = gU.getNamedNode(pU, dU);
            gU.detachTransformNodeIfFound(aU, pU, UU)
          }
        this.attachmentsByType[UU] = [];
        const NU = (0, aU.i)(UU, uU);
        if (null !== NU && void 0 !== NU && null !== (FU = NU.attachments) && void 0 !== FU && FU.length)
          for (const tU of NU.attachments) {
            let FU;
            try {
              FU = await this.loadModel(tU.modelGlb, tU.texture, tU.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[UU] !== uU) return;
            const aU = FU.nodesByName.get(tU.modelNode);
            aU ? (WU(aU, tU, gU, pU), this.attachmentsByType[UU].push({
              mesh: aU,
              destNode: tU.destNode,
              bones: FU.bones
            }), null !== FU.bones && this.shownBones.push(FU.bones)) : console.error(`Preview attachment node ${tU.modelNode} not found in ${tU.modelGlb}`)
          }
      }
      writePoses(UU) {
        for (const uU of this.shownBones) uU.write(UU)
      }
    }
  },
  44853: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      openMobLineupPreview: () => TU,
      openMobPreview: () => OU,
      openPetPreview: () => HU
    });
    var tU = FU(43605),
      aU = FU(43845),
      gU = FU(44862),
      pU = FU(40512),
      nU = FU(40392),
      NU = FU(44014),
      dU = FU(44877),
      AU = FU(41784),
      oU = FU(40475),
      WU = FU(40453),
      KU = FU(40387),
      xU = FU(41695),
      LU = FU(41691),
      eU = FU(41442),
      bU = FU(40484),
      qU = FU(2841),
      CU = FU(44880),
      vU = FU(3516);
    const iU = new Map;

    function sU(UU, uU) {
      const FU = function(UU) {
        return UU.flatMap((UU => {
          var uU;
          let [FU, tU] = UU;
          const aU = void 0 === tU || null === (uU = (0, vU.i)(FU, tU)) || void 0 === uU ? void 0 : uU.attachments;
          return null !== aU && void 0 !== aU ? aU : []
        }))
      }(uU).map((uU => function(UU, uU) {
        let {
          modelGlb: FU,
          texture: tU,
          animation: aU
        } = uU;
        const gU = void 0 !== aU,
          pU = `${(0,bU.g)(FU,tU)}|${gU}`;
        let nU = iU.get(pU);
        return nU || (nU = (0, CU.f)(UU, FU, tU, {
          keepTransforms: gU,
          backFaceCulling: !1
        }).then(CU.i, (UU => {
          throw iU.delete(pU), UU
        })), iU.set(pU, nU)), nU
      }(UU, uU).then((UU => ({
        attachment: uU,
        nodes: UU
      })), (UU => (console.error(`Mob preview: could not load ${uU.modelGlb}`, UU), null)))));
      return Promise.all(FU).then((UU => UU.filter((UU => null !== UU))))
    }
    var GU = FU(41491),
      PU = FU(41462),
      hU = FU(41111),
      EU = FU(40940);
    FU(44883), FU(44266), FU(44887);
    const yU = 22,
      cU = 13,
      zU = Math.PI - Math.PI / 16,
      JU = 6,
      SU = Math.PI / 4;
    let ZU = null;
    const jU = {},
      QU = new Map;

    function rU() {
      if (null !== ZU) return ZU;
      const UU = document.createElement("canvas");
      UU.classList.add("MobPreviewCanvas");
      const uU = new tU.d(UU, !0, {
        preserveDrawingBuffer: !0
      });
      uU.NpU = (0, qU.i)().Io.engine.NpU;
      const FU = new aU.b(uU);
      FU.clearColor = new pU.d(0, 0, 0, 0), FU.ambientColor = new pU.Color3(1, 1, 1);
      const dU = new gU.c("Cb", Math.PI / 2, Math.PI / 2, yU, nU.tL.Zero(), FU),
        AU = new NU.b("light", new nU.tL(-.1, 1, -.3), FU);
      return AU.diffuse = new pU.Color3(1, 1, 1), AU.specular = new pU.Color3(1, 1, 1), AU.groundColor = new pU.Color3(.5, .5, .5), ZU = {
        engine: uU,
        de: FU,
        canvas: UU,
        camera: dU
      }, ZU
    }

    function IU(UU) {
      return jU[UU] ??= (0, eU.x)(UU, rU().de, !0).catch((uU => {
        throw delete jU[UU], uU
      })), jU[UU]
    }

    function kU(UU) {
      let uU = QU.get(UU);
      return uU || (uU = hU.u[UU].loadModel(rU().de, !1).then((UU => (UU.QG(!1), UU)), (uU => {
        throw QU.delete(UU), uU
      })), QU.set(UU, uU)), uU
    }

    function BU() {
      return 2 * yU * Math.tan(rU().camera.fov / 2)
    }

    function MU(UU) {
      var uU, FU, tU;
      let {
        mobType: aU,
        variation: gU,
        animation: pU
      } = UU, NU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, vU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const iU = null !== (uU = null === NU || void 0 === NU ? void 0 : NU.size) && void 0 !== uU ? uU : 1,
        yU = null !== (FU = null === NU || void 0 === NU ? void 0 : NU.cosmetics) && void 0 !== FU ? FU : [],
        JU = null !== (tU = null === NU || void 0 === NU ? void 0 : NU.Fy) && void 0 !== tU ? tU : null;
      let SU = !1,
        ZU = null,
        jU = null;
      const {
        engine: QU,
        de: MU
      } = rU(), XU = MU.onBeforeRenderObservable.add((() => {
        var UU;
        null === (UU = jU) || void 0 === UU || UU.render(QU.getDeltaTime())
      })), RU = null === JU ? null : kU(JU).catch((UU => (console.error(`Mob preview: could not load ${JU}`, UU), null)));
      return Promise.all([IU(aU), RU, sU(rU().de, yU)]).then((UU => {
        var uU, FU, tU, sU;
        let [QU, IU, kU] = UU;
        if (SU) return;
        const MU = (0, qU.i)().Io.ZY,
          {
            hitBoxDimensions: XU
          } = (0, AU.d)(aU),
          RU = cU / Math.max(XU.height, XU.width);
        if (ZU = (0, eU.j)(aU, RU * iU, !0, !0), MU.setPosition(ZU, vU, -XU.height * RU / 2 + (null !== (uU = null === NU || void 0 === NU ? void 0 : NU.lift) && void 0 !== uU ? uU : 0) * BU(), 0), MU.setRotationEulerY(ZU, zU), QU.meshApi instanceof PU.d && yU.length > 0) {
          for (const [UU, uU] of yU) QU.meshApi.updatePlayerCosmetic(null, ZU, UU, uU, !0);
          ! function(UU, uU) {
            const FU = (0, qU.i)().Io.ZY;
            for (const {
                attachment: gU,
                nodes: pU
              }
              of UU) {
              const UU = pU.get(gU.modelNode);
              if (!UU) {
                console.error(`Mob preview: attachment node ${gU.modelNode} not found in ${gU.modelGlb}`);
                continue
              }
              let nU = null;
              try {
                nU = (0, bU.c)(UU, `${UU.name}Worn`), (0, CU.o)(nU, gU, FU, uU)
              } catch (aU) {
                var tU;
                console.error(`Mob preview: could not wear ${gU.modelNode} of ${gU.modelGlb}`, aU), null === (tU = nU) || void 0 === tU || tU.dispose()
              }
            }
          }(kU, ZU)
        } else QU.meshApi.updateVariation(ZU, aU, null !== gU && void 0 !== gU ? gU : "default");
        null !== JU && null !== IU && function(UU, uU, FU, tU) {
          var aU;
          const gU = hU.u[UU],
            pU = (0, xU.l)();
          (0, xU.h)(gU, null === (aU = (0, GU.b)(FU).meshMetadata.heldItemPositionParams) || void 0 === aU ? void 0 : aU.itemOffset, pU);
          const NU = EU.b * pU.Qo.y,
            AU = pU.usesQuaternion ? pU.quaternion : nU.Quaternion.FromEulerVector(pU.rotation),
            oU = new dU.c(`${uU.name}Hand`, rU().de);
          oU.position.XM((0, LU.c)(pU.position, AU, NU, gU.heldModelOffsetY())), oU.rotationQuaternion = AU, oU.Qo.set(pU.Qo.x, NU, pU.Qo.z), uU.clone(`${uU.name}Held`, oU).QG(!0);
          const WU = (0, qU.i)().Io.ZY;
          WU.attachTransformNode(oU, tU, WU.getNamedNode(tU, "ArmRightMesh"))
        }(JU, IU, aU, ZU), MU.set(ZU, "aOpacity", 1);
        const fU = null !== (FU = (0, GU.b)(aU).meshMetadata.lifeformTypeForModelOverride) && void 0 !== FU ? FU : aU;
        jU = new KU.AnimatorState, jU.thinInstMgr = MU, jU.rY = ZU, jU.sgU = MU.rgU(ZU, 0), jU.modelLifeformType = fU, jU.nodeNameAliases = null !== (tU = null === (sU = (0, oU.e)(fU)) || void 0 === sU ? void 0 : sU.nodeNameAliases) && void 0 !== tU ? tU : null, jU.startAnimation(pU, WU.d.Movement)
      })).catch((UU => {
        console.error(`Mob preview: could not load ${aU}`, UU)
      })), () => {
        SU = !0, MU.onBeforeRenderObservable.remove(XU), null !== ZU && (0, qU.i)().Io.ZY.delete(ZU)
      }
    }

    function XU(UU, uU) {
      return MU({
        mobType: "NPC",
        variation: null,
        animation: UU.animation
      }, UU, uU)
    }

    function RU(UU) {
      let {
        mobType: uU,
        variation: FU,
        metaInfo: tU,
        tamed: aU
      } = UU, gU = !1, pU = null, nU = 0;
      const NU = (0, qU.i)(),
        dU = NU.Io.ZY,
        AU = UU => {
          nU += SU * (UU / 1e3) % (2 * Math.PI), dU.setRotationEulerY(pU, nU)
        };
      return IU(uU).then((UU => {
        if (gU) return;
        pU = (0, eU.j)(uU, JU, !0, !0), dU.setPosition(pU, 0, -JU, 0), UU.meshApi.updateVariation(pU, uU, FU);
        const nU = {
          wool: "Sheared" !== tU,
          saddle: "Saddled" === tU,
          antlers: "Antlers" === tU,
          collar: aU
        };
        for (const [uU, FU] of Object.entries(nU)) dU.hasGroup(pU, uU) && UU.meshApi.setMeshGroupVisibility(pU, uU, FU);
        dU.set(pU, "aOpacity", 1), NU.on("renderTickBegin", AU)
      })).catch((UU => {
        console.error(`Pet preview: could not load ${uU}`, UU)
      })), () => {
        gU = !0, NU.off("renderTickBegin", AU), null !== pU && dU.delete(pU)
      }
    }
    class fU {
      constructor(UU, uU) {
        this.place = uU, this.remove = null;
        const {
          engine: FU,
          de: tU,
          canvas: aU
        } = rU();
        UU.appendChild(aU), FU.resize(), FU.runRenderLoop((() => {
          tU.render()
        }))
      }
      show(UU) {
        var uU;
        null === (uU = this.remove) || void 0 === uU || uU.call(this), this.remove = this.place(UU)
      }
      resize(UU, uU) {
        const {
          engine: FU,
          canvas: tU
        } = rU();
        tU.width = UU, tU.height = uU, FU.resize()
      }
      close() {
        var UU;
        rU().engine.stopRenderLoop(), null === (UU = this.remove) || void 0 === UU || UU.call(this), this.remove = null
      }
    }
    class lU {
      constructor(UU) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new fU(UU, (() => () => {}))
      }
      show(UU) {
        UU.figures !== this.view.figures && this.preload(UU.figures), this.view = UU, this.place()
      }
      resize(UU, uU) {
        this.preview.resize(UU, uU), this.aspect = UU / uU, this.place()
      }
      close() {
        this.preview.close();
        for (const UU of this.placed) null === UU || void 0 === UU || UU.remove();
        this.placed = []
      }
      preload(UU) {
        const uU = () => {};
        IU("NPC").catch(uU);
        for (const {
            Fy: FU,
            cosmetics: tU
          }
          of UU) null !== FU && kU(FU).catch(uU), sU(rU().de, tU).catch(uU)
      }
      place() {
        const {
          figures: UU,
          shown: uU
        } = this.view, FU = UU.map(((FU, tU) => {
          var aU;
          const gU = null !== (aU = this.placed[tU]) && void 0 !== aU ? aU : null;
          if (!uU[tU]) return null === gU || void 0 === gU || gU.remove(), null;
          const pU = (nU = (tU + .5) / UU.length, NU = this.aspect, (.5 - nU) * BU() * NU);
          var nU, NU;
          return null !== gU && gU.figure === FU && gU.x === pU ? gU : (null === gU || void 0 === gU || gU.remove(), {
            figure: FU,
            x: pU,
            remove: XU(FU, pU)
          })
        }));
        for (const tU of this.placed.slice(UU.length)) null === tU || void 0 === tU || tU.remove();
        this.placed = FU
      }
    }

    function OU(UU) {
      return new fU(UU, MU)
    }

    function TU(UU) {
      return new lU(UU)
    }

    function HU(UU) {
      return new fU(UU, RU)
    }
  },
  42171: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => WU
    });
    var tU = FU(40523),
      aU = FU(40642),
      gU = FU(40632),
      pU = FU(40546),
      nU = FU(40530);

    function NU(UU) {
      return `\n\t\t\t\t${(0,nU.w)(UU,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, nU.A)(UU, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, nU.A)(UU, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, nU.o)(UU, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function dU(UU, uU) {
      let FU = (0, nU.zb)(UU, "skele" + (uU - 1));
      for (let aU = uU - 2; aU >= 0; aU--) FU = (0, nU.rb)(UU, `boneIdx == ${aU}`, (0, nU.zb)(UU, `skele${aU}`), FU);
      const tU = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,nU.A)(UU,"int","boneIdx",(0,nU.ub)(UU,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,nU.A)(UU,"vec3","bone",FU)}\n\t\t\t\t${(0,nU.A)(UU,"vec2","pivot",(0,nU.o)(UU,"vec2","0.0",`${(0,nU.Fb)(UU,"position")}.z`))}\n\t\t\t\t${(0,nU.$)(UU)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${tU}));`:`positionUpdated.yz += ${tU};`}\n\t\t`
    }

    function AU(UU) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,nU.o)(UU,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const oU = {
        x: 0,
        y: 0,
        z: 0,
        Ao(UU, uU) {
          return this.x = UU[uU], this.y = UU[uU + 1], this.z = UU[uU + 2], this
        }
      },
      WU = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (UU, uU) => ({
          ...(0, tU.c)("CAPE"),
          BLOXD_CAPE_BONES: `${UU}`,
          BLOXD_CAPE_MAX_Y: (0, aU.ub)(uU)
        }),
        getUniforms(UU) {
          return (0, gU.c)(function(UU) {
            const uU = [];
            for (let FU = 0; FU < UU; FU++) uU.push({
              name: `skele${FU}`,
              type: "highp vec3"
            });
            return uU
          }(this.skeleLen), "vertex", UU)
        },
        bind(UU) {
          for (let uU = 0; uU < this.skeleLen; uU++) UU.updateVector3(`skele${uU}`, oU.Ao(this.skele, 3 * uU))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(UU, uU) {
          return "vertex" !== UU ? null : {
            CUSTOM_VERTEX_DEFINITIONS: NU(uU),
            CUSTOM_VERTEX_UPDATE_POSITION: dU(uU, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: AU(uU)
          }
        }
      };
    (0, pU.k)(WU)
  },
  42059: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => AU,
      i: () => oU
    });
    var tU = FU(40523),
      aU = FU(40632),
      gU = FU(40530),
      pU = FU(40546);
    const nU = "bloxdTextLodBias",
      NU = [{
        name: nU,
        type: "float"
      }],
      dU = "bloxdTextSample",
      AU = {
        planes: -.5,
        boards: -.5
      },
      oU = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, tU.c)("TEXT_SAMPLER"),
        getUniforms: UU => (0, aU.c)(NU, "fragment", UU),
        bind(UU) {
          UU.updateFloat(nU, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(UU, uU) {
          if ("fragment" !== UU) return null;
          const FU = (0, gU.F)(uU, `vec4 ${dU}(sampler2D s, vec2 uv, float bias)`, `fn ${dU}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            tU = (0, gU.F)(uU, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            aU = `${(0,gU.T)(uU,"vDiffuseUV")} + uvOffset`,
            pU = (0, gU.F)(uU, `${dU}(diffuseSampler, ${aU}, ${(0,gU.zb)(uU,nU)})`, `${dU}(diffuseSampler, diffuseSamplerSampler, ${aU}, ${(0,gU.zb)(uU,nU)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${FU} {\n\t\t\t\t\t${(0,gU.A)(uU,"vec4","texel",tU)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,gU.o)(uU,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,gU.o)(uU,"vec3","0.0")}, ${(0,gU.o)(uU,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, gU.B)(uU)]: `baseColor = ${pU};`
          }
        }
      };
    (0, pU.k)(oU)
  },
  44887: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      CapeMaterialPlugin: () => vU,
      HueTintMaterialPlugin: () => iU,
      LifeformMaterialPlugin: () => sU,
      OverlayMaterialPlugin: () => GU
    });
    var tU = FU(44891),
      aU = FU(41355);
    class gU extends((0, tU.e)(aU.e)) {}(0, tU.g)(aU.e, gU);
    var pU = FU(40637);
    class nU extends((0, tU.e)(pU.g)) {}(0, tU.g)(pU.g, nU);
    var NU = FU(41168);
    class dU extends((0, tU.e)(NU.d)) {}(0, tU.g)(NU.d, dU);
    var AU = FU(40655),
      oU = FU(44034),
      WU = FU(40652);
    class KU extends((0, tU.e)(WU.g)) {
      constructor(UU, uU, FU) {
        super(UU, uU, FU), (0, AU.f)(UU)
      }
      dispose(UU) {
        (0, AU.i)(this._material), super.dispose(UU)
      }
    }(0, tU.g)(WU.g, KU), (0, WU.k)({
      disableUnusedSpecularTerm: tU.d,
      isLightingDisabled: UU => UU instanceof oU.StandardMaterial && UU.disableLighting
    });
    var xU = FU(42059);
    class LU extends((0, tU.e)(xU.i)) {}(0, tU.g)(xU.i, LU);
    var eU = FU(42171),
      bU = FU(40520),
      qU = FU(41471),
      CU = FU(40646);
    class vU extends((0, tU.e)(eU.e)) {}(0, tU.g)(eU.e, vU);
    class iU extends((0, tU.e)(bU.c)) {}(0, tU.g)(bU.c, iU);
    class sU extends((0, tU.e)(qU.i)) {}(0, tU.g)(qU.i, sU);
    class GU extends((0, tU.e)(CU.b)) {}(0, tU.g)(CU.b, GU)
  },
  10871: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      h: () => pU,
      k: () => nU,
      l: () => NU
    });
    var tU = FU(25);
    const aU = "touchSprintChanged";
    let gU = !0;

    function pU() {
      return gU
    }

    function nU(UU) {
      UU !== gU && (gU = UU, tU.h.ao(aU, UU))
    }

    function NU(UU, uU) {
      return null !== UU && null !== uU && UU > uU
    }
  },
  44891: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => RU,
      e: () => CU,
      g: () => wU
    });
    var tU = FU(44034),
      aU = FU(44893),
      gU = FU(44929),
      pU = FU(44895),
      nU = FU(41143),
      NU = FU(41146),
      dU = FU(41151),
      AU = FU(41154),
      oU = FU(40618),
      WU = FU(40574),
      KU = FU(40577),
      xU = FU(44897),
      LU = FU(40546),
      eU = FU(40563),
      bU = FU(40530);

    function qU(UU, uU) {
      return Object.assign((function(UU, FU, tU, aU) {
        return uU(this.featureState, UU, FU, tU, aU)
      }), {
        eo: UU
      })
    }

    function CU(UU) {
      const uU = class extends xU.b {
          constructor(uU, FU) {
            const tU = (0, eU.jb)(uU),
              aU = tU && (0, eU.y)(tU, UU.name);
            for (var gU = arguments.length, pU = new Array(gU > 2 ? gU - 2 : 0), nU = 2; nU < gU; nU++) pU[nU - 2] = arguments[nU];
            super(uU, UU.name, UU.priority, aU ? aU.defines : UU.defines(...pU), !1), this.featureState = void 0, this.featureState = FU, this._pluginManager._addPlugin(this), this._enable(!0), (0, eU.B)(this._material, UU, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return UU.className
          }
          isCompatible(UU) {
            return UU === bU.c.GLSL || UU === bU.c.WGSL
          }
        },
        FU = (0, LU.f)(UU);
      for (const [tU, aU] of Object.entries(LU.b)) {
        const gU = UU[tU];
        if (gU) {
          const UU = FU[tU];
          Object.defineProperty(uU.prototype, aU, {
            value: qU(gU, UU),
            writable: !0,
            configurable: !0
          })
        }
      }
      return uU
    }
    class vU extends(CU(nU.c)) {}
    var iU = FU(43605),
      sU = FU(44903),
      GU = FU(44905);

    function PU(UU, uU, FU) {
      return (0, GU.d)(FU, uU.urls, (() => async function(UU, uU, FU) {
        const {
          width: tU
        } = UU[0].getSize(), aU = UU.map(((UU, FU) => {
          var aU;
          const gU = Math.round(UU.getSize().height / tU),
            pU = null === uU || void 0 === uU ? void 0 : uU[FU];
          return {
            pixels: pU && pU.byteLength === tU * tU * gU * 4 ? pU : null !== (aU = hU.get(UU.getInternalTexture())) && void 0 !== aU ? aU : UU._readPixelsSync(),
            layers: gU
          }
        })), gU = Math.min(FU.uL().getCaps().texture2DArrayMaxLayerCount, 256), nU = (0, GU.c)(aU, tU, gU).map((UU => {
          let {
            pixels: uU,
            layers: aU
          } = UU;
          return {
            atlas: new sU.b(uU, tU, tU, aU, iU.d.TEXTUREFORMAT_RGBA, FU, !0, !1, pU.b.NEAREST_NEAREST_MIPLINEAR),
            layers: aU
          }
        }));
        return UU.forEach(((UU, uU) => {
          const tU = UU.getInternalTexture();
          hU.has(tU) || (! function(UU, uU) {
            const FU = uU.createRawTexture(new Uint8Array(4), 1, 1, iU.d.TEXTUREFORMAT_RGBA, !1, !1, pU.b.NEAREST_SAMPLINGMODE);
            UU._hardwareTexture.release(), uU.unbindAllTextures(), FU._swapAndDie(UU, !1)
          }(tU, FU.uL()), hU.set(tU, aU[uU].pixels))
        })), nU
      }(UU, uU.pixels, FU)))
    }
    const hU = new WeakMap;
    var EU = FU(41163);
    class yU extends(CU(NU.j)) {
      constructor(UU, uU) {
        super(UU, uU), this.loaded = new Set, this.mirrors = void 0, this.mirrors = uU.textures.map((UU => UU.mirror)), uU.useWebGL2 && !uU.imagesPerAtlas.length && uU.textureAtlases.splice(0, uU.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((UU, uU) => {
          UU.onLoadObservable.add((UU => {
            this.setTextureArrayData(UU, uU).catch((UU => {
              console.error(`Failed to build the texture arrays, at atlas ${uU}`, UU)
            }))
          }))
        })), (0, EU.n)(uU, UU.shaderLanguage)
      }
      async setTextureArrayData(UU, uU) {
        const FU = this.featureState,
          {
            width: tU,
            height: aU
          } = UU.getSize(),
          gU = this._material.shaderLanguage;
        if (!FU.useWebGL2) return void(0, EU.i)(this._material, FU, uU, tU, Math.round(aU / tU), gU);
        if (this.loaded.add(uU), this.loaded.size < this.mirrors.length) return;
        const pU = await PU(this.mirrors, FU.sources, this._material.vY());
        (0, EU.e)(this._material, FU, pU, tU, gU)
      }
    }
    var cU = FU(44914),
      zU = FU(44078),
      JU = FU(40392),
      SU = FU(44921),
      ZU = FU(44188),
      jU = FU(44068),
      QU = FU(44877),
      rU = FU(40824),
      IU = FU(44923);
    class kU extends cU.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const BU = {
      Mesh: SU.b,
      TransformNode: QU.c,
      po: cU.e,
      VertexBuffer: cU.h,
      BoundingInfo: zU.e,
      tL: JU.tL,
      ArenaBuffer: kU,
      SubMesh: jU.e,
      VertexData: ZU.e,
      MirroredGeometry: IU.e,
      meshFromArrays: IU.f,
      plainMeshFromArrays: IU.i
    };
    (0, rU.f)(BU);
    var MU = FU(40655);
    class XU extends(CU(AU.f)) {
      constructor(UU, uU) {
        if (super(UU, uU), UU instanceof tU.StandardMaterial && uU.dirLightCount > 0) {
          const uU = UU,
            FU = uU._blockDirtyMechanism;
          uU._blockDirtyMechanism = !0, UU.disableLighting = !0, uU._blockDirtyMechanism = FU;
          const tU = (0, eU.jb)(UU);
          tU && (tU.disableLighting = !0, (0, eU.hb)(tU))
        }(0, MU.f)(UU)
      }
      dispose(UU) {
        (0, MU.i)(this._material), super.dispose(UU)
      }
    }

    function RU(UU, uU) {
      if (!(uU instanceof tU.StandardMaterial) || uU.specularTexture) return;
      const {
        r: FU,
        g: aU,
        b: gU
      } = uU.specularColor;
      0 === FU && 0 === aU && 0 === gU && (UU.SPECULARTERM = !1)
    }(0, AU.e)({
      disableUnusedSpecularTerm: RU
    });
    var fU = FU(40584),
      lU = FU(40830);
    const OU = new RegExp(`^#define ${dU.c}\\s*$`, "m");
    class TU extends(CU(dU.h)) {
      constructor(UU, uU) {
        super(UU, uU), this.Rx = !1, uU.ditherOnlyWhileFading && (lU.g.add(UU), this.prewarmDitherTwins(UU))
      }
      prewarmDitherTwins(UU) {
        const uU = new WeakSet;
        UU.onEffectCreatedObservable.add((FU => {
          let {
            effect: tU,
            subMesh: aU
          } = FU;
          if (this.featureState.prewarmingDither || uU.has(tU)) return;
          uU.add(tU);
          const gU = null === aU || void 0 === aU ? void 0 : aU.getMesh();
          gU && !OU.test(tU.defines) && UU.vY().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(gU) || uU.delete(tU)
          }))
        }))
      }
      prewarmDither(UU) {
        if (this.Rx || UU.uZ()) return !1;
        const uU = new jU.e(0, 0, 0, 0, 0, UU, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(UU, uU)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== uU.effect
      }
      dispose(UU) {
        this.Rx = !0, super.dispose(UU)
      }
    }
    class HU extends(CU(oU.c)) {}
    const mU = new Map;

    function wU(UU, uU) {
      mU.set(UU, uU)
    }
    wU(nU.c, vU), wU(NU.j, yU), wU(dU.h, TU), wU(AU.f, XU), wU(oU.c, HU), (0, WU.b)({
      create: (UU, uU) => {
        const FU = new tU.StandardMaterial(UU.name, uU);
        return (0, fU.n)(UU, FU), FU.detailMap._pluginDefineNames
      },
      write: (UU, uU, FU) => {
        (0, fU.O)(UU.mirror, uU, FU)
      },
      addFeature: (UU, uU, FU) => {
        const tU = mU.get(uU.feature);
        if (!tU) throw new Error(`${uU.feature.name} has no plugin class (registerPluginClass)`);
        new tU(UU.mirror, uU.state, ...FU)
      },
      texture: (UU, uU, FU) => {
        let {
          url: tU,
          noMipmap: aU,
          invertY: gU,
          samplingMode: nU,
          data: NU,
          sets: dU
        } = FU;
        if (!NU) {
          const FU = new pU.b(tU, uU, aU, gU, nU);
          return Object.assign(FU, dU), void(0, KU.N)(UU, FU)
        }
        const AU = {},
          oU = new Promise(((UU, uU) => {
            AU.onLoad = UU, AU.onError = (UU, FU) => {
              uU(new Error(`${NU.context}: ${(null===FU||void 0===FU?void 0:FU.message)||UU||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: WU,
            bytes: xU,
            label: LU
          } = NU,
          eU = {
            noMipmap: aU,
            invertY: !1,
            samplingMode: nU,
            ...AU,
            mimeType: WU,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          bU = new pU.b(null, uU, eU);
        fU.o.set(bU, oU), Object.assign(bU, dU), bU.updateURL(tU, xU);
        const qU = bU.getInternalTexture();
        qU && (qU.label = LU), UU.uvSet = bU.coordinatesIndex, UU.matrix.set((0, fU.L)(bU)), (0, KU.N)(UU, bU)
      },
      cube: (UU, uU, FU) => {
        let {
          rootUrl: tU,
          files: gU,
          noMipmap: nU,
          luminance: NU
        } = FU;
        const {
          samplingMode: dU
        } = UU.sampler, AU = dU === (0, KU.D)(nU) ? null : () => {
          (0, fU.I)(oU, dU)
        }, oU = new aU.b(tU, uU, null, nU, gU, AU, null, (0, KU.B)(NU));
        oU.coordinatesMode = pU.b.SKYBOX_MODE, (0, KU.N)(UU, oU)
      },
      canvas: (UU, uU, FU) => {
        let {
          width: tU,
          height: aU,
          mipmaps: nU,
          samplingMode: NU,
          hasAlpha: dU = !1,
          wrap: AU = pU.b.CLAMP_ADDRESSMODE
        } = FU;
        const oU = new gU.d(uU, {
          width: tU,
          height: aU
        }, UU, nU, NU);
        oU.hasAlpha = dU, oU.wrapU = AU, oU.wrapV = AU;
        const WU = (0, fU.v)(oU);
        return (0, fU.z)(WU, oU), WU
      }
    })
  },
  44923: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => AU,
      f: () => oU,
      i: () => WU
    });
    var tU = FU(44914),
      aU = FU(43825),
      gU = FU(44078),
      pU = FU(44194),
      nU = FU(44921),
      NU = FU(44188),
      dU = FU(40704);
    class AU extends pU.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (UU, uU) => {
          this.releaseUnlessInstanced(uU)
        }, this.onLinked = null
      }
      link(UU) {
        var uU;
        (0, dU.m)(UU), this.model = UU, null === (uU = this.onLinked) || void 0 === uU || uU.call(this, UU)
      }
      relink() {
        this.release();
        const UU = [];
        for (const aU of Object.values(this._vertexBuffers))
          if (!aU.getIsInstanced()) {
            const {
              byteOffset: uU,
              byteStride: FU,
              type: tU,
              normalized: gU
            } = aU;
            UU.push({
              kind: aU.getKind(),
              data: aU.getData(),
              offset: uU,
              stride: FU,
              components: aU.getSize(),
              glType: tU,
              isNormalized: gU
            })
          } const uU = this._indices.length ? this._indices : null,
          {
            minimum: FU,
            maximum: tU
          } = this.extend;
        this.link(new dU.f(UU, uU, this.getTotalVertices(), new Float64Array(FU.opU()), new Float64Array(tU.opU())))
      }
      copy(UU) {
        if (!this.model) return super.copy(UU);
        const uU = new AU(UU, this.vY()),
          FU = this.WpU(void 0, !0);
        FU && uU.setIndices(FU);
        let pU = !1;
        for (const gU in this._vertexBuffers) {
          const UU = this._vertexBuffers[gU],
            FU = UU.getData();
          if (!FU) continue;
          const nU = UU.getSize(),
            {
              type: NU,
              byteOffset: dU,
              byteStride: AU,
              normalized: oU
            } = UU;
          pU ||= UU.isUpdatable();
          const WU = UU.getIsInstanced() ? (FU instanceof Array ? 4 * FU.length : FU.byteLength) / AU : this.getTotalVertices(),
            KU = (0, aU.x)(FU, nU, NU, dU, AU, WU, !0),
            xU = {
              updatable: UU.isUpdatable(),
              stride: nU,
              type: NU,
              normalized: oU,
              takeBufferOwnership: !0,
              instanced: UU.getIsInstanced()
            };
          uU.setVerticesBuffer(new tU.h(this.uL(), KU, gU, xU), WU)
        }
        return uU._updatable = pU, uU._boundingInfo = new gU.e(this.extend.minimum, this.extend.maximum), uU.relink(), uU
      }
      static mergeMeshes(UU, uU, FU, tU, aU, gU) {
        const NU = UU[0].vY(),
          dU = new nU.b(UU[0].name + "_merged", NU),
          oU = new AU(pU.b.RandomId(), NU, void 0, !1, dU);
        try {
          if (!nU.b.MergeMeshes(UU, uU, FU, dU, aU, gU)) return dU.dispose(), null
        } catch (WU) {
          throw dU.dispose(), WU
        }
        return oU.relink(), dU
      }
      removeVerticesData(UU) {
        this.releaseUnlessInstanced(UU), super.removeVerticesData(UU)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(UU) {
        var uU;
        UU && null !== (uU = this.getVertexBuffer(UU)) && void 0 !== uU && uU.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, dU.v)(this.model), this.model = null)
      }
    }

    function oU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new nU.b(UU, FU);
      const aU = (0, dU.l)(uU),
        {
          positions: gU,
          normals: oU,
          uvs: WU,
          indices: KU,
          named: xU = {}
        } = uU,
        LU = new NU.e;
      LU.positions = gU, LU.normals = null !== oU && void 0 !== oU ? oU : null, LU.uvs = null !== WU && void 0 !== WU ? WU : null, LU.indices = KU;
      const eU = new AU(pU.b.RandomId(), FU, LU, !1, tU);
      for (const {
          kind: pU,
          components: nU
        }
        of aU.vertexAttributes) pU in xU && tU.setVerticesData(pU, xU[pU], !1, nU);
      return eU.link(aU), tU
    }

    function WU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const aU = new nU.b(UU, FU),
        {
          positions: gU,
          normals: pU,
          uvs: dU,
          indices: AU
        } = uU;
      return Object.assign(new NU.e, {
        positions: gU,
        normals: pU,
        uvs: dU,
        indices: AU
      }).applyToMesh(aU, tU), aU
    }
  },
  44905: (UU, uU, FU) => {
    function tU(UU, uU, FU) {
      const tU = uU * uU * 4,
        aU = UU[0].layers,
        gU = aU * (UU.length - 1) + UU[UU.length - 1].layers,
        pU = new Uint8Array(gU * tU);
      UU.forEach(((uU, FU) => {
        const gU = FU + 1 < UU.length ? Math.min(uU.layers, aU) : uU.layers;
        pU.set(new Uint8Array(uU.pixels.buffer, uU.pixels.byteOffset, gU * tU), FU * aU * tU)
      }));
      const nU = Math.max(1, Math.min(gU, FU || gU));
      if (nU === gU) return [{
        pixels: pU,
        layers: gU
      }];
      const NU = [];
      for (let dU = 0; dU < gU; dU += nU) {
        const UU = Math.min(gU, dU + nU);
        NU.push({
          pixels: pU.slice(dU * tU, UU * tU),
          layers: UU - dU
        })
      }
      return NU
    }
    FU.d(uU, {
      c: () => tU,
      d: () => gU
    });
    const aU = new WeakMap;

    function gU(UU, uU, FU) {
      var tU, gU;
      const pU = null !== (tU = aU.get(UU)) && void 0 !== tU ? tU : new Map;
      aU.set(UU, pU);
      const nU = null !== (gU = pU.get(uU[0])) && void 0 !== gU ? gU : [];
      pU.set(uU[0], nU);
      const NU = nU.find((UU => UU.urls.length === uU.length && UU.urls.every(((UU, FU) => UU === uU[FU]))));
      if (NU) return NU.built;
      const dU = {
        urls: [...uU],
        built: FU()
      };
      return nU.push(dU), dU.built.catch((() => {
        nU.splice(nU.indexOf(dU), 1)
      })), dU.built
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);