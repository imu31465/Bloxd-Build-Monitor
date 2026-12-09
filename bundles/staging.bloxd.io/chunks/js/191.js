export const id = 191;
export const ids = [191];
export const modules = {
  11446: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return 0 === tt.length ? 0 : tt[Math.min(tt.length - 1, Math.floor(pt * tt.length))]
    }

    function Rt(tt) {
      return tt.toFixed(1)
    }
    ht.d(pt, {
      c: () => Rt,
      e: () => Lt
    })
  },
  45909: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Kt,
      c: () => Tt,
      g: () => rt,
      k: () => Ot,
      o: () => ft
    });
    var Lt = ht(417),
      Rt = ht(2945),
      At = ht(131),
      bt = ht(41223),
      Ut = ht(41448),
      Gt = ht(41301),
      et = ht(41707);
    class kt {
      constructor(tt, pt) {
        this.pose = tt, this.nodes = void 0, this.nodes = tt.boneNames.map((tt => pt.get(tt)))
      }
      get lengthSeconds() {
        return this.pose.clip.lengthSeconds
      }
      write(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.pose.pose(tt, pt), (0, et.s)(this.pose, this.nodes)
      }
    }

    function mt(tt) {
      tt.unfreezeWorldMatrix();
      for (const pt of tt.getChildren()) mt(pt)
    }
    async function Tt(tt, pt, ht, Lt) {
      let {
        keepTransforms: Rt,
        backFaceCulling: At
      } = Lt;
      const bt = await (0, Gt.i)(pt, tt),
        Ut = (0, Gt.f)(null !== ht && void 0 !== ht ? ht : pt, tt, void 0, At);
      (0, Gt.k)(bt, Ut, {
        keepTransforms: Rt,
        backFaceCulling: At,
        onProcessedMesh: pt => {
          tt.LUt(pt, !1), pt.isVisible = !1
        }
      });
      for (const Gt of bt.rootNodes) mt(Gt);
      return bt
    }

    function Ot(tt, pt) {
      for (const ht of [tt, ...tt.getChildMeshes()]) "isVisible" in ht && (ht.isVisible = pt)
    }

    function rt(tt) {
      const pt = new Map;
      for (const ht of tt.getNodes()) pt.set(ht.name, ht);
      return pt
    }

    function ft(tt, pt, ht, Lt) {
      Ot(tt, !0), (0, Gt.s)(tt, pt.overlayColour), ht.attachTransformNode(tt, Lt, ht.getNamedNode(Lt, pt.destNode))
    }
    class Kt {
      constructor(tt, pt, ht) {
        this.bK = tt, this.thinInstMgr = pt, this.dJ = ht, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(tt) {
        const {
          modelGlb: pt,
          texture: ht,
          animation: Lt
        } = tt, Rt = (0, Gt.h)(pt, ht);
        return Rt in this.modelCache || (this.modelCache[Rt] = (async () => {
          try {
            const Rt = rt(await Tt(this.bK, pt, ht, (0, Ut.g)(tt))),
              At = void 0 === Lt ? null : (0, et.n)(Lt, (tt => {
                const pt = Rt.get(tt);
                return pt ? (0, et.k)(pt) : null
              }));
            return {
              nodesByName: Rt,
              bones: null === At ? null : new kt(At, Rt)
            }
          } catch (At) {
            throw delete this.modelCache[Rt], console.error(`Failed to load preview attachment ${Rt}:`, At), At
          }
        })()), this.modelCache[Rt]
      }
      async update(tt, pt) {
        var ht;
        const {
          thinInstMgr: At,
          dJ: bt
        } = this;
        this.cosmeticNames[tt] = pt;
        const Ut = this.attachmentsByType[tt];
        if (Ut)
          for (const {
              mesh: Rt,
              destNode: et,
              bones: kt,
              walkPosed: mt
            }
            of Ut) {
            null !== kt && (0, Lt.eb)(this.shownBones, kt), null === mt || void 0 === mt || mt.write(0, 0), Ot(Rt, !1);
            const tt = At.getNamedNode(bt, et);
            At.detachTransformNodeIfFound(Rt, bt, tt)
          }
        this.attachmentsByType[tt] = [];
        const Gt = (0, Rt.j)(tt, pt);
        if (null !== Gt && void 0 !== Gt && null !== (ht = Gt.attachments) && void 0 !== ht && ht.length)
          for (const Lt of Gt.attachments) {
            let ht;
            try {
              ht = await this.loadModel(Lt)
            } catch {
              continue
            }
            if (this.cosmeticNames[tt] !== pt) return;
            const Rt = ht.nodesByName.get(Lt.modelNode);
            Rt ? (ft(Rt, Lt, At, bt), this.attachmentsByType[tt].push({
              mesh: Rt,
              modelGlb: Lt.modelGlb,
              destNode: Lt.destNode,
              nodesByName: ht.nodesByName,
              bones: ht.bones,
              walkBones: new Map,
              walkPosed: null
            }), null !== ht.bones && this.shownBones.push(ht.bones)) : console.error(`Preview attachment node ${Lt.modelNode} not found in ${Lt.modelGlb}`)
          }
      }
      writeWalk(tt, pt, ht) {
        for (const Lt in this.attachmentsByType)
          for (const Rt of this.attachmentsByType[Lt]) {
            const Lt = null === Rt.bones ? (0, At.b)(tt.attachmentClips, Rt.modelGlb) : void 0,
              bt = void 0 === Lt ? null : it(Rt, Lt);
            null !== bt && (bt.write(pt * bt.lengthSeconds, ht), Rt.walkPosed = 0 === ht ? null : bt)
          }
      }
      writePoses(tt) {
        for (const pt of this.shownBones) pt.write(tt)
      }
    }

    function it(tt, pt) {
      let ht = tt.walkBones.get(pt);
      if (void 0 === ht) {
        const {
          nodesByName: Lt
        } = tt, Rt = (0, et.n)(pt, (tt => {
          const pt = Lt.get(tt);
          return pt ? (pt.rotationQuaternion ??= bt.Quaternion.FromEulerVector(pt.rotation), (0, et.k)(pt)) : null
        }));
        ht = null === Rt ? null : new kt(Rt, Lt), tt.walkBones.set(pt, ht)
      }
      return ht
    }
  },
  45871: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      openMobLineupPreview: () => xt,
      openMobPreview: () => wt,
      openPetPreview: () => Ht
    });
    var Lt = ht(44670),
      Rt = ht(44918),
      At = ht(45880),
      bt = ht(41327),
      Ut = ht(41223),
      Gt = ht(45076),
      et = ht(45901),
      kt = ht(42676),
      mt = ht(41299),
      Tt = ht(40455),
      Ot = ht(41214),
      rt = ht(42588),
      ft = ht(42586),
      Kt = ht(42302),
      it = ht(41448),
      qt = ht(41301),
      ot = ht(3028),
      It = ht(45909),
      Qt = ht(2945);
    const Yt = new Map;

    function Bt(tt, pt) {
      const ht = function(tt) {
        return tt.flatMap((tt => {
          var pt;
          let [ht, Lt] = tt;
          const Rt = void 0 === Lt || null === (pt = (0, Qt.j)(ht, Lt)) || void 0 === pt ? void 0 : pt.attachments;
          return null !== Rt && void 0 !== Rt ? Rt : []
        }))
      }(pt).map((pt => function(tt, pt) {
        const {
          modelGlb: ht,
          texture: Lt
        } = pt, Rt = (0, it.g)(pt), At = `${(0,qt.h)(ht,Lt)}|${Rt.keepTransforms}`;
        let bt = Yt.get(At);
        return bt || (bt = (0, It.c)(tt, ht, Lt, Rt).then(It.g, (tt => {
          throw Yt.delete(At), tt
        })), Yt.set(At, bt)), bt
      }(tt, pt).then((tt => ({
        attachment: pt,
        nodes: tt
      })), (tt => (console.error(`Mob preview: could not load ${pt.modelGlb}`, tt), null)))));
      return Promise.all(ht).then((tt => tt.filter((tt => null !== tt))))
    }
    var Dt = ht(6627),
      Mt = ht(42355),
      Ct = ht(42322),
      jt = ht(41988),
      lt = ht(41808);
    ht(45915), ht(45324), ht(45922);
    const Xt = Math.PI - Math.PI / 16,
      st = 6,
      dt = Math.PI / 4;
    let Wt = null;
    const ut = {},
      Pt = new Map;

    function gt() {
      if (null !== Wt) return Wt;
      const tt = document.createElement("canvas");
      tt.classList.add("MobPreviewCanvas");
      const pt = new Lt.c(tt, !0, {
        preserveDrawingBuffer: !0
      });
      pt.RUt = (0, ot.d)().Wm.engine.RUt;
      const ht = new Rt.c(pt);
      ht.clearColor = new bt.d(0, 0, 0, 0), ht.ambientColor = new bt.Color3(1, 1, 1);
      const et = new At.e("qi", Math.PI / 2, Math.PI / 2, 1, Ut.ar.Zero(), ht),
        kt = new Gt.c("light", new Ut.ar(-.1, 1, -.3), ht);
      return kt.diffuse = new bt.Color3(1, 1, 1), kt.specular = new bt.Color3(1, 1, 1), kt.groundColor = new bt.Color3(.5, .5, .5), ht.onBeforeCameraRenderObservable.add((() => {
        const tt = (0, ot.d)();
        tt.um && tt.Wm.QJ.flushWithoutCulling()
      })), Wt = {
        engine: pt,
        bK: ht,
        canvas: tt,
        camera: et
      }, Wt
    }

    function Ft(tt) {
      return ut[tt] ??= (0, Kt.w)(tt, gt().bK, !0).catch((pt => {
        throw delete ut[tt], pt
      })), ut[tt]
    }

    function nt(tt) {
      let pt = Pt.get(tt);
      return pt || (pt = jt.q[tt].loadModel(gt().bK, !1).then((tt => (tt.RD(!1), tt)), (pt => {
        throw Pt.delete(tt), pt
      })), Pt.set(tt, pt)), pt
    }

    function vt(tt) {
      var pt, ht, Lt;
      let {
        mobType: Rt,
        variation: At,
        animation: bt
      } = tt, Gt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, it = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Qt = arguments.length > 3 ? arguments[3] : void 0;
      const Yt = null !== (pt = null === Gt || void 0 === Gt ? void 0 : Gt.size) && void 0 !== pt ? pt : 1,
        st = null !== (ht = null === Gt || void 0 === Gt ? void 0 : Gt.cosmetics) && void 0 !== ht ? ht : [],
        dt = null !== (Lt = null === Gt || void 0 === Gt ? void 0 : Gt.bC) && void 0 !== Lt ? Lt : null;
      let Wt = !1,
        ut = null,
        Pt = null;
      const {
        engine: vt,
        bK: Zt
      } = gt(), yt = Zt.onBeforeRenderObservable.add((() => {
        var tt;
        null === (tt = Pt) || void 0 === tt || tt.render(vt.getDeltaTime())
      })), Nt = null === dt ? null : nt(dt).catch((tt => (console.error(`Mob preview: could not load ${dt}`, tt), null)));
      return Promise.all([Ft(Rt), Nt, Bt(gt().bK, st)]).then((tt => {
        var pt, ht, Lt, Bt;
        let [Ft, nt, vt] = tt;
        if (Wt) return;
        const Zt = (0, ot.d)().Wm.QJ,
          {
            hitBoxDimensions: yt
          } = (0, kt.h)(Rt),
          Nt = Dt.b / Math.max(yt.height, yt.width);
        if (ut = (0, Kt.l)(Rt, Nt * Yt, !0, !0), Zt.setPosition(ut, it, -yt.height * Nt / 2 + (null !== (pt = null === Gt || void 0 === Gt ? void 0 : Gt.lift) && void 0 !== pt ? pt : 0) * Dt.c, 0), Zt.setRotationEulerY(ut, Xt), Ft.meshApi instanceof Ct.e && st.length > 0) {
          for (const [tt, pt] of st) Ft.meshApi.updatePlayerCosmetic(null, ut, tt, pt, !0);
          ! function(tt, pt) {
            const ht = (0, ot.d)().Wm.QJ;
            for (const {
                attachment: At,
                nodes: bt
              }
              of tt) {
              const tt = bt.get(At.modelNode);
              if (!tt) {
                console.error(`Mob preview: attachment node ${At.modelNode} not found in ${At.modelGlb}`);
                continue
              }
              let Ut = null;
              try {
                Ut = (0, qt.b)(tt, `${tt.name}Worn`), (0, It.o)(Ut, At, ht, pt)
              } catch (Rt) {
                var Lt;
                console.error(`Mob preview: could not wear ${At.modelNode} of ${At.modelGlb}`, Rt), null === (Lt = Ut) || void 0 === Lt || Lt.dispose()
              }
            }
          }(vt, ut)
        } else Ft.meshApi.updateVariation(ut, Rt, null !== At && void 0 !== At ? At : "default");
        null !== dt && null !== nt && function(tt, pt, ht, Lt) {
          var Rt;
          const At = jt.q[tt],
            bt = (0, rt.l)();
          (0, rt.e)(At, null === (Rt = (0, Mt.b)(ht).meshMetadata.heldItemPositionParams) || void 0 === Rt ? void 0 : Rt.itemOffset, bt);
          const Gt = lt.e * bt.sm.y,
            kt = bt.usesQuaternion ? bt.quaternion : Ut.Quaternion.FromEulerVector(bt.rotation),
            mt = new et.e(`${pt.name}Hand`, gt().bK);
          mt.position.Jw((0, ft.e)(bt.position, kt, Gt, At.heldModelOffsetY())), mt.rotationQuaternion = kt, mt.sm.set(bt.sm.x, Gt, bt.sm.z), pt.clone(`${pt.name}Held`, mt).RD(!0);
          const Tt = (0, ot.d)().Wm.QJ;
          Tt.attachTransformNode(mt, Lt, Tt.getNamedNode(Lt, "ArmRightMesh"))
        }(dt, nt, Rt, ut), Zt.set(ut, "aOpacity", 1);
        const wt = null !== (ht = (0, Mt.b)(Rt).meshMetadata.lifeformTypeForModelOverride) && void 0 !== ht ? ht : Rt;
        Pt = new Ot.AnimatorState, Pt.thinInstMgr = Zt, Pt.dJ = ut, Pt.Ubt = Zt.Bbt(ut, 0), Pt.modelLifeformType = wt, Pt.nodeNameAliases = null !== (Lt = null === (Bt = (0, mt.b)(wt)) || void 0 === Bt ? void 0 : Bt.nodeNameAliases) && void 0 !== Lt ? Lt : null, Pt.startAnimation(bt, Tt.c.Movement), null === Qt || void 0 === Qt || Qt()
      })).catch((tt => {
        console.error(`Mob preview: could not load ${Rt}`, tt)
      })), () => {
        Wt = !0, Zt.onBeforeRenderObservable.remove(yt), null !== ut && (0, ot.d)().Wm.QJ.delete(ut)
      }
    }

    function Zt(tt) {
      let {
        mobType: pt,
        variation: ht,
        metaInfo: Lt,
        tamed: Rt
      } = tt, At = !1, bt = null, Ut = 0;
      const Gt = (0, ot.d)(),
        et = Gt.Wm.QJ,
        kt = tt => {
          Ut += dt * (tt / 1e3) % (2 * Math.PI), et.setRotationEulerY(bt, Ut)
        };
      return Ft(pt).then((tt => {
        if (At) return;
        bt = (0, Kt.l)(pt, st, !0, !0), et.setPosition(bt, 0, -st, 0), tt.meshApi.updateVariation(bt, pt, ht);
        const Ut = {
          wool: "Sheared" !== Lt,
          saddle: "Saddled" === Lt,
          antlers: "Antlers" === Lt,
          collar: Rt
        };
        for (const [pt, ht] of Object.entries(Ut)) et.hasGroup(bt, pt) && tt.meshApi.setMeshGroupVisibility(bt, pt, ht);
        et.set(bt, "aOpacity", 1), Gt.on("renderTickBegin", kt)
      })).catch((tt => {
        console.error(`Pet preview: could not load ${pt}`, tt)
      })), () => {
        At = !0, Gt.off("renderTickBegin", kt), null !== bt && et.delete(bt)
      }
    }
    class yt {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = pt, this.remove = null;
        const {
          engine: Lt,
          bK: Rt,
          canvas: At,
          camera: bt
        } = gt();
        tt.appendChild(At), bt.fov = ht, bt.radius = Dt.c / (2 * Math.tan(ht / 2)), Lt.resize(), Lt.runRenderLoop((() => {
          Rt.render()
        }))
      }
      show(tt) {
        var pt;
        null === (pt = this.remove) || void 0 === pt || pt.call(this), this.remove = this.place(tt)
      }
      resize(tt, pt) {
        const {
          engine: ht,
          canvas: Lt
        } = gt();
        Lt.width = tt, Lt.height = pt, ht.resize()
      }
      close() {
        var tt;
        gt().engine.stopRenderLoop(), null === (tt = this.remove) || void 0 === tt || tt.call(this), this.remove = null
      }
    }
    class Nt {
      constructor(tt) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new yt(tt, (() => () => {}), .3)
      }
      show(tt) {
        tt.figures !== this.view.figures && this.preload(tt.figures), this.view = tt, this.place()
      }
      resize(tt, pt) {
        this.preview.resize(tt, pt), this.aspect = tt / pt, this.place()
      }
      close() {
        this.preview.close();
        for (const tt of this.placed) null === tt || void 0 === tt || tt.remove();
        this.placed = [], this.drawnView = null
      }
      preload(tt) {
        const pt = () => {};
        Ft("NPC").catch(pt);
        for (const {
            bC: ht,
            cosmetics: Lt
          }
          of tt) null !== ht && nt(ht).catch(pt), Bt(gt().bK, Lt).catch(pt)
      }
      place() {
        const {
          figures: tt,
          shown: pt
        } = this.view, ht = tt.map(((ht, Lt) => {
          var Rt;
          const At = null !== (Rt = this.placed[Lt]) && void 0 !== Rt ? Rt : null;
          if (!pt[Lt]) return null === At || void 0 === At || At.remove(), null;
          const bt = (Ut = (Lt + .5) / tt.length, Gt = this.aspect, (.5 - Ut) * Dt.c * Gt);
          var Ut, Gt;
          if (null !== At && At.figure === ht && At.x === bt) return At;
          null === At || void 0 === At || At.remove();
          const et = {
            figure: ht,
            x: bt,
            placed: !1,
            remove: () => {}
          };
          return et.remove = function(tt, pt, ht) {
            return vt({
              mobType: "NPC",
              variation: null,
              animation: tt.animation
            }, tt, pt, ht)
          }(ht, bt, (() => {
            et.placed = !0, this.checkDrawn()
          })), et
        }));
        for (const Lt of this.placed.slice(tt.length)) null === Lt || void 0 === Lt || Lt.remove();
        this.placed = ht, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: tt
        } = this;
        this.placed.every(((pt, ht) => !tt.shown[ht] || !0 === (null === pt || void 0 === pt ? void 0 : pt.placed))) && this.drawnView !== tt && (this.drawnView = tt, gt().bK.onAfterRenderObservable.addOnce((() => {
          var pt;
          this.view === tt && this.drawnView === tt && (null === (pt = tt.onDrawn) || void 0 === pt || pt.call(tt))
        })))
      }
    }

    function wt(tt) {
      return new yt(tt, vt)
    }

    function xt(tt) {
      return new Nt(tt)
    }

    function Ht(tt) {
      return new yt(tt, Zt)
    }
  },
  43098: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Tt
    });
    var Lt = ht(41340),
      Rt = ht(41463),
      At = ht(41439),
      bt = ht(41356),
      Ut = ht(41342);

    function Gt(tt) {
      return `\n\t\t\t\t${(0,Ut.o)(tt,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, Ut.s)(tt, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, Ut.s)(tt, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, Ut.h)(tt, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function et(tt, pt) {
      let ht = (0, Ut.xb)(tt, "skele" + (pt - 1));
      for (let Rt = pt - 2; Rt >= 0; Rt--) ht = (0, Ut.kb)(tt, `boneIdx == ${Rt}`, (0, Ut.xb)(tt, `skele${Rt}`), ht);
      const Lt = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,Ut.s)(tt,"int","boneIdx",(0,Ut.sb)(tt,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Ut.s)(tt,"vec3","bone",ht)}\n\t\t\t\t${(0,Ut.s)(tt,"vec2","pivot",(0,Ut.h)(tt,"vec2","0.0",`${(0,Ut.Ib)(tt,"position")}.z`))}\n\t\t\t\t${(0,Ut.V)(tt)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${Lt}));`:`positionUpdated.yz += ${Lt};`}\n\t\t`
    }

    function kt(tt) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Ut.h)(tt,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const mt = {
        x: 0,
        y: 0,
        z: 0,
        Gm(tt, pt) {
          return this.x = tt[pt], this.y = tt[pt + 1], this.z = tt[pt + 2], this
        }
      },
      Tt = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (tt, pt) => ({
          ...(0, Lt.b)("CAPE"),
          BLOXD_CAPE_BONES: `${tt}`,
          BLOXD_CAPE_MAX_Y: (0, Rt.rb)(pt)
        }),
        getUniforms(tt) {
          return (0, At.b)(function(tt) {
            const pt = [];
            for (let ht = 0; ht < tt; ht++) pt.push({
              name: `skele${ht}`,
              type: "highp vec3"
            });
            return pt
          }(this.skeleLen), "vertex", tt)
        },
        bind(tt) {
          for (let pt = 0; pt < this.skeleLen; pt++) tt.updateVector3(`skele${pt}`, mt.Gm(this.skele, 3 * pt))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(tt, pt) {
          return "vertex" !== tt ? null : {
            CUSTOM_VERTEX_DEFINITIONS: Gt(pt),
            CUSTOM_VERTEX_UPDATE_POSITION: et(pt, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: kt(pt)
          }
        }
      };
    (0, bt.j)(Tt)
  },
  42979: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => kt,
      f: () => mt
    });
    var Lt = ht(41340),
      Rt = ht(41439),
      At = ht(41342),
      bt = ht(41356);
    const Ut = "bloxdTextLodBias",
      Gt = [{
        name: Ut,
        type: "float"
      }],
      et = "bloxdTextSample",
      kt = {
        planes: -.5,
        boards: -.5
      },
      mt = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, Lt.b)("TEXT_SAMPLER"),
        getUniforms: tt => (0, Rt.b)(Gt, "fragment", tt),
        bind(tt) {
          tt.updateFloat(Ut, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(tt, pt) {
          if ("fragment" !== tt) return null;
          const ht = (0, At.A)(pt, `vec4 ${et}(sampler2D s, vec2 uv, float bias)`, `fn ${et}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            Lt = (0, At.A)(pt, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            Rt = `${(0,At.L)(pt,"vDiffuseUV")} + uvOffset`,
            bt = (0, At.A)(pt, `${et}(diffuseSampler, ${Rt}, ${(0,At.xb)(pt,Ut)})`, `${et}(diffuseSampler, diffuseSamplerSampler, ${Rt}, ${(0,At.xb)(pt,Ut)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${ht} {\n\t\t\t\t\t${(0,At.s)(pt,"vec4","texel",Lt)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,At.h)(pt,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,At.h)(pt,"vec3","0.0")}, ${(0,At.h)(pt,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, At.v)(pt)]: `baseColor = ${bt};`
          }
        }
      };
    (0, bt.j)(mt)
  },
  45922: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      CapeMaterialPlugin: () => It,
      HueTintMaterialPlugin: () => Qt,
      LifeformMaterialPlugin: () => Yt,
      OverlayMaterialPlugin: () => Bt
    });
    var Lt = ht(45927),
      Rt = ht(42218);
    class At extends((0, Lt.d)(Rt.e)) {}(0, Lt.f)(Rt.e, At);
    var bt = ht(41455);
    class Ut extends((0, Lt.d)(bt.h)) {}(0, Lt.f)(bt.h, Ut);
    var Gt = ht(42044);
    class et extends((0, Lt.d)(Gt.h)) {}(0, Lt.f)(Gt.h, et);
    var kt = ht(41478),
      mt = ht(45088),
      Tt = ht(41470);
    class Ot extends((0, Lt.d)(Tt.g)) {
      constructor(tt, pt, ht) {
        super(tt, pt, ht), (0, kt.j)(tt)
      }
      dispose(tt) {
        (0, kt.m)(this._material), super.dispose(tt)
      }
    }(0, Lt.f)(Tt.g, Ot), (0, Tt.j)({
      disableUnusedSpecularTerm: Lt.c,
      isLightingDisabled: tt => tt instanceof mt.StandardMaterial && tt.disableLighting
    });
    var rt = ht(42979);
    class ft extends((0, Lt.d)(rt.f)) {}(0, Lt.f)(rt.f, ft);
    var Kt = ht(43098),
      it = ht(41332),
      qt = ht(42326),
      ot = ht(41465);
    class It extends((0, Lt.d)(Kt.e)) {}(0, Lt.f)(Kt.e, It);
    class Qt extends((0, Lt.d)(it.b)) {}(0, Lt.f)(it.b, Qt);
    class Yt extends((0, Lt.d)(qt.k)) {}(0, Lt.f)(qt.k, Yt);
    class Bt extends((0, Lt.d)(ot.b)) {}(0, Lt.f)(ot.b, Bt)
  },
  11523: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt,
      f: () => bt,
      g: () => Ut,
      i: () => Gt
    });
    var Lt = ht(26);
    const Rt = "touchSprintChanged";
    let At = !0;

    function bt() {
      return At
    }

    function Ut(tt) {
      tt !== At && (At = tt, Lt.m.bm(Rt, tt))
    }

    function Gt(tt, pt) {
      return null !== tt && null !== pt && tt > pt
    }
  },
  45927: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Nt,
      d: () => ot,
      f: () => Et
    });
    var Lt = ht(45088),
      Rt = ht(45931),
      At = ht(45983),
      bt = ht(45939),
      Ut = ht(42021),
      Gt = ht(42024),
      et = ht(42029),
      kt = ht(42033),
      mt = ht(41430),
      Tt = ht(41384),
      Ot = ht(41388),
      rt = ht(45947),
      ft = ht(41356),
      Kt = ht(41376),
      it = ht(41342);

    function qt(tt, pt) {
      return Object.assign((function(tt, ht, Lt, Rt) {
        return pt(this.featureState, tt, ht, Lt, Rt)
      }), {
        fm: tt
      })
    }

    function ot(tt) {
      const pt = class extends rt.e {
          constructor(pt, ht) {
            const Lt = (0, Kt.$)(pt),
              Rt = Lt && (0, Kt.r)(Lt, tt.name);
            for (var At = arguments.length, bt = new Array(At > 2 ? At - 2 : 0), Ut = 2; Ut < At; Ut++) bt[Ut - 2] = arguments[Ut];
            super(pt, tt.name, tt.priority, Rt ? Rt.defines : tt.defines(...bt), !1), this.featureState = void 0, this.featureState = ht, this._pluginManager._addPlugin(this), this._enable(!0), (0, Kt.v)(this._material, tt, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return tt.className
          }
          isCompatible(tt) {
            return tt === it.c.GLSL || tt === it.c.WGSL
          }
        },
        ht = (0, ft.f)(tt);
      for (const [Lt, Rt] of Object.entries(ft.c)) {
        const At = tt[Lt];
        if (At) {
          const tt = ht[Lt];
          Object.defineProperty(pt.prototype, Rt, {
            value: qt(At, tt),
            writable: !0,
            configurable: !0
          })
        }
      }
      return pt
    }
    class It extends(ot(Ut.b)) {}
    var Qt = ht(44670),
      Yt = ht(45954),
      Bt = ht(45962);

    function Dt(tt, pt, ht) {
      return (0, Bt.f)(ht, pt.urls, (() => async function(tt, pt, ht) {
        const {
          width: Lt
        } = tt[0].getSize(), Rt = tt.map(((tt, ht) => {
          var Rt;
          const At = Math.round(tt.getSize().height / Lt),
            bt = null === pt || void 0 === pt ? void 0 : pt[ht];
          return {
            pixels: bt && bt.byteLength === Lt * Lt * At * 4 ? bt : null !== (Rt = Mt.get(tt.getInternalTexture())) && void 0 !== Rt ? Rt : tt._readPixelsSync(),
            layers: At
          }
        })), At = Math.min(ht.Vr().getCaps().texture2DArrayMaxLayerCount, 256), Ut = (0, Bt.e)(Rt, Lt, At).map((tt => {
          let {
            pixels: pt,
            layers: Rt
          } = tt;
          return {
            atlas: new Yt.e(pt, Lt, Lt, Rt, Qt.c.TEXTUREFORMAT_RGBA, ht, !0, !1, bt.b.NEAREST_NEAREST_MIPLINEAR),
            layers: Rt
          }
        }));
        return tt.forEach(((tt, pt) => {
          const Lt = tt.getInternalTexture();
          Mt.has(Lt) || (! function(tt, pt) {
            const ht = pt.createRawTexture(new Uint8Array(4), 1, 1, Qt.c.TEXTUREFORMAT_RGBA, !1, !1, bt.b.NEAREST_SAMPLINGMODE);
            tt._hardwareTexture.release(), pt.unbindAllTextures(), ht._swapAndDie(tt, !1)
          }(Lt, ht.Vr()), Mt.set(Lt, Rt[pt].pixels))
        })), Ut
      }(tt, pt.pixels, ht)))
    }
    const Mt = new WeakMap;
    var Ct = ht(42038);
    class jt extends(ot(Gt.e)) {
      constructor(tt, pt) {
        super(tt, pt), this.loaded = new Set, this.mirrors = void 0, this.mirrors = pt.textures.map((tt => tt.mirror)), pt.useWebGL2 && !pt.imagesPerAtlas.length && pt.textureAtlases.splice(0, pt.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((tt, pt) => {
          tt.onLoadObservable.add((tt => {
            this.setTextureArrayData(tt, pt).catch((tt => {
              console.error(`Failed to build the texture arrays, at atlas ${pt}`, tt)
            }))
          }))
        })), (0, Ct.j)(pt, tt.shaderLanguage)
      }
      async setTextureArrayData(tt, pt) {
        const ht = this.featureState,
          {
            width: Lt,
            height: Rt
          } = tt.getSize(),
          At = this._material.shaderLanguage;
        if (!ht.useWebGL2) return void(0, Ct.h)(this._material, ht, pt, Lt, Math.round(Rt / Lt), At);
        if (this.loaded.add(pt), this.loaded.size < this.mirrors.length) return;
        const bt = await Dt(this.mirrors, ht.sources, this._material.bJ());
        (0, Ct.d)(this._material, ht, bt, Lt, At)
      }
    }
    var lt = ht(45968),
      Xt = ht(45141),
      st = ht(41223),
      dt = ht(45972),
      Wt = ht(45254),
      ut = ht(45129),
      Pt = ht(45901),
      gt = ht(41665),
      Ft = ht(45978);
    class nt extends lt.c {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const vt = {
      Mesh: dt.d,
      TransformNode: Pt.e,
      Um: lt.c,
      VertexBuffer: lt.g,
      BoundingInfo: Xt.b,
      ar: st.ar,
      ArenaBuffer: nt,
      SubMesh: ut.d,
      VertexData: Wt.b,
      MirroredGeometry: Ft.b,
      meshFromArrays: Ft.c,
      plainMeshFromArrays: Ft.e
    };
    (0, gt.f)(vt);
    var Zt = ht(41478);
    class yt extends(ot(kt.i)) {
      constructor(tt, pt) {
        if (super(tt, pt), tt instanceof Lt.StandardMaterial && pt.dirLightCount > 0) {
          const pt = tt,
            ht = pt._blockDirtyMechanism;
          pt._blockDirtyMechanism = !0, tt.disableLighting = !0, pt._blockDirtyMechanism = ht;
          const Lt = (0, Kt.$)(tt);
          Lt && (Lt.disableLighting = !0, (0, Kt.Z)(Lt))
        }(0, Zt.j)(tt)
      }
      dispose(tt) {
        (0, Zt.m)(this._material), super.dispose(tt)
      }
    }

    function Nt(tt, pt) {
      if (!(pt instanceof Lt.StandardMaterial) || pt.specularTexture) return;
      const {
        r: ht,
        g: Rt,
        b: At
      } = pt.specularColor;
      0 === ht && 0 === Rt && 0 === At && (tt.SPECULARTERM = !1)
    }(0, kt.f)({
      disableUnusedSpecularTerm: Nt
    });
    var wt = ht(41398),
      xt = ht(41680);
    const Ht = new RegExp(`^#define ${et.b}\\s*$`, "m");
    class Vt extends(ot(et.d)) {
      constructor(tt, pt) {
        super(tt, pt), this.Wr = !1, pt.ditherOnlyWhileFading && (xt.e.add(tt), this.prewarmDitherTwins(tt))
      }
      prewarmDitherTwins(tt) {
        const pt = new WeakSet;
        tt.onEffectCreatedObservable.add((ht => {
          let {
            effect: Lt,
            subMesh: Rt
          } = ht;
          if (this.featureState.prewarmingDither || pt.has(Lt)) return;
          pt.add(Lt);
          const At = null === Rt || void 0 === Rt ? void 0 : Rt.getMesh();
          At && !Ht.test(Lt.defines) && tt.bJ().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(At) || pt.delete(Lt)
          }))
        }))
      }
      prewarmDither(tt) {
        if (this.Wr || tt.mF()) return !1;
        const pt = new ut.d(0, 0, 0, 0, 0, tt, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(tt, pt)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== pt.effect
      }
      dispose(tt) {
        this.Wr = !0, super.dispose(tt)
      }
    }
    class ct extends(ot(mt.c)) {}
    const zt = new Map;

    function Et(tt, pt) {
      zt.set(tt, pt)
    }
    Et(Ut.b, It), Et(Gt.e, jt), Et(et.d, Vt), Et(kt.i, yt), Et(mt.c, ct), (0, Tt.b)({
      create: (tt, pt) => {
        const ht = new Lt.StandardMaterial(tt.name, pt);
        return (0, wt.m)(tt, ht), ht.detailMap._pluginDefineNames
      },
      write: (tt, pt, ht) => {
        (0, wt.V)(tt.mirror, pt, ht)
      },
      addFeature: (tt, pt, ht) => {
        const Lt = zt.get(pt.feature);
        if (!Lt) throw new Error(`${pt.feature.name} has no plugin class (registerPluginClass)`);
        new Lt(tt.mirror, pt.state, ...ht)
      },
      texture: (tt, pt, ht) => {
        let {
          url: Lt,
          noMipmap: Rt,
          invertY: At,
          samplingMode: Ut,
          data: Gt,
          sets: et
        } = ht;
        if (!Gt) {
          const ht = new bt.b(Lt, pt, Rt, At, Ut, null, ((tt, pt) => {
            (0, Ot.Q)(Lt, (0, Ot.ab)(tt, pt))
          }));
          return Object.assign(ht, et), void(0, Ot.F)(tt, ht)
        }
        const kt = {},
          mt = new Promise(((tt, pt) => {
            kt.onLoad = tt, kt.onError = (tt, ht) => {
              pt(new Error(`${Gt.context}: ${(null===ht||void 0===ht?void 0:ht.message)||tt||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: Tt,
            bytes: rt,
            label: ft
          } = Gt,
          Kt = {
            noMipmap: Rt,
            invertY: !1,
            samplingMode: Ut,
            ...kt,
            mimeType: Tt,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          it = new bt.b(null, pt, Kt);
        wt.q.set(it, mt), Object.assign(it, et), it.updateURL(Lt, rt);
        const qt = it.getInternalTexture();
        qt && (qt.label = ft), tt.uvSet = it.coordinatesIndex, tt.matrix.set((0, wt.M)(it)), (0, Ot.F)(tt, it)
      },
      cube: (tt, pt, ht) => {
        let {
          rootUrl: Lt,
          files: At,
          noMipmap: Ut,
          luminance: Gt
        } = ht;
        const {
          samplingMode: et
        } = tt.sampler, kt = et === (0, Ot.x)(Ut) ? null : () => {
          (0, wt.L)(mt, et)
        }, mt = new Rt.d(Lt, pt, null, Ut, At, kt, null, (0, Ot.v)(Gt));
        mt.coordinatesMode = bt.b.SKYBOX_MODE, (0, Ot.F)(tt, mt)
      },
      canvas: (tt, pt, ht) => {
        let {
          width: Lt,
          height: Rt,
          mipmaps: Ut,
          samplingMode: Gt,
          hasAlpha: et = !1,
          wrap: kt = bt.b.CLAMP_ADDRESSMODE
        } = ht;
        const mt = new At.d(pt, {
          width: Lt,
          height: Rt
        }, tt, Ut, Gt);
        mt.hasAlpha = et, mt.wrapU = kt, mt.wrapV = kt;
        const Tt = (0, wt.z)(mt);
        return (0, wt.A)(Tt, mt), Tt
      }
    })
  },
  45978: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      c: () => mt,
      e: () => Tt
    });
    var Lt = ht(45968),
      Rt = ht(44897),
      At = ht(45141),
      bt = ht(45261),
      Ut = ht(45972),
      Gt = ht(45254),
      et = ht(41533);
    class kt extends bt.c {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (tt, pt) => {
          this.releaseUnlessInstanced(pt)
        }, this.onLinked = null
      }
      link(tt) {
        var pt;
        (0, et.m)(tt), this.model = tt, null === (pt = this.onLinked) || void 0 === pt || pt.call(this, tt)
      }
      relink() {
        this.release();
        const tt = [];
        for (const Rt of Object.values(this._vertexBuffers))
          if (!Rt.getIsInstanced()) {
            const {
              byteOffset: pt,
              byteStride: ht,
              type: Lt,
              normalized: At
            } = Rt;
            tt.push({
              kind: Rt.getKind(),
              data: Rt.getData(),
              offset: pt,
              stride: ht,
              components: Rt.getSize(),
              glType: Lt,
              isNormalized: At
            })
          } const pt = this._indices.length ? this._indices : null,
          {
            minimum: ht,
            maximum: Lt
          } = this.extend;
        this.link(new et.g(tt, pt, this.getTotalVertices(), new Float64Array(ht.bUt()), new Float64Array(Lt.bUt())))
      }
      copy(tt) {
        if (!this.model) return super.copy(tt);
        const pt = new kt(tt, this.bJ()),
          ht = this.UUt(void 0, !0);
        ht && pt.setIndices(ht);
        let bt = !1;
        for (const At in this._vertexBuffers) {
          const tt = this._vertexBuffers[At],
            ht = tt.getData();
          if (!ht) continue;
          const Ut = tt.getSize(),
            {
              type: Gt,
              byteOffset: et,
              byteStride: kt,
              normalized: mt
            } = tt;
          bt ||= tt.isUpdatable();
          const Tt = tt.getIsInstanced() ? (ht instanceof Array ? 4 * ht.length : ht.byteLength) / kt : this.getTotalVertices(),
            Ot = (0, Rt.t)(ht, Ut, Gt, et, kt, Tt, !0),
            rt = {
              updatable: tt.isUpdatable(),
              stride: Ut,
              type: Gt,
              normalized: mt,
              takeBufferOwnership: !0,
              instanced: tt.getIsInstanced()
            };
          pt.setVerticesBuffer(new Lt.g(this.Vr(), Ot, At, rt), Tt)
        }
        return pt._updatable = bt, pt._boundingInfo = new At.b(this.extend.minimum, this.extend.maximum), pt.relink(), pt
      }
      static mergeMeshes(tt, pt, ht, Lt, Rt, At) {
        const Gt = tt[0].bJ(),
          et = new Ut.d(tt[0].name + "_merged", Gt),
          mt = new kt(bt.c.RandomId(), Gt, void 0, !1, et);
        try {
          if (!Ut.d.MergeMeshes(tt, pt, ht, et, Rt, At)) return et.dispose(), null
        } catch (Tt) {
          throw et.dispose(), Tt
        }
        return mt.relink(), et
      }
      removeVerticesData(tt) {
        this.releaseUnlessInstanced(tt), super.removeVerticesData(tt)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(tt) {
        var pt;
        tt && null !== (pt = this.getVertexBuffer(tt)) && void 0 !== pt && pt.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, et.q)(this.model), this.model = null)
      }
    }

    function mt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ut.d(tt, ht);
      const Rt = (0, et.k)(pt),
        {
          positions: At,
          normals: mt,
          uvs: Tt,
          indices: Ot,
          named: rt = {}
        } = pt,
        ft = new Gt.b;
      ft.positions = At, ft.normals = null !== mt && void 0 !== mt ? mt : null, ft.uvs = null !== Tt && void 0 !== Tt ? Tt : null, ft.indices = Ot;
      const Kt = new kt(bt.c.RandomId(), ht, ft, !1, Lt);
      for (const {
          kind: bt,
          components: Ut
        }
        of Rt.vertexAttributes) bt in rt && Lt.setVerticesData(bt, rt[bt], !1, Ut);
      return Kt.link(Rt), Lt
    }

    function Tt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Rt = new Ut.d(tt, ht),
        {
          positions: At,
          normals: bt,
          uvs: et,
          indices: kt
        } = pt;
      return Object.assign(new Gt.b, {
        positions: At,
        normals: bt,
        uvs: et,
        indices: kt
      }).applyToMesh(Rt, Lt), Rt
    }
  },
  45962: (tt, pt, ht) => {
    function Lt(tt, pt, ht) {
      const Lt = pt * pt * 4,
        Rt = tt[0].layers,
        At = Rt * (tt.length - 1) + tt[tt.length - 1].layers,
        bt = new Uint8Array(At * Lt);
      tt.forEach(((pt, ht) => {
        const At = ht + 1 < tt.length ? Math.min(pt.layers, Rt) : pt.layers;
        bt.set(new Uint8Array(pt.pixels.buffer, pt.pixels.byteOffset, At * Lt), ht * Rt * Lt)
      }));
      const Ut = Math.max(1, Math.min(At, ht || At));
      if (Ut === At) return [{
        pixels: bt,
        layers: At
      }];
      const Gt = [];
      for (let et = 0; et < At; et += Ut) {
        const tt = Math.min(At, et + Ut);
        Gt.push({
          pixels: bt.slice(et * Lt, tt * Lt),
          layers: tt - et
        })
      }
      return Gt
    }
    ht.d(pt, {
      e: () => Lt,
      f: () => At
    });
    const Rt = new WeakMap;

    function At(tt, pt, ht) {
      var Lt, At;
      const bt = null !== (Lt = Rt.get(tt)) && void 0 !== Lt ? Lt : new Map;
      Rt.set(tt, bt);
      const Ut = null !== (At = bt.get(pt[0])) && void 0 !== At ? At : [];
      bt.set(pt[0], Ut);
      const Gt = Ut.find((tt => tt.urls.length === pt.length && tt.urls.every(((tt, ht) => tt === pt[ht]))));
      if (Gt) return Gt.built;
      const et = {
        urls: [...pt],
        built: ht()
      };
      return Ut.push(et), et.built.catch((() => {
        Ut.splice(Ut.indexOf(et), 1)
      })), et.built
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);