export const id = 192;
export const ids = [192];
export const modules = {
  45632: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => pP,
      g: () => jP,
      j: () => yP,
      n: () => vP,
      q: () => zP
    });
    var AP = RP(433),
      fP = RP(2951),
      sP = RP(151),
      SP = RP(40965),
      GP = RP(41201),
      lP = RP(41055),
      wP = RP(41431);
    class IP {
      constructor(PP, JP) {
        this.pose = PP, this.nodes = void 0, this.nodes = PP.boneNames.map((PP => JP.get(PP)))
      }
      get lengthSeconds() {
        return this.pose.clip.lengthSeconds
      }
      write(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.pose.pose(PP, JP), (0, wP.p)(this.pose, this.nodes)
      }
    }

    function gP(PP) {
      PP.unfreezeWorldMatrix();
      for (const JP of PP.getChildren()) gP(JP)
    }
    async function jP(PP, JP, RP, AP) {
      let {
        keepTransforms: fP,
        backFaceCulling: sP
      } = AP;
      const SP = await (0, lP.m)(JP, PP),
        GP = (0, lP.i)(null !== RP && void 0 !== RP ? RP : JP, PP, void 0, sP);
      (0, lP.q)(SP, GP, {
        keepTransforms: fP,
        backFaceCulling: sP,
        onProcessedMesh: JP => {
          PP.JGP(JP, !1), JP.isVisible = !1
        }
      });
      for (const lP of SP.rootNodes) gP(lP);
      return SP
    }

    function vP(PP, JP) {
      for (const RP of [PP, ...PP.getChildMeshes()]) "isVisible" in RP && (RP.isVisible = JP)
    }

    function yP(PP) {
      const JP = new Map;
      for (const RP of PP.getNodes()) JP.set(RP.name, RP);
      return JP
    }

    function zP(PP, JP, RP, AP) {
      vP(PP, !0), (0, lP.u)(PP, JP.overlayColour), RP.attachTransformNode(PP, AP, RP.getNamedNode(AP, JP.destNode))
    }
    class pP {
      constructor(PP, JP, RP) {
        this.Rp = PP, this.thinInstMgr = JP, this.WU = RP, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(PP) {
        const {
          modelGlb: JP,
          texture: RP,
          animation: AP
        } = PP, fP = (0, lP.l)(JP, RP);
        return fP in this.modelCache || (this.modelCache[fP] = (async () => {
          try {
            const fP = yP(await jP(this.Rp, JP, RP, (0, GP.e)(PP))),
              sP = void 0 === AP ? null : (0, wP.j)(AP, (PP => {
                const JP = fP.get(PP);
                return JP ? (0, wP.g)(JP) : null
              }));
            return {
              nodesByName: fP,
              bones: null === sP ? null : new IP(sP, fP)
            }
          } catch (sP) {
            throw delete this.modelCache[fP], console.error(`Failed to load preview attachment ${fP}:`, sP), sP
          }
        })()), this.modelCache[fP]
      }
      async update(PP, JP) {
        var RP;
        const {
          thinInstMgr: sP,
          WU: SP
        } = this;
        this.cosmeticNames[PP] = JP;
        const GP = this.attachmentsByType[PP];
        if (GP)
          for (const {
              mesh: fP,
              destNode: wP,
              bones: IP,
              walkPosed: gP
            }
            of GP) {
            null !== IP && (0, AP.tb)(this.shownBones, IP), null === gP || void 0 === gP || gP.write(0, 0), vP(fP, !1);
            const PP = sP.getNamedNode(SP, wP);
            sP.detachTransformNodeIfFound(fP, SP, PP)
          }
        this.attachmentsByType[PP] = [];
        const lP = (0, fP.j)(PP, JP);
        if (null !== lP && void 0 !== lP && null !== (RP = lP.attachments) && void 0 !== RP && RP.length)
          for (const AP of lP.attachments) {
            let RP;
            try {
              RP = await this.loadModel(AP)
            } catch {
              continue
            }
            if (this.cosmeticNames[PP] !== JP) return;
            const fP = RP.nodesByName.get(AP.modelNode);
            fP ? (zP(fP, AP, sP, SP), this.attachmentsByType[PP].push({
              mesh: fP,
              modelGlb: AP.modelGlb,
              destNode: AP.destNode,
              nodesByName: RP.nodesByName,
              bones: RP.bones,
              walkBones: new Map,
              walkPosed: null
            }), null !== RP.bones && this.shownBones.push(RP.bones)) : console.error(`Preview attachment node ${AP.modelNode} not found in ${AP.modelGlb}`)
          }
      }
      writeWalk(PP, JP, RP) {
        for (const AP in this.attachmentsByType)
          for (const fP of this.attachmentsByType[AP]) {
            const AP = null === fP.bones ? (0, sP.b)(PP.attachmentClips, fP.modelGlb) : void 0,
              SP = void 0 === AP ? null : xP(fP, AP);
            null !== SP && (SP.write(JP * SP.lengthSeconds, RP), fP.walkPosed = 0 === RP ? null : SP)
          }
      }
      writePoses(PP) {
        for (const JP of this.shownBones) JP.write(PP)
      }
    }

    function xP(PP, JP) {
      let RP = PP.walkBones.get(JP);
      if (void 0 === RP) {
        const {
          nodesByName: AP
        } = PP, fP = (0, wP.j)(JP, (PP => {
          const JP = AP.get(PP);
          return JP ? (JP.rotationQuaternion ??= SP.Quaternion.FromEulerVector(JP.rotation), (0, wP.g)(JP)) : null
        }));
        RP = null === fP ? null : new IP(fP, AP), PP.walkBones.set(JP, RP)
      }
      return RP
    }
  },
  45590: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      openMobLineupPreview: () => UP,
      openMobPreview: () => MP,
      openPetPreview: () => tP
    });
    var AP = RP(44379),
      fP = RP(44638),
      sP = RP(45597),
      SP = RP(41084),
      GP = RP(40965),
      lP = RP(44799),
      wP = RP(45623),
      IP = RP(42399),
      gP = RP(41050),
      jP = RP(41029),
      vP = RP(40959),
      yP = RP(42313),
      zP = RP(42305),
      pP = RP(42042),
      xP = RP(41201),
      LP = RP(41055),
      HP = RP(3016),
      ZP = RP(45632),
      nP = RP(2951);
    const DP = new Map;

    function TP(PP, JP) {
      const RP = function(PP) {
        return PP.flatMap((PP => {
          var JP;
          let [RP, AP] = PP;
          const fP = void 0 === AP || null === (JP = (0, nP.j)(RP, AP)) || void 0 === JP ? void 0 : JP.attachments;
          return null !== fP && void 0 !== fP ? fP : []
        }))
      }(JP).map((JP => function(PP, JP) {
        const {
          modelGlb: RP,
          texture: AP
        } = JP, fP = (0, xP.e)(JP), sP = `${(0,LP.l)(RP,AP)}|${fP.keepTransforms}`;
        let SP = DP.get(sP);
        return SP || (SP = (0, ZP.g)(PP, RP, AP, fP).then(ZP.j, (PP => {
          throw DP.delete(sP), PP
        })), DP.set(sP, SP)), SP
      }(PP, JP).then((PP => ({
        attachment: JP,
        nodes: PP
      })), (PP => (console.error(`Mob preview: could not load ${JP.modelGlb}`, PP), null)))));
      return Promise.all(RP).then((PP => PP.filter((PP => null !== PP))))
    }
    var hP = RP(42087),
      aP = RP(42059),
      YP = RP(41725),
      iP = RP(41528);
    RP(45641), RP(45029), RP(45644);
    const WP = 22,
      mP = 13,
      OP = Math.PI - Math.PI / 16,
      rP = 6,
      XP = Math.PI / 4;
    let oP = null;
    const NP = {},
      cP = new Map;

    function FP() {
      if (null !== oP) return oP;
      const PP = document.createElement("canvas");
      PP.classList.add("MobPreviewCanvas");
      const JP = new AP.c(PP, !0, {
        preserveDrawingBuffer: !0
      });
      JP.RGP = (0, HP.h)().og.engine.RGP;
      const RP = new fP.b(JP);
      RP.clearColor = new SP.c(0, 0, 0, 0), RP.ambientColor = new SP.Color3(1, 1, 1);
      const wP = new sP.e("vx", Math.PI / 2, Math.PI / 2, WP, GP.Cy.Zero(), RP),
        IP = new lP.c("light", new GP.Cy(-.1, 1, -.3), RP);
      return IP.diffuse = new SP.Color3(1, 1, 1), IP.specular = new SP.Color3(1, 1, 1), IP.groundColor = new SP.Color3(.5, .5, .5), oP = {
        engine: JP,
        Rp: RP,
        canvas: PP,
        camera: wP
      }, oP
    }

    function kP(PP) {
      return NP[PP] ??= (0, pP.u)(PP, FP().Rp, !0).catch((JP => {
        throw delete NP[PP], JP
      })), NP[PP]
    }

    function qP(PP) {
      let JP = cP.get(PP);
      return JP || (JP = YP.x[PP].loadModel(FP().Rp, !1).then((PP => (PP.lD(!1), PP)), (JP => {
        throw cP.delete(PP), JP
      })), cP.set(PP, JP)), JP
    }

    function eP() {
      return 2 * WP * Math.tan(FP().camera.fov / 2)
    }

    function dP(PP) {
      var JP, RP, AP;
      let {
        mobType: fP,
        variation: sP,
        animation: SP
      } = PP, lP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, xP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const nP = null !== (JP = null === lP || void 0 === lP ? void 0 : lP.size) && void 0 !== JP ? JP : 1,
        DP = null !== (RP = null === lP || void 0 === lP ? void 0 : lP.cosmetics) && void 0 !== RP ? RP : [],
        WP = null !== (AP = null === lP || void 0 === lP ? void 0 : lP.XT) && void 0 !== AP ? AP : null;
      let rP = !1,
        XP = null,
        oP = null;
      const {
        engine: NP,
        Rp: cP
      } = FP(), dP = cP.onBeforeRenderObservable.add((() => {
        var PP;
        null === (PP = oP) || void 0 === PP || PP.render(NP.getDeltaTime())
      })), KP = null === WP ? null : qP(WP).catch((PP => (console.error(`Mob preview: could not load ${WP}`, PP), null)));
      return Promise.all([kP(fP), KP, TP(FP().Rp, DP)]).then((PP => {
        var JP, RP, AP, TP;
        let [NP, cP, kP] = PP;
        if (rP) return;
        const qP = (0, HP.h)().og.aU,
          {
            hitBoxDimensions: dP
          } = (0, IP.g)(fP),
          KP = mP / Math.max(dP.height, dP.width);
        if (XP = (0, pP.h)(fP, KP * nP, !0, !0), qP.setPosition(XP, xP, -dP.height * KP / 2 + (null !== (JP = null === lP || void 0 === lP ? void 0 : lP.lift) && void 0 !== JP ? JP : 0) * eP(), 0), qP.setRotationEulerY(XP, OP), NP.meshApi instanceof aP.e && DP.length > 0) {
          for (const [PP, JP] of DP) NP.meshApi.updatePlayerCosmetic(null, XP, PP, JP, !0);
          ! function(PP, JP) {
            const RP = (0, HP.h)().og.aU;
            for (const {
                attachment: sP,
                nodes: SP
              }
              of PP) {
              const PP = SP.get(sP.modelNode);
              if (!PP) {
                console.error(`Mob preview: attachment node ${sP.modelNode} not found in ${sP.modelGlb}`);
                continue
              }
              let GP = null;
              try {
                GP = (0, LP.e)(PP, `${PP.name}Worn`), (0, ZP.q)(GP, sP, RP, JP)
              } catch (fP) {
                var AP;
                console.error(`Mob preview: could not wear ${sP.modelNode} of ${sP.modelGlb}`, fP), null === (AP = GP) || void 0 === AP || AP.dispose()
              }
            }
          }(kP, XP)
        } else NP.meshApi.updateVariation(XP, fP, null !== sP && void 0 !== sP ? sP : "default");
        null !== WP && null !== cP && function(PP, JP, RP, AP) {
          var fP;
          const sP = YP.x[PP],
            SP = (0, yP.h)();
          (0, yP.f)(sP, null === (fP = (0, hP.b)(RP).meshMetadata.heldItemPositionParams) || void 0 === fP ? void 0 : fP.itemOffset, SP);
          const lP = iP.b * SP.rg.y,
            IP = SP.usesQuaternion ? SP.quaternion : GP.Quaternion.FromEulerVector(SP.rotation),
            gP = new wP.c(`${JP.name}Hand`, FP().Rp);
          gP.position.Wk((0, zP.c)(SP.position, IP, lP, sP.heldModelOffsetY())), gP.rotationQuaternion = IP, gP.rg.set(SP.rg.x, lP, SP.rg.z), JP.clone(`${JP.name}Held`, gP).lD(!0);
          const jP = (0, HP.h)().og.aU;
          jP.attachTransformNode(gP, AP, jP.getNamedNode(AP, "ArmRightMesh"))
        }(WP, cP, fP, XP), qP.set(XP, "aOpacity", 1);
        const BP = null !== (RP = (0, hP.b)(fP).meshMetadata.lifeformTypeForModelOverride) && void 0 !== RP ? RP : fP;
        oP = new vP.AnimatorState, oP.thinInstMgr = qP, oP.WU = XP, oP.ISP = qP.hSP(XP, 0), oP.modelLifeformType = BP, oP.nodeNameAliases = null !== (AP = null === (TP = (0, gP.e)(BP)) || void 0 === TP ? void 0 : TP.nodeNameAliases) && void 0 !== AP ? AP : null, oP.startAnimation(SP, jP.i.Movement)
      })).catch((PP => {
        console.error(`Mob preview: could not load ${fP}`, PP)
      })), () => {
        rP = !0, cP.onBeforeRenderObservable.remove(dP), null !== XP && (0, HP.h)().og.aU.delete(XP)
      }
    }

    function KP(PP, JP) {
      return dP({
        mobType: "NPC",
        variation: null,
        animation: PP.animation
      }, PP, JP)
    }

    function BP(PP) {
      let {
        mobType: JP,
        variation: RP,
        metaInfo: AP,
        tamed: fP
      } = PP, sP = !1, SP = null, GP = 0;
      const lP = (0, HP.h)(),
        wP = lP.og.aU,
        IP = PP => {
          GP += XP * (PP / 1e3) % (2 * Math.PI), wP.setRotationEulerY(SP, GP)
        };
      return kP(JP).then((PP => {
        if (sP) return;
        SP = (0, pP.h)(JP, rP, !0, !0), wP.setPosition(SP, 0, -rP, 0), PP.meshApi.updateVariation(SP, JP, RP);
        const GP = {
          wool: "Sheared" !== AP,
          saddle: "Saddled" === AP,
          antlers: "Antlers" === AP,
          collar: fP
        };
        for (const [JP, RP] of Object.entries(GP)) wP.hasGroup(SP, JP) && PP.meshApi.setMeshGroupVisibility(SP, JP, RP);
        wP.set(SP, "aOpacity", 1), lP.on("renderTickBegin", IP)
      })).catch((PP => {
        console.error(`Pet preview: could not load ${JP}`, PP)
      })), () => {
        sP = !0, lP.off("renderTickBegin", IP), null !== SP && wP.delete(SP)
      }
    }
    class QP {
      constructor(PP, JP) {
        this.place = JP, this.remove = null;
        const {
          engine: RP,
          Rp: AP,
          canvas: fP
        } = FP();
        PP.appendChild(fP), RP.resize(), RP.runRenderLoop((() => {
          AP.render()
        }))
      }
      show(PP) {
        var JP;
        null === (JP = this.remove) || void 0 === JP || JP.call(this), this.remove = this.place(PP)
      }
      resize(PP, JP) {
        const {
          engine: RP,
          canvas: AP
        } = FP();
        AP.width = PP, AP.height = JP, RP.resize()
      }
      close() {
        var PP;
        FP().engine.stopRenderLoop(), null === (PP = this.remove) || void 0 === PP || PP.call(this), this.remove = null
      }
    }
    class CP {
      constructor(PP) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new QP(PP, (() => () => {}))
      }
      show(PP) {
        PP.figures !== this.view.figures && this.preload(PP.figures), this.view = PP, this.place()
      }
      resize(PP, JP) {
        this.preview.resize(PP, JP), this.aspect = PP / JP, this.place()
      }
      close() {
        this.preview.close();
        for (const PP of this.placed) null === PP || void 0 === PP || PP.remove();
        this.placed = []
      }
      preload(PP) {
        const JP = () => {};
        kP("NPC").catch(JP);
        for (const {
            XT: RP,
            cosmetics: AP
          }
          of PP) null !== RP && qP(RP).catch(JP), TP(FP().Rp, AP).catch(JP)
      }
      place() {
        const {
          figures: PP,
          shown: JP
        } = this.view, RP = PP.map(((RP, AP) => {
          var fP;
          const sP = null !== (fP = this.placed[AP]) && void 0 !== fP ? fP : null;
          if (!JP[AP]) return null === sP || void 0 === sP || sP.remove(), null;
          const SP = (GP = (AP + .5) / PP.length, lP = this.aspect, (.5 - GP) * eP() * lP);
          var GP, lP;
          return null !== sP && sP.figure === RP && sP.x === SP ? sP : (null === sP || void 0 === sP || sP.remove(), {
            figure: RP,
            x: SP,
            remove: KP(RP, SP)
          })
        }));
        for (const AP of this.placed.slice(PP.length)) null === AP || void 0 === AP || AP.remove();
        this.placed = RP
      }
    }

    function MP(PP) {
      return new QP(PP, dP)
    }

    function UP(PP) {
      return new CP(PP)
    }

    function tP(PP) {
      return new QP(PP, BP)
    }
  },
  42845: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => jP
    });
    var AP = RP(41101),
      fP = RP(41215),
      sP = RP(41199),
      SP = RP(41113),
      GP = RP(41104);

    function lP(PP) {
      return `\n\t\t\t\t${(0,GP.z)(PP,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, GP.C)(PP, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, GP.C)(PP, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, GP.q)(PP, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function wP(PP, JP) {
      let RP = (0, GP.Nb)(PP, "skele" + (JP - 1));
      for (let fP = JP - 2; fP >= 0; fP--) RP = (0, GP.Fb)(PP, `boneIdx == ${fP}`, (0, GP.Nb)(PP, `skele${fP}`), RP);
      const AP = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,GP.C)(PP,"int","boneIdx",(0,GP.Ib)(PP,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,GP.C)(PP,"vec3","bone",RP)}\n\t\t\t\t${(0,GP.C)(PP,"vec2","pivot",(0,GP.q)(PP,"vec2","0.0",`${(0,GP.Yb)(PP,"position")}.z`))}\n\t\t\t\t${(0,GP.db)(PP)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${AP}));`:`positionUpdated.yz += ${AP};`}\n\t\t`
    }

    function IP(PP) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,GP.q)(PP,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const gP = {
        x: 0,
        y: 0,
        z: 0,
        gg(PP, JP) {
          return this.x = PP[JP], this.y = PP[JP + 1], this.z = PP[JP + 2], this
        }
      },
      jP = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (PP, JP) => ({
          ...(0, AP.e)("CAPE"),
          BLOXD_CAPE_BONES: `${PP}`,
          BLOXD_CAPE_MAX_Y: (0, fP.$)(JP)
        }),
        getUniforms(PP) {
          return (0, sP.c)(function(PP) {
            const JP = [];
            for (let RP = 0; RP < PP; RP++) JP.push({
              name: `skele${RP}`,
              type: "highp vec3"
            });
            return JP
          }(this.skeleLen), "vertex", PP)
        },
        bind(PP) {
          for (let JP = 0; JP < this.skeleLen; JP++) PP.updateVector3(`skele${JP}`, gP.gg(this.skele, 3 * JP))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(PP, JP) {
          return "vertex" !== PP ? null : {
            CUSTOM_VERTEX_DEFINITIONS: lP(JP),
            CUSTOM_VERTEX_UPDATE_POSITION: wP(JP, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: IP(JP)
          }
        }
      };
    (0, SP.l)(jP)
  },
  42717: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP,
      i: () => gP
    });
    var AP = RP(41101),
      fP = RP(41199),
      sP = RP(41104),
      SP = RP(41113);
    const GP = "bloxdTextLodBias",
      lP = [{
        name: GP,
        type: "float"
      }],
      wP = "bloxdTextSample",
      IP = {
        planes: -.5,
        boards: -.5
      },
      gP = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, AP.e)("TEXT_SAMPLER"),
        getUniforms: PP => (0, fP.c)(lP, "fragment", PP),
        bind(PP) {
          PP.updateFloat(GP, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(PP, JP) {
          if ("fragment" !== PP) return null;
          const RP = (0, sP.L)(JP, `vec4 ${wP}(sampler2D s, vec2 uv, float bias)`, `fn ${wP}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            AP = (0, sP.L)(JP, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            fP = `${(0,sP.X)(JP,"vDiffuseUV")} + uvOffset`,
            SP = (0, sP.L)(JP, `${wP}(diffuseSampler, ${fP}, ${(0,sP.Nb)(JP,GP)})`, `${wP}(diffuseSampler, diffuseSamplerSampler, ${fP}, ${(0,sP.Nb)(JP,GP)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${RP} {\n\t\t\t\t\t${(0,sP.C)(JP,"vec4","texel",AP)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,sP.q)(JP,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,sP.q)(JP,"vec3","0.0")}, ${(0,sP.q)(JP,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, sP.F)(JP)]: `baseColor = ${SP};`
          }
        }
      };
    (0, SP.l)(gP)
  },
  45644: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      CapeMaterialPlugin: () => ZP,
      HueTintMaterialPlugin: () => nP,
      LifeformMaterialPlugin: () => DP,
      OverlayMaterialPlugin: () => TP
    });
    var AP = RP(45647),
      fP = RP(41950);
    class sP extends((0, AP.d)(fP.c)) {}(0, AP.e)(fP.c, sP);
    var SP = RP(41207);
    class GP extends((0, AP.d)(SP.f)) {}(0, AP.e)(SP.f, GP);
    var lP = RP(41785);
    class wP extends((0, AP.d)(lP.e)) {}(0, AP.e)(lP.e, wP);
    var IP = RP(41237),
      gP = RP(44819),
      jP = RP(41229);
    class vP extends((0, AP.d)(jP.e)) {
      constructor(PP, JP, RP) {
        super(PP, JP, RP), (0, IP.k)(PP)
      }
      dispose(PP) {
        (0, IP.l)(this._material), super.dispose(PP)
      }
    }(0, AP.e)(jP.e, vP), (0, jP.f)({
      disableUnusedSpecularTerm: AP.b,
      isLightingDisabled: PP => PP instanceof gP.StandardMaterial && PP.disableLighting
    });
    var yP = RP(42717);
    class zP extends((0, AP.d)(yP.i)) {}(0, AP.e)(yP.i, zP);
    var pP = RP(42845),
      xP = RP(41095),
      LP = RP(42070),
      HP = RP(41224);
    class ZP extends((0, AP.d)(pP.b)) {}(0, AP.e)(pP.b, ZP);
    class nP extends((0, AP.d)(xP.d)) {}(0, AP.e)(xP.d, nP);
    class DP extends((0, AP.d)(LP.n)) {}(0, AP.e)(LP.n, DP);
    class TP extends((0, AP.d)(HP.e)) {}(0, AP.e)(HP.e, TP)
  },
  11227: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      f: () => SP,
      g: () => GP,
      k: () => lP
    });
    var AP = RP(23);
    const fP = "touchSprintChanged";
    let sP = !0;

    function SP() {
      return sP
    }

    function GP(PP) {
      PP !== sP && (sP = PP, AP.m.lg(fP, PP))
    }

    function lP(PP, JP) {
      return null !== PP && null !== JP && PP > JP
    }
  },
  45647: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => KP,
      d: () => HP,
      e: () => bP
    });
    var AP = RP(44819),
      fP = RP(45650),
      sP = RP(45692),
      SP = RP(45655),
      GP = RP(41761),
      lP = RP(41763),
      wP = RP(41769),
      IP = RP(41773),
      gP = RP(41183),
      jP = RP(41137),
      vP = RP(41139),
      yP = RP(45657),
      zP = RP(41113),
      pP = RP(41131),
      xP = RP(41104);

    function LP(PP, JP) {
      return Object.assign((function(PP, RP, AP, fP) {
        return JP(this.featureState, PP, RP, AP, fP)
      }), {
        pg: PP
      })
    }

    function HP(PP) {
      const JP = class extends yP.b {
          constructor(JP, RP) {
            const AP = (0, pP.eb)(JP),
              fP = AP && (0, pP.z)(AP, PP.name);
            for (var sP = arguments.length, SP = new Array(sP > 2 ? sP - 2 : 0), GP = 2; GP < sP; GP++) SP[GP - 2] = arguments[GP];
            super(JP, PP.name, PP.priority, fP ? fP.defines : PP.defines(...SP), !1), this.featureState = void 0, this.featureState = RP, this._pluginManager._addPlugin(this), this._enable(!0), (0, pP.A)(this._material, PP, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return PP.className
          }
          isCompatible(PP) {
            return PP === xP.d.GLSL || PP === xP.d.WGSL
          }
        },
        RP = (0, zP.g)(PP);
      for (const [AP, fP] of Object.entries(zP.e)) {
        const sP = PP[AP];
        if (sP) {
          const PP = RP[AP];
          Object.defineProperty(JP.prototype, fP, {
            value: LP(sP, PP),
            writable: !0,
            configurable: !0
          })
        }
      }
      return JP
    }
    class ZP extends(HP(GP.e)) {}
    var nP = RP(44379),
      DP = RP(45666),
      TP = RP(45669);

    function hP(PP, JP, RP) {
      return (0, TP.g)(RP, JP.urls, (() => async function(PP, JP, RP) {
        const {
          width: AP
        } = PP[0].getSize(), fP = PP.map(((PP, RP) => {
          var fP;
          const sP = Math.round(PP.getSize().height / AP),
            SP = null === JP || void 0 === JP ? void 0 : JP[RP];
          return {
            pixels: SP && SP.byteLength === AP * AP * sP * 4 ? SP : null !== (fP = aP.get(PP.getInternalTexture())) && void 0 !== fP ? fP : PP._readPixelsSync(),
            layers: sP
          }
        })), sP = Math.min(RP.Ky().getCaps().texture2DArrayMaxLayerCount, 256), GP = (0, TP.e)(fP, AP, sP).map((PP => {
          let {
            pixels: JP,
            layers: fP
          } = PP;
          return {
            atlas: new DP.c(JP, AP, AP, fP, nP.c.TEXTUREFORMAT_RGBA, RP, !0, !1, SP.d.NEAREST_NEAREST_MIPLINEAR),
            layers: fP
          }
        }));
        return PP.forEach(((PP, JP) => {
          const AP = PP.getInternalTexture();
          aP.has(AP) || (! function(PP, JP) {
            const RP = JP.createRawTexture(new Uint8Array(4), 1, 1, nP.c.TEXTUREFORMAT_RGBA, !1, !1, SP.d.NEAREST_SAMPLINGMODE);
            PP._hardwareTexture.release(), JP.unbindAllTextures(), RP._swapAndDie(PP, !1)
          }(AP, RP.Ky()), aP.set(AP, fP[JP].pixels))
        })), GP
      }(PP, JP.pixels, RP)))
    }
    const aP = new WeakMap;
    var YP = RP(41777);
    class iP extends(HP(lP.h)) {
      constructor(PP, JP) {
        super(PP, JP), this.loaded = new Set, this.mirrors = void 0, this.mirrors = JP.textures.map((PP => PP.mirror)), JP.useWebGL2 && !JP.imagesPerAtlas.length && JP.textureAtlases.splice(0, JP.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((PP, JP) => {
          PP.onLoadObservable.add((PP => {
            this.setTextureArrayData(PP, JP).catch((PP => {
              console.error(`Failed to build the texture arrays, at atlas ${JP}`, PP)
            }))
          }))
        })), (0, YP.j)(JP, PP.shaderLanguage)
      }
      async setTextureArrayData(PP, JP) {
        const RP = this.featureState,
          {
            width: AP,
            height: fP
          } = PP.getSize(),
          sP = this._material.shaderLanguage;
        if (!RP.useWebGL2) return void(0, YP.f)(this._material, RP, JP, AP, Math.round(fP / AP), sP);
        if (this.loaded.add(JP), this.loaded.size < this.mirrors.length) return;
        const SP = await hP(this.mirrors, RP.sources, this._material.YM());
        (0, YP.e)(this._material, RP, SP, AP, sP)
      }
    }
    var WP = RP(45675),
      mP = RP(44857),
      OP = RP(40965),
      rP = RP(45680),
      XP = RP(44969),
      oP = RP(44846),
      NP = RP(45623),
      cP = RP(41397),
      FP = RP(45689);
    class kP extends WP.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const qP = {
      Mesh: rP.d,
      TransformNode: NP.c,
      Ig: WP.e,
      VertexBuffer: WP.f,
      BoundingInfo: mP.c,
      Cy: OP.Cy,
      ArenaBuffer: kP,
      SubMesh: oP.d,
      VertexData: XP.b,
      MirroredGeometry: FP.d,
      meshFromArrays: FP.f,
      plainMeshFromArrays: FP.j
    };
    (0, cP.g)(qP);
    var eP = RP(41237);
    class dP extends(HP(IP.g)) {
      constructor(PP, JP) {
        if (super(PP, JP), PP instanceof AP.StandardMaterial && JP.dirLightCount > 0) {
          const JP = PP,
            RP = JP._blockDirtyMechanism;
          JP._blockDirtyMechanism = !0, PP.disableLighting = !0, JP._blockDirtyMechanism = RP;
          const AP = (0, pP.eb)(PP);
          AP && (AP.disableLighting = !0, (0, pP.bb)(AP))
        }(0, eP.k)(PP)
      }
      dispose(PP) {
        (0, eP.l)(this._material), super.dispose(PP)
      }
    }

    function KP(PP, JP) {
      if (!(JP instanceof AP.StandardMaterial) || JP.specularTexture) return;
      const {
        r: RP,
        g: fP,
        b: sP
      } = JP.specularColor;
      0 === RP && 0 === fP && 0 === sP && (PP.SPECULARTERM = !1)
    }(0, IP.f)({
      disableUnusedSpecularTerm: KP
    });
    var BP = RP(41148),
      QP = RP(41407);
    const CP = new RegExp(`^#define ${wP.e}\\s*$`, "m");
    class MP extends(HP(wP.h)) {
      constructor(PP, JP) {
        super(PP, JP), this.Yy = !1, JP.ditherOnlyWhileFading && (QP.d.add(PP), this.prewarmDitherTwins(PP))
      }
      prewarmDitherTwins(PP) {
        const JP = new WeakSet;
        PP.onEffectCreatedObservable.add((RP => {
          let {
            effect: AP,
            subMesh: fP
          } = RP;
          if (this.featureState.prewarmingDither || JP.has(AP)) return;
          JP.add(AP);
          const sP = null === fP || void 0 === fP ? void 0 : fP.getMesh();
          sP && !CP.test(AP.defines) && PP.YM().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(sP) || JP.delete(AP)
          }))
        }))
      }
      prewarmDither(PP) {
        if (this.Yy || PP.qm()) return !1;
        const JP = new oP.d(0, 0, 0, 0, 0, PP, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(PP, JP)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== JP.effect
      }
      dispose(PP) {
        this.Yy = !0, super.dispose(PP)
      }
    }
    class UP extends(HP(gP.e)) {}
    const tP = new Map;

    function bP(PP, JP) {
      tP.set(PP, JP)
    }
    bP(GP.e, ZP), bP(lP.h, iP), bP(wP.h, MP), bP(IP.g, dP), bP(gP.e, UP), (0, jP.b)({
      create: (PP, JP) => {
        const RP = new AP.StandardMaterial(PP.name, JP);
        return (0, BP.p)(PP, RP), RP.detailMap._pluginDefineNames
      },
      write: (PP, JP, RP) => {
        (0, BP.Q)(PP.mirror, JP, RP)
      },
      addFeature: (PP, JP, RP) => {
        const AP = tP.get(JP.feature);
        if (!AP) throw new Error(`${JP.feature.name} has no plugin class (registerPluginClass)`);
        new AP(PP.mirror, JP.state, ...RP)
      },
      texture: (PP, JP, RP) => {
        let {
          url: AP,
          noMipmap: fP,
          invertY: sP,
          samplingMode: GP,
          data: lP,
          sets: wP
        } = RP;
        if (!lP) {
          const RP = new SP.d(AP, JP, fP, sP, GP, null, ((PP, JP) => {
            (0, vP.M)(AP, (0, vP.W)(PP, JP))
          }));
          return Object.assign(RP, wP), void(0, vP.C)(PP, RP)
        }
        const IP = {},
          gP = new Promise(((PP, JP) => {
            IP.onLoad = PP, IP.onError = (PP, RP) => {
              JP(new Error(`${lP.context}: ${(null===RP||void 0===RP?void 0:RP.message)||PP||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: jP,
            bytes: yP,
            label: zP
          } = lP,
          pP = {
            noMipmap: fP,
            invertY: !1,
            samplingMode: GP,
            ...IP,
            mimeType: jP,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          xP = new SP.d(null, JP, pP);
        BP.s.set(xP, gP), Object.assign(xP, wP), xP.updateURL(AP, yP);
        const LP = xP.getInternalTexture();
        LP && (LP.label = zP), PP.uvSet = xP.coordinatesIndex, PP.matrix.set((0, BP.J)(xP)), (0, vP.C)(PP, xP)
      },
      cube: (PP, JP, RP) => {
        let {
          rootUrl: AP,
          files: sP,
          noMipmap: GP,
          luminance: lP
        } = RP;
        const {
          samplingMode: wP
        } = PP.sampler, IP = wP === (0, vP.r)(GP) ? null : () => {
          (0, BP.H)(gP, wP)
        }, gP = new fP.c(AP, JP, null, GP, sP, IP, null, (0, vP.q)(lP));
        gP.coordinatesMode = SP.d.SKYBOX_MODE, (0, vP.C)(PP, gP)
      },
      canvas: (PP, JP, RP) => {
        let {
          width: AP,
          height: fP,
          mipmaps: GP,
          samplingMode: lP,
          hasAlpha: wP = !1,
          wrap: IP = SP.d.CLAMP_ADDRESSMODE
        } = RP;
        const gP = new sP.d(JP, {
          width: AP,
          height: fP
        }, PP, GP, lP);
        gP.hasAlpha = wP, gP.wrapU = IP, gP.wrapV = IP;
        const jP = (0, BP.z)(gP);
        return (0, BP.A)(jP, gP), jP
      }
    })
  },
  45689: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => IP,
      f: () => gP,
      j: () => jP
    });
    var AP = RP(45675),
      fP = RP(44616),
      sP = RP(44857),
      SP = RP(44972),
      GP = RP(45680),
      lP = RP(44969),
      wP = RP(41282);
    class IP extends SP.c {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (PP, JP) => {
          this.releaseUnlessInstanced(JP)
        }, this.onLinked = null
      }
      link(PP) {
        var JP;
        (0, wP.q)(PP), this.model = PP, null === (JP = this.onLinked) || void 0 === JP || JP.call(this, PP)
      }
      relink() {
        this.release();
        const PP = [];
        for (const fP of Object.values(this._vertexBuffers))
          if (!fP.getIsInstanced()) {
            const {
              byteOffset: JP,
              byteStride: RP,
              type: AP,
              normalized: sP
            } = fP;
            PP.push({
              kind: fP.getKind(),
              data: fP.getData(),
              offset: JP,
              stride: RP,
              components: fP.getSize(),
              glType: AP,
              isNormalized: sP
            })
          } const JP = this._indices.length ? this._indices : null,
          {
            minimum: RP,
            maximum: AP
          } = this.extend;
        this.link(new wP.g(PP, JP, this.getTotalVertices(), new Float64Array(RP.sGP()), new Float64Array(AP.sGP())))
      }
      copy(PP) {
        if (!this.model) return super.copy(PP);
        const JP = new IP(PP, this.YM()),
          RP = this.SGP(void 0, !0);
        RP && JP.setIndices(RP);
        let SP = !1;
        for (const sP in this._vertexBuffers) {
          const PP = this._vertexBuffers[sP],
            RP = PP.getData();
          if (!RP) continue;
          const GP = PP.getSize(),
            {
              type: lP,
              byteOffset: wP,
              byteStride: IP,
              normalized: gP
            } = PP;
          SP ||= PP.isUpdatable();
          const jP = PP.getIsInstanced() ? (RP instanceof Array ? 4 * RP.length : RP.byteLength) / IP : this.getTotalVertices(),
            vP = (0, fP.u)(RP, GP, lP, wP, IP, jP, !0),
            yP = {
              updatable: PP.isUpdatable(),
              stride: GP,
              type: lP,
              normalized: gP,
              takeBufferOwnership: !0,
              instanced: PP.getIsInstanced()
            };
          JP.setVerticesBuffer(new AP.f(this.Ky(), vP, sP, yP), jP)
        }
        return JP._updatable = SP, JP._boundingInfo = new sP.c(this.extend.minimum, this.extend.maximum), JP.relink(), JP
      }
      static mergeMeshes(PP, JP, RP, AP, fP, sP) {
        const lP = PP[0].YM(),
          wP = new GP.d(PP[0].name + "_merged", lP),
          gP = new IP(SP.c.RandomId(), lP, void 0, !1, wP);
        try {
          if (!GP.d.MergeMeshes(PP, JP, RP, wP, fP, sP)) return wP.dispose(), null
        } catch (jP) {
          throw wP.dispose(), jP
        }
        return gP.relink(), wP
      }
      removeVerticesData(PP) {
        this.releaseUnlessInstanced(PP), super.removeVerticesData(PP)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(PP) {
        var JP;
        PP && null !== (JP = this.getVertexBuffer(PP)) && void 0 !== JP && JP.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, wP.w)(this.model), this.model = null)
      }
    }

    function gP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new GP.d(PP, RP);
      const fP = (0, wP.n)(JP),
        {
          positions: sP,
          normals: gP,
          uvs: jP,
          indices: vP,
          named: yP = {}
        } = JP,
        zP = new lP.b;
      zP.positions = sP, zP.normals = null !== gP && void 0 !== gP ? gP : null, zP.uvs = null !== jP && void 0 !== jP ? jP : null, zP.indices = vP;
      const pP = new IP(SP.c.RandomId(), RP, zP, !1, AP);
      for (const {
          kind: SP,
          components: GP
        }
        of fP.vertexAttributes) SP in yP && AP.setVerticesData(SP, yP[SP], !1, GP);
      return pP.link(fP), AP
    }

    function jP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const fP = new GP.d(PP, RP),
        {
          positions: sP,
          normals: SP,
          uvs: wP,
          indices: IP
        } = JP;
      return Object.assign(new lP.b, {
        positions: sP,
        normals: SP,
        uvs: wP,
        indices: IP
      }).applyToMesh(fP, AP), fP
    }
  },
  45669: (PP, JP, RP) => {
    function AP(PP, JP, RP) {
      const AP = JP * JP * 4,
        fP = PP[0].layers,
        sP = fP * (PP.length - 1) + PP[PP.length - 1].layers,
        SP = new Uint8Array(sP * AP);
      PP.forEach(((JP, RP) => {
        const sP = RP + 1 < PP.length ? Math.min(JP.layers, fP) : JP.layers;
        SP.set(new Uint8Array(JP.pixels.buffer, JP.pixels.byteOffset, sP * AP), RP * fP * AP)
      }));
      const GP = Math.max(1, Math.min(sP, RP || sP));
      if (GP === sP) return [{
        pixels: SP,
        layers: sP
      }];
      const lP = [];
      for (let wP = 0; wP < sP; wP += GP) {
        const PP = Math.min(sP, wP + GP);
        lP.push({
          pixels: SP.slice(wP * AP, PP * AP),
          layers: PP - wP
        })
      }
      return lP
    }
    RP.d(JP, {
      e: () => AP,
      g: () => sP
    });
    const fP = new WeakMap;

    function sP(PP, JP, RP) {
      var AP, sP;
      const SP = null !== (AP = fP.get(PP)) && void 0 !== AP ? AP : new Map;
      fP.set(PP, SP);
      const GP = null !== (sP = SP.get(JP[0])) && void 0 !== sP ? sP : [];
      SP.set(JP[0], GP);
      const lP = GP.find((PP => PP.urls.length === JP.length && PP.urls.every(((PP, RP) => PP === JP[RP]))));
      if (lP) return lP.built;
      const wP = {
        urls: [...JP],
        built: RP()
      };
      return GP.push(wP), wP.built.catch((() => {
        GP.splice(GP.indexOf(wP), 1)
      })), wP.built
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);