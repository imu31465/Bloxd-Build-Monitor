export const id = 186;
export const ids = [186];
export const modules = {
  44833: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => ws,
      f: () => Es,
      j: () => Ns,
      l: () => qs,
      o: () => Ks
    });
    var fs = xs(439),
      Bs = xs(3499),
      Gs = xs(40346),
      Ys = xs(40745);
    class Xs {
      constructor(ss, ds) {
        this.pose = ss, this.nodes = void 0, this.nodes = ss.boneNames.map((ss => ds.get(ss)))
      }
      write(ss) {
        this.pose.pose(ss), (0, Ys.k)(this.pose, this.nodes)
      }
    }

    function rs(ss) {
      ss.unfreezeWorldMatrix();
      for (const ds of ss.getChildren()) rs(ds)
    }
    async function Es(ss, ds, xs, fs) {
      let {
        keepTransforms: Bs,
        backFaceCulling: Ys
      } = fs;
      const Xs = await (0, Gs.k)(ds, ss),
        Es = (0, Gs.g)(null !== xs && void 0 !== xs ? xs : ds, ss, void 0, Ys);
      (0, Gs.n)(Xs, Es, {
        keepTransforms: Bs,
        backFaceCulling: Ys,
        onProcessedMesh: ds => {
          ss.SGs(ds, !1), ds.isVisible = !1
        }
      });
      for (const Gs of Xs.rootNodes) rs(Gs);
      return Xs
    }

    function qs(ss, ds) {
      for (const xs of [ss, ...ss.getChildMeshes()]) "isVisible" in xs && (xs.isVisible = ds)
    }

    function Ns(ss) {
      const ds = new Map;
      for (const xs of ss.getNodes()) ds.set(xs.name, xs);
      return ds
    }

    function Ks(ss, ds, xs, fs) {
      qs(ss, !0), (0, Gs.s)(ss, ds.overlayColour), xs.attachTransformNode(ss, fs, xs.getNamedNode(fs, ds.destNode))
    }
    class ws {
      constructor(ss, ds, xs) {
        this.Dw = ss, this.thinInstMgr = ds, this.Y_ = xs, this.modelCache = {}, this.attachmentsByType = {}, this.shownBones = [], this.cosmeticNames = {}
      }
      loadModel(ss, ds, xs) {
        const fs = (0, Gs.j)(ss, ds);
        return fs in this.modelCache || (this.modelCache[fs] = (async () => {
          try {
            const fs = Ns(await Es(this.Dw, ss, ds, {
                keepTransforms: void 0 !== xs,
                backFaceCulling: !1
              })),
              Bs = void 0 === xs ? null : (0, Ys.g)(xs, (ss => {
                const ds = fs.get(ss);
                return ds ? (0, Ys.d)(ds) : null
              }));
            return {
              nodesByName: fs,
              bones: null === Bs ? null : new Xs(Bs, fs)
            }
          } catch (Bs) {
            throw delete this.modelCache[fs], console.error(`Failed to load preview attachment ${fs}:`, Bs), Bs
          }
        })()), this.modelCache[fs]
      }
      async update(ss, ds) {
        var xs;
        const {
          thinInstMgr: Gs,
          Y_: Ys
        } = this;
        this.cosmeticNames[ss] = ds;
        const Xs = this.attachmentsByType[ss];
        if (Xs)
          for (const {
              mesh: Bs,
              destNode: Es,
              bones: Ns
            }
            of Xs) {
            null !== Ns && (0, fs.ib)(this.shownBones, Ns), qs(Bs, !1);
            const ss = Gs.getNamedNode(Ys, Es);
            Gs.detachTransformNodeIfFound(Bs, Ys, ss)
          }
        this.attachmentsByType[ss] = [];
        const rs = (0, Bs.l)(ss, ds);
        if (null !== rs && void 0 !== rs && null !== (xs = rs.attachments) && void 0 !== xs && xs.length)
          for (const fs of rs.attachments) {
            let xs;
            try {
              xs = await this.loadModel(fs.modelGlb, fs.texture, fs.animation)
            } catch {
              continue
            }
            if (this.cosmeticNames[ss] !== ds) return;
            const Bs = xs.nodesByName.get(fs.modelNode);
            Bs ? (Ks(Bs, fs, Gs, Ys), this.attachmentsByType[ss].push({
              mesh: Bs,
              destNode: fs.destNode,
              bones: xs.bones
            }), null !== xs.bones && this.shownBones.push(xs.bones)) : console.error(`Preview attachment node ${fs.modelNode} not found in ${fs.modelGlb}`)
          }
      }
      writePoses(ss) {
        for (const ds of this.shownBones) ds.write(ss)
      }
    }
  },
  44802: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      openMobLineupPreview: () => ns,
      openMobPreview: () => Ps,
      openPetPreview: () => Ms
    });
    var fs = xs(43550),
      Bs = xs(43812),
      Gs = xs(44804),
      Ys = xs(40387),
      Xs = xs(40271),
      rs = xs(43965),
      Es = xs(44827),
      qs = xs(41722),
      Ns = xs(40344),
      Ks = xs(40330),
      ws = xs(40264),
      Ls = xs(41631),
      Vs = xs(41626),
      Fs = xs(41338),
      is = xs(40346),
      Os = xs(2807),
      ps = xs(44833),
      us = xs(3499);
    const gs = new Map;

    function es(ss, ds) {
      const xs = function(ss) {
        return ss.flatMap((ss => {
          var ds;
          let [xs, fs] = ss;
          const Bs = void 0 === fs || null === (ds = (0, us.l)(xs, fs)) || void 0 === ds ? void 0 : ds.attachments;
          return null !== Bs && void 0 !== Bs ? Bs : []
        }))
      }(ds).map((ds => function(ss, ds) {
        let {
          modelGlb: xs,
          texture: fs,
          animation: Bs
        } = ds;
        const Gs = void 0 !== Bs,
          Ys = `${(0,is.j)(xs,fs)}|${Gs}`;
        let Xs = gs.get(Ys);
        return Xs || (Xs = (0, ps.f)(ss, xs, fs, {
          keepTransforms: Gs,
          backFaceCulling: !1
        }).then(ps.j, (ss => {
          throw gs.delete(Ys), ss
        })), gs.set(Ys, Xs)), Xs
      }(ss, ds).then((ss => ({
        attachment: ds,
        nodes: ss
      })), (ss => (console.error(`Mob preview: could not load ${ds.modelGlb}`, ss), null)))));
      return Promise.all(xs).then((ss => ss.filter((ss => null !== ss))))
    }
    var Rs = xs(41393),
      Ss = xs(41363),
      bs = xs(41027),
      Ws = xs(40833);
    xs(44842), xs(44231), xs(44847);
    const cs = 22,
      Hs = 13,
      vs = Math.PI - Math.PI / 16,
      Us = 6,
      Ts = Math.PI / 4;
    let ys = null;
    const Zs = {},
      Cs = new Map;

    function As() {
      if (null !== ys) return ys;
      const ss = document.createElement("canvas");
      ss.classList.add("MobPreviewCanvas");
      const ds = new fs.b(ss, !0, {
        preserveDrawingBuffer: !0
      });
      ds.bGs = (0, Os.e)().CE.engine.bGs;
      const xs = new Bs.d(ds);
      xs.clearColor = new Ys.b(0, 0, 0, 0), xs.ambientColor = new Ys.Color3(1, 1, 1);
      const Es = new Gs.c("VV", Math.PI / 2, Math.PI / 2, cs, Xs.kK.Zero(), xs),
        qs = new rs.e("light", new Xs.kK(-.1, 1, -.3), xs);
      return qs.diffuse = new Ys.Color3(1, 1, 1), qs.specular = new Ys.Color3(1, 1, 1), qs.groundColor = new Ys.Color3(.5, .5, .5), ys = {
        engine: ds,
        Dw: xs,
        canvas: ss,
        camera: Es
      }, ys
    }

    function zs(ss) {
      return Zs[ss] ??= (0, Fs.u)(ss, As().Dw, !0).catch((ds => {
        throw delete Zs[ss], ds
      })), Zs[ss]
    }

    function as(ss) {
      let ds = Cs.get(ss);
      return ds || (ds = bs.w[ss].loadModel(As().Dw, !1).then((ss => (ss.dW(!1), ss)), (ds => {
        throw Cs.delete(ss), ds
      })), Cs.set(ss, ds)), ds
    }

    function ls() {
      return 2 * cs * Math.tan(As().camera.fov / 2)
    }

    function os(ss) {
      var ds, xs, fs;
      let {
        mobType: Bs,
        variation: Gs,
        animation: Ys
      } = ss, rs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, us = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const gs = null !== (ds = null === rs || void 0 === rs ? void 0 : rs.size) && void 0 !== ds ? ds : 1,
        cs = null !== (xs = null === rs || void 0 === rs ? void 0 : rs.cosmetics) && void 0 !== xs ? xs : [],
        Us = null !== (fs = null === rs || void 0 === rs ? void 0 : rs.YH) && void 0 !== fs ? fs : null;
      let Ts = !1,
        ys = null,
        Zs = null;
      const {
        engine: Cs,
        Dw: os
      } = As(), ms = os.onBeforeRenderObservable.add((() => {
        var ss;
        null === (ss = Zs) || void 0 === ss || ss.render(Cs.getDeltaTime())
      })), Is = null === Us ? null : as(Us).catch((ss => (console.error(`Mob preview: could not load ${Us}`, ss), null)));
      return Promise.all([zs(Bs), Is, es(As().Dw, cs)]).then((ss => {
        var ds, xs, fs, es;
        let [Cs, zs, as] = ss;
        if (Ts) return;
        const os = (0, Os.e)().CE.B_,
          {
            hitBoxDimensions: ms
          } = (0, qs.c)(Bs),
          Is = Hs / Math.max(ms.height, ms.width);
        if (ys = (0, Fs.i)(Bs, Is * gs, !0, !0), os.setPosition(ys, us, -ms.height * Is / 2 + (null !== (ds = null === rs || void 0 === rs ? void 0 : rs.lift) && void 0 !== ds ? ds : 0) * ls(), 0), os.setRotationEulerY(ys, vs), Cs.meshApi instanceof Ss.e && cs.length > 0) {
          for (const [ss, ds] of cs) Cs.meshApi.updatePlayerCosmetic(null, ys, ss, ds, !0);
          ! function(ss, ds) {
            const xs = (0, Os.e)().CE.B_;
            for (const {
                attachment: Gs,
                nodes: Ys
              }
              of ss) {
              const ss = Ys.get(Gs.modelNode);
              if (!ss) {
                console.error(`Mob preview: attachment node ${Gs.modelNode} not found in ${Gs.modelGlb}`);
                continue
              }
              let Xs = null;
              try {
                Xs = (0, is.e)(ss, `${ss.name}Worn`), (0, ps.o)(Xs, Gs, xs, ds)
              } catch (Bs) {
                var fs;
                console.error(`Mob preview: could not wear ${Gs.modelNode} of ${Gs.modelGlb}`, Bs), null === (fs = Xs) || void 0 === fs || fs.dispose()
              }
            }
          }(as, ys)
        } else Cs.meshApi.updateVariation(ys, Bs, null !== Gs && void 0 !== Gs ? Gs : "default");
        null !== Us && null !== zs && function(ss, ds, xs, fs) {
          var Bs;
          const Gs = bs.w[ss],
            Ys = (0, Ls.k)();
          (0, Ls.h)(Gs, null === (Bs = (0, Rs.c)(xs).meshMetadata.heldItemPositionParams) || void 0 === Bs ? void 0 : Bs.itemOffset, Ys);
          const rs = Ws.d * Ys.yE.y,
            qs = Ys.usesQuaternion ? Ys.quaternion : Xs.Quaternion.FromEulerVector(Ys.rotation),
            Ns = new Es.d(`${ds.name}Hand`, As().Dw);
          Ns.position.Xk((0, Vs.d)(Ys.position, qs, rs, Gs.heldModelOffsetY())), Ns.rotationQuaternion = qs, Ns.yE.set(Ys.yE.x, rs, Ys.yE.z), ds.clone(`${ds.name}Held`, Ns).dW(!0);
          const Ks = (0, Os.e)().CE.B_;
          Ks.attachTransformNode(Ns, fs, Ks.getNamedNode(fs, "ArmRightMesh"))
        }(Us, zs, Bs, ys), os.set(ys, "aOpacity", 1);
        const Qs = null !== (xs = (0, Rs.c)(Bs).meshMetadata.lifeformTypeForModelOverride) && void 0 !== xs ? xs : Bs;
        Zs = new ws.AnimatorState, Zs.thinInstMgr = os, Zs.Y_ = ys, Zs.zBs = os.dGs(ys, 0), Zs.modelLifeformType = Qs, Zs.nodeNameAliases = null !== (fs = null === (es = (0, Ns.e)(Qs)) || void 0 === es ? void 0 : es.nodeNameAliases) && void 0 !== fs ? fs : null, Zs.startAnimation(Ys, Ks.f.Movement)
      })).catch((ss => {
        console.error(`Mob preview: could not load ${Bs}`, ss)
      })), () => {
        Ts = !0, os.onBeforeRenderObservable.remove(ms), null !== ys && (0, Os.e)().CE.B_.delete(ys)
      }
    }

    function ms(ss, ds) {
      return os({
        mobType: "NPC",
        variation: null,
        animation: ss.animation
      }, ss, ds)
    }

    function Is(ss) {
      let {
        mobType: ds,
        variation: xs,
        metaInfo: fs,
        tamed: Bs
      } = ss, Gs = !1, Ys = null, Xs = 0;
      const rs = (0, Os.e)(),
        Es = rs.CE.B_,
        qs = ss => {
          Xs += Ts * (ss / 1e3) % (2 * Math.PI), Es.setRotationEulerY(Ys, Xs)
        };
      return zs(ds).then((ss => {
        if (Gs) return;
        Ys = (0, Fs.i)(ds, Us, !0, !0), Es.setPosition(Ys, 0, -Us, 0), ss.meshApi.updateVariation(Ys, ds, xs);
        const Xs = {
          wool: "Sheared" !== fs,
          saddle: "Saddled" === fs,
          antlers: "Antlers" === fs,
          collar: Bs
        };
        for (const [ds, xs] of Object.entries(Xs)) Es.hasGroup(Ys, ds) && ss.meshApi.setMeshGroupVisibility(Ys, ds, xs);
        Es.set(Ys, "aOpacity", 1), rs.on("renderTickBegin", qs)
      })).catch((ss => {
        console.error(`Pet preview: could not load ${ds}`, ss)
      })), () => {
        Gs = !0, rs.off("renderTickBegin", qs), null !== Ys && Es.delete(Ys)
      }
    }
    class Qs {
      constructor(ss, ds) {
        this.place = ds, this.remove = null;
        const {
          engine: xs,
          Dw: fs,
          canvas: Bs
        } = As();
        ss.appendChild(Bs), xs.resize(), xs.runRenderLoop((() => {
          fs.render()
        }))
      }
      show(ss) {
        var ds;
        null === (ds = this.remove) || void 0 === ds || ds.call(this), this.remove = this.place(ss)
      }
      resize(ss, ds) {
        const {
          engine: xs,
          canvas: fs
        } = As();
        fs.width = ss, fs.height = ds, xs.resize()
      }
      close() {
        var ss;
        As().engine.stopRenderLoop(), null === (ss = this.remove) || void 0 === ss || ss.call(this), this.remove = null
      }
    }
    class ks {
      constructor(ss) {
        this.preview = void 0, this.view = {
          figures: [],
          shown: []
        }, this.aspect = 1, this.placed = [], this.preview = new Qs(ss, (() => () => {}))
      }
      show(ss) {
        ss.figures !== this.view.figures && this.preload(ss.figures), this.view = ss, this.place()
      }
      resize(ss, ds) {
        this.preview.resize(ss, ds), this.aspect = ss / ds, this.place()
      }
      close() {
        this.preview.close();
        for (const ss of this.placed) null === ss || void 0 === ss || ss.remove();
        this.placed = []
      }
      preload(ss) {
        const ds = () => {};
        zs("NPC").catch(ds);
        for (const {
            YH: xs,
            cosmetics: fs
          }
          of ss) null !== xs && as(xs).catch(ds), es(As().Dw, fs).catch(ds)
      }
      place() {
        const {
          figures: ss,
          shown: ds
        } = this.view, xs = ss.map(((xs, fs) => {
          var Bs;
          const Gs = null !== (Bs = this.placed[fs]) && void 0 !== Bs ? Bs : null;
          if (!ds[fs]) return null === Gs || void 0 === Gs || Gs.remove(), null;
          const Ys = (Xs = (fs + .5) / ss.length, rs = this.aspect, (.5 - Xs) * ls() * rs);
          var Xs, rs;
          return null !== Gs && Gs.figure === xs && Gs.x === Ys ? Gs : (null === Gs || void 0 === Gs || Gs.remove(), {
            figure: xs,
            x: Ys,
            remove: ms(xs, Ys)
          })
        }));
        for (const fs of this.placed.slice(ss.length)) null === fs || void 0 === fs || fs.remove();
        this.placed = xs
      }
    }

    function Ps(ss) {
      return new Qs(ss, os)
    }

    function ns(ss) {
      return new ks(ss)
    }

    function Ms(ss) {
      return new Qs(ss, Is)
    }
  },
  42119: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ks
    });
    var fs = xs(40404),
      Bs = xs(40511),
      Gs = xs(40494),
      Ys = xs(40418),
      Xs = xs(40406);

    function rs(ss) {
      return `\n\t\t\t\t${(0,Xs.A)(ss,"mat2","rotate",[{name:"ang",type:"float"}],`\
      n\ t\ t\ t\ t\ t$ {
        (0, Xs.C)(ss, "float", "s", "sin(ang)")
      }\
      n\ t\ t\ t\ t\ t$ {
        (0, Xs.C)(ss, "float", "c", "cos(ang)")
      }\
      n\ t\ t\ t\ t\ treturn $ {
        (0, Xs.o)(ss, "mat2", "c", "s", "-s", "c")
      };\
      n\ t\ t\ t\ t`)}\n\t\t\t`
    }

    function Es(ss, ds) {
      let xs = (0, Xs.xb)(ss, "skele" + (ds - 1));
      for (let Bs = ds - 2; Bs >= 0; Bs--) xs = (0, Xs.lb)(ss, `boneIdx == ${Bs}`, (0, Xs.xb)(ss, `skele${Bs}`), xs);
      const fs = "bone.yz + rotate(bone.x) * pivot - pivot";
      return `\n\t\t\t\t${(0,Xs.C)(ss,"int","boneIdx",(0,Xs.sb)(ss,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Xs.C)(ss,"vec3","bone",xs)}\n\t\t\t\t${(0,Xs.C)(ss,"vec2","pivot",(0,Xs.o)(ss,"vec2","0.0",`${(0,Xs.Gb)(ss,"position")}.z`))}\n\t\t\t\t${(0,Xs.V)(ss)?`positionUpdated = vec3f(positionUpdated.x, positionUpdated.yz + (${fs}));`:`positionUpdated.yz += ${fs};`}\n\t\t`
    }

    function qs(ss) {
      return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Xs.o)(ss,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
    }
    const Ns = {
        x: 0,
        y: 0,
        z: 0,
        NE(ss, ds) {
          return this.x = ss[ds], this.y = ss[ds + 1], this.z = ss[ds + 2], this
        }
      },
      Ks = {
        name: "Cape",
        className: "CapeMaterialPlugin",
        priority: 200,
        defines: (ss, ds) => ({
          ...(0, fs.d)("CAPE"),
          BLOXD_CAPE_BONES: `${ss}`,
          BLOXD_CAPE_MAX_Y: (0, Bs.tb)(ds)
        }),
        getUniforms(ss) {
          return (0, Gs.b)(function(ss) {
            const ds = [];
            for (let xs = 0; xs < ss; xs++) ds.push({
              name: `skele${xs}`,
              type: "highp vec3"
            });
            return ds
          }(this.skeleLen), "vertex", ss)
        },
        bind(ss) {
          for (let ds = 0; ds < this.skeleLen; ds++) ss.updateVector3(`skele${ds}`, Ns.NE(this.skele, 3 * ds))
        },
        uniformsVersion() {
          return this.bonesVersion
        },
        getCustomCode(ss, ds) {
          return "vertex" !== ss ? null : {
            CUSTOM_VERTEX_DEFINITIONS: rs(ds),
            CUSTOM_VERTEX_UPDATE_POSITION: Es(ds, this.skeleLen),
            CUSTOM_VERTEX_UPDATE_NORMAL: qs(ds)
          }
        }
      };
    (0, Ys.i)(Ks)
  },
  42016: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => qs,
      e: () => Ns
    });
    var fs = xs(40404),
      Bs = xs(40494),
      Gs = xs(40406),
      Ys = xs(40418);
    const Xs = "bloxdTextLodBias",
      rs = [{
        name: Xs,
        type: "float"
      }],
      Es = "bloxdTextSample",
      qs = {
        planes: -.5,
        boards: -.5
      },
      Ns = {
        name: "TextSampler",
        className: "TextSamplerMaterialPlugin",
        priority: 60,
        defines: () => (0, fs.d)("TEXT_SAMPLER"),
        getUniforms: ss => (0, Bs.b)(rs, "fragment", ss),
        bind(ss) {
          ss.updateFloat(Xs, this.lodBias)
        },
        uniformsVersion: () => 0,
        getCustomCode(ss, ds) {
          if ("fragment" !== ss) return null;
          const xs = (0, Gs.K)(ds, `vec4 ${Es}(sampler2D s, vec2 uv, float bias)`, `fn ${Es}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
            fs = (0, Gs.K)(ds, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
            Bs = `${(0,Gs.R)(ds,"vDiffuseUV")} + uvOffset`,
            Ys = (0, Gs.K)(ds, `${Es}(diffuseSampler, ${Bs}, ${(0,Gs.xb)(ds,Xs)})`, `${Es}(diffuseSampler, diffuseSamplerSampler, ${Bs}, ${(0,Gs.xb)(ds,Xs)})`);
          return {
            CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${xs} {\n\t\t\t\t\t${(0,Gs.C)(ds,"vec4","texel",fs)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Gs.o)(ds,"vec4",`clamp(texel.rgb / max(texel.a, 1.0 / 255.0), ${(0,Gs.o)(ds,"vec3","0.0")}, ${(0,Gs.o)(ds,"vec3","1.0")})`,"texel.a")};\n\t\t\t\t}\n\t\t\t`,
            [(0, Gs.E)(ds)]: `baseColor = ${Ys};`
          }
        }
      };
    (0, Ys.i)(Ns)
  },
  44847: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      CapeMaterialPlugin: () => us,
      HueTintMaterialPlugin: () => gs,
      LifeformMaterialPlugin: () => es,
      OverlayMaterialPlugin: () => Rs
    });
    var fs = xs(44855),
      Bs = xs(41253);
    class Gs extends((0, fs.g)(Bs.d)) {}(0, fs.i)(Bs.d, Gs);
    var Ys = xs(40505);
    class Xs extends((0, fs.g)(Ys.f)) {}(0, fs.i)(Ys.f, Xs);
    var rs = xs(41086);
    class Es extends((0, fs.g)(rs.c)) {}(0, fs.i)(rs.c, Es);
    var qs = xs(40527),
      Ns = xs(43983),
      Ks = xs(40522);
    class ws extends((0, fs.g)(Ks.e)) {
      constructor(ss, ds, xs) {
        super(ss, ds, xs), (0, qs.f)(ss)
      }
      dispose(ss) {
        (0, qs.h)(this._material), super.dispose(ss)
      }
    }(0, fs.i)(Ks.e, ws), (0, Ks.h)({
      disableUnusedSpecularTerm: fs.c,
      isLightingDisabled: ss => ss instanceof Ns.StandardMaterial && ss.disableLighting
    });
    var Ls = xs(42016);
    class Vs extends((0, fs.g)(Ls.e)) {}(0, fs.i)(Ls.e, Vs);
    var Fs = xs(42119),
      is = xs(40398),
      Os = xs(41372),
      ps = xs(40517);
    class us extends((0, fs.g)(Fs.b)) {}(0, fs.i)(Fs.b, us);
    class gs extends((0, fs.g)(is.d)) {}(0, fs.i)(is.d, gs);
    class es extends((0, fs.g)(Os.o)) {}(0, fs.i)(Os.o, es);
    class Rs extends((0, fs.g)(ps.d)) {}(0, fs.i)(ps.d, Rs)
  },
  10927: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      f: () => Ys,
      h: () => Xs,
      l: () => rs
    });
    var fs = xs(19);
    const Bs = "touchSprintChanged";
    let Gs = !0;

    function Ys() {
      return Gs
    }

    function Xs(ss) {
      ss !== Gs && (Gs = ss, fs.k.EE(Bs, ss))
    }

    function rs(ss, ds) {
      return null !== ss && null !== ds && ss > ds
    }
  },
  44855: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Is,
      g: () => ps,
      i: () => hs
    });
    var fs = xs(43983),
      Bs = xs(44862),
      Gs = xs(44909),
      Ys = xs(44870),
      Xs = xs(41064),
      rs = xs(41070),
      Es = xs(41073),
      qs = xs(41079),
      Ns = xs(40478),
      Ks = xs(40445),
      ws = xs(40451),
      Ls = xs(44879),
      Vs = xs(40418),
      Fs = xs(40434),
      is = xs(40406);

    function Os(ss, ds) {
      return Object.assign((function(ss, xs, fs, Bs) {
        return ds(this.featureState, ss, xs, fs, Bs)
      }), {
        FE: ss
      })
    }

    function ps(ss) {
      const ds = class extends Ls.e {
          constructor(ds, xs) {
            const fs = (0, Fs.jb)(ds),
              Bs = fs && (0, Fs.C)(fs, ss.name);
            for (var Gs = arguments.length, Ys = new Array(Gs > 2 ? Gs - 2 : 0), Xs = 2; Xs < Gs; Xs++) Ys[Xs - 2] = arguments[Xs];
            super(ds, ss.name, ss.priority, Bs ? Bs.defines : ss.defines(...Ys), !1), this.featureState = void 0, this.featureState = xs, this._pluginManager._addPlugin(this), this._enable(!0), (0, Fs.D)(this._material, ss, this.featureState, this._pluginDefineNames)
          }
          getClassName() {
            return ss.className
          }
          isCompatible(ss) {
            return ss === is.c.GLSL || ss === is.c.WGSL
          }
        },
        xs = (0, Vs.g)(ss);
      for (const [fs, Bs] of Object.entries(Vs.b)) {
        const Gs = ss[fs];
        if (Gs) {
          const ss = xs[fs];
          Object.defineProperty(ds.prototype, Bs, {
            value: Os(Gs, ss),
            writable: !0,
            configurable: !0
          })
        }
      }
      return ds
    }
    class us extends(ps(Xs.c)) {}
    var gs = xs(43550),
      es = xs(44883),
      Rs = xs(44891);

    function Ss(ss, ds, xs) {
      return (0, Rs.i)(xs, ds.urls, (() => async function(ss, ds, xs) {
        const {
          width: fs
        } = ss[0].getSize(), Bs = ss.map(((ss, xs) => {
          var Bs;
          const Gs = Math.round(ss.getSize().height / fs),
            Ys = null === ds || void 0 === ds ? void 0 : ds[xs];
          return {
            pixels: Ys && Ys.byteLength === fs * fs * Gs * 4 ? Ys : null !== (Bs = bs.get(ss.getInternalTexture())) && void 0 !== Bs ? Bs : ss._readPixelsSync(),
            layers: Gs
          }
        })), Gs = Math.min(xs.IK().getCaps().texture2DArrayMaxLayerCount, 256), Xs = (0, Rs.e)(Bs, fs, Gs).map((ss => {
          let {
            pixels: ds,
            layers: Bs
          } = ss;
          return {
            atlas: new es.d(ds, fs, fs, Bs, gs.b.TEXTUREFORMAT_RGBA, xs, !0, !1, Ys.e.NEAREST_NEAREST_MIPLINEAR),
            layers: Bs
          }
        }));
        return ss.forEach(((ss, ds) => {
          const fs = ss.getInternalTexture();
          bs.has(fs) || (! function(ss, ds) {
            const xs = ds.createRawTexture(new Uint8Array(4), 1, 1, gs.b.TEXTUREFORMAT_RGBA, !1, !1, Ys.e.NEAREST_SAMPLINGMODE);
            ss._hardwareTexture.release(), ds.unbindAllTextures(), xs._swapAndDie(ss, !1)
          }(fs, xs.IK()), bs.set(fs, Bs[ds].pixels))
        })), Xs
      }(ss, ds.pixels, xs)))
    }
    const bs = new WeakMap;
    var Ws = xs(41083);
    class cs extends(ps(rs.k)) {
      constructor(ss, ds) {
        super(ss, ds), this.loaded = new Set, this.mirrors = void 0, this.mirrors = ds.textures.map((ss => ss.mirror)), ds.useWebGL2 && !ds.imagesPerAtlas.length && ds.textureAtlases.splice(0, ds.textureAtlases.length, ...this.mirrors.map((() => null))), this.mirrors.forEach(((ss, ds) => {
          ss.onLoadObservable.add((ss => {
            this.setTextureArrayData(ss, ds).catch((ss => {
              console.error(`Failed to build the texture arrays, at atlas ${ds}`, ss)
            }))
          }))
        })), (0, Ws.p)(ds, ss.shaderLanguage)
      }
      async setTextureArrayData(ss, ds) {
        const xs = this.featureState,
          {
            width: fs,
            height: Bs
          } = ss.getSize(),
          Gs = this._material.shaderLanguage;
        if (!xs.useWebGL2) return void(0, Ws.i)(this._material, xs, ds, fs, Math.round(Bs / fs), Gs);
        if (this.loaded.add(ds), this.loaded.size < this.mirrors.length) return;
        const Ys = await Ss(this.mirrors, xs.sources, this._material.x_());
        (0, Ws.e)(this._material, xs, Ys, fs, Gs)
      }
    }
    var Hs = xs(44897),
      vs = xs(44038),
      Us = xs(40271),
      Ts = xs(44904),
      ys = xs(44152),
      Zs = xs(44023),
      Cs = xs(44827),
      As = xs(40704),
      zs = xs(44906);
    class as extends Hs.d {
      getData() {
        return null
      }
      _rebuild() {}
      restore() {
        super._rebuild()
      }
    }
    const ls = {
      Mesh: Ts.e,
      TransformNode: Cs.d,
      qE: Hs.d,
      VertexBuffer: Hs.f,
      BoundingInfo: vs.e,
      kK: Us.kK,
      ArenaBuffer: as,
      SubMesh: Zs.c,
      VertexData: ys.d,
      MirroredGeometry: zs.b,
      meshFromArrays: zs.f,
      plainMeshFromArrays: zs.i
    };
    (0, As.i)(ls);
    var os = xs(40527);
    class ms extends(ps(qs.f)) {
      constructor(ss, ds) {
        if (super(ss, ds), ss instanceof fs.StandardMaterial && ds.dirLightCount > 0) {
          const ds = ss,
            xs = ds._blockDirtyMechanism;
          ds._blockDirtyMechanism = !0, ss.disableLighting = !0, ds._blockDirtyMechanism = xs;
          const fs = (0, Fs.jb)(ss);
          fs && (fs.disableLighting = !0, (0, Fs.hb)(fs))
        }(0, os.f)(ss)
      }
      dispose(ss) {
        (0, os.h)(this._material), super.dispose(ss)
      }
    }

    function Is(ss, ds) {
      if (!(ds instanceof fs.StandardMaterial) || ds.specularTexture) return;
      const {
        r: xs,
        g: Bs,
        b: Gs
      } = ds.specularColor;
      0 === xs && 0 === Bs && 0 === Gs && (ss.SPECULARTERM = !1)
    }(0, qs.d)({
      disableUnusedSpecularTerm: Is
    });
    var Qs = xs(40455),
      ks = xs(40715);
    const Ps = new RegExp(`^#define ${Es.d}\\s*$`, "m");
    class ns extends(ps(Es.i)) {
      constructor(ss, ds) {
        super(ss, ds), this.UK = !1, ds.ditherOnlyWhileFading && (ks.e.add(ss), this.prewarmDitherTwins(ss))
      }
      prewarmDitherTwins(ss) {
        const ds = new WeakSet;
        ss.onEffectCreatedObservable.add((xs => {
          let {
            effect: fs,
            subMesh: Bs
          } = xs;
          if (this.featureState.prewarmingDither || ds.has(fs)) return;
          ds.add(fs);
          const Gs = null === Bs || void 0 === Bs ? void 0 : Bs.getMesh();
          Gs && !Ps.test(fs.defines) && ss.x_().onAfterRenderObservable.addOnce((() => {
            this.prewarmDither(Gs) || ds.delete(fs)
          }))
        }))
      }
      prewarmDither(ss) {
        if (this.UK || ss.vy()) return !1;
        const ds = new Zs.c(0, 0, 0, 0, 0, ss, void 0, !1, !1);
        this.featureState.prewarmingDither = !0;
        try {
          this._material.isReadyForSubMesh(ss, ds)
        } finally {
          this.featureState.prewarmingDither = !1
        }
        return null !== ds.effect
      }
      dispose(ss) {
        this.UK = !0, super.dispose(ss)
      }
    }
    class Ms extends(ps(Ns.b)) {}
    const ts = new Map;

    function hs(ss, ds) {
      ts.set(ss, ds)
    }
    hs(Xs.c, us), hs(rs.k, cs), hs(Es.i, ns), hs(qs.f, ms), hs(Ns.b, Ms), (0, Ks.c)({
      create: (ss, ds) => {
        const xs = new fs.StandardMaterial(ss.name, ds);
        return (0, Qs.j)(ss, xs), xs.detailMap._pluginDefineNames
      },
      write: (ss, ds, xs) => {
        (0, Qs.K)(ss.mirror, ds, xs)
      },
      addFeature: (ss, ds, xs) => {
        const fs = ts.get(ds.feature);
        if (!fs) throw new Error(`${ds.feature.name} has no plugin class (registerPluginClass)`);
        new fs(ss.mirror, ds.state, ...xs)
      },
      texture: (ss, ds, xs) => {
        let {
          url: fs,
          noMipmap: Bs,
          invertY: Gs,
          samplingMode: Xs,
          data: rs,
          sets: Es
        } = xs;
        if (!rs) {
          const xs = new Ys.e(fs, ds, Bs, Gs, Xs);
          return Object.assign(xs, Es), void(0, ws.H)(ss, xs)
        }
        const qs = {},
          Ns = new Promise(((ss, ds) => {
            qs.onLoad = ss, qs.onError = (ss, xs) => {
              ds(new Error(`${rs.context}: ${(null===xs||void 0===xs?void 0:xs.message)||ss||"Failed to load texture"}`))
            }
          })),
          {
            mimeType: Ks,
            bytes: Ls,
            label: Vs
          } = rs,
          Fs = {
            noMipmap: Bs,
            invertY: !1,
            samplingMode: Xs,
            ...qs,
            mimeType: Ks,
            loaderOptions: void 0,
            useSRGBBuffer: !1
          },
          is = new Ys.e(null, ds, Fs);
        Qs.l.set(is, Ns), Object.assign(is, Es), is.updateURL(fs, Ls);
        const Os = is.getInternalTexture();
        Os && (Os.label = Vs), ss.uvSet = is.coordinatesIndex, ss.matrix.set((0, Qs.F)(is)), (0, ws.H)(ss, is)
      },
      cube: (ss, ds, xs) => {
        let {
          rootUrl: fs,
          files: Gs,
          noMipmap: Xs,
          luminance: rs
        } = xs;
        const {
          samplingMode: Es
        } = ss.sampler, qs = Es === (0, ws.v)(Xs) ? null : () => {
          (0, Qs.B)(Ns, Es)
        }, Ns = new Bs.b(fs, ds, null, Xs, Gs, qs, null, (0, ws.u)(rs));
        Ns.coordinatesMode = Ys.e.SKYBOX_MODE, (0, ws.H)(ss, Ns)
      },
      canvas: (ss, ds, xs) => {
        let {
          width: fs,
          height: Bs,
          mipmaps: Xs,
          samplingMode: rs,
          hasAlpha: Es = !1,
          wrap: qs = Ys.e.CLAMP_ADDRESSMODE
        } = xs;
        const Ns = new Gs.b(ds, {
          width: fs,
          height: Bs
        }, ss, Xs, rs);
        Ns.hasAlpha = Es, Ns.wrapU = qs, Ns.wrapV = qs;
        const Ks = (0, Qs.q)(Ns);
        return (0, Qs.u)(Ks, Ns), Ks
      }
    })
  },
  44906: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => qs,
      f: () => Ns,
      i: () => Ks
    });
    var fs = xs(44897),
      Bs = xs(43784),
      Gs = xs(44038),
      Ys = xs(44161),
      Xs = xs(44904),
      rs = xs(44152),
      Es = xs(40569);
    class qs extends Ys.e {
      constructor() {
        super(...arguments), this.model = null, this.onGeometryUpdated = (ss, ds) => {
          this.releaseUnlessInstanced(ds)
        }, this.onLinked = null
      }
      link(ss) {
        var ds;
        (0, Es.m)(ss), this.model = ss, null === (ds = this.onLinked) || void 0 === ds || ds.call(this, ss)
      }
      relink() {
        this.release();
        const ss = [];
        for (const Bs of Object.values(this._vertexBuffers))
          if (!Bs.getIsInstanced()) {
            const {
              byteOffset: ds,
              byteStride: xs,
              type: fs,
              normalized: Gs
            } = Bs;
            ss.push({
              kind: Bs.getKind(),
              data: Bs.getData(),
              offset: ds,
              stride: xs,
              components: Bs.getSize(),
              glType: fs,
              isNormalized: Gs
            })
          } const ds = this._indices.length ? this._indices : null,
          {
            minimum: xs,
            maximum: fs
          } = this.extend;
        this.link(new Es.f(ss, ds, this.getTotalVertices(), new Float64Array(xs.cGs()), new Float64Array(fs.cGs())))
      }
      copy(ss) {
        if (!this.model) return super.copy(ss);
        const ds = new qs(ss, this.x_()),
          xs = this.HGs(void 0, !0);
        xs && ds.setIndices(xs);
        let Ys = !1;
        for (const Gs in this._vertexBuffers) {
          const ss = this._vertexBuffers[Gs],
            xs = ss.getData();
          if (!xs) continue;
          const Xs = ss.getSize(),
            {
              type: rs,
              byteOffset: Es,
              byteStride: qs,
              normalized: Ns
            } = ss;
          Ys ||= ss.isUpdatable();
          const Ks = ss.getIsInstanced() ? (xs instanceof Array ? 4 * xs.length : xs.byteLength) / qs : this.getTotalVertices(),
            ws = (0, Bs.u)(xs, Xs, rs, Es, qs, Ks, !0),
            Ls = {
              updatable: ss.isUpdatable(),
              stride: Xs,
              type: rs,
              normalized: Ns,
              takeBufferOwnership: !0,
              instanced: ss.getIsInstanced()
            };
          ds.setVerticesBuffer(new fs.f(this.IK(), ws, Gs, Ls), Ks)
        }
        return ds._updatable = Ys, ds._boundingInfo = new Gs.e(this.extend.minimum, this.extend.maximum), ds.relink(), ds
      }
      static mergeMeshes(ss, ds, xs, fs, Bs, Gs) {
        const rs = ss[0].x_(),
          Es = new Xs.e(ss[0].name + "_merged", rs),
          Ns = new qs(Ys.e.RandomId(), rs, void 0, !1, Es);
        try {
          if (!Xs.e.MergeMeshes(ss, ds, xs, Es, Bs, Gs)) return Es.dispose(), null
        } catch (Ks) {
          throw Es.dispose(), Ks
        }
        return Ns.relink(), Es
      }
      removeVerticesData(ss) {
        this.releaseUnlessInstanced(ss), super.removeVerticesData(ss)
      }
      dispose() {
        this.release(), super.dispose()
      }
      releaseUnlessInstanced(ss) {
        var ds;
        ss && null !== (ds = this.getVertexBuffer(ss)) && void 0 !== ds && ds.getIsInstanced() || this.release()
      }
      release() {
        this.model && ((0, Es.u)(this.model), this.model = null)
      }
    }

    function Ns(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Xs.e(ss, xs);
      const Bs = (0, Es.j)(ds),
        {
          positions: Gs,
          normals: Ns,
          uvs: Ks,
          indices: ws,
          named: Ls = {}
        } = ds,
        Vs = new rs.d;
      Vs.positions = Gs, Vs.normals = null !== Ns && void 0 !== Ns ? Ns : null, Vs.uvs = null !== Ks && void 0 !== Ks ? Ks : null, Vs.indices = ws;
      const Fs = new qs(Ys.e.RandomId(), xs, Vs, !1, fs);
      for (const {
          kind: Ys,
          components: Xs
        }
        of Bs.vertexAttributes) Ys in Ls && fs.setVerticesData(Ys, Ls[Ys], !1, Xs);
      return Fs.link(Bs), fs
    }

    function Ks(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Bs = new Xs.e(ss, xs),
        {
          positions: Gs,
          normals: Ys,
          uvs: Es,
          indices: qs
        } = ds;
      return Object.assign(new rs.d, {
        positions: Gs,
        normals: Ys,
        uvs: Es,
        indices: qs
      }).applyToMesh(Bs, fs), Bs
    }
  },
  44891: (ss, ds, xs) => {
    function fs(ss, ds, xs) {
      const fs = ds * ds * 4,
        Bs = ss[0].layers,
        Gs = Bs * (ss.length - 1) + ss[ss.length - 1].layers,
        Ys = new Uint8Array(Gs * fs);
      ss.forEach(((ds, xs) => {
        const Gs = xs + 1 < ss.length ? Math.min(ds.layers, Bs) : ds.layers;
        Ys.set(new Uint8Array(ds.pixels.buffer, ds.pixels.byteOffset, Gs * fs), xs * Bs * fs)
      }));
      const Xs = Math.max(1, Math.min(Gs, xs || Gs));
      if (Xs === Gs) return [{
        pixels: Ys,
        layers: Gs
      }];
      const rs = [];
      for (let Es = 0; Es < Gs; Es += Xs) {
        const ss = Math.min(Gs, Es + Xs);
        rs.push({
          pixels: Ys.slice(Es * fs, ss * fs),
          layers: ss - Es
        })
      }
      return rs
    }
    xs.d(ds, {
      e: () => fs,
      i: () => Gs
    });
    const Bs = new WeakMap;

    function Gs(ss, ds, xs) {
      var fs, Gs;
      const Ys = null !== (fs = Bs.get(ss)) && void 0 !== fs ? fs : new Map;
      Bs.set(ss, Ys);
      const Xs = null !== (Gs = Ys.get(ds[0])) && void 0 !== Gs ? Gs : [];
      Ys.set(ds[0], Xs);
      const rs = Xs.find((ss => ss.urls.length === ds.length && ss.urls.every(((ss, xs) => ss === ds[xs]))));
      if (rs) return rs.built;
      const Es = {
        urls: [...ds],
        built: xs()
      };
      return Xs.push(Es), Es.built.catch((() => {
        Xs.splice(Xs.indexOf(Es), 1)
      })), Es.built
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);