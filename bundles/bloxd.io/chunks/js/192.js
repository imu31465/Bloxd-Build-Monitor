export const id = 192;
export const ids = [192];
export const modules = {
  45527: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ne,
      e: () => ie,
      g: () => we,
      h: () => Ae,
      j: () => fe
    });
    var le = je(430),
      Me = je(2913),
      ae = je(151),
      Re = je(40907),
      ne = je(41162),
      Ye = je(40997),
      re = je(41378);
    class oe {
      constructor(ee, Qe) {
        this.pose = ee, this.nodes = void 0, this.nodes = ee.boneNames.map((ee => Qe.get(ee)))
      }
      get lengthSeconds() {
        return this.pose.clip.lengthSeconds
      }
      write(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.pose.pose(ee, Qe), (0, re.o)(this.pose, this.nodes)
      }
    }

    function Ke(ee) {
      ee.unfreezeWorldMatrix();
      for (const Qe of ee.getChildren()) Ke(Qe)
    }
    async function ie(ee, Qe, je, le) {
      let {
        keepTransforms: Me,
        backFaceCulling: ae
      } = le;
      const Re = await (0, Ye.k)(Qe, ee),
        ne = (0, Ye.f)(null !== je && void 0 !== je ? je : Qe, ee, void 0, ae);
      (0, Ye.l)(Re, ne, {
        keepTransforms: Me,
        backFaceCulling: ae,
        onProcessedMesh: Qe => {
          ee.dRe(Qe, !1), Qe.isVisible = !1
        }
      });
      for (const Ye of Re.rootNodes) Ke(Ye);
      return Re
    }

    function Ae(ee, Qe) {
      for (const je of [ee, ...ee.getChildMeshes()]) "isVisible" in je && (je.isVisible = Qe)
    }

    function we(ee) {
      const Qe = new Map;
      for (const je of ee.getNodes()) Qe.set(je.name, je);
      return Qe
    }

    function fe(ee, Qe, je, le) {
      Ae(ee, !0), (0, Ye.s)(ee, Qe.overlayColour), je.attachTransformNode(ee, le, je.getNamedNode(le, Qe.destNode))
    }
    class Ne {
      constructor(ee, Qe, je) {
        this.KN = ee, this.thinInstMgr = Qe, this.uE = je, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(ee) {
        const {
          modelGlb: Qe,
          texture: je,
          animation: le
        } = ee, Me = (0, Ye.j)(Qe, je);
        return Me in this.modelCache || (this.modelCache[Me] = (async () => {
          try {
            const Me = we(await ie(this.KN, Qe, je, (0, ne.i)(ee))),
              ae = void 0 === le ? null : (0, re.h)(le, (ee => {
                const Qe = Me.get(ee);
                return Qe ? (0, re.g)(Qe) : null
              }));
            return {
              nodesByName: Me,
              bones: null === ae ? null : new oe(ae, Me)
            }
          } catch (ae) {
            throw delete this.modelCache[Me], console.error(`Failed to load preview attachment ${Me}:`, ae), ae
          }
        })()), this.modelCache[Me]
      }
      async update(ee, Qe) {
        var je;
        const {
          thinInstMgr: ae,
          uE: Re
        } = this;
        this.cosmeticNames[ee] = Qe;
        const ne = this.attachmentsByType[ee];
        if (ne)
          for (const {
              mesh: Me,
              destNode: re,
              bones: oe,
              walkPosed: Ke
            }
            of ne) {
            null !== oe && (0, le.lb)(this.shownBones, oe), null === Ke || void 0 === Ke || Ke.write(0, 0), Ae(Me, !1);
            const ee = ae.getNamedNode(Re, re);
            ae.detachTransformNodeIfFound(Me, Re, ee)
          }
        this.attachmentsByType[ee] = [];
        const Ye = (0, Me.m)(ee, Qe);
        if (null !== Ye && void 0 !== Ye && null !== (je = Ye.attachments) && void 0 !== je && je.length)
          for (const le of Ye.attachments) {
            let je;
            try {
              je = await this.loadModel(le)
            } catch {
              continue
            }
            if (this.cosmeticNames[ee] !== Qe) return;
            const Me = je.nodesByName.get(le.modelNode);
            Me ? (fe(Me, le, ae, Re), this.attachmentsByType[ee].push({
              mesh: Me,
              modelGlb: le.modelGlb,
              destNode: le.destNode,
              nodesByName: je.nodesByName,
              bones: je.bones,
              walkBones: new Map,
              walkPosed: null
            }), null !== je.bones && this.shownBones.push(je.bones)) : console.error(`Preview attachment node ${le.modelNode} not found in ${le.modelGlb}`)
          }
      }
      writeWalk(ee, Qe, je) {
        for (const le in this.attachmentsByType)
          for (const Me of this.attachmentsByType[le]) {
            const le = null === Me.bones ? (0, ae.c)(ee.attachmentClips, Me.modelGlb) : void 0,
              Re = void 0 === le ? null : Pe(Me, le);
            null !== Re && (Re.write(Qe * Re.lengthSeconds, je), Me.walkPosed = 0 === je ? null : Re)
          }
      }
      writePoses(ee) {
        for (const Qe of this.shownBones) Qe.write(ee)
      }
    }

    function Pe(ee, Qe) {
      let je = ee.walkBones.get(Qe);
      if (void 0 === je) {
        const {
          nodesByName: le
        } = ee, Me = (0, re.h)(Qe, (ee => {
          const Qe = le.get(ee);
          return Qe ? (Qe.rotationQuaternion ??= Re.Quaternion.FromEulerVector(Qe.rotation), (0, re.g)(Qe)) : null
        }));
        je = null === Me ? null : new oe(Me, le), ee.walkBones.set(Qe, je)
      }
      return je
    }
  },
  45497: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      openMobLineupPreview: () => xe,
      openMobPreview: () => Xe,
      openPetPreview: () => Ee
    });
    var le = je(44253),
      Me = je(44504),
      ae = je(45500),
      Re = je(41040),
      ne = je(40907),
      Ye = je(44667),
      re = je(45523),
      oe = je(42347),
      Ke = je(40992),
      ie = je(40971),
      Ae = je(40899),
      we = je(42247),
      fe = je(42243),
      Ne = je(41962),
      Pe = je(41162),
      me = je(40997),
      pe = je(2981),
      ce = je(45527),
      ve = je(2913);
    const Se = new Map;

    function he(ee, Qe) {
      const je = function(ee) {
        return ee.flatMap((ee => {
          var Qe;
          let [je, le] = ee;
          const Me = void 0 === le || null === (Qe = (0, ve.m)(je, le)) || void 0 === Qe ? void 0 : Qe.attachments;
          return null !== Me && void 0 !== Me ? Me : []
        }))
      }(Qe).map((Qe => function(ee, Qe) {
        const {
          modelGlb: je,
          texture: le
        } = Qe, Me = (0, Pe.i)(Qe), ae = `${(0,me.j)(je,le)}|${Me.keepTransforms}`;
        let Re = Se.get(ae);
        return Re || (Re = (0, ce.e)(ee, je, le, Me).then(ce.g, (ee => {
          throw Se.delete(ae), ee
        })), Se.set(ae, Re)), Re
      }(ee, Qe).then((ee => ({
        attachment: Qe,
        nodes: ee
      })), (ee => (console.error(`Mob preview: could not load ${Qe.modelGlb}`, ee), null)))));
      return Promise.all(je).then((ee => ee.filter((ee => null !== ee))))
    }
    var Ge = je(42020),
      Fe = je(41991),
      ge = je(41656),
      te = je(41462);
    je(45533), je(44920), je(45538);
    const Be = 22,
      ze = 13,
      Le = Math.PI - Math.PI / 16,
      Te = 6,
      Ue = Math.PI / 4;
    let qe = null;
    const Je = {},
      We = new Map;

    function Ce() {
      if (null !== qe) return qe;
      const ee = document.createElement("canvas");
      ee.classList.add("MobPreviewCanvas");
      const Qe = new le.b(ee, !0, {
        preserveDrawingBuffer: !0
      });
      Qe.kRe = (0, pe.i)().CK.engine.kRe;
      const je = new Me.e(Qe);
      je.clearColor = new Re.e(0, 0, 0, 0), je.ambientColor = new Re.Color3(1, 1, 1);
      const re = new ae.d("PP", Math.PI / 2, Math.PI / 2, Be, ne.Qf.Zero(), je),
        oe = new Ye.d("light", new ne.Qf(-.1, 1, -.3), je);
      return oe.diffuse = new Re.Color3(1, 1, 1), oe.specular = new Re.Color3(1, 1, 1), oe.groundColor = new Re.Color3(.5, .5, .5), qe = {
        engine: Qe,
        KN: je,
        canvas: ee,
        camera: re
      }, qe
    }

    function ye(ee) {
      return Je[ee] ??= (0, Ne.s)(ee, Ce().KN, !0).catch((Qe => {
        throw delete Je[ee], Qe
      })), Je[ee]
    }

    function Ie(ee) {
      let Qe = We.get(ee);
      return Qe || (Qe = ge.y[ee].loadModel(Ce().KN, !1).then((ee => (ee.sG(!1), ee)), (Qe => {
        throw We.delete(ee), Qe
      })), We.set(ee, Qe)), Qe
    }

    function He() {
      return 2 * Be * Math.tan(Ce().camera.fov / 2)
    }

    function se(ee) {
      var Qe, je, le;
      let {
        mobType: Me,
        variation: ae,
        animation: Re
      } = ee, Ye = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const ve = null !== (Qe = null === Ye || void 0 === Ye ? void 0 : Ye.size) && void 0 !== Qe ? Qe : 1,
        Se = null !== (je = null === Ye || void 0 === Ye ? void 0 : Ye.cosmetics) && void 0 !== je ? je : [],
        Be = null !== (le = null === Ye || void 0 === Ye ? void 0 : Ye.YL) && void 0 !== le ? le : null;
      let Te = !1,
        Ue = null,
        qe = null;
      const {
        engine: Je,
        KN: We
      } = Ce(), se = We.onBeforeRenderObservable.add((() => {
        var ee;
        null === (ee = qe) || void 0 === ee || ee.render(Je.getDeltaTime())
      })), be = null === Be ? null : Ie(Be).catch((ee => (console.error(`Mob preview: could not load ${Be}`, ee), null)));
      return Promise.all([ye(Me), be, he(Ce().KN, Se)]).then((ee => {
        var Qe, je, le, he;
        let [Je, We, ye] = ee;
        if (Te) return;
        const Ie = (0, pe.i)().CK.XE,
          {
            hitBoxDimensions: se
          } = (0, oe.h)(Me),
          be = ze / Math.max(se.height, se.width);
        if (Ue = (0, Ne.i)(Me, be * ve, !0, !0), Ie.setPosition(Ue, Pe, -se.height * be / 2 + (null !== (Qe = null === Ye || void 0 === Ye ? void 0 : Ye.lift) && void 0 !== Qe ? Qe : 0) * He(), 0), Ie.setRotationEulerY(Ue, Le), Je.meshApi instanceof Fe.c && Se.length > 0) {
          for (const [ee, Qe] of Se) Je.meshApi.updatePlayerCosmetic(null, Ue, ee, Qe, !0);
          ! function(ee, Qe) {
            const je = (0, pe.i)().CK.XE;
            for (const {
                attachment: ae,
                nodes: Re
              }
              of ee) {
              const ee = Re.get(ae.modelNode);
              if (!ee) {
                console.error(`Mob preview: attachment node ${ae.modelNode} not found in ${ae.modelGlb}`);
                continue
              }
              let ne = null;
              try {
                ne = (0, me.e)(ee, `${ee.name}Worn`), (0, ce.j)(ne, ae, je, Qe)
              } catch (Me) {
                var le;
                console.error(`Mob preview: could not wear ${ae.modelNode} of ${ae.modelGlb}`, Me), null === (le = ne) || void 0 === le || le.dispose()
              }
            }
          }(ye, Ue)
        } else Je.meshApi.updateVariation(Ue, Me, null !== ae && void 0 !== ae ? ae : "default");
        null !== Be && null !== We && function(ee, Qe, je, le) {
          var Me;
          const ae = ge.y[ee],
            Re = (0, we.i)();
          (0, we.d)(ae, null === (Me = (0, Ge.e)(je).meshMetadata.heldItemPositionParams) || void 0 === Me ? void 0 : Me.itemOffset, Re);
          const Ye = te.c * Re.JK.y,
            oe = Re.usesQuaternion ? Re.quaternion : ne.Quaternion.FromEulerVector(Re.rotation),
            Ke = new re.c(`${Qe.name}Hand`, Ce().KN);
          Ke.position.fC((0, fe.c)(Re.position, oe, Ye, ae.heldModelOffsetY())), Ke.rotationQuaternion = oe, Ke.JK.set(Re.JK.x, Ye, Re.JK.z), Qe.clone(`${Qe.name}Held`, Ke).sG(!0);
          const ie = (0, pe.i)().CK.XE;
          ie.attachTransformNode(Ke, le, ie.getNamedNode(le, "ArmRightMesh"))
        }(Be, We, Me, Ue), Ie.set(Ue, "aOpacity", 1);
        const de = null !== (je = (0, Ge.e)(Me).meshMetadata.lifeformTypeForModelOverride) && void 0 !== je ? je : Me;
        qe = new Ae.AnimatorState, qe.thinInstMgr = Ie, qe.uE = Ue, qe.QRe = Ie.wRe(Ue, 0), qe.modelLifeformType = de, qe.nodeNameAliases = null !== (le = null === (he = (0, Ke.d)(de)) || void 0 === he ? void 0 : he.nodeNameAliases) && void 0 !== le ? le : null, qe.startAnimation(Re, ie.f.Movement)
      })).catch((ee => {
        console.error(`Mob preview: could not load ${Me}`, ee)
      })), () => {
        Te = !0, We.onBeforeRenderObservable.remove(se), null !== Ue && (0, pe.i)().CK.XE.delete(Ue)
      }
    }

    function be(ee, Qe) {
      return se({
        mobType: "NPC",
        variation: null,
        animation: ee.animation
      }, ee, Qe)
    }

    function de(ee) {
      let {
        mobType: Qe,
        variation: je,
        metaInfo: le,
        tamed: Me
      } = ee, ae = !1, Re = null, ne = 0;
      const Ye = (0, pe.i)(),
        re = Ye.CK.XE,
        oe = ee => {
          ne += Ue * (ee / 1e3) % (2 * Math.PI), re.setRotationEulerY(Re, ne)
        };
      return ye(Qe).then((ee => {
        if (ae) return;
        Re = (0, Ne.i)(Qe, Te, !0, !0), re.setPosition(Re, 0, -Te, 0), ee.meshApi.updateVariation(Re, Qe, je);
        const ne = {
          wool: "Sheared" !== le,
          saddle: "Saddled" === le,
          antlers: "Antlers" === le,
          collar: Me
        };
        for (const [Qe, je] of Object.entries(ne)) re.hasGroup(Re, Qe) && ee.meshApi.setMeshGroupVisibility(Re, Qe, je);
        re.set(Re, "aOpacity", 1), Ye.on("renderTickBegin", oe)
      })).catch((ee => {
        console.error(`Pet preview: could not load ${Qe}`, ee)
      })), () => {
        ae = !0, Ye.off("renderTickBegin", oe), null !== Re && re.delete(Re)
      }
    }
    class ke {
      constructor(ee, Qe) {
        this.place = Qe, this.remove = null;
        const {
          engine: je,
          KN: le,
          canvas: Me
        } = Ce();
        ee.appendChild(Me), je.resize(), je.runRenderLoop((() => {
          le.render()
        }))
      }
      show(ee) {
        var Qe;
        null === (Qe = this.remove) || void 0 === Qe || Qe.call(this), this.remove = this.place(ee)
      }
      resize(ee, Qe) {
        const {
          engine: je,
          canvas: le
        } = Ce();
        le.width = ee, le.height = Qe, je.resize()
      }
      close() {
        var ee;
        Ce().engine.stopRenderLoop(), null === (ee = this.remove) || void 0 === ee || ee.call(this), this.remove = null
      }
    }
    class Oe {
      constructor(ee) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new ke(ee, (() => () => {}))
      }
      show(ee) {
        ee.figures !== this.view.figures && this.preload(ee.figures), this.view = ee, this.place()
      }
      resize(ee, Qe) {
        this.preview.resize(ee, Qe), this.aspect = ee / Qe, this.place()
      }
      close() {
        this.preview.close();
        for (const ee of this.placed) null === ee || void 0 === ee || ee.remove();
        this.placed = []
      }
      preload(ee) {
        const Qe = () => {};
        ye("NPC").catch(Qe);
        for (const {
            YL: je,
            cosmetics: le
          }
          of ee) null !== je && Ie(je).catch(Qe), he(Ce().KN, le).catch(Qe)
      }
      place() {
        const {
          figures: ee,
          shown: Qe
        } = this.view, je = ee.map(((je, le) => {
          var Me;
          const ae = null !== (Me = this.placed[le]) && void 0 !== Me ? Me : null;
          if (!Qe[le]) return null === ae || void 0 === ae || ae.remove(), null;
          const Re = (ne = (le + .5) / ee.length, Ye = this.aspect, (.5 - ne) * He() * Ye);
          var ne, Ye;
          return null !== ae && ae.figure === je && ae.x === Re ? ae : (null === ae || void 0 === ae || ae.remove(), {
            figure: je,
            x: Re,
            remove: be(je, Re)
          })
        }));
        for (const le of this.placed.slice(ee.length)) null === le || void 0 === le || le.remove();
        this.placed = je
      }
    }

    function Xe(ee) {
      return new ke(ee, se)
    }

    function xe(ee) {
      return new Oe(ee)
    }

    function Ee(ee) {
      return new ke(ee, de)
    }
  },
  42788: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ie
    });
    var le = je(41061),
      Me = je(41175),
      ae = je(41160),
      Re = je(41077),
      ne = je(41069);

    function Ye(ee) {
      return `\n\t\t\t\t${(0,ne.s)(ee,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, ne.w)(ee, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, ne.w)(ee, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, ne.k)(ee, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function re(ee, Qe) {
      let je = (0, ne.pb)(ee, "skele" + (Qe - 1));
      for (let Me = Qe - 2; Me >= 0; Me--) je = (0, ne.jb)(ee, `boneIdx == ${Me}`, (0, ne.pb)(ee, `skele${Me}`), je);
      const le = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,ne.w)(ee,"int","boneIdx",(0,ne.lb)(ee,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,ne.w)(ee,"vec3","bone",je)}\n\t\t\t\t${(0,ne.w)(ee,"vec2","pivot",(0,ne.k)(ee,"vec2","0.0",`${(0,ne.vb)(ee,"position")}.z`))}\n\t\t\t\t${(0,ne.T)(ee)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${le}));`:`positionUpdated.yz += ${le};`}\n\t\t`
    }

    function oe(ee) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,ne.k)(ee,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Ke = {
        x: 0,
        y: 0,
        z: 0,
        wK(ee, Qe) {
          return this.x = ee[Qe], this.y = ee[Qe + 1], this.z = ee[Qe + 2], this
        }
      },
      ie = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (ee, Qe) => ({
          ...(0, le.b)("CAPE"),
          BLOXD_CAPE_BONES: `${ee}`,
          BLOXD_CAPE_MAX_Y: (0, Me.sb)(Qe)
        }),
        getUniforms(ee) {
          return (0, ae.d)(function(ee) {
            const Qe = [];
            for (let je = 0; je < ee; je++) Qe.push({
              name: `skele${je}`,
              type: "highp vec3"
            });
            return Qe
          }(this.skeleLen), "vertex", ee)
        },
        bind(ee) {
          for (let Qe = 0; Qe < this.skeleLen; Qe++) ee.updateVector3(`skele${Qe}`, Ke.wK(this.skele, 3 * Qe))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(ee, Qe) {
          return "vertex" !== ee ? null : {
            CUSTOM_VERTEX_DEFINITIONS: Ye(Qe),
            CUSTOM_VERTEX_UPDATE_POSITION: re(Qe, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: oe(Qe)
          }
        }
      };
    (0, Re.l)(ie)
  },
  42679: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      i: () => Ke
    });
    var le = je(41061),
      Me = je(41160),
      ae = je(41069),
      Re = je(41077);
    const ne = "bloxdTextLodBias",
      Ye = [{
        name: ne,
        type: "float"
      }],
      re = "bloxdTextSample",
      oe = {
        planes: -.5,
        boards: -.5
      },
      Ke = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, le.b)("TEXT_SAMPLER"),
        getUniforms: ee => (0, Me.d)(Ye, "fragment", ee),
        bind(ee) {
          ee.updateFloat(ne, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(ee, Qe) {
          if ("fragment" !== ee) return null;
          const je = (0, ae.A)(Qe, `vec4 ${re}(sampler2D s, vec2 uv, float bias)`, `fn ${re}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            le = (0, ae.A)(Qe, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            Me = `${(0,ae.J)(Qe,"vDiffuseUV")} + uvOffset`,
            Re = (0, ae.A)(Qe, `${re}(diffuseSampler, ${Me}, ${(0,ae.pb)(Qe,ne)})`, `${re}(diffuseSampler, diffuseSamplerSampler, ${Me}, ${(0,ae.pb)(Qe,ne)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${je} {\n\t\t\t\t\t${(0,ae.w)(Qe,"vec4","texel",le)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,ae.k)(Qe,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,ae.k)(Qe,"vec3","0.0")}, ${(0,ae.k)(Qe,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, ae.x)(Qe)]: `baseColor = ${Re};`
          }
        }
      };
    (0, Re.l)(Ke)
  },
  45538: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      CapeMaterialPlugin: () => ce,
      HueTintMaterialPlugin: () => ve,
      LifeformMaterialPlugin: () => Se,
      OverlayMaterialPlugin: () => he
    });
    var le = je(45544),
      Me = je(41874);
    class ae extends((0, le.f)(Me.e)) {}(0, le.j)(Me.e, ae);
    var Re = je(41170);
    class ne extends((0, le.f)(Re.f)) {}(0, le.j)(Re.f, ne);
    var Ye = je(41725);
    class re extends((0, le.f)(Ye.f)) {}(0, le.j)(Ye.f, re);
    var oe = je(41186),
      Ke = je(44687),
      ie = je(41183);
    class Ae extends((0, le.f)(ie.f)) {
      constructor(ee, Qe, je) {
        super(ee, Qe, je), (0, oe.i)(ee)
      }
      dispose(ee) {
        (0, oe.k)(this._material), super.dispose(ee)
      }
    }(0, le.j)(ie.f, Ae), (0, ie.j)({
      disableUnusedSpecularTerm: le.d,
      isLightingDisabled: ee => ee instanceof Ke.StandardMaterial && ee.disableLighting
    });
    var we = je(42679);
    class fe extends((0, le.f)(we.i)) {}(0, le.j)(we.i, fe);
    var Ne = je(42788),
      Pe = je(41055),
      me = je(41996),
      pe = je(41177);
    class ce extends((0, le.f)(Ne.d)) {}(0, le.j)(Ne.d, ce);
    class ve extends((0, le.f)(Pe.e)) {}(0, le.j)(Pe.e, ve);
    class Se extends((0, le.f)(me.k)) {}(0, le.j)(me.k, Se);
    class he extends((0, le.f)(pe.d)) {}(0, le.j)(pe.d, he)
  },
  11213: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      f: () => Re,
      g: () => ne,
      h: () => Ye
    });
    var le = je(28);
    const Me = "touchSprintChanged";
    let ae = !0;

    function Re() {
      return ae
    }

    function ne(ee) {
      ee !== ae && (ae = ee, le.i.iK(Me, ee))
    }

    function Ye(ee, Qe) {
      return null !== ee && null !== Qe && ee > Qe
    }
  },
  45544: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => be,
      f: () => pe,
      j: () => Ve
    });
    var le = je(44687),
      Me = je(45550),
      ae = je(45585),
      Re = je(45554),
      ne = je(41692),
      Ye = je(41696),
      re = je(41699),
      oe = je(41708),
      Ke = je(41149),
      ie = je(41094),
      Ae = je(41099),
      we = je(45563),
      fe = je(41077),
      Ne = je(41087),
      Pe = je(41069);

    function me(ee, Qe) {
      return Object.assign((function(ee, je, le, Me) {
        return Qe(this.featureState, ee, je, le, Me)
      }), {
        pK: ee
      })
    }

    function pe(ee) {
      const Qe = class extends we.c {
          constructor(Qe, je) {
            const le = (0, Ne.fb)(Qe),
              Me = le && (0, Ne.w)(le, ee.name);
            for (var ae = arguments.length, Re = new Array(ae > 2 ? ae - 2 : 0), ne = 2; ne < ae; ne++) Re[ne - 2] = arguments[ne];
            super(Qe, ee.name, ee.priority, Me ? Me.defines : ee.defines(...Re), !1), this.featureState = void 0, this.featureState = je, this._pluginManager._addPlugin(this), this._enable(!0), (0, Ne.A)(this._material, ee, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ee.className
          }
          isCompatible(ee) {
            return ee === Pe.c.GLSL || ee === Pe.c.WGSL
          }
        },
        je = (0, fe.g)(ee);
      for (const [le, Me] of Object.entries(fe.d)) {
        const ae = ee[le];
        if (ae) {
          const ee = je[le];
          Object.defineProperty(Qe.prototype, Me, {
            value: me(ae, ee),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Qe
    }
    class ce extends(pe(ne.b)) {}
    var ve = je(44253),
      Se = je(45565),
      he = je(45572);

    function Ge(ee, Qe, je) {
      return (0, he.f)(je, Qe.urls, (() => async function(ee, Qe, je) {
        const {
          width: le
        } = ee[0].getSize(), Me = ee.map(((ee, je) => {
          var Me;
          const ae = Math.round(ee.getSize().height / le),
            Re = null === Qe || void 0 === Qe ? void 0 : Qe[je];
          return {
            pixels: Re && Re.byteLength === le * le * ae * 4 ? Re : null !== (Me = Fe.get(ee.getInternalTexture())) && void 0 !== Me ? Me : ee._readPixelsSync(),
            layers: ae
          }
        })), ae = Math.min(je.Dw().getCaps().texture2DArrayMaxLayerCount, 256), ne = (0, he.c)(Me, le, ae).map((ee => {
          let {
            pixels: Qe,
            layers: Me
          } = ee;
          return {
            atlas: new Se.e(Qe, le, le, Me, ve.b.TEXTUREFORMAT_RGBA, je, !0, !1, Re.c.NEAREST_NEAREST_MIPLINEAR),
            layers: Me
          }
        }));
        return ee.forEach(((ee, Qe) => {
          const le = ee.getInternalTexture();
          Fe.has(le) || (! function(ee, Qe) {
            const je = Qe.createRawTexture(new Uint8Array(4), 1, 1, ve.b.TEXTUREFORMAT_RGBA, !1, !1, Re.c.NEAREST_SAMPLINGMODE);
            ee._hardwareTexture.release(), Qe.unbindAllTextures(), je._swapAndDie(ee, !1)
          }(le, je.Dw()), Fe.set(le, Me[Qe].pixels))
        })), ne
      }(ee, Qe.pixels, je)))
    }
    const Fe = new WeakMap;
    var ge = je(41717);
    class te extends(pe(Ye.g)) {
      constructor(ee, Qe) {
        super(ee, Qe), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Qe.textures.map((ee => ee.mirror)), Qe.useWebGL2 && !Qe.imagesPerAtlas.length && Qe.textureAtlases.splice(0, Qe.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ee, Qe) => {
          ee.onLoadObservable.add((ee => {
            this.setTextureArrayData(ee, Qe).catch((ee => {
              console.error(`Failed to build the texture arrays, at atlas ${Qe}`, ee)
            }))
          }))
        })), (0, ge.l)(Qe, ee.shaderLanguage)
      }
      async setTextureArrayData(ee, Qe) {
        const je = this.featureState,
          {
            width: le,
            height: Me
          } = ee.getSize(),
          ae = this._material.shaderLanguage;
        if (!je.useWebGL2) return void(0, ge.e)(this._material, je, Qe, le, Math.round(Me / le), ae);
        if (this.loaded.add(Qe), this.loaded.size < this.mirrors.length) return;
        const Re = await Ge(this.mirrors, je.sources, this._material.yE());
        (0, ge.c)(this._material, je, Re, le, ae)
      }
    }
    var Be = je(45576),
      ze = je(44725),
      Le = je(40907),
      Te = je(45580),
      Ue = je(44852),
      qe = je(44718),
      Je = je(45523),
      We = je(41346),
      Ce = je(45583);
    class ye extends Be.b {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const Ie = {
      Mesh: Te.e,
      TransformNode: Je.c,
      AK: Be.b,
      VertexBuffer: Be.d,
      BoundingInfo: ze.d,
      Qf: Le.Qf,
      ArenaBuffer: ye,
      SubMesh: qe.e,
      VertexData: Ue.b,
      MirroredGeometry: Ce.b,
      meshFromArrays: Ce.e,
      plainMeshFromArrays: Ce.i
    };
    (0, We.h)(Ie);
    var He = je(41186);
    class se extends(pe(oe.g)) {
      constructor(ee, Qe) {
        if (super(ee, Qe), ee instanceof le.StandardMaterial && Qe.dirLightCount > 0) {
          const Qe = ee,
            je = Qe._blockDirtyMechanism;
          Qe._blockDirtyMechanism = !0, ee.disableLighting = !0, Qe._blockDirtyMechanism = je;
          const le = (0, Ne.fb)(ee);
          le && (le.disableLighting = !0, (0, Ne.bb)(le))
        }(0, He.i)(ee)
      }
      dispose(ee) {
        (0, He.k)(this._material), super.dispose(ee)
      }
    }

    function be(ee, Qe) {
      if (!(Qe instanceof le.StandardMaterial) || Qe.specularTexture) return;
      const {
        r: je,
        g: Me,
        b: ae
      } = Qe.specularColor;
      0 === je && 0 === Me && 0 === ae && (ee.SPECULARTERM = !1)
    }(0, oe.f)({
      disableUnusedSpecularTerm: be
    });
    var de = je(41113),
      ke = je(41354);
    const Oe = new RegExp(`^#define ${re.e}\\s*$`, "m");
    class Xe extends(pe(re.i)) {
      constructor(ee, Qe) {
        super(ee, Qe), this.sw = !1, Qe.ditherOnlyWhileFading && (ke.e.add(ee), this.prewarmDitherTwins(ee))
      }
      prewarmDitherTwins(ee) {
        const Qe = new WeakSet;
        ee.onEffectCreatedObservable.add((je => {
          let {
            effect: le,
            subMesh: Me
          } = je;
          if (this.featureState.prewarmingDither || Qe.has(le)) return;
          Qe.add(le);
          const ae = null === Me || void 0 === Me ? void 0 : Me.getMesh();
          ae && !Oe.test(le.defines) && ee.yE().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(ae) || Qe.delete(le)
          }))
        }))
      }
      prewarmDither(ee) {
        if (this.sw || ee.mq()) return !1;
        const Qe = new qe.e(0, 0, 0, 0, 0, ee, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ee, Qe)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Qe.effect
      }
      dispose(ee) {
        this.sw = !0, super.dispose(ee)
      }
    }
    class xe extends(pe(Ke.b)) {}
    const Ee = new Map;

    function Ve(ee, Qe) {
      Ee.set(ee, Qe)
    }
    Ve(ne.b, ce), Ve(Ye.g, te), Ve(re.i, Xe), Ve(oe.g, se), Ve(Ke.b, xe), (0, ie.d)({
      create: (ee, Qe) => {
        const je = new le.StandardMaterial(ee.name, Qe);
        return (0, de.p)(ee, je), je.detailMap._pluginDefineNames
      },
      write: (ee, Qe, je) => {
        (0, de.P)(ee.mirror, Qe, je)
      },
      addFeature: (ee, Qe, je) => {
        const le = Ee.get(Qe.feature);
        if (!le) throw new Error(`${Qe.feature.name} has no plugin class (registerPluginClass)`);
        new le(ee.mirror, Qe.state, ...je)
      },
      texture: (ee, Qe, je) => {
        let {
          url: le,
          noMipmap: Me,
          invertY: ae,
          samplingMode: ne,
          data: Ye,
          sets: re
        } = je;
        if (!Ye) {
          const je = new Re.c(le, Qe, Me, ae, ne, null, ((ee, Qe) => {
            (0, Ae.T)(le, (0, Ae.gb)(ee, Qe))
          }));
          return Object.assign(je, re), void(0, Ae.J)(ee, je)
        }
        const oe = {},
          Ke = new Promise(((ee, Qe) => {
            oe.onLoad = ee, oe.onError = (ee, je) => {
              Qe(new Error(`${Ye.context}: ${(null===je||void 0===je?void 0:je.message)||ee||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: ie,
            bytes: we,
            label: fe
          } = Ye,
          Ne = {
            noMipmap: Me,
            invertY: !1,
            samplingMode: ne,
            ...oe,
            mimeType: ie,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Pe = new Re.c(null, Qe, Ne);
        de.s.set(Pe, Ke), Object.assign(Pe, re), Pe.updateURL(le, we);
        const me = Pe.getInternalTexture();
        me && (me.label = fe), ee.uvSet = Pe.coordinatesIndex, ee.matrix.set((0, de.H)(Pe)), (0, Ae.J)(ee, Pe)
      },
      cube: (ee, Qe, je) => {
        let {
          rootUrl: le,
          files: ae,
          noMipmap: ne,
          luminance: Ye
        } = je;
        const {
          samplingMode: re
        } = ee.sampler, oe = re === (0, Ae.z)(ne) ? null : () => {
          (0, de.G)(Ke, re)
        }, Ke = new Me.c(le, Qe, null, ne, ae, oe, null, (0, Ae.x)(Ye));
        Ke.coordinatesMode = Re.c.SKYBOX_MODE, (0, Ae.J)(ee, Ke)
      },
      canvas: (ee, Qe, je) => {
        let {
          width: le,
          height: Me,
          mipmaps: ne,
          samplingMode: Ye,
          hasAlpha: re = !1,
          wrap: oe = Re.c.CLAMP_ADDRESSMODE
        } = je;
        const Ke = new ae.b(Qe, {
          width: le,
          height: Me
        }, ee, ne, Ye);
        Ke.hasAlpha = re, Ke.wrapU = oe, Ke.wrapV = oe;
        const ie = (0, de.x)(Ke);
        return (0, de.A)(ie, Ke), ie
      }
    })
  },
  45583: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      e: () => Ke,
      i: () => ie
    });
    var le = je(45576),
      Me = je(44487),
      ae = je(44725),
      Re = je(44859),
      ne = je(45580),
      Ye = je(44852),
      re = je(41238);
    class oe extends Re.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ee, Qe) => {
          this.releaseUnlessInstanced(Qe)
        }, this.onLinked = null
      }
      link(ee) {
        var Qe;
        (0, re.i)(ee), this.model = ee, null === (Qe = this.onLinked) || void 0 === Qe || Qe.call(this, ee)
      }
      relink() {
        this.release();
        const ee = [];
        for (const Me of Object.values(this._vertexBuffers))
          if (!Me.getIsInstanced()) {
            const {
              byteOffset: Qe,
              byteStride: je,
              type: le,
              normalized: ae
            } = Me;
            ee.push({
              kind: Me.getKind(),
              data: Me.getData(),
              offset: Qe,
              stride: je,
              components: Me.getSize(),
              glType: le,
              isNormalized: ae
            })
          } const Qe = this._indices.length ? this._indices : null,
          {
            minimum: je,
            maximum: le
          } = this.extend;
        this.link(new re.d(ee, Qe, this.getTotalVertices(), new Float64Array(je.XRe()), new Float64Array(le.XRe())))
      }
      copy(ee) {
        if (!this.model) return super.copy(ee);
        const Qe = new oe(ee, this.yE()),
          je = this.xRe(void 0, !0);
        je && Qe.setIndices(je);
        let Re = !1;
        for (const ae in this._vertexBuffers) {
          const ee = this._vertexBuffers[ae],
            je = ee.getData();
          if (!je) continue;
          const ne = ee.getSize(),
            {
              type: Ye,
              byteOffset: re,
              byteStride: oe,
              normalized: Ke
            } = ee;
          Re ||= ee.isUpdatable();
          const ie = ee.getIsInstanced() ? (je instanceof Array ? 4 * je.length : je.byteLength) / oe : this.getTotalVertices(),
            Ae = (0, Me.q)(je, ne, Ye, re, oe, ie, !0),
            we = {
              updatable: ee.isUpdatable(),
              stride: ne,
              type: Ye,
              normalized: Ke,
              takeBufferOwnership: !0,
              instanced: ee.getIsInstanced()
            };
          Qe.setVerticesBuffer(new le.d(this.Dw(), Ae, ae, we), ie)
        }
        return Qe._updatable = Re, Qe._boundingInfo = new ae.d(this.extend.minimum, this.extend.maximum), Qe.relink(), Qe
      }
      static mergeMeshes(ee, Qe, je, le, Me, ae) {
        const Ye = ee[0].yE(),
          re = new ne.e(ee[0].name + "_merged", Ye),
          Ke = new oe(Re.b.RandomId(), Ye, void 0, !1, re);
        try {
          if (!ne.e.MergeMeshes(ee, Qe, je, re, Me, ae)) return re.dispose(), null
        } catch (ie) {
          throw re.dispose(), ie
        }
        return Ke.relink(), re
      }
      removeVerticesData(ee) {
        this.releaseUnlessInstanced(ee), super.removeVerticesData(ee)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ee) {
        var Qe;
        ee && null !== (Qe = this.getVertexBuffer(ee)) && void 0 !== Qe && Qe.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, re.r)(this.model), this.model = null)
      }
    }

    function Ke(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ne.e(ee, je);
      const Me = (0, re.h)(Qe),
        {
          positions: ae,
          normals: Ke,
          uvs: ie,
          indices: Ae,
          named: we = {}
        } = Qe,
        fe = new Ye.b;
      fe.positions = ae, fe.normals = null !== Ke && void 0 !== Ke ? Ke : null, fe.uvs = null !== ie && void 0 !== ie ? ie : null, fe.indices = Ae;
      const Ne = new oe(Re.b.RandomId(), je, fe, !1, le);
      for (const {
          kind: Re,
          components: ne
        }
        of Me.vertexAttributes) Re in we && le.setVerticesData(Re, we[Re], !1, ne);
      return Ne.link(Me), le
    }

    function ie(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Me = new ne.e(ee, je),
        {
          positions: ae,
          normals: Re,
          uvs: re,
          indices: oe
        } = Qe;
      return Object.assign(new Ye.b, {
        positions: ae,
        normals: Re,
        uvs: re,
        indices: oe
      }).applyToMesh(Me, le), Me
    }
  },
  45572: (ee, Qe, je) => {
    function le(ee, Qe, je) {
      const le = Qe * Qe * 4,
        Me = ee[0].layers,
        ae = Me * (ee.length - 1) + ee[ee.length - 1].layers,
        Re = new Uint8Array(ae * le);
      ee.forEach(((Qe, je) => {
        const ae = je + 1 < ee.length ? Math.min(Qe.layers, Me) : Qe.layers;
        Re.set(new Uint8Array(Qe.pixels.buffer, Qe.pixels.byteOffset, ae * le), je * Me * le)
      }));
      const ne = Math.max(1, Math.min(ae, je || ae));
      if (ne === ae) return [{
        pixels: Re,
        layers: ae
      }];
      const Ye = [];
      for (let re = 0; re < ae; re += ne) {
        const ee = Math.min(ae, re + ne);
        Ye.push({
          pixels: Re.slice(re * le, ee * le),
          layers: ee - re
        })
      }
      return Ye
    }
    je.d(Qe, {
      c: () => le,
      f: () => ae
    });
    const Me = new WeakMap;

    function ae(ee, Qe, je) {
      var le, ae;
      const Re = null !== (le = Me.get(ee)) && void 0 !== le ? le : new Map;
      Me.set(ee, Re);
      const ne = null !== (ae = Re.get(Qe[0])) && void 0 !== ae ? ae : [];
      Re.set(Qe[0], ne);
      const Ye = ne.find((ee => ee.urls.length === Qe.length && ee.urls.every(((ee, je) => ee === Qe[je]))));
      if (Ye) return Ye.built;
      const re = {
        urls: [...Qe],
        built: je()
      };
      return ne.push(re), re.built.catch((() => {
        ne.splice(ne.indexOf(re), 1)
      })), re.built
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);