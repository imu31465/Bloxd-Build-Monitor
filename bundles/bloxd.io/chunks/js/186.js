export const id = 186;
export const ids = [186];
export const modules = {
  44594: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => os,
      f: () => Fs,
      j: () => Xs,
      m: () => zs,
      n: () => ds
    });
    var Ps = qs(422),
      as = qs(3482),
      Ys = qs(40156),
      bs = qs(40537);
    class gs {
      constructor(ss, Ms) {
        this.pose = ss, this.nodes = void 0, this.nodes = ss.boneNames.map((ss => Ms.get(ss)))
      }
      write(ss) {
        this.pose.pose(ss), (0, bs.p)(this.pose, this.nodes)
      }
    }

    function vs(ss) {
      ss.unfreezeWorldMatrix();
      for (const Ms of ss.getChildren()) vs(Ms)
    }
    async function Fs(ss, Ms, qs, Ps) {
      let {
        keepTransforms: as,
        backFaceCulling: bs
      } = Ps;
      const gs = await (0, Ys.i)(Ms, ss),
        Fs = (0, Ys.e)(null !== qs && void 0 !== qs ? qs : Ms, ss, void 0, bs);
      (0, Ys.m)(gs, Fs, {
        keepTransforms: as,
        backFaceCulling: bs,
        onProcessedMesh: Ms => {
          ss.Vbs(Ms, !1), Ms.isVisible = !1
        }
      });
      for (const Ys of gs.rootNodes) vs(Ys);
      return gs
    }

    function zs(ss, Ms) {
      for (const qs of [ss, ...ss.getChildMeshes()]) "isVisible" in qs && (qs.isVisible = Ms)
    }

    function Xs(ss) {
      const Ms = new Map;
      for (const qs of ss.getNodes()) Ms.set(qs.name, qs);
      return Ms
    }

    function ds(ss, Ms, qs, Ps) {
      zs(ss, !0), (0, Ys.q)(ss, Ms.overlayColour), qs.attachTransformNode(ss, Ps, qs.getNamedNode(Ps, Ms.destNode))
    }
    class os {
      constructor(ss, Ms, qs) {
        this.mO = ss, this.thinInstMgr = Ms, this.mN = qs, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(ss, Ms, qs) {
        const Ps = (0, Ys.f)(ss, Ms);
        return Ps in this.modelCache || (this.modelCache[Ps] = (async () => {
          try {
            const Ps = Xs(await Fs(this.mO, ss, Ms, {
                keepTransforms: void 0 !== qs,
                backFaceCulling: !1
              })),
              as = void 0 === qs ? null : (0, bs.k)(qs, (ss => {
                const Ms = Ps.get(ss);
                return Ms ? (0, bs.h)(Ms) : null
              }));
            return {
              nodesByName: Ps,
              bones: null === as ? null : new gs(as, Ps)
            }
          } catch (as) {
            throw delete this.modelCache[Ps], console.error(`Failed to load preview attachment ${Ps}:`, as), as
          }
        })()), this.modelCache[Ps]
      }
      async update(ss, Ms) {
        var qs;
        const {
          thinInstMgr: Ys,
          mN: bs
        } = this;
        this.cosmeticNames[ss] = Ms;
        const gs = this.attachmentsByType[ss];
        if (gs)
          for (const {
              mesh: as,
              destNode: Fs,
              bones: Xs
            }
            of gs) {
            null !== Xs && (0, Ps.rb)(this.shownBones, Xs), zs(as, !1);
            const ss = Ys.getNamedNode(bs, Fs);
            Ys.detachTransformNodeIfFound(as, bs, ss)
          }
        this.attachmentsByType[ss] = [];
        const vs = (0, as.k)(ss, Ms);
        if (null !== vs && void 0 !== vs && null !== (qs = vs.attachments) && void 0 !== qs && qs.length)
          for (const Ps of vs.attachments) {
            let qs;
            try {
              qs = await this.loadModel(Ps.modelGlb, Ps.texture, Ps.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[ss] !== Ms) return;
            const as = qs.nodesByName.get(Ps.modelNode);
            as ? (ds(as, Ps, Ys, bs), this.attachmentsByType[ss].push({
              mesh: as,
              destNode: Ps.destNode,
              bones: qs.bones
            }), null !== qs.bones && this.shownBones.push(qs.bones)) : console.error(`Preview attachment node ${Ps.modelNode} not found in ${Ps.modelGlb}`)
          }
      }
      writePoses(ss) {
        for (const Ms of this.shownBones) Ms.write(ss)
      }
    }
  },
  44557: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      openMobLineupPreview: () => us,
      openMobPreview: () => Ns,
      openPetPreview: () => Vs
    });
    var Ps = qs(43349),
      as = qs(43624),
      Ys = qs(44564),
      bs = qs(40192),
      gs = qs(40063),
      vs = qs(43774),
      Fs = qs(44585),
      zs = qs(41520),
      Xs = qs(40150),
      ds = qs(40131),
      os = qs(40060),
      Bs = qs(41422),
      Os = qs(41420),
      is = qs(41149),
      Ds = qs(40156),
      ts = qs(2779),
      Gs = qs(44594),
      Zs = qs(3482);
    const Us = new Map;

    function Qs(ss, Ms) {
      const qs = function(ss) {
        return ss.flatMap((ss => {
          var Ms;
          let [qs, Ps] = ss;
          const as = void 0 === Ps || null === (Ms = (0, Zs.k)(qs, Ps)) || void 0 === Ms ? void 0 : Ms.attachments;
          return null !== as && void 0 !== as ? as : []
        }))
      }(Ms).map((Ms => function(ss, Ms) {
        let {
          modelGlb: qs,
          texture: Ps,
          animation: as
        } = Ms;
        const Ys = void 0 !== as,
          bs = `${(0,Ds.f)(qs,Ps)}|${Ys}`;
        let gs = Us.get(bs);
        return gs || (gs = (0, Gs.f)(ss, qs, Ps, {
          keepTransforms: Ys,
          backFaceCulling: !1
        }).then(Gs.j, (ss => {
          throw Us.delete(bs), ss
        })), Us.set(bs, gs)), gs
      }(ss, Ms).then((ss => ({
        attachment: Ms,
        nodes: ss
      })), (ss => (console.error(`Mob preview: could not load ${Ms.modelGlb}`, ss), null)))));
      return Promise.all(qs).then((ss => ss.filter((ss => null !== ss))))
    }
    var Ws = qs(41194),
      Es = qs(41163),
      cs = qs(40831),
      Ss = qs(40644);
    qs(44601), qs(44018), qs(44606);
    const ps = 22,
      Hs = 13,
      Ks = Math.PI - Math.PI / 16,
      ns = 6,
      Is = Math.PI / 4;
    let ks = null;
    const xs = {},
      Ls = new Map;

    function Ts() {
      if (null !== ks) return ks;
      const ss = document.createElement("canvas");
      ss.classList.add("MobPreviewCanvas");
      const Ms = new Ps.b(ss, !0, {
        preserveDrawingBuffer: !0
      });
      Ms.wbs = (0, ts.h)().OX.engine.wbs;
      const qs = new as.e(Ms);
      qs.clearColor = new bs.c(0, 0, 0, 0), qs.ambientColor = new bs.Color3(1, 1, 1);
      const Fs = new Ys.c("gi", Math.PI / 2, Math.PI / 2, ps, gs.uB.Zero(), qs),
        zs = new vs.c("light", new gs.uB(-.1, 1, -.3), qs);
      return zs.diffuse = new bs.Color3(1, 1, 1), zs.specular = new bs.Color3(1, 1, 1), zs.groundColor = new bs.Color3(.5, .5, .5), ks = {
        engine: Ms,
        mO: qs,
        canvas: ss,
        camera: Fs
      }, ks
    }

    function ls(ss) {
      return xs[ss] ??= (0, is.t)(ss, Ts().mO, !0).catch((Ms => {
        throw delete xs[ss], Ms
      })), xs[ss]
    }

    function As(ss) {
      let Ms = Ls.get(ss);
      return Ms || (Ms = cs.C[ss].loadModel(Ts().mO, !1).then((ss => (ss.WU(!1), ss)), (Ms => {
        throw Ls.delete(ss), Ms
      })), Ls.set(ss, Ms)), Ms
    }

    function fs() {
      return 2 * ps * Math.tan(Ts().camera.fov / 2)
    }

    function Rs(ss) {
      var Ms, qs, Ps;
      let {
        mobType: as,
        variation: Ys,
        animation: bs
      } = ss, vs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Zs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Us = null !== (Ms = null === vs || void 0 === vs ? void 0 : vs.size) && void 0 !== Ms ? Ms : 1,
        ps = null !== (qs = null === vs || void 0 === vs ? void 0 : vs.cosmetics) && void 0 !== qs ? qs : [],
        ns = null !== (Ps = null === vs || void 0 === vs ? void 0 : vs.XE) && void 0 !== Ps ? Ps : null;
      let Is = !1,
        ks = null,
        xs = null;
      const {
        engine: Ls,
        mO: Rs
      } = Ts(), ys = Rs.onBeforeRenderObservable.add((() => {
        var ss;
        null === (ss = xs) || void 0 === ss || ss.render(Ls.getDeltaTime())
      })), Cs = null === ns ? null : As(ns).catch((ss => (console.error(`Mob preview: could not load ${ns}`, ss), null)));
      return Promise.all([ls(as), Cs, Qs(Ts().mO, ps)]).then((ss => {
        var Ms, qs, Ps, Qs;
        let [Ls, ls, As] = ss;
        if (Is) return;
        const Rs = (0, ts.h)().OX.hN,
          {
            hitBoxDimensions: ys
          } = (0, zs.g)(as),
          Cs = Hs / Math.max(ys.height, ys.width);
        if (ks = (0, is.l)(as, Cs * Us, !0, !0), Rs.setPosition(ks, Zs, -ys.height * Cs / 2 + (null !== (Ms = null === vs || void 0 === vs ? void 0 : vs.lift) && void 0 !== Ms ? Ms : 0) * fs(), 0), Rs.setRotationEulerY(ks, Ks), Ls.meshApi instanceof Es.e && ps.length > 0) {
          for (const [ss, Ms] of ps) Ls.meshApi.updatePlayerCosmetic(null, ks, ss, Ms, !0);
          ! function(ss, Ms) {
            const qs = (0, ts.h)().OX.hN;
            for (const {
                attachment: Ys,
                nodes: bs
              }
              of ss) {
              const ss = bs.get(Ys.modelNode);
              if (!ss) {
                console.error(`Mob preview: attachment node ${Ys.modelNode} not found in ${Ys.modelGlb}`);
                continue
              }
              let gs = null;
              try {
                gs = (0, Ds.c)(ss, `${ss.name}Worn`), (0, Gs.n)(gs, Ys, qs, Ms)
              } catch (as) {
                var Ps;
                console.error(`Mob preview: could not wear ${Ys.modelNode} of ${Ys.modelGlb}`, as), null === (Ps = gs) || void 0 === Ps || Ps.dispose()
              }
            }
          }(As, ks)
        } else Ls.meshApi.updateVariation(ks, as, null !== Ys && void 0 !== Ys ? Ys : "default");
        null !== ns && null !== ls && function(ss, Ms, qs, Ps) {
          var as;
          const Ys = cs.C[ss],
            bs = (0, Bs.l)();
          (0, Bs.f)(Ys, null === (as = (0, Ws.e)(qs).meshMetadata.heldItemPositionParams) || void 0 === as ? void 0 : as.itemOffset, bs);
          const vs = Ss.b * bs.oX.y,
            zs = bs.usesQuaternion ? bs.quaternion : gs.Quaternion.FromEulerVector(bs.rotation),
            Xs = new Fs.d(`${Ms.name}Hand`, Ts().mO);
          Xs.position.uL((0, Os.c)(bs.position, zs, vs, Ys.heldModelOffsetY())), Xs.rotationQuaternion = zs, Xs.oX.set(bs.oX.x, vs, bs.oX.z), Ms.clone(`${Ms.name}Held`, Xs).WU(!0);
          const ds = (0, ts.h)().OX.hN;
          ds.attachTransformNode(Xs, Ps, ds.getNamedNode(Ps, "ArmRightMesh"))
        }(ns, ls, as, ks), Rs.set(ks, "aOpacity", 1);
        const es = null !== (qs = (0, Ws.e)(as).meshMetadata.lifeformTypeForModelOverride) && void 0 !== qs ? qs : as;
        xs = new os.AnimatorState, xs.thinInstMgr = Rs, xs.mN = ks, xs.Pbs = Rs.Gbs(ks, 0), xs.modelLifeformType = es, xs.nodeNameAliases = null !== (Ps = null === (Qs = (0, Xs.c)(es)) || void 0 === Qs ? void 0 : Qs.nodeNameAliases) && void 0 !== Ps ? Ps : null, xs.startAnimation(bs, ds.d.Movement)
      })).catch((ss => {
        console.error(`Mob preview: could not load ${as}`, ss)
      })), () => {
        Is = !0, Rs.onBeforeRenderObservable.remove(ys), null !== ks && (0, ts.h)().OX.hN.delete(ks)
      }
    }

    function ys(ss, Ms) {
      return Rs({
        mobType: "NPC",
        variation: null,
        animation: ss.animation
      }, ss, Ms)
    }

    function Cs(ss) {
      let {
        mobType: Ms,
        variation: qs,
        metaInfo: Ps,
        tamed: as
      } = ss, Ys = !1, bs = null, gs = 0;
      const vs = (0, ts.h)(),
        Fs = vs.OX.hN,
        zs = ss => {
          gs += Is * (ss / 1e3) % (2 * Math.PI), Fs.setRotationEulerY(bs, gs)
        };
      return ls(Ms).then((ss => {
        if (Ys) return;
        bs = (0, is.l)(Ms, ns, !0, !0), Fs.setPosition(bs, 0, -ns, 0), ss.meshApi.updateVariation(bs, Ms, qs);
        const gs = {
          wool: "Sheared" !== Ps,
          saddle: "Saddled" === Ps,
          antlers: "Antlers" === Ps,
          collar: as
        };
        for (const [Ms, qs] of Object.entries(gs)) Fs.hasGroup(bs, Ms) && ss.meshApi.setMeshGroupVisibility(bs, Ms, qs);
        Fs.set(bs, "aOpacity", 1), vs.on("renderTickBegin", zs)
      })).catch((ss => {
        console.error(`Pet preview: could not load ${Ms}`, ss)
      })), () => {
        Ys = !0, vs.off("renderTickBegin", zs), null !== bs && Fs.delete(bs)
      }
    }
    class es {
      constructor(ss, Ms) {
        this.place = Ms, this.remove = null;
        const {
          engine: qs,
          mO: Ps,
          canvas: as
        } = Ts();
        ss.appendChild(as), qs.resize(), qs.runRenderLoop((() => {
          Ps.render()
        }))
      }
      show(ss) {
        var Ms;
        null === (Ms = this.remove) || void 0 === Ms || Ms.call(this), this.remove = this.place(ss)
      }
      resize(ss, Ms) {
        const {
          engine: qs,
          canvas: Ps
        } = Ts();
        Ps.width = ss, Ps.height = Ms, qs.resize()
      }
      close() {
        var ss;
        Ts().engine.stopRenderLoop(), null === (ss = this.remove) || void 0 === ss || ss.call(this), this.remove = null
      }
    }
    class hs {
      constructor(ss) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new es(ss, (() => () => {}))
      }
      show(ss) {
        ss.figures !== this.view.figures && this.preload(ss.figures), this.view = ss, this.place()
      }
      resize(ss, Ms) {
        this.preview.resize(ss, Ms), this.aspect = ss / Ms, this.place()
      }
      close() {
        this.preview.close();
        for (const ss of this.placed) null === ss || void 0 === ss || ss.remove();
        this.placed = []
      }
      preload(ss) {
        const Ms = () => {};
        ls("NPC").catch(Ms);
        for (const {
            XE: qs,
            cosmetics: Ps
          }
          of ss) null !== qs && As(qs).catch(Ms), Qs(Ts().mO, Ps).catch(Ms)
      }
      place() {
        const {
          figures: ss,
          shown: Ms
        } = this.view, qs = ss.map(((qs, Ps) => {
          var as;
          const Ys = null !== (as = this.placed[Ps]) && void 0 !== as ? as : null;
          if (!Ms[Ps]) return null === Ys || void 0 === Ys || Ys.remove(), null;
          const bs = (gs = (Ps + .5) / ss.length, vs = this.aspect, (.5 - gs) * fs() * vs);
          var gs, vs;
          return null !== Ys && Ys.figure === qs && Ys.x === bs ? Ys : (null === Ys || void 0 === Ys || Ys.remove(), {
            figure: qs,
            x: bs,
            remove: ys(qs, bs)
          })
        }));
        for (const Ps of this.placed.slice(ss.length)) null === Ps || void 0 === Ps || Ps.remove();
        this.placed = qs
      }
    }

    function Ns(ss) {
      return new es(ss, Rs)
    }

    function us(ss) {
      return new hs(ss)
    }

    function Vs(ss) {
      return new es(ss, Cs)
    }
  },
  41895: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ds
    });
    var Ps = qs(40207),
      as = qs(40325),
      Ys = qs(40309),
      bs = qs(40229),
      gs = qs(40215);

    function vs(ss) {
      return `\n\t\t\t\t${(0,gs.B)(ss,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, gs.G)(ss, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, gs.G)(ss, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, gs.p)(ss, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function Fs(ss, Ms) {
      let qs = (0, gs.Jb)(ss, "skele" + (Ms - 1));
      for (let as = Ms - 2; as >= 0; as--) qs = (0, gs.yb)(ss, `boneIdx == ${as}`, (0, gs.Jb)(ss, `skele${as}`), qs);
      const Ps = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,gs.G)(ss,"int","boneIdx",(0,gs.Fb)(ss,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,gs.G)(ss,"vec3","bone",qs)}\n\t\t\t\t${(0,gs.G)(ss,"vec2","pivot",(0,gs.p)(ss,"vec2","0.0",`${(0,gs.Vb)(ss,"position")}.z`))}\n\t\t\t\t${(0,gs.db)(ss)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${Ps}));`:`positionUpdated.yz += ${Ps};`}\n\t\t`
    }

    function zs(ss) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,gs.p)(ss,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Xs = {
        x: 0,
        y: 0,
        z: 0,
        Nz(ss, Ms) {
          return this.x = ss[Ms], this.y = ss[Ms + 1], this.z = ss[Ms + 2], this
        }
      },
      ds = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (ss, Ms) => ({
          ...(0, Ps.e)("CAPE"),
          BLOXD_CAPE_BONES: `${ss}`,
          BLOXD_CAPE_MAX_Y: (0, as.eb)(Ms)
        }),
        getUniforms(ss) {
          return (0, Ys.c)(function(ss) {
            const Ms = [];
            for (let qs = 0; qs < ss; qs++) Ms.push({
              name: `skele${qs}`,
              type: "highp vec3"
            });
            return Ms
          }(this.skeleLen), "vertex", ss)
        },
        bind(ss) {
          for (let Ms = 0; Ms < this.skeleLen; Ms++) ss.updateVector3(`skele${Ms}`, Xs.Nz(this.skele, 3 * Ms))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(ss, Ms) {
          return "vertex" !== ss ? null : {
            CUSTOM_VERTEX_DEFINITIONS: vs(Ms),
            CUSTOM_VERTEX_UPDATE_POSITION: Fs(Ms, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: zs(Ms)
          }
        }
      };
    (0, bs.h)(ds)
  },
  41795: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => zs,
      g: () => Xs
    });
    var Ps = qs(40207),
      as = qs(40309),
      Ys = qs(40215),
      bs = qs(40229);
    const gs = "bloxdTextLodBias",
      vs = [{
        name: gs,
        type: "float"
      }],
      Fs = "bloxdTextSample",
      zs = {
        planes: -.5,
        boards: -.5
      },
      Xs = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, Ps.e)("TEXT_SAMPLER"),
        getUniforms: ss => (0, as.c)(vs, "fragment", ss),
        bind(ss) {
          ss.updateFloat(gs, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(ss, Ms) {
          if ("fragment" !== ss) return null;
          const qs = (0, Ys.O)(Ms, `vec4 ${Fs}(sampler2D s, vec2 uv, float bias)`, `fn ${Fs}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            Ps = (0, Ys.O)(Ms, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            as = `${(0,Ys._)(Ms,"vDiffuseUV")} + uvOffset`,
            bs = (0, Ys.O)(Ms, `${Fs}(diffuseSampler, ${as}, ${(0,Ys.Jb)(Ms,gs)})`, `${Fs}(diffuseSampler, diffuseSamplerSampler, ${as}, ${(0,Ys.Jb)(Ms,gs)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${qs} {\n\t\t\t\t\t${(0,Ys.G)(Ms,"vec4","texel",Ps)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Ys.p)(Ms,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Ys.p)(Ms,"vec3","0.0")}, ${(0,Ys.p)(Ms,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Ys.I)(Ms)]: `baseColor = ${bs};`
          }
        }
      };
    (0, bs.h)(Xs)
  },
  44606: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      CapeMaterialPlugin: () => Zs,
      HueTintMaterialPlugin: () => Us,
      LifeformMaterialPlugin: () => Qs,
      OverlayMaterialPlugin: () => Ws
    });
    var Ps = qs(44612),
      as = qs(41048);
    class Ys extends((0, Ps.e)(as.b)) {}(0, Ps.h)(as.b, Ys);
    var bs = qs(40318);
    class gs extends((0, Ps.e)(bs.i)) {}(0, Ps.h)(bs.i, gs);
    var vs = qs(40888);
    class Fs extends((0, Ps.e)(vs.c)) {}(0, Ps.h)(vs.c, Fs);
    var zs = qs(40341),
      Xs = qs(43793),
      ds = qs(40335);
    class os extends((0, Ps.e)(ds.i)) {
      constructor(ss, Ms, qs) {
        super(ss, Ms, qs), (0, zs.h)(ss)
      }
      dispose(ss) {
        (0, zs.i)(this._material), super.dispose(ss)
      }
    }(0, Ps.h)(ds.i, os), (0, ds.k)({
      disableUnusedSpecularTerm: Ps.c,
      isLightingDisabled: ss => ss instanceof Xs.StandardMaterial && ss.disableLighting
    });
    var Bs = qs(41795);
    class Os extends((0, Ps.e)(Bs.g)) {}(0, Ps.h)(Bs.g, Os);
    var is = qs(41895),
      Ds = qs(40202),
      ts = qs(41174),
      Gs = qs(40333);
    class Zs extends((0, Ps.e)(is.b)) {}(0, Ps.h)(is.b, Zs);
    class Us extends((0, Ps.e)(Ds.e)) {}(0, Ps.h)(Ds.e, Us);
    class Qs extends((0, Ps.e)(ts.k)) {}(0, Ps.h)(ts.k, Qs);
    class Ws extends((0, Ps.e)(Gs.e)) {}(0, Ps.h)(Gs.e, Ws)
  },
  10833: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      f: () => bs,
      h: () => gs,
      j: () => vs
    });
    var Ps = qs(28);
    const as = "touchSprintChanged";
    let Ys = !0;

    function bs() {
      return Ys
    }

    function gs(ss) {
      ss !== Ys && (Ys = ss, Ps.l.ez(as, ss))
    }

    function vs(ss, Ms) {
      return null !== ss && null !== Ms && ss > Ms
    }
  },
  44612: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Cs,
      e: () => Gs,
      h: () => rs
    });
    var Ps = qs(43793),
      as = qs(44620),
      Ys = qs(44655),
      bs = qs(44622),
      gs = qs(40862),
      vs = qs(40868),
      Fs = qs(40877),
      zs = qs(40880),
      Xs = qs(40296),
      ds = qs(40253),
      os = qs(40260),
      Bs = qs(44628),
      Os = qs(40229),
      is = qs(40248),
      Ds = qs(40215);

    function ts(ss, Ms) {
      return Object.assign((function(ss, qs, Ps, as) {
        return Ms(this.featureState, ss, qs, Ps, as)
      }), {
        jz: ss
      })
    }

    function Gs(ss) {
      const Ms = class extends Bs.b {
          constructor(Ms, qs) {
            const Ps = (0, is.eb)(Ms),
              as = Ps && (0, is.x)(Ps, ss.name);
            for (var Ys = arguments.length, bs = new Array(Ys > 2 ? Ys - 2 : 0), gs = 2; gs < Ys; gs++) bs[gs - 2] = arguments[gs];
            super(Ms, ss.name, ss.priority, as ? as.defines : ss.defines(...bs), !1), this.featureState = void 0, this.featureState = qs, this._pluginManager._addPlugin(this), this._enable(!0), (0, is.y)(this._material, ss, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ss.className
          }
          isCompatible(ss) {
            return ss === Ds.e.GLSL || ss === Ds.e.WGSL
          }
        },
        qs = (0, Os.f)(ss);
      for (const [Ps, as] of Object.entries(Os.b)) {
        const Ys = ss[Ps];
        if (Ys) {
          const ss = qs[Ps];
          Object.defineProperty(Ms.prototype, as, {
            value: ts(Ys, ss),
            writable: !0,
            configurable: !0
          })
        }
      }
      return Ms
    }
    class Zs extends(Gs(gs.b)) {}
    var Us = qs(43349),
      Qs = qs(44631),
      Ws = qs(44635);

    function Es(ss, Ms, qs) {
      return (0, Ws.h)(qs, Ms.urls, (() => async function(ss, Ms, qs) {
        const {
          width: Ps
        } = ss[0].getSize(), as = ss.map(((ss, qs) => {
          var as;
          const Ys = Math.round(ss.getSize().height / Ps),
            bs = null === Ms || void 0 === Ms ? void 0 : Ms[qs];
          return {
            pixels: bs && bs.byteLength === Ps * Ps * Ys * 4 ? bs : null !== (as = cs.get(ss.getInternalTexture())) && void 0 !== as ? as : ss._readPixelsSync(),
            layers: Ys
          }
        })), Ys = Math.min(qs.hB().getCaps().texture2DArrayMaxLayerCount, 256), gs = (0, Ws.d)(as, Ps, Ys).map((ss => {
          let {
            pixels: Ms,
            layers: as
          } = ss;
          return {
            atlas: new Qs.e(Ms, Ps, Ps, as, Us.b.TEXTUREFORMAT_RGBA, qs, !0, !1, bs.e.NEAREST_NEAREST_MIPLINEAR),
            layers: as
          }
        }));
        return ss.forEach(((ss, Ms) => {
          const Ps = ss.getInternalTexture();
          cs.has(Ps) || (! function(ss, Ms) {
            const qs = Ms.createRawTexture(new Uint8Array(4), 1, 1, Us.b.TEXTUREFORMAT_RGBA, !1, !1, bs.e.NEAREST_SAMPLINGMODE);
            ss._hardwareTexture.release(), Ms.unbindAllTextures(), qs._swapAndDie(ss, !1)
          }(Ps, qs.hB()), cs.set(Ps, as[Ms].pixels))
        })), gs
      }(ss, Ms.pixels, qs)))
    }
    const cs = new WeakMap;
    var Ss = qs(40883);
    class ps extends(Gs(vs.l)) {
      constructor(ss, Ms) {
        super(ss, Ms), this.loaded = new Set, this.mirrors = void 0, this.mirrors = Ms.textures.map((ss => ss.mirror)), Ms.useWebGL2 && !Ms.imagesPerAtlas.length && Ms.textureAtlases.splice(0, Ms.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ss, Ms) => {
          ss.onLoadObservable.add((ss => {
            this.setTextureArrayData(ss, Ms).catch((ss => {
              console.error(`Failed to build the texture arrays, at atlas ${Ms}`, ss)
            }))
          }))
        })), (0, Ss.l)(Ms, ss.shaderLanguage)
      }
      async setTextureArrayData(ss, Ms) {
        const qs = this.featureState,
          {
            width: Ps,
            height: as
          } = ss.getSize(),
          Ys = this._material.shaderLanguage;
        if (!qs.useWebGL2) return void(0, Ss.g)(this._material, qs, Ms, Ps, Math.round(as / Ps), Ys);
        if (this.loaded.add(Ms), this.loaded.size < this.mirrors.length) return;
        const bs = await Es(this.mirrors, qs.sources, this._material.kN());
        (0, Ss.d)(this._material, qs, bs, Ps, Ys)
      }
    }
    var Hs = qs(44641),
      Ks = qs(43846),
      ns = qs(40063),
      Is = qs(44644),
      ks = qs(43956),
      xs = qs(43834),
      Ls = qs(44585),
      Ts = qs(40509),
      ls = qs(44650);
    class As extends Hs.e {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const fs = {
      Mesh: Is.e,
      TransformNode: Ls.d,
      hz: Hs.e,
      VertexBuffer: Hs.i,
      BoundingInfo: Ks.d,
      uB: ns.uB,
      ArenaBuffer: As,
      SubMesh: xs.c,
      VertexData: ks.e,
      MirroredGeometry: ls.d,
      meshFromArrays: ls.f,
      plainMeshFromArrays: ls.h
    };
    (0, Ts.h)(fs);
    var Rs = qs(40341);
    class ys extends(Gs(zs.i)) {
      constructor(ss, Ms) {
        if (super(ss, Ms), ss instanceof Ps.StandardMaterial && Ms.dirLightCount > 0) {
          const Ms = ss,
            qs = Ms._blockDirtyMechanism;
          Ms._blockDirtyMechanism = !0, ss.disableLighting = !0, Ms._blockDirtyMechanism = qs;
          const Ps = (0, is.eb)(ss);
          Ps && (Ps.disableLighting = !0, (0, is.bb)(Ps))
        }(0, Rs.h)(ss)
      }
      dispose(ss) {
        (0, Rs.i)(this._material), super.dispose(ss)
      }
    }

    function Cs(ss, Ms) {
      if (!(Ms instanceof Ps.StandardMaterial) || Ms.specularTexture) return;
      const {
        r: qs,
        g: as,
        b: Ys
      } = Ms.specularColor;
      0 === qs && 0 === as && 0 === Ys && (ss.SPECULARTERM = !1)
    }(0, zs.f)({
      disableUnusedSpecularTerm: Cs
    });
    var es = qs(40267),
      hs = qs(40519);
    const Ns = new RegExp(`^#define ${Fs.b}\\s*$`, "m");
    class us extends(Gs(Fs.i)) {
      constructor(ss, Ms) {
        super(ss, Ms), this.kB = !1, Ms.ditherOnlyWhileFading && (hs.c.add(ss), this.prewarmDitherTwins(ss))
      }
      prewarmDitherTwins(ss) {
        const Ms = new WeakSet;
        ss.onEffectCreatedObservable.add((qs => {
          let {
            effect: Ps,
            subMesh: as
          } = qs;
          if (this.featureState.prewarmingDither || Ms.has(Ps)) return;
          Ms.add(Ps);
          const Ys = null === as || void 0 === as ? void 0 : as.getMesh();
          Ys && !Ns.test(Ps.defines) && ss.kN().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Ys) || Ms.delete(Ps)
          }))
        }))
      }
      prewarmDither(ss) {
        if (this.kB || ss.WK()) return !1;
        const Ms = new xs.c(0, 0, 0, 0, 0, ss, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ss, Ms)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== Ms.effect
      }
      dispose(ss) {
        this.kB = !0, super.dispose(ss)
      }
    }
    class Vs extends(Gs(Xs.d)) {}
    const ws = new Map;

    function rs(ss, Ms) {
      ws.set(ss, Ms)
    }
    rs(gs.b, Zs), rs(vs.l, ps), rs(Fs.i, us), rs(zs.i, ys), rs(Xs.d, Vs), (0, ds.c)({
      create: (ss, Ms) => {
        const qs = new Ps.StandardMaterial(ss.name, Ms);
        return (0, es.s)(ss, qs), qs.detailMap._pluginDefineNames
      },
      write: (ss, Ms, qs) => {
        (0, es.P)(ss.mirror, Ms, qs)
      },
      addFeature: (ss, Ms, qs) => {
        const Ps = ws.get(Ms.feature);
        if (!Ps) throw new Error(`${Ms.feature.name} has no plugin class (registerPluginClass)`);
        new Ps(ss.mirror, Ms.state, ...qs)
      },
      texture: (ss, Ms, qs) => {
        let {
          url: Ps,
          noMipmap: as,
          invertY: Ys,
          samplingMode: gs,
          data: vs,
          sets: Fs
        } = qs;
        if (!vs) {
          const qs = new bs.e(Ps, Ms, as, Ys, gs);
          return Object.assign(qs, Fs), void(0, os.K)(ss, qs)
        }
        const zs = {},
          Xs = new Promise(((ss, Ms) => {
            zs.onLoad = ss, zs.onError = (ss, qs) => {
              Ms(new Error(`${vs.context}: ${(null===qs||void 0===qs?void 0:qs.message)||ss||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: ds,
            bytes: Bs,
            label: Os
          } = vs,
          is = {
            noMipmap: as,
            invertY: !1,
            samplingMode: gs,
            ...zs,
            mimeType: ds,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          Ds = new bs.e(null, Ms, is);
        es.u.set(Ds, Xs), Object.assign(Ds, Fs), Ds.updateURL(Ps, Bs);
        const ts = Ds.getInternalTexture();
        ts && (ts.label = Os), ss.uvSet = Ds.coordinatesIndex, ss.matrix.set((0, es.M)(Ds)), (0, os.K)(ss, Ds)
      },
      cube: (ss, Ms, qs) => {
        let {
          rootUrl: Ps,
          files: Ys,
          noMipmap: gs,
          luminance: vs
        } = qs;
        const {
          samplingMode: Fs
        } = ss.sampler, zs = Fs === (0, os.B)(gs) ? null : () => {
          (0, es.K)(Xs, Fs)
        }, Xs = new as.e(Ps, Ms, null, gs, Ys, zs, null, (0, os.A)(vs));
        Xs.coordinatesMode = bs.e.SKYBOX_MODE, (0, os.K)(ss, Xs)
      },
      canvas: (ss, Ms, qs) => {
        let {
          width: Ps,
          height: as,
          mipmaps: gs,
          samplingMode: vs,
          hasAlpha: Fs = !1,
          wrap: zs = bs.e.CLAMP_ADDRESSMODE
        } = qs;
        const Xs = new Ys.c(Ms, {
          width: Ps,
          height: as
        }, ss, gs, vs);
        Xs.hasAlpha = Fs, Xs.wrapU = zs, Xs.wrapV = zs;
        const ds = (0, es.z)(Xs);
        return (0, es.A)(ds, Xs), ds
      }
    })
  },
  44650: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => zs,
      f: () => Xs,
      h: () => ds
    });
    var Ps = qs(44641),
      as = qs(43604),
      Ys = qs(43846),
      bs = qs(43961),
      gs = qs(44644),
      vs = qs(43956),
      Fs = qs(40394);
    class zs extends bs.e {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ss, Ms) => {
          this.releaseUnlessInstanced(Ms)
        }, this.onLinked = null
      }
      link(ss) {
        var Ms;
        (0, Fs.f)(ss), this.model = ss, null === (Ms = this.onLinked) || void 0 === Ms || Ms.call(this, ss)
      }
      relink() {
        this.release();
        const ss = [];
        for (const as of Object.values(this._vertexBuffers))
          if (!as.getIsInstanced()) {
            const {
              byteOffset: Ms,
              byteStride: qs,
              type: Ps,
              normalized: Ys
            } = as;
            ss.push({
              kind: as.getKind(),
              data: as.getData(),
              offset: Ms,
              stride: qs,
              components: as.getSize(),
              glType: Ps,
              isNormalized: Ys
            })
          } const Ms = this._indices.length ? this._indices : null,
          {
            minimum: qs,
            maximum: Ps
          } = this.extend;
        this.link(new Fs.c(ss, Ms, this.getTotalVertices(), new Float64Array(qs.mbs()), new Float64Array(Ps.mbs())))
      }
      copy(ss) {
        if (!this.model) return super.copy(ss);
        const Ms = new zs(ss, this.kN()),
          qs = this.Mgs(void 0, !0);
        qs && Ms.setIndices(qs);
        let bs = !1;
        for (const Ys in this._vertexBuffers) {
          const ss = this._vertexBuffers[Ys],
            qs = ss.getData();
          if (!qs) continue;
          const gs = ss.getSize(),
            {
              type: vs,
              byteOffset: Fs,
              byteStride: zs,
              normalized: Xs
            } = ss;
          bs ||= ss.isUpdatable();
          const ds = ss.getIsInstanced() ? (qs instanceof Array ? 4 * qs.length : qs.byteLength) / zs : this.getTotalVertices(),
            os = (0, as.r)(qs, gs, vs, Fs, zs, ds, !0),
            Bs = {
              updatable: ss.isUpdatable(),
              stride: gs,
              type: vs,
              normalized: Xs,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            };
          Ms.setVerticesBuffer(new Ps.i(this.hB(), os, Ys, Bs), ds)
        }
        return Ms._updatable = bs, Ms._boundingInfo = new Ys.d(this.extend.minimum, this.extend.maximum), Ms.relink(), Ms
      }
      static mergeMeshes(ss, Ms, qs, Ps, as, Ys) {
        const vs = ss[0].kN(),
          Fs = new gs.e(ss[0].name + "_merged", vs),
          Xs = new zs(bs.e.RandomId(), vs, void 0, !1, Fs);
        try {
          if (!gs.e.MergeMeshes(ss, Ms, qs, Fs, as, Ys)) return Fs.dispose(), null
        } catch (ds) {
          throw Fs.dispose(), ds
        }
        return Xs.relink(), Fs
      }
      removeVerticesData(ss) {
        this.releaseUnlessInstanced(ss), super.removeVerticesData(ss)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ss) {
        var Ms;
        ss && null !== (Ms = this.getVertexBuffer(ss)) && void 0 !== Ms && Ms.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, Fs.p)(this.model), this.model = null)
      }
    }

    function Xs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new gs.e(ss, qs);
      const as = (0, Fs.e)(Ms),
        {
          positions: Ys,
          normals: Xs,
          uvs: ds,
          indices: os,
          named: Bs = {}
        } = Ms,
        Os = new vs.e;
      Os.positions = Ys, Os.normals = null !== Xs && void 0 !== Xs ? Xs : null, Os.uvs = null !== ds && void 0 !== ds ? ds : null, Os.indices = os;
      const is = new zs(bs.e.RandomId(), qs, Os, !1, Ps);
      for (const {
          kind: bs,
          components: gs
        }
        of as.vertexAttributes) bs in Bs && Ps.setVerticesData(bs, Bs[bs], !1, gs);
      return is.link(as), Ps
    }

    function ds(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const as = new gs.e(ss, qs),
        {
          positions: Ys,
          normals: bs,
          uvs: Fs,
          indices: zs
        } = Ms;
      return Object.assign(new vs.e, {
        positions: Ys,
        normals: bs,
        uvs: Fs,
        indices: zs
      }).applyToMesh(as, Ps), as
    }
  },
  44635: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs) {
      const Ps = Ms * Ms * 4,
        as = ss[0].layers,
        Ys = as * (ss.length - 1) + ss[ss.length - 1].layers,
        bs = new Uint8Array(Ys * Ps);
      ss.forEach(((Ms, qs) => {
        const Ys = qs + 1 < ss.length ? Math.min(Ms.layers, as) : Ms.layers;
        bs.set(new Uint8Array(Ms.pixels.buffer, Ms.pixels.byteOffset, Ys * Ps), qs * as * Ps)
      }));
      const gs = Math.max(1, Math.min(Ys, qs || Ys));
      if (gs === Ys) return [{
        pixels: bs,
        layers: Ys
      }];
      const vs = [];
      for (let Fs = 0; Fs < Ys; Fs += gs) {
        const ss = Math.min(Ys, Fs + gs);
        vs.push({
          pixels: bs.slice(Fs * Ps, ss * Ps),
          layers: ss - Fs
        })
      }
      return vs
    }
    qs.d(Ms, {
      d: () => Ps,
      h: () => Ys
    });
    const as = new WeakMap;

    function Ys(ss, Ms, qs) {
      var Ps, Ys;
      const bs = null !== (Ps = as.get(ss)) && void 0 !== Ps ? Ps : new Map;
      as.set(ss, bs);
      const gs = null !== (Ys = bs.get(Ms[0])) && void 0 !== Ys ? Ys : [];
      bs.set(Ms[0], gs);
      const vs = gs.find((ss => ss.urls.length === Ms.length && ss.urls.every(((ss, qs) => ss === Ms[qs]))));
      if (vs) return vs.built;
      const Fs = {
        urls: [...Ms],
        built: qs()
      };
      return gs.push(Fs), Fs.built.catch((() => {
        gs.splice(gs.indexOf(Fs), 1)
      })), Fs.built
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);