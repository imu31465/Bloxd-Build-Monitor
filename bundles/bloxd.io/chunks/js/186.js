export const id = 186;
export const ids = [186];
export const modules = {
  43910: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ie,
      h: () => ge,
      l: () => Ke,
      p: () => Ue,
      r: () => ke
    });
    var Be = Pe(1394),
      fe = Pe(3248),
      Ee = Pe(39635),
      Ne = Pe(40002);
    class Qe {
      constructor(ee, Me) {
        this.pose = ee, this.nodes = void 0, this.nodes = ee.boneNames.map((ee => Me.get(ee)))
      }
      write(ee) {
        this.pose.pose(ee), (0, Ne.r)(this.pose, this.nodes)
      }
    }

    function Fe(ee) {
      ee.unfreezeWorldMatrix();
      for (const Me of ee.getChildren()) Fe(Me)
    }
    async function ge(ee, Me, Pe, Be) {
      let {
        keepTransforms: fe,
        backFaceCulling: Ne
      } = Be;
      const Qe = await (0, Ee.k)(Me, ee),
        ge = (0, Ee.e)(null !== Pe && void 0 !== Pe ? Pe : Me, ee, void 0, Ne);
      (0, Ee.m)(Qe, ge, {
        keepTransforms: fe,
        backFaceCulling: Ne,
        onProcessedMesh: Me => {
          ee.JEe(Me, !1), Me.isVisible = !1
        }
      });
      for (const Ee of Qe.rootNodes) Fe(Ee);
      return Qe
    }

    function Ue(ee, Me) {
      for (const Pe of [ee, ...ee.getChildMeshes()]) "isVisible" in Pe && (Pe.isVisible = Me)
    }

    function Ke(ee) {
      const Me = new Map;
      for (const Pe of ee.getNodes()) Me.set(Pe.name, Pe);
      return Me
    }

    function ke(ee, Me, Pe, Be) {
      Ue(ee, !0), (0, Ee.q)(ee, Me.overlayColour), Pe.attachTransformNode(ee, Be, Pe.getNamedNode(Be, Me.destNode))
    }
    class ie {
      constructor(ee, Me, Pe) {
        this.PO = ee, this.thinInstMgr = Me, this.jW = Pe, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(ee, Me, Pe) {
        const Be = (0, Ee.i)(ee, Me);
        return Be in this.modelCache || (this.modelCache[Be] = (async () => {
          try {
            const Be = Ke(await ge(this.PO, ee, Me, {
                keepTransforms: void 0 !== Pe,
                backFaceCulling: !1
              })),
              fe = void 0 === Pe ? null : (0, Ne.n)(Pe, (ee => {
                const Me = Be.get(ee);
                return Me ? (0, Ne.j)(Me) : null
              }));
            return {
              nodesByName: Be,
              bones: null === fe ? null : new Qe(fe, Be)
            }
          } catch (fe) {
            throw delete this.modelCache[Be], console.error(`Failed to load preview attachment ${Be}:`, fe), fe
          }
        })()), this.modelCache[Be]
      }
      async update(ee, Me) {
        var Pe;
        const {
          thinInstMgr: Ee,
          jW: Ne
        } = this;
        this.cosmeticNames[ee] = Me;
        const Qe = this.attachmentsByType[ee];
        if (Qe)
          for (const {
              mesh: fe,
              destNode: ge,
              bones: Ke
            }
            of Qe) {
            null !== Ke && (0, Be.fb)(this.shownBones, Ke), Ue(fe, !1);
            const ee = Ee.getNamedNode(Ne, ge);
            Ee.detachTransformNodeIfFound(fe, Ne, ee)
          }
        this.attachmentsByType[ee] = [];
        const Fe = (0, fe.p)(ee, Me);
        if (null !== Fe && void 0 !== Fe && null !== (Pe = Fe.attachments) && void 0 !== Pe && Pe.length)
          for (const Be of Fe.attachments) {
            let Pe;
            try {
              Pe = await this.loadModel(Be.modelGlb, Be.texture, Be.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[ee] !== Me) return;
            const fe = Pe.nodesByName.get(Be.modelNode);
            fe ? (ke(fe, Be, Ee, Ne), this.attachmentsByType[ee].push({
              mesh: fe,
              destNode: Be.destNode,
              bones: Pe.bones
            }), null !== Pe.bones && this.shownBones.push(Pe.bones)) : console.error(`Preview attachment node ${Be.modelNode} not found in ${Be.modelGlb}`)
          }
      }
      writePoses(ee) {
        for (const Me of this.shownBones) Me.write(ee)
      }
    }
  },
  43880: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      openMobLineupPreview: () => ze,
      openMobPreview: () => qe,
      openPetPreview: () => pe
    });
    var Be = Pe(42842),
      fe = Pe(43098),
      Ee = Pe(43885),
      Ne = Pe(39666),
      Qe = Pe(39545),
      Fe = Pe(43255),
      ge = Pe(43903),
      Ue = Pe(41012),
      Ke = Pe(39631),
      ke = Pe(39608),
      ie = Pe(39537),
      de = Pe(40916),
      me = Pe(40907),
      Oe = Pe(40615),
      Re = Pe(39635),
      ue = Pe(2595),
      Ze = Pe(43910),
      Se = Pe(3248);
    const re = new Map;

    function Ie(ee, Me) {
      const Pe = function(ee) {
        return ee.flatMap((ee => {
          var Me;
          let [Pe, Be] = ee;
          const fe = void 0 === Be || null === (Me = (0, Se.p)(Pe, Be)) || void 0 === Me ? void 0 : Me.attachments;
          return null !== fe && void 0 !== fe ? fe : []
        }))
      }(Me).map((Me => function(ee, Me) {
        let {
          modelGlb: Pe,
          texture: Be,
          animation: fe
        } = Me;
        const Ee = void 0 !== fe,
          Ne = `${(0,Re.i)(Pe,Be)}|${Ee}`;
        let Qe = re.get(Ne);
        return Qe || (Qe = (0, Ze.h)(ee, Pe, Be, {
          keepTransforms: Ee,
          backFaceCulling: !1
        }).then(Ze.l, (ee => {
          throw re.delete(Ne), ee
        })), re.set(Ne, Qe)), Qe
      }(ee, Me).then((ee => ({
        attachment: Me,
        nodes: ee
      })), (ee => (console.error(`Mob preview: could not load ${Me.modelGlb}`, ee), null)))));
      return Promise.all(Pe).then((ee => ee.filter((ee => null !== ee))))
    }
    var De = Pe(40670),
      be = Pe(40641),
      ve = Pe(40278),
      ne = Pe(40092);
    Pe(43913), Pe(43497), Pe(43916);
    const Ae = 22,
      ae = 13,
      oe = Math.PI - Math.PI / 16,
      we = 6,
      Je = Math.PI / 4;
    let Xe = null;
    const le = {},
      Ge = new Map;

    function Ve() {
      if (null !== Xe) return Xe;
      const ee = document.createElement("canvas");
      ee.classList.add("MobPreviewCanvas");
      const Me = new Be.c(ee, !0, {
        preserveDrawingBuffer: !0
      });
      Me.XEe = (0, ue.h)().SK.engine.XEe;
      const Pe = new fe.d(Me);
      Pe.clearColor = new Ne.d(0, 0, 0, 0), Pe.ambientColor = new Ne.Color3(1, 1, 1);
      const ge = new Ee.c("fR", Math.PI / 2, Math.PI / 2, Ae, Qe.qd.Zero(), Pe),
        Ue = new Fe.e("light", new Qe.qd(-.1, 1, -.3), Pe);
      return Ue.diffuse = new Ne.Color3(1, 1, 1), Ue.specular = new Ne.Color3(1, 1, 1), Ue.groundColor = new Ne.Color3(.5, .5, .5), Xe = {
        engine: Me,
        PO: Pe,
        canvas: ee,
        camera: ge
      }, Xe
    }

    function ye(ee) {
      return le[ee] ??= (0, Oe.s)(ee, Ve().PO, !0).catch((Me => {
        throw delete le[ee], Me
      })), le[ee]
    }

    function Le(ee) {
      let Me = Ge.get(ee);
      return Me || (Me = ve.z[ee].loadModel(Ve().PO, !1).then((ee => (ee.qD(!1), ee)), (Me => {
        throw Ge.delete(ee), Me
      })), Ge.set(ee, Me)), Me
    }

    function Ce() {
      return 2 * Ae * Math.tan(Ve().camera.fov / 2)
    }

    function We(ee) {
      var Me, Pe, Be;
      let {
        mobType: fe,
        variation: Ee,
        animation: Ne
      } = ee, Fe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Se = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const re = null !== (Me = null === Fe || void 0 === Fe ? void 0 : Fe.size) && void 0 !== Me ? Me : 1,
        Ae = null !== (Pe = null === Fe || void 0 === Fe ? void 0 : Fe.cosmetics) && void 0 !== Pe ? Pe : [],
        we = null !== (Be = null === Fe || void 0 === Fe ? void 0 : Fe.eJ) && void 0 !== Be ? Be : null;
      let Je = !1,
        Xe = null,
        le = null;
      const {
        engine: Ge,
        PO: We
      } = Ve(), Ye = We.onBeforeRenderObservable.add((() => {
        var ee;
        null === (ee = le) || void 0 === ee || ee.render(Ge.getDeltaTime())
      })), Te = null === we ? null : Le(we).catch((ee => (console.error(`Mob preview: could not load ${we}`, ee), null)));
      return Promise.all([ye(fe), Te, Ie(Ve().PO, Ae)]).then((ee => {
        var Me, Pe, Be, Ie;
        let [Ge, ye, Le] = ee;
        if (Je) return;
        const We = (0, ue.h)().SK.cW,
          {
            hitBoxDimensions: Ye
          } = (0, Ue.e)(fe),
          Te = ae / Math.max(Ye.height, Ye.width);
        if (Xe = (0, Oe.h)(fe, Te * re, !0, !0), We.setPosition(Xe, Se, -Ye.height * Te / 2 + (null !== (Me = null === Fe || void 0 === Fe ? void 0 : Fe.lift) && void 0 !== Me ? Me : 0) * Ce(), 0), We.setRotationEulerY(Xe, oe), Ge.meshApi instanceof be.b && Ae.length > 0) {
          for (const [ee, Me] of Ae) Ge.meshApi.updatePlayerCosmetic(null, Xe, ee, Me, !0);
          ! function(ee, Me) {
            const Pe = (0, ue.h)().SK.cW;
            for (const {
                attachment: Ee,
                nodes: Ne
              }
              of ee) {
              const ee = Ne.get(Ee.modelNode);
              if (!ee) {
                console.error(`Mob preview: attachment node ${Ee.modelNode} not found in ${Ee.modelGlb}`);
                continue
              }
              let Qe = null;
              try {
                Qe = (0, Re.c)(ee, `${ee.name}Worn`), (0, Ze.r)(Qe, Ee, Pe, Me)
              } catch (fe) {
                var Be;
                console.error(`Mob preview: could not wear ${Ee.modelNode} of ${Ee.modelGlb}`, fe), null === (Be = Qe) || void 0 === Be || Be.dispose()
              }
            }
          }(Le, Xe)
        } else Ge.meshApi.updateVariation(Xe, fe, null !== Ee && void 0 !== Ee ? Ee : "default");
        null !== we && null !== ye && function(ee, Me, Pe, Be) {
          var fe;
          const Ee = ve.z[ee],
            Ne = (0, de.k)();
          (0, de.d)(Ee, null === (fe = (0, De.c)(Pe).meshMetadata.heldItemPositionParams) || void 0 === fe ? void 0 : fe.itemOffset, Ne);
          const Fe = ne.b * Ne.uK.y,
            Ue = Ne.usesQuaternion ? Ne.quaternion : Qe.Quaternion.FromEulerVector(Ne.rotation),
            Ke = new ge.e(`${Me.name}Hand`, Ve().PO);
          Ke.position.tV((0, me.e)(Ne.position, Ue, Fe, Ee.heldModelOffsetY())), Ke.rotationQuaternion = Ue, Ke.uK.set(Ne.uK.x, Fe, Ne.uK.z), Me.clone(`${Me.name}Held`, Ke).qD(!0);
          const ke = (0, ue.h)().SK.cW;
          ke.attachTransformNode(Ke, Be, ke.getNamedNode(Be, "ArmRightMesh"))
        }(we, ye, fe, Xe), We.set(Xe, "aOpacity", 1);
        const xe = null !== (Pe = (0, De.c)(fe).meshMetadata.lifeformTypeForModelOverride) && void 0 !== Pe ? Pe : fe;
        le = new ie.AnimatorState, le.thinInstMgr = We, le.jW = Xe, le.Tfe = We.EEe(Xe, 0), le.modelLifeformType = xe, le.nodeNameAliases = null !== (Be = null === (Ie = (0, Ke.e)(xe)) || void 0 === Ie ? void 0 : Ie.nodeNameAliases) && void 0 !== Be ? Be : null, le.startAnimation(Ne, ke.g.Movement)
      })).catch((ee => {
        console.error(`Mob preview: could not load ${fe}`, ee)
      })), () => {
        Je = !0, We.onBeforeRenderObservable.remove(Ye), null !== Xe && (0, ue.h)().SK.cW.delete(Xe)
      }
    }

    function Ye(ee, Me) {
      return We({
        mobType: "NPC",
        variation: null,
        animation: ee.animation
      }, ee, Me)
    }

    function Te(ee) {
      let {
        mobType: Me,
        variation: Pe,
        metaInfo: Be,
        tamed: fe
      } = ee, Ee = !1, Ne = null, Qe = 0;
      const Fe = (0, ue.h)(),
        ge = Fe.SK.cW,
        Ue = ee => {
          Qe += Je * (ee / 1e3) % (2 * Math.PI), ge.setRotationEulerY(Ne, Qe)
        };
      return ye(Me).then((ee => {
        if (Ee) return;
        Ne = (0, Oe.h)(Me, we, !0, !0), ge.setPosition(Ne, 0, -we, 0), ee.meshApi.updateVariation(Ne, Me, Pe);
        const Qe = {
          wool: "Sheared" !== Be,
          saddle: "Saddled" === Be,
          antlers: "Antlers" === Be,
          collar: fe
        };
        for (const [Me, Pe] of Object.entries(Qe)) ge.hasGroup(Ne, Me) && ee.meshApi.setMeshGroupVisibility(Ne, Me, Pe);
        ge.set(Ne, "aOpacity", 1), Fe.on("renderTickBegin", Ue)
      })).catch((ee => {
        console.error(`Pet preview: could not load ${Me}`, ee)
      })), () => {
        Ee = !0, Fe.off("renderTickBegin", Ue), null !== Ne && ge.delete(Ne)
      }
    }
    class xe {
      constructor(ee, Me) {
        this.place = Me, this.remove = null;
        const {
          engine: Pe,
          PO: Be,
          canvas: fe
        } = Ve();
        ee.appendChild(fe), Pe.resize(), Pe.runRenderLoop((() => {
          Be.render()
        }))
      }
      show(ee) {
        var Me;
        null === (Me = this.remove) || void 0 === Me || Me.call(this), this.remove = this.place(ee)
      }
      resize(ee, Me) {
        const {
          engine: Pe,
          canvas: Be
        } = Ve();
        Be.width = ee, Be.height = Me, Pe.resize()
      }
      close() {
        var ee;
        Ve().engine.stopRenderLoop(), null === (ee = this.remove) || void 0 === ee || ee.call(this), this.remove = null
      }
    }
    class He {
      constructor(ee) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new xe(ee, (() => () => {}))
      }
      show(ee) {
        ee.figures !== this.view.figures && this.preload(ee.figures), this.view = ee, this.place()
      }
      resize(ee, Me) {
        this.preview.resize(ee, Me), this.aspect = ee / Me, this.place()
      }
      close() {
        this.preview.close();
        for (const ee of this.placed) null === ee || void 0 === ee || ee.remove();
        this.placed = []
      }
      preload(ee) {
        const Me = () => {};
        ye("NPC").catch(Me);
        for (const {
            eJ: Pe,
            cosmetics: Be
          }
          of ee) null !== Pe && Le(Pe).catch(Me), Ie(Ve().PO, Be).catch(Me)
      }
      place() {
        const {
          figures: ee,
          shown: Me
        } = this.view, Pe = ee.map(((Pe, Be) => {
          var fe;
          const Ee = null !== (fe = this.placed[Be]) && void 0 !== fe ? fe : null;
          if (!Me[Be]) return null === Ee || void 0 === Ee || Ee.remove(), null;
          const Ne = (Qe = (Be + .5) / ee.length, Fe = this.aspect, (.5 - Qe) * Ce() * Fe);
          var Qe, Fe;
          return null !== Ee && Ee.figure === Pe && Ee.x === Ne ? Ee : (null === Ee || void 0 === Ee || Ee.remove(), {
            figure: Pe,
            x: Ne,
            remove: Ye(Pe, Ne)
          })
        }));
        for (const Be of this.placed.slice(ee.length)) null === Be || void 0 === Be || Be.remove();
        this.placed = Pe
      }
    }

    function qe(ee) {
      return new xe(ee, We)
    }

    function ze(ee) {
      return new He(ee)
    }

    function pe(ee) {
      return new xe(ee, Te)
    }
  },
  41396: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ke
    });
    var Be = Pe(39681),
      fe = Pe(39788),
      Ee = Pe(39771),
      Ne = Pe(39693),
      Qe = Pe(39686);

    function Fe(ee) {
      return `\n\t\t\t\t${(0,Qe.s)(ee,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, Qe.A)(ee, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, Qe.A)(ee, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, Qe.m)(ee, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function ge(ee, Me) {
      let Pe = (0, Qe.yb)(ee, "skele" + (Me - 1));
      for (let fe = Me - 2; fe >= 0; fe--) Pe = (0, Qe.mb)(ee, `boneIdx == ${fe}`, (0, Qe.yb)(ee, `skele${fe}`), Pe);
      const Be = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,Qe.A)(ee,"int","boneIdx",(0,Qe.ub)(ee,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Qe.A)(ee,"vec3","bone",Pe)}\n\t\t\t\t${(0,Qe.A)(ee,"vec2","pivot",(0,Qe.m)(ee,"vec2","0.0",`${(0,Qe.Ib)(ee,"position")}.z`))}\n\t\t\t\t${(0,Qe.Z)(ee)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${Be}));`:`positionUpdated.yz += ${Be};`}\n\t\t`
    }

    function Ue(ee) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Qe.m)(ee,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Ke = {
        x: 0,
        y: 0,
        z: 0,
        sU(ee, Me) {
          return this.x = ee[Me], this.y = ee[Me + 1], this.z = ee[Me + 2], this
        }
      },
      ke = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (ee, Me) => ({
          ...(0, Be.d)("CAPE"),
          BLOXD_CAPE_BONES: `${ee}`,
          BLOXD_CAPE_MAX_Y: (0, fe.tb)(Me)
        }),
        getUniforms(ee) {
          return (0, Ee.c)(function(ee) {
            const Me = [];
            for (let Pe = 0; Pe < ee; Pe++) Me.push({
              name: `skele${Pe}`,
              type: "highp vec3"
            });
            return Me
          }(this.skeleLen), "vertex", ee)
        },
        bind(ee) {
          for (let Me = 0; Me < this.skeleLen; Me++) ee.updateVector3(`skele${Me}`, Ke.sU(this.skele, 3 * Me))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(ee, Me) {
          return "vertex" !== ee ? null : {
            CUSTOM_VERTEX_DEFINITIONS: Fe(Me),
            CUSTOM_VERTEX_UPDATE_POSITION: ge(Me, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: Ue(Me)
          }
        }
      };
    (0, Ne.m)(ke)
  },
  41295: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ue,
      e: () => Ke
    });
    var Be = Pe(39681),
      fe = Pe(39771),
      Ee = Pe(39686),
      Ne = Pe(39693);
    const Qe = "bloxdTextLodBias",
      Fe = [{
        name: Qe,
        type: "float"
      }],
      ge = "bloxdTextSample",
      Ue = {
        planes: -.5,
        boards: -.5
      },
      Ke = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, Be.d)("TEXT_SAMPLER"),
        getUniforms: ee => (0, fe.c)(Fe, "fragment", ee),
        bind(ee) {
          ee.updateFloat(Qe, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(ee, Me) {
          if ("fragment" !== ee) return null;
          const Pe = (0, Ee.I)(Me, `vec4 ${ge}(sampler2D s, vec2 uv, float bias)`, `fn ${ge}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            Be = (0, Ee.I)(Me, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            fe = `${(0,Ee.S)(Me,"vDiffuseUV")} + uvOffset`,
            Ne = (0, Ee.I)(Me, `${ge}(diffuseSampler, ${fe}, ${(0,Ee.yb)(Me,Qe)})`, `${ge}(diffuseSampler, diffuseSamplerSampler, ${fe}, ${(0,Ee.yb)(Me,Qe)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${Pe} {\n\t\t\t\t\t${(0,Ee.A)(Me,"vec4","texel",Be)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Ee.m)(Me,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Ee.m)(Me,"vec3","0.0")}, ${(0,Ee.m)(Me,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Ee.B)(Me)]: `baseColor = ${Ne};`
          }
        }
      };
    (0, Ne.m)(Ke)
  },
  43916: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      CapeMaterialPlugin: () => Se,
      HueTintMaterialPlugin: () => re,
      LifeformMaterialPlugin: () => Ie,
      OverlayMaterialPlugin: () => De
    });
    var Be = Pe(43922),
      fe = Pe(40521);
    class Ee extends((0, Be.f)(fe.c)) {}(0, Be.j)(fe.c, Ee);
    var Ne = Pe(39780);
    class Qe extends((0, Be.f)(Ne.f)) {}(0, Be.j)(Ne.f, Qe);
    var Fe = Pe(40331);
    class ge extends((0, Be.f)(Fe.h)) {}(0, Be.j)(Fe.h, ge);
    var Ue = Pe(39804),
      Ke = Pe(43273),
      ke = Pe(39795);
    class ie extends((0, Be.f)(ke.h)) {
      constructor(ee, Me, Pe) {
        super(ee, Me, Pe), (0, Ue.g)(ee)
      }
      dispose(ee) {
        (0, Ue.i)(this._material), super.dispose(ee)
      }
    }(0, Be.j)(ke.h, ie), (0, ke.k)({
      disableUnusedSpecularTerm: Be.e,
      isLightingDisabled: ee => ee instanceof Ke.StandardMaterial && ee.disableLighting
    });
    var de = Pe(41295);
    class me extends((0, Be.f)(de.e)) {}(0, Be.j)(de.e, me);
    var Oe = Pe(41396),
      Re = Pe(39679),
      ue = Pe(40653),
      Ze = Pe(39792);
    class Se extends((0, Be.f)(Oe.c)) {}(0, Be.j)(Oe.c, Se);
    class re extends((0, Be.f)(Re.e)) {}(0, Be.j)(Re.e, re);
    class Ie extends((0, Be.f)(ue.o)) {}(0, Be.j)(ue.o, Ie);
    class De extends((0, Be.f)(Ze.c)) {}(0, Be.j)(Ze.c, De)
  },
  10335: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe,
      f: () => Ne,
      i: () => Qe,
      k: () => Fe
    });
    var Be = Pe(26);
    const fe = "touchSprintChanged";
    let Ee = !0;

    function Ne() {
      return Ee
    }

    function Qe(ee) {
      ee !== Ee && (Ee = ee, Be.i.cU(fe, ee))
    }

    function Fe(ee, Me) {
      return null !== ee && null !== Me && ee > Me
    }
  },
  43922: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Te,
      f: () => Ze,
      j: () => je
    });
    var Be = Pe(43273),
      fe = Pe(43926),
      Ee = Pe(43964),
      Ne = Pe(43932),
      Qe = Pe(40303),
      Fe = Pe(40307),
      ge = Pe(40310),
      Ue = Pe(40318),
      Ke = Pe(39767),
      ke = Pe(39730),
      ie = Pe(39734),
      de = Pe(43936),
      me = Pe(39693),
      Oe = Pe(39712),
      Re = Pe(39686);

    function ue(ee, Me) {
      return Object.assign((function(ee, Pe, Be, fe) {
        return Me(this.featureState, ee, Pe, Be, fe)
      }), {
        PK: ee
      })
    }

    function Ze(ee) {
      const Me = class extends de.b {
          constructor(Me, Pe) {
            const Be = (0, Oe.pb)(Me),
              fe = Be && (0, Oe.E)(Be, ee.name);
            for (var Ee = arguments.length, Ne = new Array(Ee > 2 ? Ee - 2 : 0), Qe = 2; Qe < Ee; Qe++) Ne[Qe - 2] = arguments[Qe];
            super(Me, ee.name, ee.priority, fe ? fe.defines : ee.defines(...Ne), !1), this.featureState = void 0, this.featureState = Pe, this._pluginManager._addPlugin(this), this._enable(!0), (0, Oe.G)(this._material, ee, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ee.className
          }
          isCompatible(ee) {
            return ee === Re.d.GLSL || ee === Re.d.WGSL
          }
        },
        Pe = (0, me.h)(ee);
      for (const [Be, fe] of Object.entries(me.c)) {
        const Ee = ee[Be];
        if (Ee) {
          const ee = Pe[Be];
          Object.defineProperty(Me.prototype, fe, {
            value: ue(Ee, ee),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Me
    }
    class Se extends(Ze(Qe.c)) {}
    var re = Pe(42842),
      Ie = Pe(43939),
      De = Pe(43944);

    function be(ee, Me, Pe) {
      return (0, De.f)(Pe, Me.urls, (() => async function(ee, Me, Pe) {
        const {
          width: Be
        } = ee[0].getSize(), fe = ee.map(((ee, Pe) => {
          var fe;
          const Ee = Math.round(ee.getSize().height / Be),
            Ne = null === Me || void 0 === Me ? void 0 : Me[Pe];
          return {
            pixels: Ne && Ne.byteLength === Be * Be * Ee * 4 ? Ne : null !== (fe = ve.get(ee.getInternalTexture())) && void 0 !== fe ? fe : ee._readPixelsSync(),
            layers: Ee
          }
        })), Ee = Math.min(Pe.xd().getCaps().texture2DArrayMaxLayerCount, 256), Qe = (0, De.c)(fe, Be, Ee).map((ee => {
          let {
            pixels: Me,
            layers: fe
          } = ee;
          return {
            atlas: new Ie.c(Me, Be, Be, fe, re.c.TEXTUREFORMAT_RGBA, Pe, !0, !1, Ne.d.NEAREST_NEAREST_MIPLINEAR),
            layers: fe
          }
        }));
        return ee.forEach(((ee, Me) => {
          const Be = ee.getInternalTexture();
          ve.has(Be) || (! function(ee, Me) {
            const Pe = Me.createRawTexture(new Uint8Array(4), 1, 1, re.c.TEXTUREFORMAT_RGBA, !1, !1, Ne.d.NEAREST_SAMPLINGMODE);
            ee._hardwareTexture.release(), Me.unbindAllTextures(), Pe._swapAndDie(ee, !1)
          }(Be, Pe.xd()), ve.set(Be, fe[Me].pixels))
        })), Qe
      }(ee, Me.pixels, Pe)))
    }
    const ve = new WeakMap;
    var ne = Pe(40327);
    class Ae extends(Ze(Fe.k)) {
      constructor(ee, Me) {
        super(ee, Me), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Me.textures.map((ee => ee.mirror)), Me.useWebGL2 && !Me.imagesPerAtlas.length && Me.textureAtlases.splice(0, Me.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ee, Me) => {
          ee.onLoadObservable.add((ee => {
            this.setTextureArrayData(ee, Me).catch((ee => {
              console.error(`Failed to build the texture arrays, at atlas ${Me}`, ee)
            }))
          }))
        })), (0, ne.i)(Me, ee.shaderLanguage)
      }
      async setTextureArrayData(ee, Me) {
        const Pe = this.featureState,
          {
            width: Be,
            height: fe
          } = ee.getSize(),
          Ee = this._material.shaderLanguage;
        if (!Pe.useWebGL2) return void(0, ne.f)(this._material, Pe, Me, Be, Math.round(fe / Be), Ee);
        if (this.loaded.add(Me), this.loaded.size < this.mirrors.length) return;
        const Ne = await be(this.mirrors, Pe.sources, this._material.oW());
        (0, ne.e)(this._material, Pe, Ne, Be, Ee)
      }
    }
    var ae = Pe(43950),
      oe = Pe(43307),
      we = Pe(39545),
      Je = Pe(43953),
      Xe = Pe(43423),
      le = Pe(43302),
      Ge = Pe(43903),
      Ve = Pe(39965),
      ye = Pe(43955);
    class Le extends ae.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const Ce = {
      Mesh: Je.c,
      TransformNode: Ge.e,
      jU: ae.e,
      VertexBuffer: ae.g,
      BoundingInfo: oe.d,
      qd: we.qd,
      ArenaBuffer: Le,
      SubMesh: le.e,
      VertexData: Xe.c,
      MirroredGeometry: ye.e,
      meshFromArrays: ye.i,
      plainMeshFromArrays: ye.k
    };
    (0, Ve.g)(Ce);
    var We = Pe(39804);
    class Ye extends(Ze(Ue.i)) {
      constructor(ee, Me) {
        if (super(ee, Me), ee instanceof Be.StandardMaterial && Me.dirLightCount > 0) {
          const Me = ee,
            Pe = Me._blockDirtyMechanism;
          Me._blockDirtyMechanism = !0, ee.disableLighting = !0, Me._blockDirtyMechanism = Pe;
          const Be = (0, Oe.pb)(ee);
          Be && (Be.disableLighting = !0, (0, Oe.mb)(Be))
        }(0, We.g)(ee)
      }
      dispose(ee) {
        (0, We.i)(this._material), super.dispose(ee)
      }
    }

    function Te(ee, Me) {
      if (!(Me instanceof Be.StandardMaterial) || Me.specularTexture) return;
      const {
        r: Pe,
        g: fe,
        b: Ee
      } = Me.specularColor;
      0 === Pe && 0 === fe && 0 === Ee && (ee.SPECULARTERM = !1)
    }(0, Ue.e)({
      disableUnusedSpecularTerm: Te
    });
    var xe = Pe(39738),
      He = Pe(39981);
    const qe = new RegExp(`^#define ${ge.b}\\s*$`, "m");
    class ze extends(Ze(ge.f)) {
      constructor(ee, Me) {
        super(ee, Me), this.Jd = !1, Me.ditherOnlyWhileFading && (He.g.add(ee), this.prewarmDitherTwins(ee))
      }
      prewarmDitherTwins(ee) {
        const Me = new WeakSet;
        ee.onEffectCreatedObservable.add((Pe => {
          let {
            effect: Be,
            subMesh: fe
          } = Pe;
          if (this.featureState.prewarmingDither || Me.has(Be)) return;
          Me.add(Be);
          const Ee = null === fe || void 0 === fe ? void 0 : fe.getMesh();
          Ee && !qe.test(Be.defines) && ee.oW().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Ee) || Me.delete(Be)
          }))
        }))
      }
      prewarmDither(ee) {
        if (this.Jd || ee.mG()) return !1;
        const Me = new le.e(0, 0, 0, 0, 0, ee, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ee, Me)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Me.effect
      }
      dispose(ee) {
        this.Jd = !0, super.dispose(ee)
      }
    }
    class pe extends(Ze(Ke.d)) {}
    const ce = new Map;

    function je(ee, Me) {
      ce.set(ee, Me)
    }
    je(Qe.c, Se), je(Fe.k, Ae), je(ge.f, ze), je(Ue.i, Ye), je(Ke.d, pe), (0, ke.c)({
      create: (ee, Me) => {
        const Pe = new Be.StandardMaterial(ee.name, Me);
        return (0, xe.l)(ee, Pe), Pe.detailMap._pluginDefineNames
      },
      write: (ee, Me, Pe) => {
        (0, xe.Q)(ee.mirror, Me, Pe)
      },
      addFeature: (ee, Me, Pe) => {
        const Be = ce.get(Me.feature);
        if (!Be) throw new Error(`${Me.feature.name} has no plugin class (registerPluginClass)`);
        new Be(ee.mirror, Me.state, ...Pe)
      },
      texture: (ee, Me, Pe) => {
        let {
          url: Be,
          noMipmap: fe,
          invertY: Ee,
          samplingMode: Qe,
          data: Fe,
          sets: ge
        } = Pe;
        if (!Fe) {
          const Pe = new Ne.d(Be, Me, fe, Ee, Qe);
          return Object.assign(Pe, ge), void(0, ie.A)(ee, Pe)
        }
        const Ue = {},
          Ke = new Promise(((ee, Me) => {
            Ue.onLoad = ee, Ue.onError = (ee, Pe) => {
              Me(new Error(`${Fe.context}: ${(null===Pe||void 0===Pe?void 0:Pe.message)||ee||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: ke,
            bytes: de,
            label: me
          } = Fe,
          Oe = {
            noMipmap: fe,
            invertY: !1,
            samplingMode: Qe,
            ...Ue,
            mimeType: ke,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Re = new Ne.d(null, Me, Oe);
        xe.o.set(Re, Ke), Object.assign(Re, ge), Re.updateURL(Be, de);
        const ue = Re.getInternalTexture();
        ue && (ue.label = me), ee.uvSet = Re.coordinatesIndex, ee.matrix.set((0, xe.J)(Re)), (0, ie.A)(ee, Re)
      },
      cube: (ee, Me, Pe) => {
        let {
          rootUrl: Be,
          files: Ee,
          noMipmap: Qe,
          luminance: Fe
        } = Pe;
        const {
          samplingMode: ge
        } = ee.sampler, Ue = ge === (0, ie.t)(Qe) ? null : () => {
          (0, xe.F)(Ke, ge)
        }, Ke = new fe.d(Be, Me, null, Qe, Ee, Ue, null, (0, ie.r)(Fe));
        Ke.coordinatesMode = Ne.d.SKYBOX_MODE, (0, ie.A)(ee, Ke)
      },
      canvas: (ee, Me, Pe) => {
        let {
          width: Be,
          height: fe,
          mipmaps: Qe,
          samplingMode: Fe,
          hasAlpha: ge = !1,
          wrap: Ue = Ne.d.CLAMP_ADDRESSMODE
        } = Pe;
        const Ke = new Ee.d(Me, {
          width: Be,
          height: fe
        }, ee, Qe, Fe);
        Ke.hasAlpha = ge, Ke.wrapU = Ue, Ke.wrapV = Ue;
        const ke = (0, xe.w)(Ke);
        return (0, xe.x)(ke, Ke), ke
      }
    })
  },
  43955: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ue,
      i: () => Ke,
      k: () => ke
    });
    var Be = Pe(43950),
      fe = Pe(43080),
      Ee = Pe(43307),
      Ne = Pe(43428),
      Qe = Pe(43953),
      Fe = Pe(43423),
      ge = Pe(39849);
    class Ue extends Ne.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ee, Me) => {
          this.releaseUnlessInstanced(Me)
        }, this.onLinked = null
      }
      link(ee) {
        var Me;
        (0, ge.m)(ee), this.model = ee, null === (Me = this.onLinked) || void 0 === Me || Me.call(this, ee)
      }
      relink() {
        this.release();
        const ee = [];
        for (const fe of Object.values(this._vertexBuffers))
          if (!fe.getIsInstanced()) {
            const {
              byteOffset: Me,
              byteStride: Pe,
              type: Be,
              normalized: Ee
            } = fe;
            ee.push({
              kind: fe.getKind(),
              data: fe.getData(),
              offset: Me,
              stride: Pe,
              components: fe.getSize(),
              glType: Be,
              isNormalized: Ee
            })
          } const Me = this._indices.length ? this._indices : null,
          {
            minimum: Pe,
            maximum: Be
          } = this.extend;
        this.link(new ge.f(ee, Me, this.getTotalVertices(), new Float64Array(Pe.GEe()), new Float64Array(Be.GEe())))
      }
      copy(ee) {
        if (!this.model) return super.copy(ee);
        const Me = new Ue(ee, this.oW()),
          Pe = this.VEe(void 0, !0);
        Pe && Me.setIndices(Pe);
        let Ne = !1;
        for (const Ee in this._vertexBuffers) {
          const ee = this._vertexBuffers[Ee],
            Pe = ee.getData();
          if (!Pe) continue;
          const Qe = ee.getSize(),
            {
              type: Fe,
              byteOffset: ge,
              byteStride: Ue,
              normalized: Ke
            } = ee;
          Ne ||= ee.isUpdatable();
          const ke = ee.getIsInstanced() ? (Pe instanceof Array ? 4 * Pe.length : Pe.byteLength) / Ue : this.getTotalVertices(),
            ie = (0, fe.r)(Pe, Qe, Fe, ge, Ue, ke, !0),
            de = {
              updatable: ee.isUpdatable(),
              stride: Qe,
              type: Fe,
              normalized: Ke,
              takeBufferOwnership: !0,
              instanced: ee.getIsInstanced()
            };
          Me.setVerticesBuffer(new Be.g(this.xd(), ie, Ee, de), ke)
        }
        return Me._updatable = Ne, Me._boundingInfo = new Ee.d(this.extend.minimum, this.extend.maximum), Me.relink(), Me
      }
      static mergeMeshes(ee, Me, Pe, Be, fe, Ee) {
        const Fe = ee[0].oW(),
          ge = new Qe.c(ee[0].name + "_merged", Fe),
          Ke = new Ue(Ne.b.RandomId(), Fe, void 0, !1, ge);
        try {
          if (!Qe.c.MergeMeshes(ee, Me, Pe, ge, fe, Ee)) return ge.dispose(), null
        } catch (ke) {
          throw ge.dispose(), ke
        }
        return Ke.relink(), ge
      }
      removeVerticesData(ee) {
        this.releaseUnlessInstanced(ee), super.removeVerticesData(ee)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ee) {
        var Me;
        ee && null !== (Me = this.getVertexBuffer(ee)) && void 0 !== Me && Me.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, ge.t)(this.model), this.model = null)
      }
    }

    function Ke(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Qe.c(ee, Pe);
      const fe = (0, ge.k)(Me),
        {
          positions: Ee,
          normals: Ke,
          uvs: ke,
          indices: ie,
          named: de = {}
        } = Me,
        me = new Fe.c;
      me.positions = Ee, me.normals = null !== Ke && void 0 !== Ke ? Ke : null, me.uvs = null !== ke && void 0 !== ke ? ke : null, me.indices = ie;
      const Oe = new Ue(Ne.b.RandomId(), Pe, me, !1, Be);
      for (const {
          kind: Ne,
          components: Qe
        }
        of fe.vertexAttributes) Ne in de && Be.setVerticesData(Ne, de[Ne], !1, Qe);
      return Oe.link(fe), Be
    }

    function ke(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const fe = new Qe.c(ee, Pe),
        {
          positions: Ee,
          normals: Ne,
          uvs: ge,
          indices: Ue
        } = Me;
      return Object.assign(new Fe.c, {
        positions: Ee,
        normals: Ne,
        uvs: ge,
        indices: Ue
      }).applyToMesh(fe, Be), fe
    }
  },
  43944: (ee, Me, Pe) => {
    function Be(ee, Me, Pe) {
      const Be = Me * Me * 4,
        fe = ee[0].layers,
        Ee = fe * (ee.length - 1) + ee[ee.length - 1].layers,
        Ne = new Uint8Array(Ee * Be);
      ee.forEach(((Me, Pe) => {
        const Ee = Pe + 1 < ee.length ? Math.min(Me.layers, fe) : Me.layers;
        Ne.set(new Uint8Array(Me.pixels.buffer, Me.pixels.byteOffset, Ee * Be), Pe * fe * Be)
      }));
      const Qe = Math.max(1, Math.min(Ee, Pe || Ee));
      if (Qe === Ee) return [{
        pixels: Ne,
        layers: Ee
      }];
      const Fe = [];
      for (let ge = 0; ge < Ee; ge += Qe) {
        const ee = Math.min(Ee, ge + Qe);
        Fe.push({
          pixels: Ne.slice(ge * Be, ee * Be),
          layers: ee - ge
        })
      }
      return Fe
    }
    Pe.d(Me, {
      c: () => Be,
      f: () => Ee
    });
    const fe = new WeakMap;

    function Ee(ee, Me, Pe) {
      var Be, Ee;
      const Ne = null !== (Be = fe.get(ee)) && void 0 !== Be ? Be : new Map;
      fe.set(ee, Ne);
      const Qe = null !== (Ee = Ne.get(Me[0])) && void 0 !== Ee ? Ee : [];
      Ne.set(Me[0], Qe);
      const Fe = Qe.find((ee => ee.urls.length === Me.length && ee.urls.every(((ee, Pe) => ee === Me[Pe]))));
      if (Fe) return Fe.built;
      const ge = {
        urls: [...Me],
        built: Pe()
      };
      return Qe.push(ge), ge.built.catch((() => {
        Qe.splice(Qe.indexOf(ge), 1)
      })), ge.built
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);