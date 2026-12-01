export const id = 186;
export const ids = [186];
export const modules = {
  43716: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => qr,
      g: () => Sr,
      h: () => Nr,
      j: () => Rr,
      l: () => yr
    });
    var pr = tr(1362),
      sr = tr(3299),
      Kr = tr(39367),
      Cr = tr(39759);
    class br {
      constructor(rr, Lr) {
        this.pose = rr, this.nodes = void 0, this.nodes = rr.boneNames.map((rr => Lr.get(rr)))
      }
      write(rr) {
        this.pose.pose(rr), (0, Cr.q)(this.pose, this.nodes)
      }
    }

    function kr(rr) {
      rr.unfreezeWorldMatrix();
      for (const Lr of rr.getChildren()) kr(Lr)
    }
    async function Sr(rr, Lr, tr, pr) {
      let {
        keepTransforms: sr,
        backFaceCulling: Cr
      } = pr;
      const br = await (0, Kr.n)(Lr, rr),
        Sr = (0, Kr.g)(null !== tr && void 0 !== tr ? tr : Lr, rr, void 0, Cr);
      (0, Kr.r)(br, Sr, {
        keepTransforms: sr,
        backFaceCulling: Cr,
        onProcessedMesh: Lr => {
          rr.mKr(Lr, !1), Lr.isVisible = !1
        }
      });
      for (const Kr of br.rootNodes) kr(Kr);
      return br
    }

    function Rr(rr, Lr) {
      for (const tr of [rr, ...rr.getChildMeshes()]) "isVisible" in tr && (tr.isVisible = Lr)
    }

    function Nr(rr) {
      const Lr = new Map;
      for (const tr of rr.getNodes()) Lr.set(tr.name, tr);
      return Lr
    }

    function yr(rr, Lr, tr, pr) {
      Rr(rr, !0), (0, Kr.w)(rr, Lr.overlayColour), tr.attachTransformNode(rr, pr, tr.getNamedNode(pr, Lr.destNode))
    }
    class qr {
      constructor(rr, Lr, tr) {
        this.Se = rr, this.thinInstMgr = Lr, this.XM = tr, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(rr, Lr, tr) {
        const pr = (0, Kr.k)(rr, Lr);
        return pr in this.modelCache || (this.modelCache[pr] = (async () => {
          try {
            const pr = Nr(await Sr(this.Se, rr, Lr, {
                keepTransforms: void 0 !== tr,
                backFaceCulling: !1
              })),
              sr = void 0 === tr ? null : (0, Cr.m)(tr, (rr => {
                const Lr = pr.get(rr);
                return Lr ? (0, Cr.j)(Lr) : null
              }));
            return {
              nodesByName: pr,
              bones: null === sr ? null : new br(sr, pr)
            }
          } catch (sr) {
            throw delete this.modelCache[pr], console.error(`Failed to load preview attachment ${pr}:`, sr), sr
          }
        })()), this.modelCache[pr]
      }
      async update(rr, Lr) {
        var tr;
        const {
          thinInstMgr: Kr,
          XM: Cr
        } = this;
        this.cosmeticNames[rr] = Lr;
        const br = this.attachmentsByType[rr];
        if (br)
          for (const {
              mesh: sr,
              destNode: Sr,
              bones: Nr
            }
            of br) {
            null !== Nr && (0, pr.hb)(this.shownBones, Nr), Rr(sr, !1);
            const rr = Kr.getNamedNode(Cr, Sr);
            Kr.detachTransformNodeIfFound(sr, Cr, rr)
          }
        this.attachmentsByType[rr] = [];
        const kr = (0, sr.j)(rr, Lr);
        if (null !== kr && void 0 !== kr && null !== (tr = kr.attachments) && void 0 !== tr && tr.length)
          for (const pr of kr.attachments) {
            let tr;
            try {
              tr = await this.loadModel(pr.modelGlb, pr.texture, pr.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[rr] !== Lr) return;
            const sr = tr.nodesByName.get(pr.modelNode);
            sr ? (yr(sr, pr, Kr, Cr), this.attachmentsByType[rr].push({
              mesh: sr,
              destNode: pr.destNode,
              bones: tr.bones
            }), null !== tr.bones && this.shownBones.push(tr.bones)) : console.error(`Preview attachment node ${pr.modelNode} not found in ${pr.modelGlb}`)
          }
      }
      writePoses(rr) {
        for (const Lr of this.shownBones) Lr.write(rr)
      }
    }
  },
  43676: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      openMobLineupPreview: () => hr,
      openMobPreview: () => Mr,
      openPetPreview: () => mr
    });
    var pr = tr(42601),
      sr = tr(42860),
      Kr = tr(43684),
      Cr = tr(39402),
      br = tr(39277),
      kr = tr(43027),
      Sr = tr(43712),
      Rr = tr(40730),
      Nr = tr(39365),
      yr = tr(39341),
      qr = tr(39270),
      Br = tr(40630),
      ar = tr(40623),
      er = tr(40324),
      Zr = tr(39367),
      vr = tr(2600),
      wr = tr(43716),
      xr = tr(3299);
    const jr = new Map;

    function gr(rr, Lr) {
      const tr = function(rr) {
        return rr.flatMap((rr => {
          var Lr;
          let [tr, pr] = rr;
          const sr = void 0 === pr || null === (Lr = (0, xr.j)(tr, pr)) || void 0 === Lr ? void 0 : Lr.attachments;
          return null !== sr && void 0 !== sr ? sr : []
        }))
      }(Lr).map((Lr => function(rr, Lr) {
        let {
          modelGlb: tr,
          texture: pr,
          animation: sr
        } = Lr;
        const Kr = void 0 !== sr,
          Cr = `${(0,Zr.k)(tr,pr)}|${Kr}`;
        let br = jr.get(Cr);
        return br || (br = (0, wr.g)(rr, tr, pr, {
          keepTransforms: Kr,
          backFaceCulling: !1
        }).then(wr.h, (rr => {
          throw jr.delete(Cr), rr
        })), jr.set(Cr, br)), br
      }(rr, Lr).then((rr => ({
        attachment: Lr,
        nodes: rr
      })), (rr => (console.error(`Mob preview: could not load ${Lr.modelGlb}`, rr), null)))));
      return Promise.all(tr).then((rr => rr.filter((rr => null !== rr))))
    }
    var cr = tr(40373),
      lr = tr(40345),
      fr = tr(40027),
      ur = tr(39848);
    tr(43720), tr(43258), tr(43723);
    const Hr = 22,
      Er = 13,
      Yr = Math.PI - Math.PI / 16,
      Fr = 6,
      ir = Math.PI / 4;
    let nr = null;
    const Dr = {},
      Tr = new Map;

    function Jr() {
      if (null !== nr) return nr;
      const rr = document.createElement("canvas");
      rr.classList.add("MobPreviewCanvas");
      const Lr = new pr.e(rr, !0, {
        preserveDrawingBuffer: !0
      });
      Lr.GKr = (0, vr.g)().PN.engine.GKr;
      const tr = new sr.d(Lr);
      tr.clearColor = new Cr.d(0, 0, 0, 0), tr.ambientColor = new Cr.Color3(1, 1, 1);
      const Sr = new Kr.b("BZ", Math.PI / 2, Math.PI / 2, Hr, br.ra.Zero(), tr),
        Rr = new kr.e("light", new br.ra(-.1, 1, -.3), tr);
      return Rr.diffuse = new Cr.Color3(1, 1, 1), Rr.specular = new Cr.Color3(1, 1, 1), Rr.groundColor = new Cr.Color3(.5, .5, .5), nr = {
        engine: Lr,
        Se: tr,
        canvas: rr,
        camera: Sr
      }, nr
    }

    function Wr(rr) {
      return Dr[rr] ??= (0, er.t)(rr, Jr().Se, !0).catch((Lr => {
        throw delete Dr[rr], Lr
      })), Dr[rr]
    }

    function Pr(rr) {
      let Lr = Tr.get(rr);
      return Lr || (Lr = fr.x[rr].loadModel(Jr().Se, !1).then((rr => (rr.UH(!1), rr)), (Lr => {
        throw Tr.delete(rr), Lr
      })), Tr.set(rr, Lr)), Lr
    }

    function or() {
      return 2 * Hr * Math.tan(Jr().camera.fov / 2)
    }

    function Or(rr) {
      var Lr, tr, pr;
      let {
        mobType: sr,
        variation: Kr,
        animation: Cr
      } = rr, kr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, xr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const jr = null !== (Lr = null === kr || void 0 === kr ? void 0 : kr.size) && void 0 !== Lr ? Lr : 1,
        Hr = null !== (tr = null === kr || void 0 === kr ? void 0 : kr.cosmetics) && void 0 !== tr ? tr : [],
        Fr = null !== (pr = null === kr || void 0 === kr ? void 0 : kr.kY) && void 0 !== pr ? pr : null;
      let ir = !1,
        nr = null,
        Dr = null;
      const {
        engine: Tr,
        Se: Or
      } = Jr(), Ar = Or.onBeforeRenderObservable.add((() => {
        var rr;
        null === (rr = Dr) || void 0 === rr || rr.render(Tr.getDeltaTime())
      })), dr = null === Fr ? null : Pr(Fr).catch((rr => (console.error(`Mob preview: could not load ${Fr}`, rr), null)));
      return Promise.all([Wr(sr), dr, gr(Jr().Se, Hr)]).then((rr => {
        var Lr, tr, pr, gr;
        let [Tr, Wr, Pr] = rr;
        if (ir) return;
        const Or = (0, vr.g)().PN.YM,
          {
            hitBoxDimensions: Ar
          } = (0, Rr.c)(sr),
          dr = Er / Math.max(Ar.height, Ar.width);
        if (nr = (0, er.h)(sr, dr * jr, !0, !0), Or.setPosition(nr, xr, -Ar.height * dr / 2 + (null !== (Lr = null === kr || void 0 === kr ? void 0 : kr.lift) && void 0 !== Lr ? Lr : 0) * or(), 0), Or.setRotationEulerY(nr, Yr), Tr.meshApi instanceof lr.b && Hr.length > 0) {
          for (const [rr, Lr] of Hr) Tr.meshApi.updatePlayerCosmetic(null, nr, rr, Lr, !0);
          ! function(rr, Lr) {
            const tr = (0, vr.g)().PN.YM;
            for (const {
                attachment: Kr,
                nodes: Cr
              }
              of rr) {
              const rr = Cr.get(Kr.modelNode);
              if (!rr) {
                console.error(`Mob preview: attachment node ${Kr.modelNode} not found in ${Kr.modelGlb}`);
                continue
              }
              let br = null;
              try {
                br = (0, Zr.d)(rr, `${rr.name}Worn`), (0, wr.l)(br, Kr, tr, Lr)
              } catch (sr) {
                var pr;
                console.error(`Mob preview: could not wear ${Kr.modelNode} of ${Kr.modelGlb}`, sr), null === (pr = br) || void 0 === pr || pr.dispose()
              }
            }
          }(Pr, nr)
        } else Tr.meshApi.updateVariation(nr, sr, null !== Kr && void 0 !== Kr ? Kr : "default");
        null !== Fr && null !== Wr && function(rr, Lr, tr, pr) {
          var sr;
          const Kr = fr.x[rr],
            Cr = (0, Br.k)();
          (0, Br.f)(Kr, null === (sr = (0, cr.e)(tr).meshMetadata.heldItemPositionParams) || void 0 === sr ? void 0 : sr.itemOffset, Cr);
          const kr = ur.e * Cr.JN.y,
            Rr = Cr.usesQuaternion ? Cr.quaternion : br.Quaternion.FromEulerVector(Cr.rotation),
            Nr = new Sr.e(`${Lr.name}Hand`, Jr().Se);
          Nr.position.gJ((0, ar.b)(Cr.position, Rr, kr, Kr.heldModelOffsetY())), Nr.rotationQuaternion = Rr, Nr.JN.set(Cr.JN.x, kr, Cr.JN.z), Lr.clone(`${Lr.name}Held`, Nr).UH(!0);
          const yr = (0, vr.g)().PN.YM;
          yr.attachTransformNode(Nr, pr, yr.getNamedNode(pr, "ArmRightMesh"))
        }(Fr, Wr, sr, nr), Or.set(nr, "aOpacity", 1);
        const Ir = null !== (tr = (0, cr.e)(sr).meshMetadata.lifeformTypeForModelOverride) && void 0 !== tr ? tr : sr;
        Dr = new qr.AnimatorState, Dr.thinInstMgr = Or, Dr.XM = nr, Dr.RKr = Or.cKr(nr, 0), Dr.modelLifeformType = Ir, Dr.nodeNameAliases = null !== (pr = null === (gr = (0, Nr.d)(Ir)) || void 0 === gr ? void 0 : gr.nodeNameAliases) && void 0 !== pr ? pr : null, Dr.startAnimation(Cr, yr.f.Movement)
      })).catch((rr => {
        console.error(`Mob preview: could not load ${sr}`, rr)
      })), () => {
        ir = !0, Or.onBeforeRenderObservable.remove(Ar), null !== nr && (0, vr.g)().PN.YM.delete(nr)
      }
    }

    function Ar(rr, Lr) {
      return Or({
        mobType: "NPC",
        variation: null,
        animation: rr.animation
      }, rr, Lr)
    }

    function dr(rr) {
      let {
        mobType: Lr,
        variation: tr,
        metaInfo: pr,
        tamed: sr
      } = rr, Kr = !1, Cr = null, br = 0;
      const kr = (0, vr.g)(),
        Sr = kr.PN.YM,
        Rr = rr => {
          br += ir * (rr / 1e3) % (2 * Math.PI), Sr.setRotationEulerY(Cr, br)
        };
      return Wr(Lr).then((rr => {
        if (Kr) return;
        Cr = (0, er.h)(Lr, Fr, !0, !0), Sr.setPosition(Cr, 0, -Fr, 0), rr.meshApi.updateVariation(Cr, Lr, tr);
        const br = {
          wool: "Sheared" !== pr,
          saddle: "Saddled" === pr,
          antlers: "Antlers" === pr,
          collar: sr
        };
        for (const [Lr, tr] of Object.entries(br)) Sr.hasGroup(Cr, Lr) && rr.meshApi.setMeshGroupVisibility(Cr, Lr, tr);
        Sr.set(Cr, "aOpacity", 1), kr.on("renderTickBegin", Rr)
      })).catch((rr => {
        console.error(`Pet preview: could not load ${Lr}`, rr)
      })), () => {
        Kr = !0, kr.off("renderTickBegin", Rr), null !== Cr && Sr.delete(Cr)
      }
    }
    class Ir {
      constructor(rr, Lr) {
        this.place = Lr, this.remove = null;
        const {
          engine: tr,
          Se: pr,
          canvas: sr
        } = Jr();
        rr.appendChild(sr), tr.resize(), tr.runRenderLoop((() => {
          pr.render()
        }))
      }
      show(rr) {
        var Lr;
        null === (Lr = this.remove) || void 0 === Lr || Lr.call(this), this.remove = this.place(rr)
      }
      resize(rr, Lr) {
        const {
          engine: tr,
          canvas: pr
        } = Jr();
        pr.width = rr, pr.height = Lr, tr.resize()
      }
      close() {
        var rr;
        Jr().engine.stopRenderLoop(), null === (rr = this.remove) || void 0 === rr || rr.call(this), this.remove = null
      }
    }
    class Xr {
      constructor(rr) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new Ir(rr, (() => () => {}))
      }
      show(rr) {
        rr.figures !== this.view.figures && this.preload(rr.figures), this.view = rr, this.place()
      }
      resize(rr, Lr) {
        this.preview.resize(rr, Lr), this.aspect = rr / Lr, this.place()
      }
      close() {
        this.preview.close();
        for (const rr of this.placed) null === rr || void 0 === rr || rr.remove();
        this.placed = []
      }
      preload(rr) {
        const Lr = () => {};
        Wr("NPC").catch(Lr);
        for (const {
            kY: tr,
            cosmetics: pr
          }
          of rr) null !== tr && Pr(tr).catch(Lr), gr(Jr().Se, pr).catch(Lr)
      }
      place() {
        const {
          figures: rr,
          shown: Lr
        } = this.view, tr = rr.map(((tr, pr) => {
          var sr;
          const Kr = null !== (sr = this.placed[pr]) && void 0 !== sr ? sr : null;
          if (!Lr[pr]) return null === Kr || void 0 === Kr || Kr.remove(), null;
          const Cr = (br = (pr + .5) / rr.length, kr = this.aspect, (.5 - br) * or() * kr);
          var br, kr;
          return null !== Kr && Kr.figure === tr && Kr.x === Cr ? Kr : (null === Kr || void 0 === Kr || Kr.remove(), {
            figure: tr,
            x: Cr,
            remove: Ar(tr, Cr)
          })
        }));
        for (const pr of this.placed.slice(rr.length)) null === pr || void 0 === pr || pr.remove();
        this.placed = tr
      }
    }

    function Mr(rr) {
      return new Ir(rr, Or)
    }

    function hr(rr) {
      return new Xr(rr)
    }

    function mr(rr) {
      return new Ir(rr, dr)
    }
  },
  41143: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => yr
    });
    var pr = tr(39420),
      sr = tr(39542),
      Kr = tr(39532),
      Cr = tr(39439),
      br = tr(39423);

    function kr(rr) {
      return `\n\t\t\t\t${(0,br.w)(rr,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, br.z)(rr, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, br.z)(rr, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, br.p)(rr, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function Sr(rr, Lr) {
      let tr = (0, br.Bb)(rr, "skele" + (Lr - 1));
      for (let sr = Lr - 2; sr >= 0; sr--) tr = (0, br.rb)(rr, `boneIdx == ${sr}`, (0, br.Bb)(rr, `skele${sr}`), tr);
      const pr = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,br.z)(rr,"int","boneIdx",(0,br.wb)(rr,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,br.z)(rr,"vec3","bone",tr)}\n\t\t\t\t${(0,br.z)(rr,"vec2","pivot",(0,br.p)(rr,"vec2","0.0",`${(0,br.Jb)(rr,"position")}.z`))}\n\t\t\t\t${(0,br._)(rr)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${pr}));`:`positionUpdated.yz += ${pr};`}\n\t\t`
    }

    function Rr(rr) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,br.p)(rr,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Nr = {
        x: 0,
        y: 0,
        z: 0,
        aN(rr, Lr) {
          return this.x = rr[Lr], this.y = rr[Lr + 1], this.z = rr[Lr + 2], this
        }
      },
      yr = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (rr, Lr) => ({
          ...(0, pr.b)("CAPE"),
          BLOXD_CAPE_BONES: `${rr}`,
          BLOXD_CAPE_MAX_Y: (0, sr.tb)(Lr)
        }),
        getUniforms(rr) {
          return (0, Kr.b)(function(rr) {
            const Lr = [];
            for (let tr = 0; tr < rr; tr++) Lr.push({
              name: `skele${tr}`,
              type: "highp vec3"
            });
            return Lr
          }(this.skeleLen), "vertex", rr)
        },
        bind(rr) {
          for (let Lr = 0; Lr < this.skeleLen; Lr++) rr.updateVector3(`skele${Lr}`, Nr.aN(this.skele, 3 * Lr))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(rr, Lr) {
          return "vertex" !== rr ? null : {
            CUSTOM_VERTEX_DEFINITIONS: kr(Lr),
            CUSTOM_VERTEX_UPDATE_POSITION: Sr(Lr, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: Rr(Lr)
          }
        }
      };
    (0, Cr.m)(yr)
  },
  41039: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Rr,
      i: () => Nr
    });
    var pr = tr(39420),
      sr = tr(39532),
      Kr = tr(39423),
      Cr = tr(39439);
    const br = "bloxdTextLodBias",
      kr = [{
        name: br,
        type: "float"
      }],
      Sr = "bloxdTextSample",
      Rr = {
        planes: -.5,
        boards: -.5
      },
      Nr = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, pr.b)("TEXT_SAMPLER"),
        getUniforms: rr => (0, sr.b)(kr, "fragment", rr),
        bind(rr) {
          rr.updateFloat(br, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(rr, Lr) {
          if ("fragment" !== rr) return null;
          const tr = (0, Kr.E)(Lr, `vec4 ${Sr}(sampler2D s, vec2 uv, float bias)`, `fn ${Sr}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            pr = (0, Kr.E)(Lr, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            sr = `${(0,Kr.S)(Lr,"vDiffuseUV")} + uvOffset`,
            Cr = (0, Kr.E)(Lr, `${Sr}(diffuseSampler, ${sr}, ${(0,Kr.Bb)(Lr,br)})`, `${Sr}(diffuseSampler, diffuseSamplerSampler, ${sr}, ${(0,Kr.Bb)(Lr,br)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${tr} {\n\t\t\t\t\t${(0,Kr.z)(Lr,"vec4","texel",pr)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Kr.p)(Lr,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Kr.p)(Lr,"vec3","0.0")}, ${(0,Kr.p)(Lr,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Kr.A)(Lr)]: `baseColor = ${Cr};`
          }
        }
      };
    (0, Cr.m)(Nr)
  },
  43723: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      CapeMaterialPlugin: () => xr,
      HueTintMaterialPlugin: () => jr,
      LifeformMaterialPlugin: () => gr,
      OverlayMaterialPlugin: () => cr
    });
    var pr = tr(43730),
      sr = tr(40242);
    class Kr extends((0, pr.i)(sr.c)) {}(0, pr.k)(sr.c, Kr);
    var Cr = tr(39538);
    class br extends((0, pr.i)(Cr.h)) {}(0, pr.k)(Cr.h, br);
    var kr = tr(40086);
    class Sr extends((0, pr.i)(kr.g)) {}(0, pr.k)(kr.g, Sr);
    var Rr = tr(39559),
      Nr = tr(43050),
      yr = tr(39553);
    class qr extends((0, pr.i)(yr.g)) {
      constructor(rr, Lr, tr) {
        super(rr, Lr, tr), (0, Rr.i)(rr)
      }
      dispose(rr) {
        (0, Rr.l)(this._material), super.dispose(rr)
      }
    }(0, pr.k)(yr.g, qr), (0, yr.j)({
      disableUnusedSpecularTerm: pr.e,
      isLightingDisabled: rr => rr instanceof Nr.StandardMaterial && rr.disableLighting
    });
    var Br = tr(41039);
    class ar extends((0, pr.i)(Br.i)) {}(0, pr.k)(Br.i, ar);
    var er = tr(41143),
      Zr = tr(39415),
      vr = tr(40357),
      wr = tr(39547);
    class xr extends((0, pr.i)(er.b)) {}(0, pr.k)(er.b, xr);
    class jr extends((0, pr.i)(Zr.b)) {}(0, pr.k)(Zr.b, jr);
    class gr extends((0, pr.i)(vr.k)) {}(0, pr.k)(vr.k, gr);
    class cr extends((0, pr.i)(wr.b)) {}(0, pr.k)(wr.b, cr)
  },
  10293: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr,
      f: () => Cr,
      h: () => br,
      j: () => kr
    });
    var pr = tr(33);
    const sr = "touchSprintChanged";
    let Kr = !0;

    function Cr() {
      return Kr
    }

    function br(rr) {
      rr !== Kr && (Kr = rr, pr.l.qN(sr, rr))
    }

    function kr(rr, Lr) {
      return null !== rr && null !== Lr && rr > Lr
    }
  },
  43730: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => dr,
      i: () => wr,
      k: () => Qr
    });
    var pr = tr(43050),
      sr = tr(43736),
      Kr = tr(43779),
      Cr = tr(43740),
      br = tr(40057),
      kr = tr(40065),
      Sr = tr(40070),
      Rr = tr(40075),
      Nr = tr(39519),
      yr = tr(39474),
      qr = tr(39483),
      Br = tr(43747),
      ar = tr(39439),
      er = tr(39457),
      Zr = tr(39423);

    function vr(rr, Lr) {
      return Object.assign((function(rr, tr, pr, sr) {
        return Lr(this.featureState, rr, tr, pr, sr)
      }), {
        xN: rr
      })
    }

    function wr(rr) {
      const Lr = class extends Br.d {
          constructor(Lr, tr) {
            const pr = (0, er.db)(Lr),
              sr = pr && (0, er.B)(pr, rr.name);
            for (var Kr = arguments.length, Cr = new Array(Kr > 2 ? Kr - 2 : 0), br = 2; br < Kr; br++) Cr[br - 2] = arguments[br];
            super(Lr, rr.name, rr.priority, sr ? sr.defines : rr.defines(...Cr), !1), this.featureState = void 0, this.featureState = tr, this._pluginManager._addPlugin(this), this._enable(!0), (0, er.E)(this._material, rr, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return rr.className
          }
          isCompatible(rr) {
            return rr === Zr.d.GLSL || rr === Zr.d.WGSL
          }
        },
        tr = (0, ar.i)(rr);
      for (const [pr, sr] of Object.entries(ar.d)) {
        const Kr = rr[pr];
        if (Kr) {
          const rr = tr[pr];
          Object.defineProperty(Lr.prototype, sr, {
            value: vr(Kr, rr),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Lr
    }
    class xr extends(wr(br.c)) {}
    var jr = tr(42601),
      gr = tr(43750),
      cr = tr(43759);

    function lr(rr, Lr, tr) {
      return (0, cr.i)(tr, Lr.urls, (() => async function(rr, Lr, tr) {
        const {
          width: pr
        } = rr[0].getSize(), sr = rr.map(((rr, tr) => {
          var sr;
          const Kr = Math.round(rr.getSize().height / pr),
            Cr = null === Lr || void 0 === Lr ? void 0 : Lr[tr];
          return {
            pixels: Cr && Cr.byteLength === pr * pr * Kr * 4 ? Cr : null !== (sr = fr.get(rr.getInternalTexture())) && void 0 !== sr ? sr : rr._readPixelsSync(),
            layers: Kr
          }
        })), Kr = Math.min(tr.zB().getCaps().texture2DArrayMaxLayerCount, 256), br = (0, cr.e)(sr, pr, Kr).map((rr => {
          let {
            pixels: Lr,
            layers: sr
          } = rr;
          return {
            atlas: new gr.e(Lr, pr, pr, sr, jr.e.TEXTUREFORMAT_RGBA, tr, !0, !1, Cr.b.NEAREST_NEAREST_MIPLINEAR),
            layers: sr
          }
        }));
        return rr.forEach(((rr, Lr) => {
          const pr = rr.getInternalTexture();
          fr.has(pr) || (! function(rr, Lr) {
            const tr = Lr.createRawTexture(new Uint8Array(4), 1, 1, jr.e.TEXTUREFORMAT_RGBA, !1, !1, Cr.b.NEAREST_SAMPLINGMODE);
            rr._hardwareTexture.release(), Lr.unbindAllTextures(), tr._swapAndDie(rr, !1)
          }(pr, tr.zB()), fr.set(pr, sr[Lr].pixels))
        })), br
      }(rr, Lr.pixels, tr)))
    }
    const fr = new WeakMap;
    var ur = tr(40080);
    class Hr extends(wr(kr.i)) {
      constructor(rr, Lr) {
        super(rr, Lr), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Lr.textures.map((rr => rr.mirror)), Lr.useWebGL2 && !Lr.imagesPerAtlas.length && Lr.textureAtlases.splice(0, Lr.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((rr, Lr) => {
          rr.onLoadObservable.add((rr => {
            this.setTextureArrayData(rr, Lr).catch((rr => {
              console.error(`Failed to build the texture arrays, at atlas ${Lr}`, rr)
            }))
          }))
        })), (0, ur.h)(Lr, rr.shaderLanguage)
      }
      async setTextureArrayData(rr, Lr) {
        const tr = this.featureState,
          {
            width: pr,
            height: sr
          } = rr.getSize(),
          Kr = this._material.shaderLanguage;
        if (!tr.useWebGL2) return void(0, ur.e)(this._material, tr, Lr, pr, Math.round(sr / pr), Kr);
        if (this.loaded.add(Lr), this.loaded.size < this.mirrors.length) return;
        const Cr = await lr(this.mirrors, tr.sources, this._material.rM());
        (0, ur.d)(this._material, tr, Cr, pr, Kr)
      }
    }
    var Er = tr(43761),
      Yr = tr(43092),
      Fr = tr(39277),
      ir = tr(43767),
      nr = tr(43195),
      Dr = tr(43079),
      Tr = tr(43712),
      Jr = tr(39726),
      Wr = tr(43774);
    class Pr extends Er.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const or = {
      Mesh: ir.c,
      TransformNode: Tr.e,
      BN: Er.e,
      VertexBuffer: Er.f,
      BoundingInfo: Yr.b,
      ra: Fr.ra,
      ArenaBuffer: Pr,
      SubMesh: Dr.e,
      VertexData: nr.b,
      MirroredGeometry: Wr.d,
      meshFromArrays: Wr.h,
      plainMeshFromArrays: Wr.i
    };
    (0, Jr.i)(or);
    var Or = tr(39559);
    class Ar extends(wr(Rr.k)) {
      constructor(rr, Lr) {
        if (super(rr, Lr), rr instanceof pr.StandardMaterial && Lr.dirLightCount > 0) {
          const Lr = rr,
            tr = Lr._blockDirtyMechanism;
          Lr._blockDirtyMechanism = !0, rr.disableLighting = !0, Lr._blockDirtyMechanism = tr;
          const pr = (0, er.db)(rr);
          pr && (pr.disableLighting = !0, (0, er.bb)(pr))
        }(0, Or.i)(rr)
      }
      dispose(rr) {
        (0, Or.l)(this._material), super.dispose(rr)
      }
    }

    function dr(rr, Lr) {
      if (!(Lr instanceof pr.StandardMaterial) || Lr.specularTexture) return;
      const {
        r: tr,
        g: sr,
        b: Kr
      } = Lr.specularColor;
      0 === tr && 0 === sr && 0 === Kr && (rr.SPECULARTERM = !1)
    }(0, Rr.g)({
      disableUnusedSpecularTerm: dr
    });
    var Ir = tr(39492),
      Xr = tr(39742);
    const Mr = new RegExp(`^#define ${Sr.c}\\s*$`, "m");
    class hr extends(wr(Sr.h)) {
      constructor(rr, Lr) {
        super(rr, Lr), this.oB = !1, Lr.ditherOnlyWhileFading && (Xr.d.add(rr), this.prewarmDitherTwins(rr))
      }
      prewarmDitherTwins(rr) {
        const Lr = new WeakSet;
        rr.onEffectCreatedObservable.add((tr => {
          let {
            effect: pr,
            subMesh: sr
          } = tr;
          if (this.featureState.prewarmingDither || Lr.has(pr)) return;
          Lr.add(pr);
          const Kr = null === sr || void 0 === sr ? void 0 : sr.getMesh();
          Kr && !Mr.test(pr.defines) && rr.rM().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Kr) || Lr.delete(pr)
          }))
        }))
      }
      prewarmDither(rr) {
        if (this.oB || rr.fn()) return !1;
        const Lr = new Dr.e(0, 0, 0, 0, 0, rr, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(rr, Lr)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Lr.effect
      }
      dispose(rr) {
        this.oB = !0, super.dispose(rr)
      }
    }
    class mr extends(wr(Nr.b)) {}
    const Gr = new Map;

    function Qr(rr, Lr) {
      Gr.set(rr, Lr)
    }
    Qr(br.c, xr), Qr(kr.i, Hr), Qr(Sr.h, hr), Qr(Rr.k, Ar), Qr(Nr.b, mr), (0, yr.e)({
      create: (rr, Lr) => {
        const tr = new pr.StandardMaterial(rr.name, Lr);
        return (0, Ir.l)(rr, tr), tr.detailMap._pluginDefineNames
      },
      write: (rr, Lr, tr) => {
        (0, Ir.P)(rr.mirror, Lr, tr)
      },
      addFeature: (rr, Lr, tr) => {
        const pr = Gr.get(Lr.feature);
        if (!pr) throw new Error(`${Lr.feature.name} has no plugin class (registerPluginClass)`);
        new pr(rr.mirror, Lr.state, ...tr)
      },
      texture: (rr, Lr, tr) => {
        let {
          url: pr,
          noMipmap: sr,
          invertY: Kr,
          samplingMode: br,
          data: kr,
          sets: Sr
        } = tr;
        if (!kr) {
          const tr = new Cr.b(pr, Lr, sr, Kr, br);
          return Object.assign(tr, Sr), void(0, qr.G)(rr, tr)
        }
        const Rr = {},
          Nr = new Promise(((rr, Lr) => {
            Rr.onLoad = rr, Rr.onError = (rr, tr) => {
              Lr(new Error(`${kr.context}: ${(null===tr||void 0===tr?void 0:tr.message)||rr||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: yr,
            bytes: Br,
            label: ar
          } = kr,
          er = {
            noMipmap: sr,
            invertY: !1,
            samplingMode: br,
            ...Rr,
            mimeType: yr,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Zr = new Cr.b(null, Lr, er);
        Ir.p.set(Zr, Nr), Object.assign(Zr, Sr), Zr.updateURL(pr, Br);
        const vr = Zr.getInternalTexture();
        vr && (vr.label = ar), rr.uvSet = Zr.coordinatesIndex, rr.matrix.set((0, Ir.G)(Zr)), (0, qr.G)(rr, Zr)
      },
      cube: (rr, Lr, tr) => {
        let {
          rootUrl: pr,
          files: Kr,
          noMipmap: br,
          luminance: kr
        } = tr;
        const {
          samplingMode: Sr
        } = rr.sampler, Rr = Sr === (0, qr.w)(br) ? null : () => {
          (0, Ir.F)(Nr, Sr)
        }, Nr = new sr.b(pr, Lr, null, br, Kr, Rr, null, (0, qr.s)(kr));
        Nr.coordinatesMode = Cr.b.SKYBOX_MODE, (0, qr.G)(rr, Nr)
      },
      canvas: (rr, Lr, tr) => {
        let {
          width: pr,
          height: sr,
          mipmaps: br,
          samplingMode: kr,
          hasAlpha: Sr = !1,
          wrap: Rr = Cr.b.CLAMP_ADDRESSMODE
        } = tr;
        const Nr = new Kr.b(Lr, {
          width: pr,
          height: sr
        }, rr, br, kr);
        Nr.hasAlpha = Sr, Nr.wrapU = Rr, Nr.wrapV = Rr;
        const yr = (0, Ir.u)(Nr);
        return (0, Ir.x)(yr, Nr), yr
      }
    })
  },
  43774: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr,
      h: () => Nr,
      i: () => yr
    });
    var pr = tr(43761),
      sr = tr(42830),
      Kr = tr(43092),
      Cr = tr(43197),
      br = tr(43767),
      kr = tr(43195),
      Sr = tr(39610);
    class Rr extends Cr.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (rr, Lr) => {
          this.releaseUnlessInstanced(Lr)
        }, this.onLinked = null
      }
      link(rr) {
        var Lr;
        (0, Sr.r)(rr), this.model = rr, null === (Lr = this.onLinked) || void 0 === Lr || Lr.call(this, rr)
      }
      relink() {
        this.release();
        const rr = [];
        for (const sr of Object.values(this._vertexBuffers))
          if (!sr.getIsInstanced()) {
            const {
              byteOffset: Lr,
              byteStride: tr,
              type: pr,
              normalized: Kr
            } = sr;
            rr.push({
              kind: sr.getKind(),
              data: sr.getData(),
              offset: Lr,
              stride: tr,
              components: sr.getSize(),
              glType: pr,
              isNormalized: Kr
            })
          } const Lr = this._indices.length ? this._indices : null,
          {
            minimum: tr,
            maximum: pr
          } = this.extend;
        this.link(new Sr.i(rr, Lr, this.getTotalVertices(), new Float64Array(tr.VKr()), new Float64Array(pr.VKr())))
      }
      copy(rr) {
        if (!this.model) return super.copy(rr);
        const Lr = new Rr(rr, this.rM()),
          tr = this.zKr(void 0, !0);
        tr && Lr.setIndices(tr);
        let Cr = !1;
        for (const Kr in this._vertexBuffers) {
          const rr = this._vertexBuffers[Kr],
            tr = rr.getData();
          if (!tr) continue;
          const br = rr.getSize(),
            {
              type: kr,
              byteOffset: Sr,
              byteStride: Rr,
              normalized: Nr
            } = rr;
          Cr ||= rr.isUpdatable();
          const yr = rr.getIsInstanced() ? (tr instanceof Array ? 4 * tr.length : tr.byteLength) / Rr : this.getTotalVertices(),
            qr = (0, sr.v)(tr, br, kr, Sr, Rr, yr, !0),
            Br = {
              updatable: rr.isUpdatable(),
              stride: br,
              type: kr,
              normalized: Nr,
              takeBufferOwnership: !0,
              instanced: rr.getIsInstanced()
            };
          Lr.setVerticesBuffer(new pr.f(this.zB(), qr, Kr, Br), yr)
        }
        return Lr._updatable = Cr, Lr._boundingInfo = new Kr.b(this.extend.minimum, this.extend.maximum), Lr.relink(), Lr
      }
      static mergeMeshes(rr, Lr, tr, pr, sr, Kr) {
        const kr = rr[0].rM(),
          Sr = new br.c(rr[0].name + "_merged", kr),
          Nr = new Rr(Cr.b.RandomId(), kr, void 0, !1, Sr);
        try {
          if (!br.c.MergeMeshes(rr, Lr, tr, Sr, sr, Kr)) return Sr.dispose(), null
        } catch (yr) {
          throw Sr.dispose(), yr
        }
        return Nr.relink(), Sr
      }
      removeVerticesData(rr) {
        this.releaseUnlessInstanced(rr), super.removeVerticesData(rr)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(rr) {
        var Lr;
        rr && null !== (Lr = this.getVertexBuffer(rr)) && void 0 !== Lr && Lr.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, Sr.B)(this.model), this.model = null)
      }
    }

    function Nr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new br.c(rr, tr);
      const sr = (0, Sr.n)(Lr),
        {
          positions: Kr,
          normals: Nr,
          uvs: yr,
          indices: qr,
          named: Br = {}
        } = Lr,
        ar = new kr.b;
      ar.positions = Kr, ar.normals = null !== Nr && void 0 !== Nr ? Nr : null, ar.uvs = null !== yr && void 0 !== yr ? yr : null, ar.indices = qr;
      const er = new Rr(Cr.b.RandomId(), tr, ar, !1, pr);
      for (const {
          kind: Cr,
          components: br
        }
        of sr.vertexAttributes) Cr in Br && pr.setVerticesData(Cr, Br[Cr], !1, br);
      return er.link(sr), pr
    }

    function yr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const sr = new br.c(rr, tr),
        {
          positions: Kr,
          normals: Cr,
          uvs: Sr,
          indices: Rr
        } = Lr;
      return Object.assign(new kr.b, {
        positions: Kr,
        normals: Cr,
        uvs: Sr,
        indices: Rr
      }).applyToMesh(sr, pr), sr
    }
  },
  43759: (rr, Lr, tr) => {
    function pr(rr, Lr, tr) {
      const pr = Lr * Lr * 4,
        sr = rr[0].layers,
        Kr = sr * (rr.length - 1) + rr[rr.length - 1].layers,
        Cr = new Uint8Array(Kr * pr);
      rr.forEach(((Lr, tr) => {
        const Kr = tr + 1 < rr.length ? Math.min(Lr.layers, sr) : Lr.layers;
        Cr.set(new Uint8Array(Lr.pixels.buffer, Lr.pixels.byteOffset, Kr * pr), tr * sr * pr)
      }));
      const br = Math.max(1, Math.min(Kr, tr || Kr));
      if (br === Kr) return [{
        pixels: Cr,
        layers: Kr
      }];
      const kr = [];
      for (let Sr = 0; Sr < Kr; Sr += br) {
        const rr = Math.min(Kr, Sr + br);
        kr.push({
          pixels: Cr.slice(Sr * pr, rr * pr),
          layers: rr - Sr
        })
      }
      return kr
    }
    tr.d(Lr, {
      e: () => pr,
      i: () => Kr
    });
    const sr = new WeakMap;

    function Kr(rr, Lr, tr) {
      var pr, Kr;
      const Cr = null !== (pr = sr.get(rr)) && void 0 !== pr ? pr : new Map;
      sr.set(rr, Cr);
      const br = null !== (Kr = Cr.get(Lr[0])) && void 0 !== Kr ? Kr : [];
      Cr.set(Lr[0], br);
      const kr = br.find((rr => rr.urls.length === Lr.length && rr.urls.every(((rr, tr) => rr === Lr[tr]))));
      if (kr) return kr.built;
      const Sr = {
        urls: [...Lr],
        built: tr()
      };
      return br.push(Sr), Sr.built.catch((() => {
        br.splice(br.indexOf(Sr), 1)
      })), Sr.built
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);