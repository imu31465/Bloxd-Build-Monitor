export const id = 191;
export const ids = [191];
export const modules = {
  45215: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      e: () => wb,
      i: () => Gb,
      m: () => Xb,
      p: () => Tb
    });
    var Yb = Qb(424),
      Vb = Qb(2891),
      Hb = Qb(134),
      Sb = Qb(40620),
      rb = Qb(40850),
      fb = Qb(40710),
      mb = Qb(41086);
    class Ab {
      constructor(bb, Lb) {
        this.pose = bb, this.nodes = void 0, this.nodes = bb.boneNames.map((bb => Lb.get(bb)))
      }
      get lengthSeconds() {
        return this.pose.clip.lengthSeconds
      }
      write(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.pose.pose(bb, Lb), (0, mb.p)(this.pose, this.nodes)
      }
    }

    function Fb(bb) {
      bb.unfreezeWorldMatrix();
      for (const Lb of bb.getChildren()) Fb(Lb)
    }
    async function wb(bb, Lb, Qb, Yb) {
      let {
        keepTransforms: Vb,
        backFaceCulling: Hb
      } = Yb;
      const Sb = await (0, fb.k)(Lb, bb),
        rb = (0, fb.e)(null !== Qb && void 0 !== Qb ? Qb : Lb, bb, void 0, Hb);
      (0, fb.l)(Sb, rb, {
        keepTransforms: Vb,
        backFaceCulling: Hb,
        onProcessedMesh: Lb => {
          bb.Mrb(Lb, !1), Lb.isVisible = !1
        }
      });
      for (const fb of Sb.rootNodes) Fb(fb);
      return Sb
    }

    function Xb(bb, Lb) {
      for (const Qb of [bb, ...bb.getChildMeshes()]) "isVisible" in Qb && (Qb.isVisible = Lb)
    }

    function Gb(bb) {
      const Lb = new Map;
      for (const Qb of bb.getNodes()) Lb.set(Qb.name, Qb);
      return Lb
    }

    function Tb(bb, Lb, Qb, Yb) {
      Xb(bb, !0), (0, fb.t)(bb, Lb.overlayColour), Qb.attachTransformNode(bb, Yb, Qb.getNamedNode(Yb, Lb.destNode))
    }
    class kb {
      constructor(bb, Lb, Qb) {
        this.hT = bb, this.thinInstMgr = Lb, this.p_ = Qb, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(bb) {
        const {
          modelGlb: Lb,
          texture: Qb,
          animation: Yb
        } = bb, Vb = (0, fb.h)(Lb, Qb);
        return Vb in this.modelCache || (this.modelCache[Vb] = (async () => {
          try {
            const Vb = Gb(await wb(this.hT, Lb, Qb, (0, rb.e)(bb))),
              Hb = void 0 === Yb ? null : (0, mb.i)(Yb, (bb => {
                const Lb = Vb.get(bb);
                return Lb ? (0, mb.h)(Lb) : null
              }));
            return {
              nodesByName: Vb,
              bones: null === Hb ? null : new Ab(Hb, Vb)
            }
          } catch (Hb) {
            throw delete this.modelCache[Vb], console.error(`Failed to load preview attachment ${Vb}:`, Hb), Hb
          }
        })()), this.modelCache[Vb]
      }
      async update(bb, Lb) {
        var Qb;
        const {
          thinInstMgr: Hb,
          p_: Sb
        } = this;
        this.cosmeticNames[bb] = Lb;
        const rb = this.attachmentsByType[bb];
        if (rb)
          for (const {
              mesh: Vb,
              destNode: mb,
              bones: Ab,
              walkPosed: Fb
            }
            of rb) {
            null !== Ab && (0, Yb.gb)(this.shownBones, Ab), null === Fb || void 0 === Fb || Fb.write(0, 0), Xb(Vb, !1);
            const bb = Hb.getNamedNode(Sb, mb);
            Hb.detachTransformNodeIfFound(Vb, Sb, bb)
          }
        this.attachmentsByType[bb] = [];
        const fb = (0, Vb.k)(bb, Lb);
        if (null !== fb && void 0 !== fb && null !== (Qb = fb.attachments) && void 0 !== Qb && Qb.length)
          for (const Yb of fb.attachments) {
            let Qb;
            try {
              Qb = await this.loadModel(Yb)
            } catch {
              continue
            }
            if (this.cosmeticNames[bb] !== Lb) return;
            const Vb = Qb.nodesByName.get(Yb.modelNode);
            Vb ? (Tb(Vb, Yb, Hb, Sb), this.attachmentsByType[bb].push({
              mesh: Vb,
              modelGlb: Yb.modelGlb,
              destNode: Yb.destNode,
              nodesByName: Qb.nodesByName,
              bones: Qb.bones,
              walkBones: new Map,
              walkPosed: null
            }), null !== Qb.bones && this.shownBones.push(Qb.bones)) : console.error(`Preview attachment node ${Yb.modelNode} not found in ${Yb.modelGlb}`)
          }
      }
      writeWalk(bb, Lb, Qb) {
        for (const Yb in this.attachmentsByType)
          for (const Vb of this.attachmentsByType[Yb]) {
            const Yb = null === Vb.bones ? (0, Hb.b)(bb.attachmentClips, Vb.modelGlb) : void 0,
              Sb = void 0 === Yb ? null : ib(Vb, Yb);
            null !== Sb && (Sb.write(Lb * Sb.lengthSeconds, Qb), Vb.walkPosed = 0 === Qb ? null : Sb)
          }
      }
      writePoses(bb) {
        for (const Lb of this.shownBones) Lb.write(bb)
      }
    }

    function ib(bb, Lb) {
      let Qb = bb.walkBones.get(Lb);
      if (void 0 === Qb) {
        const {
          nodesByName: Yb
        } = bb, Vb = (0, mb.i)(Lb, (bb => {
          const Lb = Yb.get(bb);
          return Lb ? (Lb.rotationQuaternion ??= Sb.Quaternion.FromEulerVector(Lb.rotation), (0, mb.h)(Lb)) : null
        }));
        Qb = null === Vb ? null : new Ab(Vb, Yb), bb.walkBones.set(Lb, Qb)
      }
      return Qb
    }
  },
  45183: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      openMobLineupPreview: () => Ub,
      openMobPreview: () => Db,
      openPetPreview: () => Zb
    });
    var Yb = Qb(43994),
      Vb = Qb(44275),
      Hb = Qb(45190),
      Sb = Qb(40741),
      rb = Qb(40620),
      fb = Qb(44442),
      mb = Qb(45212),
      Ab = Qb(42060),
      Fb = Qb(40704),
      wb = Qb(40680),
      Xb = Qb(40612),
      Gb = Qb(41947),
      Tb = Qb(41940),
      kb = Qb(41683),
      ib = Qb(40850),
      ab = Qb(40710),
      lb = Qb(2962),
      Nb = Qb(45215),
      sb = Qb(2891);
    const xb = new Map;

    function zb(bb, Lb) {
      const Qb = function(bb) {
        return bb.flatMap((bb => {
          var Lb;
          let [Qb, Yb] = bb;
          const Vb = void 0 === Yb || null === (Lb = (0, sb.k)(Qb, Yb)) || void 0 === Lb ? void 0 : Lb.attachments;
          return null !== Vb && void 0 !== Vb ? Vb : []
        }))
      }(Lb).map((Lb => function(bb, Lb) {
        const {
          modelGlb: Qb,
          texture: Yb
        } = Lb, Vb = (0, ib.e)(Lb), Hb = `${(0,ab.h)(Qb,Yb)}|${Vb.keepTransforms}`;
        let Sb = xb.get(Hb);
        return Sb || (Sb = (0, Nb.e)(bb, Qb, Yb, Vb).then(Nb.i, (bb => {
          throw xb.delete(Hb), bb
        })), xb.set(Hb, Sb)), Sb
      }(bb, Lb).then((bb => ({
        attachment: Lb,
        nodes: bb
      })), (bb => (console.error(`Mob preview: could not load ${Lb.modelGlb}`, bb), null)))));
      return Promise.all(Qb).then((bb => bb.filter((bb => null !== bb))))
    }
    var Pb = Qb(41743),
      gb = Qb(41704),
      Jb = Qb(41375),
      eb = Qb(41200);
    Qb(45222), Qb(44679), Qb(45227);
    const Kb = 22,
      pb = 13,
      Mb = Math.PI - Math.PI / 16,
      ob = 6,
      jb = Math.PI / 4;
    let Ib = null;
    const Eb = {},
      Ob = new Map;

    function Bb() {
      if (null !== Ib) return Ib;
      const bb = document.createElement("canvas");
      bb.classList.add("MobPreviewCanvas");
      const Lb = new Yb.e(bb, !0, {
        preserveDrawingBuffer: !0
      });
      Lb.Irb = (0, lb.i)().eF.engine.Irb;
      const Qb = new Vb.c(Lb);
      Qb.clearColor = new Sb.c(0, 0, 0, 0), Qb.ambientColor = new Sb.Color3(1, 1, 1);
      const mb = new Hb.b("ri", Math.PI / 2, Math.PI / 2, Kb, rb.jG.Zero(), Qb),
        Ab = new fb.e("light", new rb.jG(-.1, 1, -.3), Qb);
      return Ab.diffuse = new Sb.Color3(1, 1, 1), Ab.specular = new Sb.Color3(1, 1, 1), Ab.groundColor = new Sb.Color3(.5, .5, .5), Ib = {
        engine: Lb,
        hT: Qb,
        canvas: bb,
        camera: mb
      }, Ib
    }

    function hb(bb) {
      return Eb[bb] ??= (0, kb.v)(bb, Bb().hT, !0).catch((Lb => {
        throw delete Eb[bb], Lb
      })), Eb[bb]
    }

    function tb(bb) {
      let Lb = Ob.get(bb);
      return Lb || (Lb = Jb.t[bb].loadModel(Bb().hT, !1).then((bb => (bb.NK(!1), bb)), (Lb => {
        throw Ob.delete(bb), Lb
      })), Ob.set(bb, Lb)), Lb
    }

    function Cb() {
      return 2 * Kb * Math.tan(Bb().camera.fov / 2)
    }

    function qb(bb) {
      var Lb, Qb, Yb;
      let {
        mobType: Vb,
        variation: Hb,
        animation: Sb
      } = bb, fb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, ib = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const sb = null !== (Lb = null === fb || void 0 === fb ? void 0 : fb.size) && void 0 !== Lb ? Lb : 1,
        xb = null !== (Qb = null === fb || void 0 === fb ? void 0 : fb.cosmetics) && void 0 !== Qb ? Qb : [],
        Kb = null !== (Yb = null === fb || void 0 === fb ? void 0 : fb.TE) && void 0 !== Yb ? Yb : null;
      let ob = !1,
        jb = null,
        Ib = null;
      const {
        engine: Eb,
        hT: Ob
      } = Bb(), qb = Ob.onBeforeRenderObservable.add((() => {
        var bb;
        null === (bb = Ib) || void 0 === bb || bb.render(Eb.getDeltaTime())
      })), ub = null === Kb ? null : tb(Kb).catch((bb => (console.error(`Mob preview: could not load ${Kb}`, bb), null)));
      return Promise.all([hb(Vb), ub, zb(Bb().hT, xb)]).then((bb => {
        var Lb, Qb, Yb, zb;
        let [Eb, Ob, hb] = bb;
        if (ob) return;
        const tb = (0, lb.i)().eF.e_,
          {
            hitBoxDimensions: qb
          } = (0, Ab.e)(Vb),
          ub = pb / Math.max(qb.height, qb.width);
        if (jb = (0, kb.i)(Vb, ub * sb, !0, !0), tb.setPosition(jb, ib, -qb.height * ub / 2 + (null !== (Lb = null === fb || void 0 === fb ? void 0 : fb.lift) && void 0 !== Lb ? Lb : 0) * Cb(), 0), tb.setRotationEulerY(jb, Mb), Eb.meshApi instanceof gb.c && xb.length > 0) {
          for (const [bb, Lb] of xb) Eb.meshApi.updatePlayerCosmetic(null, jb, bb, Lb, !0);
          ! function(bb, Lb) {
            const Qb = (0, lb.i)().eF.e_;
            for (const {
                attachment: Hb,
                nodes: Sb
              }
              of bb) {
              const bb = Sb.get(Hb.modelNode);
              if (!bb) {
                console.error(`Mob preview: attachment node ${Hb.modelNode} not found in ${Hb.modelGlb}`);
                continue
              }
              let rb = null;
              try {
                rb = (0, ab.b)(bb, `${bb.name}Worn`), (0, Nb.p)(rb, Hb, Qb, Lb)
              } catch (Vb) {
                var Yb;
                console.error(`Mob preview: could not wear ${Hb.modelNode} of ${Hb.modelGlb}`, Vb), null === (Yb = rb) || void 0 === Yb || Yb.dispose()
              }
            }
          }(hb, jb)
        } else Eb.meshApi.updateVariation(jb, Vb, null !== Hb && void 0 !== Hb ? Hb : "default");
        null !== Kb && null !== Ob && function(bb, Lb, Qb, Yb) {
          var Vb;
          const Hb = Jb.t[bb],
            Sb = (0, Gb.k)();
          (0, Gb.e)(Hb, null === (Vb = (0, Pb.c)(Qb).meshMetadata.heldItemPositionParams) || void 0 === Vb ? void 0 : Vb.itemOffset, Sb);
          const fb = eb.d * Sb.gF.y,
            Ab = Sb.usesQuaternion ? Sb.quaternion : rb.Quaternion.FromEulerVector(Sb.rotation),
            Fb = new mb.b(`${Lb.name}Hand`, Bb().hT);
          Fb.position.qD((0, Tb.d)(Sb.position, Ab, fb, Hb.heldModelOffsetY())), Fb.rotationQuaternion = Ab, Fb.gF.set(Sb.gF.x, fb, Sb.gF.z), Lb.clone(`${Lb.name}Held`, Fb).NK(!0);
          const wb = (0, lb.i)().eF.e_;
          wb.attachTransformNode(Fb, Yb, wb.getNamedNode(Yb, "ArmRightMesh"))
        }(Kb, Ob, Vb, jb), tb.set(jb, "aOpacity", 1);
        const cb = null !== (Qb = (0, Pb.c)(Vb).meshMetadata.lifeformTypeForModelOverride) && void 0 !== Qb ? Qb : Vb;
        Ib = new Xb.AnimatorState, Ib.thinInstMgr = tb, Ib.p_ = jb, Ib.ESb = tb.RSb(jb, 0), Ib.modelLifeformType = cb, Ib.nodeNameAliases = null !== (Yb = null === (zb = (0, Fb.b)(cb)) || void 0 === zb ? void 0 : zb.nodeNameAliases) && void 0 !== Yb ? Yb : null, Ib.startAnimation(Sb, wb.h.Movement)
      })).catch((bb => {
        console.error(`Mob preview: could not load ${Vb}`, bb)
      })), () => {
        ob = !0, Ob.onBeforeRenderObservable.remove(qb), null !== jb && (0, lb.i)().eF.e_.delete(jb)
      }
    }

    function ub(bb, Lb) {
      return qb({
        mobType: "NPC",
        variation: null,
        animation: bb.animation
      }, bb, Lb)
    }

    function cb(bb) {
      let {
        mobType: Lb,
        variation: Qb,
        metaInfo: Yb,
        tamed: Vb
      } = bb, Hb = !1, Sb = null, rb = 0;
      const fb = (0, lb.i)(),
        mb = fb.eF.e_,
        Ab = bb => {
          rb += jb * (bb / 1e3) % (2 * Math.PI), mb.setRotationEulerY(Sb, rb)
        };
      return hb(Lb).then((bb => {
        if (Hb) return;
        Sb = (0, kb.i)(Lb, ob, !0, !0), mb.setPosition(Sb, 0, -ob, 0), bb.meshApi.updateVariation(Sb, Lb, Qb);
        const rb = {
          wool: "Sheared" !== Yb,
          saddle: "Saddled" === Yb,
          antlers: "Antlers" === Yb,
          collar: Vb
        };
        for (const [Lb, Qb] of Object.entries(rb)) mb.hasGroup(Sb, Lb) && bb.meshApi.setMeshGroupVisibility(Sb, Lb, Qb);
        mb.set(Sb, "aOpacity", 1), fb.on("renderTickBegin", Ab)
      })).catch((bb => {
        console.error(`Pet preview: could not load ${Lb}`, bb)
      })), () => {
        Hb = !0, fb.off("renderTickBegin", Ab), null !== Sb && mb.delete(Sb)
      }
    }
    class yb {
      constructor(bb, Lb) {
        this.place = Lb, this.remove = null;
        const {
          engine: Qb,
          hT: Yb,
          canvas: Vb
        } = Bb();
        bb.appendChild(Vb), Qb.resize(), Qb.runRenderLoop((() => {
          Yb.render()
        }))
      }
      show(bb) {
        var Lb;
        null === (Lb = this.remove) || void 0 === Lb || Lb.call(this), this.remove = this.place(bb)
      }
      resize(bb, Lb) {
        const {
          engine: Qb,
          canvas: Yb
        } = Bb();
        Yb.width = bb, Yb.height = Lb, Qb.resize()
      }
      close() {
        var bb;
        Bb().engine.stopRenderLoop(), null === (bb = this.remove) || void 0 === bb || bb.call(this), this.remove = null
      }
    }
    class Wb {
      constructor(bb) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new yb(bb, (() => () => {}))
      }
      show(bb) {
        bb.figures !== this.view.figures && this.preload(bb.figures), this.view = bb, this.place()
      }
      resize(bb, Lb) {
        this.preview.resize(bb, Lb), this.aspect = bb / Lb, this.place()
      }
      close() {
        this.preview.close();
        for (const bb of this.placed) null === bb || void 0 === bb || bb.remove();
        this.placed = []
      }
      preload(bb) {
        const Lb = () => {};
        hb("NPC").catch(Lb);
        for (const {
            TE: Qb,
            cosmetics: Yb
          }
          of bb) null !== Qb && tb(Qb).catch(Lb), zb(Bb().hT, Yb).catch(Lb)
      }
      place() {
        const {
          figures: bb,
          shown: Lb
        } = this.view, Qb = bb.map(((Qb, Yb) => {
          var Vb;
          const Hb = null !== (Vb = this.placed[Yb]) && void 0 !== Vb ? Vb : null;
          if (!Lb[Yb]) return null === Hb || void 0 === Hb || Hb.remove(), null;
          const Sb = (rb = (Yb + .5) / bb.length, fb = this.aspect, (.5 - rb) * Cb() * fb);
          var rb, fb;
          return null !== Hb && Hb.figure === Qb && Hb.x === Sb ? Hb : (null === Hb || void 0 === Hb || Hb.remove(), {
            figure: Qb,
            x: Sb,
            remove: ub(Qb, Sb)
          })
        }));
        for (const Yb of this.placed.slice(bb.length)) null === Yb || void 0 === Yb || Yb.remove();
        this.placed = Qb
      }
    }

    function Db(bb) {
      return new yb(bb, qb)
    }

    function Ub(bb) {
      return new Wb(bb)
    }

    function Zb(bb) {
      return new yb(bb, cb)
    }
  },
  42478: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => wb
    });
    var Yb = Qb(40758),
      Vb = Qb(40863),
      Hb = Qb(40848),
      Sb = Qb(40775),
      rb = Qb(40765);

    function fb(bb) {
      return `\n\t\t\t\t${(0,rb.y)(bb,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, rb.A)(bb, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, rb.A)(bb, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, rb.p)(bb, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function mb(bb, Lb) {
      let Qb = (0, rb.ub)(bb, "skele" + (Lb - 1));
      for (let Vb = Lb - 2; Vb >= 0; Vb--) Qb = (0, rb.nb)(bb, `boneIdx == ${Vb}`, (0, rb.ub)(bb, `skele${Vb}`), Qb);
      const Yb = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,rb.A)(bb,"int","boneIdx",(0,rb.qb)(bb,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,rb.A)(bb,"vec3","bone",Qb)}\n\t\t\t\t${(0,rb.A)(bb,"vec2","pivot",(0,rb.p)(bb,"vec2","0.0",`${(0,rb.Ab)(bb,"position")}.z`))}\n\t\t\t\t${(0,rb.V)(bb)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${Yb}));`:`positionUpdated.yz += ${Yb};`}\n\t\t`
    }

    function Ab(bb) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,rb.p)(bb,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Fb = {
        x: 0,
        y: 0,
        z: 0,
        HF(bb, Lb) {
          return this.x = bb[Lb], this.y = bb[Lb + 1], this.z = bb[Lb + 2], this
        }
      },
      wb = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (bb, Lb) => ({
          ...(0, Yb.d)("CAPE"),
          BLOXD_CAPE_BONES: `${bb}`,
          BLOXD_CAPE_MAX_Y: (0, Vb.zb)(Lb)
        }),
        getUniforms(bb) {
          return (0, Hb.b)(function(bb) {
            const Lb = [];
            for (let Qb = 0; Qb < bb; Qb++) Lb.push({
              name: `skele${Qb}`,
              type: "highp vec3"
            });
            return Lb
          }(this.skeleLen), "vertex", bb)
        },
        bind(bb) {
          for (let Lb = 0; Lb < this.skeleLen; Lb++) bb.updateVector3(`skele${Lb}`, Fb.HF(this.skele, 3 * Lb))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(bb, Lb) {
          return "vertex" !== bb ? null : {
            CUSTOM_VERTEX_DEFINITIONS: fb(Lb),
            CUSTOM_VERTEX_UPDATE_POSITION: mb(Lb, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: Ab(Lb)
          }
        }
      };
    (0, Sb.n)(wb)
  },
  42371: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Ab,
      f: () => Fb
    });
    var Yb = Qb(40758),
      Vb = Qb(40848),
      Hb = Qb(40765),
      Sb = Qb(40775);
    const rb = "bloxdTextLodBias",
      fb = [{
        name: rb,
        type: "float"
      }],
      mb = "bloxdTextSample",
      Ab = {
        planes: -.5,
        boards: -.5
      },
      Fb = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, Yb.d)("TEXT_SAMPLER"),
        getUniforms: bb => (0, Vb.b)(fb, "fragment", bb),
        bind(bb) {
          bb.updateFloat(rb, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(bb, Lb) {
          if ("fragment" !== bb) return null;
          const Qb = (0, Hb.E)(Lb, `vec4 ${mb}(sampler2D s, vec2 uv, float bias)`, `fn ${mb}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            Yb = (0, Hb.E)(Lb, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            Vb = `${(0,Hb.L)(Lb,"vDiffuseUV")} + uvOffset`,
            Sb = (0, Hb.E)(Lb, `${mb}(diffuseSampler, ${Vb}, ${(0,Hb.ub)(Lb,rb)})`, `${mb}(diffuseSampler, diffuseSamplerSampler, ${Vb}, ${(0,Hb.ub)(Lb,rb)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${Qb} {\n\t\t\t\t\t${(0,Hb.A)(Lb,"vec4","texel",Yb)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Hb.p)(Lb,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Hb.p)(Lb,"vec3","0.0")}, ${(0,Hb.p)(Lb,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Hb.B)(Lb)]: `baseColor = ${Sb};`
          }
        }
      };
    (0, Sb.n)(Fb)
  },
  45227: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      CapeMaterialPlugin: () => Nb,
      HueTintMaterialPlugin: () => sb,
      LifeformMaterialPlugin: () => xb,
      OverlayMaterialPlugin: () => zb
    });
    var Yb = Qb(45233),
      Vb = Qb(41601);
    class Hb extends((0, Yb.c)(Vb.d)) {}(0, Yb.f)(Vb.d, Hb);
    var Sb = Qb(40857);
    class rb extends((0, Yb.c)(Sb.d)) {}(0, Yb.f)(Sb.d, rb);
    var fb = Qb(41442);
    class mb extends((0, Yb.c)(fb.g)) {}(0, Yb.f)(fb.g, mb);
    var Ab = Qb(40872),
      Fb = Qb(44453),
      wb = Qb(40868);
    class Xb extends((0, Yb.c)(wb.f)) {
      constructor(bb, Lb, Qb) {
        super(bb, Lb, Qb), (0, Ab.j)(bb)
      }
      dispose(bb) {
        (0, Ab.n)(this._material), super.dispose(bb)
      }
    }(0, Yb.f)(wb.f, Xb), (0, wb.h)({
      disableUnusedSpecularTerm: Yb.b,
      isLightingDisabled: bb => bb instanceof Fb.StandardMaterial && bb.disableLighting
    });
    var Gb = Qb(42371);
    class Tb extends((0, Yb.c)(Gb.f)) {}(0, Yb.f)(Gb.f, Tb);
    var kb = Qb(42478),
      ib = Qb(40756),
      ab = Qb(41714),
      lb = Qb(40866);
    class Nb extends((0, Yb.c)(kb.b)) {}(0, Yb.f)(kb.b, Nb);
    class sb extends((0, Yb.c)(ib.e)) {}(0, Yb.f)(ib.e, sb);
    class xb extends((0, Yb.c)(ab.l)) {}(0, Yb.f)(ab.l, xb);
    class zb extends((0, Yb.c)(lb.c)) {}(0, Yb.f)(lb.c, zb)
  },
  11061: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      g: () => Sb,
      i: () => rb,
      j: () => fb
    });
    var Yb = Qb(30);
    const Vb = "touchSprintChanged";
    let Hb = !0;

    function Sb() {
      return Hb
    }

    function rb(bb) {
      bb !== Hb && (Hb = bb, Yb.i.YF(Vb, bb))
    }

    function fb(bb, Lb) {
      return null !== bb && null !== Lb && bb > Lb
    }
  },
  45233: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => ub,
      c: () => lb,
      f: () => nb
    });
    var Yb = Qb(44453),
      Vb = Qb(45239),
      Hb = Qb(45284),
      Sb = Qb(45242),
      rb = Qb(41415),
      fb = Qb(41420),
      mb = Qb(41424),
      Ab = Qb(41432),
      Fb = Qb(40841),
      wb = Qb(40806),
      Xb = Qb(40811),
      Gb = Qb(45250),
      Tb = Qb(40775),
      kb = Qb(40792),
      ib = Qb(40765);

    function ab(bb, Lb) {
      return Object.assign((function(bb, Qb, Yb, Vb) {
        return Lb(this.featureState, bb, Qb, Yb, Vb)
      }), {
        AF: bb
      })
    }

    function lb(bb) {
      const Lb = class extends Gb.c {
          constructor(Lb, Qb) {
            const Yb = (0, kb.cb)(Lb),
              Vb = Yb && (0, kb.z)(Yb, bb.name);
            for (var Hb = arguments.length, Sb = new Array(Hb > 2 ? Hb - 2 : 0), rb = 2; rb < Hb; rb++) Sb[rb - 2] = arguments[rb];
            super(Lb, bb.name, bb.priority, Vb ? Vb.defines : bb.defines(...Sb), !1), this.featureState = void 0, this.featureState = Qb, this._pluginManager._addPlugin(this), this._enable(!0), (0, kb.B)(this._material, bb, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return bb.className
          }
          isCompatible(bb) {
            return bb === ib.d.GLSL || bb === ib.d.WGSL
          }
        },
        Qb = (0, Tb.g)(bb);
      for (const [Yb, Vb] of Object.entries(Tb.b)) {
        const Hb = bb[Yb];
        if (Hb) {
          const bb = Qb[Yb];
          Object.defineProperty(Lb.prototype, Vb, {
            value: ab(Hb, bb),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Lb
    }
    class Nb extends(lb(rb.b)) {}
    var sb = Qb(43994),
      xb = Qb(45254),
      zb = Qb(45262);

    function Pb(bb, Lb, Qb) {
      return (0, zb.e)(Qb, Lb.urls, (() => async function(bb, Lb, Qb) {
        const {
          width: Yb
        } = bb[0].getSize(), Vb = bb.map(((bb, Qb) => {
          var Vb;
          const Hb = Math.round(bb.getSize().height / Yb),
            Sb = null === Lb || void 0 === Lb ? void 0 : Lb[Qb];
          return {
            pixels: Sb && Sb.byteLength === Yb * Yb * Hb * 4 ? Sb : null !== (Vb = gb.get(bb.getInternalTexture())) && void 0 !== Vb ? Vb : bb._readPixelsSync(),
            layers: Hb
          }
        })), Hb = Math.min(Qb.MG().getCaps().texture2DArrayMaxLayerCount, 256), rb = (0, zb.b)(Vb, Yb, Hb).map((bb => {
          let {
            pixels: Lb,
            layers: Vb
          } = bb;
          return {
            atlas: new xb.d(Lb, Yb, Yb, Vb, sb.e.TEXTUREFORMAT_RGBA, Qb, !0, !1, Sb.c.NEAREST_NEAREST_MIPLINEAR),
            layers: Vb
          }
        }));
        return bb.forEach(((bb, Lb) => {
          const Yb = bb.getInternalTexture();
          gb.has(Yb) || (! function(bb, Lb) {
            const Qb = Lb.createRawTexture(new Uint8Array(4), 1, 1, sb.e.TEXTUREFORMAT_RGBA, !1, !1, Sb.c.NEAREST_SAMPLINGMODE);
            bb._hardwareTexture.release(), Lb.unbindAllTextures(), Qb._swapAndDie(bb, !1)
          }(Yb, Qb.MG()), gb.set(Yb, Vb[Lb].pixels))
        })), rb
      }(bb, Lb.pixels, Qb)))
    }
    const gb = new WeakMap;
    var Jb = Qb(41437);
    class eb extends(lb(fb.f)) {
      constructor(bb, Lb) {
        super(bb, Lb), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Lb.textures.map((bb => bb.mirror)), Lb.useWebGL2 && !Lb.imagesPerAtlas.length && Lb.textureAtlases.splice(0, Lb.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((bb, Lb) => {
          bb.onLoadObservable.add((bb => {
            this.setTextureArrayData(bb, Lb).catch((bb => {
              console.error(`Failed to build the texture arrays, at atlas ${Lb}`, bb)
            }))
          }))
        })), (0, Jb.g)(Lb, bb.shaderLanguage)
      }
      async setTextureArrayData(bb, Lb) {
        const Qb = this.featureState,
          {
            width: Yb,
            height: Vb
          } = bb.getSize(),
          Hb = this._material.shaderLanguage;
        if (!Qb.useWebGL2) return void(0, Jb.d)(this._material, Qb, Lb, Yb, Math.round(Vb / Yb), Hb);
        if (this.loaded.add(Lb), this.loaded.size < this.mirrors.length) return;
        const Sb = await Pb(this.mirrors, Qb.sources, this._material.N_());
        (0, Jb.b)(this._material, Qb, Sb, Yb, Hb)
      }
    }
    var Kb = Qb(45270),
      pb = Qb(44495),
      Mb = Qb(40620),
      ob = Qb(45277),
      jb = Qb(44613),
      Ib = Qb(44484),
      Eb = Qb(45212),
      Ob = Qb(41056),
      Bb = Qb(45280);
    class hb extends Kb.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const tb = {
      Mesh: ob.d,
      TransformNode: Eb.b,
      VF: Kb.e,
      VertexBuffer: Kb.h,
      BoundingInfo: pb.b,
      jG: Mb.jG,
      ArenaBuffer: hb,
      SubMesh: Ib.b,
      VertexData: jb.c,
      MirroredGeometry: Bb.b,
      meshFromArrays: Bb.c,
      plainMeshFromArrays: Bb.d
    };
    (0, Ob.f)(tb);
    var Cb = Qb(40872);
    class qb extends(lb(Ab.g)) {
      constructor(bb, Lb) {
        if (super(bb, Lb), bb instanceof Yb.StandardMaterial && Lb.dirLightCount > 0) {
          const Lb = bb,
            Qb = Lb._blockDirtyMechanism;
          Lb._blockDirtyMechanism = !0, bb.disableLighting = !0, Lb._blockDirtyMechanism = Qb;
          const Yb = (0, kb.cb)(bb);
          Yb && (Yb.disableLighting = !0, (0, kb.bb)(Yb))
        }(0, Cb.j)(bb)
      }
      dispose(bb) {
        (0, Cb.n)(this._material), super.dispose(bb)
      }
    }

    function ub(bb, Lb) {
      if (!(Lb instanceof Yb.StandardMaterial) || Lb.specularTexture) return;
      const {
        r: Qb,
        g: Vb,
        b: Hb
      } = Lb.specularColor;
      0 === Qb && 0 === Vb && 0 === Hb && (bb.SPECULARTERM = !1)
    }(0, Ab.f)({
      disableUnusedSpecularTerm: ub
    });
    var cb = Qb(40822),
      yb = Qb(41069);
    const Wb = new RegExp(`^#define ${mb.c}\\s*$`, "m");
    class Db extends(lb(mb.e)) {
      constructor(bb, Lb) {
        super(bb, Lb), this.lG = !1, Lb.ditherOnlyWhileFading && (yb.d.add(bb), this.prewarmDitherTwins(bb))
      }
      prewarmDitherTwins(bb) {
        const Lb = new WeakSet;
        bb.onEffectCreatedObservable.add((Qb => {
          let {
            effect: Yb,
            subMesh: Vb
          } = Qb;
          if (this.featureState.prewarmingDither || Lb.has(Yb)) return;
          Lb.add(Yb);
          const Hb = null === Vb || void 0 === Vb ? void 0 : Vb.getMesh();
          Hb && !Wb.test(Yb.defines) && bb.N_().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Hb) || Lb.delete(Yb)
          }))
        }))
      }
      prewarmDither(bb) {
        if (this.lG || bb.nC()) return !1;
        const Lb = new Ib.b(0, 0, 0, 0, 0, bb, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(bb, Lb)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Lb.effect
      }
      dispose(bb) {
        this.lG = !0, super.dispose(bb)
      }
    }
    class Ub extends(lb(Fb.c)) {}
    const Zb = new Map;

    function nb(bb, Lb) {
      Zb.set(bb, Lb)
    }
    nb(rb.b, Nb), nb(fb.f, eb), nb(mb.e, Db), nb(Ab.g, qb), nb(Fb.c, Ub), (0, wb.b)({
      create: (bb, Lb) => {
        const Qb = new Yb.StandardMaterial(bb.name, Lb);
        return (0, cb.n)(bb, Qb), Qb.detailMap._pluginDefineNames
      },
      write: (bb, Lb, Qb) => {
        (0, cb.P)(bb.mirror, Lb, Qb)
      },
      addFeature: (bb, Lb, Qb) => {
        const Yb = Zb.get(Lb.feature);
        if (!Yb) throw new Error(`${Lb.feature.name} has no plugin class (registerPluginClass)`);
        new Yb(bb.mirror, Lb.state, ...Qb)
      },
      texture: (bb, Lb, Qb) => {
        let {
          url: Yb,
          noMipmap: Vb,
          invertY: Hb,
          samplingMode: rb,
          data: fb,
          sets: mb
        } = Qb;
        if (!fb) {
          const Qb = new Sb.c(Yb, Lb, Vb, Hb, rb, null, ((bb, Lb) => {
            (0, Xb.ab)(Yb, (0, Xb.pb)(bb, Lb))
          }));
          return Object.assign(Qb, mb), void(0, Xb.R)(bb, Qb)
        }
        const Ab = {},
          Fb = new Promise(((bb, Lb) => {
            Ab.onLoad = bb, Ab.onError = (bb, Qb) => {
              Lb(new Error(`${fb.context}: ${(null===Qb||void 0===Qb?void 0:Qb.message)||bb||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: wb,
            bytes: Gb,
            label: Tb
          } = fb,
          kb = {
            noMipmap: Vb,
            invertY: !1,
            samplingMode: rb,
            ...Ab,
            mimeType: wb,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          ib = new Sb.c(null, Lb, kb);
        cb.q.set(ib, Fb), Object.assign(ib, mb), ib.updateURL(Yb, Gb);
        const ab = ib.getInternalTexture();
        ab && (ab.label = Tb), bb.uvSet = ib.coordinatesIndex, bb.matrix.set((0, cb.K)(ib)), (0, Xb.R)(bb, ib)
      },
      cube: (bb, Lb, Qb) => {
        let {
          rootUrl: Yb,
          files: Hb,
          noMipmap: rb,
          luminance: fb
        } = Qb;
        const {
          samplingMode: mb
        } = bb.sampler, Ab = mb === (0, Xb.I)(rb) ? null : () => {
          (0, cb.J)(Fb, mb)
        }, Fb = new Vb.c(Yb, Lb, null, rb, Hb, Ab, null, (0, Xb.E)(fb));
        Fb.coordinatesMode = Sb.c.SKYBOX_MODE, (0, Xb.R)(bb, Fb)
      },
      canvas: (bb, Lb, Qb) => {
        let {
          width: Yb,
          height: Vb,
          mipmaps: rb,
          samplingMode: fb,
          hasAlpha: mb = !1,
          wrap: Ab = Sb.c.CLAMP_ADDRESSMODE
        } = Qb;
        const Fb = new Hb.b(Lb, {
          width: Yb,
          height: Vb
        }, bb, rb, fb);
        Fb.hasAlpha = mb, Fb.wrapU = Ab, Fb.wrapV = Ab;
        const wb = (0, cb.y)(Fb);
        return (0, cb.z)(wb, Fb), wb
      }
    })
  },
  45280: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Ab,
      c: () => Fb,
      d: () => wb
    });
    var Yb = Qb(45270),
      Vb = Qb(44258),
      Hb = Qb(44495),
      Sb = Qb(44617),
      rb = Qb(45277),
      fb = Qb(44613),
      mb = Qb(40919);
    class Ab extends Sb.b {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (bb, Lb) => {
          this.releaseUnlessInstanced(Lb)
        }, this.onLinked = null
      }
      link(bb) {
        var Lb;
        (0, mb.n)(bb), this.model = bb, null === (Lb = this.onLinked) || void 0 === Lb || Lb.call(this, bb)
      }
      relink() {
        this.release();
        const bb = [];
        for (const Vb of Object.values(this._vertexBuffers))
          if (!Vb.getIsInstanced()) {
            const {
              byteOffset: Lb,
              byteStride: Qb,
              type: Yb,
              normalized: Hb
            } = Vb;
            bb.push({
              kind: Vb.getKind(),
              data: Vb.getData(),
              offset: Lb,
              stride: Qb,
              components: Vb.getSize(),
              glType: Yb,
              isNormalized: Hb
            })
          } const Lb = this._indices.length ? this._indices : null,
          {
            minimum: Qb,
            maximum: Yb
          } = this.extend;
        this.link(new mb.e(bb, Lb, this.getTotalVertices(), new Float64Array(Qb.hrb()), new Float64Array(Yb.hrb())))
      }
      copy(bb) {
        if (!this.model) return super.copy(bb);
        const Lb = new Ab(bb, this.N_()),
          Qb = this.trb(void 0, !0);
        Qb && Lb.setIndices(Qb);
        let Sb = !1;
        for (const Hb in this._vertexBuffers) {
          const bb = this._vertexBuffers[Hb],
            Qb = bb.getData();
          if (!Qb) continue;
          const rb = bb.getSize(),
            {
              type: fb,
              byteOffset: mb,
              byteStride: Ab,
              normalized: Fb
            } = bb;
          Sb ||= bb.isUpdatable();
          const wb = bb.getIsInstanced() ? (Qb instanceof Array ? 4 * Qb.length : Qb.byteLength) / Ab : this.getTotalVertices(),
            Xb = (0, Vb.u)(Qb, rb, fb, mb, Ab, wb, !0),
            Gb = {
              updatable: bb.isUpdatable(),
              stride: rb,
              type: fb,
              normalized: Fb,
              takeBufferOwnership: !0,
              instanced: bb.getIsInstanced()
            };
          Lb.setVerticesBuffer(new Yb.h(this.MG(), Xb, Hb, Gb), wb)
        }
        return Lb._updatable = Sb, Lb._boundingInfo = new Hb.b(this.extend.minimum, this.extend.maximum), Lb.relink(), Lb
      }
      static mergeMeshes(bb, Lb, Qb, Yb, Vb, Hb) {
        const fb = bb[0].N_(),
          mb = new rb.d(bb[0].name + "_merged", fb),
          Fb = new Ab(Sb.b.RandomId(), fb, void 0, !1, mb);
        try {
          if (!rb.d.MergeMeshes(bb, Lb, Qb, mb, Vb, Hb)) return mb.dispose(), null
        } catch (wb) {
          throw mb.dispose(), wb
        }
        return Fb.relink(), mb
      }
      removeVerticesData(bb) {
        this.releaseUnlessInstanced(bb), super.removeVerticesData(bb)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(bb) {
        var Lb;
        bb && null !== (Lb = this.getVertexBuffer(bb)) && void 0 !== Lb && Lb.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, mb.u)(this.model), this.model = null)
      }
    }

    function Fb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rb.d(bb, Qb);
      const Vb = (0, mb.j)(Lb),
        {
          positions: Hb,
          normals: Fb,
          uvs: wb,
          indices: Xb,
          named: Gb = {}
        } = Lb,
        Tb = new fb.c;
      Tb.positions = Hb, Tb.normals = null !== Fb && void 0 !== Fb ? Fb : null, Tb.uvs = null !== wb && void 0 !== wb ? wb : null, Tb.indices = Xb;
      const kb = new Ab(Sb.b.RandomId(), Qb, Tb, !1, Yb);
      for (const {
          kind: Sb,
          components: rb
        }
        of Vb.vertexAttributes) Sb in Gb && Yb.setVerticesData(Sb, Gb[Sb], !1, rb);
      return kb.link(Vb), Yb
    }

    function wb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Vb = new rb.d(bb, Qb),
        {
          positions: Hb,
          normals: Sb,
          uvs: mb,
          indices: Ab
        } = Lb;
      return Object.assign(new fb.c, {
        positions: Hb,
        normals: Sb,
        uvs: mb,
        indices: Ab
      }).applyToMesh(Vb, Yb), Vb
    }
  },
  45262: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb) {
      const Yb = Lb * Lb * 4,
        Vb = bb[0].layers,
        Hb = Vb * (bb.length - 1) + bb[bb.length - 1].layers,
        Sb = new Uint8Array(Hb * Yb);
      bb.forEach(((Lb, Qb) => {
        const Hb = Qb + 1 < bb.length ? Math.min(Lb.layers, Vb) : Lb.layers;
        Sb.set(new Uint8Array(Lb.pixels.buffer, Lb.pixels.byteOffset, Hb * Yb), Qb * Vb * Yb)
      }));
      const rb = Math.max(1, Math.min(Hb, Qb || Hb));
      if (rb === Hb) return [{
        pixels: Sb,
        layers: Hb
      }];
      const fb = [];
      for (let mb = 0; mb < Hb; mb += rb) {
        const bb = Math.min(Hb, mb + rb);
        fb.push({
          pixels: Sb.slice(mb * Yb, bb * Yb),
          layers: bb - mb
        })
      }
      return fb
    }
    Qb.d(Lb, {
      b: () => Yb,
      e: () => Hb
    });
    const Vb = new WeakMap;

    function Hb(bb, Lb, Qb) {
      var Yb, Hb;
      const Sb = null !== (Yb = Vb.get(bb)) && void 0 !== Yb ? Yb : new Map;
      Vb.set(bb, Sb);
      const rb = null !== (Hb = Sb.get(Lb[0])) && void 0 !== Hb ? Hb : [];
      Sb.set(Lb[0], rb);
      const fb = rb.find((bb => bb.urls.length === Lb.length && bb.urls.every(((bb, Qb) => bb === Lb[Qb]))));
      if (fb) return fb.built;
      const mb = {
        urls: [...Lb],
        built: Qb()
      };
      return rb.push(mb), mb.built.catch((() => {
        rb.splice(rb.indexOf(mb), 1)
      })), mb.built
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);