export const id = 191;
export const ids = [191];
export const modules = {
  11369: (ss, ws, Gs) => {
    function us(ss, ws) {
      return 0 === ss.length ? 0 : ss[Math.min(ss.length - 1, Math.floor(ws * ss.length))]
    }

    function ns(ss) {
      return ss.toFixed(1)
    }
    Gs.d(ws, {
      c: () => ns,
      d: () => us
    })
  },
  45552: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Qs,
      f: () => Ps,
      h: () => qs,
      l: () => xs,
      o: () => ks
    });
    var us = Gs(394),
      ns = Gs(2930),
      cs = Gs(129),
      Es = Gs(41090),
      Ks = Gs(41295),
      bs = Gs(41159),
      os = Gs(41510);
    class Zs {
      constructor(ss, ws) {
        this.pose = ss, this.nodes = void 0, this.nodes = ss.boneNames.map((ss => ws.get(ss)))
      }
      get lengthSeconds() {
        return this.pose.clip.lengthSeconds
      }
      write(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.pose.pose(ss, ws), (0, os.p)(this.pose, this.nodes)
      }
    }

    function Us(ss) {
      ss.unfreezeWorldMatrix();
      for (const ws of ss.getChildren()) Us(ws)
    }
    async function Ps(ss, ws, Gs, us) {
      let {
        keepTransforms: ns,
        backFaceCulling: cs
      } = us;
      const Es = await (0, bs.l)(ws, ss),
        Ks = (0, bs.f)(null !== Gs && void 0 !== Gs ? Gs : ws, ss, void 0, cs);
      (0, bs.p)(Es, Ks, {
        keepTransforms: ns,
        backFaceCulling: cs,
        onProcessedMesh: ws => {
          ss.xJs(ws, !1), ws.isVisible = !1
        }
      });
      for (const bs of Es.rootNodes) Us(bs);
      return Es
    }

    function xs(ss, ws) {
      for (const Gs of [ss, ...ss.getChildMeshes()]) "isVisible" in Gs && (Gs.isVisible = ws)
    }

    function qs(ss) {
      const ws = new Map;
      for (const Gs of ss.getNodes()) ws.set(Gs.name, Gs);
      return ws
    }

    function ks(ss, ws, Gs, us) {
      xs(ss, !0), (0, bs.u)(ss, ws.overlayColour), Gs.attachTransformNode(ss, us, Gs.getNamedNode(us, ws.destNode))
    }
    class Qs {
      constructor(ss, ws, Gs) {
        this.Zq = ss, this.thinInstMgr = ws, this.mN = Gs, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(ss) {
        const {
          modelGlb: ws,
          texture: Gs,
          animation: us
        } = ss, ns = (0, bs.j)(ws, Gs);
        return ns in this.modelCache || (this.modelCache[ns] = (async () => {
          try {
            const ns = qs(await Ps(this.Zq, ws, Gs, (0, Ks.h)(ss))),
              cs = void 0 === us ? null : (0, os.l)(us, (ss => {
                const ws = ns.get(ss);
                return ws ? (0, os.j)(ws) : null
              }));
            return {
              nodesByName: ns,
              bones: null === cs ? null : new Zs(cs, ns)
            }
          } catch (cs) {
            throw delete this.modelCache[ns], console.error(`Failed to load preview attachment ${ns}:`, cs), cs
          }
        })()), this.modelCache[ns]
      }
      async update(ss, ws) {
        var Gs;
        const {
          thinInstMgr: cs,
          mN: Es
        } = this;
        this.cosmeticNames[ss] = ws;
        const Ks = this.attachmentsByType[ss];
        if (Ks)
          for (const {
              mesh: ns,
              destNode: os,
              bones: Zs,
              walkPosed: Us
            }
            of Ks) {
            null !== Zs && (0, us.fb)(this.shownBones, Zs), null === Us || void 0 === Us || Us.write(0, 0), xs(ns, !1);
            const ss = cs.getNamedNode(Es, os);
            cs.detachTransformNodeIfFound(ns, Es, ss)
          }
        this.attachmentsByType[ss] = [];
        const bs = (0, ns.n)(ss, ws);
        if (null !== bs && void 0 !== bs && null !== (Gs = bs.attachments) && void 0 !== Gs && Gs.length)
          for (const us of bs.attachments) {
            let Gs;
            try {
              Gs = await this.loadModel(us)
            } catch {
              continue
            }
            if (this.cosmeticNames[ss] !== ws) return;
            const ns = Gs.nodesByName.get(us.modelNode);
            ns ? (ks(ns, us, cs, Es), this.attachmentsByType[ss].push({
              mesh: ns,
              modelGlb: us.modelGlb,
              destNode: us.destNode,
              nodesByName: Gs.nodesByName,
              bones: Gs.bones,
              walkBones: new Map,
              walkPosed: null
            }), null !== Gs.bones && this.shownBones.push(Gs.bones)) : console.error(`Preview attachment node ${us.modelNode} not found in ${us.modelGlb}`)
          }
      }
      writeWalk(ss, ws, Gs) {
        for (const us in this.attachmentsByType)
          for (const ns of this.attachmentsByType[us]) {
            const us = null === ns.bones ? (0, cs.b)(ss.attachmentClips, ns.modelGlb) : void 0,
              Es = void 0 === us ? null : Ms(ns, us);
            null !== Es && (Es.write(ws * Es.lengthSeconds, Gs), ns.walkPosed = 0 === Gs ? null : Es)
          }
      }
      writePoses(ss) {
        for (const ws of this.shownBones) ws.write(ss)
      }
    }

    function Ms(ss, ws) {
      let Gs = ss.walkBones.get(ws);
      if (void 0 === Gs) {
        const {
          nodesByName: us
        } = ss, ns = (0, os.l)(ws, (ss => {
          const ws = us.get(ss);
          return ws ? (ws.rotationQuaternion ??= Es.Quaternion.FromEulerVector(ws.rotation), (0, os.j)(ws)) : null
        }));
        Gs = null === ns ? null : new Zs(ns, us), ss.walkBones.set(ws, Gs)
      }
      return Gs
    }
  },
  45521: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      openMobLineupPreview: () => as,
      openMobPreview: () => Ys,
      openPetPreview: () => fs
    });
    var us = Gs(44346),
      ns = Gs(44588),
      cs = Gs(45528),
      Es = Gs(41189),
      Ks = Gs(41090),
      bs = Gs(44764),
      os = Gs(45547),
      Zs = Gs(42434),
      Us = Gs(41150),
      Ps = Gs(40331),
      xs = Gs(41084),
      qs = Gs(42339),
      ks = Gs(42337),
      Qs = Gs(42075),
      Ms = Gs(41295),
      ls = Gs(41159),
      Cs = Gs(2998),
      ms = Gs(45552),
      gs = Gs(2930);
    const rs = new Map;

    function Ds(ss, ws) {
      const Gs = function(ss) {
        return ss.flatMap((ss => {
          var ws;
          let [Gs, us] = ss;
          const ns = void 0 === us || null === (ws = (0, gs.n)(Gs, us)) || void 0 === ws ? void 0 : ws.attachments;
          return null !== ns && void 0 !== ns ? ns : []
        }))
      }(ws).map((ws => function(ss, ws) {
        const {
          modelGlb: Gs,
          texture: us
        } = ws, ns = (0, Ms.h)(ws), cs = `${(0,ls.j)(Gs,us)}|${ns.keepTransforms}`;
        let Es = rs.get(cs);
        return Es || (Es = (0, ms.f)(ss, Gs, us, ns).then(ms.h, (ss => {
          throw rs.delete(cs), ss
        })), rs.set(cs, Es)), Es
      }(ss, ws).then((ss => ({
        attachment: ws,
        nodes: ss
      })), (ss => (console.error(`Mob preview: could not load ${ws.modelGlb}`, ss), null)))));
      return Promise.all(Gs).then((ss => ss.filter((ss => null !== ss))))
    }
    var ys = Gs(6496),
      Fs = Gs(42129),
      zs = Gs(42100),
      Os = Gs(41783),
      Is = Gs(41594);
    Gs(45560), Gs(44991), Gs(45563);
    const es = Math.PI - Math.PI / 16,
      Bs = 6,
      Hs = Math.PI / 4;
    let Ts = null;
    const hs = {},
      Ss = new Map;

    function ts() {
      if (null !== Ts) return Ts;
      const ss = document.createElement("canvas");
      ss.classList.add("MobPreviewCanvas");
      const ws = new us.d(ss, !0, {
        preserveDrawingBuffer: !0
      });
      ws.qJs = (0, Cs.i)().Vo.engine.qJs;
      const Gs = new ns.b(ws);
      Gs.clearColor = new Es.d(0, 0, 0, 0), Gs.ambientColor = new Es.Color3(1, 1, 1);
      const os = new cs.e("rk", Math.PI / 2, Math.PI / 2, 1, Ks.AP.Zero(), Gs),
        Zs = new bs.d("light", new Ks.AP(-.1, 1, -.3), Gs);
      return Zs.diffuse = new Es.Color3(1, 1, 1), Zs.specular = new Es.Color3(1, 1, 1), Zs.groundColor = new Es.Color3(.5, .5, .5), Gs.onBeforeCameraRenderObservable.add((() => {
        const ss = (0, Cs.i)();
        ss.po && ss.Vo.lN.flushWithoutCulling()
      })), Ts = {
        engine: ws,
        Zq: Gs,
        canvas: ss,
        camera: os
      }, Ts
    }

    function Rs(ss) {
      return hs[ss] ??= (0, Qs.u)(ss, ts().Zq, !0).catch((ws => {
        throw delete hs[ss], ws
      })), hs[ss]
    }

    function Ws(ss) {
      let ws = Ss.get(ss);
      return ws || (ws = Os.s[ss].loadModel(ts().Zq, !1).then((ss => (ss.Rm(!1), ss)), (ws => {
        throw Ss.delete(ss), ws
      })), Ss.set(ss, ws)), ws
    }

    function Vs(ss) {
      var ws, Gs, us;
      let {
        mobType: ns,
        variation: cs,
        animation: Es
      } = ss, bs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Ms = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, gs = arguments.length > 3 ? arguments[3] : void 0;
      const rs = null !== (ws = null === bs || void 0 === bs ? void 0 : bs.size) && void 0 !== ws ? ws : 1,
        Bs = null !== (Gs = null === bs || void 0 === bs ? void 0 : bs.cosmetics) && void 0 !== Gs ? Gs : [],
        Hs = null !== (us = null === bs || void 0 === bs ? void 0 : bs.Sy) && void 0 !== us ? us : null;
      let Ts = !1,
        hs = null,
        Ss = null;
      const {
        engine: Vs,
        Zq: Ls
      } = ts(), ps = Ls.onBeforeRenderObservable.add((() => {
        var ss;
        null === (ss = Ss) || void 0 === ss || ss.render(Vs.getDeltaTime())
      })), vs = null === Hs ? null : Ws(Hs).catch((ss => (console.error(`Mob preview: could not load ${Hs}`, ss), null)));
      return Promise.all([Rs(ns), vs, Ds(ts().Zq, Bs)]).then((ss => {
        var ws, Gs, us, Ds;
        let [Rs, Ws, Vs] = ss;
        if (Ts) return;
        const Ls = (0, Cs.i)().Vo.lN,
          {
            hitBoxDimensions: ps
          } = (0, Zs.h)(ns),
          vs = ys.c / Math.max(ps.height, ps.width);
        if (hs = (0, Qs.k)(ns, vs * rs, !0, !0), Ls.setPosition(hs, Ms, -ps.height * vs / 2 + (null !== (ws = null === bs || void 0 === bs ? void 0 : bs.lift) && void 0 !== ws ? ws : 0) * ys.f, 0), Ls.setRotationEulerY(hs, es), Rs.meshApi instanceof zs.b && Bs.length > 0) {
          for (const [ss, ws] of Bs) Rs.meshApi.updatePlayerCosmetic(null, hs, ss, ws, !0);
          ! function(ss, ws) {
            const Gs = (0, Cs.i)().Vo.lN;
            for (const {
                attachment: cs,
                nodes: Es
              }
              of ss) {
              const ss = Es.get(cs.modelNode);
              if (!ss) {
                console.error(`Mob preview: attachment node ${cs.modelNode} not found in ${cs.modelGlb}`);
                continue
              }
              let Ks = null;
              try {
                Ks = (0, ls.b)(ss, `${ss.name}Worn`), (0, ms.o)(Ks, cs, Gs, ws)
              } catch (ns) {
                var us;
                console.error(`Mob preview: could not wear ${cs.modelNode} of ${cs.modelGlb}`, ns), null === (us = Ks) || void 0 === us || us.dispose()
              }
            }
          }(Vs, hs)
        } else Rs.meshApi.updateVariation(hs, ns, null !== cs && void 0 !== cs ? cs : "default");
        null !== Hs && null !== Ws && function(ss, ws, Gs, us) {
          var ns;
          const cs = Os.s[ss],
            Es = (0, qs.m)();
          (0, qs.f)(cs, null === (ns = (0, Fs.e)(Gs).meshMetadata.heldItemPositionParams) || void 0 === ns ? void 0 : ns.itemOffset, Es);
          const bs = Is.e * Es.Ro.y,
            Zs = Es.usesQuaternion ? Es.quaternion : Ks.Quaternion.FromEulerVector(Es.rotation),
            Us = new os.b(`${ws.name}Hand`, ts().Zq);
          Us.position.iW((0, ks.e)(Es.position, Zs, bs, cs.heldModelOffsetY())), Us.rotationQuaternion = Zs, Us.Ro.set(Es.Ro.x, bs, Es.Ro.z), ws.clone(`${ws.name}Held`, Us).Rm(!0);
          const Ps = (0, Cs.i)().Vo.lN;
          Ps.attachTransformNode(Us, us, Ps.getNamedNode(us, "ArmRightMesh"))
        }(Hs, Ws, ns, hs), Ls.set(hs, "aOpacity", 1);
        const Ys = null !== (Gs = (0, Fs.e)(ns).meshMetadata.lifeformTypeForModelOverride) && void 0 !== Gs ? Gs : ns;
        Ss = new xs.AnimatorState, Ss.thinInstMgr = Ls, Ss.mN = hs, Ss.yEs = Ls.WEs(hs, 0), Ss.modelLifeformType = Ys, Ss.nodeNameAliases = null !== (us = null === (Ds = (0, Us.c)(Ys)) || void 0 === Ds ? void 0 : Ds.nodeNameAliases) && void 0 !== us ? us : null, Ss.startAnimation(Es, Ps.g.Movement), null === gs || void 0 === gs || gs()
      })).catch((ss => {
        console.error(`Mob preview: could not load ${ns}`, ss)
      })), () => {
        Ts = !0, Ls.onBeforeRenderObservable.remove(ps), null !== hs && (0, Cs.i)().Vo.lN.delete(hs)
      }
    }

    function Ls(ss) {
      let {
        mobType: ws,
        variation: Gs,
        metaInfo: us,
        tamed: ns
      } = ss, cs = !1, Es = null, Ks = 0;
      const bs = (0, Cs.i)(),
        os = bs.Vo.lN,
        Zs = ss => {
          Ks += Hs * (ss / 1e3) % (2 * Math.PI), os.setRotationEulerY(Es, Ks)
        };
      return Rs(ws).then((ss => {
        if (cs) return;
        Es = (0, Qs.k)(ws, Bs, !0, !0), os.setPosition(Es, 0, -Bs, 0), ss.meshApi.updateVariation(Es, ws, Gs);
        const Ks = {
          wool: "Sheared" !== us,
          saddle: "Saddled" === us,
          antlers: "Antlers" === us,
          collar: ns
        };
        for (const [ws, Gs] of Object.entries(Ks)) os.hasGroup(Es, ws) && ss.meshApi.setMeshGroupVisibility(Es, ws, Gs);
        os.set(Es, "aOpacity", 1), bs.on("renderTickBegin", Zs)
      })).catch((ss => {
        console.error(`Pet preview: could not load ${ws}`, ss)
      })), () => {
        cs = !0, bs.off("renderTickBegin", Zs), null !== Es && os.delete(Es)
      }
    }
    class ps {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
        this.place = ws, this.remove = null;
        const {
          engine: us,
          Zq: ns,
          canvas: cs,
          camera: Es
        } = ts();
        ss.appendChild(cs), Es.fov = Gs, Es.radius = ys.f / (2 * Math.tan(Gs / 2)), us.resize(), us.runRenderLoop((() => {
          ns.render()
        }))
      }
      show(ss) {
        var ws;
        null === (ws = this.remove) || void 0 === ws || ws.call(this), this.remove = this.place(ss)
      }
      resize(ss, ws) {
        const {
          engine: Gs,
          canvas: us
        } = ts();
        us.width = ss, us.height = ws, Gs.resize()
      }
      close() {
        var ss;
        ts().engine.stopRenderLoop(), null === (ss = this.remove) || void 0 === ss || ss.call(this), this.remove = null
      }
    }
    class vs {
      constructor(ss) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new ps(ss, (() => () => {}), .3)
      }
      show(ss) {
        ss.figures !== this.view.figures && this.preload(ss.figures), this.view = ss, this.place()
      }
      resize(ss, ws) {
        this.preview.resize(ss, ws), this.aspect = ss / ws, this.place()
      }
      close() {
        this.preview.close();
        for (const ss of this.placed) null === ss || void 0 === ss || ss.remove();
        this.placed = [], this.drawnView = null
      }
      preload(ss) {
        const ws = () => {};
        Rs("NPC").catch(ws);
        for (const {
            Sy: Gs,
            cosmetics: us
          }
          of ss) null !== Gs && Ws(Gs).catch(ws), Ds(ts().Zq, us).catch(ws)
      }
      place() {
        const {
          figures: ss,
          shown: ws
        } = this.view, Gs = ss.map(((Gs, us) => {
          var ns;
          const cs = null !== (ns = this.placed[us]) && void 0 !== ns ? ns : null;
          if (!ws[us]) return null === cs || void 0 === cs || cs.remove(), null;
          const Es = (Ks = (us + .5) / ss.length, bs = this.aspect, (.5 - Ks) * ys.f * bs);
          var Ks, bs;
          if (null !== cs && cs.figure === Gs && cs.x === Es) return cs;
          null === cs || void 0 === cs || cs.remove();
          const os = {
            figure: Gs,
            x: Es,
            placed: !1,
            remove: () => {}
          };
          return os.remove = function(ss, ws, Gs) {
            return Vs({
              mobType: "NPC",
              variation: null,
              animation: ss.animation
            }, ss, ws, Gs)
          }(Gs, Es, (() => {
            os.placed = !0, this.checkDrawn()
          })), os
        }));
        for (const us of this.placed.slice(ss.length)) null === us || void 0 === us || us.remove();
        this.placed = Gs, this.checkDrawn()
      }
      checkDrawn() {
        const {
          view: ss
        } = this;
        this.placed.every(((ws, Gs) => !ss.shown[Gs] || !0 === (null === ws || void 0 === ws ? void 0 : ws.placed))) && this.drawnView !== ss && (this.drawnView = ss, ts().Zq.onAfterRenderObservable.addOnce((() => {
          var ws;
          this.view === ss && this.drawnView === ss && (null === (ws = ss.onDrawn) || void 0 === ws || ws.call(ss))
        })))
      }
    }

    function Ys(ss) {
      return new ps(ss, Vs)
    }

    function as(ss) {
      return new vs(ss)
    }

    function fs(ss) {
      return new ps(ss, Ls)
    }
  },
  42840: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ps
    });
    var us = Gs(41199),
      ns = Gs(41302),
      cs = Gs(41289),
      Es = Gs(41210),
      Ks = Gs(41203);

    function bs(ss) {
      return `\n\t\t\t\t${(0,Ks.B)(ss,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, Ks.I)(ss, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, Ks.I)(ss, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, Ks.p)(ss, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function os(ss, ws) {
      let Gs = (0, Ks.Gb)(ss, "skele" + (ws - 1));
      for (let ns = ws - 2; ns >= 0; ns--) Gs = (0, Ks.sb)(ss, `boneIdx == ${ns}`, (0, Ks.Gb)(ss, `skele${ns}`), Gs);
      const us = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,Ks.I)(ss,"int","boneIdx",(0,Ks.Ab)(ss,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Ks.I)(ss,"vec3","bone",Gs)}\n\t\t\t\t${(0,Ks.I)(ss,"vec2","pivot",(0,Ks.p)(ss,"vec2","0.0",`${(0,Ks.Pb)(ss,"position")}.z`))}\n\t\t\t\t${(0,Ks.cb)(ss)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${us}));`:`positionUpdated.yz += ${us};`}\n\t\t`
    }

    function Zs(ss) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Ks.p)(ss,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Us = {
        x: 0,
        y: 0,
        z: 0,
        Zo(ss, ws) {
          return this.x = ss[ws], this.y = ss[ws + 1], this.z = ss[ws + 2], this
        }
      },
      Ps = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (ss, ws) => ({
          ...(0, us.e)("CAPE"),
          BLOXD_CAPE_BONES: `${ss}`,
          BLOXD_CAPE_MAX_Y: (0, ns.sb)(ws)
        }),
        getUniforms(ss) {
          return (0, cs.b)(function(ss) {
            const ws = [];
            for (let Gs = 0; Gs < ss; Gs++) ws.push({
              name: `skele${Gs}`,
              type: "highp vec3"
            });
            return ws
          }(this.skeleLen), "vertex", ss)
        },
        bind(ss) {
          for (let ws = 0; ws < this.skeleLen; ws++) ss.updateVector3(`skele${ws}`, Us.Zo(this.skele, 3 * ws))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(ss, ws) {
          return "vertex" !== ss ? null : {
            CUSTOM_VERTEX_DEFINITIONS: bs(ws),
            CUSTOM_VERTEX_UPDATE_POSITION: os(ws, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: Zs(ws)
          }
        }
      };
    (0, Es.m)(Ps)
  },
  42740: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs,
      g: () => Us
    });
    var us = Gs(41199),
      ns = Gs(41289),
      cs = Gs(41203),
      Es = Gs(41210);
    const Ks = "bloxdTextLodBias",
      bs = [{
        name: Ks,
        type: "float"
      }],
      os = "bloxdTextSample",
      Zs = {
        planes: -.5,
        boards: -.5
      },
      Us = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, us.e)("TEXT_SAMPLER"),
        getUniforms: ss => (0, ns.b)(bs, "fragment", ss),
        bind(ss) {
          ss.updateFloat(Ks, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(ss, ws) {
          if ("fragment" !== ss) return null;
          const Gs = (0, cs.O)(ws, `vec4 ${os}(sampler2D s, vec2 uv, float bias)`, `fn ${os}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            us = (0, cs.O)(ws, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            ns = `${(0,cs.W)(ws,"vDiffuseUV")} + uvOffset`,
            Es = (0, cs.O)(ws, `${os}(diffuseSampler, ${ns}, ${(0,cs.Gb)(ws,Ks)})`, `${os}(diffuseSampler, diffuseSamplerSampler, ${ns}, ${(0,cs.Gb)(ws,Ks)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${Gs} {\n\t\t\t\t\t${(0,cs.I)(ws,"vec4","texel",us)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,cs.p)(ws,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,cs.p)(ws,"vec3","0.0")}, ${(0,cs.p)(ws,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, cs.M)(ws)]: `baseColor = ${Es};`
          }
        }
      };
    (0, Es.m)(Us)
  },
  45563: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      CapeMaterialPlugin: () => ms,
      HueTintMaterialPlugin: () => gs,
      LifeformMaterialPlugin: () => rs,
      OverlayMaterialPlugin: () => Ds
    });
    var us = Gs(45570),
      ns = Gs(41991);
    class cs extends((0, us.d)(ns.c)) {}(0, us.f)(ns.c, cs);
    var Es = Gs(41297);
    class Ks extends((0, us.d)(Es.e)) {}(0, us.f)(Es.e, Ks);
    var bs = Gs(41839);
    class os extends((0, us.d)(bs.e)) {}(0, us.f)(bs.e, os);
    var Zs = Gs(41312),
      Us = Gs(44775),
      Ps = Gs(41309);
    class xs extends((0, us.d)(Ps.h)) {
      constructor(ss, ws, Gs) {
        super(ss, ws, Gs), (0, Zs.i)(ss)
      }
      dispose(ss) {
        (0, Zs.j)(this._material), super.dispose(ss)
      }
    }(0, us.f)(Ps.h, xs), (0, Ps.i)({
      disableUnusedSpecularTerm: us.c,
      isLightingDisabled: ss => ss instanceof Us.StandardMaterial && ss.disableLighting
    });
    var qs = Gs(42740);
    class ks extends((0, us.d)(qs.g)) {}(0, us.f)(qs.g, ks);
    var Qs = Gs(42840),
      Ms = Gs(41197),
      ls = Gs(42108),
      Cs = Gs(41304);
    class ms extends((0, us.d)(Qs.e)) {}(0, us.f)(Qs.e, ms);
    class gs extends((0, us.d)(Ms.b)) {}(0, us.f)(Ms.b, gs);
    class rs extends((0, us.d)(ls.p)) {}(0, us.f)(ls.p, rs);
    class Ds extends((0, us.d)(Cs.e)) {}(0, us.f)(Cs.e, Ds)
  },
  11426: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns,
      g: () => Es,
      i: () => Ks,
      m: () => bs
    });
    var us = Gs(25);
    const ns = "touchSprintChanged";
    let cs = !0;

    function Es() {
      return cs
    }

    function Ks(ss) {
      ss !== cs && (cs = ss, us.j.bo(ns, ss))
    }

    function bs(ss, ws) {
      return null !== ss && null !== ws && ss > ws
    }
  },
  45570: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => vs,
      d: () => Cs,
      f: () => ds
    });
    var us = Gs(44775),
      ns = Gs(45574),
      cs = Gs(45616),
      Es = Gs(45578),
      Ks = Gs(41814),
      bs = Gs(41822),
      os = Gs(41828),
      Zs = Gs(41830),
      Us = Gs(41278),
      Ps = Gs(41240),
      xs = Gs(41242),
      qs = Gs(45583),
      ks = Gs(41210),
      Qs = Gs(41229),
      Ms = Gs(41203);

    function ls(ss, ws) {
      return Object.assign((function(ss, Gs, us, ns) {
        return ws(this.featureState, ss, Gs, us, ns)
      }), {
        ko: ss
      })
    }

    function Cs(ss) {
      const ws = class extends qs.d {
          constructor(ws, Gs) {
            const us = (0, Qs.hb)(ws),
              ns = us && (0, Qs.s)(us, ss.name);
            for (var cs = arguments.length, Es = new Array(cs > 2 ? cs - 2 : 0), Ks = 2; Ks < cs; Ks++) Es[Ks - 2] = arguments[Ks];
            super(ws, ss.name, ss.priority, ns ? ns.defines : ss.defines(...Es), !1), this.featureState = void 0, this.featureState = Gs, this._pluginManager._addPlugin(this), this._enable(!0), (0, Qs.w)(this._material, ss, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ss.className
          }
          isCompatible(ss) {
            return ss === Ms.d.GLSL || ss === Ms.d.WGSL
          }
        },
        Gs = (0, ks.h)(ss);
      for (const [us, ns] of Object.entries(ks.b)) {
        const cs = ss[us];
        if (cs) {
          const ss = Gs[us];
          Object.defineProperty(ws.prototype, ns, {
            value: ls(cs, ss),
            writable: !0,
            configurable: !0
          })
        }
      }
      return ws
    }
    class ms extends(Cs(Ks.c)) {}
    var gs = Gs(44346),
      rs = Gs(45585),
      Ds = Gs(45590);

    function ys(ss, ws, Gs) {
      return (0, Ds.h)(Gs, ws.urls, (() => async function(ss, ws, Gs) {
        const {
          width: us
        } = ss[0].getSize(), ns = ss.map(((ss, Gs) => {
          var ns;
          const cs = Math.round(ss.getSize().height / us),
            Es = null === ws || void 0 === ws ? void 0 : ws[Gs];
          return {
            pixels: Es && Es.byteLength === us * us * cs * 4 ? Es : null !== (ns = Fs.get(ss.getInternalTexture())) && void 0 !== ns ? ns : ss._readPixelsSync(),
            layers: cs
          }
        })), cs = Math.min(Gs.NP().getCaps().texture2DArrayMaxLayerCount, 256), Ks = (0, Ds.d)(ns, us, cs).map((ss => {
          let {
            pixels: ws,
            layers: ns
          } = ss;
          return {
            atlas: new rs.e(ws, us, us, ns, gs.d.TEXTUREFORMAT_RGBA, Gs, !0, !1, Es.b.NEAREST_NEAREST_MIPLINEAR),
            layers: ns
          }
        }));
        return ss.forEach(((ss, ws) => {
          const us = ss.getInternalTexture();
          Fs.has(us) || (! function(ss, ws) {
            const Gs = ws.createRawTexture(new Uint8Array(4), 1, 1, gs.d.TEXTUREFORMAT_RGBA, !1, !1, Es.b.NEAREST_SAMPLINGMODE);
            ss._hardwareTexture.release(), ws.unbindAllTextures(), Gs._swapAndDie(ss, !1)
          }(us, Gs.NP()), Fs.set(us, ns[ws].pixels))
        })), Ks
      }(ss, ws.pixels, Gs)))
    }
    const Fs = new WeakMap;
    var zs = Gs(41832);
    class Os extends(Cs(bs.j)) {
      constructor(ss, ws) {
        super(ss, ws), this.loaded = new Set, this.mirrors = void 0, this.mirrors = ws.textures.map((ss => ss.mirror)), ws.useWebGL2 && !ws.imagesPerAtlas.length && ws.textureAtlases.splice(0, ws.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ss, ws) => {
          ss.onLoadObservable.add((ss => {
            this.setTextureArrayData(ss, ws).catch((ss => {
              console.error(`Failed to build the texture arrays, at atlas ${ws}`, ss)
            }))
          }))
        })), (0, zs.m)(ws, ss.shaderLanguage)
      }
      async setTextureArrayData(ss, ws) {
        const Gs = this.featureState,
          {
            width: us,
            height: ns
          } = ss.getSize(),
          cs = this._material.shaderLanguage;
        if (!Gs.useWebGL2) return void(0, zs.f)(this._material, Gs, ws, us, Math.round(ns / us), cs);
        if (this.loaded.add(ws), this.loaded.size < this.mirrors.length) return;
        const Es = await ys(this.mirrors, Gs.sources, this._material.RY());
        (0, zs.e)(this._material, Gs, Es, us, cs)
      }
    }
    var Is = Gs(45599),
      es = Gs(44813),
      Bs = Gs(41090),
      Hs = Gs(45604),
      Ts = Gs(44917),
      hs = Gs(44803),
      Ss = Gs(45547),
      ts = Gs(41478),
      Rs = Gs(45609);
    class Ws extends Is.d {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const Vs = {
      Mesh: Hs.b,
      TransformNode: Ss.b,
      oo: Is.d,
      VertexBuffer: Is.f,
      BoundingInfo: es.c,
      AP: Bs.AP,
      ArenaBuffer: Ws,
      SubMesh: hs.d,
      VertexData: Ts.e,
      MirroredGeometry: Rs.e,
      meshFromArrays: Rs.g,
      plainMeshFromArrays: Rs.k
    };
    (0, ts.c)(Vs);
    var Ls = Gs(41312);
    class ps extends(Cs(Zs.k)) {
      constructor(ss, ws) {
        if (super(ss, ws), ss instanceof us.StandardMaterial && ws.dirLightCount > 0) {
          const ws = ss,
            Gs = ws._blockDirtyMechanism;
          ws._blockDirtyMechanism = !0, ss.disableLighting = !0, ws._blockDirtyMechanism = Gs;
          const us = (0, Qs.hb)(ss);
          us && (us.disableLighting = !0, (0, Qs.db)(us))
        }(0, Ls.i)(ss)
      }
      dispose(ss) {
        (0, Ls.j)(this._material), super.dispose(ss)
      }
    }

    function vs(ss, ws) {
      if (!(ws instanceof us.StandardMaterial) || ws.specularTexture) return;
      const {
        r: Gs,
        g: ns,
        b: cs
      } = ws.specularColor;
      0 === Gs && 0 === ns && 0 === cs && (ss.SPECULARTERM = !1)
    }(0, Zs.h)({
      disableUnusedSpecularTerm: vs
    });
    var Ys = Gs(41250),
      as = Gs(41491);
    const fs = new RegExp(`^#define ${os.c}\\s*$`, "m");
    class Ns extends(Cs(os.g)) {
      constructor(ss, ws) {
        super(ss, ws), this.SP = !1, ws.ditherOnlyWhileFading && (as.f.add(ss), this.prewarmDitherTwins(ss))
      }
      prewarmDitherTwins(ss) {
        const ws = new WeakSet;
        ss.onEffectCreatedObservable.add((Gs => {
          let {
            effect: us,
            subMesh: ns
          } = Gs;
          if (this.featureState.prewarmingDither || ws.has(us)) return;
          ws.add(us);
          const cs = null === ns || void 0 === ns ? void 0 : ns.getMesh();
          cs && !fs.test(us.defines) && ss.RY().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(cs) || ws.delete(us)
          }))
        }))
      }
      prewarmDither(ss) {
        if (this.SP || ss.IH()) return !1;
        const ws = new hs.d(0, 0, 0, 0, 0, ss, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ss, ws)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== ws.effect
      }
      dispose(ss) {
        this.SP = !0, super.dispose(ss)
      }
    }
    class Xs extends(Cs(Us.e)) {}
    const As = new Map;

    function ds(ss, ws) {
      As.set(ss, ws)
    }
    ds(Ks.c, ms), ds(bs.j, Os), ds(os.g, Ns), ds(Zs.k, ps), ds(Us.e, Xs), (0, Ps.e)({
      create: (ss, ws) => {
        const Gs = new us.StandardMaterial(ss.name, ws);
        return (0, Ys.n)(ss, Gs), Gs.detailMap._pluginDefineNames
      },
      write: (ss, ws, Gs) => {
        (0, Ys.R)(ss.mirror, ws, Gs)
      },
      addFeature: (ss, ws, Gs) => {
        const us = As.get(ws.feature);
        if (!us) throw new Error(`${ws.feature.name} has no plugin class (registerPluginClass)`);
        new us(ss.mirror, ws.state, ...Gs)
      },
      texture: (ss, ws, Gs) => {
        let {
          url: us,
          noMipmap: ns,
          invertY: cs,
          samplingMode: Ks,
          data: bs,
          sets: os
        } = Gs;
        if (!bs) {
          const Gs = new Es.b(us, ws, ns, cs, Ks, null, ((ss, ws) => {
            (0, xs.Z)(us, (0, xs.nb)(ss, ws))
          }));
          return Object.assign(Gs, os), void(0, xs.L)(ss, Gs)
        }
        const Zs = {},
          Us = new Promise(((ss, ws) => {
            Zs.onLoad = ss, Zs.onError = (ss, Gs) => {
              ws(new Error(`${bs.context}: ${(null===Gs||void 0===Gs?void 0:Gs.message)||ss||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: Ps,
            bytes: qs,
            label: ks
          } = bs,
          Qs = {
            noMipmap: ns,
            invertY: !1,
            samplingMode: Ks,
            ...Zs,
            mimeType: Ps,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Ms = new Es.b(null, ws, Qs);
        Ys.p.set(Ms, Us), Object.assign(Ms, os), Ms.updateURL(us, qs);
        const ls = Ms.getInternalTexture();
        ls && (ls.label = ks), ss.uvSet = Ms.coordinatesIndex, ss.matrix.set((0, Ys.H)(Ms)), (0, xs.L)(ss, Ms)
      },
      cube: (ss, ws, Gs) => {
        let {
          rootUrl: us,
          files: cs,
          noMipmap: Ks,
          luminance: bs
        } = Gs;
        const {
          samplingMode: os
        } = ss.sampler, Zs = os === (0, xs.z)(Ks) ? null : () => {
          (0, Ys.E)(Us, os)
        }, Us = new ns.d(us, ws, null, Ks, cs, Zs, null, (0, xs.v)(bs));
        Us.coordinatesMode = Es.b.SKYBOX_MODE, (0, xs.L)(ss, Us)
      },
      canvas: (ss, ws, Gs) => {
        let {
          width: us,
          height: ns,
          mipmaps: Ks,
          samplingMode: bs,
          hasAlpha: os = !1,
          wrap: Zs = Es.b.CLAMP_ADDRESSMODE
        } = Gs;
        const Us = new cs.e(ws, {
          width: us,
          height: ns
        }, ss, Ks, bs);
        Us.hasAlpha = os, Us.wrapU = Zs, Us.wrapV = Zs;
        const Ps = (0, Ys.v)(Us);
        return (0, Ys.y)(Ps, Us), Ps
      }
    })
  },
  45609: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Zs,
      g: () => Us,
      k: () => Ps
    });
    var us = Gs(45599),
      ns = Gs(44572),
      cs = Gs(44813),
      Es = Gs(44925),
      Ks = Gs(45604),
      bs = Gs(44917),
      os = Gs(41363);
    class Zs extends Es.c {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ss, ws) => {
          this.releaseUnlessInstanced(ws)
        }, this.onLinked = null
      }
      link(ss) {
        var ws;
        (0, os.m)(ss), this.model = ss, null === (ws = this.onLinked) || void 0 === ws || ws.call(this, ss)
      }
      relink() {
        this.release();
        const ss = [];
        for (const ns of Object.values(this._vertexBuffers))
          if (!ns.getIsInstanced()) {
            const {
              byteOffset: ws,
              byteStride: Gs,
              type: us,
              normalized: cs
            } = ns;
            ss.push({
              kind: ns.getKind(),
              data: ns.getData(),
              offset: ws,
              stride: Gs,
              components: ns.getSize(),
              glType: us,
              isNormalized: cs
            })
          } const ws = this._indices.length ? this._indices : null,
          {
            minimum: Gs,
            maximum: us
          } = this.extend;
        this.link(new os.g(ss, ws, this.getTotalVertices(), new Float64Array(Gs.MJs()), new Float64Array(us.MJs())))
      }
      copy(ss) {
        if (!this.model) return super.copy(ss);
        const ws = new Zs(ss, this.RY()),
          Gs = this.lJs(void 0, !0);
        Gs && ws.setIndices(Gs);
        let Es = !1;
        for (const cs in this._vertexBuffers) {
          const ss = this._vertexBuffers[cs],
            Gs = ss.getData();
          if (!Gs) continue;
          const Ks = ss.getSize(),
            {
              type: bs,
              byteOffset: os,
              byteStride: Zs,
              normalized: Us
            } = ss;
          Es ||= ss.isUpdatable();
          const Ps = ss.getIsInstanced() ? (Gs instanceof Array ? 4 * Gs.length : Gs.byteLength) / Zs : this.getTotalVertices(),
            xs = (0, ns.q)(Gs, Ks, bs, os, Zs, Ps, !0),
            qs = {
              updatable: ss.isUpdatable(),
              stride: Ks,
              type: bs,
              normalized: Us,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            };
          ws.setVerticesBuffer(new us.f(this.NP(), xs, cs, qs), Ps)
        }
        return ws._updatable = Es, ws._boundingInfo = new cs.c(this.extend.minimum, this.extend.maximum), ws.relink(), ws
      }
      static mergeMeshes(ss, ws, Gs, us, ns, cs) {
        const bs = ss[0].RY(),
          os = new Ks.b(ss[0].name + "_merged", bs),
          Us = new Zs(Es.c.RandomId(), bs, void 0, !1, os);
        try {
          if (!Ks.b.MergeMeshes(ss, ws, Gs, os, ns, cs)) return os.dispose(), null
        } catch (Ps) {
          throw os.dispose(), Ps
        }
        return Us.relink(), os
      }
      removeVerticesData(ss) {
        this.releaseUnlessInstanced(ss), super.removeVerticesData(ss)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ss) {
        var ws;
        ss && null !== (ws = this.getVertexBuffer(ss)) && void 0 !== ws && ws.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, os.r)(this.model), this.model = null)
      }
    }

    function Us(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ks.b(ss, Gs);
      const ns = (0, os.l)(ws),
        {
          positions: cs,
          normals: Us,
          uvs: Ps,
          indices: xs,
          named: qs = {}
        } = ws,
        ks = new bs.e;
      ks.positions = cs, ks.normals = null !== Us && void 0 !== Us ? Us : null, ks.uvs = null !== Ps && void 0 !== Ps ? Ps : null, ks.indices = xs;
      const Qs = new Zs(Es.c.RandomId(), Gs, ks, !1, us);
      for (const {
          kind: Es,
          components: Ks
        }
        of ns.vertexAttributes) Es in qs && us.setVerticesData(Es, qs[Es], !1, Ks);
      return Qs.link(ns), us
    }

    function Ps(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const ns = new Ks.b(ss, Gs),
        {
          positions: cs,
          normals: Es,
          uvs: os,
          indices: Zs
        } = ws;
      return Object.assign(new bs.e, {
        positions: cs,
        normals: Es,
        uvs: os,
        indices: Zs
      }).applyToMesh(ns, us), ns
    }
  },
  45590: (ss, ws, Gs) => {
    function us(ss, ws, Gs) {
      const us = ws * ws * 4,
        ns = ss[0].layers,
        cs = ns * (ss.length - 1) + ss[ss.length - 1].layers,
        Es = new Uint8Array(cs * us);
      ss.forEach(((ws, Gs) => {
        const cs = Gs + 1 < ss.length ? Math.min(ws.layers, ns) : ws.layers;
        Es.set(new Uint8Array(ws.pixels.buffer, ws.pixels.byteOffset, cs * us), Gs * ns * us)
      }));
      const Ks = Math.max(1, Math.min(cs, Gs || cs));
      if (Ks === cs) return [{
        pixels: Es,
        layers: cs
      }];
      const bs = [];
      for (let os = 0; os < cs; os += Ks) {
        const ss = Math.min(cs, os + Ks);
        bs.push({
          pixels: Es.slice(os * us, ss * us),
          layers: ss - os
        })
      }
      return bs
    }
    Gs.d(ws, {
      d: () => us,
      h: () => cs
    });
    const ns = new WeakMap;

    function cs(ss, ws, Gs) {
      var us, cs;
      const Es = null !== (us = ns.get(ss)) && void 0 !== us ? us : new Map;
      ns.set(ss, Es);
      const Ks = null !== (cs = Es.get(ws[0])) && void 0 !== cs ? cs : [];
      Es.set(ws[0], Ks);
      const bs = Ks.find((ss => ss.urls.length === ws.length && ss.urls.every(((ss, Gs) => ss === ws[Gs]))));
      if (bs) return bs.built;
      const os = {
        urls: [...ws],
        built: Gs()
      };
      return Ks.push(os), os.built.catch((() => {
        Ks.splice(Ks.indexOf(os), 1)
      })), os.built
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);